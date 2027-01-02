const PyMini=(()=>{"use strict";class fe extends Error{constructor(t,n,r){super(n),this.pyType=t,this.line=r||0,this.exc=null,this.args=null}}class Yr extends Error{}class Uo extends Error{}const c=(e,t,n)=>new fe(e,t,n),T=Symbol("done");function se(){}se.prototype=Object.create(null);const pr=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);let Xl=1;const Zl=new WeakMap,Jl=new Map;function d_(e){const t=typeof e+":"+String(e);let n=Jl.get(t);return n===void 0&&(n=Xl++,Jl.set(t,n)),n}function Dn(e){if(e===null||typeof e!="object"&&typeof e!="function")return d_(e);let t=Zl.get(e);return t===void 0&&(t=Xl++,Zl.set(e,t)),t}const mr=e=>"0x"+(0x7f3a5c000000+Dn(e)*48).toString(16),h=Object.create(null);class E{constructor(t){this.items=t}typ(){return this.cls||h.tuple}}E.prototype.cls=null;class Oe{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}get length(){const{start:t,stop:n,step:r}=this;return r>0n?t<n?(n-t+r-1n)/r:0n:t>n?(t-n-r-1n)/-r:0n}typ(){return h.range}}class M{constructor(){this.m=new Map}typ(){return this.cls||h.dict}}class p_{constructor(t,n){this.ns=t,this[0]=n}get 1(){return this.ns[this[0]]}set 1(t){this.ns[this[0]]=t}*[Symbol.iterator](){yield this[0],yield this[1]}}const Ii=e=>typeof e=="string"&&e.charCodeAt(0)!==0;class Ti{constructor(t){this.ns=t,this.more=new Map}get size(){let t=this.more.size;for(const n in this.ns)this.ns[n]!==void 0&&t++;return t}has(t){return Ii(t)?this.ns[t]!==void 0:this.more.has(t)}get(t){return Ii(t)?this.ns[t]!==void 0?new p_(this.ns,t):void 0:this.more.get(t)}set(t,n){return Ii(t)?this.ns[t]=n[1]:this.more.set(t,n),this}delete(t){if(!Ii(t))return this.more.delete(t);const n=this.ns[t]!==void 0;return delete this.ns[t],n}clear(){for(const t of Object.keys(this.ns))delete this.ns[t];this.more.clear()}*keys(){for(const t of Object.keys(this.ns))this.ns[t]!==void 0&&(yield t);yield*this.more.keys()}*values(){for(const t of this.keys())yield this.get(t)}*[Symbol.iterator](){for(const t of this.keys())yield[t,this.get(t)]}}function tn(e){const t=new M;return t.m=new Ti(e),t.ns=e,t}M.prototype.cls=null,M.prototype.d=null;class G{constructor(t){this.m=new Map,this.frozen=!!t,this.t=[null,null,null,null,null,null,null,null],this.mask=7,this.fill=0,this.finger=0}typ(){return this.cls||(this.frozen?h.frozenset:h.set)}}G.prototype.cls=null,G.prototype.d=null;class z{constructor(t,n){this.re=t,this.im=n}typ(){return this.cls||h.complex}}z.prototype.cls=null,z.prototype.d=null;class v{constructor(t,n){this.a=t,this.mut=!!n}typ(){return this.cls||(this.mut?h.bytearray:h.bytes)}}v.prototype.cls=null,v.prototype.d=null;class $e{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}typ(){return h.slice}}class Ce{constructor(t,n,r,s,i,o,a){this.name=t,this.qualname=t,this.P=n,this.defaults=r,this.kwdefaults=s,this.body=i,this.parent=o,this.node=a,this.ce=null,this.d=null,this.doc=null}typ(){return h.function}}class Ee{constructor(t,n,r){this.name=t,this.fn=n,this.meth=!!r}typ(){return h.builtin_function_or_method}}Ee.prototype.dflt=!1,Ee.prototype.self=void 0,Ee.prototype.of="";class nn{constructor(t,n,r){this.self=t,this.name=n,this.fn=r}typ(){return h.builtin_function_or_method}get of(){return N(this.self)+"."}}class it{constructor(t,n){this.self=t,this.f=n}typ(){return h.method}}class Fe{constructor(t,n){this.next=t,this.name=n||"iterator"}typ(){return Vo(this.name)}}class Je{constructor(t,n){this.name=t,this.attrs=n}typ(){return h.module}}class K{constructor(t,n,r,s){this.name=t,this.qualname=t,this.module="builtins",this.bases=n,this.d=r||new se,this.meta=s||null,this.mro=[this],this.user=!1,this.layout="object",this.fast=null,this.doc=null,this.ann=null,this.tp=null}typ(){return this.meta||h.type}get cls(){return this.meta!==null&&this.meta.user?this.meta:null}}class ue{constructor(t){this.cls=t,this.d=new se}typ(){return this.cls}}class be extends ue{constructor(t,n){super(t),this.v=n,qn=!0}}let qn=!1;const Z=e=>e instanceof be?e.v:e;class bt{constructor(t,n,r,s){this.fget=t,this.fset=n,this.fdel=r,this.doc=s,this.name=null}typ(){return h.property}}class Tt{constructor(t){this.f=t}typ(){return h.staticmethod}}class Ge{constructor(t){this.f=t}typ(){return h.classmethod}}class Si{constructor(t,n){this.start=t,this.obj=n}typ(){return h.super}}class We{constructor(t,n){this.d=t,this.kind=n}typ(){return h["dict_"+this.kind]}}class lt{constructor(t,n){this.origin=t,this.args=n}typ(){return h.GenericAlias}}class vt{constructor(t){this.args=t}typ(){return h.UnionType}}class Xr{constructor(t,n){this.name=t,this.type=n}typ(){return h[this.type]}}const vs=new Xr("Ellipsis","ellipsis"),H=new Xr("NotImplemented","NotImplementedType"),jo=Object.create(null);function Vo(e){let t=jo[e];if(t===void 0){const n=e.indexOf(".");t=jo[e]=new K(e.slice(n+1),[h.object]),t.iter=!0,n>0&&(t.module=e.slice(0,n),t.tp=e)}return t}let b=null;const St=()=>typeof performance<"u"?performance.now():Date.now();function Se(){if(++b.steps>b.maxSteps)throw new Yr;if((b.steps&8191)===0&&St()-b.t0>b.maxMs)throw new Yr}function rn(e){if(!b||!e)return;const t=b.steps;if((b.steps+=e)>b.maxSteps)throw new Yr;if(t>>13!==b.steps>>13&&St()-b.t0>b.maxMs)throw new Yr}function xe(e){switch(typeof e){case"bigint":return h.int;case"number":return h.float;case"boolean":return h.bool;case"string":return h.str;case"undefined":return h.NoneType}return e===null?h.NoneType:Array.isArray(e)?e.cls||h.list:e.typ()}const N=e=>{const t=xe(e);return t.tp||t.name},ie=e=>typeof e=="object"&&e!==null&&!!e.cls,m_=/[\uD800-\uDFFF]/;let Ms="",Cs=null,Go="",Wo=null;function wn(e){if(e.length<2)return null;if(e===Ms)return Cs;if(e===Go){const n=Wo;return Go=Ms,Wo=Cs,Ms=e,Cs=n,n}const t=m_.test(e)?Array.from(e):null;return Go=Ms,Wo=Cs,Ms=e,Cs=t,t}const qe=e=>{const t=wn(e);return t?t.length:e.length};function h_(e){const t=e[0]==="-"?"-":"+";let n=e.replace(/^[+-]/,"");return n.length<2&&(n="0"+n),t+n}function Rn(e){if(Number.isNaN(e))return"nan";if(e===1/0)return"inf";if(e===-1/0)return"-inf";if(e===0)return Object.is(e,-0)?"-0.0":"0.0";const t=Math.abs(e);if(t>=1e16||t<1e-4){const[r,s]=e.toExponential().split("e");return r+"e"+h_(s)}let n=String(e);return n.includes(".")||(n+=".0"),n}const g_=/[\p{C}\p{Z}]/u;function Ql(e,t){const n=e.codePointAt(0);return e===`
`?"\\n":e==="	"?"\\t":e==="\r"?"\\r":n<32||n===127?"\\x"+n.toString(16).padStart(2,"0"):e===" "?e:t&&n>126||g_.test(e)?n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0"):e}function at(e,t){const n=e.includes("'")&&!e.includes('"')?'"':"'";let r=n;for(const s of e)s==="\\"?r+="\\\\":s===n?r+="\\"+n:s<" "||s>"~"?r+=Ql(s,t):r+=s;return r+n}function Ko(e,t="b"){let n=!1,r=!1;for(const o of e)o===39?r=!0:o===34&&(n=!0);const s=r&&!n?'"':"'";let i=t+s;for(const o of e)o===92?i+="\\\\":o===s.charCodeAt(0)?i+="\\"+s:o===10?i+="\\n":o===13?i+="\\r":o===9?i+="\\t":o<32||o>=127?i+="\\x"+o.toString(16).padStart(2,"0"):i+=String.fromCharCode(o);return i+s}const ef=10n**4290n;function Zr(e){const t=b?b.maxDigits:4300;if(t>0&&(e>=ef||e<=-ef)){if(Vt(e)>t*3.33+8)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);const n=e.toString();if(n.length-(e<0n?1:0)>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);return n}return e.toString()}const Ho=new Set;function jt(e,t,n,r){if(Ho.has(e))return t+"..."+n;Ho.add(e);try{return t+r()+n}finally{Ho.delete(e)}}function J(e){switch(typeof e){case"bigint":return Zr(e);case"number":return Rn(e);case"boolean":return e?"True":"False";case"string":return at(e);case"undefined":return"None"}if(e===null)return"None";if(e.cls){const t=Re(e.cls,"__repr__");if(t!==void 0&&!t.dflt)return tf(t,e,"__repr__")}return Array.isArray(e)?jt(e,"[","]",()=>e.map(J).join(", ")):Ai(e)}function ce(e){if(typeof e=="string")return e;if(typeof e=="object"&&e!==null&&e.cls){const t=Re(e.cls,"__str__");if(t!==void 0&&!t.dflt)return tf(t,e,"__str__");if(e instanceof be&&typeof e.v=="string")return e.v;if(e.cls===h.mappingproxy)return J(xn(e))}return J(e)}function tf(e,t,n){const r=B(e instanceof Ce||e.meth?new it(t,e):e,e instanceof Ce||e.meth?[]:[t],null);if(typeof Z(r)!="string")throw c("TypeError",`${n} returned non-string (type ${N(r)})`);return Z(r)}const Yo=e=>Number.isInteger(e)&&Math.abs(e)<1e16?String(e):Rn(e);function nf(e){const t=r=>Object.is(r,-0)?"-0":Yo(r),n=t(e.im)+"j";return e.re===0&&!Object.is(e.re,-0)?n:"("+t(e.re)+(n[0]==="-"?"":"+")+n+")"}function Ai(e){if(e instanceof E)return jt(e,"(",")",()=>e.items.map(J).join(", ")+(e.items.length===1?",":""));if(e instanceof M)return jt(e,e.cls===h.mappingproxy?"mappingproxy({":"{",e.cls===h.mappingproxy?"})":"}",()=>[...e.m.values()].map(([t,n])=>J(t)+": "+J(n)).join(", "));if(e instanceof G){const t=N(e);if(!e.m.size)return t+"()";const n=jt(e,"{","}",()=>ji(e).map(J).join(", "));return t==="set"?n:`${t}(${n})`}if(e instanceof z)return nf(e);if(e instanceof Oe)return e.step===1n?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`;if(e instanceof v)return e.mut?`${N(e)}(${Ko(e.a)})`:Ko(e.a);if(e instanceof $e)return`slice(${J(e.start)}, ${J(e.stop)}, ${J(e.step)})`;if(e instanceof Ce)return`<function ${e.qualname} at ${mr(e)}>`;if(e instanceof Ee)return e.meth?`<method '${e.name}' objects>`:`<built-in function ${e.name}>`;if(e instanceof nn)return`<built-in method ${e.name} of ${N(e.self)} object at ${mr(e)}>`;if(e instanceof it)return`<bound method ${e.f.qualname||e.f.name} of ${J(e.self)}>`;if(e instanceof Je)return`<module '${e.name}' (built-in)>`;if(e instanceof K)return e.module==="builtins"?`<class '${e.qualname}'>`:`<class '${e.module}.${e.qualname}'>`;if(e instanceof rt){let t=e.within;for(;t&&!t.f;)t=t.parent;return`<${N(e)} object ${e.f?e.f.qualname:(t?t.f.qualname+".<locals>.":"")+e.name} at ${mr(e)}>`}return e instanceof Fe?e.rep?e.rep():`<${e.name} object at ${mr(e)}>`:e instanceof We?jt(e,`dict_${e.kind}([`,"])",()=>te(e).map(J).join(", ")):e instanceof bt?`<property object at ${mr(e)}>`:e instanceof Tt?`<staticmethod(${J(e.f)})>`:e instanceof Ge?`<classmethod(${J(e.f)})>`:e instanceof Si?`<super: <class '${e.start.name}'>, <${N(e.obj)} object>>`:e instanceof lt?Xo(e.origin)+"["+e.args.map(Xo).join(", ")+"]":e instanceof vt?e.args.map(Xo).join(" | "):e instanceof Xr?e.name:e instanceof be?J(e.v):e instanceof ue?`<${e.cls.module==="builtins"?"":e.cls.module+"."}${e.cls.qualname} object at ${mr(e)}>`:typeof e.repr=="function"?e.repr():"<object>"}const Xo=e=>e instanceof K?e.module==="builtins"?e.qualname:e.module+"."+e.qualname:e===null?"None":e===vs?"...":J(e),ge=e=>typeof e=="bigint"||typeof e=="boolean",ye=e=>typeof e=="bigint"||typeof e=="number"||typeof e=="boolean",ne=e=>typeof e=="boolean"?e?1n:0n:e,sn=e=>e<0n?-e:e;function mt(e){if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;const t=Number(e);if(!Number.isFinite(t))throw c("OverflowError","int too large to convert to float");return t}function Vt(e){if(e=sn(e),e===0n)return 0;const t=e.toString(16);return(t.length-1)*4+(32-Math.clz32(parseInt(t[0],16)))}function Oi(e,t){const n=e/t;return e%t!==0n&&e<0n!=t<0n?n-1n:n}function $i(e,t){const n=e%t;return n!==0n&&n<0n!=t<0n?n+t:n}function y_(e,t){let n=e%t;return n!==0?n<0!=t<0&&(n+=t):n=t<0?-0:0,n}function w_(e,t){const n=e%t;let r=(e-n)/t;if(n&&t<0!=n<0&&(r-=1),r){const s=Math.floor(r);return r-s>.5?s+1:s}return 0*(e/t)||0*Math.sign(e/t)}function rf(e,t){const n=Number(e),r=Number(t);if(Math.abs(n)<=9007199254740992&&Math.abs(r)<=9007199254740992)return n/r;const s=sn(e),i=sn(t),o=Math.min(1076,Math.max(0,64-(Vt(s)-Vt(i)))),a=s<<BigInt(o);let l=a/i;l*i!==a&&(l|=1n),o===1076&&l<18014398509481984n&&(l=(l>>2n)+((l&3n)===3n||(l&7n)===6n?1n:0n)<<2n);const u=Math.min(o,1e3),f=Number(l)/2**u/2**(o-u);if(!Number.isFinite(f))throw c("OverflowError","integer division result too large for a float");return e<0n!=t<0n?-f:f}function b_(e,t){if(t<0n){if(e===0n)throw c("ZeroDivisionError","zero to a negative power");return In(mt(e),Number(t))}if(e===0n||e===1n)return t===0n?1n:e;if(e===-1n)return t%2n===0n?1n:-1n;if(BigInt(Vt(e))*t>4000000n)throw c("MemoryError","this number would be gigantic (more than a million digits)!");return e**t}const x_=()=>c("OverflowError","cannot fit 'int' into an index-sized integer");function vi(e,t){if(t>9223372036854775807n||t<-9223372036854775808n)throw x_();const n=t<0n?0:Number(t),r=typeof e=="string"||Array.isArray(e)?e.length:e instanceof v?e.a.length:e.items.length;if(r*n>4e6)throw c("MemoryError","that would be way too long!");if(typeof e=="string")return e.repeat(n);const s=Array.isArray(e)?e:e instanceof v?e.a:e.items,i=[];if(r)for(let o=0;o<n;o++)for(const a of s)i.push(a);return e instanceof v?new v(i,e.mut):Array.isArray(e)?i:new E(i)}const sf=e=>e instanceof z?e:new z(mt(e),0),Zo=e=>e<0||Object.is(e,-0),At=(e,t)=>Zo(e)===Zo(t)?e:-e,Ln=e=>At(Math.abs(e)===1/0?1:0,e),zn=e=>Number.isNaN(e)?0:e;function Jo(e,t){let n=e.re,r=e.im,s=t.re,i=t.im;const o=n*s,a=r*i,l=n*i,u=r*s,f=o-a,_=l+u,d=(g,x)=>Math.abs(g)===1/0||Math.abs(x)===1/0;if(Number.isNaN(f)&&Number.isNaN(_)){let g=!1;if(d(n,r)&&(n=Ln(n),r=Ln(r),s=zn(s),i=zn(i),g=!0),d(s,i)&&(s=Ln(s),i=Ln(i),n=zn(n),r=zn(r),g=!0),!g&&(d(o,a)||d(l,u))&&(n=zn(n),r=zn(r),s=zn(s),i=zn(i),g=!0),g)return new z(1/0*(n*s-r*i),1/0*(n*i+r*s))}return new z(f,_)}function of(e,t,n){const r=Math.abs(n.re),s=Math.abs(n.im),i=t===void 0?0:t;let o=NaN,a=NaN;if(r>=s){if(r===0)throw c("ZeroDivisionError","division by zero");const l=n.im/n.re,u=n.re+n.im*l;t===void 0?(o=e/u,a=-e*l/u):(o=(e+t*l)/u,a=(t-e*l)/u)}else if(s>=r){const l=n.re/n.im,u=n.re*l+n.im;t===void 0?(o=e*l/u,a=-e/u):(o=(e*l+t)/u,a=(t*l-e)/u)}if(Number.isNaN(o)&&Number.isNaN(a)){if((Math.abs(e)===1/0||Math.abs(i)===1/0)&&Number.isFinite(r)&&Number.isFinite(s)){const l=Ln(e),u=Ln(i);o=1/0*(l*n.re+u*n.im),a=1/0*(u*n.re-l*n.im)}else if((r===1/0||s===1/0)&&Number.isFinite(e)&&Number.isFinite(i)){const l=Ln(n.re),u=Ln(n.im);o=0*(e*l+i*u),a=0*(i*l-e*u)}}return new z(o,a)}const Qo=(e,t)=>of(e.re,e.im,t);function af(e,t){let n;if(t.im===0&&Number.isInteger(t.re)&&Math.abs(t.re)<=100){let r=Math.abs(t.re),s=e;for(n=new z(1,0);r>0;)r&1&&(n=Jo(n,s)),r>>=1,r&&(s=Jo(s,s));if(t.re<=0){if(n.re===0&&n.im===0)throw c("ZeroDivisionError","zero to a negative or complex power");n=Qo(new z(1,0),n)}}else{if(e.re===0&&e.im===0){if(t.im!==0||t.re<0)throw c("ZeroDivisionError","zero to a negative or complex power");return new z(0,0)}const r=gt([e.re,e.im]),s=xt(e.im,e.re);let i=In(r,t.re),o=s*t.re;t.im!==0&&(i*=Nn(-s*t.im),o+=t.im*ut(r)),n=new z(i*Xn(o),i*kn(o))}if(Math.abs(n.re)===1/0||Math.abs(n.im)===1/0)throw c("OverflowError","complex exponentiation");return n}function E_(e,t,n){const r=t instanceof z,s=n instanceof z,i=r?t:mt(t),o=s?n:mt(n);switch(e){case"+":return r&&s?new z(i.re+o.re,i.im+o.im):r?new z(i.re+o,i.im):new z(i+o.re,o.im);case"-":return r&&s?new z(i.re-o.re,i.im-o.im):r?new z(i.re-o,i.im):new z(i-o.re,-o.im);case"*":return r&&s?Jo(i,o):r?new z(i.re*o,i.im*o):new z(i*o.re,i*o.im);case"/":if(!r)return of(i,void 0,o);if(s)return Qo(i,o);if(o===0)throw c("ZeroDivisionError","division by zero");return new z(i.re/o,i.im/o);case"**":return af(sf(t),sf(n))}return H}const lf={"+":"add","-":"sub","*":"mul","/":"truediv","//":"floordiv","%":"mod","**":"pow","@":"matmul","&":"and","|":"or","^":"xor","<<":"lshift",">>":"rshift"};function He(e,t,n){const r=typeof t,s=typeof n;if((r==="bigint"||r==="boolean")&&(s==="bigint"||s==="boolean")){const i=ne(t),o=ne(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0n)throw c("ZeroDivisionError","division by zero");return rf(i,o);case"//":if(o===0n)throw c("ZeroDivisionError","division by zero");return Oi(i,o);case"%":if(o===0n)throw c("ZeroDivisionError","division by zero");return $i(i,o);case"**":return b_(i,o);case"&":return r==="boolean"&&s==="boolean"?t&&n:i&o;case"|":return r==="boolean"&&s==="boolean"?t||n:i|o;case"^":return r==="boolean"&&s==="boolean"?t!==n:i^o;case"<<":if(o<0n)throw c("ValueError","negative shift count");if(o>4000000n)throw c("MemoryError","shift too large");return i<<o;case">>":if(o<0n)throw c("ValueError","negative shift count");return i>>o}}else if((r==="number"||r==="bigint"||r==="boolean")&&(s==="number"||s==="bigint"||s==="boolean")){const i=mt(t),o=mt(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0)throw c("ZeroDivisionError","division by zero");return i/o;case"//":if(o===0)throw c("ZeroDivisionError","division by zero");return w_(i,o);case"%":if(o===0)throw c("ZeroDivisionError","division by zero");return y_(i,o);case"**":{if(i===0&&o<0)throw c("ZeroDivisionError","zero to a negative power");if(i<0&&!Number.isInteger(o)&&Number.isFinite(o))return af(new z(i,0),new z(o,0));const a=In(i,o);if(!Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o))throw c("OverflowError","(34, 'Numerical result out of range')");return a}}}else if(r==="string"&&s==="string"&&e==="+")return t+n;return N_(e,t,n)}function Jr(e,t,n){const r=c("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${N(t)}' and '${N(n)}'`);return r.a=t,r.b=n,r}function N_(e,t,n){if(ie(t)||ie(n)){const i=cf(e,t,n);if(i!==H)return i}if(t instanceof be||n instanceof be)return k_(e,t,n);const r=typeof t,s=typeof n;switch(e){case"+":if(Array.isArray(t)&&Array.isArray(n))return t.concat(n);if(t instanceof E&&n instanceof E)return new E(t.items.concat(n.items));if(t instanceof v&&n instanceof v)return new v(t.a.concat(n.a),t.mut);if(r==="string")throw c("TypeError",`can only concatenate str (not "${N(n)}") to str`);if(Array.isArray(t))throw c("TypeError",`can only concatenate list (not "${N(n)}") to list`);if(t instanceof E)throw c("TypeError",`can only concatenate tuple (not "${N(n)}") to tuple`);if(t instanceof v)throw c("TypeError",`can't concat ${N(n)} to ${N(t)}`);break;case"*":{const i=Bn(t);if(i||Bn(n))return ff(i?t:n,i?n:t);break}case"%":if(r==="string")return Za(t,n);if(t instanceof v)return new v(Array.from(Za(Pe(t.a),n,!0),i=>i.charCodeAt(0)&255),t.mut);break;case"|":case"&":case"-":case"^":{const i=hr(t),o=hr(n);if(i&&o)return If(e,i,o,t instanceof G?t.frozen:!1);if(i&&t instanceof We||o&&n instanceof We){const a=new G(!1),l=new G(!1);return Gn(a,t),Gn(l,n),If(e,a,l,!1)}if(e==="|"&&t instanceof M&&n instanceof M){const a=xn(t);for(const l of n.m.values())Ne(a,l[0],l[1]);return a}if(e==="|"&&uf(t)&&uf(n)&&(t!==null||n!==null))return new vt([...t instanceof vt?t.args:[t],...n instanceof vt?n.args:[n]]);break}}if(t instanceof z&&(ye(n)||n instanceof z)||n instanceof z&&ye(t)){const i=E_(e,t,n);if(i!==H)return i;throw Jr(e,t,n)}throw Jr(e,t,n)}const Bn=e=>typeof e=="string"||Array.isArray(e)||e instanceof E||e instanceof v;function ff(e,t){const n=Te(t);if(n===null)throw c("TypeError",`can't multiply sequence by non-int of type '${N(t)}'`);return vi(e,n)}function k_(e,t,n){const r=Z(t),s=Z(n),i=a=>typeof a=="string",o=a=>ye(a)||a instanceof z;if(e==="%"&&i(r))return Za(r,n);if(o(r)&&o(s))try{return He(e,r,s)}catch(a){throw a instanceof fe&&a.b===s&&a.a===r?Jr(e,t,n):a}if(e==="+"&&i(r)&&i(s)||e==="%"&&r instanceof v)return He(e,r,s);if(e==="+"&&i(r))throw c("TypeError",`can only concatenate str (not "${N(n)}") to str`);if(e==="+"&&Array.isArray(r))throw c("TypeError",`can only concatenate list (not "${N(n)}") to list`);if(e==="+"&&r instanceof E)throw c("TypeError",`can only concatenate tuple (not "${N(n)}") to tuple`);if(e==="+"&&r instanceof v)throw c("TypeError",`can't concat ${N(n)} to ${N(t)}`);if(e==="*"&&(Bn(r)||Bn(s)))return ff(Bn(r)?r:s,Bn(r)?n:t);throw Jr(e,t,n)}const uf=e=>e instanceof K||e===null||e instanceof vt||e instanceof lt;function hr(e){if(e instanceof G)return e;if(e instanceof We&&e.kind!=="values"){const t=new G(!1);return Gn(t,e),t}return null}function cf(e,t,n){const r="__"+lf[e]+"__",s="__r"+lf[e]+"__",i=xe(t),o=xe(n),a=i.user?F(i,r):void 0;let l=o!==i&&o.user?F(o,s):void 0;if(l!==void 0&&a!==void 0&&me(o,i)){const u=U(l,n,[t]);if(u!==H)return u;l=void 0}if(a!==void 0){const u=U(a,t,[n]);if(u!==H)return u}else if(l!==void 0&&t instanceof be&&n instanceof be&&ye(t.v)&&ye(n.v)&&!me(o,i))return H;if(l!==void 0){const u=U(l,n,[t]);if(u!==H)return u}return H}function Pn(e,t){const n=typeof t;if(e==="not")return!j(t);if(e==="-"){if(n==="bigint"||n==="number")return-t;if(n==="boolean")return t?-1n:0n;if(t instanceof z)return new z(-t.re,-t.im)}else if(e==="+"){if(ye(t))return ne(t);if(t instanceof z)return t}else if(ge(t))return~ne(t);if(ie(t)){const r=F(t.cls,e==="-"?"__neg__":e==="+"?"__pos__":"__invert__");if(r!==void 0)return U(r,t,[]);if(t instanceof be&&ye(t.v)&&(e!=="~"||ge(t.v)))return Pn(e,t.v)}throw c("TypeError",`bad operand type for unary ${e}: '${N(t)}'`)}function tt(e,t){if(e===t)return!0;const n=typeof e,r=typeof t;if(n==="object"&&e!==null||r==="object"&&t!==null){if(ie(e)||ie(t)){const s=Ds("==",e,t);if(s!==H)return j(s)}return ea(e,t)}return n==="string"||r==="string"?!1:ye(e)&&ye(t)?ne(e)==ne(t)||e!==e&&t!==t:!1}function Fs(e,t){if(ie(e)||ie(t)){const n=Ds("==",e,t);return n!==H?n:e===t||ea(e,t)}return e===t||(e===e||t===t)&&tt(e,t)}function I_(e,t){if(ie(e)||ie(t)){const n=Ds("!=",e,t);return n!==H?n:e!==t&&!ea(e,t)}return!Fs(e,t)}function Un(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n]&&!tt(e[n],t[n]))return rn(n),!1;return rn(e.length),!0}function ea(e,t){if(e instanceof be||t instanceof be)return Fs(Z(e),Z(t));if(Array.isArray(e))return Array.isArray(t)&&Un(e,t);if(e instanceof E)return t instanceof E&&Un(e.items,t.items);if(e instanceof M){if(!(t instanceof M)||e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ht(t,n[0]);if(r===void 0||r!==n[1]&&!tt(n[1],r))return!1}return!0}if(e instanceof G||e instanceof We){const n=hr(e),r=hr(t);return!n||!r?e instanceof We&&t instanceof We&&e.kind==="values"?e===t:!1:n.m.size===r.m.size&&Wn(n,r)}if(e instanceof Oe){if(!(t instanceof Oe))return!1;const n=e.length;return n!==t.length?!1:n===0n||e.start===t.start&&(n===1n||e.step===t.step)}if(e instanceof z||t instanceof z){const[n,r]=e instanceof z?[e,t]:[t,e];return r instanceof z?n.re===r.re&&n.im===r.im:ye(r)&&n.im===0&&tt(n.re,r)}return e instanceof v?t instanceof v&&Un(e.a,t.a):e instanceof $e?t instanceof $e&&tt(e.start,t.start)&&tt(e.stop,t.stop)&&tt(e.step,t.step):e instanceof it?t instanceof it&&e.self===t.self&&e.f===t.f:e instanceof nn?t instanceof nn&&e.self===t.self&&e.name===t.name:e instanceof lt?t instanceof lt&&e.origin===t.origin&&Un(e.args,t.args):!1}function T_(e,t){const n=Z(e),r=Z(t);return ye(n)&&ye(r)||typeof n=="string"&&typeof r=="string"||Array.isArray(n)&&Array.isArray(r)||n instanceof E&&r instanceof E||n instanceof G&&r instanceof G||n instanceof M&&r instanceof M||n instanceof v&&r instanceof v}const S_={"<":">",">":"<","<=":">=",">=":"<=","==":"==","!=":"!="},_f={"<":"__lt__",">":"__gt__","<=":"__le__",">=":"__ge__","==":"__eq__","!=":"__ne__"};function ta(e,t,n,r){if(!e.user)return;let s=F(e,_f[r]);if(s!==void 0)return U(s,t,[n]);if(r!=="!="||e.layout!=="object"&&e.layout!=="exc"||(s=F(e,"__eq__"))===void 0)return;const i=U(s,t,[n]);return i===H?i:!j(i)}function Ds(e,t,n){const r=xe(t),s=xe(n),i=S_[e],o=s!==r&&s.user&&me(s,r);let a;if(o&&(a=ta(s,n,t,i),a!==void 0&&a!==H))return a;if(a=ta(r,t,n,e),a===void 0){if(r.user&&r.layout!=="object"&&r.layout!=="exc"&&(e==="!="||!o&&s.user&&F(s,_f[i])!==void 0)&&T_(t,n))return wr(e,lr(t),lr(n))}else if(a!==H)return a;return!o&&(a=ta(s,n,t,i),a!==void 0&&a!==H)?a:H}function Mi(e,t,n){return e==="<"?t<n:e==="<="?t<=n:e===">"?t>n:t>=n}function gr(e,t,n){const r=typeof t,s=typeof n;return(r==="bigint"||r==="number")&&(s==="bigint"||s==="number")||r==="string"&&s==="string"?Mi(e,t,n):ye(t)&&ye(n)?Mi(e,ne(t),ne(n)):A_(e,t,n)}function A_(e,t,n){if(ie(t)||ie(n)){const r=Ds(e,t,n);if(r!==H)return j(r)}return df(e,t,n)}function df(e,t,n){if(t instanceof be||n instanceof be){const i=Z(t),o=Z(n);if(ye(i)&&ye(o)||typeof i=="string"&&typeof o=="string")return gr(e,i,o)}if(Array.isArray(t)&&Array.isArray(n))return yr(e,t,n);if(t instanceof E&&n instanceof E)return yr(e,t.items,n.items);if(t instanceof v&&n instanceof v)return yr(e,t.a,n.a);const r=t instanceof G||t instanceof We&&t.kind!=="values"?hr(t):null,s=r&&(n instanceof G||n instanceof We&&n.kind!=="values")?hr(n):null;if(r&&s){const i=r.m.size,o=s.m.size;switch(e){case"<=":return i<=o&&Wn(r,s);case"<":return i<o&&Wn(r,s);case">=":return i>=o&&Wn(s,r);case">":return i>o&&Wn(s,r)}}throw c("TypeError",`'${e}' not supported between instances of '${N(t)}' and '${N(n)}'`)}function yr(e,t,n){const r=Math.min(t.length,n.length);for(let s=0;s<r;s++)if(t[s]!==n[s]&&!tt(t[s],n[s]))return gr(e,t[s],n[s]);return Mi(e,t.length,n.length)}function Ci(e,t){return e===t?!0:typeof e==typeof t&&(typeof e=="bigint"||typeof e=="number")&&e===t}function jn(e,t){if(typeof e=="string"){if(typeof Z(t)!="string")throw c("TypeError",`'in <string>' requires string as left operand, not ${N(t)}`);return e.includes(Z(t))}if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__contains__");if(n===null)throw c("TypeError",`'${N(e)}' object is not a container`);if(n!==void 0)return j(U(n,e,[t]));if(e instanceof be&&typeof e.v=="string")return jn(e.v,t);if(F(e.cls,"__iter__")!==void 0||e instanceof ue&&!(e instanceof be))return Fi(e,t)}if(Array.isArray(e))return pf(e,t);if(e instanceof E)return pf(e.items,t);if(e instanceof M)return Li(e,t);if(e instanceof G)return Ef(e,t);if(e instanceof Oe){if(t instanceof be&&F(t.cls,"__eq__")===void 0&&(t=t.v),!ye(t))return Fi(e,t);let n=ne(t);if(typeof n=="number"){if(!Number.isInteger(n))return!1;n=BigInt(n)}const{start:r,stop:s,step:i}=e;return(i>0n?n<r||n>=s:n>r||n<=s)?!1:(n-r)%i===0n}if(e instanceof We){if(e.kind==="keys")return Li(e.d,t);if(e.kind==="items"){if(!(t instanceof E)||t.items.length!==2)return!1;const n=ht(e.d,t.items[0]);return n!==void 0&&tt(n,t.items[1])}return Fi(e,t)}if(e instanceof v){if(ge(t))return e.a.includes(Number(ne(t)));if(t instanceof v)return Pe(e.a).includes(Pe(t.a));throw c("TypeError",`a bytes-like object is required, not '${N(t)}'`)}if(e===null||typeof e!="object"||e instanceof be||e instanceof Ce||e instanceof Ee)throw c("TypeError",`argument of type '${N(e)}' is not a container or iterable`);return Fi(e,t)}function pf(e,t){for(let n=0;n<e.length;n++)if(e[n]===t||tt(t,e[n]))return rn(n),!0;return rn(e.length),!1}function Fi(e,t){let n;try{n=re(e)}catch(r){throw r instanceof fe&&r.pyType==="TypeError"?c("TypeError",`argument of type '${N(e)}' is not a container or iterable`):r}for(let r=n();r!==T;r=n())if(Se(),r===t||tt(t,r))return!0;return!1}function wr(e,t,n){switch(e){case"==":return Fs(t,n);case"!=":return I_(t,n);case"in":return jn(n,t);case"not in":return!jn(n,t);case"is":return Ci(t,n);case"is not":return!Ci(t,n)}if(ie(t)||ie(n)){const r=Ds(e,t,n);return r!==H?r:df(e,t,n)}return gr(e,t,n)}function j(e){switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0;case"undefined":return!1}if(e===null)return!1;if(e.cls){const t=F(e.cls,"__bool__");if(t!==void 0){const r=U(t,e,[]);if(typeof r!="boolean")throw c("TypeError",`__bool__ should return bool, returned ${N(r)}`);return r}if(F(e.cls,"__len__")!==void 0)return It(e)>0n;if(e instanceof be)return j(e.v)}return Array.isArray(e)?e.length>0:e instanceof E?e.items.length>0:e instanceof M||e instanceof G?e.m.size>0:e instanceof Oe?e.length>0n:e instanceof z?e.re!==0||e.im!==0:e instanceof v?e.a.length>0:e instanceof We?e.d.m.size>0:!0}let Vn=0,bn=0;const Di=(1n<<61n)-1n;function qs(e){bn=e>>>0,Vn=Math.floor(e/4294967296)>>>0}function na(e){const t=BigInt.asUintN(64,e);bn=Number(t&0xffffffffn),Vn=Number(t>>32n)}const Qr=()=>BigInt.asIntN(64,BigInt(Vn)<<32n|BigInt(bn));function ra(e){let t=sn(e)%Di;return e<0n&&(t=-t),t===-1n?-2n:t}const ft=new DataView(new ArrayBuffer(8));function sa(e){ft.setFloat64(0,e);const t=ft.getUint32(0),n=ft.getUint32(4),r=t>>>20&2047;let s=BigInt(t&1048575)*4294967296n+BigInt(n);return r&&(s+=1n<<52n),[e<0?-s:s,(r||1)-1075]}function ia(e){if(Number.isInteger(e))return Math.abs(e)<9007199254740992?BigInt(e===-1?-2:e):ra(BigInt(e));if(!Number.isFinite(e))return Number.isNaN(e)?0n:e>0?314159n:-314159n;const[t,n]=sa(e);let r=sn(t)%Di*((1n<<BigInt((n%61+61)%61))%Di)%Di;return e<0&&(r=-r),r===-1n?-2n:r}function mf(e){let t=2166136261,n=2538058380;for(let r=0;r<e.length;r++){const s=e.charCodeAt(r);t=Math.imul(t^s,16777619),n=Math.imul(n^s,1540483477),n^=n>>>15}bn=t>>>0,Vn=n>>>0,bn===4294967295&&Vn===4294967295&&(bn=4294967294)}let oa=0,aa=0;function hf(e,t,n,r){const s=t&65535,i=t>>>16,o=r&65535,a=r>>>16,l=s*a+i*o,u=s*o+l%65536*65536;aa=u>>>0,oa=i*a+Math.floor(l/65536)+Math.floor(u/4294967296)+Math.imul(e,r)+Math.imul(t,n)>>>0}function Rs(e){let t=668265263,n=374761413;for(let i=0;i<e.length;i++){la(e[i]),hf(Vn,bn,3266489917,668265295);const o=n+aa;n=o>>>0,t=t+oa+(o>4294967295?1:0)>>>0;const a=(t<<31|n>>>1)>>>0,l=(n<<31|t>>>1)>>>0;hf(a,l,2654435761,2246822535),t=oa,n=aa}const r=(375633078^e.length)>>>0,s=n+r;n=s>>>0,t=t+668265263+(s>4294967295?1:0)>>>0,t===4294967295&&n===4294967295&&(t=0,n=1546275796),Vn=t,bn=n}function O_(e){const t=(1n<<64n)-1n,n=s=>(s^89869747n^s<<16n&t)*3644798167n&t;let r=0n;for(const s of e.m.values())r^=n(BigInt(s[1])<<32n|BigInt(s[2]));return r^=(BigInt(e.m.size)+1n)*1927868237n&t,r^=r>>11n^r>>25n,r=r*69069n+907133923n&t,r===t&&(r=590923713n),BigInt.asIntN(64,r)}function la(e){switch(typeof e){case"bigint":if(e>=-9007199254740991n&&e<=9007199254740991n){const t=Number(e);qs(t===-1?-2:t);return}na(ra(e));return;case"boolean":qs(e?1:0);return;case"number":if(Number.isInteger(e)&&Math.abs(e)<9007199254740992){qs(e===-1?-2:e);return}na(ia(e));return;case"string":mf(e);return;case"undefined":qs(4238894112);return}if(e===null){qs(4238894112);return}if(e instanceof E&&!(e.cls&&F(e.cls,"__hash__")!==void 0)){Rs(e.items);return}na(on(e))}function on(e){if(typeof e!="object"||e===null||e instanceof E&&!e.cls)return la(e),Qr();if(e.cls){const t=Re(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${N(e)}'`);if(t!==void 0&&!t.dflt){let n=U(t,e,[]);if(!ge(n))throw c("TypeError","__hash__ method should return an integer");return n=ne(n),n>=-(2n**63n)&&n<2n**63n&&n!==-1n?n:ra(n)}if(F(e.cls,"__eq__")!==void 0)throw c("TypeError",`unhashable type: '${N(e)}'`);if(e instanceof be)return on(e.v);if(e instanceof E)return Rs(e.items),Qr()}if(Array.isArray(e)||e instanceof M||e instanceof G&&!e.frozen||e instanceof v&&e.mut)throw c("TypeError",`unhashable type: '${N(e)}'`);if(e instanceof G)return O_(e);if(e instanceof z){const t=(1n<<64n)-1n;let n=BigInt.asUintN(64,ia(e.re))+1000003n*BigInt.asUintN(64,ia(e.im))&t;return n=BigInt.asIntN(64,n),n===-1n?-2n:n}return e instanceof v?(mf(Pe(e.a)),Qr()):e instanceof Oe?(Rs([e.length,e.start,e.step]),Qr()):e instanceof $e?(Rs([e.start,e.stop,e.step]),Qr()):BigInt(Dn(e))*1000003n%2305843009213693951n}const Ls=Symbol("custom");function es(e){switch(typeof e){case"bigint":return e;case"string":return e.charCodeAt(0)===0?"\0"+e:e;case"boolean":return e?1n:0n;case"number":return Number.isInteger(e)?BigInt(e):"\0f"+e;case"undefined":return"\0N"}return e===null?"\0N":e instanceof E&&!e.cls?fa(e.items):$_(e)}function fa(e){let t="\0t";for(let n=0;n<e.length;n++){const r=es(e[n]);if(typeof r=="bigint")t+="i"+r+";";else if(typeof r=="string")t+="s"+r.length+":"+r;else return Ls}return t}function $_(e){if(e.cls){const t=Re(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${N(e)}'`);if(t!==void 0&&!t.dflt||F(e.cls,"__eq__")!==void 0)return on(e),Ls;if(e instanceof E)return fa(e.items);if(e instanceof be)return es(e.v);if(!(e instanceof v||e instanceof z))return"\0o"+Dn(e)}if(Array.isArray(e)||e instanceof M||e instanceof G&&!e.frozen||e instanceof v&&e.mut)throw c("TypeError",`unhashable type: '${N(e)}'`);if(e instanceof G){const t=[];for(const n of e.m.values()){const r=n[4];if(ua(r))return Ls;t.push(typeof r=="bigint"?"i"+r+";":"s"+r.length+":"+r)}return"\0F"+t.sort().join("")}if(e instanceof z)return e.im===0?es(e.re):"\0c"+e.re+","+e.im;if(e instanceof v)return"\0b"+Pe(e.a);if(e instanceof Oe){const t=e.length;return"\0r"+t+(t===0n?"":t===1n?","+e.start:","+e.start+","+e.step)}if(e instanceof it)return"\0m"+Dn(e.self)+","+Dn(e.f);if(e instanceof $e){const t=fa([e.start,e.stop,e.step]);return t===Ls?t:"\0l"+t.slice(2)}return"\0o"+Dn(e)}const ua=e=>typeof e=="string"&&e.charCodeAt(0)===0&&e[1]==="h";function v_(e,t,n){const r=on(t),s="\0h"+r+"#";if(e.hc===void 0&&(e.hc=new Map),e.plain===void 0||e instanceof Ti){e.plain=new Map;for(const[l,u]of e)ua(l)||gf(e,l,on(u[0]))}const i=e.hc,o=i.has(s)?i.get(s):-1;let a=-1;for(let l=0;l<=o;l++){const u=e.get(s+l);if(u===void 0){a<0&&(a=l);continue}if(tt(u[0],t))return s+l}for(const l of e.plain.get(r)||[]){const u=e.get(l);if(u!==void 0&&tt(u[0],t))return l}return n?(a<0&&(a=o+1,i.set(s,a)),s+a):null}function gf(e,t,n){const r=e.plain.get(n);r===void 0?e.plain.set(n,[t]):r.includes(t)||r.push(t)}function M_(e,t,n,r){if(e.has(n))return n;const s=on(t),i="\0h"+s+"#",o=e.hc.has(i)?e.hc.get(i):-1;for(let a=0;a<=o;a++){const l=e.get(i+a);if(l!==void 0&&tt(l[0],t))return i+a}return r&&gf(e,n,s),n}const ca=(e,t,n,r)=>n===Ls?v_(e,t,r):e.hc===void 0?n:M_(e,t,n,r);function qi(e,t,n){let r;try{r=es(t)}catch(s){throw yf(s,t,"a dict key")}return ca(e,t,r,n)}function zs(e,t,n){let r;try{r=es(t)}catch(s){throw yf(s,t,"a set element")}return ca(e,t,r,n)}const Ri=e=>{e.clear(),e.hc=e.plain=void 0};function yf(e,t,n){return e instanceof fe&&Or(e)===h.TypeError?c("TypeError",`cannot use '${N(t)}' as ${n} (${Da(e)})`):e}function ht(e,t){const n=e.m.get(qi(e.m,t,!1));return n===void 0?void 0:n[1]}function Li(e,t){return e.m.has(qi(e.m,t,!1))}function Ne(e,t,n){const r=qi(e.m,t,!0),s=e.m.get(r);s!==void 0?s[1]=n:e.m.set(r,[t,n])}function ts(e,t){const n=qi(e.m,t,!1);return n!==null&&e.m.delete(n)}function xn(e){const t=new M;for(const n of e.m.values())Ne(t,n[0],n[1]);return t}function Bs(e){const t=new M;for(const[n,r]of e)Ne(t,n,r);return t}const an={dummy:!0};function wf(e,t,n,r){let s=r&t,i=n,o=r,a=-1;for(;;){const l=s+9<=t?s+9:s;for(let u=s;u<=l;u++){const f=e[u];if(f===null)return a>=0?a:u;f===an&&a<0&&(a=u)}o=(o>>>5|i<<27)>>>0,i>>>=5,s=s*5+1+o&t}}function zi(e,t){let n=8;for(;n<=t;)n*=2;const r=e.t,s=new Array(n).fill(null),i=n-1;for(let o=0;o<r.length;o++){const a=r[o];if(a!==null&&a!==an){const l=wf(s,i,a[1],a[2]);s[l]=a,a[3]=l}}e.t=s,e.mask=i,e.fill=e.m.size}function bf(e,t,n,r,s){const i=wf(e.t,e.mask,r,s),o=e.t[i]===an,a=[t,r,s,i,n];e.t[i]=a,e.m.set(n,a),o||(e.fill++,e.fill*5>=e.mask*3&&zi(e,e.m.size>5e4?e.m.size*2:e.m.size*4))}function En(e,t){const n=zs(e.m,t,!0);return e.m.has(n)?!1:(la(t),bf(e,t,n,Vn,bn),!0)}const Bi=(e,t,n)=>e.hc===void 0&&!ua(t[4])?t[4]:zs(e,t[0],n);function Pi(e,t){const n=Bi(e.m,t,!0);return e.m.has(n)?!1:(bf(e,t[0],n,t[1],t[2]),!0)}const xf=(e,t)=>zs(e.m,t instanceof G&&!t.frozen&&!t.cls?Lt(t,!0):t,!1),Ef=(e,t)=>e.m.has(xf(e,t)),_a=(e,t)=>e.m.has(Bi(e.m,t,!1));function Ui(e,t){const n=e.m.get(t);return n===void 0?!1:(e.t[n[3]]=an,e.m.delete(t),!0)}const Nf=(e,t)=>Ui(e,xf(e,t));function Ps(e){Ri(e.m),e.t=[null,null,null,null,null,null,null,null],e.mask=7,e.fill=0}function Us(e){const t=[];for(const n of e.t)n!==null&&n!==an&&t.push(n);return t}const ji=e=>Us(e).map(t=>t[0]);function js(e,t){const n=t.m.size;if(!(t===e||n===0)){if((e.fill+n)*5>=e.mask*3&&zi(e,(e.m.size+n)*2),e.fill===0&&e.mask===t.mask&&t.fill===n&&e.m.hc===void 0&&t.m.hc===void 0){for(let r=0;r<=t.mask;r++){const s=t.t[r];if(s!==null){const i=[s[0],s[1],s[2],r,s[4]];e.t[r]=i,e.m.set(s[4],i)}}e.fill=n;return}for(let r=0;r<=t.mask;r++){const s=t.t[r];s!==null&&s!==an&&Pi(e,s)}}}function Gn(e,t){if(t instanceof G){js(e,t);return}if(t instanceof M){const r=t.m.size;(e.fill+r)*5>=e.mask*3&&zi(e,(e.m.size+r)*2);for(const s of t.m.values())En(e,s[0]);return}const n=re(t);for(let r=n();r!==T;r=n())Se(),En(e,r)}function Lt(e,t){const n=new G(t);return js(n,e),n}function br(e,t){const n=new G(t);return Gn(n,e),n}function Wn(e,t){for(const n of e.m.values())if(!_a(t,n))return!1;return!0}const C_=(e,t)=>ca(e.m,t,es(t),!1);function ns(e,t,n){const r=new G(n);if(e===t)return Lt(e,n);if(t instanceof G){let i=e,o=t;if(o.m.size>i.m.size){const a=i;i=o,o=a}for(const a of Us(o))_a(i,a)&&Pi(r,a);return r}const s=re(t);for(let i=s();i!==T&&!(e.m.has(C_(e,i))&&(En(r,i),r.m.size>=e.m.size));i=s());return r}function Vi(e,t){if(e===t){Ps(e);return}if(t instanceof G){const n=t.m.size>>3>e.m.size?ns(e,t,!1):t;for(const r of Us(n))Ui(e,Bi(e.m,r,!1))}else{const n=re(t);for(let r=n();r!==T;r=n())Ui(e,zs(e.m,r,!1))}e.fill-e.m.size>e.mask>>2&&zi(e,e.m.size>5e4?e.m.size*2:e.m.size*4)}function kf(e,t,n){const r=t instanceof G||t instanceof M?t.m.size:-1;if(r<0||e.m.size>>2>r){const o=Lt(e,n);return Vi(o,t),o}const s=new G(n),i=t instanceof G?t:br(t,!1);for(const o of Us(e))_a(i,o)||Pi(s,o);return s}function Gi(e,t){if(e===t){Ps(e);return}const n=t instanceof G?t:br(t,!1);for(const r of Us(n))Ui(e,Bi(e.m,r,!1))||Pi(e,r)}function If(e,t,n,r){switch(e){case"|":{const s=Lt(t,r);return js(s,n),s}case"&":return ns(t,n,r);case"-":return kf(t,n,r);case"^":{const s=Lt(n,r);return Gi(s,t),s}}return H}function F_(e){if(!e.m.size)throw Dt("pop from an empty set");let t=e.finger&e.mask;for(;e.t[t]===null||e.t[t]===an;)t++,t>e.mask&&(t=0);const n=e.t[t];return e.t[t]=an,e.m.delete(n[4]),e.finger=t+1,n[0]}function Tf(e,t){if(!t||e.length<3){const r=new G(!1);for(const s of e)En(r,s);return r}const n=new G(!0);for(const r of e)En(n,r);return Lt(n,!1)}function re(e){if(Array.isArray(e)&&!e.cls){let t=0;return()=>t<e.length?e[t++]:T}if(typeof e=="string"){const t=wn(e);let n=0;return t?()=>n<t.length?t[n++]:T:()=>n<e.length?e[n++]:T}if(e!==null&&typeof e=="object"){if(e.cls){const t=D_(e);if(t)return t}if(Array.isArray(e)){let t=0;return()=>t<e.length?e[t++]:T}if(e instanceof E){const t=e.items;let n=0;return()=>n<t.length?t[n++]:T}if(e instanceof Oe){let t=e.start;const{stop:n,step:r}=e;if(r===1n&&t>=-9007199254740991n&&n<=9007199254740991n){let s=Number(t);const i=Number(n);return()=>s<i?BigInt(s++):T}return r>0n?()=>{if(t<n){const s=t;return t+=r,s}return T}:()=>{if(t>n){const s=t;return t+=r,s}return T}}if(e instanceof Fe)return e.next;if(e instanceof rt)return()=>Dd(e);if(e instanceof M)return da(e.m,0,"dictionary");if(e instanceof G){const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==an)return s[0]}return T}}if(e instanceof We)return da(e.d.m,e.kind==="keys"?0:e.kind==="values"?1:2,"dictionary");if(e instanceof v){const t=e.a;let n=0;return()=>n<t.length?BigInt(t[n++]):T}if(e instanceof K&&e.iterMembers){const t=e.iterMembers();let n=0;return()=>n<t.length?t[n++]:T}}throw c("TypeError",`'${N(e)}' object is not iterable`)}function da(e,t,n){const r=e.values(),s=e.size;return()=>{if(e.size!==s)throw c("RuntimeError",`${n} changed size during iteration`);const i=r.next();return i.done?T:t===0?i.value[0]:t===1?i.value[1]:new E([i.value[0],i.value[1]])}}function D_(e){const t=F(e.cls,"__iter__");if(t!==void 0){const n=U(t,e,[]);if(n===e&&!F(e.cls,"__next__"))throw c("TypeError",`iter() returned non-iterator of type '${N(n)}'`);if(!ie(n))return re(n);const r=F(n.cls,"__next__");if(r===void 0)throw c("TypeError",`iter() returned non-iterator of type '${N(n)}'`);return()=>{try{return U(r,n,[])}catch(s){if(s instanceof fe&&Xs(s))return T;throw s}}}if(e instanceof be&&typeof e.v=="string")return re(e.v);if(e instanceof ue){const n=F(e.cls,"__getitem__");if(n!==void 0){let r=0n;return()=>{try{return U(n,e,[r++])}catch(s){if(s instanceof fe&&(nt(s,h.IndexError)||Xs(s)))return T;throw s}}}throw c("TypeError",`'${N(e)}' object is not iterable`)}return null}function te(e){if(Array.isArray(e)&&!e.cls)return e.slice();if(e instanceof E&&!e.cls)return e.items.slice();const t=re(e),n=[];for(let r=t();r!==T;r=t())Se(),n.push(r);return n}function Kn(e){return Array.isArray(e)&&!e.cls?e:e instanceof E&&!e.cls?e.items:te(e)}function Wi(e){const t=Kn(e);return(Array.isArray(e)&&!e.cls||e instanceof E&&!e.cls)&&rn(t.length),t}const Pe=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode.apply(null,e.slice(n,n+8192));return t};let P=0,Ot=0;function ve(e,t,n){let r=134217729*e;const s=r-(r-e),i=e-s;r=134217729*t;const o=r-(r-t),a=t-o;return s*o-n+s*a+i*o+i*a}function q_(e,t,n){return Number.isFinite(n)?Math.max(Math.abs(e),Math.abs(t))<33484643974570854e283&&(Math.abs(n)>11830521861667747e-287||n===0&&(e===0||t===0))?ve(e,t,n):Sf(rs(e),rs(t),rs(-n)):NaN}function rs(e){let t=0;for(;!Number.isInteger(e);)e*=1152921504606847e3,t-=60;return[BigInt(e),t]}function Sf([e,t],[n,r],[s,i]){const o=Math.min(t+r,i),a=(e*n<<BigInt(t+r-o))+(s<<BigInt(i-o)),l=Vt(a);if(l+o<-1e3)return rf(a,1n<<BigInt(-o));const u=BigInt(Math.max(0,l-64)),f=a>>u;return Mt(Number(f<<u===a?f:f|1n),Number(u)+o)}function De(e,t){const n=e+t,r=n-e;return P=e-(n-r)+(t-r),n}function xr(e,t,n,r){const s=e/n,i=s*n;return De(s,(e-i-ve(s,n,i)+t-s*r)/n)}function pa(e,t){if(e=De(e,t),t=P,e===0)return 0;const n=Math.sqrt(e),r=n*n;return De(n,(e-r-ve(n,n,r)+t)/(2*n))}function Mt(e,t){for(;t>1e3;)e*=10715086071862673e285,t-=1e3;for(;t<-1e3;)e*=11830521861667747e-287,t+=900;return e*2**t}function ma(e,t,n){if(n>-1022||n===-1022&&e>=1)return Mt(e+t,n);const r=2**(-1022-n),s=De(r,e);return Mt(s+(P+t)-r,n)}const Af=e=>{const t=Number(e);return P=Number(e-BigInt(t))*2**-200,t*2**-200};let Ki=null,Hn=null,Of=null,$f=null;function vf(e){const t=new Float64Array(2*e.length);return e.forEach((n,r)=>{t[2*r]=Af(n),t[2*r+1]=P}),t}function R_(){let e=2n<<200n;for(let n=0;n<7;n++)e=To(e<<200n);const t=[1n<<200n];for(;t.length<128;)t.push(t[t.length-1]*e>>200n);Ki=vf(t)}function L_(){const e=[];for(let t=0n;t<52n;t++)for(const n of[1n,0n]){const r=(t<<200n)/64n;let s=n?r:1n<<200n,i=s;for(let o=n+1n;s;o+=2n)s=-(s*r>>200n)*r/(o*(o+1n))>>200n,s===-1n&&(s=0n),i+=s;e.push(i)}Hn=vf(e)}function Mf(){const e=1n<<1320n,t=n=>{let r=e/n,s=r;for(let i=3n;r;i+=2n)r=-r/(n*n),s+=r/i;return s};return Of||(Of=16n*t(5n)-4n*t(239n)>>20n)}function Cf(e){let t=0;if(Math.abs(e)>=9007199254740992)for(;Math.abs(e)>=9007199254740992;)e/=2,t++;else for(;!Number.isInteger(e);){const n=Math.abs(e)<8881784197001252e-31?50:1;e*=2**n,t-=n}return[BigInt(e),t]}function Vs(e,t){Ki===null&&R_();const n=Math.round(e*184.6649652337873),r=e-n*.0054152123475432745,s=t-n*5812982117197185e-28,i=r+s,o=i-r,a=r-(i-o)+(s-o),l=(n&127)*2,u=Ki[l],f=Ki[l+1],_=i*i,d=_/2,g=u*i,x=u*d,p=u+g,m=p+x,y=_*i*(1/6+i*(1/24+i*(1/120+i/720)))+ve(i,i,_)/2+a+a*i;return Ot=(n-(n&127))/128,P=g-(p-u)+(x-(m-p))+(ve(u,i,g)+ve(u,d,x)+f+f*(i+d)+u*y),m}function Nn(e){if(!(e>-746&&e<710))return e>0?1/0:e<0?0:NaN;const t=Vs(e,0);return ma(t,P,Ot)}function z_(e){if(!(e>-50&&e<700))return e<0?-1:Nn(e);if(Math.abs(e)<.001){if(e===0)return e;const i=e*e;return De(e,i/2)+(P+ve(e,e,i)/2+i*e*(.16666666666666666+e*(.041666666666666664+e/120)))}let t=Vs(e,0),n=P;const r=2**Ot;return t*=r,n*=r,De(t,-1)+(P+n)}function Er(e){if(e<23e-309){const a=Er(e*1152921504606847e3),l=P,u=60*.6931471805599453,f=De(a,-u);return P+=l-ve(60,.6931471805599453,u)-13914280883077797e-31,f}const t=e-1;if(t>-.001&&t<.001){const a=t*t,l=t-a/2;return P=t-l-a/2+(t*a*(.3333333333333333-t*(.25-t*(.2-t*(.16666666666666666-t/7))))-ve(t,t,a)/2),l}const n=Math.log(e),r=Vs(-n,0),s=P,i=Mt(e,Ot),o=i*r;return P=o-1+(ve(i,r,o)+i*s),n}const ut=e=>e===1/0?e:Er(e)+P;function Ff(e,t,n){if(e===1/0)return e;const r=Er(e),s=P,i=r*t;return i+(ve(r,t,i)+r*n+s*t)}const B_=e=>Ff(e,1.4426950408889634,20355273740931033e-33),P_=e=>Ff(e,.4342944819032518,1098319650216765e-32);function ha(e){if(e===1/0||Math.abs(e)<1e-17)return e;const t=De(1,e),n=P;return Er(t)+(P+n/t)}function ga(e,t){const n=De(e,t),r=P,s=Er(n);return P+=r/n,s}function U_(e){const t=Math.abs(e);if(t<.7853981633974483)return Ot=0,P=0,e;if(t<1e6){const l=Math.round(e*.6366197723675814),u=e-l*1.5707963267341256,f=l*6077100506303966e-26,_=u-f,d=_-u,g=u-(_-d)-(f+d),x=l*20222662487111665e-37,p=_-x,m=p-_;return Ot=l&3,De(p,_-(p-m)-(x+m)+(g-l*84784276603689e-45))}const[n,r]=Cf(t),s=Mf()>>1n,i=n<<BigInt(1300+r),o=(2n*i+s)/(2n*s),a=i-o*s>>1100n;return Ot=Number(e<0?-o&3n:o&3n),Af(e<0?-a:a)}function j_(e,t){const n=Math.abs(e);if(n<.0078){const s=e*e,i=e*s,o=i*-.16666666666666666;return G_(e,o,t+i*s*(.008333333333333333-s/5040)+ve(i,-.16666666666666666,o)-i*925185853854297e-32-(ve(e,s,i)+e*ve(e,e,s))/6)}const r=Df(n,e<0?-t:t,0);return e<0?(P=-P,-r):r}const V_=(e,t)=>Df(Math.abs(e),e<0?-t:t,1),G_=(e,t,n)=>{const r=De(e,t);return De(r,P+n)};function Df(e,t,n){Hn===null&&L_();const r=Math.round(e*64),s=4*r+2*n,i=4*r+2-2*n,o=e-r/64,a=Hn[s],l=n?-Hn[i]:Hn[i],u=Hn[s+1],f=n?-Hn[i+1]:Hn[i+1],_=o*o,d=-_/2,g=l*o,x=a*d,p=a+g,m=p+x,y=a*(_*_*(1/24-_/720)-ve(o,o,_)/2-o*t)+l*(t-o*_*(1/6-_*(1/120-_/5040))),I=g-(p-a)+(x-(m-p))+(ve(l,o,g)+ve(a,d,x)+u+f*o+y);return De(m,I)}function Yn(e,t){const n=U_(e),r=Ot+t&3,s=r&1?V_(n,P):j_(n,P);return r<2?s:(P=-P,-s)}const kn=e=>e===0||!Number.isFinite(e)?e===0?e:NaN:Yn(e,0)+P,Xn=e=>Number.isFinite(e)?Yn(e,1)+P:NaN;function qf(e){if(e===0||!Number.isFinite(e))return e===0?e:NaN;const t=Yn(e,0),n=P,r=Yn(e,1);return xr(t,n,r,P)+P}function W_(e){const t=Math.asin(e);if(!(Math.abs(t)>1e-8))return t;const n=Yn(t,0);return t+(e-n-P)/Math.cos(t)}function K_(e){const t=Math.acos(e);if(!(t>0))return t;const n=Yn(t,1);return t+(n-e+P)/Math.sin(t)}function xt(e,t){const n=Math.atan2(e,t);if(t===0||e===0||!Number.isFinite(t)||!Number.isFinite(e)||Math.abs(n)<1e-290)return n;const r=-Math.floor(Math.log2(Math.max(Math.abs(t),Math.abs(e))));t=Mt(t,r),e=Mt(e,r);const s=Yn(n,0),i=P,o=Yn(n,1),a=P,l=e*o,u=t*s;return n+(l-u+(ve(e,o,l)-ve(t,s,u)+(e*a-t*i)))/(t*o+e*s)}const H_=e=>Math.abs(e)<1e-8||!Number.isFinite(e)?Math.atan(e):xt(e,1);function Hi(e,t){const n=Vs(e,0),r=De(n,P),s=P,i=Ot;if(e>40)return Ot=i-1,r;const o=xr(1,0,r,s),a=t*2**(-2*i),l=P*a,u=De(r,o*a);return Ot=i-1,De(u,P+(s+l))}function Gs(e){const t=Math.abs(e),n=e*e;if(t<.001||!(t<711))return t<.001?e+e*n*(.16666666666666666+n/120):e<0?-1/0:e>0?1/0:e;const r=Hi(t,-1);return Mt(e<0?-(r+P):r+P,Ot)}function ss(e){if(!(Math.abs(e)<711))return Number.isNaN(e)?e:1/0;const t=Hi(Math.abs(e),1);return Mt(t+P,Ot)}function Rf(e){const t=Math.abs(e),n=e*e;if(!(t<22)||e===0)return t>=22?Math.sign(e):e;if(t<.001)return e-e*n*(.3333333333333333-n*2/15);const r=Hi(t,-1),s=P,i=Hi(t,1),o=xr(r,s,i,P)+P;return e<0?-o:o}function Yi(e){const t=Math.abs(e);if(t<1e-8||!Number.isFinite(e))return e;let n;if(t>1e10){const r=Er(t),s=P;n=De(r,.6931471805599453)+(P+s+23190468138462996e-33)}else{const r=t*t,s=ve(t,t,r),i=De(r,1),o=pa(i,P+s),a=P,l=De(t,o);n=ga(l,P+a)+P}return e<0?-n:n}function Y_(e){if(!(e>1))return e===1?0:NaN;if(e>1e10){if(e===1/0)return e;const a=Er(e),l=P;return De(a,.6931471805599453)+(P+l+23190468138462996e-33)}const t=e*e,n=ve(e,e,t),r=De(t,-1),s=pa(r,P+n),i=P,o=De(e,s);return ga(o,P+i)+P}function X_(e){const t=Math.abs(e);if(t<1e-8||!(t<1))return t<1e-8?e:t===1?e*(1/0):NaN;const n=De(1,t),r=P,s=De(1,-t),i=xr(n,r,s,P),o=(ga(i,P)+P)/2;return e<0?-o:o}function ya(e){const t=Math.cbrt(e);if(e===0||!Number.isFinite(e))return t;if(Math.abs(e)<1e-280||Math.abs(e)>1e280)return Math.abs(e)<1?ya(e*8452712498170644e255)*4909093465297727e-106:ya(e*11830521861667747e-287)*2037035976334486e75;const n=t*t,r=ve(t,t,n),s=n*t;return t+(e-s-(ve(n,t,s)+r*t))/(3*n)}function gt(e){let t=0,n=!1;for(const o of e){const a=Math.abs(o);a>t?t=a:a!==a&&(n=!0)}if(t===1/0)return t;if(n||t===0||e.length<2)return n?NaN:t;const r=t>1e140||t<1e-140?-Math.floor(Math.log2(t)):0;let s=0,i=0;for(let o of e){r&&(o=Mt(o,r));const a=o*o;s=De(s,a),i+=P+ve(o,o,a)}return s=pa(s,i),r?Mt(s+P,-r):s+P}function In(e,t){if(e===1||t===0||e===-1&&Math.abs(t)===1/0)return 1;if(t===2)return e*e;if(t===.5&&e>0)return Math.sqrt(e);const n=Math.pow(e,t),r=Math.abs(t);if(r>1024||r<1||!Number.isInteger(t)||!(Math.abs(n)>1e-280&&Math.abs(n)<1e280))return n;let s=1,i=0,o=e,a=0;for(let l=r;;o=De(o,a),a=P){if(l&1){const f=s*o;i=ve(s,o,f)+(s*a+i*o),s=De(f,i),i=P}if(l>>=1,!l)break;const u=o*o;a=ve(o,o,u)+2*o*a,o=u}return t<0&&(s=xr(1,0,s,i),i=P),Number.isFinite(s+i)?s+i:n}const Lf=[2353137688041076e-5,429198036426491e-4,3571195923735567e-5,1792103442603721e-5,6039542586352028e-6,14397204073117216e-7,24887455786205417e-8,31426415585400194e-9,2.8763706289353725e6,186056.26539522348,8071.672002365816,210.82427775157936,2.5066282746310002],zf=[0,39916800,120543840,150917976,105258076,45995730,13339535,2637558,357423,32670,1925,66,1],Nr=6.02468004077673;function wa(e){let t=0,n=0;if(e<5)for(let r=12;r>=0;r--)t=t*e+Lf[r],n=n*e+zf[r];else for(let r=0;r<13;r++)t=t/e+Lf[r],n=n/e+zf[r];return t/n}function ba(e){const t=Math.abs(e)%2,n=Math.round(2*t),r=n===0?kn(Math.PI*t):n===1?Xn(Math.PI*(t-.5)):n===2?kn(Math.PI*(1-t)):n===3?-Xn(Math.PI*(t-1.5)):kn(Math.PI*(t-2));return e<0?-r:r}function Z_(e){if(!Number.isFinite(e))return e;if(Number.isInteger(e)&&e<=23){let o=1;for(let a=2;a<e;a++)o*=a;return o}const t=Math.abs(e),n=t+(Nr-.5);if(t<1e-20)return 1/e;if(t>200)return e>0?1/0:0/ba(e);const r=(t>Nr-.5?n-t-(Nr-.5):n-(Nr-.5)-t)*Nr/n,s=t<140?0:In(n,t/2-.25);let i=e<0?-Math.PI/ba(t)/t*Nn(n)/wa(t):wa(t)/Nn(n);return i+=e<0?-r*i:r*i,e<0?s?i/s/s:i/In(n,t-.5):s?i*s*s:i*In(n,t-.5)}function J_(e){if(!Number.isFinite(e))return Number.isNaN(e)?e:1/0;if(e===1||e===2)return 0;const t=Math.abs(e);if(t<1e-20)return-ut(t);const n=ut(wa(t))-Nr+(t-.5)*(ut(t+Nr-.5)-1);return e<0?1.1447298858494002-ut(Math.abs(ba(t)))-ut(t)-n:n}function Bf(e){const[t,n]=Cf(e),r=t<<BigInt(320+n),s=r*r>>320n;let i=r,o=r;for(let a=1n;i>0n||i<-1n;a++)i=-i*s/a>>320n,o+=i/(2n*a+1n);return 2n*o*(1n<<640n)/($f||($f=To(Mf()>>20n)))}function Q_(e){if(Math.abs(e)>=6)return Math.sign(e);if(!(Math.abs(e)>1e-20)){if(!e)return e;const t=Math.floor(Math.log2(Math.abs(e)))+1,n=Mt(Math.abs(e),-t),r=n*1.1283791670955126;return Math.sign(e)*ma(r,ve(n,1.1283791670955126,r)+n*1533545961316588e-32,t)}return Number(Bf(e))*46816763546921983e-113}function ed(e){if(!(e>-7))return Number.isNaN(e)?e:2;if(e<6)return Math.abs(e)<1e-20?1:Number((1n<<320n)-Bf(e))*46816763546921983e-113;if(e>27.3)return 0;let t=e,n=0;for(let f=60;f>=1;f--){const _=xr(f/2,0,t,n),d=P;t=De(e,_),n=P+d}const r=e*e,s=Vs(-r,-ve(e,e,r)),i=P,o=Ot,a=xr(s,i,t,n),l=P,u=a*.5641895835477563;return ma(u*64,(ve(a,.5641895835477563,u)+a*766772980658294e-32+l*.5641895835477563)*64,o-6)}const Pf=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),td=["**=","//=",">>=","<<=","..."],nd=["**","//","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","@=","->","<<",">>",":=","<>"],rd="+-*/%<>=()[]{},:.;@&|^~!",Uf=/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y,jf=/[A-Za-z_][A-Za-z0-9_]*/y,Vf=/[\p{XID_Start}_]\p{XID_Continue}*/uy;function Gf(e,t){jf.lastIndex=t;let n=jf.exec(e);return e.charCodeAt(t+(n?n[0].length:0))>127&&(Vf.lastIndex=t,n=Vf.exec(e)),n?n[0]:""}const Wf={"×":"*","·":"*","⋅":"*","∗":"*","＊":"*","÷":"/","∕":"/","／":"/","–":"-","—":"-","−":"-","‐":"-","－":"-","＋":"+","≤":"<=","⩽":"<=","≥":">=","⩾":">=","≠":"!=","＝":"=","＜":"<","＞":">","（":"(","）":")","［":"[","］":"]","｛":"{","｝":"}","，":",","、":",","；":";","：":":","．":".","…":"...","％":"%","＃":"#","²":"** 2","³":"** 3","＂":'"',"＇":"'","«":'"',"»":'"',"„":'"',"´":"'"};function sd(e){const t="U+"+e.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");return/[^\p{C}\p{Z}]/u.test(e)?`invalid character '${e}' (${t})${Wf[e]?` — write ${Wf[e]} instead`:""}`:`invalid non-printable character ${t}`}const Kf=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),id=new Set(["<",">","==",">=","<=","!="]),od={BULLET:"•","DEGREE SIGN":"°","EM DASH":"—","EN DASH":"–","HORIZONTAL ELLIPSIS":"…","NO-BREAK SPACE":" ","MULTIPLICATION SIGN":"×","DIVISION SIGN":"÷","PLUS-MINUS SIGN":"±",INFINITY:"∞","SQUARE ROOT":"√","NOT EQUAL TO":"≠","LESS-THAN OR EQUAL TO":"≤","GREATER-THAN OR EQUAL TO":"≥","ALMOST EQUAL TO":"≈","GREEK SMALL LETTER PI":"π","GREEK SMALL LETTER ALPHA":"α","GREEK SMALL LETTER BETA":"β","GREEK SMALL LETTER THETA":"θ","GREEK CAPITAL LETTER DELTA":"Δ","GREEK CAPITAL LETTER SIGMA":"Σ","GREEK CAPITAL LETTER OMEGA":"Ω","MICRO SIGN":"µ","COPYRIGHT SIGN":"©","REGISTERED SIGN":"®","TRADE MARK SIGN":"™","EURO SIGN":"€","POUND SIGN":"£","YEN SIGN":"¥","CENT SIGN":"¢","SECTION SIGN":"§","PILCROW SIGN":"¶","MIDDLE DOT":"·","CHECK MARK":"✓","HEAVY CHECK MARK":"✔","BALLOT X":"✗","BLACK STAR":"★","WHITE STAR":"☆","BLACK HEART SUIT":"♥",SNOWMAN:"☃","WHITE SMILING FACE":"☺","RIGHTWARDS ARROW":"→","LEFTWARDS ARROW":"←","UPWARDS ARROW":"↑","DOWNWARDS ARROW":"↓","FULL BLOCK":"█","LIGHT SHADE":"░","BOX DRAWINGS LIGHT HORIZONTAL":"─","BOX DRAWINGS LIGHT VERTICAL":"│","LATIN SMALL LETTER E WITH ACUTE":"é","LATIN SMALL LETTER A WITH GRAVE":"à","LATIN SMALL LETTER N WITH TILDE":"ñ","LATIN SMALL LETTER SHARP S":"ß","GRINNING FACE":"😀","THUMBS UP SIGN":"👍",FIRE:"🔥",SPARKLES:"✨","PARTY POPPER":"🎉",ROCKET:"🚀","RED APPLE":"🍎","ROBOT FACE":"🤖",SPACE:" ","LINE FEED":`
`,"CHARACTER TABULATION":"	",NULL:"\0",SNAKE:"🐍","HEAVY BLACK HEART":"❤"};function Xi(e,t,n){const r=o=>c("SyntaxError",`(unicode error) can't decode ${o}`,n);let s="";for(let o=0;o<e.length;o++){const a=e[o];if(a!=="\\"){if(t&&a.charCodeAt(0)>127)throw c("SyntaxError","bytes can only contain ASCII literal characters",n);s+=a;continue}const l=e[++o];switch(l){case`
`:break;case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"\\":s+="\\";break;case"'":s+="'";break;case'"':s+='"';break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"x":{const u=e.substr(o+1,2);if(!/^[0-9a-fA-F]{2}$/.test(u))throw r("a truncated \\xXX escape");s+=String.fromCharCode(parseInt(u,16)),o+=2;break}case"u":case"U":{if(t){s+="\\"+l;break}const u=l==="u"?4:8,f=e.substr(o+1,u);if(!new RegExp(`^[0-9a-fA-F]{${u}}$`).test(f))throw r(`a truncated \\${l} escape`);const _=parseInt(f,16);if(_>1114111)throw r("an illegal Unicode character");s+=String.fromCodePoint(_),o+=u;break}case"N":{if(t){s+="\\N";break}const u=/^\{([^}]*)\}/.exec(e.slice(o+1));if(!u)throw r("a malformed \\N character escape");const f=od[u[1].toUpperCase()];if(f===void 0)throw r(`the character name '${u[1]}' (this game knows only common names)`);s+=f,o+=u[0].length;break}default:if(l>="0"&&l<="7"){let u=o,f=0;for(;u<e.length&&u<o+3&&e[u]>="0"&&e[u]<="7";)f=f*8+(e.charCodeAt(u++)-48);s+=String.fromCharCode(f),o=u-1;break}s+="\\"+(l===void 0?"":l)}}if(!t)return s;const i=[];for(let o=0;o<s.length;o++)i.push(s.charCodeAt(o)&255);return i}const xa={"	":"    "," ":" ","“":'"',"”":'"',"‘":"'","’":"'"};function Hf(e){return e=String(e).replace(/\r\n?/g,`
`),/[\t\u00a0“”‘’]/.test(e)?ad(e):e}function ad(e){const t=e.length,n=o=>xa[o]||o,r=(o,a)=>{let l="",u=0;for(;o<t;){const f=e[o],_=n(f);if(_==='"'||_==="'"){const d=f===_&&s(o,!1)||s(o,!0)||i(o);l+=d[0],o=d[1];continue}if(f==="#"&&!a){const d=i(o);l+=d[0],o=d[1];continue}if(a&&"([{".includes(f)&&u++,a&&")]}".includes(f)&&u--===0)return[l,o];l+=_,o++}return a?null:[l,o]},s=(o,a)=>{const l=n(e[o]),u=m=>m===l||a&&xa[m]===l,f=u(e[o+1])&&u(e[o+2]),_=f?3:1,d=/(?:^|[^A-Za-z0-9_])(?:f|rf|fr)$/i.test(e.slice(Math.max(0,o-3),o)),g=m=>a&&"“”‘’".includes(m)?xa[m]:m;let x=l.repeat(_),p=o+_;for(;p<t&&(f||e[p]!==`
`);){const m=e[p];if(u(m)&&(!f||u(e[p+1])&&u(e[p+2])))return[x+l.repeat(_),p+_];if(m==="\\"&&p+1<t){x+=m+g(e[p+1]),p+=2;continue}if(d&&m==="{"&&e[p+1]==="{"){x+="{{",p+=2;continue}if(d&&m==="{"){const y=r(p+1,!0);if(!y)return null;x+=m+y[0],p=y[1],e[p]==="}"&&(x+="}",p++);continue}x+=g(m),p++}return null},i=o=>{const a=e.indexOf(`
`,o);return[e.slice(o,a<0?t:a),a<0?t:a]};return r(0,!1)[0]}function Ws(e){e=Hf(e),e.endsWith(`
`)||(e+=`
`);const t=[],n=[0],r=[],s=e.length;let i=0,o=1,a=!0,l=0;const u=(p,m,y=o)=>t.push({type:p,value:m,line:y,p:l,q:i}),f=(p,m=o)=>c("SyntaxError",p,m),_=p=>c("SyntaxError","unterminated string literal (a closing quote is missing)",p);function d(){const p=e[i],m=e.substr(i,3)===p+p+p;for(i+=m?3:1;;){if(i>=s)throw _(o);const y=e[i];if(y==="\\"){i+=2;continue}if(m?e.substr(i,3)===p+p+p:y===p){i+=m?3:1;return}if(y===`
`){if(!m)throw _(o);o++}i++}}function g(p){const m=e[i],y=e.substr(i,3)===m+m+m,I=o,$=p.includes("r"),q=p.includes("f"),D=p.includes("b");i+=y?3:1;const Ae=i;let Rt=0,Ut;for(;;){if(i>=s)throw Rt>0?c("SyntaxError","f-string: '{' was never closed",I):_(I);const ze=e[i];if(Rt>0){if(ze==='"'||ze==="'"){const _r=i,zo=o;try{d()}catch(xi){throw e.startsWith(e.slice(Ae-(y?3:1),Ae),_r)?c("SyntaxError","f-string: expecting '}' — a closing } is missing",zo):xi}continue}ze==="{"||ze==="["||ze==="("?Rt++:ze==="}"||ze==="]"||ze===")"?Rt--:ze===`
`&&o++,i++;continue}if(y?e.substr(i,3)===m+m+m:ze===m){Ut=e.slice(Ae,i),i+=y?3:1;break}if(ze===`
`){if(!y)throw _(I);o++}if(ze==="\\"){e[i+1]===`
`&&o++,i+=2;continue}if(q&&ze==="{"){if(e[i+1]==="{"){i+=2;continue}Rt=1}else if(q&&ze==="}"&&e[i+1]==="}"){i+=2;continue}i++}q?u("FSTR",{text:Ut,raw:$,at:Ae},I):D?u("BYTES",$?Array.from(Ut,ze=>ze.charCodeAt(0)&255):Xi(Ut,!0,I),I):u("STR",$?Ut:Xi(Ut,!1,I),I)}for(;i<s;){if(a){a=!1;let q=0,D=i;for(;D<s&&(e[D]===" "||e[D]==="\f");)e[D]===" "&&q++,D++;if(D>=s){i=D;break}if(e[D]===`
`||e[D]==="#"){for(;D<s&&e[D]!==`
`;)D++;i=D+1,o++,a=!0;continue}if(e[D]==="\\"&&e[D+1]===`
`)i=D;else{const Ae=n[n.length-1];if(q>Ae)n.push(q),u("INDENT",q);else if(q<Ae){for(;q<n[n.length-1];)n.pop(),u("DEDENT",q);if(q!==n[n.length-1])throw c("IndentationError","unindent does not match any outer indentation level",o)}i=D;continue}}l=i;const p=e[i];if(p===`
`){r.length===0&&(u("NEWLINE",""),a=!0),i++,o++;continue}if(p===" "||p==="\f"){i++;continue}if(p==="#"){for(;i<s&&e[i]!==`
`;)i++;continue}if(p==="\\"){if(i+2>=s)throw f("unexpected EOF while parsing (the \\ at the end joins the next line, but there is none)");if(e[i+1]===`
`){i+=2,o++;continue}throw f("unexpected character after line continuation character")}if(p>="0"&&p<="9"||p==="."&&e[i+1]>="0"&&e[i+1]<="9"){Uf.lastIndex=i;const q=Uf.exec(e)[0];if(i+=q.length,q.includes("_")&&(/^0[xob]/i.test(q)?/__|_$/:/__|_$|_\.|\._|_e|e[+-]?_/i).test(q))throw f(`invalid number '${q}' — a _ may only stand between two digits`);const D=q.replace(/_/g,"");if((e[i]==="j"||e[i]==="J")&&!/[A-Za-z0-9_]/.test(e[i+1]||"")&&!/^0[xob]/i.test(D)){i++,u("IMAG",parseFloat(D));continue}const Ae=Gf(e,i);if(Ae&&!Pf.has(Ae))throw f(`invalid number '${q}${Ae}' — did you forget a * between ${q} and ${Ae}?`);if(/^0[xob]/i.test(D)){if(D.length<3)throw f(`invalid number '${q}'`);u("NUM",BigInt(D))}else if(/[.eE]/.test(D))u("NUM",parseFloat(D));else{if(D.length>1&&D[0]==="0"&&/[1-9]/.test(D))throw f("leading zeros in numbers are not allowed (write 7 instead of 07)");u("NUM",BigInt(D))}continue}const m=Gf(e,i);if(m){const q=e[i+m.length];if((q==='"'||q==="'")&&/^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(m)){i+=m.length,g(m.toLowerCase());continue}i+=m.length,u(Pf.has(m)?"KW":"NAME",/[^\x00-\x7f]/.test(m)?m.normalize("NFKC"):m);continue}if(p==='"'||p==="'"){g("");continue}let y=null;const I=e.substr(i,3),$=e.substr(i,2);if(td.includes(I)?y=I:nd.includes($)?y=$:rd.includes(p)&&(y=p),!y)throw f(p==="$"||p==="?"||p==="`"?`invalid character '${p}' — Python doesn't use it`:sd(String.fromCodePoint(e.codePointAt(i))));if($==="&&"||$==="||")throw f(`invalid syntax — Python writes '${$==="&&"?"and":"or"}', not '${$}'`);if(y==="<>")throw f("invalid syntax — use != for 'not equal'");if(y==="!")throw f("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");if("([{".includes(y))r.push({ch:y,line:o});else if(")]}".includes(y)){const q=r.pop(),D={")":"(","]":"[","}":"{"}[y];if(!q)throw f(`unmatched '${y}' — there is no opening bracket for it`);if(q.ch!==D)throw f(`closing bracket '${y}' does not match opening bracket '${q.ch}'${q.line!==o?" on line "+q.line:""}`)}i+=y.length,u("OP",y)}if(r.length){const p=r[r.length-1];throw c("SyntaxError",`'${p.ch}' was never closed`,p.line)}const x=t[t.length-1];for(x&&x.type!=="NEWLINE"&&x.type!=="DEDENT"&&u("NEWLINE","");n.length>1;)n.pop(),u("DEDENT",0);return u("EOF",""),t}function Yf(e,t,n){let r=0;for(;t<e.length;t++){const s=e[t];if(s==='"'||s==="'"){const i=e.substr(t,3)===s+s+s;for(t+=i?3:1;t<e.length&&!(i?e.substr(t,3)===s+s+s:e[t]===s);)t+=e[t]==="\\"?2:1;i&&(t+=2);continue}if("([{".includes(s))r++;else if(r>0&&")]}".includes(s))r--;else if(r===0&&n(s,t))return t}return-1}function Xf(e,t,n,r,s,i=0){if(i>2)throw c("SyntaxError","f-string: expressions nested too deeply",n);const o=[];let a=0,l="";const u=()=>{l&&(o.push(t?l:Xi(l,!1,n)),l="")};for(;a<e.length;){const f=e[a];if(f==="\\"&&!t){if(e[a+1]==="N"&&e[a+2]==="{"){const _=e.indexOf("}",a);l+=e.slice(a,_+1),a=_+1;continue}l+=e.substr(a,2),a+=2;continue}if(f==="{"){if(e[a+1]==="{"){l+="{",a+=2;continue}const _=Yf(e,a+1,D=>D==="}");if(_<0)throw c("SyntaxError","f-string: expecting '}'",n);const d=e.slice(a+1,_);let g=Yf(d,0,(D,Ae)=>D===":"||D==="!"&&d[Ae+1]!=="=");g<0&&(g=d.length);let x=d.slice(0,g),p=d.slice(g),m="",y="",I=g;if(p[0]==="!"){if(m=p[1],!"rsa".includes(m||"?"))throw c("SyntaxError","f-string: invalid conversion character (use !r, !s or !a)",n);const D=/^\s*/.exec(p.slice(2))[0].length;if(p=p.slice(2+D),I+=2+D,p&&p[0]!==":")throw c("SyntaxError","f-string: expecting ':' or '}' after !"+m,n)}p[0]===":"&&(y=p.slice(1),I++);let $="";const q=/^(.*[^=!<>])=(\s*)$/s.exec(x);if(q&&($=x,x=q[1],!m&&!y&&(m="r")),!x.trim())throw c("SyntaxError","f-string: empty expression not allowed",n);$&&(l+=$),u(),o.push({e:Zf(x,n,r+a+1,s),conv:m,spec:y.includes("{")?Xf(y,t,n,r+a+1+I,s,i+1):t?y:Xi(y,!1,n)}),a=_+1}else if(f==="}"){if(e[a+1]==="}"){l+="}",a+=2;continue}throw c("SyntaxError","f-string: single '}' is not allowed",n)}else l+=f,a++}return u(),o}function Zf(e,t,n,r){const s=n!==void 0;let i;try{i=Ws(`(${e}${s?"":`
`})`)}catch(l){throw s&&l instanceof fe&&/^'\(' was never closed/.test(l.message)?c("SyntaxError","f-string: a comment (#) in {...} hides the closing }",t):l}for(const l of i)l.line=t,l.p+=n-1,l.q+=n-1;i[0].added=!0,i.findLast(l=>l.type==="OP"&&l.value===")").shown=n===void 0?"the end of the expression":"'}'";const o=new is(i);r&&(o.fns=r);const a=o.parseStarList(!0);if(o.tok.type!=="NEWLINE"&&o.tok.type!=="EOF")throw c("SyntaxError","f-string: invalid expression",t);if(a.k==="Comp"&&a.kind==="gen"&&!e.trimStart().startsWith("("))throw c("SyntaxError",`${s?"f-string: ":""}a generator expression needs its own brackets: (x for x in y)`,t);return a.p=n+e.length-e.trimStart().length,a.q=n+e.trimEnd().length,a}function Ks(e){return e.p==="wild"?"wildcard":e.p==="capture"?`name capture '${e.name}'`:e.p==="as"?Ks(e.pat):e.p==="or"?Ks(e.alts[e.alts.length-1]):null}const Jf=(e,t)=>c("SyntaxError",`${e} makes remaining patterns unreachable`,t);function Ea(e,t){const n=[],r=a=>c("SyntaxError",a,t),s=(a,l,u)=>{if(a.includes(l))throw r(u);a.push(l)},i=a=>{a&&s(n,a,`multiple assignments to name '${a}' in pattern`)},o=a=>Ea(a,t).forEach(i);if(e.p==="capture"||e.p==="star")i(e.name);else if(e.p==="as")o(e.pat),i(e.name);else if(e.p==="seq"){if(e.items.filter(a=>a.p==="star").length>1)throw r("multiple starred names in sequence pattern");e.items.forEach(o)}else if(e.p==="map"){const a=[];for(const l of e.keys)(l.k==="Num"||l.k==="Str"||l.k==="Const")&&s(a,typeof l.v=="string"?"s"+l.v:l.v===null?"None":Number(l.v),`mapping pattern checks duplicate key (${J(l.v)})`);e.pats.forEach(o),i(e.rest)}else if(e.p==="class"){const a=[];for(const l of e.kwargs)s(a,l.name,`attribute name repeated in class pattern: ${l.name}`);e.args.forEach(o),e.kwargs.forEach(l=>o(l.pat))}else if(e.p==="or"){const a=e.alts.map(l=>Ea(l,t));if(a.some(l=>l.length!==a[0].length||l.some(u=>!a[0].includes(u))))throw r("alternative patterns bind different names");a[0].forEach(i)}return n}const Qf=new Set(["Def","Lambda","Class","Comp"]);function ln(e){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){let n=!1;for(const r of e)ln(r)&&(n=!0);return n}if(e.k==="Yield"||e.k==="YieldFrom"||e.k==="Await")return ln(e.e),e.y=!0,!0;if(e.k==="Comp"){let n=!1;for(const r of e.gens)r.isAsync&&(n=!0),ln(r.iter)&&(n=!0),ln(r.ifs)&&(n=!0);return ln(e.elt)&&(n=!0),e.value&&ln(e.value)&&(n=!0),e.kind==="gen"&&(n=ln(e.gens[0].iter)),n&&(e.y=!0),n}if(Qf.has(e.k)){const n=e.params||{},r=[e.decorators,e.bases,e.keywords,n.args,n.kwonly].map(ln).includes(!0);return r&&(e.y=!0),r}let t=(e.k==="With"||e.k==="For")&&e.isAsync===!0;for(const n in e){if(n==="line"||n==="k"||n==="y")continue;const r=e[n];r&&typeof r=="object"&&ln(r)&&(t=!0)}return t&&e.k&&(e.y=!0),t}class is{constructor(t){this.toks=t,this.i=0,this.loops=0,this.fns=[],this.exStar=0}get tok(){return this.toks[this.i]}peek(t=1){return this.toks[Math.min(this.i+t,this.toks.length-1)]}next(){return this.toks[this.i++]}isOp(t){const n=this.tok;return n.type==="OP"&&n.value===t}isKw(t){const n=this.tok;return n.type==="KW"&&n.value===t}isName(t){const n=this.tok;return n.type==="NAME"&&n.value===t}isCompFor(){return this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for"}eatOp(t){return this.isOp(t)?(this.i++,!0):!1}eatKw(t){return this.isKw(t)?(this.i++,!0):!1}fail(t,n=this.tok){return c("SyntaxError",t,n.line)}span(t,n){return t.p=n,t.q=this.toks[this.i-1].q,t}expectOp(t,n){if(!this.eatOp(t))throw this.fail(n||`expected '${t}'`)}expectName(t="a name"){const n=this.tok;if(n.type==="NAME")return this.i++,n.value;throw n.type==="KW"?this.fail(`'${n.value}' is a Python keyword, so it can't be used as a name`):this.fail(`expected ${t} here`)}curFunc(){for(let t=this.fns.length-1;t>=0;t--)if(this.fns[t].kind!=="class")return this.fns[t];return null}describe(t){return t.shown?t.shown:t.type==="NEWLINE"?"the end of the line":t.type==="EOF"?"the end of the program":t.type==="STR"||t.type==="FSTR"||t.type==="BYTES"?"a string":t.type==="NUM"||t.type==="IMAG"?`the number ${t.value}`:`'${t.value}'`}plusPlus(){const t=this.toks[this.i-2],n=this.toks[this.i-1];return!t||t.type!=="OP"||n.type!=="OP"||t.value!==n.value||!/^[+-]$/.test(t.value)||t.q!==n.p?"":`invalid syntax — Python has no '${t.value}${t.value}'. Write ${t.value}= 1 instead (like: i ${t.value}= 1)`}unexpected(){const t=this.tok;return t.type==="INDENT"?c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line):this.plusPlus()?this.fail(this.plusPlus()):t.type==="OP"&&t.value==="="?this.fail("invalid syntax — '=' stores a value; to compare two things use '=='"):t.type==="NAME"||t.type==="NUM"||t.type==="STR"||t.type==="FSTR"?this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`):this.fail(`invalid syntax near ${this.describe(t)}`)}parseProgram(){const t=[];for(;this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}t.push(...this.parseStatement())}return t}parseStatement(){const t=this.tok;if(t.type==="INDENT")throw c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line);if(t.type==="OP"&&t.value==="@")return[this.parseDecorated()];if(t.type==="KW")switch(t.value){case"if":return[this.parseIf()];case"while":return[this.parseWhile()];case"for":return[this.parseFor(!1)];case"def":return[this.parseDef([],!1)];case"class":return[this.parseClass([])];case"try":return[this.parseTry()];case"with":return[this.parseWith(!1)];case"async":{const n=this.peek();if(n.type==="KW"&&n.value==="def")return this.i++,[this.parseDef([],!0)];if(n.type==="KW"&&(n.value==="for"||n.value==="with")){const r=this.curFunc();if(!r||!r.async)throw this.fail(`'async ${n.value}' can only be used inside an 'async def' function`);return this.i++,[n.value==="for"?this.parseFor(!0):this.parseWith(!0)]}throw this.fail("'async' must be followed by def, for or with")}case"elif":case"else":throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);case"except":case"finally":throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`)}return t.type==="NAME"&&t.value==="match"&&this.isMatchStmt()?[this.parseMatch()]:this.parseSimpleLine()}isMatchStmt(){const t=this.peek();if((t.type==="NEWLINE"||t.type==="OP"&&"=.,)]}:".includes(t.value)&&t.value!=="("&&t.value!=="["&&t.value!=="{")&&!(t.type==="OP"&&(t.value==="("||t.value==="["||t.value==="{"||t.value==="-")))return!1;let n=this.i+1;for(;n<this.toks.length&&this.toks[n].type!=="NEWLINE"&&this.toks[n].type!=="EOF";)n++;const r=this.toks[n-1],s=this.toks[n+1],i=this.toks[n+2];return!!(r&&r.type==="OP"&&r.value===":"&&s&&s.type==="INDENT"&&i&&i.type==="NAME"&&i.value==="case")}parseSimpleLine(){const t=[this.parseSmall()];for(;this.eatOp(";")&&!(this.tok.type==="NEWLINE"||this.tok.type==="EOF");)t.push(this.parseSmall());if(this.tok.type==="NEWLINE")this.i++;else if(this.tok.type!=="EOF")throw this.unexpected();return t}dotted(t){let n=this.expectName(t);for(;this.eatOp(".");)n+="."+this.expectName(t);return n}parseSmall(){const t=this.tok,n=t.line;if(t.type==="KW")switch(t.value){case"pass":return this.i++,{k:"Pass",line:n};case"break":case"continue":if(this.i++,this.notInStar(t,this.exStar&&!this.loops),!this.loops)throw this.fail(`'${t.value}' can only be used inside a loop`,t);return{k:t.value==="break"?"Break":"Continue",line:n};case"return":{this.i++;const i=this.curFunc();if(!i||this.fns[this.fns.length-1].kind==="class")throw this.fail("'return' can only be used inside a function (def)",t);if(this.notInStar(t,this.exStar),this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Return",value:null,line:n};const o=this.parseStarList(!1);if(o.k==="Starred")throw c("SyntaxError","can't use starred expression here",n);return i.gives=n,{k:"Return",value:o,line:n}}case"global":case"nonlocal":{if(this.i++,t.value==="nonlocal"&&!this.curFunc())throw this.fail("nonlocal declaration not allowed at module level",t);const i=[this.expectName()];for(;this.eatOp(",");)i.push(this.expectName());return{k:t.value==="global"?"Global":"Nonlocal",names:i,line:n}}case"import":{this.i++;const i=[];do{const o=this.dotted("a module name"),a=this.eatKw("as")?this.expectName():null;i.push({name:o,as:a})}while(this.eatOp(","));return{k:"Import",names:i,line:n}}case"from":{this.i++;let i=0;for(;this.isOp(".")||this.isOp("...");)i+=this.tok.value.length,this.i++;const o=i&&this.isKw("import")?"":this.dotted("a module name");if(!this.eatKw("import"))throw this.fail("expected 'import' (like: from math import sqrt)");const a=[];if(this.eatOp("*"))a.push({name:"*",as:null});else{const l=this.eatOp("(");do{if(l&&this.isOp(")"))break;const u=this.expectName(),f=this.eatKw("as")?this.expectName():null;a.push({name:u,as:f})}while(this.eatOp(","));if(!a.length)throw this.unexpected();l&&this.expectOp(")")}return{k:"ImportFrom",mod:o,level:i,names:a,line:n}}case"raise":{if(this.i++,this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Raise",exc:null,cause:null,line:n};const i=this.parseTest(),o=this.eatKw("from")?this.parseTest():null;return{k:"Raise",exc:i,cause:o,line:n}}case"del":{this.i++;const i=[];do{if(this.tok.type==="NEWLINE"||this.isOp(";"))break;const o=this.parseOr();this.checkDel(o),i.push(o)}while(this.eatOp(","));if(!i.length)throw this.fail("'del' needs something to delete (like: del a[0])");return{k:"Del",targets:i,line:n}}case"assert":{this.i++;const i=this.parseTest(),o=this.eatOp(",")?this.parseTest():null;return{k:"Assert",test:i,msg:o,line:n}}}if(t.type==="NAME"&&t.value==="type"&&this.peek().type==="NAME"&&this.peek(2).type==="OP"&&(this.peek(2).value==="="||this.peek(2).value==="[")){this.i++;const i=this.expectName(),o=this.isOp("[")?this.parseTypeParams():null;return this.expectOp("="),{k:"TypeAlias",name:i,tparams:o,value:this.parseTest(),line:n}}if(t.type==="NAME"&&t.value==="print"&&["STR","NAME","NUM","FSTR"].includes(this.peek().type))throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");const r=this.isKw("yield")?this.parseYield():this.parseStarList(!1);if(this.isOp("=")){const i=[r];for(;this.eatOp("=");)i.push(this.isKw("yield")?this.parseYield():this.parseStarList(!1));const o=i.pop();for(const a of i)this.checkTarget(a,!1,!0);if(o.k==="Starred")throw c("SyntaxError","can't use a starred expression here",o.line);return{k:"Assign",targets:i,value:o,line:n}}if(this.isOp(":")){if(r.k!=="Name"&&r.k!=="Attr"&&r.k!=="Index")throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");this.i++;const i=this.parseTest(),o=this.eatOp("=")?this.isKw("yield")?this.parseYield():this.parseStarList(!1):null;return{k:"AnnAssign",target:r,ann:i,value:o,line:n}}const s=this.tok;if(s.type==="OP"&&Kf.has(s.value))return this.i++,this.checkTarget(r,!0),{k:"AugAssign",target:r,op:s.value.slice(0,-1),value:this.isKw("yield")?this.parseYield():this.parseStarList(!1),line:n};if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return{k:"Expr",e:r,line:n}}parseTypeParams(){this.expectOp("[");const t=[],n=new Set;for(;!this.isOp("]");){const r=this.eatOp("**")?"**":this.eatOp("*")?"*":"",s=this.expectName("a type parameter name");if(n.has(s))throw this.fail(`duplicate type parameter '${s}'`);n.add(s);const i={name:s,kind:r,bound:null,dflt:null};if(this.eatOp(":")){if(r)throw this.fail(`cannot use bound with ${r==="*"?"TypeVarTuple":"ParamSpec"}`);i.bound=this.parseTest()}if(this.eatOp("=")&&(r==="*"&&this.isOp("*")&&this.i++,i.dflt=this.parseTest()),t.push(i),!this.eatOp(","))break}if(!t.length)throw this.fail("Type parameter list cannot be empty");return this.expectOp("]","expected ']' to close the type parameters"),t}checkTarget(t,n,r){if(t.k==="Name"||t.k==="Index"||t.k==="Attr"){if(t.k==="Name"&&t.id==="__debug__")throw c("SyntaxError","cannot assign to __debug__",t.line);return}if(!n&&(t.k==="Tuple"||t.k==="List")){let s=0;for(const i of t.items)if(i.k==="Starred"){if(++s>1)throw c("SyntaxError","multiple starred expressions in assignment",t.line);this.checkTarget(i.e)}else this.checkTarget(i);return}throw t.k==="Starred"?c("SyntaxError","a starred assignment target must be in a list or tuple (like: a, *b = ...)",t.line):t.k==="Call"?c("SyntaxError","can't assign to a function call — did you mean '==' to compare?",t.line):t.k==="Num"||t.k==="Str"||t.k==="FStr"||t.k==="Bytes"||t.k==="Imag"||t.k==="Const"&&r?c("SyntaxError","can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)",t.line):t.k==="Const"?c("SyntaxError",`cannot assign to ${t.v===null?"None":t.v===!0?"True":t.v===!1?"False":"Ellipsis"}`,t.line):t.k==="Compare"?c("SyntaxError","can't assign to a comparison — did you mean '==' to compare?",t.line):n&&(t.k==="Tuple"||t.k==="List")?c("SyntaxError","'+=' and the like work on one variable at a time",t.line):c("SyntaxError","can't assign to this expression — maybe you meant '==' to compare?",t.line)}checkDel(t){if(!(t.k==="Name"||t.k==="Index"||t.k==="Attr")){if(t.k==="Tuple"||t.k==="List"){t.items.forEach(n=>this.checkDel(n));return}throw c("SyntaxError","can't delete this — 'del' works on names, items like a[0], and attributes",t.line)}}expectColon(t){if(!this.eatOp(":"))throw this.isOp("=")?this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)"):this.fail(`expected ':' at the end of the '${t}' line`)}parseBlock(t,n){if(this.expectColon(t),this.tok.type==="NEWLINE"){if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after '${t}' on line ${n} (add 4 spaces at the start of the next line)`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}r.push(...this.parseStatement())}return this.tok.type==="DEDENT"&&this.i++,r}return this.parseSimpleLine()}parseIf(){const t=this.next(),n=t.line;if(this.isOp(":"))throw this.fail(`the '${t.value}' needs a condition before the ':' (like: ${t.value} x > 0:)`);const r=this.parseNamed(),s=this.parseBlock(t.value,n);let i=[];if(this.isKw("elif"))i=[this.parseIf()];else if(this.isKw("else")){const o=this.next().line;if(!this.isOp(":"))throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");i=this.parseBlock("else",o)}return{k:"If",test:r,body:s,orelse:i,line:n}}parseLoopBody(t,n){this.loops++;try{return this.parseBlock(t,n)}finally{this.loops--}}parseLoopElse(){if(!this.isKw("else"))return[];const t=this.next().line;return this.parseBlock("else",t)}parseWhile(){const t=this.next().line;if(this.isOp(":"))throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");const n=this.parseNamed(),r=this.parseLoopBody("while",t);return{k:"While",test:n,body:r,orelse:this.parseLoopElse(),line:t}}parseFor(t){const n=this.next().line,r=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");const s=this.parseStarList(!1),i=this.parseLoopBody("for",n);return{k:"For",target:r,iter:s,body:i,orelse:this.parseLoopElse(),isAsync:t,line:n}}parseTargetList(){const t=[this.parseTargetItem()];let n=!1;for(;this.isOp(",")&&(n=!0,this.i++,!(this.isKw("in")||this.isOp("=")));)t.push(this.parseTargetItem());if(!n){if(t[0].k==="Starred")throw c("SyntaxError","a starred target must be in a list or tuple",t[0].line);return t[0]}const r={k:"Tuple",items:t,line:t[0].line};return this.checkTarget(r),r}parseTargetItem(){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseTargetItem(),line:n}}if(this.isOp("(")||this.isOp("[")){const n=this.tok.value,r=n==="("?")":"]",s=this.next().line,i=[];let o=!1;for(;!this.isOp(r)&&(i.push(this.parseTargetItem()),!!this.eatOp(","));)o=!0;if(this.expectOp(r),n==="("&&!o&&i.length===1)return i[0];const a={k:n==="("?"Tuple":"List",items:i,line:s};return this.checkTarget(a),a}const t=this.parseAtomExpr();return this.checkTarget(t),t}parseParams(t,n){const r={args:[],posonly:0,vararg:null,kwonly:[],kwarg:null},s=new Set,i=u=>{if(s.has(u))throw this.fail(`duplicate parameter '${u}' in the function definition`);s.add(u)},o=u=>{n&&this.eatOp(":")&&(this.isOp("*")&&this.i++,(r.ann||(r.ann=[])).push({name:u,e:this.parseTest()}))};let a=!1,l=!1;for(;!this.isOp(t);){if(r.kwarg)throw this.fail("nothing can come after **kwargs");if(this.eatOp("/")){if(a||r.posonly||!r.args.length)throw this.fail("'/' must come after at least one parameter and before '*'");r.posonly=r.args.length}else if(this.eatOp("**"))r.kwarg=this.expectName("a parameter name"),i(r.kwarg),o(r.kwarg);else if(this.eatOp("*")){if(a)throw this.fail("'*' can appear only once among the parameters");a=!0,this.tok.type==="NAME"&&(r.vararg=this.next().value,i(r.vararg),o(r.vararg))}else{const u=this.expectName("a parameter name");i(u),o(u);let f=null;if(this.eatOp("=")&&(f=this.parseTest()),a)r.kwonly.push({name:u,def:f});else{if(f)l=!0;else if(l)throw this.fail("a parameter without a default value cannot follow one with a default value");r.args.push({name:u,def:f})}}if(!this.eatOp(","))break}if(a&&!r.vararg&&!r.kwonly.length)throw this.fail("a bare '*' must be followed by keyword-only parameters");return r}parseDef(t,n){const r=this.next().line,s=this.expectName("a function name"),i=this.isOp("[")?this.parseTypeParams():null;this.expectOp("(","expected '(' after the function name");const o=this.parseParams(")",!0);this.expectOp(")","expected ')' to close the parameter list"),this.eatOp("->")&&(o.ann||(o.ann=[])).push({name:"return",e:this.parseTest()});const a=this.loops,l={kind:"def",gen:!1,async:n};this.loops=0,this.fns.push(l);let u;try{u=this.parseBlock("def",r)}finally{this.loops=a,this.fns.pop()}if(n&&l.yields&&l.gives)throw c("SyntaxError","'return' with value in async generator",l.gives);const f={k:"Def",name:s,params:o,body:u,decorators:t,isGen:l.gen,isAsync:n,line:r,doc:eu(u),tparams:i};return(l.gen||n)&&ln(u),f}parseClass(t){const n=this.next().line,r=this.expectName("a class name"),s=this.isOp("[")?this.parseTypeParams():null;let i=[],o=[];if(this.eatOp("(")){const u=this.parseCallArgs(n);i=u.args,o=u.kwargs}const a=this.loops;this.loops=0,this.fns.push({kind:"class"});let l;try{l=this.parseBlock("class",n)}finally{this.loops=a,this.fns.pop()}return{k:"Class",name:r,bases:i,keywords:o,body:l,decorators:t,line:n,doc:eu(l),tparams:s}}parseDecorated(){const t=[];for(;this.isOp("@");){if(this.i++,t.push(this.parseNamed()),this.tok.type!=="NEWLINE")throw this.fail("expected a new line after the decorator");for(;this.tok.type==="NEWLINE";)this.i++}if(this.isKw("def"))return this.parseDef(t,!1);if(this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="def")return this.i++,this.parseDef(t,!0);if(this.isKw("class"))return this.parseClass(t);throw this.fail("a decorator (@...) must be followed by 'def' or 'class'")}notInStar(t,n){if(n&&this.exStar===this.fns.length+1)throw this.fail("'break', 'continue' and 'return' cannot appear in an except* block",t)}parseTry(){const t=this.next().line,n=this.parseBlock("try",t),r=[];let s=[],i=[],o=!1;for(;this.isKw("except");){const a=this.next().line,l=this.eatOp("*");let u=null,f=null;if(r.length&&r[0].star!==l)throw this.fail("cannot have both 'except' and 'except*' on the same 'try'");if(l&&this.isOp(":"))throw this.fail("expected one or more exception types");if(this.isOp(":"))o=!0;else{if(o)throw this.fail("a plain 'except:' must be the last one");if(u=this.parseTest(),this.isOp(",")){const g=[u];for(;this.eatOp(",");)g.push(this.parseTest());if(u={k:"Tuple",items:g,line:a},this.isKw("as"))throw this.fail("multiple exception types must be parenthesized when using 'as' (like: except (A, B) as e:)")}this.eatKw("as")&&(f=this.expectName())}const{loops:_,exStar:d}=this;l&&(this.loops=0,this.exStar=this.fns.length+1),r.push({type:u,name:f,body:this.parseBlock("except",a),line:a,star:l}),this.loops=_,this.exStar=d}if(this.isKw("else")){if(!r.length)throw this.fail("an 'else' after 'try' needs an 'except' before it");const a=this.next().line;s=this.parseBlock("else",a)}if(this.isKw("finally")){const a=this.next().line;i=this.parseBlock("finally",a)}if(!r.length&&!i.length)throw this.fail("expected 'except' or 'finally' after the 'try' block");return{k:"Try",body:n,handlers:r,orelse:s,finalbody:i,line:t}}parseWithItem(){const t=this.parseTest(),n=this.eatKw("as")?this.parseTargetItem():null;return{ctx:t,target:n}}parseWith(t){const n=this.next().line;let r=null;if(this.isOp("(")){const s=this.i;try{for(this.i++,r=[];!this.isOp(")")&&(r.push(this.parseWithItem()),!!this.eatOp(",")););if(this.expectOp(")"),!this.isOp(":")||!r.length)throw 0}catch{this.i=s,r=null}}if(!r)for(r=[this.parseWithItem()];this.eatOp(",");)r.push(this.parseWithItem());return{k:"With",items:r,body:this.parseBlock("with",n),isAsync:t,line:n}}parseMatch(){const t=this.next().line,n=this.parseStarList(!0);if(this.expectColon("match"),this.tok.type!=="NEWLINE")throw this.unexpected();if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after 'match' on line ${t}`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}if(!this.isName("case"))throw this.fail("expected 'case' inside the 'match' block");const s=this.next().line,i=this.parsePatterns(),o=this.eatKw("if")?this.parseNamed():null;r.push({pattern:i,guard:o,body:this.parseBlock("case",s),line:s})}if(this.tok.type==="DEDENT"&&this.i++,!r.length)throw this.fail("a 'match' needs at least one 'case'");return r.forEach((s,i)=>{Ea(s.pattern,s.line);const o=Ks(s.pattern);if(o&&!s.guard&&i<r.length-1)throw Jf(o,s.line)}),{k:"Match",subject:n,cases:r,line:t}}parsePatterns(){const t=this.parseStarPattern();if(!this.isOp(",")){if(t.p==="star")throw this.fail("a star pattern must be inside a sequence pattern");return t}const n=[t];for(;this.eatOp(",")&&!(this.isOp(":")||this.isKw("if"));)n.push(this.parseStarPattern());return{p:"seq",items:n}}parseStarPattern(){if(this.eatOp("*")){const t=this.expectName();return{p:"star",name:t==="_"?null:t}}return this.parsePattern()}parsePattern(){let t=this.parseOrPattern();if(this.eatKw("as")){if(this.isName("_"))throw this.fail("cannot use '_' as a target");const n=this.expectName();t={p:"as",pat:t,name:n}}return t}parseOrPattern(){const t=[this.parseClosedPattern()];for(;this.eatOp("|");)t.push(this.parseClosedPattern());for(const n of t.slice(0,-1))if(Ks(n))throw Jf(Ks(n),this.tok.line);return t.length===1?t[0]:{p:"or",alts:t}}parseLiteralPattern(){const t=this.tok,n=t.line;let r;if(this.isOp("-")){this.i++;const s=this.tok;if(s.type==="NUM")this.i++,r={k:"Num",v:-s.value,line:n};else if(s.type==="IMAG")this.i++,r={k:"Imag",v:-s.value,line:n};else throw this.fail("expected a number after - in the pattern")}else t.type==="NUM"?(this.i++,r={k:"Num",v:t.value,line:n}):t.type==="IMAG"&&(this.i++,r={k:"Imag",v:t.value,line:n});if((this.isOp("+")||this.isOp("-"))&&this.peek().type==="IMAG"){const s=this.next().value,i=this.next();r={k:"BinOp",op:s,l:r,r:{k:"Imag",v:i.value,line:n},line:n}}return r}parseClosedPattern(){const t=this.tok,n=t.line;if(t.type==="NUM"||t.type==="IMAG"||this.isOp("-"))return{p:"lit",e:this.parseLiteralPattern()};if(t.type==="STR"||t.type==="BYTES")return{p:"lit",e:this.parseAtom()};if(t.type==="FSTR")throw this.fail("an f-string can't be used as a pattern");if(t.type==="KW"&&(t.value==="None"||t.value==="True"||t.value==="False"))return this.i++,{p:"single",v:t.value==="None"?null:t.value==="True"};if(t.type==="NAME"){this.i++;let r={k:"Name",id:t.value,line:n},s=!1;for(;this.eatOp(".");)s=!0,r={k:"Attr",obj:r,name:this.expectName(),line:n};if(this.isOp("(")){this.i++;const i=[],o=[];for(;!this.isOp(")");){if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const a=this.next().value;this.i++,o.push({name:a,pat:this.parsePattern()})}else{if(o.length)throw this.fail("positional patterns must come before keyword patterns");i.push(this.parsePattern())}if(!this.eatOp(","))break}return this.expectOp(")"),{p:"class",cls:r,args:i,kwargs:o}}return s?{p:"value",e:r}:t.value==="_"?{p:"wild"}:{p:"capture",name:t.value}}if(this.isOp("(")||this.isOp("[")){const r=this.next().value,s=r==="("?")":"]",i=[];let o=!1;for(;!this.isOp(s)&&(i.push(this.parseStarPattern()),!!this.eatOp(","));)o=!0;if(this.expectOp(s),r==="("&&i.length===1&&!o){if(i[0].p==="star")throw this.fail("a star pattern must be inside a sequence");return i[0]}return{p:"seq",items:i}}if(this.isOp("{")){this.i++;const r=[],s=[];let i=null;for(;!this.isOp("}");){if(this.eatOp("**")){if(this.isName("_"))throw this.unexpected();i=this.expectName(),this.eatOp(",");break}let o;const a=this.tok;if(a.type==="NUM"||a.type==="IMAG"||this.isOp("-"))o=this.parseLiteralPattern();else if(a.type==="STR"||a.type==="BYTES")o=this.parseAtom();else if(a.type==="KW"&&(a.value==="None"||a.value==="True"||a.value==="False"))this.i++,o={k:"Const",v:a.value==="None"?null:a.value==="True",line:a.line};else if(a.type==="NAME"){if(this.i++,o={k:"Name",id:a.value,line:a.line},!this.isOp("."))throw this.fail("a mapping pattern key must be a literal or a dotted name like Color.RED");for(;this.eatOp(".");)o={k:"Attr",obj:o,name:this.expectName(),line:a.line}}else throw this.fail("a mapping pattern key must be a literal or a dotted name");if(this.expectOp(":"),r.push(o),s.push(this.parsePattern()),!this.eatOp(","))break}return this.expectOp("}"),{p:"map",keys:r,pats:s,rest:i}}throw this.fail(`invalid pattern near ${this.describe(t)}`)}atExprEnd(){const t=this.tok;return t.type==="NEWLINE"||t.type==="EOF"||t.type==="OP"&&(")]}=;:".includes(t.value)||Kf.has(t.value))}parseStarList(t){const n=this.tok.line,r=this.parseStarItem(t);if(!this.isOp(","))return r;const s=[r];for(;this.eatOp(",")&&!(this.atExprEnd()||this.isKw("in"));)s.push(this.parseStarItem(t));return{k:"Tuple",items:s,line:n}}parseTestList(){return this.parseStarList(!1)}parseStarItem(t){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseBin(0),line:n}}return t?this.parseNamed():this.parseTest()}parseNamed(){const t=this.tok;if(t.type==="NAME"&&this.peek().type==="OP"&&this.peek().value===":=")return this.i+=2,{k:"NamedExpr",target:{k:"Name",id:t.value,line:t.line},value:this.parseTest(),line:t.line};const n=this.parseTest();if(this.isOp(":="))throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");return n}parseYield(){const t=this.next(),n=this.curFunc();if(!n||this.fns[this.fns.length-1].kind==="class")throw this.fail("'yield' can only be used inside a function (def)",t);if(n.kind==="lambda")throw this.fail("'yield' inside a lambda is not supported in this game",t);if(n.gen=n.yields=!0,this.eatKw("from")){if(n.async)throw this.fail("'yield from' can't be used inside an 'async def' function",t);return{k:"YieldFrom",e:this.parseTest(),line:t.line}}return this.atExprEnd()||this.isOp(")")?{k:"Yield",e:null,line:t.line}:{k:"Yield",e:this.parseStarList(!1),line:t.line}}parseTest(){if(this.isKw("lambda"))return this.parseLambda();const t=this.tok.line,n=this.parseOr();if(this.isKw("if")){this.i++;const r=this.parseOr();if(!this.eatKw("else"))throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");return{k:"IfExp",test:r,body:n,orelse:this.parseTest(),line:t}}return n}parseLambda(){const t=this.next().line,n=this.parseParams(":",!1);this.expectOp(":"),this.fns.push({kind:"lambda"});let r;try{r=this.parseTest()}finally{this.fns.pop()}return{k:"Lambda",params:n,body:r,line:t}}parseOr(){let t=this.parseAnd();for(;this.isKw("or");){const n=this.next().line;t=this.span({k:"BoolOp",op:"or",l:t,r:this.parseAnd(),line:n},t.p)}return t}parseAnd(){let t=this.parseNot();for(;this.isKw("and");){const n=this.next().line;t=this.span({k:"BoolOp",op:"and",l:t,r:this.parseNot(),line:n},t.p)}return t}parseNot(){if(this.isKw("not")){const t=this.next().line;return{k:"Unary",op:"not",e:this.parseNot(),line:t}}return this.parseComparison()}parseComparison(){const t=this.tok.line,n=this.parseBin(0),r=[],s=[];for(;;){const i=this.tok;let o=null;if(i.type==="OP"&&id.has(i.value))o=i.value,this.i++;else{if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value==="<")throw this.fail("'=<' is not an operator — write '<=' instead");if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value===">"&&this.peek().p===i.q)throw this.fail("'=>' is not an operator — write '>=' instead");if(i.type==="KW"&&i.value==="in")o="in",this.i++;else if(i.type==="KW"&&i.value==="not"&&this.peek().type==="KW"&&this.peek().value==="in")o="not in",this.i+=2;else if(i.type==="KW"&&i.value==="is")this.i++,o=this.eatKw("not")?"is not":"is";else break}r.push(o),s.push(this.parseBin(0))}return r.length?{k:"Compare",first:n,ops:r,rest:s,line:t}:n}parseBin(t){const n=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]];if(t===n.length)return this.parseFactor();let r=this.parseBin(t+1);for(;;){const s=this.tok;if(s.type!=="OP"||!n[t].includes(s.value))return r;this.i++,r=this.span({k:"BinOp",op:s.value,l:r,r:this.parseBin(t+1),line:s.line},r.p)}}parseFactor(){if(this.isOp("-")||this.isOp("+")||this.isOp("~")){const t=this.next(),n=this.parseFactor();return t.value==="-"&&n.k==="Num"?{k:"Num",v:-n.v,line:t.line}:{k:"Unary",op:t.value,e:n,line:t.line}}return this.parsePower()}parsePower(){let t;if(this.isKw("await")){const n=this.next(),r=this.curFunc();if(!r||!r.async)throw this.fail("'await' can only be used inside an 'async def' function",n);r.gen=!0,t=this.span({k:"Await",e:this.parseAtomExpr(),line:n.line},n.p)}else t=this.parseAtomExpr();if(this.isOp("**")){const n=this.next();return{k:"BinOp",op:"**",l:t,r:this.parseFactor(),line:n.line}}return t}parseAtomExpr(){let t=this.parseAtom();for(;;){const n=this.tok;if(n.type!=="OP")break;if(n.value==="("){this.i++;const r=this.parseCallArgs(n.line);t=this.span({k:"Call",fn:t,args:r.args,kwargs:r.kwargs,line:n.line},t.p)}else if(n.value==="[")this.i++,t={k:"Index",obj:t,idx:this.parseSubscript(),line:n.line},this.expectOp("]","expected ']'"),this.span(t,t.obj.p);else if(n.value===".")this.i++,t={k:"Attr",obj:t,name:this.expectName("a name after the dot"),line:n.line},this.span(t,t.obj.p);else break}return t}parseCallArgs(t){const n=[],r=[];let s=!1;for(;!this.isOp(")");){if(this.eatOp("*")){if(s)throw this.fail("*iterable must come before **mapping in a call");n.push({star:!0,e:this.parseTest()})}else if(this.eatOp("**"))s=!0,r.push({name:null,e:this.parseTest()});else if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const i=this.next().value;if(this.i++,r.some(o=>o.name===i))throw this.fail(`keyword argument repeated: ${i}`);r.push({name:i,e:this.parseTest()})}else{if(r.length)throw this.fail(s?"a positional argument cannot come after **kwargs":"a positional argument cannot come after a keyword argument");let i=this.parseNamed();if(this.isCompFor()&&(i=this.span(this.parseComprehension(i,"gen"),i.p),n.length||this.isOp(",")))throw this.fail("a generator expression must be in its own brackets when the call has more arguments");n.push({e:i})}if(!this.eatOp(","))break}if(!this.isOp(")"))throw this.isOp("=")?this.fail("invalid syntax — use '==' to compare inside brackets"):this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");return this.i++,{args:n,kwargs:r}}parseSlicePart(){const t=this.tok.line;let n=null,r=null,s=null;if(!this.isOp(":")){const i=this.isOp("(");if(n=this.isOp("*")?this.parseStarItem(!0):this.parseNamed(),!this.isOp(":"))return n;if(n.k==="Starred"||n.k==="NamedExpr"&&!i)throw this.unexpected()}return this.i++,!this.isOp("]")&&!this.isOp(":")&&!this.isOp(",")&&(r=this.parseTest()),this.eatOp(":")&&!this.isOp("]")&&!this.isOp(",")&&(s=this.parseTest()),{k:"Slice",lo:n,hi:r,step:s,line:t}}parseSubscript(){const t=this.tok.line,n=this.parseSlicePart();if(!this.isOp(","))return n;const r=[n];for(;this.eatOp(",")&&!this.isOp("]");)r.push(this.parseSlicePart());return{k:"Tuple",items:r,line:t}}parseComprehension(t,n,r){const s=[];for(;this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for";){const o=this.eatKw("async"),a=this.curFunc();if(o&&!(a&&a.async))throw this.fail("asynchronous comprehension outside of an asynchronous function");this.i++;const l=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in'");const u=this.parseOr(),f=[];for(;this.isKw("if");)this.i++,f.push(this.parseOr());s.push({target:l,iter:u,ifs:f,isAsync:o})}const i={k:"Comp",kind:n,elt:t,gens:s,line:t.line};return r&&(i.value=r),i}parseStrings(){const t=this.tok.line,n=[];let r=!1,s=null,i=0;for(;this.tok.type==="STR"||this.tok.type==="FSTR"||this.tok.type==="BYTES";){const a=this.next();if(a.type==="BYTES"){s=(s||[]).concat(a.value);continue}i++,a.type==="STR"?n.push(a.value):(r=!0,n.push(...Xf(a.value.text,a.value.raw,a.line,a.value.at,this.fns)))}if(s&&i)throw c("SyntaxError","cannot mix bytes and nonbytes literals",t);if(s)return{k:"Bytes",v:s,line:t};if(!r)return{k:"Str",v:n.join(""),line:t};const o=[];for(const a of n)typeof a=="string"&&typeof o[o.length-1]=="string"?o[o.length-1]+=a:o.push(a);return{k:"FStr",parts:o.filter(a=>a!==""),line:t}}parseAtom(){const t=this.tok,n=t.line;switch(t.type){case"NUM":return this.i++,{k:"Num",v:t.value,line:n};case"IMAG":return this.i++,{k:"Imag",v:t.value,line:n};case"NAME":return this.i++,{k:"Name",id:t.value,line:n};case"STR":case"FSTR":case"BYTES":return this.parseStrings();case"KW":if(t.value==="True"||t.value==="False"||t.value==="None")return this.i++,{k:"Const",v:t.value==="None"?null:t.value==="True",line:n};throw t.value==="lambda"?this.fail("a lambda inside a longer expression needs its own brackets: (lambda x: ...)"):t.value==="yield"?this.fail("a 'yield' inside an expression needs brackets around it: (yield x)"):t.value==="else"||t.value==="elif"?this.fail(`'${t.value}' must start its own line`):this.fail(`'${t.value}' can't be used here`);case"OP":if(t.value==="...")return this.i++,{k:"Const",v:vs,line:n};if(t.value==="("){if(this.i++,this.eatOp(")"))return{k:"Tuple",items:[],line:n};if(this.isKw("yield")){const i=this.parseYield();return this.expectOp(")"),i}const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a generator expression");const i=this.parseComprehension(r,"gen");return this.expectOp(")"),i}if(this.eatOp(")")){if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return r.k==="NamedExpr"?r:this.span(Object.assign({},r,{paren:!0}),t.p)}const s=[r];for(;this.eatOp(",")&&!this.isOp(")");)s.push(this.parseStarItem(!0));if(t.added&&!this.isOp(")"))throw this.unexpected();return this.expectOp(")","expected ')' — did you forget a comma or a closing bracket?"),{k:"Tuple",items:s,line:n}}if(t.value==="["){if(this.i++,this.eatOp("]"))return{k:"List",items:[],line:n};const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a list comprehension");const i=this.parseComprehension(r,"list");return this.expectOp("]"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("]");)s.push(this.parseStarItem(!0));return this.expectOp("]","expected ']' — did you forget a comma between list items?"),{k:"List",items:s,line:n}}if(t.value==="{"){if(this.i++,this.eatOp("}"))return{k:"Dict",keys:[],vals:[],line:n};if(this.isOp("**"))return this.parseDictRest(n,[],[]);const r=this.isOp("("),s=this.parseStarItem(!0);if(s.k==="NamedExpr"&&!r&&this.isOp(":"))throw this.unexpected();if(s.k!=="Starred"&&this.eatOp(":")){const o=this.parseTest();if(this.isCompFor()){const a=this.parseComprehension(s,"dict",o);return this.expectOp("}"),a}return this.parseDictRest(n,[s],[o])}if(this.isCompFor()){if(s.k==="Starred")throw this.fail("a starred expression can't be used in a set comprehension");const o=this.parseComprehension(s,"set");return this.expectOp("}"),o}const i=[s];for(;this.eatOp(",")&&!this.isOp("}");)i.push(this.parseStarItem(!0));return this.expectOp("}","expected '}' — did you forget a comma, or a ':' between a key and its value?"),{k:"Set",items:i,line:n}}if(t.value==="=")throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");if(t.value==="*")throw this.fail("a '*' can't be used here");break;case"NEWLINE":case"EOF":throw this.fail(this.plusPlus()||"invalid syntax — the line ended, but something is missing at the end");case"INDENT":throw c("IndentationError","unexpected indent",n)}throw this.unexpected()}parseDictRest(t,n,r){if(n.length&&!this.eatOp(","))return this.expectOp("}","expected '}' or a comma"),{k:"Dict",keys:n,vals:r,line:t};for(;!this.isOp("}");){if(this.eatOp("**"))n.push(null),r.push(this.parseBin(0));else{const s=this.parseTest();if(!this.isOp(":"))throw this.fail("expected ':' between the key and its value");if(this.i++,n.push(s),r.push(this.parseTest()),this.isKw("for"))throw this.fail("a dict comprehension must have just one key: value before the for")}if(!this.eatOp(","))break}return this.expectOp("}","expected '}' — did you forget a comma between the pairs?"),{k:"Dict",keys:n,vals:r,line:t}}}for(const e of["parseStarList","parseStarItem","parseNamed","parseYield","parseTest","parseLambda","parseOr","parseAnd","parseNot","parseComparison","parseBin","parseFactor","parsePower","parseAtomExpr","parseSlicePart","parseSubscript","parseStrings","parseAtom"]){const t=is.prototype[e];is.prototype[e]=function(n,r){const s=this.i,i=t.call(this,n,r);return i&&i.p===void 0&&this.i>s&&(i.p=this.toks[s].p,i.q=this.toks[this.i-1].q),i}}function eu(e){const t=e[0];return t&&t.k==="Expr"&&t.e.k==="Str"?t.e.v:null}const kr=0,Na=1,os=2,Zi=3,ld=4;class Ir{constructor(t,n){this.kind=t,this.parent=n,this.bound=new Set,this.globals=new Set,this.nonlocals=new Set,this.names=[],this.stored=new Set,this.free=new Set,this.params=null,this.locals=null,this.iter=0}}const Gt=(e,t)=>({k:"Name",id:e,line:t});function ka(e,t){const n=new Ir(t?"dyn":"module",null),r=[n];Ct(n,e,r);for(const s of r)s.locals=new Set([...s.bound].filter(i=>!s.globals.has(i)&&!s.nonlocals.has(i)));for(const s of r)for(const i of s.names)cd(s,i);return e}function zt(e,t){e.bound.add(t.id),e.names.push(t),e.stored.add(t)}function fd(e,t,n,r){const s=o=>c("SyntaxError",o,r),i=e.names.filter(o=>o.id===t&&!e.free.has(o));if(e.params&&e.params.includes(t))throw s(`name '${t}' is parameter and ${n}`);if(i.length)throw s(`name '${t}' is ${i.every(o=>e.stored.has(o))?"assigned to before":"used prior to"} ${n} declaration`);if(n==="nonlocal"){const o=Gt(t,r);e.names.push(o),e.free.add(o)}if((n==="global"?e.globals:e.nonlocals).add(t),e.globals.has(t)&&e.nonlocals.has(t))throw s(`name '${t}' is nonlocal and global`)}function Ct(e,t,n){for(const r of t)ud(e,r,n)}function ud(e,t,n){switch(t.k){case"Expr":we(e,t.e,n);break;case"Assign":we(e,t.value,n);for(const r of t.targets)Tn(e,r,n);break;case"AugAssign":Tn(e,t.target,n),we(e,t.value,n);break;case"AnnAssign":t.value&&we(e,t.value,n),t.target.k==="Name"?(t.value||e.kind!=="module")&&zt(e,t.target):Tn(e,t.target,n);break;case"If":case"While":we(e,t.test,n),Ct(e,t.body,n),Ct(e,t.orelse,n);break;case"For":we(e,t.iter,n),Tn(e,t.target,n),Ct(e,t.body,n),Ct(e,t.orelse,n);break;case"Return":t.value&&we(e,t.value,n);break;case"Def":{for(const i of t.decorators)we(e,i,n);const r=t.tparams?Ta(e,t.tparams,n):e;tu(e,t.params,n,r),t.target=Gt(t.name,t.line),zt(e,t.target);const s=new Ir("function",r);n.push(s),(s.params=Ia(t.params)).forEach(i=>s.bound.add(i)),Ct(s,t.body,n),t.scope=s;break}case"Class":{for(const i of t.decorators)we(e,i,n);const r=t.tparams?Ta(e,t.tparams,n):e;for(const i of t.bases)we(r,i.e,n);for(const i of t.keywords)we(r,i.e,n);t.target=Gt(t.name,t.line),zt(e,t.target);const s=new Ir("class",r);n.push(s),Ct(s,t.body,n);break}case"Global":case"Nonlocal":for(const r of t.names)fd(e,r,t.k.toLowerCase(),t.line);break;case"Import":for(const r of t.names)r.target=Gt(r.as||r.name.split(".")[0],t.line),zt(e,r.target),e.free.add(r.target);break;case"ImportFrom":for(const r of t.names){if(r.name==="*"){if(e.kind!=="module"&&e.kind!=="dyn")throw c("SyntaxError","'import *' is only allowed at the top level of a program",t.line);continue}r.target=Gt(r.as||r.name,t.line),zt(e,r.target),e.free.add(r.target)}break;case"Try":Ct(e,t.body,n);for(const r of t.handlers)r.type&&we(e,r.type,n),r.name&&(r.target=Gt(r.name,r.line),zt(e,r.target)),Ct(e,r.body,n);Ct(e,t.orelse,n),Ct(e,t.finalbody,n);break;case"Raise":t.exc&&we(e,t.exc,n),t.cause&&we(e,t.cause,n);break;case"Del":for(const r of t.targets)Tn(e,r,n);break;case"Assert":we(e,t.test,n),t.msg&&we(e,t.msg,n);break;case"With":for(const r of t.items)we(e,r.ctx,n),r.target&&Tn(e,r.target,n);Ct(e,t.body,n);break;case"Match":we(e,t.subject,n);for(const r of t.cases)Tr(e,r.pattern,n),r.guard&&we(e,r.guard,n),Ct(e,r.body,n);break;case"TypeAlias":{t.target=Gt(t.name,t.line),zt(e,t.target);const r=new Ir("function",t.tparams?Ta(e,t.tparams,n):e);n.push(r),we(r,t.value,n);break}}}function Ia(e){const t=e.args.map(n=>n.name);e.vararg&&t.push(e.vararg);for(const n of e.kwonly)t.push(n.name);return e.kwarg&&t.push(e.kwarg),t}function Ta(e,t,n){const r=new Ir("function",e);n.push(r);for(const s of t)r.bound.add(s.name),s.bound&&we(r,s.bound,n),s.dflt&&we(r,s.dflt,n);return r}function tu(e,t,n,r){for(const s of t.args)s.def&&we(e,s.def,n);for(const s of t.kwonly)s.def&&we(e,s.def,n);if(t.ann)for(const s of t.ann)we(r||e,s.e,n);t.simple=!t.vararg&&!t.kwarg&&!t.kwonly.length}function Tn(e,t,n){switch(t.k){case"Name":zt(e,t);break;case"Tuple":case"List":for(const r of t.items)Tn(e,r,n);break;case"Starred":Tn(e,t.e,n);break;case"Attr":we(e,t.obj,n);break;case"Index":we(e,t.obj,n),we(e,t.idx,n);break;default:we(e,t,n)}}function Tr(e,t,n){switch(t.p){case"capture":t.target=Gt(t.name,0),zt(e,t.target);break;case"star":t.name&&(t.target=Gt(t.name,0),zt(e,t.target));break;case"as":Tr(e,t.pat,n),t.target=Gt(t.name,0),zt(e,t.target);break;case"or":for(const r of t.alts)Tr(e,r,n);break;case"seq":for(const r of t.items)Tr(e,r,n);break;case"map":for(const r of t.keys)we(e,r,n);for(const r of t.pats)Tr(e,r,n);t.rest&&(t.target=Gt(t.rest,0),zt(e,t.target));break;case"class":we(e,t.cls,n);for(const r of t.args)Tr(e,r,n);for(const r of t.kwargs)Tr(e,r.pat,n);break;case"lit":case"value":we(e,t.e,n);break}}function we(e,t,n){if(!(t===null||typeof t!="object")){if(Array.isArray(t)){for(const r of t)we(e,r,n);return}switch(t.k){case"Name":e.names.push(t);return;case"Num":case"Str":case"Const":case"Bytes":case"Imag":return;case"NamedExpr":{we(e,t.value,n);let r=e;for(;;r=r.parent){if(r.iter)throw c("SyntaxError","assignment expression cannot be used in a comprehension iterable expression",t.line);if(r.kind!=="comp")break;if(r.bound.has(t.target.id))throw c("SyntaxError",`assignment expression cannot rebind comprehension iteration variable '${t.target.id}'`,t.line)}if(r.kind==="class"&&r!==e)throw c("SyntaxError","assignment expression within a comprehension cannot be used in a class body",t.line);r.bound.add(t.target.id),e.names.push(t.target);return}case"Lambda":{tu(e,t.params,n);const r=new Ir("function",e);n.push(r),Ia(t.params).forEach(s=>r.bound.add(s)),we(r,t.body,n),t.lbody=[{k:"Return",value:t.body,line:t.line}],t.scope=r;return}case"Comp":{const r=(i,o)=>{i.iter++,we(i,o,n),i.iter--};r(e,t.gens[0].iter);const s=new Ir("comp",e);n.push(s),s.name={list:"list comprehension",set:"set comprehension",dict:"dict comprehension",gen:"generator expression"}[t.kind],t.gens.forEach((i,o)=>{o&&r(s,i.iter),Tn(s,i.target,n);for(const a of i.ifs)we(s,a,n)}),we(s,t.elt,n),t.value&&we(s,t.value,n);return}case"Yield":case"YieldFrom":if(e.kind==="comp")throw c("SyntaxError",`'yield' inside ${e.name}`,t.line);break;case"List":case"Tuple":case"Set":t.st=t.items.some(r=>r.k==="Starred");break;case"Call":t.simple=!t.args.some(r=>r.star)&&!t.kwargs.some(r=>r.name===null);break}for(const r in t){if(r==="line"||r==="k"||r==="y")continue;const s=t[r];s!==null&&typeof s=="object"&&we(e,s,n)}}}function Sa(e,t,n){for(;e;e=e.parent)if(e.kind!=="class"){if(e.kind==="module"||e.kind==="dyn"||e.globals.has(t))return-1;if(e.locals.has(t))return n;n++}return-1}function cd(e,t){const n=t.id;if(e.kind==="module"){t.sc=kr;return}if(e.kind==="dyn"){t.sc=ld;return}if(e.globals.has(n)){t.sc=kr;return}if(e.kind==="class"){t.sc=Zi,t.up=e.nonlocals.has(n)||!e.locals.has(n)?Sa(e.parent,n,1):-1;return}if(e.nonlocals.has(n)){const s=Sa(e.parent,n,1);if(s<0)throw c("SyntaxError",`no binding for nonlocal '${n}' found`,t.line);t.sc=os,t.up=s;return}if(e.locals.has(n)){t.sc=Na;return}const r=Sa(e.parent,n,1);r>=0?(t.sc=os,t.up=r):t.sc=kr}const Zn=1,_d=2,ot=3,X=new se,Wt=(e,t,n,r)=>({vars:e,parent:t,isClass:n,ret:null,f:r});function Jn(e){if(b.outLen+=e.length,b.outLen>2e5)throw new Uo;b.out.push(e)}const Sr=2,dd=1;function pd(e,t,n){if(Math.abs(e.length-t.length)*Sr>n)return n+1;let r=Array.from({length:t.length+1},(s,i)=>i*Sr);for(let s=1;s<=e.length;s++){const i=[s*Sr],o=e[s-1];for(let a=1;a<=t.length;a++){const l=t[a-1],u=o===l?0:o.toLowerCase()===l.toLowerCase()?dd:Sr;i.push(Math.min(r[a-1]+u,r[a]+Sr,i[a-1]+Sr))}r=i}return r[t.length]}function Aa(e,t){let n=null,r=1/0;if(e.length<=40)for(const s of t){if(s===e)continue;const i=Math.min(Math.floor((s.length+e.length+3)*Sr/6),r-1),o=pd(e,s,i);o<=i&&(n=s,r=o)}return n}function fn(e,t,n){const r=Aa(t,n);return c("TypeError",`${e}() got an unexpected keyword argument '${t}'${r===null?"":`. Did you mean '${r}'?`}`)}const Oa=e=>e===null?"":`. Did you mean: '${e}'?`;function md(e,t){let n=t,r=hd[e]||null;for(;n.parent&&!n.f&&!n.isClass;)n=n.parent;if(r===null&&n.vars.self!==void 0&&On(n.vars.self,e)&&(r="self."+e),r===null){const s=[];for(let i=t;i;i=i.parent)s.push(...Object.keys(i.vars));r=Aa(e,s.concat(Object.keys(b.globals),Object.keys(Xe)))}return e!=="sys"&&ws[e]===void 0&&et[e]===void 0?Oa(r):r===null?`. Did you forget to import '${e}'?`:`${Oa(r)} Or did you forget to import '${e}'?`}function nu(e,t,n){const r=Xe.dir.fn([e]),s=t[0]==="_"||n&&n.vars.self===e;return Oa(Aa(t,s?r:r.filter(i=>i[0]!=="_")))}function ru(e){const t=e.hint||e.exc&&e.exc.hint;let n="";try{t&&(n=t())}catch{n=""}for(const r of e.exc&&e.exc.notes||[])n+=`
`+r;return n}const hd={true:"True",false:"False",none:"None",null:"None",TRUE:"True",FALSE:"False",NONE:"None",Print:"print",PRINT:"print",Input:"input",INPUT:"input",Int:"int",INT:"int",elseif:"elif",elsif:"elif"};function $a(e,t,n){const r=c("NameError",`name '${e}' is not defined`,n);return r.about={name:e},r.hint=()=>md(e,t),r}const Hs=(e,t)=>{let n=e;for(;t>0;t--)n=n.parent;return n};function Ar(e,t){const n=e.id;let r;switch(e.sc){case Na:if(r=t.vars[n],r!==void 0)return r;throw c("UnboundLocalError",`cannot access local variable '${n}' where it is not associated with a value`,e.line);case kr:return r=b.globals[n],r!==void 0||(r=Xe[n],r!==void 0)?r:iu(n,t,e.line);case os:if(r=Hs(t,e.up).vars[n],r!==void 0)return r;throw c("NameError",`cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,e.line);case Zi:if(r=t.map?gd(t.map,n):t.vars[n],r!==void 0||e.up>0&&(r=Hs(t,e.up).vars[n],r!==void 0))return r;break;default:if(r=t.vars[n],r!==void 0)return r}return r=b.globals[n],r!==void 0||(r=Xe[n],r!==void 0)?r:iu(n,t,e.line)}function su(e){for(;e;e=e.parent)if(e.f&&e.f.ce!==null)return e.f.ce;return null}function iu(e,t,n){if(e==="__class__"){const r=su(t);if(r!==null&&r.cls)return r.cls}throw $a(e,t,n)}function gd(e,t){if(!e.cls)return ht(e,t);try{return ke(e,t)}catch(n){if(n instanceof fe&&nt(n,h.KeyError))return;throw n}}function ct(e,t,n){switch(e.sc){case kr:b.globals[e.id]=t;return;case os:Hs(n,e.up).vars[e.id]=t;return;case Zi:n.map&&(yt(n.map,e.id,t),t=hl(n.map,e.id)),n.vars[e.id]=t;return;default:n.vars[e.id]=t}}function yd(e,t){if(e.sc===Zi&&t.map){if(ht(t.map,e.id)===void 0)throw $a(e.id,t,e.line);Qt(t.map,e.id),delete t.vars[e.id];return}const n=e.sc===kr?b.globals:e.sc===os?Hs(t,e.up).vars:t.vars;if(n[e.id]===void 0)throw e.sc===Na?c("UnboundLocalError",`cannot access local variable '${e.id}' where it is not associated with a value`,e.line):$a(e.id,t,e.line);delete n[e.id]}const Et=(e,t)=>e?C(e,t):null;function C(e,t){let n,r,s;switch(e.k){case"Num":case"Str":case"Const":case"Val":return e.v;case"Name":return Ar(e,t);case"BinOp":return He(e.op,C(e.l,t),C(e.r,t));case"Call":return n=e.fn,n.k==="Attr"?(r=C(n.obj,t),r instanceof ue&&r.cls.user&&!r.cls.ga&&r.d[n.name]===void 0&&(s=Re(r.cls,n.name),s instanceof Ce)?(n=Qn(e,t),n.unshift(r),Yt(s,n,er(e,t))):xd(e,r,t)):(r=C(n,t),r instanceof Ce?Yt(r,Qn(e,t),er(e,t)):r instanceof Ee&&!qn?(n=Qn(e,t),s=er(e,t),s!==null&&Ma(r,s),r.fn(n,s)):B(r,Qn(e,t),er(e,t)));case"Compare":for(n=C(e.first,t),s=0;s<e.ops.length;s++){if(r=C(e.rest[s],t),n=wr(e.ops[s],n,r),n!==!0&&(n===!1||s===e.ops.length-1||!j(n)))return n;n=r}return!0;case"Attr":return Ye(C(e.obj,t),e.name);case"Index":return n=C(e.obj,t),r=e.idx,r.k==="Slice"?pn(n,Et(r.lo,t),Et(r.hi,t),Et(r.step,t)):ke(n,C(r,t));case"BoolOp":return n=C(e.l,t),e.op==="and"?j(n)?C(e.r,t):n:j(n)?n:C(e.r,t);case"Unary":return Pn(e.op,C(e.e,t));case"IfExp":return j(C(e.test,t))?C(e.body,t):C(e.orelse,t);case"NamedExpr":return n=C(e.value,t),ct(e.target,n,t),n}return wd(e,t)}function wd(e,t){switch(e.k){case"List":return e.st?va(e.items,t):e.items.map(n=>C(n,t));case"Tuple":return new E(e.st?va(e.items,t):e.items.map(n=>C(n,t)));case"Dict":return bd(e,t);case"Set":return Tf(e.st?va(e.items,t):e.items.map(n=>C(n,t)),e.allConst===void 0?e.allConst=e.items.every(ou):e.allConst);case"FStr":return au(e.parts,t);case"Comp":return Ed(e,t);case"Lambda":return gu(e,t,"<lambda>");case"Imag":return new z(0,e.v);case"Bytes":return new v(e.v,!1);case"Slice":return new $e(Et(e.lo,t),Et(e.hi,t),Et(e.step,t));case"Starred":throw c("SyntaxError","can't use starred expression here",e.line);case"Yield":case"YieldFrom":throw c("SyntaxError","'yield' outside function",e.line);case"Await":throw c("SyntaxError","'await' outside async function",e.line)}throw c("SyntaxError","unsupported expression",e.line)}const ou=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Bytes"||e.k==="Imag"||e.k==="Unary"&&(e.op==="-"||e.op==="+")&&(e.e.k==="Num"||e.e.k==="Imag")||e.k==="Tuple"&&!e.st&&e.items.every(ou);function va(e,t){const n=[];for(const r of e)if(r.k==="Starred"){const s=C(r.e,t);for(const i of Kn(s))n.push(i)}else n.push(C(r,t));return n}function bd(e,t){const n=new M;for(let r=0;r<e.keys.length;r++){const s=e.keys[r];if(s===null){Ft(n,C(e.vals[r],t));continue}const i=C(s,t);Ne(n,i,C(e.vals[r],t))}return n}function Ft(e,t){if(t instanceof M&&!(t.cls&&F(t.cls,"keys"))){for(const n of t.m.values())Ne(e,n[0],n[1]);return}if(t instanceof M||ie(t)){const n=te(Ie(t,"keys",[],null));for(const r of n)Ne(e,r,ke(t,r));return}throw c("TypeError",`'${N(t)}' object is not a mapping`)}function au(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=C(r.e,t);r.conv==="r"?s=J(s):r.conv==="s"?s=ce(s):r.conv==="a"&&(s=as(s)),n+=sr(s,typeof r.spec=="string"?r.spec:au(r.spec,t))}return n}function*lu(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=yield*pe(r.e,t);r.conv==="r"?s=J(s):r.conv==="s"?s=ce(s):r.conv==="a"&&(s=as(s)),n+=sr(s,typeof r.spec=="string"?r.spec:yield*lu(r.spec,t))}return n}const as=e=>typeof e=="string"?at(e,!0):J(e).replace(/[^\x00-\x7e]/gu,t=>Ql(t,!0));function Qn(e,t){const n=e.args,r=[];if(e.simple){for(let s=0;s<n.length;s++)r.push(C(n[s].e,t));return r}for(const s of n)if(s.star)for(const i of Wi(C(s.e,t)))r.push(i);else r.push(C(s.e,t));return r}function er(e,t){const n=e.kwargs;if(!n.length)return null;const r=new se;for(const s of n){if(s.name!==null){r[s.name]=C(s.e,t);continue}const i=C(s.e,t),o=new M;Ft(o,i);for(const[a,l]of o.m.values()){if(typeof Z(a)!="string")throw c("TypeError","keywords must be strings");if(r[a]!==void 0)throw c("TypeError",`got multiple values for keyword argument '${a}'`);r[a]=l}}return r}function xd(e,t,n){const r=e.fn.name;if(t instanceof ue){const i=t.cls.user?Re(t.cls,r):void 0;if(i instanceof Ce&&t.d[r]===void 0&&!t.cls.ga){const o=Qn(e,n);return o.unshift(t),Yt(i,o,er(e,n))}if(i instanceof Ee&&i.meth&&t.d[r]===void 0&&!t.cls.ga){const o=Qn(e,n),a=er(e,n);return o.unshift(t),a!==null&&Ma(i,a),qn?Ji(i.fn,o,a):i.fn(o,a)}}else if(!(t!==null&&typeof t=="object"&&t.cls)){const i=ho(t),o=i!==null?i[r]:void 0;if(o!==void 0){const a=Qn(e,n),l=er(e,n);return l!==null&&o.length<3&&Ys(`${N(t)}.${r}`,l),qn?Ji((u,f)=>o(t,u,f||X),a,l):o(t,a,l||X)}}const s=Ye(t,r);return B(s,Qn(e,n),er(e,n))}function Ys(e,t){for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)}function Ma(e,t){e.fn.length<2&&e.name!=="__new__"&&Ys(e.of+e.name,t)}function Ie(e,t,n,r){if(!(e!==null&&typeof e=="object"&&e.cls)){const s=ho(e),i=s!==null?s[t]:void 0;if(i!==void 0)return qn?Ji((o,a)=>i(e,o,a||X),n,r):i(e,n,r||X)}return B(Ye(e,t),n,r)}function Ji(e,t,n){const r=b.steps;try{return e(t,n)}catch(s){if(!(s instanceof fe)||s.pyType!=="TypeError"||b.steps!==r||/^unhashable type|^cannot use '|\(\) (missing|takes|got) | expected .*, got \d+$/.test(s.message))throw s;let i=n,o=0;const a=t.map(l=>l instanceof be?(o++,l.v):l);if(n){i=new se;for(const l in n)n[l]instanceof be&&o++,i[l]=Z(n[l])}if(!o)throw s;try{return e(a,i)}catch(l){throw l instanceof fe&&l.pyType==="TypeError"?s:l}}}function Ed(e,t){const n=re(C(e.gens[0].iter,t)),r=Wt(new se,t.isClass?t.parent:t,!1,null);if(e.kind==="gen"){const i=new rt(null,r,"gen",()=>zd(e,r,n),"<genexpr>");return i.within=t,i}const s=e.kind==="list"?[]:e.kind==="set"?new G(!1):new M;return fu(e,0,r,n,s),s}function fu(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.ifs;e:for(let l=r();l!==T;l=r()){Se(),_t(i.target,l,n);for(let u=0;u<a.length;u++)if(!j(C(a[u],n)))continue e;if(!o)fu(e,t+1,n,re(C(e.gens[t+1].iter,n)),s);else if(e.kind==="list")s.push(C(e.elt,n));else if(e.kind==="set")En(s,C(e.elt,n));else{const u=C(e.elt,n);Ne(s,u,C(e.value,n))}}}function Ca(e,t){if(e!==null&&typeof e=="object"&&!e.cls){if(Array.isArray(e))return e;if(e instanceof E)return e.items}if(ye(e)||e===null||e===void 0)throw c("TypeError",`cannot unpack non-iterable ${N(e)} object`);if(t<0)return te(e);const n=re(e),r=[];for(let s=n();s!==T;s=n())if(r.push(s),r.length>t)throw c("ValueError",`too many values to unpack (expected ${t})`);return r}function Nd(e,t,n){let r=-1;for(let a=0;a<e.length;a++)if(e[a].k==="Starred"){r=a;break}const s=e.length;if(r<0){const a=Ca(t,s);if(a.length!==s)throw a.length>s?c("ValueError",`too many values to unpack (expected ${s}, got ${a.length})`):c("ValueError",`not enough values to unpack (expected ${s}, got ${a.length})`);for(let l=0;l<s;l++)_t(e[l],a[l],n);return}const i=Ca(t,-1),o=s-r-1;if(i.length<s-1)throw c("ValueError",`not enough values to unpack (expected at least ${s-1}, got ${i.length})`);for(let a=0;a<r;a++)_t(e[a],i[a],n);_t(e[r].e,i.slice(r,i.length-o),n);for(let a=0;a<o;a++)_t(e[r+1+a],i[i.length-o+a],n)}function _t(e,t,n){switch(e.k){case"Name":ct(e,t,n);return;case"Tuple":case"List":Nd(e.items,t,n);return;case"Index":{const r=C(e.obj,n),s=e.idx;s.k==="Slice"?ei(r,Et(s.lo,n),Et(s.hi,n),Et(s.step,n),t):yt(r,C(s,n),t);return}case"Attr":Js(C(e.obj,n),e.name,t);return}throw c("SyntaxError","cannot assign here",e.line)}function Fa(e,t){switch(e.k){case"Name":yd(e,t);return;case"Tuple":case"List":for(const n of e.items)Fa(n,t);return;case"Index":{const n=C(e.obj,t),r=e.idx;r.k==="Slice"?Qt(n,new $e(Et(r.lo,t),Et(r.hi,t),Et(r.step,t))):Qt(n,C(r,t));return}case"Attr":Ua(C(e.obj,t),e.name);return}throw c("SyntaxError","cannot delete this",e.line)}function uu(e,t,n){switch(e){case"|":js(t,n);break;case"&":{const r=ns(t,n,!1);t.m=r.m,t.t=r.t,t.mask=r.mask,t.fill=r.fill;break}case"-":Vi(t,n);break;case"^":Gi(t,n);break}return t}const kd={"+":"__iadd__","-":"__isub__","*":"__imul__","/":"__itruediv__","//":"__ifloordiv__","%":"__imod__","**":"__ipow__","@":"__imatmul__","&":"__iand__","|":"__ior__","^":"__ixor__","<<":"__ilshift__",">>":"__irshift__"};function Sn(e,t,n){if(t!==null&&typeof t=="object"){if(t.cls){const r=F(t.cls,kd[e]);if(r!==void 0){const s=U(r,t,[n]);if(s!==H)return s}}if(Array.isArray(t)){if(e==="+"){const s=Kn(n);for(let i=0,o=s.length;i<o;i++)t.push(s[i]);return t}const r=e==="*"&&!(ie(n)&&F(n.cls,"__rmul__")!==void 0)?Te(n):null;if(r!==null){const s=vi(t,r);t.length=0;for(const i of s)t.push(i);return t}}else{if(t instanceof G&&!t.frozen&&n instanceof G&&"|&-^".includes(e))return uu(e,t,n);if(t instanceof M&&e==="|")return $r(t,[n],X,"update"),t;if(t instanceof v&&t.mut&&e==="+"){const r=Z(n);if(!(r instanceof v))throw c("TypeError",`can't concat ${N(n)} to ${N(t)}`);for(const s of r.a.slice())t.a.push(s);return t}else if(t instanceof v&&t.mut&&e==="*"&&ge(n))return t.a=vi(t,ne(n)).a,t}if(e==="*"&&Bn(Z(n))&&!Bn(Z(t))&&(ie(t)||t instanceof M||t instanceof G||t instanceof We||t instanceof Oe)){const s=ie(t)&&F(t.cls,"__mul__")!==void 0||ie(n)&&F(n.cls,"__rmul__")!==void 0?cf(e,t,n):H;if(s===H)throw Jr("*=",t,n);return s}}try{return He(e,t,n)}catch(r){throw r instanceof fe&&r.a===t&&r.b===n&&r.a!==void 0?Jr(e+"=",t,n):r}}function Id(e,t){const n=e.target;if(n.k==="Name"){const r=Ar(n,t);ct(n,Sn(e.op,r,C(e.value,t)),t);return}if(n.k==="Attr"){const r=C(n.obj,t),s=Ye(r,n.name);Js(r,n.name,Sn(e.op,s,C(e.value,t)));return}if(n.k==="Index"){const r=C(n.obj,t),s=n.idx;if(s.k==="Slice"){const o=Et(s.lo,t),a=Et(s.hi,t),l=Et(s.step,t);ei(r,o,a,l,Sn(e.op,pn(r,o,a,l),C(e.value,t)));return}const i=C(s,t);yt(r,i,Sn(e.op,ke(r,i),C(e.value,t)));return}throw c("SyntaxError","'+=' and the like need a variable, an item or an attribute on the left",e.line)}function dt(e,t){for(let n=0;n<e.length;n++){const r=$t(e[n],t);if(r!==0)return r}return 0}function $t(e,t){Se(),b.line=e.line;let n,r,s,i;switch(e.k){case"Expr":return C(e.e,t),0;case"Assign":for(n=C(e.value,t),r=e.targets,s=0;s<r.length;s++)_t(r[s],n,t);return 0;case"If":for(r=j(C(e.test,t))?e.body:e.orelse,s=0;s<r.length;s++)if((i=$t(r[s],t))!==0)return i;return 0;case"Return":return t.ret=e.value?C(e.value,t):null,ot;case"For":n=re(C(e.iter,t)),r=e.body;for(let o=n();o!==T;o=n()){for(e.target.k==="Name"?ct(e.target,o,t):_t(e.target,o,t),i=0,s=0;s<r.length&&(i=$t(r[s],t))===0;s++);if(i===Zn)return 0;if(i===ot)return ot;Se()}return e.orelse.length?dt(e.orelse,t):0;case"While":for(r=e.body;j(C(e.test,t));){for(i=0,s=0;s<r.length&&(i=$t(r[s],t))===0;s++);if(i===Zn)return 0;if(i===ot)return ot;b.line=e.line}return e.orelse.length?dt(e.orelse,t):0;case"AugAssign":return Id(e,t),0;case"Break":return Zn;case"Continue":return _d;case"Pass":case"Global":case"Nonlocal":return 0}return Td(e,t)}function Td(e,t){switch(e.k){case"AnnAssign":return e.value?_t(e.target,C(e.value,t),t):e.target.k!=="Name"&&C(e.target.obj,t),t.isClass&&e.target.k==="Name"&&(t.ann||(t.ann=[])).push({name:e.target.id,node:e.ann,has:!!e.value}),0;case"Def":{const n=e.decorators.map(s=>C(s,t));let r=gu(e,t,e.name);if(e.tparams){const s=jl(e.tparams,r.parent,e.line);r.parent=s,r.annEnv=s,r.tparams=s.tparams}for(let s=n.length-1;s>=0;s--)r=B(n[s],[r],null);return ct(e.target,r,t),0}case"Class":return Vd(e,t),0;case"Try":return Ad(e,t);case"Raise":throw _u(e,t);case"Del":for(const n of e.targets)Fa(n,t);return 0;case"Assert":if(!j(C(e.test,t))){if(!e.msg)throw c("AssertionError","",e.line);const n=C(e.msg,t),r=c("AssertionError",ce(n),e.line);throw r.args=[n],r}return 0;case"With":return hu(e,0,t);case"Match":return Od(e,t);case"Import":for(const n of e.names){const r=hn(n.name,e.line);ct(n.target,n.as?r:hn(n.name.split(".")[0],e.line),t)}return 0;case"ImportFrom":{if(e.level)throw c("ImportError","attempted relative import with no known parent package",e.line);const n=hn(e.mod,e.line);for(const r of e.names){if(r.name==="*"){const i=n.attrs.__all__,o=i!==void 0?te(i):Object.keys(n.attrs).filter(a=>!a.startsWith("_"));for(const a of o)b.globals[a]=n.attrs[a];continue}let s=n.attrs[r.name];if(s===void 0)try{s=hn(e.mod+"."+r.name,e.line)}catch{const o=c("ImportError",`cannot import name '${r.name}' from '${e.mod}'`,e.line);throw o.about={name:e.mod},o.hint=()=>nu(n,r.name,null),o}ct(r.target,s,t)}return 0}case"TypeAlias":{const n=t.isClass?t.parent:t,r=e.tparams?jl(e.tparams,n,e.line):null;return ct(e.target,Nm(e.name,()=>C(e.value,Wt(new se,r||n,!1,null)),r?r.tparams:new E([])),t),0}}throw c("SyntaxError","unsupported statement",e.line)}function Or(e){return e.exc?e.exc.cls:h[e.pyType]instanceof K&&h[e.pyType].layout==="exc"?h[e.pyType]:h.Exception}function nt(e,t){return me(Or(e),t)}const Xs=e=>nt(e,h.StopIteration),cu=e=>me(e,h.NameError)?["name"]:me(e,h.AttributeError)?["name","obj"]:me(e,h.ImportError)?["name","path"]:null;function An(e,t){const n=new ue(e);return n.args=new E(t),n.cause=null,n.context=null,n.notes=null,n}function un(e){return e.exc||(e.exc=An(Or(e),e.args?e.args:e.message?[e.message]:[]),e.exc.hint=e.hint,e.exc.about=e.about),e.exc}function tr(e,t){const n=new fe(e.cls.name,"",t);return n.exc=e,n}function Da(e){if(!e.exc)return e.message;try{return ce(e.exc)}catch{return"<exception str() failed>"}}function Kt(e){if(e instanceof fe)return e;if(e instanceof Error&&!(e instanceof Yr)&&!(e instanceof Uo)){const t=typeof e.message=="string"?e.message:"";if(t.indexOf("call stack")>=0||t.indexOf("too much recursion")>=0){b.deep=!0;const n=c("RecursionError","maximum recursion depth exceeded");return n.line=b.line,n}if(e instanceof RangeError){const n=c("MemoryError","a value got too big");return n.line=b.line,n}}return null}function _u(e,t){if(!e.exc){const s=b.excStack[b.excStack.length-1];return s||c("RuntimeError","No active exception to reraise",e.line)}let n=C(e.exc,t);if(n instanceof K){if(!me(n,h.BaseException))return c("TypeError","exceptions must derive from BaseException",e.line);n=B(n,[],null)}if(!(n instanceof ue&&me(n.cls,h.BaseException)))return c("TypeError","exceptions must derive from BaseException",e.line);if(e.cause){let s=C(e.cause,t);s instanceof K&&(s=B(s,[],null)),n.cause=s}const r=b.excStack[b.excStack.length-1];return r&&r.exc!==n&&!n.context&&(n.context=un(r)),tr(n,e.line)}function du(e,t,n){if(!e.type)return!0;const r=C(e.type,n),s=r instanceof E?r.items:[r],i=Or(t);for(const o of s){if(!(o instanceof K)||!me(o,h.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",e.line);if(me(i,o))return!0}return!1}function pu(e,t,n){e.target&&ct(e.target,un(t),n),b.excStack.push(t);try{return dt(e.body,n)}finally{if(b.excStack.pop(),e.target){const r=e.target.sc===kr?b.globals:e.target.sc===os?Hs(n,e.target.up).vars:n.vars;delete r[e.target.id]}}}function Qi(e,t,n){e===h.BaseExceptionGroup&&n.every(s=>me(s.cls,h.Exception))&&(e=h.ExceptionGroup);const r=An(e,[t,n]);return r.d.message=t,r.d.exceptions=new E(n),r}function mu(e,t){if((o=>t.some(a=>me(o.cls,a)))(e))return[e,null];if(!me(e.cls,h.BaseExceptionGroup))return[null,e];const r=[],s=[];for(const o of e.d.exceptions.items){const[a,l]=mu(o,t);a&&r.push(a),l&&s.push(l)}const i=o=>{const a=Qi(e.cls,e.d.message,o);return a.cause=e.cause,a.context=e.context,a};return[r.length?s.length?i(r):e:null,s.length?r.length?i(s):e:null]}function Sd(e,t,n){const r=un(t),s=!me(r.cls,h.BaseExceptionGroup);let i=s?Qi(h.BaseExceptionGroup,"",[r]):r;const o=[];for(const a of e.handlers){if(!i)break;const l=C(a.type,n),u=l instanceof E?l.items:[l];for(const g of u){if(!(g instanceof K)||!me(g,h.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",a.line);if(me(g,h.BaseExceptionGroup))throw c("TypeError","catching ExceptionGroup with except* is not allowed. Use except instead.",a.line)}const[f,_]=mu(i,u);if(!f)continue;i=_;const d=tr(f,t.line);try{pu(a,d,n)}catch(g){const x=Kt(g);if(!x)throw g;const p=un(x);p!==f?o.push(p):i=i?Qi(r.cls,r.d?r.d.message:"",[f,...i.d.exceptions.items]):f}}if(o.length)throw tr(Qi(h.BaseExceptionGroup,"",i?[...o,i]:o),t.line);if(i)throw s&&i.d.exceptions.items.length===1&&i.d.exceptions.items[0]===r?t:tr(i,t.line);return 0}function Ad(e,t){let n=0,r=!1;try{let s=null;try{n=dt(e.body,t)}catch(i){if(s=Kt(i),!s)throw r=!0,i}if(s&&e.handlers.length&&e.handlers[0].star)n=Sd(e,s,t);else if(s){let i=null;for(const o of e.handlers)if(du(o,s,t)){i=o;break}if(!i)throw s;n=pu(i,s,t)}else n===0&&e.orelse.length&&(n=dt(e.orelse,t))}catch(s){throw Kt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=dt(e.finalbody,t);if(s!==0)return s}}return n}function eo(e,t){if(e!==null&&typeof e=="object"&&e.cls)return Re(e.cls,t)}function hu(e,t,n){if(t===e.items.length)return dt(e.body,n);const r=e.items[t],s=C(r.ctx,n),i=eo(s,"__enter__"),o=eo(s,"__exit__");if(i===void 0||o===void 0)throw c("TypeError",`'${N(s)}' object does not support the context manager protocol`,e.line);const a=U(i,s,[]);r.target&&_t(r.target,a,n);let l;try{l=hu(e,t+1,n)}catch(u){const f=Kt(u);if(!f)throw u;const _=un(f);b.excStack.push(f);let d;try{d=j(U(o,s,[_.cls,_,null]))}finally{b.excStack.pop()}if(d)return 0;throw f}return U(o,s,[null,null,null]),l}function Od(e,t){const n=C(e.subject,t);for(const r of e.cases)if(Ht(r.pattern,n,t)&&(!r.guard||j(C(r.guard,t))))return dt(r.body,t);return 0}const $d=new Set(["bool","bytearray","bytes","dict","float","frozenset","int","list","set","str","tuple"]);function vd(e){return typeof e=="string"||e instanceof v||e instanceof M?null:Array.isArray(e)?e:e instanceof E?e.items:e instanceof Oe||e instanceof ue&&e.cls.seqMatch?te(e):null}function Ht(e,t,n){switch(e.p){case"wild":return!0;case"capture":return ct(e.target,t,n),!0;case"lit":return j(Fs(t,C(e.e,n)));case"single":return t===e.v;case"value":return j(Fs(t,C(e.e,n)));case"as":return Ht(e.pat,t,n)?(ct(e.target,t,n),!0):!1;case"or":for(const r of e.alts)if(Ht(r,t,n))return!0;return!1;case"seq":{const r=vd(t);if(!r)return!1;const s=e.items.findIndex(a=>a.p==="star"),i=e.items.length;if(s<0){if(r.length!==i)return!1;for(let a=0;a<i;a++)if(!Ht(e.items[a],r[a],n))return!1;return!0}if(r.length<i-1)return!1;const o=i-s-1;for(let a=0;a<s;a++)if(!Ht(e.items[a],r[a],n))return!1;for(let a=0;a<o;a++)if(!Ht(e.items[s+1+a],r[r.length-o+a],n))return!1;return e.items[s].target&&ct(e.items[s].target,r.slice(s,r.length-o),n),!0}case"map":{if(!(t instanceof M))return!1;const r=[];for(let s=0;s<e.keys.length;s++){const i=C(e.keys[s],n);let o=ht(t,i);if(o===void 0&&t.cls)try{o=ke(t,i)}catch{o=void 0}if(o===void 0||!Ht(e.pats[s],o,n))return!1;r.push(i)}if(e.target){const s=xn(t);for(const i of r)ts(s,i);ct(e.target,s,n)}return!0}case"class":{const r=C(e.cls,n);if(!(r instanceof K))throw c("TypeError","called match pattern must be a class");if(!me(xe(t),r))return!1;if(e.args.length)if(!r.user&&$d.has(r.name)&&!F(xe(t),"__match_args__")){if(e.args.length>1)throw c("TypeError",`${r.name}() accepts 1 positional sub-pattern (${e.args.length} given)`);if(!Ht(e.args[0],t,n))return!1}else{const s=Re(r,"__match_args__"),i=s===void 0?[]:Kn(s);if(e.args.length>i.length)throw c("TypeError",`${r.name}() accepts ${i.length} positional sub-pattern${i.length===1?"":"s"} (${e.args.length} given)`);for(let o=0;o<e.args.length;o++){let a;try{a=Ye(t,i[o])}catch(l){if(l instanceof fe&&nt(l,h.AttributeError))return!1;throw l}if(!Ht(e.args[o],a,n))return!1}}for(const{name:s,pat:i}of e.kwargs){let o;try{o=Ye(t,s)}catch(a){if(a instanceof fe&&nt(a,h.AttributeError))return!1;throw a}if(!Ht(i,o,n))return!1}return!0}}return!1}function gu(e,t,n){const r=e.params,s=[];let i=null;for(const l of r.args)l.def&&s.push(C(l.def,t));for(const l of r.kwonly)l.def&&((i||(i=new se))[l.name]=C(l.def,t));const o=t.isClass?t.parent:t,a=new Ce(n,r,s,i,e.k==="Lambda"?e.lbody:e.body,o,e);return a.g=b.globals,t.isClass?(a.qualname=(t.vars.__qualname__||"")+"."+n,a.ce=t):t.f&&(a.qualname=t.f.qualname+".<locals>."+n),a.doc=e.doc===void 0?null:e.doc,r.ann&&(a.annP=r.ann,a.annEnv=t),a}const qa=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Ra(e){const t=e.map(n=>`'${n}'`);return t.length===1?t[0]:t.length===2?t.join(" and "):t.slice(0,-1).join(", ")+", and "+t[t.length-1]}function yu(e,t,n,r){const s=e.P,i=s.args,o=i.length,a=e.qualname+"()",l=Math.min(t.length,o);for(let d=0;d<l;d++)r[i[d].name]=t[d];if(t.length>o){if(s.vararg===null){const d=e.defaults.length,g=t.length,x=d?`from ${o-d} to ${o}`:String(o);throw c("TypeError",`${a} takes ${x} positional argument${o===1&&!d?"":"s"} but ${g} ${g===1?"was":"were"} given`)}r[s.vararg]=new E(t.slice(o))}else s.vararg!==null&&(r[s.vararg]=new E([]));let u=s.kwarg!==null?new M:null;if(n!==null)for(const d in n){let g=-1;for(let x=0;x<o;x++)if(i[x].name===d){g=x;break}if(g>=s.posonly){if(g<l)throw c("TypeError",`${a} got multiple values for argument '${d}'`);r[d]=n[d];continue}if(s.kwonly.some(x=>x.name===d)){r[d]=n[d];continue}if(u!==null){Ne(u,d,n[d]);continue}throw g>=0?c("TypeError",`${a} got some positional-only arguments passed as keyword arguments: '${i.slice(0,s.posonly).map(x=>x.name).filter(x=>x in n).join(", ")}'`):fn(a.slice(0,-2),d,[...i.slice(s.posonly),...s.kwonly].map(x=>x.name))}const f=o-e.defaults.length;let _=null;for(let d=l;d<o;d++){const g=i[d].name;r[g]===void 0&&(d>=f?r[g]=e.defaults[d-f]:(_||(_=[])).push(g))}if(_)throw c("TypeError",`${a} missing ${qa(_.length,"required positional argument")}: ${Ra(_)}`);for(const d of s.kwonly)if(r[d.name]===void 0){const g=e.kwdefaults!==null?e.kwdefaults[d.name]:void 0;g!==void 0?r[d.name]=g:(_||(_=[])).push(d.name)}if(_)throw c("TypeError",`${a} missing ${qa(_.length,"required keyword-only argument")}: ${Ra(_)}`);u!==null&&(r[s.kwarg]=u)}function Y(e,t){const[,n,r]=/^(.*)\((.*)\)$/.exec(e),s=r.split(", "),i=s.indexOf("*"),o=_=>_.endsWith("="),a=_=>_.replace("=",""),l=i<0?s:s.slice(0,i),u=i<0?[]:s.slice(i+1),f={qualname:n,defaults:l.filter(o).map(()=>{}),kwdefaults:Object.fromEntries(u.map(_=>[a(_),null])),P:{args:l.map(_=>({name:a(_)})),kwonly:u.map(_=>({name:a(_)})),vararg:null,kwarg:null,posonly:0}};return(_,d)=>{if(!d&&_.length===l.length&&!u.length)return t(_);const g=new se;return yu(f,_,d||null,g),t(f.P.args.map(x=>g[x.name]),g)}}function wu(e,t,n){const r=e.P,s=new se;if(r.simple&&n===null&&t.length===r.args.length){const i=r.args;for(let o=0;o<i.length;o++)s[i[o].name]=t[o]}else yu(e,t,n,s);return s}function Md(e,t,n){const r=Wt(wu(e,t,n),e.parent,!1,e),s=e.node;return s.isAsync&&s.agen===void 0&&(s.agen=!!s.isGen&&Cd(s)),new rt(e,r,s.isAsync?s.agen?"agen":"coro":"gen",()=>Ld(e,r),e.name)}function Yt(e,t,n){if(e.node.isGen||e.node.isAsync)return Md(e,t,n);const r=Wt(wu(e,t,n),e.parent,!1,e),s=e.body;if(++b.depth>=b.recLimit)throw b.depth--,c("RecursionError","maximum recursion depth exceeded");const i=b.frame,o=b.line,a=b.globals;b.frame=r,b.globals=e.g;try{for(let l=0,u;l<s.length;l++)if((u=$t(s[l],r))!==0)return u===ot?r.ret:null;return null}catch(l){throw l instanceof RangeError?Kt(l):(l instanceof fe&&!l.line&&(l.line=b.line),l)}finally{b.depth--,b.frame=i,b.line=o,b.globals=a}}function Cd(e){let t=!1;const n=r=>{if(!(t||r===null||typeof r!="object")){if(Array.isArray(r)){r.forEach(n);return}if(r.k==="Yield"||r.k==="YieldFrom"){t=!0;return}if(!Qf.has(r.k))for(const s in r)s!=="line"&&n(r[s])}};return e.body.forEach(n),t}function B(e,t,n){if(e instanceof Ce)return Yt(e,t,n);if(e instanceof Ee||e instanceof nn)return n&&Ma(e,n),qn?Ji(e.fn,t,n):e.fn(t,n);if(e instanceof it){const r=e.f,s=[e.self];for(let i=0;i<t.length;i++)s.push(t[i]);return r instanceof Ce?Yt(r,s,n):B(r,s,n)}if(e instanceof K)return e.fast===null?Gd(e,t,n):(n&&e.fast.length<2&&Ys(e.name,n),e.fast(t,n));if(e instanceof lt){const r=B(e.origin,t,n);return r instanceof ue&&r.d&&(r.d.__orig_class__=e),r}if(e!==null&&typeof e=="object"){if(e.cls){const r=F(e.cls,"__call__");if(r!==void 0)return U(r,e,t,n)}if(e instanceof Tt)return B(e.f,t,n)}throw c("TypeError",`'${N(e)}' object is not callable`)}function U(e,t,n,r){if(e instanceof Ce){const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return Yt(e,s,r||null)}if(e instanceof Ee){if(!e.meth)return e.fn(n,r||null);const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return e.fn(s,r||null)}return B(nr(e,t,xe(t)),n,r||null)}class rt{constructor(t,n,r,s,i){this.f=t,this.env=n,this.kind=r,this.start=s,this.name=i,this.it=null,this.state=0,this.ret=null,this.g=t?t.g:b.globals}typ(){return this.kind==="coro"?h.coroutine:this.kind==="agen"?h.async_generator:h.generator}}const bu=0,Fd=1,to=2,cn=3;function Xt(e,t,n){if(e.state===cn){if(t===1)throw n;return T}if(e.state===to)throw c("ValueError",`${e.kind==="coro"?"coroutine":"generator"} already executing`);if(e.it===null){if(t===0&&n!==null&&n!==void 0)throw c("TypeError","can't send non-None value to a just-started generator");if(t===1)throw e.state=cn,n;e.it=e.start()}if(++b.depth>=b.recLimit)throw b.depth--,c("RecursionError","maximum recursion depth exceeded");e.state=to;const r=b.frame,s=b.line,i=b.globals;b.frame=e.env,b.globals=e.g;let o;try{o=t===1?e.it.throw(n):e.it.next(n)}catch(a){throw e.state=cn,a instanceof fe&&Xs(a)&&!(t===1&&a===n)?c("RuntimeError",`${e.kind==="coro"?"coroutine":"generator"} raised StopIteration`):a instanceof RangeError?Kt(a):a}finally{b.depth--,b.frame=r,b.line=s,b.globals=i,e.state===to&&(e.state=Fd)}return o.done?(e.state=cn,e.ret=o.value,T):o.value}const Dd=e=>Xt(e,0,null);function ls(e){const t=c("StopIteration","");return e!=null&&(t.args=[e]),t}function qd(e,t){const n=Xt(e,0,t);if(n===T)throw ls(e.ret);return n}function Rd(e,t){const n=Xt(e,1,t);if(n===T)throw ls(e.ret);return n}function xu(e){if(e.state===bu||e.state===cn)return e.state=cn,null;const t=tr(An(h.GeneratorExit,[]),b.line);try{Xt(e,1,t)}catch(n){if(n===t||n instanceof fe&&(nt(n,h.GeneratorExit)||Xs(n)))return null;throw n}if(e.state!==cn)throw c("RuntimeError","generator ignored GeneratorExit");return null}function*Eu(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.isAsync?Ie(r,"__aiter__",[],null):null,l=i.isAsync?null:re(r);for(;;){let u;if(a!==null)try{u=yield*fs(Ie(a,"__anext__",[],null))}catch(_){if(_ instanceof fe&&nt(_,h.StopAsyncIteration))break;throw _}else if((u=l())===T)break;Se(),_t(i.target.y?yield*dn(i.target,n):i.target,u,n);let f=!0;for(const _ of i.ifs)if(!j(yield*pe(_,n))){f=!1;break}if(f)if(!o)yield*Eu(e,t+1,n,yield*pe(e.gens[t+1].iter,n),s);else if(e.kind==="list")s.push(yield*pe(e.elt,n));else if(e.kind==="set")En(s,yield*pe(e.elt,n));else{const _=yield*pe(e.elt,n);Ne(s,_,yield*pe(e.value,n))}}}function*Ld(e,t){return(yield*Nt(e.body,t))===ot?t.ret:null}function*zd(e,t,n){yield*Nu(e,0,t,n)}function*Nu(e,t,n,r){const s=e.gens[t],i=t+1===e.gens.length;e:for(let o=r();o!==T;o=r()){Se(),_t(s.target,o,n);for(const a of s.ifs)if(!j(C(a,n)))continue e;i?yield C(e.elt,n):yield*Nu(e,t+1,n,re(C(e.gens[t+1].iter,n)))}}function*Nt(e,t){for(let n=0;n<e.length;n++){const r=e[n],s=r.y?yield*Bd(r,t):$t(r,t);if(s!==0)return s}return 0}const pe=function*(e,t){return e.y?yield*Ba(e,t):C(e,t)},_n=function*(e,t){return e&&e.y?{k:"Val",v:yield*Ba(e,t)}:e};function*dn(e,t){if(!e.y)return e;const n=Object.assign({},e);if(e.items){n.items=[];for(const r of e.items)n.items.push(yield*dn(r,t))}else e.k==="Starred"?n.e=yield*dn(e.e,t):(n.obj={k:"Val",v:yield*pe(e.obj,t)},e.idx&&(n.idx=yield*_n(e.idx,t)));return n}function*ku(e,t){const n=Object.assign({},e),r=function*(s,i){const o=[];for(const a of s)o.push(a[i]?Object.assign({},a,{[i]:yield*_n(a[i],t)}):a);return o};if(e.decorators){n.decorators=[];for(const s of e.decorators)n.decorators.push(yield*_n(s,t))}return e.params&&(n.params=Object.assign({},e.params,{args:yield*r(e.params.args,"def"),kwonly:yield*r(e.params.kwonly,"def")})),e.bases&&(n.bases=yield*r(e.bases,"e"),n.keywords=yield*r(e.keywords,"e")),n}function*Bd(e,t){switch(Se(),b.line=e.line,e.k){case"Expr":return yield*Ba(e.e,t),0;case"Assign":{const n=yield*pe(e.value,t);for(const r of e.targets)_t(yield*dn(r,t),n,t);return 0}case"AnnAssign":if(e.value){const n=yield*pe(e.value,t);_t(yield*dn(e.target,t),n,t)}return 0;case"AugAssign":{const n=yield*dn(e.target,t);if(n.k==="Name"){const i=Ar(n,t);return ct(n,Sn(e.op,i,yield*pe(e.value,t)),t),0}if(n.k==="Attr"){const i=C(n.obj,t),o=Ye(i,n.name);return Js(i,n.name,Sn(e.op,o,yield*pe(e.value,t))),0}const r=C(n.obj,t),s=C(n.idx,t);return yt(r,s,Sn(e.op,ke(r,s),yield*pe(e.value,t))),0}case"Return":return t.ret=e.value?yield*pe(e.value,t):null,ot;case"If":return j(yield*pe(e.test,t))?yield*Nt(e.body,t):yield*Nt(e.orelse,t);case"While":for(;j(yield*pe(e.test,t));){const n=yield*Nt(e.body,t);if(n===Zn)return 0;if(n===ot)return ot;Se()}return yield*Nt(e.orelse,t);case"For":{const n=yield*pe(e.iter,t);if(e.isAsync){const s=Ie(n,"__aiter__",[],null);for(;;){let i;try{i=yield*fs(Ie(s,"__anext__",[],null))}catch(a){if(a instanceof fe&&nt(a,h.StopAsyncIteration))break;throw a}_t(e.target.y?yield*dn(e.target,t):e.target,i,t);const o=yield*Nt(e.body,t);if(o===Zn)return 0;if(o===ot)return ot}return yield*Nt(e.orelse,t)}const r=re(n);for(let s=r();s!==T;s=r()){_t(e.target.y?yield*dn(e.target,t):e.target,s,t);const i=yield*Nt(e.body,t);if(i===Zn)return 0;if(i===ot)return ot;Se()}return yield*Nt(e.orelse,t)}case"Try":{let n=0,r=!1;try{let s=null;try{n=yield*Nt(e.body,t)}catch(i){if(s=Kt(i),!s)throw r=!0,i}if(s){let i=null;for(const o of e.handlers)if(du(o.type&&o.type.y?{type:yield*_n(o.type,t),line:o.line}:o,s,t)){i=o;break}if(!i)throw s;i.target&&ct(i.target,un(s),t),b.excStack.push(s);try{n=yield*Nt(i.body,t)}finally{b.excStack.splice(b.excStack.lastIndexOf(s),1)}}else n===0&&e.orelse.length&&(n=yield*Nt(e.orelse,t))}catch(s){throw Kt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=yield*Nt(e.finalbody,t);if(s!==0)return s}}return n}case"With":return yield*Iu(e,0,t);case"Match":{const n=yield*pe(e.subject,t);for(const r of e.cases)if(Ht(r.pattern,n,t)&&(!r.guard||j(yield*pe(r.guard,t))))return yield*Nt(r.body,t);return 0}case"Raise":{const n=yield*_n(e.exc,t);throw _u({exc:n,cause:yield*_n(e.cause,t),line:e.line},t)}case"Assert":{const n=yield*pe(e.test,t);return j(n)?0:$t(Object.assign({},e,{test:{k:"Val",v:!1},msg:yield*_n(e.msg,t)}),t)}case"Del":for(const n of e.targets)Fa(yield*dn(n,t),t);return 0;case"Def":case"Class":return $t(yield*ku(e,t),t)}return $t(e,t)}function*Iu(e,t,n){if(t===e.items.length)return yield*Nt(e.body,n);const r=e.items[t],s=yield*pe(r.ctx,n),i=e.isAsync,o=eo(s,i?"__aenter__":"__enter__"),a=eo(s,i?"__aexit__":"__exit__");if(o===void 0||a===void 0)throw c("TypeError",`'${N(s)}' object does not support the ${i?"asynchronous ":""}context manager protocol`,e.line);let l=U(o,s,[]);i&&(l=yield*fs(l)),r.target&&_t(yield*dn(r.target,n),l,n);let u;try{u=yield*Iu(e,t+1,n)}catch(_){const d=Kt(_);if(!d)throw _;const g=un(d);let x=U(a,s,[g.cls,g,null]);if(i&&(x=yield*fs(x)),j(x))return 0;throw d}const f=U(a,s,[null,null,null]);return i&&(yield*fs(f)),u}function*no(e){if(!(e instanceof rt)){const r=re(e);for(let s=r();s!==T;s=r())yield s;return null}let t=0,n=null;for(;;){let r;try{r=Xt(e,t,n)}catch(s){throw s}if(r===T)return e.ret;try{n=yield r,t=0}catch(s){if(s instanceof fe&&nt(s,h.GeneratorExit))throw xu(e),s;t=1,n=s}}}function*fs(e){if(e instanceof rt&&e.kind==="coro")return yield*no(e);if(e!==null&&typeof e=="object"&&e.cls){const t=F(e.cls,"__await__");if(t!==void 0)return yield*no(U(t,e,[]))}if(e instanceof rt&&e.isIterCoro)return yield*no(e);throw c("TypeError",`'${N(e)}' object can't be awaited`)}class La{constructor(t){this.v=t}}function*Pd(e,t,n){for(;;){const r=Xt(e,t,n);if(r===T)throw c("StopAsyncIteration","");if(r instanceof La)return r.v;try{n=yield r,t=0}catch(s){t=1,n=s}}}const za=(e,t,n,r)=>new rt(null,e.env,"coro",()=>Pd(e,t,n),r);function*Ud(e){if(e.state===bu||e.state===cn)return e.state=cn,null;let t=1,n=tr(An(h.GeneratorExit,[]),b.line);for(;;){let r;try{r=Xt(e,t,n)}catch(s){if(s instanceof fe&&(nt(s,h.GeneratorExit)||nt(s,h.StopAsyncIteration)))return null;throw s}if(r===T)return null;if(r instanceof La)throw c("RuntimeError","async generator ignored GeneratorExit");try{n=yield r,t=0}catch(s){t=1,n=s}}}function jd(e){switch(e.k){case"BinOp":return["l","r"];case"Unary":case"Starred":return["e"];case"Attr":return["obj"];case"Index":return["obj","idx"];case"NamedExpr":return["value"]}return null}function*Ba(e,t){switch(e.k){case"Yield":{const r=e.e?yield*pe(e.e,t):null;return yield t.f!==null&&t.f.node.isAsync?new La(r):r}case"YieldFrom":{const r=yield*pe(e.e,t);if(r instanceof rt&&r.kind==="coro")throw c("TypeError","cannot 'yield from' a coroutine object in a non-coroutine generator");return yield*no((r instanceof rt,r))}case"Await":return yield*fs(yield*pe(e.e,t));case"BoolOp":{const r=yield*pe(e.l,t);return e.op==="and"?j(r)?yield*pe(e.r,t):r:j(r)?r:yield*pe(e.r,t)}case"IfExp":return j(yield*pe(e.test,t))?yield*pe(e.body,t):yield*pe(e.orelse,t);case"Compare":{let r=yield*pe(e.first,t);for(let s=0;s<e.ops.length;s++){const i=yield*pe(e.rest[s],t),o=wr(e.ops[s],r,i);if(s===e.ops.length-1||!j(o))return o;r=i}}case"List":case"Tuple":case"Set":{const r=[];for(const s of e.items)if(s.k==="Starred")for(const i of Kn(yield*pe(s.e,t)))r.push(i);else r.push(yield*pe(s,t));return e.k==="List"?r:e.k==="Tuple"?new E(r):Tf(r,!1)}case"Dict":{const r=new M;for(let s=0;s<e.keys.length;s++){if(e.keys[s]===null){Ft(r,yield*pe(e.vals[s],t));continue}const i=yield*pe(e.keys[s],t);Ne(r,i,yield*pe(e.vals[s],t))}return r}case"Call":{const r=e.fn;let s;r.k==="Attr"?s=Ye(yield*pe(r.obj,t),r.name):s=yield*pe(r,t);const i=[];for(const a of e.args){const l=yield*pe(a.e,t);if(a.star)for(const u of Wi(l))i.push(u);else i.push(l)}let o=null;for(const a of e.kwargs){const l=yield*pe(a.e,t);if(o||(o=new se),a.name!==null)o[a.name]=l;else{const u=new M;Ft(u,l);for(const[f,_]of u.m.values())o[f]=_}}return B(s,i,o)}case"Comp":{const r=yield*pe(e.gens[0].iter,t);if(e.kind==="gen")return C(Object.assign({},e,{gens:[Object.assign({},e.gens[0],{iter:{k:"Val",v:r}}),...e.gens.slice(1)]}),t);const s=Wt(new se,t.isClass?t.parent:t,!1,null),i=e.kind==="list"?[]:e.kind==="set"?new G(!1):new M;return yield*Eu(e,0,s,r,i),i}case"FStr":return yield*lu(e.parts,t);case"Lambda":return C(yield*ku(e,t),t);case"Slice":{const[r,s,i]=[yield*_n(e.lo,t),yield*_n(e.hi,t),yield*_n(e.step,t)];return C(Object.assign({},e,{lo:r,hi:s,step:i}),t)}}const n=jd(e);if(n){const r=Object.assign({},e);for(const s of n)r[s]={k:"Val",v:yield*pe(e[s],t)};return C(r,t)}throw c("SyntaxError","'yield' can't be used in this part of an expression in this game",e.line)}function Re(e,t){const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r].d[t];if(s!==void 0)return s}}function F(e,t){if(!e.user)return;const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r],i=s.d[t];if(i!==void 0){if(s.user)return i;if(i!==null&&s!==h.object)return}}}function me(e,t){if(e===t)return!0;if(t instanceof E)return t.items.some(n=>me(e,n));if(t instanceof vt)return t.args.some(n=>me(e,n===null?h.NoneType:n));if(t instanceof K&&t.subhook){const n=t.subhook(e);if(n!==void 0)return n}return e.mro.includes(t)}const Tu=(e,t)=>me(xe(e),t);function Zt(e){const t=e.bases.map(r=>r.mro.slice()).concat([e.bases.slice()]),n=[e];for(;;){const r=t.filter(i=>i.length);if(!r.length)return n;let s=null;for(const i of r){const o=i[0];if(!r.some(a=>a.indexOf(o)>0)){s=o;break}}if(!s)throw c("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${e.bases.map(i=>i.name).join(", ")}`);n.push(s);for(const i of r)i[0]===s&&i.shift()}}function Su(e){let t="object";for(const n of e)if(n.layout!=="object"){if(t!=="object"&&t!==n.layout&&!(t==="exc"&&n.layout==="exc"))throw c("TypeError","multiple bases have instance lay-out conflict");t=n.layout}return t}function Vd(e,t){const n=e.decorators.map(m=>C(m,t)),r=e.tparams?jl(e.tparams,t.isClass?t.parent:t,e.line):null,s=r||t,i=[];for(const m of e.bases)m.star?i.push(...Kn(C(m.e,s))):i.push(C(m.e,s));const o=new se;for(const m of e.keywords)if(m.name===null){const y=new M;Ft(y,C(m.e,s));for(const[I,$]of y.m.values())o[I]=$}else o[m.name]=C(m.e,s);const a=new se;a.__module__=b.globals.__name__!==void 0?b.globals.__name__:"__main__",a.__qualname__=t.isClass?t.vars.__qualname__+"."+e.name:t.f?t.f.qualname+".<locals>."+e.name:e.name,e.doc!==null&&e.doc!==void 0&&(a.__doc__=e.doc);const l=Wt(a,r||(t.isClass?t.parent:t),!0,null);l.ann=null;const u=Au(i);let f=o.metaclass;if(delete o.metaclass,f===void 0)for(const m of u)m.meta&&m.meta.user&&(f===void 0||me(m.meta,f))&&(f=m.meta);const _=b.line;let d=null;if(f instanceof K&&f.user&&Re(f,"__prepare__")!==h.type.d.__prepare__){if(d=B(Fu(f,"__prepare__"),[e.name,new E(i)],Jt(o)?o:null),!(d instanceof M))throw c("TypeError",`${f.name}.__prepare__() must return a mapping, not ${N(d)}`);for(const m in a)yt(d,m,a[m]);for(const[m,y]of d.m.values())typeof m=="string"&&a[m]===void 0&&(a[m]=y)}l.map=d;const g=b.frame,x=b.body;b.frame=l;try{dt(e.body,l)}finally{b.frame=g}b.line=_,l.map=null,l.qual=a.__qualname__;let p;if(f!==void 0&&!(f instanceof K&&!f.user)){b.body=l;try{p=B(f,[e.name,new E(i),d!==null?d:us(a)],Jt(o)?o:null)}finally{b.body=x}p instanceof K&&!l.cls&&(l.cls=p)}else p=Ou(e.name,u,a,f instanceof K&&f!==h.type?f:null,o,l);r&&p instanceof K&&(p.tparams=r.tparams,p.generic=!0);for(let m=n.length-1;m>=0;m--)p=B(n[m],[p],null);ct(e.target,p,t)}function Au(e){const t=[];for(const n of e)if(n instanceof K)t.push(n);else if(n instanceof lt&&n.origin instanceof K)t.push(n.origin);else if(n!==null&&typeof n=="object"&&n.mroEntry)t.push(n.mroEntry);else throw c("TypeError",`bases must be types, not ${N(n)}`);return t}function Ou(e,t,n,r,s,i){t.length||(t=[h.object]);for(const l of t)if(l.final)throw c("TypeError",`type '${l.name}' is not an acceptable base type`);if(!r)for(const l of t){const u=l.meta;u&&(!r||me(u,r))&&(r=u)}const o=new K(e,t,n,r&&r!==h.type?r:null);o.module=n.__module__||"__main__",o.qualname=n.__qualname__||e,delete n.__qualname__,o.user=!0;for(const l of t)l.user&&(l.subs||(l.subs=[])).push(o);if(o.mro=Zt(o),o.layout=Su(t),pr(n,"__slots__")){const l=n.__slots__,u=typeof l=="string"?[l]:te(l).map(d=>ce(d)),f=new Set(u);let _=!1;for(const d of o.mro.slice(1))if(d.user)if(d.slots)for(const g of d.slots)f.add(g);else _=!0;_||(o.slots=f)}n.__doc__!==void 0&&(o.doc=n.__doc__),o.ann=i?i.ann:null,i&&(i.cls=o),n.__new__ instanceof Ce&&(n.__new__=new Tt(n.__new__));for(const l of["__init_subclass__","__class_getitem__"])n[l]instanceof Ce&&(n[l]=new Ge(n[l]));pr(n,"__eq__")&&!pr(n,"__hash__")&&(n.__hash__=null);for(const l in n){const u=n[l];u instanceof bt&&u.name===null&&(u.name=l)}o.ga=!!F(o,"__getattribute__")||!!F(o,"__getattr__"),t.some(l=>l.seqMatch)&&(o.seqMatch=!0);for(const l of t)l.onSubclass&&l.onSubclass(o);for(const l in n){const u=n[l];if(u!==null&&typeof u=="object"&&u.cls){const f=F(u.cls,"__set_name__");f!==void 0&&U(f,u,[o,l])}}const a=$u(o,o,"__init_subclass__");if(a!==void 0&&a!==h.object.d.__init_subclass__)B(a instanceof Ge?new it(o,a.f):a,[],Jt(s)?s:null);else if(Jt(s))throw c("TypeError",`${e}.__init_subclass__() takes no keyword arguments`);return o}const Jt=e=>{for(const t in e)return!0;return!1};function us(e){const t=new M;for(const n in e)e[n]!==void 0&&Ne(t,n,e[n]);return t}function Gd(e,t,n){if(e.meta&&e.meta.user){const r=F(e.meta,"__call__");if(r!==void 0)return U(r,e,t,n)}return bc(e,t,n)}function $u(e,t,n){const r=t.mro;let s=r.indexOf(e);for(s++;s>0&&s<r.length;s++){const i=r[s].d[n];if(i!==void 0)return i}}function Wd(e){if(e.length>2)throw c("TypeError",`super() expected at most 2 arguments, got ${e.length}`);if(e.length>=1){const o=e[0],a=e.length>1?e[1]:null;if(!(o instanceof K))throw c("TypeError",`super() argument 1 must be a type, not ${N(o)}`);return new Si(o,a)}let t=b.frame;for(;t&&!t.f;)t=t.parent;const n=t?t.f.P:null,r=n===null?null:n.args.length?n.args[0].name:n.vararg;let s=r?t.vars[r]:void 0;if(s instanceof E&&!n.args.length&&(s=s.items[0]),s===void 0)throw c("RuntimeError","super(): no arguments");const i=su(t);if(i===null)throw c("RuntimeError","super(): __class__ cell not found");if(!i.cls)throw c("RuntimeError","super(): empty __class__ cell");return new Si(i.cls,s)}function Kd(e,t){const n=e.obj,r=n instanceof K&&me(n,e.start),s=r?n:xe(n),i=$u(e.start,s,t);if(i===void 0){if(t==="__class__")return h.super;throw c("AttributeError",`'super' object has no attribute '${t}'`)}return r?i instanceof Ge?new it(n,i.f):i instanceof Tt?i.f:i:nr(i,n,s)}function vu(e){return e instanceof bt?!0:e!==null&&typeof e=="object"&&e.cls&&e.cls.user?F(e.cls,"__set__")!==void 0||F(e.cls,"__delete__")!==void 0:!1}function nr(e,t,n){if(e instanceof Ce)return new it(t,e);if(e instanceof Ee)return e.meth||e.bind?new it(t,e):e;if(e instanceof bt){if(e.fget===null)throw c("AttributeError",`property '${e.name}' of '${n.name}' object has no getter`);return B(e.fget,[t],null)}if(e instanceof Tt)return e.f;if(e instanceof Ge)return new it(n,e.f);if(e!==null&&typeof e=="object"&&e.cls&&e.cls.user){const r=F(e.cls,"__get__");if(r!==void 0)return U(r,e,[t,n])}return e}function ro(e,t,n){const r=c("AttributeError",`${e} has no attribute '${n}'`),s=b.frame;return r.about={name:n,obj:t},r.hint=()=>nu(t,n,s),r}const Zs=(e,t)=>ro(`'${N(e)}' object`,e,t);function Mu(e,t){const n=e.cls;if(n.ga){const o=F(n,"__getattribute__");if(o!==void 0)try{return U(o,e,[t])}catch(a){const l=F(n,"__getattr__");if(l!==void 0&&a instanceof fe&&nt(a,h.AttributeError))return U(l,e,[t]);throw a}}const r=Re(n,t);if(r!=null&&vu(r))return nr(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return nr(r,e,n);const i=Cu(e,t);if(i!==void 0)return i;if(n.ga){const o=F(n,"__getattr__");if(o!==void 0)return U(o,e,[t])}throw Zs(e,t)}function Hd(e,t){const n=xe(e),r=Re(n,t);if(r!=null&&vu(r))return nr(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return nr(r,e,n);const i=Cu(e,t);if(i!==void 0)return i;throw Zs(e,t)}function Cu(e,t){switch(t){case"__class__":return e.cls;case"__dict__":return Pa(e);case"__doc__":return e.cls.doc;case"__module__":if(e.cls.module==="builtins")break;return e.cls.module;case"real":case"imag":case"numerator":case"denominator":if(e.cls.layout!=="object"){const n=Z(e);if(ye(n)||n instanceof z)return Lu(n,t)}}if(e.cls.layout==="exc"){switch(t){case"args":return e.args;case"__cause__":return e.cause===void 0?null:e.cause;case"__context__":return e.context===void 0?null:e.context;case"__traceback__":return null;case"__suppress_context__":return!!e.cause;case"__notes__":if(e.notes)return e.notes;break}if(t==="value"&&me(e.cls,h.StopIteration))return e.args.items.length?e.args.items[0]:null;if(t==="code"&&me(e.cls,h.SystemExit))return e.args.items.length===1?e.args.items[0]:e.args.items.length?e.args:null;const n=cu(e.cls);if(n!==null&&n.includes(t))return e.about&&e.about[t]!==void 0?e.about[t]:null;if(t==="msg"&&me(e.cls,h.ImportError))return e.args.items.length===1?e.args.items[0]:null}}function Pa(e){return(e.d===null||e.d===void 0)&&(e.d=new se),tn(e.d)}function Yd(e,t){if(!(t instanceof M))throw c("TypeError",`__dict__ must be set to a dictionary, not a '${N(t)}'`);if(!(t.m instanceof Ti)){const n=t.m;t.ns=new se,t.m=new Ti(t.ns);for(const[r,s]of n)t.m.set(r,s);t.m.hc=n.hc,t.m.plain=n.plain}e.d=t.m.ns}function Ye(e,t){if(e instanceof ue)return Mu(e,t);if(e instanceof Je){const r=e.attrs[t];if(r!==void 0)return r;if(t==="__name__")return e.name;if(t==="__dict__")return tn(e.attrs);if(t==="__doc__")return null;if(t==="__class__")return h.module;throw ro(`module '${e.name}'`,e,t)}if(e instanceof K)return Fu(e,t);if(e!==null&&typeof e=="object"&&e.cls)return Mu(e,t);const n=ho(e);if(n!==null){const r=n[t];if(r!==void 0)return new nn(e,t,r.length<3?s=>r(e,s,X):(s,i)=>r(e,s,i||X))}return e instanceof Si?Kd(e,t):Lu(e,t)}function Fu(e,t){const n=Re(e,t);if(n!==void 0){if(n instanceof Tt)return n.f;if(n instanceof Ge)return new it(e,n.f);if(n!==null&&typeof n=="object"&&n.cls&&n.cls.user){const s=F(n.cls,"__get__");if(s!==void 0)return U(s,n,[null,e])}return n}switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__module__":return e.module;case"__mro__":return new E(e.mro.slice());case"__bases__":return new E(e.bases.slice());case"__base__":return e.bases.length?e.bases[0]:null;case"__dict__":return xl(tn(e.d));case"__doc__":return e.doc;case"__class__":return xe(e);case"__annotations__":return Du(e);case"__type_params__":return e.tparams||new E([]);case"mro":return new Ee("mro",()=>e.mro.slice());case"__subclasses__":return new Ee("__subclasses__",()=>(e.subs||[]).slice());case"__members__":if(e.members)return e.members();break}const r=Re(e.meta||h.type,t);if(r!==void 0)return nr(r,e,e.meta||h.type);throw ro(`type object '${e.name}'`,e,t)}function Du(e){const t=new M;for(const n of e.mro.slice().reverse())if(!(n!==e||!n.ann))for(const r of n.ann){let s;try{s=C(r.node,Wt(n.d,null,!0,null))}catch{s=r.node.k==="Name"?r.node.id:"?"}Ne(t,r.name,s)}return t}function Js(e,t,n){if(e instanceof ue||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof K)){const r=e.cls.user?F(e.cls,"__setattr__"):void 0;if(r!==void 0){U(r,e,[t,n]);return}Ru(e,t,n);return}if(e instanceof K){const r=e.cls!==null?F(e.cls,"__setattr__"):void 0;r!==void 0?U(r,e,[t,n]):qu(e,t,n);return}if(e instanceof Ce){if(/^__(qual)?name__$/.test(t)&&typeof n!="string")throw c("TypeError",`${t} must be set to a string object`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:t==="__defaults__"?e.defaults=n===null?[]:Kn(n).slice():(e.d||(e.d=new se))[t]=n;return}if(e instanceof Je){e.attrs[t]=n;return}if(e instanceof Ee&&e.d){e.d[t]=n;return}throw cs(e,t)}const Xd=/^(range|slice|complex|re\.Pattern\.(pattern|flags|groups)|re\.Match\.(string|re|pos|endpos)|datetime\.timedelta\..*)\b/;function cs(e,t,n){const r=N(e);let s;try{s=Ye(e,t)}catch(a){if(!(a instanceof fe))throw a;return c("AttributeError",`'${r}' object has no attribute '${t}' and no __dict__ for setting new attributes`)}const i=e!==null&&typeof e=="object"&&e.cls instanceof K&&e.cls.user?Re(e.cls,t):void 0,o=i instanceof bt;return!o&&r!=="builtin_function_or_method"&&(i!==void 0||t.startsWith("__")||s instanceof nn||s instanceof Ee||s instanceof it)?c("AttributeError",`'${r}' object attribute '${t}' is read-only`):o&&e instanceof E?c("AttributeError",`can't ${n?"delete":"set"} attribute`):Xd.test(`${r}.${t}`)?c("AttributeError","readonly attribute"):c("AttributeError",`attribute '${t}' of '${r==="bool"?"int":r}' objects is not writable`)}function qu(e,t,n){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.name}'`);if(/^__(qual)?name__$/.test(t)&&typeof n!="string")throw c("TypeError",`can only assign string to ${e.name}.${t}, not '${N(n)}'`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:e.d[t]=n,(t==="__getattr__"||t==="__getattribute__")&&(e.ga=!0)}function Ru(e,t,n){if(e instanceof K){qu(e,t,n);return}const r=e.cls,s=Re(r,t);if(s instanceof bt){if(s.fset===null)throw s.fget instanceof Ee||r.tp?cs(e,t):c("AttributeError",`property '${s.name}' of '${r.name}' object has no setter`);B(s.fset,[e,n],null);return}if(s!==null&&typeof s=="object"&&s!==void 0&&s.cls&&s.cls.user){const i=F(s.cls,"__set__");if(i!==void 0){U(i,s,[e,n]);return}}if(r.layout==="exc"){if(t==="args"){e.args=new E(te(n));return}if(t==="__cause__"){e.cause=n;return}if(t==="__context__"){e.context=n;return}if(t==="__traceback__"||t==="__suppress_context__")return}if(t==="__class__"){if(!(n instanceof K))throw c("TypeError","__class__ must be set to a class");e.cls=n;return}if(t==="__dict__"&&!r.slots){Yd(e,n);return}if(r===h.object||r.slots&&!r.slots.has(t)&&!r.slots.has("__dict__"))throw cs(e,t);(e.d===null||e.d===void 0)&&(e.d=new se),e.d[t]=n}function Ua(e,t){if(e instanceof ue||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof K)){const n=e.cls.user?F(e.cls,"__delattr__"):void 0;if(n!==void 0){U(n,e,[t]);return}ja(e,t);return}if(e instanceof K){const n=e.cls!==null?F(e.cls,"__delattr__"):void 0;n!==void 0?U(n,e,[t]):ja(e,t);return}if(e instanceof Ce&&e.d&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof Ce&&t==="__doc__"){e.doc=null;return}if(e instanceof Ce&&/^__(qual)?name__$/.test(t))throw c("TypeError",`${t} must be set to a string object`);if(e instanceof Je&&e.attrs[t]!==void 0){delete e.attrs[t];return}throw e instanceof Ce||e instanceof Je?Zs(e,t):cs(e,t)}function ja(e,t){if(e instanceof K){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.tp||e.name}'`);if(/^__(name|qualname|doc)__$/.test(t))throw c("TypeError",`cannot delete '${t}' attribute of immutable type '${e.name}'`);if(e.d[t]===void 0)throw ro(`type object '${e.name}'`,e,t);delete e.d[t];return}const n=Re(e.cls,t);if(n instanceof bt){if(n.fdel===null)throw n.fget instanceof Ee||e.cls.tp?cs(e,t,!0):c("AttributeError",`property '${n.name}' of '${e.cls.name}' object has no deleter`);B(n.fdel,[e],null);return}if(!e.d||e.d[t]===void 0)throw e.cls===h.object||e.cls.slots&&!e.cls.slots.has(t)&&!e.cls.slots.has("__dict__")?cs(e,t):Zs(e,t);delete e.d[t]}function On(e,t){try{return Ye(e,t),!0}catch(n){if(n instanceof fe&&nt(n,h.AttributeError))return!1;throw n}}function Lu(e,t){if(t==="__class__")return xe(e);if(typeof e=="bigint"||typeof e=="boolean")switch(t){case"real":case"numerator":return ne(e);case"imag":return 0n;case"denominator":return 1n}else if(typeof e=="number"){if(t==="real")return e;if(t==="imag")return 0}else if(e instanceof z){if(t==="real")return e.re;if(t==="imag")return e.im}else if(e instanceof Oe||e instanceof $e){if(t==="start"||t==="stop"||t==="step")return e[t]}else if(e instanceof Ce){switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__doc__":return e.doc;case"__module__":return e.g&&e.g.__name__!==void 0?e.g.__name__:"__main__";case"__globals__":return tn(e.g||b.globals);case"__wrapped__":if(e.d&&e.d.__wrapped__!==void 0)return e.d.__wrapped__;break;case"__defaults__":return e.defaults.length?new E(e.defaults.slice()):null;case"__kwdefaults__":return e.kwdefaults?us(e.kwdefaults):null;case"__dict__":return Pa(e);case"__annotations__":if(e.d&&e.d.__annotations__!==void 0)return e.d.__annotations__;if(!e.annDict){const r=new M;if(e.annP)for(const s of e.annP)Ne(r,s.name,C(s.e,e.annEnv));e.annDict=r}return e.annDict;case"__closure__":return null;case"__type_params__":return e.tparams||new E([]);case"__code__":return new Je("code",Object.assign(new se,{co_name:e.name,co_argcount:BigInt(e.P.args.length),co_varnames:new E(Ia(e.P))}));case"__get__":return new Ee("__get__",r=>r[0]===null?e:new it(r[0],e));case"__call__":return new Ee("__call__",(r,s)=>Yt(e,r,s))}if(e.d){const r=e.d[t];if(r!==void 0)return r}}else if(e instanceof Ee){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__doc__")return null;if(t==="__module__")return"builtins";if(t==="__self__")return null;if(t==="__call__")return e;if(e.d){const r=e.d[t];if(r!==void 0)return r}}else{if(e instanceof it)return t==="__self__"?e.self:t==="__func__"?e.f:t==="__call__"?e:Ye(e.f,t);if(e instanceof nn){if(t==="__self__")return e.self;if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__module__")return null;if(t==="__call__")return e}else if(e instanceof bt){if(t==="fget"||t==="fset"||t==="fdel")return e[t];if(t==="__doc__")return e.doc;if(t==="__isabstractmethod__")return[e.fget,e.fset,e.fdel].some(r=>r!==null&&On(r,t)&&j(Ye(r,t)));if(t==="getter"||t==="setter"||t==="deleter")return new Ee(t,r=>new bt(t==="getter"?r[0]:e.fget,t==="setter"?r[0]:e.fset,t==="deleter"?r[0]:e.fdel,e.doc))}else if(e instanceof Tt||e instanceof Ge){if(t==="__func__"||t==="__wrapped__")return e.f;if(t==="__isabstractmethod__")return On(e.f,t)&&j(Ye(e.f,t))}else if(e instanceof rt){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="gi_running"||t==="cr_running")return e.state===to;if(t==="gi_frame"||t==="cr_frame")return e.state===cn?null:vs}else{if(e instanceof lt)return t==="__origin__"?e.origin:t==="__args__"?new E(e.args):Ye(e.origin,t);if(e instanceof vt&&t==="__args__")return new E(e.args)}}if(t==="__doc__")return null;const n=Va(e,t);if(n!==null)return n;throw Zs(e,t)}const zu=new Map;function Bu(e,t){if(e!==h.object&&Bu(h.object,t))return!0;for(const n of e.mro){if(n.user)continue;let r=zu.get(n.tp||n.name);if(r===void 0&&zu.set(n.tp||n.name,r=new Set((hs[n.name]!==void 0?hs[n.name]:n.iter?"iter next"+(/_iterator$/.test(n.name)?" length_hint":""):"").split(" "))),r.has(t))return!0}return!1}const Pu=Object.create(null);for(const[e,t,n]of[["abs bool bytes ceil complex dir float floor hash index int invert iter len neg next pos repr reversed sizeof str trunc",0,0],["round",0,1],["add and delattr delitem div divmod eq floordiv format ge getattribute getitem contains gt iadd iand imul instancecheck ior isub ixor le lshift lt matmul mod mul ne or radd rand rdivmod rfloordiv rlshift rmatmul rmod rmul ror rrshift rshift rsub rtruediv rxor sub subclasscheck truediv xor",1,1],["pow rpow get",1,2],["setattr setitem set",2,2]])for(const r of e.split(" "))Pu[`__${r}__`]=[t,n];function Uu(e,t){const n=Pu[e];if(n===void 0||t>=n[0]&&t<=n[1])return;const r=t<n[0]?n[0]:n[1];throw c("TypeError",`expected ${n[0]===n[1]?"":t<n[0]?"at least ":"at most "}${r} argument${r===1?"":"s"}, got ${t}`)}function Va(e,t){if(!/^__[a-z_]+__$/.test(t)||!Bu(xe(e),t.slice(2,-2)))return null;const n=/^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(t),r={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and:"&",or:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"},s=o=>new nn(e,t,a=>(Uu(t,a.length),o(a)));if(n){const o=r[n[2]],a=ge(e)?ge:ye(e)?ye:e instanceof z?u=>ye(u)||u instanceof z:null,l=typeof e=="string"||Array.isArray(e)||e instanceof E||e instanceof v;return s(u=>{if(a!==null&&!a(Z(u[0])))return H;if(l&&o==="*"&&Te(u[0])===null)throw c("TypeError",`'${N(u[0])}' object cannot be interpreted as an integer`);try{return n[1]?He(o,u[0],e):He(o,e,u[0])}catch(f){if(!l&&f instanceof fe&&f.pyType==="TypeError")return H;throw f}})}const i={__eq__:"==",__ne__:"!=",__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];if(i==="=="||i==="!=")return s(o=>{const a=Z(o[0]),l=typeof e=="boolean"?h.int:xe(e);return(typeof e=="number"?ye(a):e instanceof z?ye(a)||a instanceof z:l===h.int?ge(a):e instanceof G||e instanceof We&&e.kind!=="values"?hr(a)!==null:hs[l.name]!==void 0&&l.name!=="NoneType"?xe(a)===l:e===a)?wr(i,e,a):H});if(i)return s(o=>{try{return wr(i,e,o[0])}catch(a){if(a instanceof fe&&a.pyType==="TypeError")return H;throw a}});switch(t){case"__len__":return s(()=>It(e));case"__str__":return s(()=>ce(e));case"__repr__":return s(()=>J(e));case"__hash__":return s(()=>on(e));case"__bool__":return s(()=>j(e));case"__iter__":return s(()=>Ga(e));case"__next__":if(e instanceof Fe||e instanceof rt)return s(()=>Vu(e,void 0));break;case"__contains__":return s(o=>jn(e,o[0]));case"__getitem__":return s(o=>ke(e,o[0]));case"__setitem__":return s(o=>(yt(e,o[0],o[1]),null));case"__delitem__":return s(o=>(Qt(e,o[0]),null));case"__neg__":return s(()=>Pn("-",e));case"__pos__":return s(()=>Pn("+",e));case"__abs__":return s(()=>B(Xe.abs,[e],null));case"__int__":return s(()=>B(h.int,[e],null));case"__float__":return s(()=>B(h.float,[e],null));case"__index__":if(ge(e))return s(()=>ne(e));break;case"__format__":return s(o=>sr(e,ri(o[0])));case"__sizeof__":return s(()=>64n);case"__invert__":if(ge(e))return s(()=>Pn("~",e));break;case"__complex__":return s(()=>e);case"__get__":return s(o=>o[0]===null?e:nr(e,o[0],o.length>1?o[1]:xe(o[0])));case"__set__":if(e instanceof bt)return s(o=>{if(e.fset===null)throw c("AttributeError",`property '${e.name}' of '${N(o[0])}' object has no setter`);return B(e.fset,[o[0],o[1]],null),null});break;case"__delete__":if(e instanceof bt)return s(o=>{if(e.fdel===null)throw c("AttributeError",`property '${e.name}' of '${N(o[0])}' object has no deleter`);return B(e.fdel,[o[0]],null),null});break;case"__iadd__":case"__imul__":case"__ior__":case"__iand__":case"__isub__":case"__ixor__":return s(o=>Sn({a:"+",m:"*",o:"|",s:"-",x:"^"}[t==="__iand__"?"":t[3]]||"&",e,o[0]));case"__divmod__":case"__rdivmod__":if(ye(e))return s(o=>ye(Z(o[0]))?B(Xe.divmod,t==="__divmod__"?[e,o[0]]:[o[0],e],null):H);break;case"__round__":if(ye(e))return s(o=>B(Xe.round,[e,...o],null));break;case"__trunc__":if(ye(e))return s(()=>wo(e));break;case"__floor__":case"__ceil__":if(ye(e))return s(()=>ge(e)?ne(e):wo(t==="__floor__"?Math.floor(e):Math.ceil(e)));break;case"__init__":return s(()=>null);case"__reversed__":return s(()=>B(h.reversed,[e],null))}return null}function Ga(e){if(e instanceof Fe||e instanceof rt)return e;if(ie(e)&&F(e.cls,"__next__")!==void 0&&F(e.cls,"__iter__")!==void 0){const t=U(F(e.cls,"__iter__"),e,[]);if(t!==null&&typeof t=="object"&&t.cls)return t}return new Fe(re(e),ju(e))}function ju(e){return typeof e=="string"?"str_ascii_iterator":Array.isArray(e)?"list_iterator":e instanceof E?"tuple_iterator":e instanceof Oe?"range_iterator":e instanceof M?"dict_keyiterator":e instanceof G?"set_iterator":e instanceof v?"bytes_iterator":e instanceof We?e.kind==="items"?"dict_itemiterator":e.kind==="values"?"dict_valueiterator":"dict_keyiterator":"iterator"}function Vu(e,t){let n;if(e instanceof Fe)n=e.next();else if(e instanceof rt)n=Xt(e,0,null);else if(ie(e)){const r=F(e.cls,"__next__");if(r===void 0)throw c("TypeError",`'${N(e)}' object is not an iterator`);if(t===void 0)return U(r,e,[]);try{return U(r,e,[])}catch(s){if(s instanceof fe&&Xs(s))return t;throw s}}else throw c("TypeError",`'${N(e)}' object is not an iterator`);if(n===T){if(t!==void 0)return t;throw ls(e instanceof rt?e.ret:null)}return n}function Te(e){if(typeof e=="bigint")return e;if(typeof e=="boolean")return e?1n:0n;if(e instanceof be&&ge(e.v))return ne(e.v);if(ie(e)){const t=F(e.cls,"__index__");if(t!==void 0){const n=U(t,e,[]);if(ge(n))return ne(n)}}return null}function kt(e,t,n){const r=typeof e=="bigint"?e:Te(e);if(r===null)throw c("TypeError",n==="string"?`string indices must be integers, not '${N(e)}'`:`${n==="list assignment"?"list":n} indices must be integers or slices, not ${N(e)}`);let s=Number(r);if(s<0&&(s+=t),!(s>=0&&s<t))throw so(e,r,n);return s}const _s=e=>e>=9223372036854775808n||e<-9223372036854775808n;function so(e,t,n){return c("IndexError",_s(t)?`cannot fit '${N(e)}' into an index-sized integer`:n==="byte"?"index out of range":`${n} index out of range`)}function Dt(e){const t=c("KeyError",J(e));return t.args=[e],t}function ke(e,t){if(Array.isArray(e)&&!e.cls){if(typeof t=="bigint"){let n=Number(t);if(n<0&&(n+=e.length),n>=0&&n<e.length)return e[n];throw so(t,t,"list")}return t instanceof $e?pn(e,t.start,t.stop,t.step):e[kt(t,e.length,"list")]}if(e instanceof M&&!e.cls){const n=ht(e,t);if(n!==void 0)return n;throw Dt(t)}if(typeof e=="string"){if(t instanceof $e)return pn(e,t.start,t.stop,t.step);const n=wn(e);return n?n[kt(t,n.length,"string")]:e[kt(t,e.length,"string")]}return Zd(e,t)}function Zd(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__getitem__");if(n!==void 0)return U(n,e,[t]);if(e instanceof be&&typeof e.v=="string")return ke(e.v,t);if(e instanceof M){const r=ht(e,t);if(r!==void 0)return r;const s=F(e.cls,"__missing__");if(s!==void 0)return U(s,e,[t]);throw Dt(t)}if(Array.isArray(e))return t instanceof $e?pn(e,t.start,t.stop,t.step):e[kt(t,e.length,"list")]}if(e instanceof E)return t instanceof $e?pn(e,t.start,t.stop,t.step):e.items[kt(t,e.items.length,"tuple")];if(e instanceof Oe){if(t instanceof $e)return pn(e,t.start,t.stop,t.step);let n=Te(t);if(n===null)throw c("TypeError",`range indices must be integers or slices, not ${N(t)}`);if(n<0n&&(n+=e.length),n<0n||n>=e.length)throw c("IndexError","range object index out of range");return e.start+e.step*n}if(e instanceof v)return t instanceof $e?pn(e,t.start,t.stop,t.step):BigInt(e.a[kt(t,e.a.length,e.mut?"bytearray":"byte")]);if(e instanceof K){const n=Re(e,"__class_getitem__");if(n!==void 0)return B(n instanceof Ge?new it(e,n.f):n,[t],null);if(!e.user||e.generic)return new lt(e,t instanceof E?t.items:[t]);throw c("TypeError",`type '${e.name}' is not subscriptable`)}if(e instanceof lt)return new lt(e.origin,t instanceof E?t.items:[t]);if(e instanceof We)throw c("TypeError",`'${N(e)}' object is not subscriptable`);if(e instanceof Ee&&e.getitem)return e.getitem(t);throw c("TypeError",`'${N(e)}' object is not subscriptable`)}function yt(e,t,n){if(Array.isArray(e)&&!e.cls){if(t instanceof $e){ei(e,t.start,t.stop,t.step,n);return}e[kt(t,e.length,"list assignment")]=n;return}if(e instanceof M&&!e.cls){Ne(e,t,n);return}if(e!==null&&typeof e=="object"&&e.cls){const r=F(e.cls,"__setitem__");if(r!==void 0){U(r,e,[t,n]);return}if(e instanceof M&&e.cls!==h.mappingproxy){Ne(e,t,n);return}if(Array.isArray(e)){t instanceof $e?ei(e,t.start,t.stop,t.step,n):e[kt(t,e.length,"list assignment")]=n;return}}if(e instanceof v&&e.mut){if(t instanceof $e){ei(e,t.start,t.stop,t.step,n);return}const r=Te(t),s=Te(n);if((r===null||_s(r))&&kt(t,e.a.length,"bytearray"),s===null||s<0n||s>255n)throw c(s===null?"TypeError":"ValueError",s===null?`'${N(n)}' object cannot be interpreted as an integer`:"byte must be in range(0, 256)");e.a[kt(t,e.a.length,"bytearray")]=Number(s);return}throw Gu(e,t),c("TypeError",`'${N(e)}' object does not support item assignment`)}const Jd=/^(int|float|bool|complex|NoneType|function|method|builtin_function_or_method|type|module|mappingproxy|generator|zip|map|filter|enumerate|reversed|slice|\w+iterator|itertools\.\w+)$/;function Gu(e,t){const n=Jd.test(N(e))?null:Te(t);if(n!==null&&_s(n))throw so(t,n,"");return n}function Qt(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=F(e.cls,"__delitem__");if(n!==void 0){U(n,e,[t]);return}}if(Array.isArray(e)||e instanceof v&&e.mut){const n=Array.isArray(e)?e:e.a;if(t instanceof $e){const[r,s,i,o]=Qs(n.length,t.start,t.stop,t.step);Wa(n,r,i,o);return}n.splice(kt(t,n.length,Array.isArray(e)?"list assignment":"bytearray"),1);return}if(e instanceof M&&e.cls!==h.mappingproxy){if(!ts(e,t))throw Dt(t);return}throw c("TypeError",`'${N(e)}' object ${Gu(e,t)===null?"does not":"doesn't"} support item deletion`)}function io(e,t,n,r){const s=Te(e);if(s===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");let i=s<-9007199254740991n?-1/0:s>9007199254740991n?1/0:Number(s);return i<0?(i+=t,i<n&&(i=n)):i>r&&(i=r),i}function Qs(e,t,n,r){let s=1;if(r!=null){const l=Te(r);if(l===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");if(l===0n)throw c("ValueError","slice step cannot be zero");s=l>9007199254740991n?9007199254740991:l<-9007199254740991n?-9007199254740991:Number(l)}let i,o;s>0?(i=t==null?0:io(t,e,0,e),o=n==null?e:io(n,e,0,e)):(i=t==null?e-1:io(t,e,-1,e-1),o=n==null?-1:io(n,e,-1,e-1));const a=s>0?o>i?Math.floor((o-i-1)/s)+1:0:i>o?Math.floor((i-o-1)/-s)+1:0;return[i,o,s,a]}function pn(e,t,n,r){if(typeof e=="string"){const s=wn(e),i=s?s.length:e.length,[o,a,l,u]=Qs(i,t,n,r);if(l===1)return s?s.slice(o,a).join(""):e.slice(o,Math.max(o,a));let f="";for(let _=0,d=o;_<u;_++,d+=l)f+=s?s[d]:e[d];return f}if(e!==null&&typeof e=="object"&&e.cls){const s=F(e.cls,"__getitem__");if(s!==void 0)return U(s,e,[new $e(t,n,r)]);if(e instanceof be&&typeof e.v=="string")return pn(e.v,t,n,r)}return Ku(e,t,n,r)}function Wu(e,t,n){const r=s=>s===void 0?null:s;return new $e(r(e),r(t),r(n))}function Ku(e,t,n,r){if(typeof e=="string")return pn(e,t,n,r);let s=Array.isArray(e)?e:e instanceof E?e.items:e instanceof v?e.a:null;if(e instanceof Oe){const f=$=>{const q=Te($);if(q===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");return q},_=$=>$==null,d=_(r)?1n:f(r);if(d===0n)throw c("ValueError","slice step cannot be zero");const g=e.length,x=d<0n?-1n:0n,p=d<0n?g-1n:g,m=($,q)=>{if(_($))return q;let D=f($);return D<0n&&(D+=g),D<x?x:D>p?p:D},y=m(t,d<0n?p:x),I=m(n,d<0n?x:p);return new Oe(e.start+e.step*y,e.start+e.step*I,e.step*d)}if(!s){if(e instanceof M)return hl(e,Wu(t,n,r));throw c("TypeError",`'${N(e)}' object is not subscriptable`)}const[i,o,a,l]=Qs(s.length,t,n,r);let u;if(a===1)u=s.slice(i,Math.max(i,o));else{u=new Array(l);for(let f=0,_=i;f<l;f++,_+=a)u[f]=s[_]}return Array.isArray(e)?u:e instanceof v?new v(u,e.mut):new E(u)}function ei(e,t,n,r,s){if(e!==null&&typeof e=="object"&&e.cls){const i=F(e.cls,"__setitem__");if(i!==void 0){U(i,e,[new $e(t,n,r),s]);return}}Hu(e,t,n,r,s)}function Qd(e){if((Array.isArray(e)||e instanceof E)&&!e.cls)return te(e);let t;try{t=re(e)}catch(r){throw r instanceof fe&&Or(r)===h.TypeError?c("TypeError","must assign iterable to extended slice"):r}const n=[];for(let r=t();r!==T;r=t())Se(),n.push(r);return n}function Wa(e,t,n,r){if(n===1){r>0&&e.splice(t,r);return}const s=new Set;for(let o=0,a=t;o<r;o++,a+=n)s.add(a);let i=0;for(let o=0;o<e.length;o++)s.has(o)||(e[i++]=e[o]);e.length=i}function Hu(e,t,n,r,s){const i=Array.isArray(e)?e:e instanceof v&&e.mut?e.a:null;if(e instanceof M&&e.cls!==h.mappingproxy){Ne(e,Wu(t,n,r),s);return}if(!i)throw c("TypeError",`'${N(e)}' object does not support item assignment`);const[o,a,l,u]=Qs(i.length,t,n,r),f=Z(s),_=e instanceof v;if(_&&(typeof f=="string"||typeof f=="number"||ge(f)||f instanceof z))throw c("TypeError","can assign only bytes, buffers, or iterables of ints in range(0, 256)");const d=_?rr(s):Qd(s);if(l===1){const g=Math.max(0,a-o);if(d.length>1e5){const x=i.splice(o,g);x.length=0;const p=i.splice(o);for(const m of d)i.push(m);for(const m of p)i.push(m)}else i.splice(o,g,...d);return}if(_&&!d.length){Wa(i,o,l,u);return}if(d.length!==u)throw c("ValueError",`attempt to assign ${_?"bytes":"sequence"} of size ${d.length} to extended slice of size ${u}`);for(let g=0,x=o;g<u;g++,x+=l)i[x]=d[g]}function It(e){if(typeof e=="string")return BigInt(qe(e));if(e!==null&&typeof e=="object"){if(e.cls){const t=F(e.cls,"__len__");if(t!==void 0){const n=U(t,e,[]);if(!ge(n))throw c("TypeError",`'${N(n)}' object cannot be interpreted as an integer`);const r=ne(n);if(r<0n)throw c("ValueError","__len__() should return >= 0");return r}if(e instanceof be&&typeof e.v=="string")return BigInt(qe(e.v))}if(Array.isArray(e))return BigInt(e.length);if(e instanceof E)return BigInt(e.items.length);if(e instanceof M||e instanceof G)return BigInt(e.m.size);if(e instanceof Oe)return e.length;if(e instanceof v)return BigInt(e.a.length);if(e instanceof We)return BigInt(e.d.m.size);if(e instanceof K&&e.iterMembers)return BigInt(e.iterMembers().length)}throw c("TypeError",`object of type '${N(e)}' has no len()`)}function rr(e){if(e instanceof v)return e.a.slice();if(typeof e=="string")throw c("TypeError","can't concat str to bytes");return te(e).map(t=>{const n=Te(t);if(n===null)throw c("TypeError",`'${N(t)}' object cannot be interpreted as an integer`);if(n<0n||n>255n)throw c("ValueError","bytes must be in range(0, 256)");return Number(n)})}const Yu=/^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;function oo(e,t,n){const r=Yu.exec(e);if(!r)throw ep(e,t);const s={fill:r[1]===void 0?null:r[1],align:r[2]||null,sign:r[3]||null,z:!!r[4],alt:!!r[5],zero:!!r[6],width:r[7]?+r[7]:0,group:r[8]||null,prec:r[9]===void 0?null:r[9]===""?-1:+r[9],fgroup:r[10]||null,type:r[11]||""};if(s.prec===-1){if(!s.fgroup)throw c("ValueError","Format specifier missing precision");s.prec=null}if(s.zero&&s.fill===null&&(s.fill="0"),s.fill===null&&(s.fill=" "),s.width>4e6||s.prec!==null&&s.prec>4e6)throw c("ValueError","Too many decimal digits in format string");if(s.group&&Xu(s.group,s.type||n||"d"),s.fgroup&&s.type==="n")throw c("ValueError",`Cannot specify '${s.fgroup}' with 'n'.`);return s}const Ka=e=>e>" "&&e<="~"?e:"\\x"+e.codePointAt(0).toString(16);function Xu(e,t){if(!"defgEG%F".includes(t)&&!("boxX".includes(t)&&e==="_"))throw c("ValueError",`Cannot specify '${e}' with '${Ka(t)}'.`)}function ep(e,t){const n=Array.from(e),r=(l,u)=>l<n.length&&u.includes(n[l]);let s=r(1,"<>=^")?2:r(0,"<>=^")?1:0;for(const l of["-+ ","z","#"])r(s,l)&&s++;const i=()=>{const l=s;for(;r(s,"0123456789");)s++;return s-l},o=()=>{let l="";if(r(s,",")&&(l=n[s++]),r(s,"_")){if(l)throw c("ValueError","Cannot specify both ',' and '_'.");l=n[s++]}if(l==="_"&&r(s,","))throw c("ValueError","Cannot specify both ',' and '_'.");return l};i();const a=o();if(r(s,".")){s++;const l=i();if(!o()&&!l)return c("ValueError","Format specifier missing precision")}return n.length-s!==1?c("ValueError",`Invalid format specifier '${e}' for object of type '${t}'`):(a&&Xu(a,n[s]),c("ValueError",`Unknown format code '${Ka(n[s])}' for object of type '${t}'`))}function ao(e,t,n,r){const s=qe(e);if(s>=t)return e;const i=t-s;if(r==="<")return e+n.repeat(i);if(r==="^"){const o=i>>1;return n.repeat(o)+e+n.repeat(i-o)}return n.repeat(i)+e}function Ha(e,t,n,r){let s="",i=0,o=e.length;for(;;){if(o>0){i===n&&(s=t+s,i=0),s=e[--o]+s,i++;continue}if(s.length>=r)break;if(i===n&&(s=t+s,i=0,s.length>=r)){s="0"+s;break}s="0"+s,i++}return s}function Ya(e,t,n,r,s,i){if(i==="="){const o=t.length+n.length+r.length+qe(s);return t+n+(e.width>o?e.fill.repeat(e.width-o):"")+r+s}return ao(t+n+r+s,e.width,e.fill,i)}const ti=(e,t)=>e?"-":t.sign==="+"?"+":t.sign===" "?" ":"";function ds(e,t){const[n,r]=sa(e);let s=n,i=1n;r>0?s<<=BigInt(r):r<0&&(i<<=BigInt(-r)),t>0?s*=10n**BigInt(t):t<0&&(i*=10n**BigInt(-t));let o=s/i;const a=(s-o*i)*2n;return(a>i||a===i&&o&1n)&&(o+=1n),o}function tp(e){ft.setFloat64(0,e);const t=ft.getUint32(0),n=ft.getUint32(4),r=t>>>20&2047,s=(r||1)-1075;if(n!==0)return s+31-Math.clz32(n&-n);const i=t&1048575|(r?1048576:0);return s+63-Math.clz32(i&-i)}function Zu(e,t){let n=Math.floor(Math.log10(e));const r=10n**BigInt(t),s=r/10n;let i=ds(e,t-1-n);return i>=r?(n++,i=ds(e,t-1-n)):i<s&&(n--,i=ds(e,t-1-n),i>=r&&(n++,i=ds(e,t-1-n))),[i.toString(),n+1]}function lo(e,t,n){let r;if(e<1e21&&t<=100&&(e===0||tp(e)!==-(t+1)))r=e.toFixed(t);else{const s=ds(e,t).toString().padStart(t+1,"0");r=t>0?s.slice(0,s.length-t)+"."+s.slice(s.length-t):s}return n&&t===0?r+".":r}const Ju=e=>"e"+(e<0?"-":"+")+String(Math.abs(e)).padStart(2,"0");function Xa(e,t,n){let r,s=0;if(e===0)r="0".repeat(t+1);else{const i=Zu(e,t+1);r=i[0],s=i[1]-1}return r[0]+(t>0?"."+r.slice(1):n?".":"")+Ju(s)}function ni(e,t,n,r){t===0&&(t=1);let s="0",i=1;return e!==0&&([s,i]=Zu(e,t)),s=n?s.padEnd(t,"0"):s.replace(/0+$/,"")||"0",i<=-4||i>(r?t-1:t)?s[0]+(s.length>1?"."+s.slice(1):n?".":"")+Ju(i-1):i<=0?"0."+"0".repeat(-i)+s:i>=s.length?s+"0".repeat(i-s.length)+(n?".":r?".0":""):s.slice(0,i)+"."+s.slice(i)}function sr(e,t){if(typeof t!="string"&&(t=ri(t)),e!==null&&typeof e=="object"&&e.cls){const n=Re(e.cls,"__format__");if(n!==void 0&&!n.dflt){const r=U(n,e,[t]);if(typeof r!="string")throw c("TypeError",`__format__ must return a str, not ${N(r)}`);return r}}switch(typeof e){case"string":return t===""?e:np(e,t);case"bigint":return t===""?Zr(e):Qu(e,t,"int");case"boolean":return t===""?e?"True":"False":Qu(e?1n:0n,t,"bool");case"number":return t===""?Rn(e):ec(e,oo(t,"float"))}if(t==="")return ce(e);if(e instanceof be)return sr(e.v,t);if(e instanceof z)return sp(e,t);throw c("TypeError",`unsupported format string passed to ${N(e)}.__format__`)}function np(e,t){const n=oo(t,"str","s");if(n.type&&n.type!=="s")throw c("ValueError",`Unknown format code '${n.type}' for object of type 'str'`);if(n.sign)throw c("ValueError",`${n.sign===" "?"Space":"Sign"} not allowed in string format specifier`);if(n.alt)throw c("ValueError","Alternate form (#) not allowed in string format specifier");if(n.z)throw c("ValueError","Negative zero coercion (z) not allowed in format specifier");if(n.align==="=")throw c("ValueError","'=' alignment not allowed in string format specifier");return ao(n.prec!==null?uo(e,0,n.prec):e,n.width,n.fill,n.align||"<")}const rp={b:2,o:8,x:16,X:16,d:10,n:10,"":10};function Qu(e,t,n){const r=oo(t,n),s=r.type;if(s&&"eEfFgG%".includes(s))return ec(mt(e),r);if(s==="s")throw c("ValueError",`Unknown format code 's' for object of type '${n}'`);if(r.prec!==null)throw c("ValueError","Precision not allowed in integer format specifier");if(r.z)throw c("ValueError","Negative zero coercion (z) not allowed in integer format specifier");const i=r.align||(r.zero?"=":">");if(s==="c"){if(r.sign)throw c("ValueError","Sign not allowed with integer format specifier 'c'");if(r.alt)throw c("ValueError","Alternate form (#) not allowed with integer format specifier 'c'");if(_s(e))throw c("OverflowError","Python int too large to convert to C long");if(e<0n||e>0x10ffffn)throw c("OverflowError","%c arg not in range(0x110000)");return ao(String.fromCodePoint(Number(e)),r.width,r.fill,i==="="?">":i)}const o=rp[s],a=e<0n,l=a?-e:e;let u=o===10?Zr(l):l.toString(o);s==="X"&&(u=u.toUpperCase());const f=ti(a,r),_=r.alt&&o!==10?"0"+s:"";return r.group&&(u=Ha(u,r.group,o===10?3:4,r.fill==="0"&&i==="="?r.width-f.length-_.length:0)),Ya(r,f,_,u,"",i)}function ec(e,t){const n=t.type,r=t.prec;if(n&&"bcdoxXs".includes(n))throw c("ValueError",`Unknown format code '${n}' for object of type 'float'`);let s=e<0||Object.is(e,-0),i;const o=Math.abs(n==="%"?e*100:e);if(!Number.isFinite(o))i=Number.isNaN(e)?"nan":"inf",Number.isNaN(e)&&(s=!1),(n==="E"||n==="F"||n==="G")&&(i=i.toUpperCase()),n==="%"&&(i+="%");else switch(n){case"f":case"F":i=lo(o,r===null?6:r,t.alt);break;case"%":i=lo(o,r===null?6:r,t.alt)+"%";break;case"e":case"E":i=Xa(o,r===null?6:r,t.alt),n==="E"&&(i=i.toUpperCase());break;case"g":case"G":case"n":i=ni(o,r===null?6:r,t.alt,!1),n==="G"&&(i=i.toUpperCase());break;default:i=r===null?Rn(o):ni(o,r,t.alt,!0)}s&&t.z&&!/[1-9]/.test(i)&&(s=!1);const a=ti(s,t),l=t.align||(t.zero?"=":">"),u=/^(\d*)([\s\S]*)$/.exec(i);let f=u[1],_=u[2];return t.fgroup&&(_=_.replace(/^\.(\d+)/,(d,g)=>"."+g.replace(/(\d{3})(?=\d)/g,"$1"+t.fgroup))),t.group&&f&&(f=Ha(f,t.group,3,t.fill==="0"&&l==="="?t.width-a.length-_.length:0)),Ya(t,a,"",f,_,l)}function sp(e,t){if(t==="")return nf(e);const n=oo(t,"complex"),r=n.type;if(n.zero)throw c("ValueError","Zero padding is not allowed in complex format specifier");if(n.align==="=")throw c("ValueError","'=' alignment flag is not allowed in complex format specifier");if(r&&!"eEfFgGn".includes(r))throw c("ValueError",`Unknown format code '${r}' for object of type 'complex'`);const s=n.prec===null?6:n.prec,i=_=>{const d=Math.abs(_);return Number.isNaN(_)?"nan":d===1/0?"inf":r?r==="f"||r==="F"?lo(d,s,n.alt):r==="e"||r==="E"?Xa(d,s,n.alt):ni(d,s,n.alt,!1):n.prec!==null?ni(d,n.prec,n.alt,!1):n.alt?Yo(d).replace(/^\d+(?=e|$)/,"$&."):Yo(d)},o=i(e.re),a=i(e.im),l=!r&&e.re===0&&!Object.is(e.re,-0),u=(_,d)=>(_<0||Object.is(_,-0))&&!(n.z&&/^[0.e+]+$/.test(d));let f=l?"":ti(u(e.re,o),n)+o;return f+=(u(e.im,a)?"-":l?ti(!1,n):"+")+a+"j",!r&&!l&&(f="("+f+")"),(r==="E"||r==="F"||r==="G")&&(f=f.toUpperCase().replace("J","j")),ao(f,n.width,n.fill,n.align||">")}function Za(e,t,n){const r=t instanceof E,s=r?t.items:null,i=!r&&(t instanceof M||Array.isArray(t)||t instanceof Oe||t instanceof v||ie(t)&&F(t.cls,"__getitem__")!==void 0);let o=0,a="",l=0;const u=e.length,f=()=>{if(r){if(o>=s.length)throw c("TypeError","not enough arguments for format string");return s[o++]}if(o>0)throw c("TypeError","not enough arguments for format string");return o=1,t};for(;l<u;){const _=e.indexOf("%",l);if(_<0){a+=e.slice(l);break}if(a+=e.slice(l,_),l=_+1,l>=u)throw c("ValueError","incomplete format");if(e[l]==="%"){a+="%",l++;continue}let d,g=!1;if(e[l]==="("){if(!i)throw c("TypeError","format requires a mapping");let I=1,$=l+1;for(;$<u&&I;)e[$]==="("?I++:e[$]===")"&&I--,$++;if(I)throw c("ValueError","incomplete format key");const q=e.slice(l+1,$-1);d=ke(t,n?new v(Array.from(q,D=>D.charCodeAt(0)),!1):q),g=!0,l=$}let x="";for(;l<u&&"-+ #0".includes(e[l]);)x+=e[l++];let p=0;if(e[l]==="*"){const I=Z(f());if(!ge(I))throw c("TypeError","* wants int");if(_s(ne(I)))throw c("OverflowError","Python int too large to convert to C ssize_t");p=Number(ne(I)),p<0&&(x+="-",p=-p),l++}else{const I=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;l>I&&(p=+e.slice(I,l))}let m=null;if(e[l]===".")if(l++,e[l]==="*"){const I=Z(f());if(!ge(I))throw c("TypeError","* wants int");if(ne(I)>2147483647n||ne(I)<-2147483648n)throw c("OverflowError","Python int too large to convert to C int");m=Math.max(0,Number(ne(I))),l++}else{const I=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;m=l>I?+e.slice(I,l):0}for(;l<u&&"hlL".includes(e[l]);)l++;if(l>=u)throw c("ValueError","incomplete format");const y=e[l++];g||(d=f()),a+=ip(y,d,x,p,m,n,l-1)}if(r&&o<s.length||!r&&!i&&o===0)throw c("TypeError",`not all arguments converted during ${n?"bytes":"string"} formatting`);return a}function ip(e,t,n,r,s,i,o){const a=n.includes("-"),l=n.includes("0")&&!a,u=n.includes("+"),f=n.includes(" "),_=n.includes("#");let d,g="",x="";t instanceof be&&!"sra".includes(e)&&(t=t.v);const p=y=>{const I=r-qe(y);return I>0?a?y+" ".repeat(I):" ".repeat(I)+y:y};switch(e){case"s":case"r":case"a":case"b":{if(i&&(e==="s"||e==="b")){if(!(t instanceof v))throw c("TypeError",`%b requires a bytes-like object, or an object that implements __bytes__, not '${N(t)}'`);d=Pe(t.a)}else{if(e==="b")throw c("ValueError",`unsupported format character 'b' (0x62) at index ${o}`);d=e==="s"?ce(t):as(t)}return e==="r"&&!i&&(d=J(t)),s!==null&&(d=uo(d,0,s)),p(d)}case"c":{if(ge(t)){const y=ne(t);if(y<0n||y>(i?255n:0x10ffffn))throw c("OverflowError",`%c arg not in range(${i?256:"0x110000"})`);d=String.fromCodePoint(Number(y))}else if(typeof t=="string"&&!i&&qe(t)===1)d=t;else if(i&&t instanceof v&&t.a.length===1)d=String.fromCharCode(t.a[0]);else throw c("TypeError",i?"%c requires an integer in range(256) or a single byte":`%c requires an int or a unicode character, not ${typeof t=="string"?"a string of length "+qe(t):N(t)}`);return p(d)}case"d":case"i":case"u":case"x":case"X":case"o":{let y=null;if(ge(t))y=ne(t);else if(typeof t=="number"&&"diu".includes(e)){if(!Number.isFinite(t))throw c(Number.isNaN(t)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(t)?"NaN":"infinity"} to integer`);y=BigInt(Math.trunc(t))}else if(ie(t)&&(y=Te(t),y===null&&"diu".includes(e))){const q=F(t.cls,"__int__");q!==void 0&&(y=ne(U(q,t,[])))}if(y===null)throw c("TypeError",`%${e} format: ${"diu".includes(e)?"a real number":"an integer"} is required, not ${N(t)}`);const I=y<0n,$=I?-y:y;d=e==="x"?$.toString(16):e==="X"?$.toString(16).toUpperCase():e==="o"?$.toString(8):Zr($),s!==null&&d.length<s&&(d="0".repeat(s-d.length)+d),_&&"xXo".includes(e)&&(x="0"+e),g=I?"-":u?"+":f?" ":"";break}case"e":case"E":case"f":case"F":case"g":case"G":{let y;if(typeof t=="number")y=t;else if(ye(t))y=mt(t);else if(ie(t)&&F(t.cls,"__float__")!==void 0)y=mt(U(F(t.cls,"__float__"),t,[]));else throw c("TypeError",`must be real number, not ${N(t)}`);const I=s===null?6:s,$=Math.abs(y);Number.isFinite(y)?e==="f"||e==="F"?d=lo($,I,_):e==="e"||e==="E"?d=Xa($,I,_):d=ni($,I,_,!1):d=Number.isNaN(y)?"nan":"inf",(e==="E"||e==="F"||e==="G")&&(d=d.toUpperCase()),g=(y<0||Object.is(y,-0))&&!Number.isNaN(y)?"-":u?"+":f?" ":"";break}default:throw c("ValueError",`unsupported format character '${e}' (0x${e.codePointAt(0).toString(16)}) at index ${o}`)}const m=g.length+x.length+d.length;return r<=m?g+x+d:a?g+x+d+" ".repeat(r-m):l?g+x+"0".repeat(r-m)+d:" ".repeat(r-m)+g+x+d}const tc=/[{}]/g;function Ja(e,t,n,r,s=2,i={next:0,mode:0}){if(s<=0)throw c("ValueError","Max string recursion exceeded");const o=e.length;let a="",l=0;for(;l<o;){tc.lastIndex=l;const u=tc.exec(e);if(!u)return a+e.slice(l);const f=u[0],_=u.index+1;if(e[_]===f){a+=e.slice(l,_),l=_+1;continue}if(f==="}"||_>=o)throw c("ValueError",`Single '${f}' encountered in format string`);a+=e.slice(l,_-1);let d=_,g="",x="",p="",m=!1;for(;d<o;d++){if(g=e[d],g==="{")throw c("ValueError","unexpected '{' in field name");if(g==="[")for(;d<o&&e[d]!=="]";)d++;else if(g==="}"||g===":"||g==="!")break}if(d>=o)throw c("ValueError","expected '}' before end of string");const y=e.slice(_,d);if(g==="!"){if(++d>=o)throw c("ValueError","end of string while looking for conversion specifier");if(x=String.fromCodePoint(e.codePointAt(d)),d+=x.length,g=d<o?e[d]:":",g!=="}"&&g!==":")throw c("ValueError","expected ':' after conversion specifier")}if(g===":"){const $=++d;for(let q=1;d<o;d++)if(e[d]==="{")m=!0,q++;else if(e[d]==="}"&&--q===0)break;if(d>=o)throw c("ValueError","unmatched '{' in format spec");p=e.slice($,d)}l=d+1;let I=op(y,t,n,r,i);if(x==="r")I=J(I);else if(x==="s")I=ce(I);else if(x==="a")I=as(I);else if(x)throw c("ValueError",`Unknown conversion specifier ${Ka(x)}`);m&&(p=Ja(p,t,n,r,s-1,i)),a+=sr(I,p)}return a}function op(e,t,n,r,s){const i=e.search(/[.[]/),o=i<0?e:e.slice(0,i),a=o===""?1:/^\d+$/.test(o)?2:0;let l;if(a){if(s.mode||(s.mode=a),s.mode!==a)throw c("ValueError",a===1?"cannot switch from manual field specification to automatic field numbering":"cannot switch from automatic field numbering to manual field specification");const u=a===1?s.next++:+o;if(!Number.isSafeInteger(u))throw c("ValueError","Too many decimal digits in format string");if(r!==void 0)throw c("ValueError","Format string contains positional fields");if(u>=t.length)throw c("IndexError",`Replacement index ${u} out of range for positional args tuple`);l=t[u]}else if(r!==void 0)l=ke(r,o);else if(l=n?n[o]:void 0,l===void 0)throw Dt(o);for(let u=i<0?"":e.slice(i);u;){const f=u[0]==="."?/^\.([^.[]*)/.exec(u):u[0]==="["?/^\[([^\]]*)\]/.exec(u):null;if(!f)throw c("ValueError",u[0]==="["?"Missing ']' in format string":"Only '.' or '[' may follow ']' in format field specifier");if(!f[1])throw c("ValueError","Empty attribute in format string");l=u[0]==="."?Ye(l,f[1]):ke(l,/^\d+$/.test(f[1])?BigInt(f[1]):f[1]),u=u.slice(f[0].length)}return l}function k(e,t,n,r,s){const i=t.length;if(i>=n&&i<=r)return;if(n===r&&r<2&&!h[e]&&!s)throw c("TypeError",`${e}() takes ${n?"exactly one argument":"no arguments"} (${i} given)`);const o=i<n?n:r;throw c("TypeError",`${e.slice(e.lastIndexOf(".")+1)} expected ${n===r?"":i<n?"at least ":"at most "}${o} argument${o>1?"s":""}, got ${i}`)}function fo(e,t,n,r){if(t.length>r)throw c("TypeError",`${e}() takes at most ${r} arguments (${t.length} given)`);if(t.length!==n)throw c("TypeError",`${e}() takes exactly ${n} positional argument${n>1?"s":""} (${t.length} given)`)}function ae(e,t,n,r,s,i=0,o=r.length){const a=t.length+(n===X?0:Object.keys(n).length);if(a>r.length)throw c("TypeError",`${e}() takes at most ${r.length} ${t.length?"":"keyword "}argument${r.length===1?"":"s"} (${a} given)`);if(t.length>o)throw c("TypeError",`${e}() takes ${(s||0)<o?"at most":"exactly"} ${o} positional argument${o===1?"":"s"} (${t.length} given)`);if(t.length<i)throw c("TypeError",`${e}() takes ${i<r.length?"at least":"exactly"} ${i} positional argument${i===1?"":"s"} (${t.length} given)`);const l=t.slice();let u=null;if(l.length=r.length,n!==X)for(const f in n){const _=r.indexOf(f);if(_<i){u=f;continue}if(l[_]!==void 0)throw c("TypeError",`argument for ${e}() given by name ('${f}') and position (${_+1})`);l[_]=n[f]}for(let f=0;f<(s||0);f++)if(l[f]===void 0)throw c("TypeError",`${e}() missing required argument '${r[f]}' (pos ${f+1})`);if(u!==null)throw fn(e,u,r.slice(i));return l}const $n=e=>e===null?"None":N(e),Me=(e,t)=>{if(typeof e!="string")throw c("TypeError",`${t}${t?" ":""}must be str, not ${/\(\) argument/.test(t)?$n(e):N(e)}`);return e},ri=e=>Me(lr(e),"__format__() argument");function he(e){if(typeof e=="bigint")return e>9007199254740991n?9007199254740991:e<-9007199254740991n?-9007199254740991:Number(e);const t=Te(e);if(t===null)throw c("TypeError",`'${N(e)}' object cannot be interpreted as an integer`);return he(t)}const Gm=he;function vn(e,t="cannot fit 'int' into an index-sized integer"){const n=Te(e);if(n!==null&&(n>9223372036854775807n||n<-9223372036854775808n))throw c("OverflowError",t);return he(e)}function uo(e,t,n){const r=wn(e);return r?r.slice(t,Math.max(t,n)).join(""):e.slice(t,Math.max(t,n))}const Qa=(e,t)=>{const n=wn(e);return n?n.slice(0,t).join("").length:t},nc=(e,t)=>wn(e)?Array.from(e.slice(0,t)).length:t;function ps(e,t,n,r="None or "){const s=a=>{if(typeof a!="bigint"&&Te(a)===null)throw c("TypeError",`slice indices must be integers or ${r}have an __index__ method`);return he(a)};let i=t.length>n&&(t[n]!==null||!r)?s(t[n]):0,o=t.length>n+1&&(t[n+1]!==null||!r)?s(t[n+1]):e;return o>e?o=e:o<0&&(o+=e,o<0&&(o=0)),i<0&&(i+=e,i<0&&(i=0)),[i,o]}function ir(e,t,n,r){k(n,t,1,3);const s=t[0];if(typeof s!="string")throw c("TypeError",`${n}() argument 1 must be str, not ${$n(s)}`);const i=qe(e),[o,a]=ps(i,t,1);if(o>i||a-o<qe(s))return-1;const l=Qa(e,o),u=Qa(e,a),f=r?e.lastIndexOf(s,u-s.length):e.indexOf(s,l);return f<0||f<l||f+s.length>u?-1:nc(e,f)}function rc(e,t){k("count",t,1,3);const n=t[0];if(typeof n!="string")throw c("TypeError",`count() argument 1 must be str, not ${$n(n)}`);const r=qe(e),[s,i]=ps(r,t,1);if(s>r||i-s<qe(n))return 0n;if(n==="")return BigInt(i-s+1);const o=s===0&&i===r?e:uo(e,s,i);let a=0,l=0;for(;(l=o.indexOf(n,l))>=0;)a++,l+=n.length;return BigInt(a)}function sc(e,t,n,r){k(n,t,1,3);const s=qe(e),[i,o]=ps(s,t,1),a=t[0]instanceof E?t[0].items.map(Z):[t[0]];for(const l of a){if(typeof l!="string")throw c("TypeError",`${n} first arg must be str or a tuple of str, not ${N(l)}`);if(i>s||o-i<qe(l))continue;const u=i===0&&o===s?e:uo(e,i,o);if(r?u.endsWith(l):u.startsWith(l))return!0}return!1}const or="\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",ap=new RegExp(`[${or}]+`),ar=new RegExp(`^[${or}]+|[${or}]+$`,"g"),co=new RegExp(`[${or}]`),lp=new RegExp(`^[${or}]+$`);function fp(e,t,n){if(t<0){const o=e.replace(ar,"");return o===""?[]:o.split(ap)}const r=[],s=e.length;if(!n){let o=0;for(;;){for(;o<s&&co.test(e[o]);)o++;if(o>=s)break;if(r.length===t){r.push(e.slice(o).replace(ar,""));break}let a=o;for(;a<s&&!co.test(e[a]);)a++;r.push(e.slice(o,a)),o=a}return r}let i=s;for(;;){for(;i>0&&co.test(e[i-1]);)i--;if(i<=0)break;if(r.length===t){r.push(e.slice(0,i).replace(ar,""));break}let o=i;for(;o>0&&!co.test(e[o-1]);)o--;r.push(e.slice(o,i)),i=o}return r.reverse()}function ic(e,t,n,r){const[s,i]=ae(r?"rsplit":"split",t,n,["sep","maxsplit"]),o=i===void 0?-1:vn(i,"Python int too large to convert to C ssize_t");if(s==null)return fp(e,o,r);if(typeof s!="string")throw c("TypeError",`must be str or None, not ${N(s)}`);if(s==="")throw c("ValueError","empty separator");if(o<0)return e.split(s);const a=[];if(!r){let u=0;for(;a.length<o;){const f=e.indexOf(s,u);if(f<0)break;a.push(e.slice(u,f)),u=f+s.length}return a.push(e.slice(u)),a}let l=e.length;for(;a.length<o&&l-s.length>=0;){const u=e.lastIndexOf(s,l-s.length);if(u<0)break;a.push(e.slice(u+s.length,l)),l=u}return a.push(e.slice(0,l)),a.reverse()}function el(e,t,n,r,s){if(t==null)return n&&r?e.replace(ar,""):n?e.replace(new RegExp(`^[${or}]+`),""):e.replace(new RegExp(`[${or}]+$`),"");if(typeof t!="string")throw c("TypeError",`${s} arg must be None or str`);const i=new Set(Array.from(t)),o=Array.from(e);let a=0,l=o.length;if(n)for(;a<l&&i.has(o[a]);)a++;if(r)for(;l>a&&i.has(o[l-1]);)l--;return a===0&&l===o.length?e:o.slice(a,l).join("")}function up(e,t){const n=[],r=e.length;let s=0,i=0;for(;s<r;){const o=e.charCodeAt(s);let a=0;o===13?a=e.charCodeAt(s+1)===10?2:1:(o===10||o===11||o===12||o===28||o===29||o===30||o===133||o===8232||o===8233)&&(a=1),a?(n.push(e.slice(i,t?s+a:s)),s+=a,i=s):s++}return i<r&&n.push(e.slice(i)),n}function cp(e,t,n,r){if(r===0)return e;if(t===""){const o=Array.from(e);return r<0||r>o.length?n+o.join(n)+(o.length?n:""):n+o.slice(0,r).join(n)+o.slice(r).join("")}if(r<0)return e.split(t).join(n);let s="",i=0;for(;r-- >0;){const o=e.indexOf(t,i);if(o<0)break;s+=e.slice(i,o)+n,i=o+t.length}return s+e.slice(i)}function _p(e){const t=he(e);if(t>2147483647||t<-2147483648)throw c("OverflowError","Python int too large to convert to C int");return t}function tl(e){if(typeof e!="string")throw c("TypeError",`The fill character must be a unicode character, not ${N(e)}`);if(qe(e)!==1)throw c("TypeError","The fill character must be exactly one character long");return e}function dp(e,t){let n="",r=0;for(const s of e)if(s==="	"){if(t>0){const i=t-r%t;n+=" ".repeat(i),r+=i}}else n+=s,r=s===`
`||s==="\r"?0:r+1;return n}const pp=/[\p{Lowercase}\p{Uppercase}\p{Lt}]/u,nl=/[\p{Uppercase}\p{Lt}]/u,rl=/\p{Lowercase}/u,mp={ǆ:"ǅ",Ǆ:"ǅ",ǉ:"ǈ",Ǉ:"ǈ",ǌ:"ǋ",Ǌ:"ǋ",ǳ:"ǲ",Ǳ:"ǲ",ß:"Ss",ﬀ:"Ff",ﬁ:"Fi",ﬂ:"Fl",ﬃ:"Ffi",ﬄ:"Ffl",ﬅ:"St",ﬆ:"St"},oc=e=>mp[e]||e.toUpperCase();function hp(e){if(/^[\x00-\x7f]*$/.test(e))return e.toLowerCase().replace(/(^|[^a-z])([a-z])/g,(r,s,i)=>s+i.toUpperCase());let t="",n=!1;for(const r of e){const s=pp.test(r);t+=n?r.toLowerCase():oc(r),n=s}return t}function gp(e){let t=!1,n=!1;for(const r of e)if(nl.test(r)){if(t)return!1;t=n=!0}else if(rl.test(r)){if(!t)return!1;t=n=!0}else t=!1;return n}const yp=/^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u,wp=/^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u,bp=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;function _o(e,t,n){t!==void 0&&Me(t,"encode() argument 'encoding'"),n!==void 0&&Me(n,"encode() argument 'errors'");const r=(t===void 0?"utf-8":t).toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"){const l=[];for(const u of e){let f=u.codePointAt(0);if(f>=55296&&f<=57343){if(s)throw c("UnicodeEncodeError",`'utf-8' codec can't encode character '\\u${f.toString(16)}': surrogates not allowed`);if(n==="ignore")continue;f=63}f<128?l.push(f):f<2048?l.push(192|f>>6,128|f&63):f<65536?l.push(224|f>>12,128|f>>6&63,128|f&63):l.push(240|f>>18,128|f>>12&63,128|f>>6&63,128|f&63)}return l}const i=r==="ascii"||r==="usascii"?128:r==="latin1"||r==="iso88591"||r==="l1"?256:0;if(!i)throw c("LookupError",`unknown encoding: ${t}`);const o=[];let a=0;for(const l of e){const u=l.codePointAt(0);if(u<i)o.push(u);else{if(s)throw c("UnicodeEncodeError",`'${i===128?"ascii":"latin-1"}' codec can't encode character ${at(l).replace(/^'|'$/g,"'")} in position ${a}: ordinal not in range(${i})`);n==="replace"?o.push(63):n!=="ignore"&&o.push(...Array.from(`\\x${u.toString(16)}`,f=>f.charCodeAt(0)))}a++}return o}function si(e,t,n){t!==void 0&&Me(t,"decode() argument 'encoding'"),n!==void 0&&Me(n,"decode() argument 'errors'");const r=(t===void 0?"utf-8":t).toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"||r==="utf8sig"){let i="",o=r==="utf8sig"&&e[0]===239&&e[1]===187&&e[2]===191?3:0;for(;o<e.length;){const a=e[o];let l=-1,u=0;if(a<128?(l=a,u=1):a>=194&&a<224&&(e[o+1]&192)===128?(l=(a&31)<<6|e[o+1]&63,u=2):a>=224&&a<240&&(e[o+1]&192)===128&&(e[o+2]&192)===128?(l=(a&15)<<12|(e[o+1]&63)<<6|e[o+2]&63,u=3,(l<2048||l>=55296&&l<=57343)&&(l=-1)):a>=240&&a<245&&(e[o+1]&192)===128&&(e[o+2]&192)===128&&(e[o+3]&192)===128&&(l=(a&7)<<18|(e[o+1]&63)<<12|(e[o+2]&63)<<6|e[o+3]&63,u=4,(l<65536||l>1114111)&&(l=-1)),l<0){if(s)throw c("UnicodeDecodeError",`'utf-8' codec can't decode byte 0x${a.toString(16).padStart(2,"0")} in position ${o}: invalid start byte`);n==="replace"&&(i+="�"),o++;continue}i+=String.fromCodePoint(l),o+=u}return i}if(r==="ascii"||r==="usascii"){let i="";for(let o=0;o<e.length;o++)if(e[o]<128)i+=String.fromCharCode(e[o]);else{if(s)throw c("UnicodeDecodeError",`'ascii' codec can't decode byte 0x${e[o].toString(16)} in position ${o}: ordinal not in range(128)`);n==="replace"&&(i+="�")}return i}if(r==="latin1"||r==="iso88591"||r==="l1")return Pe(e);throw c("LookupError",`unknown encoding: ${t}`)}function ac(e){const t=new M;if(e.length===1){if(!(e[0]instanceof M))throw c("TypeError","if you give only one argument to maketrans it must be a dict");for(const[s,i]of e[0].m.values()){const o=Z(s);if(typeof o=="string"){if(qe(o)!==1)throw c("ValueError","string keys in translatetable must be of length 1");Ne(t,BigInt(o.codePointAt(0)),i)}else if(ge(o))Ne(t,ne(o),i);else throw c("TypeError","keys in translate table must be strings or integers")}return t}k("maketrans",e,1,3);const n=Array.from(Me(e[0],"maketrans() argument 1")),r=Array.from(Me(e[1],"maketrans() argument 2"));if(n.length!==r.length)throw c("ValueError","the first two maketrans arguments must have equal length");for(let s=0;s<n.length;s++)Ne(t,BigInt(n[s].codePointAt(0)),BigInt(r[s].codePointAt(0)));if(e.length>2)for(const s of Me(e[2],"maketrans() argument 3"))Ne(t,BigInt(s.codePointAt(0)),null);return t}function xp(e,t){let n="";for(const r of e){let s;try{s=Z(ke(t,BigInt(r.codePointAt(0))))}catch(i){if(i instanceof fe&&nt(i,h.LookupError)){n+=r;continue}throw i}if(s!==null)if(typeof s=="string")n+=s;else if(ge(s))n+=String.fromCodePoint(Number(ne(s)));else throw c("TypeError","character mapping must return integer, None or str")}return n}const ii={split:(e,t,n)=>ic(e,t,n,!1),rsplit:(e,t,n)=>ic(e,t,n,!0),splitlines:(e,t,n)=>{const[r]=ae("splitlines",t,n,["keepends"]);return up(e,r!==void 0&&j(r))},strip:(e,t)=>(k("strip",t,0,1),el(e,t[0],!0,!0,"strip")),lstrip:(e,t)=>(k("lstrip",t,0,1),el(e,t[0],!0,!1,"lstrip")),rstrip:(e,t)=>(k("rstrip",t,0,1),el(e,t[0],!1,!0,"rstrip")),lower:(e,t)=>(k("str.lower",t,0,0),e.toLowerCase()),upper:(e,t)=>(k("str.upper",t,0,0),e.toUpperCase()),casefold:(e,t)=>(k("str.casefold",t,0,0),/^[\x00-\x7f]*$/.test(e)?e.toLowerCase():e.toUpperCase().toLowerCase()),title:(e,t)=>(k("str.title",t,0,0),hp(e)),capitalize:(e,t)=>{if(k("str.capitalize",t,0,0),!e)return e;const n=String.fromCodePoint(e.codePointAt(0));return oc(n)+e.slice(n.length).toLowerCase()},swapcase:(e,t)=>{k("str.swapcase",t,0,0);let n="";for(const r of e)n+=nl.test(r)?r.toLowerCase():rl.test(r)?r.toUpperCase():r;return n},isdigit:e=>e!==""&&yp.test(e),isnumeric:e=>e!==""&&wp.test(e),isdecimal:e=>/^\p{Nd}+$/u.test(e),isalpha:e=>/^\p{L}+$/u.test(e),isalnum:e=>/^[\p{L}\p{N}]+$/u.test(e),isascii:e=>/^[\x00-\x7f]*$/.test(e),isspace:e=>lp.test(e),isupper:e=>/\p{Uppercase}/u.test(e)&&!/[\p{Lowercase}\p{Lt}]/u.test(e),islower:e=>rl.test(e)&&!nl.test(e),istitle:e=>gp(e),isidentifier:e=>bp.test(e),isprintable:e=>!/[\p{C}\p{Z}]/u.test(e.replace(/ /g,"")),startswith:(e,t)=>sc(e,t,"startswith",!1),endswith:(e,t)=>sc(e,t,"endswith",!0),removeprefix:(e,t)=>{k("str.removeprefix",t,1,1);const n=Me(t[0],"removeprefix() argument");return n&&e.startsWith(n)?e.slice(n.length):e},removesuffix:(e,t)=>{k("str.removesuffix",t,1,1);const n=Me(t[0],"removesuffix() argument");return n&&e.endsWith(n)?e.slice(0,e.length-n.length):e},replace:(e,t,n)=>{const[r,s,i]=ae("replace",t,n,["old","new","count"],2,2);if(typeof r!="string")throw c("TypeError",`replace() argument 1 must be str, not ${$n(r)}`);if(typeof s!="string")throw c("TypeError",`replace() argument 2 must be str, not ${$n(s)}`);return cp(e,r,s,i===void 0?-1:he(i))},find:(e,t)=>BigInt(ir(e,t,"find",!1)),rfind:(e,t)=>BigInt(ir(e,t,"rfind",!0)),index:(e,t)=>{const n=ir(e,t,"index",!1);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},rindex:(e,t)=>{const n=ir(e,t,"rindex",!0);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},count:(e,t)=>rc(e,t),join:(e,t)=>{k("str.join",t,1,1);let n;try{n=Wi(t[0])}catch(r){throw r instanceof fe&&r.message===`'${N(t[0])}' object is not iterable`?c("TypeError","can only join an iterable"):r}qn&&(n=n.map(Z));for(let r=0;r<n.length;r++)if(typeof n[r]!="string")throw c("TypeError",`sequence item ${r}: expected str instance, ${N(n[r])} found`);return n.join(e)},partition:(e,t)=>{k("str.partition",t,1,1);const n=Me(t[0],"");if(!n)throw c("ValueError","empty separator");const r=e.indexOf(n);return new E(r<0?[e,"",""]:[e.slice(0,r),n,e.slice(r+n.length)])},rpartition:(e,t)=>{k("str.rpartition",t,1,1);const n=Me(t[0],"");if(!n)throw c("ValueError","empty separator");const r=e.lastIndexOf(n);return new E(r<0?["","",e]:[e.slice(0,r),n,e.slice(r+n.length)])},zfill:(e,t)=>{k("str.zfill",t,1,1);const n=vn(t[0],"Python int too large to convert to C ssize_t"),r=qe(e);if(r>=n)return e;const s=e[0]==="+"||e[0]==="-"?e[0]:"";return s+"0".repeat(n-r)+e.slice(s.length)},rjust:(e,t)=>{k("rjust",t,1,2);const n=vn(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?tl(t[1]):" ",s=qe(e);return s>=n?e:r.repeat(n-s)+e},ljust:(e,t)=>{k("ljust",t,1,2);const n=vn(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?tl(t[1]):" ",s=qe(e);return s>=n?e:e+r.repeat(n-s)},center:(e,t)=>{k("center",t,1,2);const n=vn(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?tl(t[1]):" ",s=qe(e);if(s>=n)return e;const i=n-s,o=(i>>1)+(i&n&1);return r.repeat(o)+e+r.repeat(i-o)},expandtabs:(e,t,n)=>{const[r]=ae("expandtabs",t,n,["tabsize"]);return dp(e,r===void 0?8:_p(r))},encode:(e,t,n)=>{const[r,s]=ae("encode",t,n,["encoding","errors"]);return new v(_o(e,r,s),!1)},format:(e,t,n)=>Ja(e,t,n),format_map:(e,t)=>(k("str.format_map",t,1,1),Ja(e,[],null,t[0])),translate:(e,t)=>(k("str.translate",t,1,1),xp(e,t[0])),maketrans:(e,t)=>ac(t)};function qt(e,t){return e===t||tt(e,t)}function sl(e,t,n){k("index",t,1,3);const[r,s]=ps(e.length,t,1,"");for(let i=r;i<s&&i<e.length;i++)if(qt(e[i],t[0]))return rn(i-r),BigInt(i);throw rn(Math.max(0,Math.min(s,e.length)-r)),c("ValueError",`${n}.index(x): x not in ${n}`)}function il(e,t){let n=0;rn(e.length);for(let r=0;r<e.length;r++)qt(e[r],t)&&n++;return BigInt(n)}function po(e,t,n){const r=e.slice();e.length=0;try{const s=t!=null,i=s?r.map(u=>B(t,[u],null)):r;n&&(i.reverse(),s&&r.reverse());let o=null;const a=i.length;if(a>1){let u=typeof i[0];for(let _=1;_<a&&u!=="mixed";_++){const d=typeof i[_];d!==u&&(u=(d==="bigint"||d==="number")&&(u==="bigint"||u==="number")?"num":"mixed")}const f=u==="bigint"||u==="number"||u==="num"||u==="string";s?(o=Array.from(i,(_,d)=>d),o.sort(f?(_,d)=>i[_]<i[d]?-1:0:(_,d)=>gr("<",i[_],i[d])?-1:0)):i.sort(f?(_,d)=>_<d?-1:0:(_,d)=>gr("<",_,d)?-1:0)}if(e.length)throw c("ValueError","list modified during sort");const l=o?o.map(u=>r[u]):s?r:i;n&&l.reverse();for(let u=0;u<l.length;u++)e.push(l[u])}catch(s){if(!e.length)for(const i of r)e.push(i);throw s}}function lc(e,t,n){const r=t.length+Object.keys(n||{}).length;if(e==="sort"&&r>2)throw c("TypeError",`sort() takes at most 2 ${t.length?"":"keyword "}arguments (${r} given)`);if(t.length)throw c("TypeError",`${e}() takes no positional arguments`);let s=null,i=!1;for(const o in n)if(o==="key")s=n.key;else if(o==="reverse")i=j(n.reverse);else throw fn(e,o,["key","reverse"]);return[s,i]}const fc={append:(e,t)=>(t.length!==1&&k("list.append",t,1,1),e.push(t[0]),null),extend:(e,t)=>{k("list.extend",t,1,1);const n=Kn(t[0]);for(let r=0,s=n.length;r<s;r++)e.push(n[r]);return null},insert:(e,t)=>{k("insert",t,2,2);let n=he(t[0]);return n<0?(n+=e.length,n<0&&(n=0)):n>e.length&&(n=e.length),e.splice(n,0,t[1]),null},pop:(e,t)=>{if(k("pop",t,0,1),!e.length&&!t.length)throw c("IndexError","pop from empty list");if(!t.length)return e.pop();let n=vn(t[0],"Python int too large to convert to C ssize_t");if(!e.length)throw c("IndexError","pop from empty list");if(n<0&&(n+=e.length),n<0||n>=e.length)throw c("IndexError","pop index out of range");return n===e.length-1?e.pop():e.splice(n,1)[0]},remove:(e,t)=>{k("list.remove",t,1,1);for(let n=0;n<e.length;n++)if(qt(e[n],t[0]))return rn(n),e.splice(n,1),null;throw rn(e.length),c("ValueError","list.remove(x): x not in list")},index:(e,t)=>sl(e,t,"list"),count:(e,t)=>(k("list.count",t,1,1),il(e,t[0])),sort:(e,t,n)=>{const[r,s]=lc("sort",t,n);return po(e,r,s),null},reverse:(e,t)=>(k("list.reverse",t,0,0),e.reverse(),null),clear:(e,t)=>(k("list.clear",t,0,0),e.length=0,null),copy:(e,t)=>(k("list.copy",t,0,0),e.slice())},uc={index:(e,t)=>sl(e.items,t,"tuple"),count:(e,t)=>(k("tuple.count",t,1,1),il(e.items,t[0]))};function $r(e,t,n,r){if(k(r,t,0,1),t.length){const s=t[0];if(s instanceof M||ie(s)&&On(s,"keys"))Ft(e,s);else{const i=re(s);let o=0;for(let a=i();a!==T;a=i(),o++){let l;try{l=Ca(a,2)}catch(u){if(!(u instanceof fe&&u.pyType==="TypeError"))throw u;const f=c("TypeError","object is not iterable");throw un(f).notes=[`Cannot convert dictionary update sequence element #${o} to a sequence`],f}if(l.length!==2)throw c("ValueError",`dictionary update sequence element #${o} has length ${l.length}; 2 is required`);Ne(e,l[0],l[1])}}}for(const s in n)Ne(e,s,n[s])}const ol={get:(e,t)=>{k("get",t,1,2);const n=ht(e,t[0]);return n!==void 0?n:t.length>1?t[1]:null},keys:(e,t)=>(k("dict.keys",t,0,0),new We(e,"keys")),values:(e,t)=>(k("dict.values",t,0,0),new We(e,"values")),items:(e,t)=>(k("dict.items",t,0,0),new We(e,"items")),pop:(e,t)=>{k("pop",t,1,2);const n=ht(e,t[0]);if(n===void 0){if(t.length>1)return t[1];throw Dt(t[0])}return ts(e,t[0]),n},popitem:(e,t)=>{if(k("dict.popitem",t,0,0),!e.m.size)throw Dt("popitem(): dictionary is empty");let n;for(const i of e.m.keys())n=i;const r=e.m.get(n),s=new E([r[0],r[1]]);return e.m.delete(n),s},setdefault:(e,t)=>{k("setdefault",t,1,2);const n=ht(e,t[0]);if(n!==void 0)return n;const r=t.length>1?t[1]:null;return Ne(e,t[0],r),r},update:(e,t,n)=>($r(e,t,n,"update"),null),clear:(e,t)=>(k("dict.clear",t,0,0),Ri(e.m),null),copy:(e,t)=>(k("dict.copy",t,0,0),xn(e)),fromkeys:(e,t)=>cc(xe(e),t),__reversed__:e=>{const t=[...e.m.values()].map(r=>r[0]).reverse();let n=0;return new Fe(()=>n<t.length?t[n++]:T,"dict_reversekeyiterator")}};function cc(e,t){k("fromkeys",t,1,2);const n=t.length>1?t[1]:null,r=e===h.dict?new M:B(e,[],null),s=re(t[0]);for(let i=s();i!==T;i=s())r instanceof M&&!r.cls?Ne(r,i,n):yt(r,i,n);return r}const _c={isdisjoint:(e,t)=>{k("dict_keys.isdisjoint",t,1,1);const n=re(t[0]);for(let r=n();r!==T;r=n())if(jn(e,r))return!1;return!0}},Ep=e=>e instanceof G?e:br(e,!1),oi={add:(e,t)=>(k("set.add",t,1,1),En(e,t[0]),null),remove:(e,t)=>{if(k("set.remove",t,1,1),!Nf(e,t[0]))throw Dt(t[0]);return null},discard:(e,t)=>(k("set.discard",t,1,1),Nf(e,t[0]),null),pop:(e,t)=>(k("set.pop",t,0,0),F_(e)),clear:(e,t)=>(k("set.clear",t,0,0),Ps(e),null),copy:e=>Lt(e,e.frozen),update:(e,t)=>{for(const n of t)Gn(e,n);return null},union:(e,t)=>{const n=Lt(e,e.frozen);for(const r of t)Gn(n,r);return n},intersection:(e,t)=>{let n=Lt(e,e.frozen);for(const r of t)n=ns(n,r,e.frozen);return n},intersection_update:(e,t)=>{let n=e;for(const r of t)n=ns(n,r,!1);return n!==e&&(Ps(e),js(e,n)),null},difference:(e,t)=>{if(!t.length)return Lt(e,e.frozen);const n=kf(e,t[0],e.frozen);for(let r=1;r<t.length;r++)Vi(n,t[r]);return n},difference_update:(e,t)=>{for(const n of t)Vi(e,n);return null},symmetric_difference:(e,t)=>{const n=br(t[0],e.frozen);return Gi(n,e),n},symmetric_difference_update:(e,t)=>(k("set.symmetric_difference_update",t,1,1),Gi(e,t[0]instanceof G?t[0]:br(t[0],!1)),null),issubset:(e,t)=>{const n=t[0]instanceof G?t[0]:ns(e,t[0],!1);return e.m.size<=n.m.size&&Wn(e,n)},issuperset:(e,t)=>{const n=Ep(t[0]);return Wn(n,e)},isdisjoint:(e,t)=>{const n=re(t[0]);for(let r=n();r!==T;r=n())if(e.m.has(zs(e.m,r,!1)))return!1;return!0}},ai={};for(const e of["copy","union","intersection","difference","symmetric_difference","issubset","issuperset","isdisjoint"])ai[e]=oi[e];for(const[e,t]of[["set",oi],["frozenset",ai]])for(const n of["symmetric_difference","issubset","issuperset","isdisjoint"]){const r=t[n],s=`${e}.${n}`;t[n]=(i,o)=>(k(s,o,1,1),r(i,o))}function Np(e,t,n){const[r,s,i]=ae("to_bytes",t,n,["length","byteorder","signed"]),o=r===void 0?1:vn(r,"Python int too large to convert to C ssize_t"),a=s==="little";if(o<0)throw c("ValueError","length argument must be non-negative");if(o>4e6)throw c("MemoryError","that would be way too long!");if(s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const l=i!==void 0&&j(i);let u=ne(e);if(u<0n&&!l)throw c("OverflowError","can't convert negative int to unsigned");u<0n&&(u+=1n<<BigInt(8*o));const f=[];for(let _=0;_<o;_++)f.push(Number(u&255n)),u>>=8n;if(u!==0n||l&&ne(e)>=0n&&o>0&&f[o-1]>=128||l&&ne(e)<0n&&o>0&&f[o-1]<128)throw c("OverflowError","int too big to convert");return new v(a?f:f.reverse(),!1)}function dc(e,t,n){const[r,s,i]=ae("from_bytes",t,n,["bytes","byteorder","signed"],1);if(s!==void 0&&Me(s,"from_bytes() argument 'byteorder'"),s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const o=Z(r);if(!(o instanceof v||Array.isArray(o)||o instanceof E||o!==null&&typeof o=="object"&&On(o,"__iter__")))throw c("TypeError",`cannot convert '${N(r)}' object to bytes`);const a=rr(o instanceof v?o:te(o)),l=s==="little";let u=0n;const f=l?a.slice().reverse():a;for(const _ of f)u=u<<8n|BigInt(_);return i!==void 0&&j(i)&&a.length&&f[0]>=128&&(u-=1n<<BigInt(8*a.length)),u}function kp(e){if(!Number.isFinite(e))throw c(Number.isNaN(e)?"ValueError":"OverflowError",`cannot convert ${Number.isNaN(e)?"NaN":"Infinity"} to integer ratio`);let[t,n]=sa(e);if(t===0n)return[0n,1n];for(;(t&1n)===0n;)t>>=1n,n++;return n>=0?[t<<BigInt(n),1n]:[t,1n<<BigInt(-n)]}function Ip(e){if(Number.isNaN(e))return"nan";if(!Number.isFinite(e))return e>0?"inf":"-inf";const t=e<0||Object.is(e,-0)?"-":"";if(e===0)return t+"0x0.0p+0";ft.setFloat64(0,e);const n=ft.getUint32(0),r=ft.getUint32(4),s=n>>>20&2047,i=(n&1048575).toString(16).padStart(5,"0")+r.toString(16).padStart(8,"0"),o=s?s-1023:-1022;return`${t}0x${s?1:0}.${i}p${o<0?"":"+"}${o}`}function pc(e){if(k("float.fromhex",e,1,1),typeof Z(e[0])!="string")throw c("TypeError","bad argument type for built-in operation");const t=Z(e[0]).trim().toLowerCase(),n=/^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);if(/^[+-]?inf(inity)?$/.test(t))return t[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(t))return NaN;if(!n||!n[2]&&!n[3])throw c("ValueError","invalid hexadecimal floating-point string");const r=(n[2]||"")+(n[3]||"");let s=0;for(const i of r)s=s*16+parseInt(i,16);return s*=Math.pow(2,(n[4]?+n[4]:0)-4*(n[3]||"").length),n[1]==="-"?-s:s}const al={bit_length:e=>BigInt(Vt(ne(e))),bit_count:e=>{let t=sn(ne(e)),n=0;for(;t;)n+=t&1n?1:0,t>>=1n;return BigInt(n)},to_bytes:(e,t,n)=>Np(e,t,n),from_bytes:(e,t,n)=>dc(h.int,t,n),as_integer_ratio:e=>new E([ne(e),1n]),conjugate:e=>ne(e),is_integer:()=>!0},ll={is_integer:e=>Number.isInteger(e),as_integer_ratio:e=>new E(kp(e)),hex:e=>Ip(e),fromhex:(e,t)=>pc(t),conjugate:e=>e},fl={conjugate:e=>new z(e.re,-e.im)},mc={count:(e,t)=>(k("range.count",t,1,1),jn(e,t[0])?ge(t[0])?1n:il(te(e),t[0]):0n),index:(e,t)=>{if(k("range.index",t,1,1),!jn(e,t[0]))throw c("ValueError",ge(t[0])?"range.index(x): x not in range":"sequence.index(x): x not in sequence");return ge(t[0])?(ne(t[0])-e.start)/e.step:sl(te(e),t,"list")}},vr=e=>{if(e instanceof v)return Pe(e.a);if(ge(e))return String.fromCharCode(Number(ne(e))&255);if(e instanceof E)return new E(e.items.map(vr));if(e==null)return e;throw c("TypeError",`a bytes-like object is required, not '${N(e)}'`)},mn=(e,t)=>new v(Array.from(e,n=>n.charCodeAt(0)),t);function hc(e,t){return(n,r,s)=>{ii[e].length<3&&Ys(`${N(n)}.${e}`,s);const i=ii[e](Pe(n.a),r.map(o=>typeof o=="bigint"&&!["center","ljust","rjust","zfill","expandtabs","split","rsplit","replace","find","rfind","index","rindex","count","startswith","endswith"].includes(e)?o:o instanceof v||o instanceof E?vr(o):o),s);return t?typeof i=="string"?mn(i,n.mut):Array.isArray(i)?i.map(o=>mn(o,n.mut)):i instanceof E?new E(i.items.map(o=>mn(o,n.mut))):i:i}}const gc={isdigit:/^[0-9]+$/,isalpha:/^[A-Za-z]+$/,isalnum:/^[A-Za-z0-9]+$/,isspace:/^[ \t\n\r\x0b\x0c]+$/},Mr={decode:(e,t,n)=>{const[r,s]=ae("decode",t,n,["encoding","errors"]);return si(e.a,r,s)},hex:(e,t)=>{const n=t.length?ce(t[0]):"";return e.a.map(r=>r.toString(16).padStart(2,"0")).join(n)},fromhex:(e,t)=>ul(t[0],e.mut),join:(e,t)=>{k("bytes.join",t,1,1);const n=[];return te(t[0]).forEach((r,s)=>{if(!(r instanceof v))throw c("TypeError",`sequence item ${s}: expected a bytes-like object, ${N(r)} found`);s&&n.push(...e.a),n.push(...r.a)}),new v(n,e.mut)},upper:e=>new v(e.a.map(t=>t>=97&&t<=122?t-32:t),e.mut),lower:e=>new v(e.a.map(t=>t>=65&&t<=90?t+32:t),e.mut),isupper:e=>e.a.some(t=>t>=65&&t<=90)&&!e.a.some(t=>t>=97&&t<=122),islower:e=>e.a.some(t=>t>=97&&t<=122)&&!e.a.some(t=>t>=65&&t<=90),isascii:e=>e.a.every(t=>t<128),count:(e,t)=>{const n=Pe(e.a);return rc(n,[vr(t[0]),...t.slice(1)])},find:(e,t)=>BigInt(ir(Pe(e.a),[vr(t[0]),...t.slice(1)],"find",!1)),rfind:(e,t)=>BigInt(ir(Pe(e.a),[vr(t[0]),...t.slice(1)],"rfind",!0)),index:(e,t)=>{const n=ir(Pe(e.a),[vr(t[0]),...t.slice(1)],"index",!1);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)},rindex:(e,t)=>{const n=ir(Pe(e.a),[vr(t[0]),...t.slice(1)],"rindex",!0);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)}};for(const e of["split","rsplit","strip","lstrip","rstrip","replace","partition","rpartition","center","ljust","rjust","zfill","removeprefix","removesuffix","expandtabs","splitlines","title","capitalize","swapcase"])Mr[e]=hc(e,!0);for(const e of["startswith","endswith"])Mr[e]=hc(e,!1);for(const e in gc)Mr[e]=t=>gc[e].test(Pe(t.a));function ul(e,t){const n=Z(e);if(typeof n!="string")throw c("TypeError",`fromhex() argument must be str or bytes-like, not ${N(e)}`);const r=n.replace(/\s+/g,""),s=/^(?:\s*[0-9a-fA-F]{2})*\s*(?:[0-9a-fA-F](?=[^]))?/.exec(n)[0].length;if(/^[0-9a-fA-F]*$/.test(r)&&r.length%2)throw c("ValueError","fromhex() arg must contain an even number of hexadecimal digits");if(!/^([0-9a-fA-F]{2})*$/.test(r))throw c("ValueError",`non-hexadecimal number found in fromhex() arg at position ${s}`);const i=[];for(let o=0;o<r.length;o+=2)i.push(parseInt(r.slice(o,o+2),16));return new v(i,t)}const cl=e=>{const t=Te(e);if(t===null)throw c("TypeError",`'${N(e)}' object cannot be interpreted as an integer`);if(t<0n||t>255n)throw c("ValueError","byte must be in range(0, 256)");return Number(t)},_l=Object.assign({},Mr,{append:(e,t)=>(k("bytearray.append",t,1,1),e.a.push(cl(t[0])),null),extend:(e,t)=>{k("bytearray.extend",t,1,1);for(const n of rr(t[0]))e.a.push(n);return null},pop:(e,t)=>{if(!e.a.length)throw c("IndexError","pop from empty bytearray");let n=t.length?he(t[0]):e.a.length-1;if(n<0&&(n+=e.a.length),n<0||n>=e.a.length)throw c("IndexError","pop index out of range");return BigInt(e.a.splice(n,1)[0])},insert:(e,t)=>{let n=he(t[0]);return n<0&&(n=Math.max(0,n+e.a.length)),e.a.splice(Math.min(n,e.a.length),0,cl(t[1])),null},remove:(e,t)=>{const n=e.a.indexOf(cl(t[0]));if(n<0)throw c("ValueError","value not found in bytearray");return e.a.splice(n,1),null},reverse:e=>(e.a.reverse(),null),clear:e=>(e.a.length=0,null),copy:e=>new v(e.a.slice(),!0)}),mo={send:(e,t)=>(k("generator.send",t,1,1),qd(e,t[0])),throw:(e,t)=>{k("throw",t,1,3);let n=t[0];if(n instanceof K&&(n=B(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof ue&&me(n.cls,h.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+N(n));return Rd(e,tr(n,b.line))},close:e=>xu(e)},yc={__aiter__:e=>e,__anext__:e=>za(e,0,null,"__anext__"),asend:(e,t)=>(k("async_generator.asend",t,1,1),za(e,0,t[0],"asend")),athrow:(e,t)=>{k("athrow",t,1,3);let n=t[0];if(n instanceof K&&(n=B(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof ue&&me(n.cls,h.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+N(n));return za(e,1,tr(n,b.line),"athrow")},aclose:e=>new rt(null,e.env,"coro",()=>Ud(e),"aclose")};for(const[e,t]of Object.entries({str:ii,int:al,float:ll,complex:fl,frozenset:ai,set:oi,bytes:Mr,bytearray:_l,generator:mo}))for(const n in t){const r=t[n];r.length<2&&n[0]!=="_"&&(t[n]=(s,i)=>(i&&i.length&&k(`${e}.${n}`,i,0,0),r(s)))}function ho(e){switch(typeof e){case"string":return ii;case"bigint":case"boolean":return al;case"number":return ll}return e==null?null:Array.isArray(e)?fc:e instanceof M?ol:e instanceof G?e.frozen?ai:oi:e instanceof E?uc:e instanceof rt?e.kind==="agen"?yc:mo:e instanceof v?e.mut?_l:Mr:e instanceof We?_c:e instanceof Oe?mc:e instanceof z?fl:null}function _e(e,t,n,r){const s=new K(e,t);return s.mro=t.length?Zt(s):[s],s.layout=n||(t.length?t[0].layout:"object"),s.fast=r||null,h[e]=s,s}const oe=(e,t,n)=>{const r=new Ee(e,t,!0);return n&&(r.dflt=!0),r},de=(e,t)=>new Ee(e,t,!1),go=new Map,Tp=new Set("ceil class_getitem dir floor format getnewargs instancecheck length_hint reduce reduce_ex reversed round sizeof subclasscheck subclasses trunc".split(" ").map(e=>`__${e}__`));function wc(e){const t=Object.create(null);for(const n of e.split(",")){const[r,...s]=n.split(" "),[i,o=i]=r.split("-").map(Number);for(const a of s)t[a]=[i,o]}return t}function dl(e,t){for(const n in e.d){const r=e.d[n];if(!(r instanceof Ee))continue;const s=r.fn,i=go.get(r);if(i!==void 0){i.includes(e)||i.push(e);continue}if(!r.meth){if(n!=="__new__")continue;go.set(r,[e]),r.fn=(f,_)=>{if(!f.length)throw c("TypeError",`${e.name}.__new__(): not enough arguments`);if(!(f[0]instanceof K))throw c("TypeError",`${e.name}.__new__(X): X is not a type object (${N(f[0])})`);if(!me(f[0],e))throw c("TypeError",`${e.name}.__new__(${f[0].name}): ${f[0].name} is not a subtype of ${e.name}`);return s(f,_)};continue}const o=[e],a=/^__/.test(n)&&!Tp.has(n),l=t&&t[n],u=f=>{if(!f.length)throw c("TypeError",a?`descriptor '${n}' of '${e.name}' object needs an argument`:`unbound method ${e.name}.${n}() needs an argument`);const _=xe(f[0]);if(_!==e&&e!==h.object&&!o.some(d=>me(_,d)))throw c("TypeError",a?`descriptor '${n}' requires a '${e.name}' object but received a '${_.name}'`:`descriptor '${n}' for '${e.name}' objects doesn't apply to a '${_.name}' object`);l?(f.length<=l[0]||f.length>l[1]+1)&&k(`${e.name}.${n}`,f.slice(1),l[0],l[1]):Uu(n,f.length-1)};go.set(r,o),r.fn=s.length<2?f=>(u(f),s(f)):(f,_)=>(u(f),s(f,_))}}_e("object",[]),_e("type",[h.object]);function Cr(e,t){switch(e.layout){case"list":{const n=[];return e!==h.list&&(n.cls=e,n.d=new se),n}case"dict":{const n=new M;return e!==h.dict&&(n.cls=e,n.d=new se),n}case"set":case"frozenset":{const n=new G(e.layout==="frozenset");return e!==h.set&&e!==h.frozenset&&(n.cls=e,n.d=new se),n}case"tuple":{const n=new E(t&&t.length?te(t[0]):[]);return e!==h.tuple&&(n.cls=e,n.d=new se),n}case"exc":return An(e,t||[]);case"int":case"float":case"str":case"complex":case"bytes":case"bytearray":throw c("TypeError",`object.__new__(${e.name}) is not safe, use ${e.mro.find(n=>!n.user||!pr(n.d,"__new__")).name}.__new__()`)}if(e.layout!=="object")throw c("TypeError",`cannot create '${e.name}' instances`);return new ue(e)}function bc(e,t,n){const r=e.d.__abstractmethods__;if(r!=null&&j(r)){const l=te(r).map(u=>ce(u)).sort();throw c("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${l.length>1?"s":""} ${l.map(u=>`'${u}'`).join(", ")}`)}const s=Re(e,"__new__");let i;s===h.object.d.__new__?i=Cr(e,t):i=B(s instanceof Tt?s.f:s,[e,...t],n);const o=xe(i);if(!(o instanceof K)||!me(o,e))return i;const a=Re(o,"__init__");if(a===h.object.d.__init__){if((t.length||n!==null&&Jt(n))&&s===h.object.d.__new__)throw c("TypeError",`${e.name}() takes no arguments`)}else{const l=U(a,i,t,n);if(l!==null)throw c("TypeError",`__init__() should return None, not '${N(l)}'`)}return i}const Qe=h.object.d;Qe.__new__=de("__new__",(e,t)=>{const n=e[0];if(e.length>1||t&&Jt(t)){if(Re(n,"__new__")!==Qe.__new__)throw c("TypeError","object.__new__() takes exactly one argument (the type to instantiate)");if(Re(n,"__init__")===Qe.__init__)throw c("TypeError",`${n.name}() takes no arguments`)}return Cr(n,e.slice(1))}),Qe.__init__=oe("__init__",(e,t)=>{if(e.length>1||t&&Jt(t)){const n=xe(e[0]);if(Re(n,"__init__")!==Qe.__init__)throw c("TypeError","object.__init__() takes exactly one argument (the instance to initialize)");if(Re(n,"__new__")===Qe.__new__)throw c("TypeError",`${n.name}() takes no arguments`)}return null},!0),Qe.__repr__=oe("__repr__",e=>{const t=e[0];return t instanceof ue?`<${t.cls.module==="builtins"?"":t.cls.module+"."}${t.cls.qualname} object at ${mr(t)}>`:J(t)},!0),Qe.__str__=oe("__str__",e=>J(e[0]),!0),Qe.__eq__=oe("__eq__",e=>e[0]===e[1]?!0:H,!0),Qe.__ne__=oe("__ne__",e=>{const t=U(Re(xe(e[0]),"__eq__"),e[0],[e[1]]);return t===H?H:!j(t)},!0);for(const e of["__lt__","__le__","__gt__","__ge__"])Qe[e]=oe(e,()=>H,!0);Qe.__hash__=oe("__hash__",e=>BigInt(Dn(e[0]))*1000003n%2305843009213693951n,!0);const pl=e=>ie(e)||e instanceof K,ml=e=>{if(typeof Z(e)!="string")throw c("TypeError",`attribute name must be string, not '${N(e)}'`);return Z(e)};Qe.__getattribute__=oe("__getattribute__",e=>(pl(e[0])?Hd:Ye)(e[0],ml(e[1])),!0),Qe.__setattr__=oe("__setattr__",e=>((pl(e[0])?Ru:Js)(e[0],ml(e[1]),e[2]),null),!0),Qe.__delattr__=oe("__delattr__",e=>((pl(e[0])?ja:Ua)(e[0],ml(e[1])),null),!0),Qe.__format__=oe("__format__",e=>{if(ri(e[1])!=="")throw c("TypeError",`unsupported format string passed to ${N(e[0])}.__format__`);return ce(e[0])},!0),Qe.__init_subclass__=new Ge(de("__init_subclass__",()=>null)),Qe.__subclasshook__=new Ge(de("__subclasshook__",()=>H)),Qe.__dir__=oe("__dir__",e=>Ic(e[0]),!0),Qe.__sizeof__=oe("__sizeof__",()=>32n,!0),Qe.__reduce_ex__=oe("__reduce_ex__",e=>new E([xe(e[0]),new E([])]),!0);const Fr=h.type.d;Fr.__call__=oe("__call__",(e,t)=>bc(e[0],e.slice(1),t),!0),Fr.__new__=de("__new__",(e,t)=>xc(e,t)),Fr.__init__=oe("__init__",()=>null,!0),Fr.__prepare__=new Ge(de("__prepare__",()=>new M)),Fr.__instancecheck__=oe("__instancecheck__",e=>Tu(e[1],e[0]),!0),Fr.__subclasscheck__=oe("__subclasscheck__",e=>{if(!(e[1]instanceof K))throw c("TypeError","issubclass() arg 1 must be a class");return me(e[1],e[0])},!0),Fr.mro=oe("mro",e=>e[0].mro.slice(),!0);function xc(e,t){const n=e[0];if(e.length===2)return xe(e[1]);if(e.length!==4)throw c("TypeError","type() takes 1 or 3 arguments");const[,r,s,i]=e;if(typeof r!="string")throw c("TypeError",`type.__new__() argument 1 must be str, not ${$n(r)}`);if(!(s instanceof E))throw c("TypeError",`type.__new__() argument 2 must be tuple, not ${N(s)}`);if(!(i instanceof M))throw c("TypeError",`type.__new__() argument 3 must be dict, not ${N(i)}`);const o=new se;for(const[l,u]of i.m.values())o[ce(l)]=u;o.__module__===void 0&&(o.__module__=b&&b.globals.__name__!==void 0?b.globals.__name__:"__main__");const a=b&&b.body&&b.body.qual===o.__qualname__?b.body:null;return a&&(a.vars=o),Ou(r,Au(s.items),o,n===h.type?null:n,t||new se,a)}h.type.fast=(e,t)=>{if(e.length===1&&!t)return xe(e[0]);if(e.length===3){const n=e[1]instanceof E?e[1].items:[];let r=h.type;for(const s of n)s instanceof K&&s.meta&&me(s.meta,r)&&(r=s.meta);return r!==h.type?B(r,e,t):xc([h.type,...e],t)}throw c("TypeError","type() takes 1 or 3 arguments")};function Ec(e){const t=e.args?e.args.items:[];return t.length===1&&me(e.cls,h.KeyError)?J(t[0]):t.length===0?"":t.length===1?ce(t[0]):J(e.args)}_e("BaseException",[h.object],"exc");const Dr=h.BaseException.d;Dr.__new__=de("__new__",e=>An(e[0],e.slice(1))),Dr.__init__=oe("__init__",(e,t)=>{if(t&&Jt(t)){const n=cu(e[0].cls);if(n!==null&&Object.keys(t).every(r=>n.includes(r)))e[0].about={...t};else if(Re(xe(e[0]),"__init__")===Dr.__init__)throw c("TypeError",`${N(e[0])}() takes no keyword arguments`)}return e[0].args=new E(e.slice(1)),null}),Dr.__str__=oe("__str__",e=>Ec(e[0])),Dr.__repr__=oe("__repr__",e=>`${e[0].cls.qualname}(${e[0].args.items.map(J).join(", ")})`),Dr.with_traceback=oe("with_traceback",e=>e[0]),Dr.add_note=oe("add_note",e=>{if(typeof e[1]!="string")throw c("TypeError",`note must be a str, not '${N(e[1])}'`);return(e[0].notes||(e[0].notes=[])).push(e[1]),null});const Nc=[["BaseExceptionGroup","BaseException"],["GeneratorExit","BaseException"],["KeyboardInterrupt","BaseException"],["SystemExit","BaseException"],["Exception","BaseException"],["ArithmeticError","Exception"],["FloatingPointError","ArithmeticError"],["OverflowError","ArithmeticError"],["ZeroDivisionError","ArithmeticError"],["AssertionError","Exception"],["AttributeError","Exception"],["BufferError","Exception"],["EOFError","Exception"],["ImportError","Exception"],["ModuleNotFoundError","ImportError"],["LookupError","Exception"],["IndexError","LookupError"],["KeyError","LookupError"],["MemoryError","Exception"],["NameError","Exception"],["UnboundLocalError","NameError"],["OSError","Exception"],["BlockingIOError","OSError"],["ChildProcessError","OSError"],["ConnectionError","OSError"],["BrokenPipeError","ConnectionError"],["ConnectionAbortedError","ConnectionError"],["ConnectionRefusedError","ConnectionError"],["ConnectionResetError","ConnectionError"],["FileExistsError","OSError"],["FileNotFoundError","OSError"],["InterruptedError","OSError"],["IsADirectoryError","OSError"],["NotADirectoryError","OSError"],["PermissionError","OSError"],["ProcessLookupError","OSError"],["TimeoutError","OSError"],["ReferenceError","Exception"],["RuntimeError","Exception"],["NotImplementedError","RuntimeError"],["PythonFinalizationError","RuntimeError"],["RecursionError","RuntimeError"],["StopAsyncIteration","Exception"],["StopIteration","Exception"],["SyntaxError","Exception"],["IndentationError","SyntaxError"],["TabError","IndentationError"],["SystemError","Exception"],["TypeError","Exception"],["ValueError","Exception"],["UnicodeError","ValueError"],["UnicodeDecodeError","UnicodeError"],["UnicodeEncodeError","UnicodeError"],["UnicodeTranslateError","UnicodeError"],["Warning","Exception"],["BytesWarning","Warning"],["DeprecationWarning","Warning"],["EncodingWarning","Warning"],["FutureWarning","Warning"],["ImportWarning","Warning"],["PendingDeprecationWarning","Warning"],["ResourceWarning","Warning"],["RuntimeWarning","Warning"],["SyntaxWarning","Warning"],["UnicodeWarning","Warning"],["UserWarning","Warning"]];for(const[e,t]of Nc)_e(e,[h[t]],"exc");_e("ExceptionGroup",[h.BaseExceptionGroup,h.Exception],"exc"),_e("UnsupportedOperation",[h.OSError,h.ValueError],"exc").module="io";for(const e of[h.BaseExceptionGroup,h.ExceptionGroup])e.d.__new__=de("__new__",t=>{if(t.length!==3)throw c("TypeError",`${t[0].name}.__new__() takes exactly 2 arguments (${t.length-1} given)`);const n=An(t[0],[t[1],t[2]]);return n.d.message=t[1],n.d.exceptions=new E(te(t[2])),n}),e.d.__str__=oe("__str__",t=>{const n=t[0].d.exceptions.items.length;return`${ce(t[0].d.message)} (${n} sub-exception${n===1?"":"s"})`});h.KeyError.d.__str__=oe("__str__",e=>Ec(e[0]));const Bt=(e,t)=>{if(t)for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)};_e("int",[h.object],"int",(e,t)=>Dp(e,t)),_e("bool",[h.int],"int",(e,t)=>(Bt("bool",t),k("bool",e,0,1),e.length?j(e[0]):!1)),_e("float",[h.object],"float",(e,t)=>(Bt("float",t),k("float",e,0,1),e.length?gl(e[0]):0)),_e("complex",[h.object],"complex",(e,t)=>Rp(e,t)),_e("str",[h.object],"str",(e,t)=>Lp(e,t)),_e("list",[h.object],"list",(e,t)=>(Bt("list",t),k("list",e,0,1),e.length?te(e[0]):[])),_e("tuple",[h.object],"tuple",(e,t)=>(Bt("tuple",t),k("tuple",e,0,1),new E(e.length?te(e[0]):[]))),_e("dict",[h.object],"dict",(e,t)=>{const n=new M;return $r(n,e,t||X,"dict"),n}),_e("set",[h.object],"set",(e,t)=>(Bt("set",t),k("set",e,0,1),e.length?br(e[0],!1):new G(!1))),_e("frozenset",[h.object],"frozenset",(e,t)=>(Bt("frozenset",t),k("frozenset",e,0,1),e.length?e[0]instanceof G&&e[0].frozen&&!e[0].cls?e[0]:br(e[0],!0):new G(!0))),_e("bytes",[h.object],"bytes",(e,t)=>yl(e,t,!1)),_e("bytearray",[h.object],"bytearray",(e,t)=>yl(e,t,!0)),_e("range",[h.object],"range",(e,t)=>zp(e,t)),_e("slice",[h.object],"slice",e=>(k("slice",e,1,3),e.length===1?new $e(null,e[0],null):new $e(e[0],e[1],e.length>2?e[2]:null))),_e("NoneType",[h.object],"none",e=>(k("NoneType",e,0,0),null)),_e("ellipsis",[h.object],"none",()=>vs),_e("NotImplementedType",[h.object],"none",()=>H),_e("function",[h.object],"function"),_e("builtin_function_or_method",[h.object],"function"),_e("method",[h.object],"function"),_e("module",[h.object],"module",e=>new Je(Me(e[0],"module name"),new se)),_e("generator",[h.object],"gen"),_e("coroutine",[h.object],"gen"),_e("async_generator",[h.object],"gen"),_e("property",[h.object],"property",(e,t)=>{const[n,r,s,i]=ae("property",e,t||X,["fget","fset","fdel","doc"]);return new bt(n===void 0?null:n,r===void 0?null:r,s===void 0?null:s,i??(n instanceof Ce?n.doc:null))}),_e("staticmethod",[h.object],"object",e=>(k("staticmethod",e,1,1),new Tt(e[0]))),_e("classmethod",[h.object],"object",e=>(k("classmethod",e,1,1),new Ge(e[0]))),_e("super",[h.object],"object",e=>Wd(e)),_e("dict_keys",[h.object],"view"),_e("dict_values",[h.object],"view"),_e("dict_items",[h.object],"view"),_e("GenericAlias",[h.object],"object"),_e("UnionType",[h.object],"object"),_e("enumerate",[h.object],"iter",(e,t)=>Bp(e,t)),_e("zip",[h.object],"iter",(e,t)=>Pp(e,t)),_e("map",[h.object],"iter",(e,t)=>Up(e,t)),_e("filter",[h.object],"iter",(e,t)=>(Bt("filter",t),k("filter",e,2,2),jp(e[0],e[1]))),_e("reversed",[h.object],"iter",(e,t)=>(Bt("reversed",t),k("reversed",e,1,1),wl(e[0]))),_e("memoryview",[h.object],"object",(e,t)=>new v(rr(ae("memoryview",e,t||X,["object"],1)[0]),!1)),h.object.fast=(e,t)=>{if(e.length||t&&Jt(t))throw c("TypeError","object() takes no arguments");return new ue(h.object)};for(const e of["enumerate","zip","map","filter","reversed"])jo[e]=h[e];for(const e of["bool","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","generator","coroutine","async_generator","range","slice","memoryview","dict_keys","dict_values","dict_items"])h[e].final=!0;for(const e of["int","float","str","complex","bytes","bytearray"])h[e].d.__new__=de("__new__",(t,n)=>{const r=t[0];if(!r.user)return r.fast(t.slice(1),n);if(e==="bytearray"){const o=new v([],!0);return o.cls=r,o.d=new se,o}const s=h[e].fast(t.slice(1),n);if(e!=="complex"&&e!=="bytes")return new be(r,s);const i=e==="bytes"?new v(s.a,!1):new z(s.re,s.im);return i.cls=r,i.d=new se,i});h.bytearray.d.__init__=oe("__init__",(e,t)=>(e[0].a=yl(e.slice(1),t,!0).a,null),!0),h.bytearray.d.__hash__=null,h.bool.d.__repr__=oe("__repr__",e=>e[0]?"True":"False",!0),h.NoneType.d.__bool__=oe("__bool__",()=>!1,!0);function wt(e,t,n){for(const r in t){const s=t[r];e.d[r]===void 0&&(e.d[r]=oe(r,(i,o)=>{if(!i.length)throw c("TypeError",`unbound method ${e.name}.${r}() needs an argument`);const a=Z(i[0]);if(!n(a))throw c("TypeError",`descriptor '${r}' for '${e.name}' objects doesn't apply to a '${N(a)}' object`);return o&&s.length<3&&Ys(`${e.name}.${r}`,o),s(a,i.slice(1),o||X)}),go.set(e.d[r],[e]))}}h.dict.d.fromkeys=new Ge(de("fromkeys",e=>cc(e[0],e.slice(1)))),h.int.d.from_bytes=new Ge(de("from_bytes",(e,t)=>dc(e[0],e.slice(1),t||X))),h.float.d.fromhex=new Ge(de("fromhex",e=>pc(e.slice(1)))),h.bytes.d.fromhex=new Ge(de("fromhex",e=>ul(e[1],!1))),h.bytearray.d.fromhex=new Ge(de("fromhex",e=>ul(e[1],!0))),h.str.d.maketrans=new Tt(de("maketrans",e=>ac(e))),wt(h.str,ii,e=>typeof e=="string"),wt(h.list,fc,e=>Array.isArray(e)),wt(h.tuple,uc,e=>e instanceof E),wt(h.dict,ol,e=>e instanceof M),wt(h.set,oi,e=>e instanceof G),wt(h.frozenset,ai,e=>e instanceof G),wt(h.int,al,e=>ge(e)),wt(h.float,ll,e=>typeof e=="number"),wt(h.complex,fl,e=>e instanceof z),wt(h.bytes,Mr,e=>e instanceof v),wt(h.bytearray,_l,e=>e instanceof v&&e.mut),wt(h.range,mc,e=>e instanceof Oe),wt(h.generator,mo,e=>e instanceof rt),wt(h.coroutine,mo,e=>e instanceof rt),wt(h.async_generator,yc,e=>e instanceof rt&&e.kind==="agen");for(const e of["keys","values","items"])wt(h["dict_"+e],_c,t=>t instanceof We);function Sp(e,t){const n=(r,s)=>{e.d[r]=oe(r,(i,o)=>{if(!i.length||!t(i[0]))throw c("TypeError",`descriptor '${r}' requires a '${e.name}' object`);return s(i,o)},!0)};n("__getitem__",r=>hl(r[0],r[1])),n("__len__",r=>BigInt($p(r[0]))),n("__contains__",r=>vp(r[0],r[1])),n("__iter__",r=>new Fe(Mp(r[0]),ju(r[0]))),n("__repr__",r=>Cp(r[0])),n("__eq__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?li(r[0],r[1]):H),n("__ne__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?!li(r[0],r[1]):H),e!==h.tuple&&e!==h.frozenset&&(n("__setitem__",r=>(Ap(r[0],r[1],r[2]),null)),n("__delitem__",r=>(Op(r[0],r[1]),null)))}for(const e of["list","tuple","dict","set","frozenset"])Sp(h[e],e==="list"?Array.isArray:e==="tuple"?t=>t instanceof E:e==="dict"?t=>t instanceof M:t=>t instanceof G);h.list.d.__init__=oe("__init__",(e,t)=>{Bt("list",t),k("list",e,1,2);const n=e[0],r=e.length>1?te(e[1]):[];n.length=0;for(const s of r)n.push(s);return null},!0),h.list.d.__iadd__=oe("__iadd__",e=>{for(const t of te(e[1]))e[0].push(t);return e[0]},!0),h.list.d.__add__=oe("__add__",e=>Array.isArray(e[1])?e[0].concat(e[1]):H,!0),h.list.d.__reversed__=oe("__reversed__",e=>wl(e[0].slice()),!0),h.list.d.__hash__=null,h.dict.d.__init__=oe("__init__",(e,t)=>($r(e[0],e.slice(1),t||X,"dict"),null),!0),h.dict.d.__or__=oe("__or__",e=>{if(!(e[1]instanceof M))return H;const t=xn(e[0]);return Ft(t,e[1]),t},!0),h.dict.d.__ior__=oe("__ior__",e=>(Ft(e[0],e[1]),e[0]),!0),h.dict.d.__hash__=null,h.set.d.__init__=oe("__init__",(e,t)=>(Bt("set",t),k("set",e,1,2),Ps(e[0]),e.length>1&&Gn(e[0],e[1]),null),!0),h.set.d.__hash__=null,h.tuple.d.__new__=de("__new__",(e,t)=>(Bt("tuple",t),Cr(e[0],e.slice(1)))),h.frozenset.d.__new__=de("__new__",e=>{const t=Cr(e[0]);return e.length>1&&Gn(t,e[1]),t}),h.tuple.d.__hash__=oe("__hash__",e=>(Rs(e[0].items),Qr()),!0),h.list.d.__new__=de("__new__",e=>Cr(e[0])),h.dict.d.__new__=de("__new__",e=>Cr(e[0])),h.set.d.__new__=de("__new__",e=>Cr(e[0]));function hl(e,t){if(t instanceof $e&&!(e instanceof M))return Ku(e,t.start,t.stop,t.step);if(Array.isArray(e))return e[kt(t,e.length,"list")];if(e instanceof E)return e.items[kt(t,e.items.length,"tuple")];if(e instanceof M){const n=ht(e,t);if(n!==void 0)return n;if(e.cls){const r=F(e.cls,"__missing__");if(r!==void 0)return U(r,e,[t])}throw Dt(t)}throw c("TypeError",`'${N(e)}' object is not subscriptable`)}function Ap(e,t,n){if(Array.isArray(e)){t instanceof $e?Hu(e,t.start,t.stop,t.step,n):e[kt(t,e.length,"list assignment")]=n;return}if(e instanceof M){Ne(e,t,n);return}throw c("TypeError",`'${N(e)}' object does not support item assignment`)}function Op(e,t){if(e instanceof M){if(!ts(e,t))throw Dt(t);return}if(Array.isArray(e)){if(t instanceof $e){const[n,,r,s]=Qs(e.length,t.start,t.stop,t.step);Wa(e,n,r,s);return}e.splice(kt(t,e.length,"list assignment"),1);return}throw c("TypeError",`'${N(e)}' object doesn't support item deletion`)}const $p=e=>Array.isArray(e)?e.length:e instanceof E?e.items.length:e.m.size;function vp(e,t){if(Array.isArray(e)||e instanceof E){const n=Array.isArray(e)?e:e.items;for(let r=0;r<n.length;r++)if(qt(n[r],t))return!0;return!1}return e instanceof M?Li(e,t):Ef(e,t)}function Mp(e){if(Array.isArray(e)){let s=0;return()=>s<e.length?e[s++]:T}if(e instanceof E){const s=e.items;let i=0;return()=>i<s.length?s[i++]:T}if(e instanceof M)return da(e.m,0,"dictionary");const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==an)return s[0]}return T}}function Cp(e){return Array.isArray(e)?jt(e,"[","]",()=>e.map(J).join(", ")):Ai(e)}function li(e,t){if(Array.isArray(e))return Un(e,t);if(e instanceof E)return Un(e.items,t.items);if(e instanceof M){if(e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ht(t,n[0]);if(r===void 0||r!==n[1]&&!tt(n[1],r))return!1}return!0}return e.m.size===t.m.size&&Wn(e,t)}function Fp(e){let t=e.codePointAt(0),n=t;for(;/\p{Nd}/u.test(String.fromCodePoint(n-1));)n--;return(t-n)%10}const yo=e=>/[^\x00-\x7f]/.test(e)?e.replace(/\p{Nd}/gu,Fp):e;function kc(e){const t=b?b.maxDigits:4300;if(t>0&&e.length>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion: value has ${e.length} digits; use sys.set_int_max_str_digits() to increase the limit`)}function fi(e,t){const n=()=>c("ValueError",`invalid literal for int() with base ${t}: ${at(e)}`);if(t!==0&&(t<2||t>36))throw c("ValueError","int() base must be >= 2 and <= 36, or 0");let r=yo(e.replace(ar,"")),s=!1;(r[0]==="+"||r[0]==="-")&&(s=r[0]==="-",r=r.slice(1));let i=t;const o=r.slice(0,2).toLowerCase();if(t===0&&(i=o==="0x"?16:o==="0o"?8:o==="0b"?2:10,i===10&&/^0/.test(r)&&!/^0+(_0+)*$/.test(r))||((i===16&&o==="0x"||i===8&&o==="0o"||i===2&&o==="0b")&&(r=r.slice(2),r[0]==="_"&&(r=r.slice(1))),!r||!/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(r)))throw n();r=r.replace(/_/g,"").toLowerCase();let a;if(i===10){if(!/^\d+$/.test(r))throw n();kc(r),a=BigInt(r)}else{for(const l of r)if(parseInt(l,36)>=i)throw n();if(i===16)a=BigInt("0x"+r);else if(i===8)a=BigInt("0o"+r);else if(i===2)a=BigInt("0b"+r);else{(i&i-1)!==0&&kc(r),a=0n;const l=BigInt(i);for(const u of r)a=a*l+BigInt(parseInt(u,36))}}return s?-a:a}function wo(e){switch(typeof e){case"bigint":return e;case"boolean":return e?1n:0n;case"number":if(Number.isNaN(e))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(e))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(Math.trunc(e));case"string":return fi(e,10)}if(e instanceof v)return fi(Pe(e.a),10);if(ie(e))for(const t of["__int__","__index__","__trunc__"]){if(e instanceof be&&t!=="__int__")return wo(e.v);const n=F(e.cls,t);if(n!==void 0){const r=U(n,e,[]);if(!ge(r))throw c("TypeError",`${t} returned non-int (type ${N(r)})`);return ne(r)}}throw c("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${N(e)}'`)}function Dp(e,t){let n;if(t)for(const s in t)if(s==="base")n=t.base;else throw fn("int",s,["base"]);if(k("int",e,0,2),e.length===2&&(n=e[1]),!e.length){if(n!==void 0)throw c("TypeError","int() missing string argument");return 0n}const r=e[0];if(n!==void 0){const s=he(n);if(typeof Z(r)=="string")return fi(Z(r),s);if(r instanceof v)return fi(Pe(r.a),s);throw c("TypeError","int() can't convert non-string with explicit base")}return wo(r)}function ms(e,t){const n=yo(e.replace(ar,"")).toLowerCase();if(/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(n))return parseFloat(n.replace(/_/g,""));if(/^[+-]?(inf|infinity)$/.test(n))return n[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(n))return NaN;throw c("ValueError",`could not convert string to float: ${at(t)}`)}function gl(e){if(typeof e=="number")return e;if(ye(e))return mt(e);if(typeof e=="string")return ms(e,e);if(e instanceof v)return ms(Pe(e.a),Ko(e.a));if(ie(e)){const t=F(e.cls,"__float__");if(t!==void 0){const r=U(t,e,[]);if(typeof r!="number")throw c("TypeError",`${N(e)}.__float__ returned non-float (type ${N(r)})`);return r}if(e instanceof be)return gl(e.v);const n=F(e.cls,"__index__");if(n!==void 0)return mt(U(n,e,[]))}throw c("TypeError",`float() argument must be a string or a real number, not '${N(e)}'`)}function qp(e){const t=yo(e);if(/(^|\D)_|_(\D|$)/.test(t))throw c("ValueError",`could not convert string to complex: ${J(e)}`);const n=t.replace(ar,"").replace(/^\((.*)\)$/s,"$1").trim().toLowerCase().replace(/_/g,""),r="(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)";let s=new RegExp(`^([+-]?${r})?(?:([+-])(${r})?j)?$`).exec(n);const i=()=>c("ValueError","complex() arg is a malformed string");if(s&&(s[1]!==void 0||s[2]!==void 0)&&n)return s[2]===void 0?new z(ms(s[1],e),0):new z(s[1]!==void 0?ms(s[1],e):0,(s[2]==="-"?-1:1)*(s[3]!==void 0?ms(s[3],e):1));if(s=new RegExp(`^([+-]?)(${r})?j$`).exec(n),s)return new z(0,(s[1]==="-"?-1:1)*(s[2]!==void 0?ms(s[2],e):1));throw i()}function Rp(e,t){const[n,r]=ae("complex",e,t||X,["real","imag"]).map(Z);if(n===void 0&&r===void 0)return new z(0,0);if(typeof n=="string"&&r===void 0)return qp(n);const s=(l,u)=>{if(l instanceof z)return l;if(ye(l))return new z(mt(l),0);if(ie(l)){const f=F(l.cls,"__complex__");return f!==void 0?U(f,l,[]):new z(gl(l),0)}throw c("TypeError",`complex() argument ${r===void 0?"must be a string or a number":`'${u}' must be a real number`}, not ${N(l)}`)},i=n===void 0?new z(0,0):s(n,"real");if(r===void 0)return i;const o=s(r,"imag"),a=l=>l instanceof z||ie(l)&&F(l.cls,"__complex__")!==void 0;return new z(a(r)?i.re-o.im:i.re,a(n)?i.im+o.re:o.re)}function Lp(e,t){if(e.length===1&&!t)return ce(e[0]);k("str",e,0,3);const[n,r,s]=ae("str",e,t||X,["object","encoding","errors"]);if(n===void 0)return"";if(r!==void 0||s!==void 0){for(const[i,o]of[[r,"encoding"],[s,"errors"]])i!==void 0&&Me(i,`str() argument '${o}'`);if(typeof n=="string")throw c("TypeError","decoding str is not supported");if(!(n instanceof v))throw c("TypeError",`decoding to str: need a bytes-like object, ${N(n)} found`);return si(n.a,r,s)}return ce(n)}function yl(e,t,n){const[r,s,i]=ae(n?"bytearray":"bytes",e,t||X,["source","encoding","errors"]).map(Z);if(r===void 0)return new v([],n);if(typeof r=="string"){if(s===void 0)throw c("TypeError","string argument without an encoding");return new v(_o(r,s,i),n)}if(s!==void 0)throw c("TypeError","encoding without a string argument");if(ge(r)){const o=ne(r);if(o<0n)throw c("ValueError","negative count");if(o>4000000n)throw c("MemoryError","that would be way too long!");return new v(new Array(Number(o)).fill(0),n)}if(ie(r)){const o=F(r.cls,"__bytes__");if(o!==void 0)return new v(rr(U(o,r,[])),n)}return new v(rr(r),n)}function zp(e,t){Bt("range",t),k("range",e,1,3);const n=e.map(s=>{const i=Te(s);if(i===null)throw c("TypeError",`'${N(s)}' object cannot be interpreted as an integer`);return i});if(n.length===1)return new Oe(0n,n[0],1n);const r=n.length===3?n[2]:1n;if(r===0n)throw c("ValueError","range() arg 3 must not be zero");return new Oe(n[0],n[1],r)}function Bp(e,t){for(const o in t)if(o!=="iterable"&&o!=="start")throw c("TypeError",`'${o}' is an invalid keyword argument for enumerate()`);const[n,r]=ae("enumerate",e,t||X,["iterable","start"]);if(n===void 0)throw c("TypeError","enumerate() missing required argument 'iterable'");const s=re(n);let i=r===void 0?0n:Te(r);if(i===null)throw c("TypeError",`'${N(r)}' object cannot be interpreted as an integer`);return new Fe(()=>{const o=s();return o===T?T:new E([i++,o])},"enumerate")}function Pp(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=j(t.strict);else throw fn("zip",i,["strict"]);const r=e.map(re);let s=!1;return new Fe(()=>{if(s||!r.length)return T;const i=[];for(let o=0;o<r.length;o++){const a=r[o]();if(a===T){if(s=!0,n){if(o>0)throw c("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let l=1;l<r.length;l++)if(r[l]()!==T)throw c("ValueError",`zip() argument ${l+1} is longer than argument${l>1?"s 1-"+l:" 1"}`)}return T}i.push(a)}return new E(i)},"zip")}function Up(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=j(t.strict);else throw fn("map",i,["strict"]);if(e.length<2)throw c("TypeError","map() must have at least two arguments.");const r=e[0],s=e.slice(1).map(re);if(s.length===1){const i=s[0];return new Fe(()=>{const o=i();return o===T?T:B(r,[o],null)},"map")}return new Fe(()=>{const i=[];for(let o=0;o<s.length;o++){const a=s[o]();if(a===T){if(n&&o>0)throw c("ValueError",`map() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);return T}i.push(a)}return B(r,i,null)},"map")}function jp(e,t){const n=re(t);return new Fe(()=>{for(;;){const r=n();if(r===T)return T;if(Se(),j(e===null?r:B(e,[r],null)))return r}},"filter")}function wl(e){if(ie(e)){const t=F(e.cls,"__reversed__");if(t!==void 0)return U(t,e,[]);if(e instanceof be&&typeof e.v=="string")return wl(e.v);if(e instanceof ue){const n=F(e.cls,"__getitem__");if(n===void 0||F(e.cls,"__len__")===void 0)throw c("TypeError",`'${N(e)}' object is not reversible`);let r=It(e);return new Fe(()=>r>0n?U(n,e,[--r]):T,"reversed")}}if(Array.isArray(e)){let t=e.length;return new Fe(()=>(t>e.length&&(t=e.length),t>0?e[--t]:T),"list_reverseiterator")}if(typeof e=="string"){const t=Array.from(e);let n=t.length;return new Fe(()=>n>0?t[--n]:T,"reversed")}if(e instanceof E){const t=e.items;let n=t.length;return new Fe(()=>n>0?t[--n]:T,"reversed")}if(e instanceof Oe){let n=e.length;return new Fe(()=>n>0n?e.start+e.step*--n:T,"range_iterator")}if(e instanceof v){const t=e.a;let n=t.length;return new Fe(()=>n>0?BigInt(t[--n]):T,"reversed")}if(e instanceof M||e instanceof We){const t=e instanceof M?e:e.d,n=e instanceof M?"keys":e.kind,r=[...t.m.values()].reverse();let s=0;return new Fe(()=>{if(s>=r.length)return T;const i=r[s++];return n==="keys"?i[0]:n==="values"?i[1]:new E([i[0],i[1]])},`dict_reverse${n==="keys"?"key":n==="values"?"value":"item"}iterator`)}throw c("TypeError",`'${N(e)}' object is not reversible`)}const Xe=new se;function le(e,t){Xe[e]=de(e,t)}for(const e of["object","type","int","bool","float","complex","str","list","tuple","dict","set","frozenset","bytes","bytearray","range","slice","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview"])Xe[e]=h[e];for(const[e]of Nc)Xe[e]=h[e];Xe.BaseException=h.BaseException,Xe.ExceptionGroup=h.ExceptionGroup,Xe.EnvironmentError=h.OSError,Xe.IOError=h.OSError,Xe.Ellipsis=vs,Xe.NotImplemented=H,Xe.__debug__=!0;function Vp(e,t){if(e==null){const n=b.modules.sys;e=n?n.attrs.stdout:qr}if(e===qr){Jn(t);return}if(e===gs){b.errOut.push(t);return}Ie(e,"write",[t],null)}le("print",(e,t)=>{let n=" ",r=`
`,s=null;if(t)for(const o in t){const a=o==="file"?t[o]:Z(t[o]);if(o==="sep"||o==="end"){if(a!==null&&typeof a!="string")throw c("TypeError",`${o} must be None or a string, not ${N(a)}`);o==="sep"?n=a===null?" ":a:r=a===null?`
`:a}else if(o==="file")s=a;else if(o!=="flush")throw fn("print",o,["sep","end","file","flush"])}let i;if(e.length===1)i=typeof e[0]=="string"?e[0]:ce(e[0]);else{i="";for(let o=0;o<e.length;o++)i+=(o?n:"")+ce(e[o])}return Vp(s,i+r),null});function Gp(){return b.lineIdx>=b.lines.length?null:b.lines[b.lineIdx++]}le("input",e=>{if(k("input",e,0,1),e.length){const n=ce(e[0]);n.length&&(b.usedPrompt=!0,Jn(n))}const t=Gp();if(t===null)throw c("EOFError","EOF when reading a line");return t}),le("repr",e=>(k("repr",e,1,1),J(e[0]))),le("ascii",e=>(k("ascii",e,1,1),as(e[0]))),le("format",e=>{k("format",e,1,2);const t=e.length>1?lr(e[1]):"";if(typeof t!="string")throw c("TypeError",`format() argument 2 must be str, not ${$n(t)}`);return sr(e[0],t)}),le("len",e=>(k("len",e,1,1),It(e[0]))),le("abs",e=>{k("abs",e,1,1);const t=e[0];if(typeof t=="bigint")return t<0n?-t:t;if(typeof t=="number")return Math.abs(t);if(typeof t=="boolean")return t?1n:0n;if(t instanceof z)return gt([t.re,t.im]);if(ie(t)){const n=F(t.cls,"__abs__");if(n!==void 0)return U(n,t,[])}throw c("TypeError",`bad operand type for abs(): '${N(t)}'`)}),le("hash",e=>(k("hash",e,1,1),on(e[0]))),le("id",e=>(k("id",e,1,1),BigInt(Dn(e[0]))*16n+140000000000000n));const ui=e=>j(B(Xe.callable,[e],null));le("callable",e=>{k("callable",e,1,1);const t=e[0];return t instanceof Ce||t instanceof Ee||t instanceof nn||t instanceof it||t instanceof K||ie(t)&&F(t.cls,"__call__")!==void 0});function bl(e,t){if(e instanceof K)return!0;if(e instanceof E)return e.items.every(n=>bl(n,t));if(e instanceof vt)return!0;throw c("TypeError",`${t}() arg 2 must be a type, a tuple of types, or a union`)}le("isinstance",e=>{k("isinstance",e,2,2);const t=e[1];if(t instanceof K){if(t.meta&&t.meta.user){const r=F(t.meta,"__instancecheck__");if(r!==void 0)return j(U(r,t,[e[0]]))}return Tu(e[0],t)||t.virtual!==void 0&&t.virtual(e[0])}return bl(t,"isinstance"),(t instanceof E?t.items:t.args).some(r=>r===null?e[0]===null:B(Xe.isinstance,[e[0],r],null))}),le("issubclass",e=>{if(k("issubclass",e,2,2),!(e[0]instanceof K))throw c("TypeError","issubclass() arg 1 must be a class");if(bl(e[1],"issubclass"),e[1]instanceof K&&e[1].meta&&e[1].meta.user){const t=F(e[1].meta,"__subclasscheck__");if(t!==void 0)return j(U(t,e[1],[e[0]]))}return me(e[0],e[1])}),le("getattr",e=>{k("getattr",e,2,3);const t=Z(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${N(t)}'`);if(e.length<3)return Ye(e[0],t);try{return Ye(e[0],t)}catch(n){if(n instanceof fe&&nt(n,h.AttributeError))return e[2];throw n}}),le("setattr",e=>{k("setattr",e,3,3);const t=Z(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${N(t)}'`);return Js(e[0],t,e[2]),null}),le("hasattr",e=>{if(k("hasattr",e,2,2),typeof e[1]!="string")throw c("TypeError",`attribute name must be string, not '${N(e[1])}'`);return On(e[0],e[1])}),le("delattr",e=>(k("delattr",e,2,2),Ua(e[0],Me(e[1],"attribute name")),null));const hs={object:"class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook",int:"abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor",float:"abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc",complex:"abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv",str:"add contains getitem getnewargs iter len mod mul rmod rmul",list:"add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem",tuple:"add class_getitem contains getitem getnewargs iter len mul rmul",dict:"class_getitem contains delitem getitem ior iter len or reversed ror setitem",set:"and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor",frozenset:"and class_getitem contains iter len or rand ror rsub rxor sub xor",bytes:"add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul",bytearray:"add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem",range:"bool contains getitem iter len reversed",NoneType:"bool",NotImplementedType:"bool",ellipsis:"",slice:"",generator:"class_getitem del iter name next qualname",coroutine:"await class_getitem del name qualname",async_generator:"aiter anext class_getitem del name qualname",function:"annotate annotations builtins call closure code defaults dict get globals kwdefaults module name qualname type_params",builtin_function_or_method:"call module name qualname self text_signature",method:"call func get self",property:"delete get isabstractmethod name set set_name",staticmethod:"annotations call class_getitem dict func get isabstractmethod wrapped",classmethod:"annotations class_getitem dict func get isabstractmethod wrapped",dict_values:"iter len reversed",dict_keys:"and contains iter len or rand reversed ror rsub rxor sub xor",dict_items:"and contains iter len or rand reversed ror rsub rxor sub xor",enumerate:"class_getitem iter next",zip:"iter next setstate",map:"iter next setstate",filter:"iter next",reversed:"iter length_hint next setstate",GenericAlias:"args call getitem instancecheck iter mro_entries or origin parameters ror subclasscheck",UnionType:"args getitem mro_entries or origin parameters ror"},lr=e=>e instanceof be?e.v:e===null||typeof e!="object"||!e.cls?e:Array.isArray(e)?e.slice():e instanceof E?new E(e.items):e instanceof M?xn(e):e instanceof G?Lt(e,e.frozen):e instanceof v?new v(e.a,e.mut):e instanceof z?new z(e.re,e.im):e;for(const[e,t]of Object.entries({int:1n,float:1.5,complex:new z(0,1),str:"a",bytes:new v([1],!1),bytearray:new v([1],!0),list:[1n],tuple:new E([1n]),dict:new M,set:new G(!1),frozenset:new G(!0),range:new Oe(0n,1n,1n)})){const n=h[e];for(const r of new Set([...hs[e].split(" "),"eq","ne","lt","le","gt","ge","repr","hash"])){const s=`__${r}__`,i=!["getitem","contains","setitem","delitem"].includes(r);pr(n.d,s)||/^i(add|mul|or|and|sub|xor)$/.test(r)||Va(t,s)===null||(n.d[s]=oe(s,(o,a)=>{if(!o.length)throw c("TypeError",`unbound method ${e}.${s}() needs an argument`);if(!me(xe(o[0]),n))throw c("TypeError",`descriptor '${s}' requires a '${e}' object but received a '${N(o[0])}'`);return B(Va(lr(o[0]),s),o.slice(1).map(i?lr:l=>l),a)},!0))}pr(n.d,"__new__")&&e!=="bytearray"&&e!=="bytes"&&e!=="tuple"&&e!=="frozenset"&&(n.d.__format__=oe("__format__",r=>ri(r[1])===""?ce(r[0]):sr(lr(r[0]),ri(r[1])),!0))}h.str.d.__str__=oe("__str__",e=>Z(e[0]),!0),h.list.d.__imul__=oe("__imul__",e=>{const t=Te(e[1]);if(t===null)return H;const n=vi(e[0],t);e[0].length=0;for(const r of n)e[0].push(r);return e[0]},!0);for(const[e,t]of[["ior","|"],["iand","&"],["isub","-"],["ixor","^"]])h.set.d[`__${e}__`]=oe(`__${e}__`,n=>n[1]instanceof G?uu(t,n[0],n[1]):H,!0);function xl(e){const t=new M;return t.m=e.m,t.cls=h.mappingproxy,t.d=new se,t}_e("mappingproxy",[h.object],"object",e=>{if(k("mappingproxy",e,1,1),!(e[0]instanceof M))throw c("TypeError",`mappingproxy() argument must be a mapping, not ${N(e[0])}`);return xl(e[0])}),h.mappingproxy.final=!0;for(const e of["get","keys","values","items","copy","__getitem__","__contains__","__iter__","__len__","__eq__","__ne__","__or__","__reversed__"])pr(h.dict.d,e)&&(h.mappingproxy.d[e]=h.dict.d[e]);function Ic(e){const t=new Set;if(e instanceof Je)Object.keys(e.attrs).forEach(n=>t.add(n));else if(e instanceof K){for(const n of e.mro)Object.keys(n.d).forEach(r=>t.add(r));["__name__","__qualname__","__module__","__doc__","__mro__","__bases__","__dict__","__class__"].forEach(n=>t.add(n))}else{e!==null&&typeof e=="object"&&e.d&&Object.keys(e.d).forEach(r=>t.add(r));for(const r of xe(e).mro)if(Object.keys(r.d).forEach(s=>t.add(s)),!r.user&&hs[r.name]!==void 0)for(const s of hs[r.name].split(" "))t.add("__"+s+"__");const n=ho(e);n&&Object.keys(n).forEach(r=>t.add(r)),t.add("__class__")}return[...t].sort()}le("dir",e=>{if(k("dir",e,0,1),e.length){const t=e[0];if(ie(t)){const n=F(t.cls,"__dir__");if(n!==void 0)return te(U(n,t,[])).sort()}return Ic(t)}return Object.keys(b.frame&&b.frame.vars!==b.globals?b.frame.vars:b.globals).sort()}),le("globals",e=>(k("globals",e,0,0),tn(b.globals)));function Tc(){const e=b.frame;return e?e.map?e.map:e.f?us(e.vars):tn(e.vars):tn(b.globals)}le("locals",e=>(k("locals",e,0,0),Tc())),le("vars",e=>{if(k("vars",e,0,1),!e.length)return Tc();const t=e[0];if(t instanceof Je)return tn(t.attrs);if(t instanceof K)return xl(tn(t.d));if(t!==null&&typeof t=="object"&&t.d)return Pa(t);throw c("TypeError","vars() argument must have __dict__ attribute")});function Sc(e,t,n,r){let s=null,i;if(!t.length)throw c("TypeError",`${e} expected at least 1 argument, got 0`);if(n)for(const f in n)if(f==="key")s=n.key;else if(f==="default")i=n.default;else throw fn(e,f,["key","default"]);let o;if(t.length===1)o=Wi(t[0]);else{if(i!==void 0)throw c("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);o=t}if(!o.length){if(i!==void 0)return i;throw c("ValueError",`${e}() iterable argument is empty`)}let a=o[0],l=s!==null?B(s,[a],null):a;const u=typeof l=="bigint"||typeof l=="number";for(let f=1;f<o.length;f++){const _=o[f],d=s!==null?B(s,[_],null):_;(u&&(typeof d=="bigint"||typeof d=="number")?r===">"?d>l:d<l:gr(r,d,l))&&(a=_,l=d)}return a}le("max",(e,t)=>Sc("max",e,t,">")),le("min",(e,t)=>Sc("min",e,t,"<")),le("sorted",(e,t)=>{if(e.length!==1)throw c("TypeError",`sorted expected 1 argument, got ${e.length}`);const n=te(e[0]),[r,s]=lc("sort",[],t||X);return po(n,r,s),n}),le("sum",(e,t)=>{const[n,r]=ae("sum",e,t||X,["iterable","start"],1,1);let s=r===void 0?0n:r;if(typeof Z(s)=="string")throw c("TypeError","sum() can't sum strings [use ''.join(seq) instead]");if(s instanceof v)throw c("TypeError",`sum() can't sum ${s.mut?"bytearray":"bytes"} [use b''.join(seq) instead]`);const i=re(n);let o=null,a=0;for(let l=i();l!==T;l=i()){if(Se(),typeof s=="bigint"&&typeof l=="bigint"){s+=l;continue}if(o!==null){if(typeof l=="number"||(typeof l=="bigint"||typeof l=="boolean")&&Number.isFinite(Number(ne(l)))){const u=typeof l=="number"?l:Number(ne(l)),f=o+u;a+=Math.abs(o)>=Math.abs(u)?o-f+u:u-f+o,o=f;continue}s=a&&Number.isFinite(a)?o+a:o,o=null,a=0}s=He("+",s,l),typeof s=="number"&&(o=s,a=0)}return o!==null&&(s=a&&Number.isFinite(a)?o+a:o),s});function Wp(e){return Math.abs(e%1)===.5?2*Math.round(e/2):Math.round(e)}function Kp(e,t){if(!Number.isFinite(e)||e===0||t>320)return e;if(t<-320)return 0*e;let r=ds(Math.abs(e),t).toString();t>0?(r=r.padStart(t+1,"0"),r=r.slice(0,-t)+"."+r.slice(-t)):t<0&&(r+="0".repeat(-t));const s=parseFloat(r);if(!Number.isFinite(s))throw c("OverflowError","rounded value too large to represent");return e<0?-s:s}le("round",(e,t)=>{const[n,r]=ae("round",e,t||X,["number","ndigits"],1);if(ie(n)){const i=F(n.cls,"__round__");if(i!==void 0)return U(i,n,r===void 0?[]:[r])}if(!ye(n))throw c("TypeError",`type ${N(n)} doesn't define __round__ method`);if(r==null){if(ge(n))return ne(n);if(!Number.isFinite(n))throw c(Number.isNaN(n)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(n)?"NaN":"infinity"} to integer`);return BigInt(Wp(n))}const s=he(r);if(ge(n)){const i=ne(n);if(s>=0)return i;const o=10n**BigInt(-s),a=Oi(i,o),l=2n*(i-a*o);return(l>o||l===o&&a%2n!==0n?a+1n:a)*o}return Kp(n,s)});function Hp(e,t){let[n,r]=[$i(e,t),t],[s,i]=[1n,0n];for(;r!==0n;){const o=n/r;[n,r]=[r,n-o*r],[s,i]=[i,s-o*i]}if(n!==1n&&n!==-1n)throw c("ValueError","base is not invertible for the given modulus");return $i(n===1n?s:-s,t)}function Yp(e,t,n){if(n===0n)throw c("ValueError","pow() 3rd argument cannot be 0");const r=n<0n,s=r?-n:n;t<0n&&(e=Hp(e,s),t=-t);let i=1n%s;for(e=$i(e,s);t>0n;)t&1n&&(i=i*e%s),e=e*e%s,t>>=1n;return r&&i!==0n?i-s:i}function Xp(e,t,n){const r=u=>ie(u)&&(F(u.cls,"__pow__")!==void 0||F(u.cls,"__rpow__")!==void 0),s=u=>r(u)?"class":ge(Z(u))?"int":typeof Z(u)=="number"?"float":Z(u)instanceof z?"complex":"",i=(u,f,_)=>{const d=r(u)?F(u.cls,f):void 0;return d===void 0?H:U(d,u,_)},o=xe(e),a=xe(t),l=[s(e),o===a?"":s(t),s(n)];l[1]&&l[1]!==l[0]&&me(a,o)&&l.unshift(l.splice(1,1)[0]);for(let u=0;u<3;u++){const f=l[u];let _=H;if(!(!f||l.indexOf(f)<u)){if(f==="float")throw c("TypeError","pow() 3rd argument not allowed unless all arguments are integers");if(f==="complex")throw c("ValueError","complex modulo");if(f==="int"){const d=[e,t,n].map(Z);if(d.every(ge))return Yp(...d.map(ne))}else if(u===2)N(n)==="decimal.Decimal"&&ge(Z(e))&&(_=i(B(n.cls,[e]),"__pow__",[t,n]));else{const d=o!==a&&ie(e)&&ie(t)&&me(a,o)&&F(a,"__rpow__")!==F(o,"__rpow__");d&&(_=i(t,"__rpow__",[e,n])),_===H&&(_=i(e,"__pow__",[t,n])),_===H&&!d&&o!==a&&(_=i(t,"__rpow__",[e,n]))}if(_!==H)return _}}throw c("TypeError",`unsupported operand type(s) for ** or pow(): '${N(e)}', '${N(t)}', '${N(n)}'`)}le("pow",(e,t)=>{const[n,r,s]=ae("pow",e,t||X,["base","exp","mod"],2);return s!=null?Xp(n,r,s):He("**",n,r)}),le("divmod",e=>{k("divmod",e,2,2);const[t,n]=e;if(ie(t)||ie(n)){const r=ie(t)?F(t.cls,"__divmod__"):void 0;if(r!==void 0){const i=U(r,t,[n]);if(i!==H)return i}const s=ie(n)?F(n.cls,"__rdivmod__"):void 0;if(s!==void 0){const i=U(s,n,[t]);if(i!==H)return i}}if(!ye(t)||!ye(n))throw c("TypeError",`unsupported operand type(s) for divmod(): '${N(t)}' and '${N(n)}'`);return new E([He("//",t,n),He("%",t,n)])}),le("chr",e=>{k("chr",e,1,1);const t=Te(e[0]);if(t===null)throw c("TypeError",`'${N(e[0])}' object cannot be interpreted as an integer`);if(t<0n||t>0x10ffffn)throw c("ValueError","chr() arg not in range(0x110000)");return String.fromCodePoint(Number(t))}),le("ord",e=>{k("ord",e,1,1);const t=e[0];if(typeof t=="string"){const n=qe(t);if(n!==1)throw c("TypeError",`ord() expected a character, but string of length ${n} found`);return BigInt(t.codePointAt(0))}if(t instanceof v){if(t.a.length!==1)throw c("TypeError",`ord() expected a character, but string of length ${t.a.length} found`);return BigInt(t.a[0])}throw c("TypeError",`ord() expected string of length 1, but ${N(t)} found`)}),le("any",e=>{k("any",e,1,1);const t=re(e[0]);for(let n=t();n!==T;n=t())if(Se(),j(n))return!0;return!1}),le("all",e=>{k("all",e,1,1);const t=re(e[0]);for(let n=t();n!==T;n=t())if(Se(),!j(n))return!1;return!0}),le("iter",e=>{if(k("iter",e,1,2),e.length===2){const t=e[0],n=e[1];if(!ui(t))throw c("TypeError","iter(v, w): v must be callable");let r=!1;return new Fe(()=>{if(r)return T;const s=B(t,[],null);return tt(s,n)?(r=!0,T):s},"callable_iterator")}return Ga(e[0])}),le("next",e=>(k("next",e,1,2),Vu(e[0],e.length>1?e[1]:void 0))),le("aiter",e=>(k("aiter",e,1,1),Ie(e[0],"__aiter__",[],null))),le("anext",e=>(k("anext",e,1,2),Ie(e[0],"__anext__",[],null)));for(const[e,t,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])le(e,r=>{k(e,r,1,1);const s=Te(r[0]);if(s===null)throw c("TypeError",`'${N(r[0])}' object cannot be interpreted as an integer`);return(s<0n?"-":"")+n+sn(s).toString(t)});function bo(e){const t=e.length?e[0]:null,n=c("SystemExit",t===null?"":ce(t));throw n.args=e.length?[t]:[],n}le("exit",e=>bo(e)),le("quit",e=>bo(e)),le("breakpoint",()=>null),le("help",e=>(Jn(e.length?`Help on ${N(e[0])}: ${e[0]instanceof Ce&&e[0].doc?e[0].doc:"no help here, try the real Python!"}
`:`Type help(object) for help about object.
`),null)),le("copyright",()=>(Jn(`Copyright (c) 2001 Python Software Foundation.
`),null)),le("credits",()=>(Jn(`Thanks to the Python community!
`),null)),le("license",()=>(Jn(`See https://www.python.org/psf/license/
`),null)),le("__import__",(e,t)=>{k("__import__",e,1,5);const n=Me(e[0],"__import__() argument 1"),r=hn(n,b.line),s=e.length>3?e[3]:t&&t.fromlist;return s&&j(s)?r:hn(n.split(".")[0],b.line)}),le("__build_class__",()=>{throw c("TypeError","__build_class__ is not available")});class Ac{constructor(t,n,r){this.body=t,this.src=n,this.mode=r}typ(){return h.code||Vo("code")}}function El(e,t){if(e instanceof Ac)return e;if(e instanceof v&&(e=si(e.a)),typeof e!="string")throw c("TypeError",`${t}() arg 1 must be a string, bytes or code object`);const n=t==="eval"?e.replace(ar,""):e;if(t==="eval"&&!n)throw c("SyntaxError","invalid syntax — there is no expression");const r=Ws(t==="eval"?n+`
`:n),s=new is(r);let i;return t==="eval"?i=[{k:"Return",value:Zf(n,b.line),line:b.line}]:i=s.parseProgram(),new Ac(ka(i,!0),e,t)}function Oc(e,t,n){const r=b.globals,s=b.frame,i=b.line;let o=b.globals,a=b.frame?b.frame.f?Object.assign(new se,b.frame.vars):b.frame.vars:b.globals,l=null,u=null;if(t!=null){if(!(t instanceof M))throw c("TypeError",`globals must be a dict, not ${N(t)}`);if(l=t,o=t.ns||new se,!t.ns)for(const[_,d]of t.m.values())typeof _=="string"&&(o[_]=d);a=o}if(n!=null&&(u=n,a=n instanceof M&&n.ns?n.ns:new se,!(n instanceof M&&n.ns)))for(const[_,d]of n.m.values())typeof _=="string"&&(a[_]=d);const f=Wt(a,b.frame&&!l?b.frame.parent:null,!1,b.frame&&!l?b.frame.f:null);b.globals=o;try{return dt(e.body,f)===ot?f.ret:null}finally{if(b.globals=r,b.frame=s,b.line=i,l&&!l.ns)for(const _ in o)Ne(l,_,o[_]);if(u&&!(u instanceof M&&u.ns))for(const _ in a)yt(u,_,a[_])}}le("eval",(e,t)=>{const[n,r,s]=ae("eval",e,t||X,["source","globals","locals"],1,1);return Oc(El(n,"eval"),r,s)}),le("exec",(e,t)=>{const[n,r,s]=ae("exec",e,t||X,["source","globals","locals"],1,1);return Oc(El(n,"exec"),r,s),null}),le("compile",(e,t)=>{const[n,,r]=ae("compile",e,t||X,["source","filename","mode","flags","dont_inherit","optimize"],3);if(r!=="exec"&&r!=="eval"&&r!=="single")throw c("ValueError","compile() mode must be 'exec', 'eval' or 'single'");return El(n,r==="eval"?"eval":"exec")});let qr=null,gs=null,fr=null;le("open",(e,t)=>{const[n,r,,s]=ae("open",e,t||X,["file","mode","buffering","encoding","errors","newline","closefd","opener"],1),i=r===void 0?"r":Me(r,"open() argument mode");if(ge(n)||n==="/dev/stdin"){if(ne(n==="/dev/stdin"?0n:n)===0n)return i.includes("b")?fr.attrs.buffer:fr;if(ne(n)===1n)return qr;if(ne(n)===2n)return gs;throw c("OSError","[Errno 9] Bad file descriptor")}const o=typeof n=="string"?n:ce(n);return tm(o,i,s)});for(const e in h)dl(h[e]),$c(h[e]);function $c(e){for(const t in e.d){let n=e.d[t];(n instanceof Tt||n instanceof Ge)&&(n=n.f),n instanceof Ee&&!n.of&&(n.of=e.name+".")}}function st(e,t,n,r,s){const i=new K(e,r||[h.object]);i.mro=Zt(i),i.module=t,i.user=!0,i.layout=Su(i.bases);for(const o in n){const a=n[o];i.d[o]=typeof a=="function"?oe(o,a):a}return/^(deque|defaultdict|Pattern|Match|KeyWrapper)$/.test(e)&&(i.slots=new Set),(i.slots||/^(OrderedDict|partial|SimpleNamespace|TypeVar|TypeAliasType|TextIOWrapper|BufferedReader|StringIO|BytesIO)$/.test(e))&&(i.tp=t+"."+e),dl(i,s?wc(s):null),$c(i),i}const en=(e,t)=>Object.assign(new ue(e),t),Le=(e,t,n)=>new bt(de(e,r=>t(r[0])),n?de(e,r=>(n(r[0],r[1]),null)):null,null,null);function Zp(){const e=b.lines;let t="";for(let n=b.lineIdx;n<e.length;n++)t+=(n===b.lineIdx&&b.col?e[n].slice(b.col):e[n])+`
`;return t}function vc(e){if(e==null||e<0){const n=Zp();return b.lineIdx=b.lines.length,b.col=0,n}let t="";for(;t.length<e&&b.lineIdx<b.lines.length;){const n=b.lines[b.lineIdx].slice(b.col)+`
`,r=n.slice(0,e-t.length);t+=r,r.length===n.length?(b.lineIdx++,b.col=0):b.col+=r.length}return t}function ys(e=-1){if(b.lineIdx>=b.lines.length)return"";const t=b.lines[b.lineIdx].slice(b.col)+`
`;return e>=0&&e<t.length?(b.col+=e,t.slice(0,e)):(b.lineIdx++,b.col=0,t)}function Nl(e,t){const n=[];let r=0;for(let s=e();s&&(n.push(s),r+=s.length,!(t>0&&r>=t));s=e());return n}const xo=e=>{if(e!=null&&Te(e)===null)throw c("TypeError",`argument should be integer or None, not '${N(e)}'`);return ci(e)},Eo=e=>new v(_o(e,"utf-8","replace"),!1),ci=e=>e==null?-1:he(e),No=st("TextIOWrapper","_io",{read:e=>e[0].kind==="in"?vc(xo(e[1])):ko(),readline:e=>e[0].kind==="in"?ys(e[1]===void 0?-1:he(e[1])):ko(),readlines:e=>(e[0].kind!=="in"&&ko(),Nl(()=>ys(),ci(e[1]))),write:e=>{if(e[0].kind==="in")throw c("UnsupportedOperation","not writable");if(typeof e[1]!="string")throw c("TypeError",`write() argument must be str, not ${$n(e[1])}`);return e[0].kind==="err"?b.errOut.push(e[1]):Jn(e[1]),BigInt(qe(e[1]))},writelines:e=>{for(const t of te(e[1]))Ie(e[0],"write",[t],null);return null},flush:()=>null,close:()=>null,fileno:e=>e[0].kind==="in"?0n:e[0].kind==="out"?1n:2n,isatty:()=>!1,readable:e=>e[0].kind==="in",writable:e=>e[0].kind!=="in",__iter__:e=>e[0],__next__:e=>{e[0].kind!=="in"&&ko();const t=ys();if(!t)throw ls(null);return t},__enter__:e=>e[0],__exit__:()=>!1,__repr__:e=>`<_io.TextIOWrapper name='<${e[0].kind==="in"?"stdin":e[0].kind==="out"?"stdout":"stderr"}>' mode='${e[0].kind==="in"?"r":"w"}' encoding='utf-8'>`,name:Le("name",e=>`<${e.kind==="in"?"stdin":e.kind==="out"?"stdout":"stderr"}>`),encoding:Le("encoding",()=>"utf-8"),closed:Le("closed",()=>!1)});function ko(){throw c("UnsupportedOperation","not readable")}const kl=st("BufferedReader","_io",{read:e=>{const t=vc(ci(e[1]));return Eo(t)},readline:e=>Eo(ys(ci(e[1]))),readlines:e=>Nl(()=>ys(),ci(e[1])).map(Eo),write:e=>{const t=rr(e[1]),n=si(t,"utf-8","replace");return e[0].kind==="err"?b.errOut.push(n):Jn(n),BigInt(t.length)},flush:()=>null,__iter__:e=>e[0],__next__:()=>{const e=ys();if(!e)throw ls(null);return Eo(e)}});fr=en(No,{kind:"in"}),qr=en(No,{kind:"out"}),gs=en(No,{kind:"err"}),fr.attrs={buffer:en(kl,{kind:"in"})},fr.d.buffer=fr.attrs.buffer,qr.d.buffer=en(kl,{kind:"out"}),gs.d.buffer=en(kl,{kind:"err"});const Jp="0 close flush getvalue readable writable seekable tell isatty fileno detach,1 write writelines,0-1 read readline readlines truncate,1-2 seek";function Io(e,t,n,r){const s=f=>n?mn(f,!1):f,i=(f,_)=>{if(f.closed)throw c("ValueError",`I/O operation on closed file${r||n||_?".":""}`)},o=(f,_)=>{const d=f.buf.slice(f.pos,_);return f.pos+=d.length,d},a=(f,_)=>{const d=f.buf.indexOf(`
`,f.pos),g=d<0?f.buf.length:d+1;return o(f,_>=0?Math.min(g,f.pos+_):g)},l=(f,_)=>f.universal?_.replace(/\r\n?/g,`
`):_;return st(e,t,{__init__:(f,_)=>{const[d,g]=ae(e,f.slice(1),_||X,n?["initial_bytes"]:["initial_value","newline"]),x=f[0];if(g!=null&&typeof g!="string")throw c("TypeError",`StringIO() argument 2 must be str or None, not ${N(g)}`);if(g!=null&&!["",`
`,"\r",`\r
`].includes(g))throw c("ValueError",`illegal newline value: ${at(g)}`);if(d!=null&&!n&&typeof d!="string")throw c("TypeError",`initial_value must be str or None, not ${N(d)}`);if(n&&d!==void 0&&d!==null&&!(d instanceof v))throw c("TypeError",`a bytes-like object is required, not '${N(d)}'`);return x.universal=g===null,x.buf=d==null?"":n?Pe(d.a):l(x,d),x.pos=0,x.closed=!1,x.mode="r+",null},read:f=>{const _=f[0],d=xo(f[1]);return i(_),s(o(_,d<0?_.buf.length:_.pos+d))},readline:f=>{const _=xo(f[1]);return i(f[0]),s(a(f[0],_))},readlines:f=>{const _=xo(f[1]);return i(f[0]),Nl(()=>a(f[0],-1),_).map(s)},write:f=>{const _=f[0];if(!n&&typeof f[1]!="string")throw c("TypeError",r?`write() argument must be str, not ${$n(f[1])}`:`string argument expected, got '${N(f[1])}'`);if(n&&!(f[1]instanceof v))throw c("TypeError",`a bytes-like object is required, not '${N(f[1])}'`);if(i(_),_.mode==="r")throw c("UnsupportedOperation",r&&n?"write":"not writable");const d=n?Pe(f[1].a):l(_,f[1]);return _.mode==="a"&&(_.pos=_.buf.length),d&&(_.buf=_.buf.slice(0,_.pos).padEnd(_.pos,"\0")+d+_.buf.slice(_.pos+d.length)),_.pos+=d.length,_.file&&b.files.set(_.file,_.buf),BigInt(n?d.length:qe(f[1]))},writelines:f=>{i(f[0]);const _=re(f[1]);for(let d=_();d!==T;d=_())Ie(f[0],"write",[d],null);return null},getvalue:f=>(i(f[0]),s(f[0].buf)),seek:f=>{const _=f[0],d=he(f[1]),g=f.length>2?he(f[2]):0;if(i(_),g<0||g>2)throw c("ValueError",`invalid whence (${g}, should be 0, 1 or 2)`.replace("i",n?"i":"I"));if(g&&d&&!n)throw r?c("UnsupportedOperation",`can't do nonzero ${g===1?"cur":"end"}-relative seeks`):c("OSError","Can't do nonzero cur-relative seeks");if(!g&&d<0)throw c("ValueError",n?`negative seek value ${d}`:r?`negative seek position ${d}`:`Negative seek position ${d}`);return _.pos=Math.max(0,d+(g===2?_.buf.length:g===1?_.pos:0)),BigInt(_.pos)},tell:f=>(i(f[0]),BigInt(f[0].pos)),truncate:f=>{const _=f[0];i(_);const d=f.length>1&&f[1]!==null?he(f[1]):_.pos;if(d<0)throw c("ValueError",n?`negative size value ${d}`:`Negative size value ${d}`);return _.buf=_.buf.slice(0,d),_.file&&b.files.set(_.file,_.buf),BigInt(d)},close:f=>(f[0].closed=!0,null),flush:f=>(r&&i(f[0]),null),readable:f=>(i(f[0]),!r||f[0].mode==="r"||f[0].mode==="r+"),writable:f=>(i(f[0]),f[0].mode!=="r"),seekable:f=>(i(f[0]),!0),isatty:f=>(i(f[0],!0),!1),fileno:()=>{throw c("UnsupportedOperation","fileno")},detach:()=>{throw c("UnsupportedOperation","detach")},__iter__:f=>(i(f[0],!0),f[0]),__next__:f=>{i(f[0]);const _=a(f[0],-1);if(!_)throw ls(null);return s(_)},__enter__:f=>(i(f[0],!0),f[0]),__exit__:f=>(f[0].closed=!0,!1),closed:Le("closed",f=>f.closed),...r?{name:Le("name",f=>f.name),mode:Le("mode",f=>f.mode),encoding:Le("encoding",()=>"utf-8")}:n?{}:{encoding:Le("encoding",()=>null),newlines:Le("newlines",()=>null)}},null,Jp)}const Qp=Io("TextIOWrapper","_io",!1,!0),em=Io("BufferedReader","_io",!0,!0);function tm(e,t,n){const r=/^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(t.replace(/(.)(?=.*\1)/g,""));if(!r)throw c("ValueError",`invalid mode: '${t}'`);const s=r[1],i=!!r[3];if(b.files.has(e)){if(s==="x")throw c("FileExistsError",`[Errno 17] File exists: ${at(e)}`)}else if(s==="r"){const a=c("FileNotFoundError",`[Errno 2] No such file or directory: ${at(e)}`);throw a.args=[2n,"No such file or directory"],a}(s==="w"||s==="x")&&b.files.set(e,""),s==="a"&&!b.files.has(e)&&b.files.set(e,"");const o=new ue(i?em:Qp);return o.buf=b.files.get(e),o.pos=s==="a"?o.buf.length:0,o.closed=!1,o.name=e,o.mode=s==="r"&&!r[2]&&!r[5]?"r":s,o.file=e,o}function nm(){const e=new se,t=(n,r)=>de(n,r);return Object.assign(e,{stdin:fr,stdout:qr,stderr:gs,__stdin__:fr,__stdout__:qr,__stderr__:gs,argv:[""],maxsize:9223372036854775807n,maxunicode:1114111n,byteorder:"little",platform:"linux",version:"3.14.0 (main) [PyMini]",hexversion:0x30e00f0n,executable:"/usr/bin/python3",path:[""],prefix:"/usr",implementation:new Je("implementation",Object.assign(new se,{name:"cpython",version:new E([3n,14n,0n,"final",0n])})),version_info:new E([3n,14n,0n,"final",0n]),float_info:new Je("float_info",Object.assign(new se,{max:Number.MAX_VALUE,min:22250738585072014e-324,epsilon:Number.EPSILON,dig:15n,mant_dig:53n,max_exp:1024n,min_exp:-1021n,max_10_exp:308n,min_10_exp:-307n,radix:2n,rounds:1n})),int_info:new Je("int_info",Object.assign(new se,{bits_per_digit:30n,sizeof_digit:4n,default_max_str_digits:4300n,str_digits_check_threshold:640n})),modules:tn(b.modules),builtin_module_names:new E(Object.keys(ws).sort()),exit:t("exit",n=>bo(n)),setrecursionlimit:t("setrecursionlimit",n=>{k("sys.setrecursionlimit",n,1,1);const r=Te(n[0]);if(r===null)throw c("TypeError","'"+N(n[0])+"' object cannot be interpreted as an integer");if(r>2147483647n||r<-2147483648n)throw c("OverflowError","Python int too large to convert to C int");if(r<1n)throw c("ValueError","recursion limit must be greater or equal than 1");if(r<=BigInt(b.depth+1))throw c("RecursionError",`cannot set the recursion limit to ${r} at the recursion depth ${b.depth+1}: the limit is too low`);return b.recLimit=r>1000000n?1e6:Number(r),null}),getrecursionlimit:t("getrecursionlimit",n=>(k("sys.getrecursionlimit",n,0,0),BigInt(b.recLimit))),set_int_max_str_digits:t("set_int_max_str_digits",(n,r)=>{const s=he(ae("set_int_max_str_digits",n,r||X,["maxdigits"],1)[0]);if(s!==0&&s<640)throw c("ValueError","maxdigits must be >= 640 or 0 for unlimited");return b.maxDigits=s,null}),get_int_max_str_digits:t("get_int_max_str_digits",n=>(k("sys.get_int_max_str_digits",n,0,0),BigInt(b.maxDigits))),getsizeof:t("getsizeof",Y("getsizeof(object, default=)",n=>{const r=n[0];return typeof r=="bigint"?BigInt(28+4*Math.max(0,Math.ceil(Vt(r)/30)-1)):typeof r=="string"?BigInt(41+qe(r)):Array.isArray(r)?BigInt(56+8*r.length):64n})),exc_info:t("exc_info",n=>{k("sys.exc_info",n,0,0);const r=b.excStack[b.excStack.length-1];if(!r)return new E([null,null,null]);const s=un(r);return new E([s.cls,s,null])}),exception:t("exception",()=>{const n=b.excStack[b.excStack.length-1];return n?un(n):null}),intern:t("intern",n=>(k("sys.intern",n,1,1),Me(n[0],"intern() argument"))),getdefaultencoding:t("getdefaultencoding",()=>"utf-8"),is_finalizing:t("is_finalizing",()=>!1),flags:new Je("flags",Object.assign(new se,{optimize:0n,debug:0n,utf8_mode:1n}))}),e}const ws=Object.create(null),et=Object.create(null),Mc=Object.create(null);function Ze(e,t){ws[e]=()=>{const n=new se;return n.__name__=e,t(n),n}}function hn(e,t){const n=b.modules[e];if(n)return n;let r;const s=e.lastIndexOf(".");if(s>0&&(hn(e.slice(0,s),t),b.modules[e]))return b.modules[e];if(ws[e])r=new Je(e,ws[e]()),b.modules[e]=r;else if(et[e]!==void 0)r=sm(e);else{const i=c("ModuleNotFoundError",`No module named '${e}'`,t);throw i.about={name:e},i}return s>0&&(hn(e.slice(0,s),t).attrs[e.slice(s+1)]=r),r}function Il(e,t){if(!(e===null||typeof e!="object"||t.has(e))){if(t.add(e),Array.isArray(e)){for(const n of e)Il(n,t);return}typeof e.line=="number"&&(e.line=0);for(const n in e)n!=="v"&&n!=="scope"&&Il(e[n],t)}}const rm={datetime:["date","datetime","time","timedelta","timezone","tzinfo"],decimal:["Decimal","Context"]};function sm(e){let t=Mc[e];if(!t){const l=new is(Ws(et[e])).parseProgram();Il(l,new Set),t=ka(l,!1),Mc[e]=t}const n=new se;n.__name__=e;const r=new Je(e,n);b.modules[e]=r;const s=b.globals,i=b.frame,o=b.line;b.globals=n;const a=Wt(n,null,!1,null);b.frame=a;try{dt(t,a);for(const l of rm[e]||[])n[l].tp=e+"."+l}catch(l){throw delete b.modules[e],l}finally{b.globals=s,b.frame=i,b.line=o}return r}function Tl(e){try{return ka(new is(Ws(String(e))).parseProgram(),!1)}catch(t){throw t instanceof fe?t:t instanceof RangeError?c("SyntaxError","too many nested parentheses",0):c("SyntaxError","this program is too complicated to read",0)}}function Cc(e,t){qn=!1;const n=String(e).replace(/\r\n?/g,`
`).split(`
`);return n.length&&n[n.length-1]===""&&n.pop(),{lines:n,lineIdx:0,col:0,out:[],outLen:0,errOut:[],steps:0,depth:0,line:0,usedPrompt:!1,maxSteps:t.maxSteps||12e6,maxMs:t.maxMs||2e3,t0:St(),globals:new se,modules:Object.create(null),maxDigits:4300,recLimit:1e3,excStack:[],frame:null,body:null,files:new Map}}function Fc(e){const t=e.globals;t.__name__="__main__",t.__doc__=null,t.__builtins__=new Je("builtins",Xe),e.modules.sys=new Je("sys",nm());const n=Wt(t,null,!1,null);return e.frame=n,n}function Dc(e,t){if(e instanceof Yr)return{status:"tle",error:null};if(e instanceof Uo)return{status:"ole",error:null};const n=Kt(e);if(!n)return{status:"re",error:{type:"InternalError",msg:String(e&&e.message||e),line:t.line}};const r=Or(n);if(me(r,h.SystemExit)){const i=n.exc?n.exc.args.items:n.args||[],o=i.length?i[0]:null;return o===null||o===0n||o===!1?{status:"ok",error:null}:(ge(o)||t.errOut.push(ce(o)+`
`),{status:"re",error:{type:"SystemExit",msg:ce(o),line:n.line||t.line}})}let s;try{s=Da(n)+ru(n)}catch{s=""}return{status:"re",error:{type:r.name,msg:s,line:n.line||t.line,value:me(r,h.ValueError)}}}function qc(e,t,n={}){const r=Cc(t,n),s=b;b=r;let i={status:"ok",error:null};try{dt(e,Fc(r))}catch(o){i=Dc(o,r)}finally{b=s}return{status:i.status,stdout:r.out.join(""),stderr:r.errOut.join(""),error:i.error,steps:r.steps,ms:St()-r.t0,usedPrompt:r.usedPrompt,inputLeft:r.lines.length-r.lineIdx,deep:!!r.deep}}const _i=new Map;function im(e,t,n){let r=_i.get(e);if(!r)try{r=Tl(e),_i.size>5&&_i.delete(_i.keys().next().value),_i.set(e,r)}catch(s){return{status:"ce",stdout:"",stderr:"",error:{type:s.pyType||"SyntaxError",msg:s.message,line:s.line||0},steps:0,ms:0}}return qc(r,t,n)}const Q=(e,t)=>{if(typeof e=="number")return e;if(typeof e=="bigint"||typeof e=="boolean")return mt(e);if(ie(e)){const n=F(e.cls,"__float__");if(n!==void 0)return mt(U(n,e,[]));if(e instanceof be&&ye(e.v))return mt(e.v);const r=F(e.cls,"__index__");if(r!==void 0)return mt(U(r,e,[]))}throw c("TypeError",`must be real number, not ${N(e)}`)},ur=e=>{const t=Te(e);if(t===null)throw c("TypeError",`'${N(e)}' object cannot be interpreted as an integer`);return t};function To(e){if(e<0n)throw c("ValueError","isqrt() argument must be nonnegative");if(e<2n)return e;if(e<4503599627370496n){let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return n}let t=1n<<BigInt(Math.ceil(Vt(e)/2));for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function So(e,t){if(t-e<16n){let r=1n;for(let s=e;s<=t;s++)r*=s;return r}const n=e+t>>1n;return So(e,n)*So(n+1n,t)}function Ao(e,t){if(ge(e)){const r=ne(e),s=Number(r);if(r<=0n)throw c("ValueError","expected a positive input");if(s!==1/0)return t(s);const i=Vt(r),o=BigInt(i-64),a=r>>o;return t(Number(a<<o===r?a:a|1n)/18446744073709552e3)+t(2)*i}const n=Q(e);if(n<=0)throw c("ValueError",`expected a positive input, got ${Rn(n)}`);return Number.isNaN(n)?n:t(n)}function om(e){const t=[];let n=0,r=0;for(const o of e){const a=Q(o);let l=a,u=0;for(let f of t){if(Math.abs(l)<Math.abs(f)){const g=l;l=f,f=g}const _=l+f,d=f-(_-l);d&&(t[u++]=d),l=_}if(t.length=u,Number.isFinite(l)){l&&t.push(l);continue}if(Number.isFinite(a))throw c("OverflowError","intermediate overflow in fsum");Number.isNaN(a)||(r+=a),n+=a,t.length=0}if(n)return n;if(Number.isNaN(n)){if(Number.isNaN(r))throw c("ValueError","-inf + inf in fsum");return NaN}let s=t.length,i=0;if(s>0){i=t[--s];let o=0;for(;s>0;){const a=i,l=t[--s];i=a+l;const u=i-a;if(o=l-u,o)break}if(s>0&&(o<0&&t[s-1]<0||o>0&&t[s-1]>0)){const a=o*2,l=i+a,u=l-i;a===u&&(i=l)}}return i}Ze("math",e=>{const t=(i,o)=>{e[i]=de(i,o),e[i].of="math."},n=()=>c("ValueError","math domain error"),r=()=>c("OverflowError","math range error");Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN});const s=(i,o,a)=>{for(const l in i)t(l,u=>{k("math."+l,u,1,1);const f=Q(u[0]);if(Number.isNaN(f))return f;if(o&&!o(f))throw c("ValueError",`expected ${a}, got ${Rn(f)}`);const _=i[l](f);if(!Number.isFinite(_)&&Number.isFinite(f))throw r();return _})};s({sqrt:Math.sqrt},i=>i>=0,"a nonnegative input"),s({sin:kn,cos:Xn,tan:qf},Number.isFinite,"a finite input"),s({asin:W_,acos:K_},i=>i>=-1&&i<=1,"a number in range from -1 up to 1"),s({acosh:Y_},i=>i>=1,"argument value not less than 1"),s({atanh:X_},i=>i>-1&&i<1,"a number between -1 and 1"),s({log1p:ha},i=>i>-1,"argument value > -1"),s({gamma:Z_},i=>i>0||!Number.isInteger(i)&&i!==-1/0,"a noninteger or positive integer"),s({lgamma:J_},i=>i>0||!Number.isInteger(i),"a noninteger or positive integer"),s({exp:Nn,exp2:i=>2**i,expm1:z_,atan:H_,sinh:Gs,cosh:ss,tanh:Rf,asinh:Yi,cbrt:ya,erf:Q_,erfc:ed}),t("isqrt",i=>(k("math.isqrt",i,1,1),To(ur(i[0]))));for(const[i,o,a]of[["floor",Math.floor,"__floor__"],["ceil",Math.ceil,"__ceil__"],["trunc",Math.trunc,"__trunc__"]])t(i,l=>{k("math."+i,l,1,1);const u=l[0];if(ge(u))return ne(u);if(ie(u)){const _=F(u.cls,a);if(_!==void 0)return U(_,u,[])}if(i==="trunc"&&!ye(u)&&!ie(u))throw c("TypeError",`type ${N(u)} doesn't define __trunc__ method`);const f=Q(u);if(Number.isNaN(f))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(f))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(o(f))});t("fabs",i=>(k("math.fabs",i,1,1),Math.abs(Q(i[0])))),t("gcd",i=>{let o=0n;for(const a of i){let l=sn(ur(a)),u=o;for(;u;)[l,u]=[u,l%u];o=l}return o}),t("lcm",i=>{let o=1n;for(const a of i){const l=sn(ur(a));if(o===0n||l===0n){o=0n;continue}let u=o,f=l;for(;f;)[u,f]=[f,u%f];o=o/u*l}return o}),t("pow",i=>{k("pow",i,2,2);const o=Q(i[0]),a=Q(i[1]);if(o===0&&a<0&&Number.isFinite(a)||o<0&&Number.isFinite(o)&&!Number.isInteger(a)&&Number.isFinite(a))throw n();const l=In(o,a);if(!Number.isFinite(l)&&Number.isFinite(o)&&Number.isFinite(a))throw r();return l}),t("log",i=>{k("log",i,1,2);const o=Ao(i[0],ut);if(i.length<2)return o;const a=Ao(i[1],ut);if(a===0)throw c("ZeroDivisionError","division by zero");return o/a}),t("log2",i=>(k("math.log2",i,1,1),Ao(i[0],B_))),t("log10",i=>(k("math.log10",i,1,1),Ao(i[0],P_))),t("atan2",i=>(k("atan2",i,2,2),xt(Q(i[0]),Q(i[1])))),t("hypot",i=>gt(i.map(o=>Q(o)))),t("dist",i=>{k("dist",i,2,2);const o=te(i[0]),a=te(i[1]);if(o.length!==a.length)throw c("ValueError","both points must have the same number of dimensions");return gt(o.map((l,u)=>Q(l)-Q(a[u])))}),t("degrees",i=>Q(i[0])*(180/Math.PI)),t("radians",i=>Q(i[0])*(Math.PI/180)),t("factorial",i=>{if(k("math.factorial",i,1,1),typeof i[0]=="number")throw c("TypeError","'float' object cannot be interpreted as an integer");const o=ur(i[0]);if(o<0n)throw c("ValueError","factorial() not defined for negative values");if(o>300000n)throw c("MemoryError","that factorial is too gigantic");return o<2n?1n:So(2n,o)}),t("comb",i=>{k("comb",i,2,2);const o=ur(i[0]);let a=ur(i[1]);if(o<0n)throw c("ValueError","n must be a non-negative integer");if(a<0n)throw c("ValueError","k must be a non-negative integer");if(a>o)return 0n;if(a>o-a&&(a=o-a),a>200000n)throw c("MemoryError","that number is too gigantic");let l=1n;for(let u=0n;u<a;u++)l=l*(o-u)/(u+1n);return l}),t("perm",i=>{k("perm",i,1,2);const o=ur(i[0]),a=i.length<2||i[1]===null,l=a?o:ur(i[1]);if(a&&o<0n)throw c("ValueError","factorial() not defined for negative values");if(o<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>o)return 0n;if(l>300000n)throw c("MemoryError","that number is too gigantic");return l===0n?1n:So(o-l+1n,o)}),t("prod",(i,o)=>{fo("prod",i,1,2);const a=i[0],{start:l}=Lr("prod",o,["start"]);let u=l===void 0?1n:l;const f=re(a);for(let _=f();_!==T;_=f())Se(),u=He("*",u,_);return u}),t("fsum",i=>(k("math.fsum",i,1,1),om(te(i[0])))),t("sumprod",i=>{k("sumprod",i,2,2);const o=te(i[0]),a=te(i[1]);let l=0n,u=0;if(o.length!==a.length)throw c("ValueError","Inputs are not the same length");for(;u<o.length&&typeof o[u]=="bigint"&&typeof a[u]=="bigint";)l+=o[u]*a[u],u++;let f=0,_=0,d=0,g=!1;const x=(p,m)=>{const y=p+m,I=y-p;return[y,p-(y-I)+(m-I)]};for(;u<o.length&&ye(o[u])&&ye(a[u])&&(typeof o[u]=="number"||typeof a[u]=="number");u++){const p=Number(o[u]),m=Number(a[u]),y=p*m,[I,$]=x(f,y);if(!Number.isFinite(I))break;const[q,D]=x(_,q_(p,m,y)),[Ae,Rt]=x(q,$);f=I,_=Ae,d=d+D+Rt,g=!0}if(g){const[p,m]=x(_,f);l=He("+",l,d+m+p)}for(;u<o.length;u++)l=He("+",l,He("*",o[u],a[u]));return l}),t("isclose",(i,o)=>{i.length>2&&fo("isclose",i,2,4);const[a,l,u,f]=ae("isclose",i,o||X,["a","b","rel_tol","abs_tol"],2),_=Q(a),d=Q(l),g=u===void 0?1e-9:Q(u),x=f===void 0?0:Q(f);if(g<0||x<0)throw c("ValueError","tolerances must be non-negative");if(_===d)return!0;if(!Number.isFinite(_)||!Number.isFinite(d))return!1;const p=Math.abs(d-_);return p<=Math.abs(g*d)||p<=Math.abs(g*_)||p<=x}),t("isfinite",i=>Number.isFinite(Q(i[0]))),t("isinf",i=>{const o=Q(i[0]);return o===1/0||o===-1/0}),t("isnan",i=>Number.isNaN(Q(i[0]))),t("copysign",i=>{const o=Math.abs(Q(i[0])),a=Q(i[1]);return a<0||Object.is(a,-0)||Number.isNaN(a)&&!1?-o:o}),t("fmod",i=>{const o=Q(i[0]),a=Q(i[1]);if(a===0||!Number.isFinite(o)){if(Number.isNaN(o)||Number.isNaN(a))return NaN;throw n()}return o%a}),t("remainder",i=>{const o=Q(i[0]),a=Q(i[1]);if(Number.isNaN(o)||Number.isNaN(a))return NaN;if(!Number.isFinite(o)||a===0)throw n();if(!Number.isFinite(a))return o;const l=Math.abs(o),u=Math.abs(a),f=l%u,_=u-f,d=f<_?f:f>_?-_:f-2*(.5*(l-f)%u);return o<0||Object.is(o,-0)?-d:d}),t("modf",i=>{const o=Q(i[0]);if(!Number.isFinite(o))return new E([Number.isNaN(o)?o:o>0?0:-0,o]);const a=Math.trunc(o);return new E([At(o-a,o),a])}),t("frexp",i=>{const o=Q(i[0]);if(o===0||!Number.isFinite(o))return new E([o,0n]);let a=Math.floor(Math.log2(Math.abs(o)))+1,l=Mt(o,-a);for(;Math.abs(l)<.5;)l*=2,a--;for(;Math.abs(l)>=1;)l/=2,a++;return new E([l,BigInt(a)])}),t("ldexp",i=>{const o=Q(i[0]),a=Te(i[1]);if(a===null)throw c("TypeError","Expected an int as second argument to ldexp.");if(o===0||!Number.isFinite(o))return o;const l=Mt(o,Math.max(-5e3,Math.min(5e3,Number(a))));if(!Number.isFinite(l))throw r();return l}),t("nextafter",(i,o)=>{fo("nextafter",i,2,3);const a=Q(i[0]),l=Q(i[1]),{steps:u}=Lr("nextafter",o,["steps"]),f=u==null?1n:Te(u);if(f===null)throw c("TypeError",`'${N(u)}' object cannot be interpreted as an integer`);if(f<0n)throw c("ValueError","steps must be a non-negative integer");if(Number.isNaN(a)||Number.isNaN(l))return NaN;const _=p=>{ft.setFloat64(0,p);const m=ft.getBigUint64(0);return m>>63n?(1n<<63n)-m:m},d=_(a),g=_(l),x=g>d?d+f:d-f;return(g>d?x>=g:x<=g)?l:(ft.setBigUint64(0,x<0n?(1n<<63n)-x:x),ft.getFloat64(0))}),t("ulp",i=>{const o=Math.abs(Q(i[0]));return Number.isFinite(o)?o===Number.MAX_VALUE?Math.pow(2,971):(ft.setFloat64(0,o),ft.setBigUint64(0,ft.getBigUint64(0)+1n),ft.getFloat64(0)-o):o}),t("fma",i=>{const[o,a,l]=i.map(_=>Q(_)),u=o*a;let f=u+l;if([o,a,l].every(Number.isFinite)){if((o!==0&&a!==0&&l!==0||u===0&&o!==0&&a!==0)&&(f=Sf(rs(o),rs(a),rs(l))),!Number.isFinite(f))throw c("OverflowError","overflow in fma")}else if(Number.isNaN(f)&&![o,a,l].some(Number.isNaN)){if(Number.isFinite(o)&&Number.isFinite(a))return l;throw c("ValueError","invalid operation in fma")}return f});for(const[i,o]of[[1,"degrees radians frexp modf isfinite isinf isnan ulp"],[2,"copysign fmod ldexp remainder"],[3,"fma"]])for(const a of o.split(" ")){const l=e[a],u=l.fn,f="math."+a;l.fn=_=>(k(f,_,i,i),u(_))}}),Ze("cmath",e=>{const t=(p,m)=>new z(p,m),n=Number.MAX_VALUE/4,r=708,s=()=>c("ValueError","math domain error"),i=p=>{if(p instanceof z)return p;if(ie(p)){const m=F(p.cls,"__complex__");if(m!==void 0)return U(m,p,[])}return t(Q(p),0)},o=p=>Math.abs(p.re)>n||Math.abs(p.im)>n,a=p=>ut(gt([p.re/2,p.im/2]))+Math.LN2*2,l=p=>t(-p.im,p.re),u=p=>t(p.im,-p.re),f=(p,m)=>m===0?At(m,p)*At(1,m):p*m,_=(p,m,y)=>{if(Math.abs(p.im)===1/0&&Number.isFinite(p.re))throw s();return t(f(m,Xn(p.im)),f(y,kn(p.im)))},d={sqrt(p){if(p.re===0&&p.im===0)return t(0,p.im);if(Math.abs(p.im)===1/0)return t(1/0,p.im);if(Math.abs(p.re)===1/0){const q=Number.isNaN(p.im)?NaN:At(0,p.im);return p.re>0?t(1/0,q):t(Math.abs(q),Number.isNaN(p.im)?1/0:At(1/0,p.im))}let m=Math.abs(p.re),y;const I=Math.abs(p.im);m<23e-309&&I<23e-309?(m*=2**54,y=Math.sqrt(m+gt([m,I*2**54]))*2**-27/Math.SQRT2):(m/=8,y=2*Math.sqrt(m+gt([m,I/8])));const $=I/(2*y);return p.re>=0?t(y,At($,p.im)):t($,At(y,p.im))},log(p){const m=Math.abs(p.re),y=Math.abs(p.im),I=xt(p.im,p.re);if(m===0&&y===0)throw s();if(o(p))return t(m===1/0||y===1/0?1/0:ut(gt([m/2,y/2]))+Math.LN2,I);if(m<23e-309&&y<23e-309)return t(ut(gt([m*2**53,y*2**53]))-53*Math.LN2,I);const $=gt([m,y]),q=Math.max(m,y),D=Math.min(m,y);return t($>=.71&&$<=1.73?ha((q-1)*(q+1)+D*D)/2:ut($),I)},log10(p){const m=d.log(p);return t(m.re/Math.LN10,m.im/Math.LN10)},exp(p){const m=p.re>r,y=Nn(m?p.re-1:p.re),I=_(p,y,y);return m?t(I.re*Math.E,I.im*Math.E):I},sinh(p){if(Math.abs(p.re)>r){const m=p.re-Math.sign(p.re),y=_(p,Gs(m),ss(m));return t(y.re*Math.E,y.im*Math.E)}return _(p,Gs(p.re),ss(p.re))},cosh(p){if(Math.abs(p.re)>r){const m=p.re-Math.sign(p.re),y=_(p,ss(m),Gs(m));return t(y.re*Math.E,y.im*Math.E)}return _(p,ss(p.re),Gs(p.re))},tanh(p){if(Math.abs(p.im)===1/0&&Number.isFinite(p.re))throw s();if(Number.isNaN(p.re))return t(NaN,p.im===0?p.im:NaN);if(Math.abs(p.re)>r)return t(Math.sign(p.re),4*kn(p.im)*Xn(p.im)*Nn(-2*Math.abs(p.re)));const m=Rf(p.re),y=qf(p.im),I=1/ss(p.re),$=m*y,q=1+$*$;return t(m*(1+y*y)/q,y/q*I*I)},asinh(p){if(Number.isNaN(p.re)&&p.im===0)return p;if(o(p))return t(p.im>=0?At(a(p),p.re):-At(a(p),-p.re),xt(p.im,Math.abs(p.re)));const m=d.sqrt(t(1+p.im,-p.re)),y=d.sqrt(t(1-p.im,p.re));return t(Yi(m.re*y.im-y.re*m.im),xt(p.im,m.re*y.re-m.im*y.im))},acosh(p){if(o(p))return t(a(p),xt(p.im,p.re));const m=d.sqrt(t(p.re-1,p.im)),y=d.sqrt(t(p.re+1,p.im));return t(Yi(m.re*y.re+m.im*y.im),2*xt(m.im,y.re))},atanh(p){if(Zo(p.re)){const y=d.atanh(t(-p.re,-p.im));return t(-y.re,-y.im)}const m=Math.abs(p.im);if(p.re>67e152||m>67e152){const y=gt([p.re/2,p.im/2]);return t(y===1/0?0:p.re/4/y/y,-At(Math.PI/2,-p.im))}if(p.re===1&&m<15e-155){if(m===0)throw s();return t(-ut(Math.sqrt(m)/Math.sqrt(gt([m,2]))),At(xt(2,-m)/2,p.im))}return t(ha(4*p.re/((1-p.re)*(1-p.re)+m*m))/4,-xt(-2*p.im,(1-p.re)*(1+p.re)-m*m)/2)},acos(p){if(o(p))return t(xt(Math.abs(p.im),p.re),p.re<0?-At(a(p),p.im):At(a(p),-p.im));const m=d.sqrt(t(1-p.re,-p.im)),y=d.sqrt(t(1+p.re,p.im));return t(2*xt(m.re,y.re),Yi(y.re*m.im-y.im*m.re))},sin:p=>u(d.sinh(l(p))),cos:p=>d.cosh(l(p)),tan:p=>u(d.tanh(l(p))),asin:p=>u(d.asinh(l(p))),atan:p=>u(d.atanh(l(p)))},g=(p,m,y)=>{e[p]=de(p,I=>(k("cmath."+p,I,m,m),y(...I)))};Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,infj:t(0,1/0),nanj:t(0,NaN)});const x=(p,m)=>{if((Math.abs(p.re)===1/0||Math.abs(p.im)===1/0)&&Number.isFinite(m.re)&&Number.isFinite(m.im))throw c("OverflowError","math range error");return p};for(const p in d)g(p,1,m=>{const y=i(m);return x(d[p](y),y)});e.log=de("log",p=>{k("log",p,1,2);const m=i(p[0]),y=p.length>1?i(p[1]):null,I=y&&m.re===0&&m.im===0?t(-1/0,xt(m.im,m.re)):d.log(m);if(!y)return I;const $=d.log(y);if($.re===0&&$.im===0)throw s();return Qo(I,$)}),g("phase",1,p=>{const m=i(p);return xt(m.im,m.re)}),g("polar",1,p=>{const m=i(p),y=gt([m.re,m.im]);return x(t(y,0),m),new E([y,xt(m.im,m.re)])}),e.rect=de("rect",p=>{k("rect",p,2,2);const m=Q(p[0]),y=Q(p[1]);if(Math.abs(y)===1/0&&m!==0&&!Number.isNaN(m))throw s();return m===0&&!Number.isFinite(y)?t(0,0):t(m*Xn(y),f(m,kn(y)))}),e.isclose=de("isclose",(p,m)=>{p.length>2&&fo("isclose",p,2,4);const[y,I,$,q]=ae("isclose",p,m||X,["a","b","rel_tol","abs_tol"],2),D=i(y),Ae=i(I),Rt=$===void 0?1e-9:Q($),Ut=q===void 0?0:Q(q);if(Rt<0||Ut<0)throw c("ValueError","tolerances must be non-negative");if(D.re===Ae.re&&D.im===Ae.im)return!0;if([D.re,D.im,Ae.re,Ae.im].some(_r=>Math.abs(_r)===1/0))return!1;const ze=gt([D.re-Ae.re,D.im-Ae.im]);return ze<=Rt*gt([Ae.re,Ae.im])||ze<=Rt*gt([D.re,D.im])||ze<=Ut}),g("isfinite",1,p=>{const m=i(p);return Number.isFinite(m.re)&&Number.isFinite(m.im)}),g("isnan",1,p=>{const m=i(p);return Number.isNaN(m.re)||Number.isNaN(m.im)}),g("isinf",1,p=>{const m=i(p);return Math.abs(m.re)===1/0||Math.abs(m.im)===1/0})}),Ze("time",e=>{const t=(s,i)=>{e[s]=de(s,i)},n=Date.now()/1e3-St()/1e3;t("time",()=>n+St()/1e3),t("time_ns",()=>BigInt(Math.round((n+St()/1e3)*1e9))),t("perf_counter",()=>St()/1e3),t("perf_counter_ns",()=>BigInt(Math.round(St()*1e6))),t("monotonic",()=>St()/1e3),t("monotonic_ns",()=>BigInt(Math.round(St()*1e6))),t("process_time",()=>(St()-b.t0)/1e3),t("process_time_ns",()=>BigInt(Math.round((St()-b.t0)*1e6))),t("sleep",s=>{if(Q(s[0])<0)throw c("ValueError","sleep length must be non-negative");return null});const r=s=>new E([BigInt(s.getFullYear()),BigInt(s.getMonth()+1),BigInt(s.getDate()),BigInt(s.getHours()),BigInt(s.getMinutes()),BigInt(s.getSeconds()),BigInt((s.getDay()+6)%7),BigInt(Math.floor((s-new Date(s.getFullYear(),0,1))/864e5)+1),-1n]);t("localtime",s=>r(s.length&&s[0]!==null?new Date(Q(s[0])*1e3):new Date)),t("gmtime",s=>{const i=s.length&&s[0]!==null?new Date(Q(s[0])*1e3):new Date;return r(new Date(i.getTime()+i.getTimezoneOffset()*6e4))}),t("ctime",s=>new Date(s.length&&s[0]!==null?Q(s[0])*1e3:Date.now()).toString().slice(0,24)),t("strftime",s=>{const i=Me(s[0],"strftime() argument 1"),o=s.length>1?te(s[1]).map(_=>Number(_)):null,a=o?new Date(o[0],o[1]-1,o[2],o[3],o[4],o[5]):new Date,l=(_,d=2)=>String(_).padStart(d,"0"),u=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"];return i.replace(/%([a-zA-Z%])/g,(_,d)=>({Y:a.getFullYear(),m:l(a.getMonth()+1),d:l(a.getDate()),H:l(a.getHours()),M:l(a.getMinutes()),S:l(a.getSeconds()),y:l(a.getFullYear()%100),A:u[a.getDay()],a:u[a.getDay()].slice(0,3),B:f[a.getMonth()],b:f[a.getMonth()].slice(0,3),j:l(Math.floor((a-new Date(a.getFullYear(),0,1))/864e5)+1,3),p:a.getHours()<12?"AM":"PM",I:l((a.getHours()+11)%12+1),"%":"%"})[d]??_)})});const Rc={operator:"_operator.",heapq:"_heapq.",bisect:"_bisect.",itertools:"",_functools:""},O=(e,t,n)=>{e[t]=de(t,n);const r=e.__name__;r&&(e[t].of=Rc[r]!==void 0?Rc[r]:r+".")};function am(e,t){const n=wc(t);for(const r in n){const s=e[r],i=s.fn,[o,a]=n[r],l=u=>{(u.length<o||u.length>a)&&k(s.of+r,u,o,a)};s.fn=i.length<2?u=>(l(u),i(u)):(u,f)=>(l(u),i(u,f))}}const Rr=(e,t)=>typeof e=="bigint"&&typeof t=="bigint"||typeof e=="number"&&typeof t=="number"?e<t:gr("<",e,t),di=e=>e??null,Lr=(e,t,n)=>{const r={};if(t)for(const s in t){if(!n.includes(s))throw fn(e,s,n);r[s]=t[s]}return r},pi=(e,t)=>{if(!Array.isArray(e))throw c("TypeError",`${t}() argument 1 must be list, not ${N(e)}`);return e};function lm(e){let t=1n<<BigInt(Math.ceil(Vt(e)/3)+1);for(;;){const n=(2n*t+e/(t*t))/3n;if(n>=t)return t;t=n}}let Sl=null,Lc=null;function fm(e){const t=(1n<<64n)-1n;if(!Sl){const l=[];for(let u=2;l.length<80;u++)l.every(f=>u%f)&&l.push(u);Sl=l.map(u=>lm(BigInt(u)<<192n)&t),Lc=l.slice(0,8).map(u=>To(BigInt(u)<<128n)&t)}const n=(l,u)=>(l>>BigInt(u)|l<<BigInt(64-u))&t,r=e.slice(),s=BigInt(e.length)*8n;for(r.push(128);r.length%128!==112;)r.push(0);for(let l=15;l>=0;l--)r.push(Number(s>>BigInt(l*8)&0xffn));const i=Lc.slice(),o=new Array(80);for(let l=0;l<r.length;l+=128){for(let y=0;y<16;y++){let I=0n;for(let $=0;$<8;$++)I=I<<8n|BigInt(r[l+y*8+$]);o[y]=I}for(let y=16;y<80;y++){const I=n(o[y-15],1)^n(o[y-15],8)^o[y-15]>>7n,$=n(o[y-2],19)^n(o[y-2],61)^o[y-2]>>6n;o[y]=o[y-16]+I+o[y-7]+$&t}let[u,f,_,d,g,x,p,m]=i;for(let y=0;y<80;y++){const I=m+(n(g,14)^n(g,18)^n(g,41))+(g&x^~g&t&p)+Sl[y]+o[y]&t,$=(n(u,28)^n(u,34)^n(u,39))+(u&f^u&_^f&_)&t;m=p,p=x,x=g,g=d+I&t,d=_,_=f,f=u,u=I+$&t}[u,f,_,d,g,x,p,m].forEach((y,I)=>{i[I]=i[I]+y&t})}const a=[];for(const l of i)for(let u=7;u>=0;u--)a.push(Number(l>>BigInt(u*8)&0xffn));return a}function um(e,t){e[0]=19650218;for(let s=1;s<624;s++)e[s]=Math.imul(1812433253,e[s-1]^e[s-1]>>>30)+s>>>0;let n=1,r=0;for(let s=Math.max(624,t.length);s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1664525))+t[r]+r>>>0,n++,r++,n>=624&&(e[0]=e[623],n=1),r>=t.length&&(r=0);for(let s=623;s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(e[0]=e[623],n=1);e[0]=2147483648}function bs(e){const t=e.mt;if(e.i>=624){let r=0,s;for(;r<227;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r+397]^s>>>1^(s&1?2567483615:0);for(;r<623;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r-227]^s>>>1^(s&1?2567483615:0);s=t[623]&2147483648|t[0]&2147483647,t[623]=t[396]^s>>>1^(s&1?2567483615:0),e.i=0}let n=t[e.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}const Pt=e=>((bs(e)>>>5)*67108864+(bs(e)>>>6))/9007199254740992;function zc(e,t){if(t>4e7)throw c("MemoryError","that would be way too long!");const n=[];for(;t>0;t-=32)n.push(t<32?bs(e)>>>32-t:bs(e));return n}const Bc=e=>{const t=vn(e,"Python int too large for C uint64_t");if(t<0)throw c("ValueError","Cannot convert negative int");return t};function Al(e,t){if(t===0)return 0n;if(t<=32)return BigInt(bs(e)>>>32-t);if(t>512)return BigInt("0x"+zc(e,t).reverse().map(s=>s.toString(16).padStart(8,"0")).join(""));let n=0n,r=0n;for(let s=t;s>0;s-=32,r+=32n){let i=bs(e);s<32&&(i>>>=32-s),n|=BigInt(i)<<r}return n}function gn(e,t){const n=Vt(t);let r=Al(e,n);for(;r>=t;)r=Al(e,n);return r}function Ol(e,t){let n;if(t=Z(t),t==null)n=BigInt(Math.floor(Math.random()*4503599627370496))*4096n+BigInt(Date.now()%4096);else if(ge(t))n=sn(ne(t));else if(typeof t=="number"||t instanceof z)n=BigInt.asUintN(64,on(t));else if(typeof t=="string"||t instanceof v){const s=typeof t=="string"?_o(t,"utf-8","surrogatepass"):t.a.slice();n=0n;for(const i of s.concat(fm(s)))n=n<<8n|BigInt(i)}else throw c("TypeError",`The only supported seed types are:
None, int, float, str, bytes, and bytearray.`);const r=[];do r.push(Number(n&0xffffffffn)),n>>=32n;while(n>0n);um(e.mt,r),e.i=624,e.gauss=null}const Pc=()=>({mt:new Uint32Array(624),i:625,gauss:null});function cm(e,t){const[n,r,s]=t,i=(_,d)=>{const g=Te(_);if(g===null)throw c("TypeError",`'${N(_)}' object cannot be interpreted as an integer`);return g},o=i(n);if(r==null){if(s!==void 0&&s!==1n)throw c("TypeError","Missing a non-None stop argument");if(o>0n)return gn(e,o);throw c("ValueError","empty range for randrange()")}const a=i(r),l=a-o,u=s===void 0?1n:i(s);if(u===1n){if(l>0n)return o+gn(e,l);throw c("ValueError",`empty range in randrange(${J(n)}, ${J(r)})`)}let f;if(u>0n)f=Oi(l+u-1n,u);else if(u<0n)f=Oi(l+u+1n,u);else throw c("ValueError","zero step for randrange()");if(f<=0n)throw c("ValueError",`empty range in randrange(${J(n)}, ${J(r)}, ${J(s)})`);return o+u*gn(e,f)}function Uc(e,t,n,r){for(;n<r;){const s=n+r>>1;Rr(t,e[s])?r=s:n=s+1}return n}const mi=st("Random","random",{__init__:Y("Random.__init__(self, x=)",e=>(e[0].st=Pc(),Ol(e[0].st,e[1]===void 0?null:e[1]),null)),seed:Y("Random.seed(self, a=, version=)",e=>(Ol(e[0].st,e[1]===void 0?null:e[1]),null)),random:e=>(e.length>1&&k("Random.random",e.slice(1),0,0),Pt(e[0].st)),getrandbits:e=>(k("Random.getrandbits",e.slice(1),1,1),Al(e[0].st,Bc(e[1]))),randbytes:Y("Random.randbytes(self, n)",e=>{const t=Bc(e[1]),n=zc(e[0].st,t*8),r=[];for(let s=0;s<t;s++)r.push(n[s>>2]>>>8*(s&3)&255);return new v(r,!1)}),randrange:Y("Random.randrange(self, start, stop=, step=)",e=>cm(e[0].st,e.slice(1))),randint:Y("Random.randint(self, a, b)",e=>{const[t,n]=e.slice(1).map(r=>{const s=Te(r);if(s===null)throw c("TypeError",`'${N(r)}' object cannot be interpreted as an integer`);return s});if(n<t)throw c("ValueError",`empty range in randint(${t}, ${n})`);return t+gn(e[0].st,n-t+1n)}),choice:Y("Random.choice(self, seq)",e=>{const t=e[1];if((t instanceof G||t instanceof M)&&!t.m.size)throw c("IndexError","Cannot choose from an empty sequence");const n=It(t);if(n===0n)throw c("IndexError","Cannot choose from an empty sequence");return ke(t,gn(e[0].st,n))}),shuffle:Y("Random.shuffle(self, x)",e=>{const t=e[1],n=e[0].st;if(Array.isArray(t)&&!t.cls){for(let r=t.length-1;r>0;r--){const s=Number(gn(n,BigInt(r+1))),i=t[r];t[r]=t[s],t[s]=i}return null}for(let r=Number(It(t))-1;r>0;r--){const s=gn(n,BigInt(r+1)),i=BigInt(r),o=ke(t,i);yt(t,i,ke(t,s)),yt(t,s,o)}return null}),sample:Y("Random.sample(self, population, k, *, counts=)",(e,t)=>{const n=e[0].st,[,r,s]=e,{counts:i}=t;if(r instanceof G||r instanceof M||!(Array.isArray(r)||r instanceof E||typeof r=="string"||r instanceof Oe||r instanceof v||ie(r)))throw c("TypeError","Population must be a sequence.  For dicts or sets, use sorted(d).");const o=Number(It(r)),a=he(s);if(i!==null){const f=[];let _=0n;for(const x of te(i))_=He("+",_,x),f.push(_);if(f.length!==o)throw c("ValueError","The number of counts does not match the population");const d=f.length?f.pop():0n;if(!ge(d))throw c("TypeError","Counts must be integers");if(d<0n)throw c("ValueError","Counts must be non-negative");return Ie(e[0],"sample",[new Oe(0n,ne(d),1n),BigInt(a)],null).map(x=>ke(r,BigInt(Uc(f,x,0,f.length))))}if(!(a>=0&&a<=o))throw c("ValueError","Sample larger than population or is negative");const l=new Array(a);let u=21;if(a>5&&(u+=4**Math.ceil(Math.log(a*3)/Math.log(4))),o<=u){const f=te(r);for(let _=0;_<a;_++){const d=Number(gn(n,BigInt(o-_)));l[_]=f[d],f[d]=f[o-_-1]}}else{const f=new Set;for(let _=0;_<a;_++){let d=Number(gn(n,BigInt(o)));for(;f.has(d);)d=Number(gn(n,BigInt(o)));f.add(d),l[_]=ke(r,BigInt(d))}}return l}),choices:Y("Random.choices(self, population, weights=, *, cum_weights=, k=)",(e,t)=>{const n=e[0].st,[,r,s]=e,i=t.k===null?1:he(t.k);let o=t.cum_weights;const a=Number(It(r));if(o===null){if(s==null){const _=[];for(let d=0;d<i;d++)_.push(ke(r,BigInt(Math.floor(Pt(n)*a))));return _}o=[];let f=null;for(const _ of te(s))f=f===null?_:He("+",f,_),o.push(f)}else if(s!=null)throw c("TypeError","Cannot specify both weights and cumulative weights");if(o=te(o),o.length!==a)throw c("ValueError","The number of weights does not match the population");const l=Q(o[o.length-1])+0;if(l<=0)throw c("ValueError","Total of weights must be greater than zero");if(!Number.isFinite(l))throw c("ValueError","Total of weights must be finite");const u=[];for(let f=0;f<i;f++)u.push(ke(r,BigInt(Uc(o,Pt(n)*l,0,a-1))));return u}),uniform:Y("Random.uniform(self, a, b)",e=>{const t=Q(e[1]),n=Q(e[2]);return t+(n-t)*Pt(e[0].st)}),triangular:Y("Random.triangular(self, low=, high=, mode=)",e=>{const[,t,n,r]=e;let s=t===void 0?0:Q(t),i=n===void 0?1:Q(n),o=Pt(e[0].st),a;if(i===s)return s;if(a=r==null?.5:(Q(r)-s)/(i-s),o>a){o=1-o,a=1-a;const l=s;s=i,i=l}return s+(i-s)*Math.sqrt(o*a)}),gauss:Y("Random.gauss(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st;let s=r.gauss;if(r.gauss=null,s===null){const i=Pt(r)*2*Math.PI,o=Math.sqrt(-2*ut(1-Pt(r)));s=Xn(i)*o,r.gauss=kn(i)*o}return(t===void 0?0:Q(t))+s*(n===void 0?1:Q(n))}),normalvariate:Y("Random.normalvariate(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st,s=4*Nn(-.5)/Math.sqrt(2);let i;for(;;){const o=Pt(r),a=1-Pt(r);if(i=s*(o-.5)/a,i*i/4<=-ut(a))break}return(t===void 0?0:Q(t))+i*(n===void 0?1:Q(n))}),lognormvariate:Y("Random.lognormvariate(self, mu, sigma)",e=>Nn(Ie(e[0],"normalvariate",e.slice(1).filter(t=>t!==void 0),null))),expovariate:Y("Random.expovariate(self, lambd=)",e=>-ut(1-Pt(e[0].st))/(e[1]===void 0?1:Q(e[1]))),paretovariate:Y("Random.paretovariate(self, alpha)",e=>In(1-Pt(e[0].st),-1/Q(e[1]))),weibullvariate:Y("Random.weibullvariate(self, alpha, beta)",e=>Q(e[1])*In(-ut(1-Pt(e[0].st)),1/Q(e[2]))),getstate:Y("Random.getstate(self)",e=>new E([3n,new E([...e[0].st.mt].map(BigInt).concat([BigInt(e[0].st.i)])),e[0].st.gauss])),setstate:Y("Random.setstate(self, state)",e=>{const t=te(e[1]),n=te(t[1]),r=e[0].st;for(let s=0;s<624;s++)r.mt[s]=Number(ne(n[s]));return r.i=Number(ne(n[624])),r.gauss=t[2],null})});Ze("random",e=>{const t=new ue(mi);t.st=Pc(),Ol(t.st,null),e.Random=mi;for(const n of Object.keys(mi.d))n.startsWith("_")||(e[n]=new it(t,mi.d[n]));e.SystemRandom=mi});function jc(e,t,n,r){const s=e[n];for(;n>t;){const i=n-1>>1,o=e[i];if(r(s,o)){e[n]=o,n=i;continue}break}e[n]=s}function Oo(e,t,n){const r=e.length,s=t,i=e[t];let o=2*t+1;for(;o<r;){const a=o+1;a<r&&!n(e[o],e[a])&&(o=a),e[t]=e[o],t=o,o=2*t+1}e[t]=i,jc(e,s,t,n)}const _m=(e,t)=>Rr(t,e);Ze("heapq",e=>{for(const[n,r]of[["",Rr],["_max",_m]])O(e,"heappush"+n,s=>{k("_heapq.heappush"+n,s,2,2);const i=pi(s[0],"heappush"+n);return i.push(s[1]),jc(i,0,i.length-1,r),null}),O(e,"heappop"+n,s=>{k("_heapq.heappop"+n,s,1,1);const i=pi(s[0],"heappop"+n);if(!i.length)throw c("IndexError","index out of range");const o=i.pop();if(!i.length)return o;const a=i[0];return i[0]=o,Oo(i,0,r),a}),O(e,"heapreplace"+n,s=>{k("_heapq.heapreplace"+n,s,2,2);const i=pi(s[0],"heapreplace"+n);if(!i.length)throw c("IndexError","index out of range");const o=i[0];return i[0]=s[1],Oo(i,0,r),o}),O(e,"heappushpop"+n,s=>{k("_heapq.heappushpop"+n,s,2,2);const i=pi(s[0],"heappushpop"+n);if(i.length&&r(i[0],s[1])){const o=i[0];return i[0]=s[1],Oo(i,0,r),o}return s[1]}),O(e,"heapify"+n,s=>{k("_heapq.heapify"+n,s,1,1);const i=pi(s[0],"heapify"+n);for(let o=(i.length>>1)-1;o>=0;o--)Se(),Oo(i,o,r);return null});for(const n of["heappop_max","heapreplace_max","heapify_max","heappush_max","heappushpop_max"])e["_"+n]=e[n];const t=(n,r)=>Y(n+"(n, iterable, key=)",s=>{const i=he(s[0]),o=te(s[1]);return i<=0?[]:(po(o,di(s[2]),r),o.slice(0,i))});O(e,"nsmallest",t("nsmallest",!1)),O(e,"nlargest",t("nlargest",!0)),O(e,"merge",(n,r)=>{const s=Lr("merge",r,["key","reverse"]),i=di(s.key),o=s.reverse!==void 0&&j(s.reverse),a=n.map(()=>T),l=[];let u=null;const f=_=>{a[_]=u[_](),a[_]!==T&&(l[_]=i===null?a[_]:B(i,[a[_]],null))};return new Fe(()=>{if(u===null){u=n.map(re);for(let g=0;g<u.length;g++)f(g)}let _=-1;for(let g=0;g<u.length;g++)a[g]!==T&&(_<0||(o?Rr(l[_],l[g]):Rr(l[g],l[_])))&&(_=g);if(_<0)return T;const d=a[_];return f(_),d},"generator")})}),Ze("bisect",e=>{const t=(r,s,i)=>{const[o,a,l,u,f]=ae(r,s,i||X,["a","x","lo","hi","key"],2,0,4),_=l===void 0?0:he(l);if(_<0)throw c("ValueError","lo must be non-negative");const d=u==null?Number(It(o)):he(u),g=Z(o);if(g instanceof M)throw c("TypeError",`${N(o)} is not a sequence`);if(!(typeof g=="string"||Array.isArray(g)||g instanceof E||g instanceof Oe||g instanceof v)&&!On(o,"__getitem__"))throw c("TypeError",`'${N(o)}' object does not support indexing`);return[o,a,_,d,di(f)]},n=(r,s,i,o,a,l)=>{const u=Array.isArray(r)&&!r.cls;for(;i<o;){const f=Math.floor((i+o)/2);if(u&&f>=r.length)throw c("IndexError","list index out of range");let _=u?r[f]:ke(r,BigInt(f));a!==null&&(_=B(a,[_],null)),(l?Rr(s,_):Rr(_,s))?l?o=f:i=f+1:l?i=f+1:o=f}return i};for(const[r,s]of[["bisect_left",!1],["bisect_right",!0]])O(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o);return BigInt(n(a,l,u,f,_,s))});for(const[r,s]of[["insort_left",!1],["insort_right",!0]])O(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o),d=n(a,_===null?l:B(_,[l],null),u,f,_,s);return Array.isArray(a)&&!a.cls?a.splice(d,0,l):Ie(a,"insert",[BigInt(d),l],null),null});e.bisect=e.bisect_right,e.insort=e.insort_right}),Ze("itertools",e=>{const t=(s,i,o)=>{const a=new Fe(i,"itertools."+s);return o&&(a.rep=o),a};O(e,"count",(s,i)=>{const[o,a]=ae("count",s,i||X,["start","step"]);let l=o===void 0?0n:o;const u=a===void 0?1n:a;if(!ye(l)&&!(l instanceof z)&&!ie(l))throw c("TypeError","a number is required");const f=t("count",()=>{const _=l;return l=typeof l=="bigint"&&typeof u=="bigint"?l+u:He("+",l,u),_});return f.rep=()=>`count(${J(l)}${a===void 0||u===1n?"":", "+J(u)})`,f}),O(e,"cycle",s=>{k("cycle",s,1,1,!0);const i=re(s[0]),o=[];let a=-1;return t("cycle",()=>{if(a<0){const u=i();if(u!==T)return o.push(u),u;if(!o.length)return T;a=0}if(!o.length)return T;const l=o[a];return a=(a+1)%o.length,l})}),O(e,"repeat",(s,i)=>{const[o,a]=ae("repeat",s,i||X,["object","times"],1);let l=a===void 0?-1:Math.max(0,he(a));const u=t("repeat",()=>l===0?T:(l>0&&l--,o));return u.rep=()=>`repeat(${J(o)}${a===void 0?"":", "+l})`,u}),O(e,"accumulate",(s,i)=>{const[o,a,l]=ae("accumulate",s,i||X,["iterable","func","initial"],1,0,2),u=di(a),f=re(o);let _=l===void 0?null:l,d=!0;return t("accumulate",()=>{if(d)return d=!1,_===null&&(_=f()),_;if(_===T)return T;const g=f();return g===T?T:(_=u===null?He("+",_,g):B(u,[_,g],null),_)})}),O(e,"batched",(s,i)=>{const[o,a,l]=ae("batched",s,i||X,["iterable","n","strict"],2,0,2),u=he(a),f=re(o);if(u<1)throw c("ValueError","n must be at least one");return t("batched",()=>{const _=[];for(;_.length<u;){const d=f();if(d===T)break;_.push(d)}if(!_.length)return T;if(l!==void 0&&j(l)&&_.length!==u)throw c("ValueError","batched(): incomplete batch");return new E(_)})});const n=s=>{const i=re(s);let o=null;return t("chain",()=>{for(;;){if(o===null){const l=i();if(l===T)return T;o=re(l)}const a=o();if(a!==T)return a;o=null}})};O(e,"chain",s=>n(s)),e.chain.d=new se,e.chain.d.from_iterable=de("from_iterable",s=>(k("from_iterable",s,1,1),n(s[0]))),O(e,"compress",(s,i)=>{const o=ae("compress",s,i||X,["data","selectors"],2),a=re(o[0]),l=re(o[1]);return t("compress",()=>{for(;;){const u=a(),f=l();if(u===T||f===T)return T;if(j(f))return u}})}),O(e,"dropwhile",s=>{k("dropwhile",s,2,2);const i=re(s[1]);let o=!0;return t("dropwhile",()=>{for(;;){const a=i();if(a===T)return T;if(!(o&&j(B(s[0],[a],null))))return o=!1,a}})}),O(e,"takewhile",s=>{k("takewhile",s,2,2);const i=re(s[1]);let o=!1;return t("takewhile",()=>{if(o)return T;const a=i();return a===T?T:j(B(s[0],[a],null))?a:(o=!0,T)})}),O(e,"filterfalse",s=>{k("filterfalse",s,2,2);const i=re(s[1]);return t("filterfalse",()=>{for(;;){const o=i();if(o===T)return T;if(!j(s[0]===null?o:B(s[0],[o],null)))return o}})}),O(e,"groupby",(s,i)=>{const[o,a]=ae("groupby",s,i||X,["iterable","key"],1),l=di(a),u=re(o),f={};let _=f,d=f,g=f,x=0,p=!1;const m=$=>l===null?$:B(l,[$],null),y=()=>{const $=u();return $===T?(p=!0,!1):(g=$,d=m($),!0)},I=($,q)=>$!==f&&q!==f&&tt($,q);return t("groupby",()=>{if(x++,p)return T;for(;d===f||I(d,_);)if(!y())return T;_=d;const $=x,q=_;let D=!0;const Ae=t("_grouper",()=>$!==x||p?T:D?(D=!1,I(d,q)?g:T):!y()||!I(d,q)?T:g);return new E([_,Ae])})}),O(e,"islice",s=>{k("islice",s,2,4);const i=(d,g)=>{if(d===null)return null;const x=Te(d);if(x===null||x<0n||x>9223372036854775807n)throw c("ValueError",g);return Number(x)};let o=0,a,l=1;if(s.length===2)a=i(s[1],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.");else if(o=i(s[1],"Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.")||0,a=i(s[2],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize."),s.length>3&&s[3]!==null){const d=Te(s[3]);if(d===null||d<1n)throw c("ValueError","Step for islice() must be a positive integer or None.");l=Number(d)}const u=re(s[0]);let f=0,_=o;return t("islice",()=>{if(a!==null&&_>=a){for(;f<a&&u()!==T;)f++;return T}for(;;){const d=u();if(d===T)return _=1/0,T;if(f++===_)return _+=l,d}})}),O(e,"pairwise",s=>{k("pairwise",s,1,1,!0);const i=re(s[0]);let o=T,a=!1;return t("pairwise",()=>{if(a||(a=!0,o=i()),o===T)return T;const l=i();if(l===T)return o=T,T;const u=new E([o,l]);return o=l,u})}),O(e,"starmap",s=>{k("starmap",s,2,2);const i=re(s[1]);return t("starmap",()=>{const o=i();return o===T?T:B(s[0],te(o),null)})}),O(e,"tee",s=>{k("tee",s,1,2);const i=s.length>1?he(s[1]):2;if(i<0)throw c("ValueError","n must be >= 0");const o=re(s[0]),a=[],l=new Array(i).fill(0);let u=0;const f=[];for(let _=0;_<i;_++)f.push(t("_tee",()=>{if(l[_]-u>=a.length){const p=o();if(p===T)return T;a.push(p)}const g=a[l[_]-u];l[_]++;const x=Math.min(...l)-u;return x>64&&(a.splice(0,x),u+=x),g}));return new E(f)}),e.tee.of="itertools.",O(e,"zip_longest",(s,i)=>{const{fillvalue:o}=Lr("zip_longest",i,["fillvalue"]),a=o===void 0?null:o,l=s.map(re),u=l.map(()=>!0);let f=l.length;return t("zip_longest",()=>{if(!f)return T;const _=[];for(let d=0;d<l.length;d++){if(!u[d]){_.push(a);continue}const g=l[d]();if(g===T){if(u[d]=!1,f--,!f)return T;_.push(a)}else _.push(g)}return new E(_)})}),O(e,"product",(s,i)=>{const{repeat:o}=Lr("product",i,["repeat"]),a=o===void 0?1:he(o);if(a<0)throw c("ValueError","repeat argument cannot be negative");const l=s.map(te),u=[];for(let g=0;g<a;g++)u.push(...l);const f=new Array(u.length).fill(0);let _=u.some(g=>!g.length),d=!0;return t("product",()=>{if(_)return T;if(d)d=!1;else{let g=u.length-1;for(;g>=0&&(f[g]++,!(f[g]<u[g].length));g--)f[g]=0;if(g<0)return _=!0,T}return Se(),new E(u.map((g,x)=>g[f[x]]))})}),O(e,"permutations",(s,i)=>{const[o,a]=ae("permutations",s,i||X,["iterable","r"],1),l=te(o),u=l.length,f=a==null?u:he(a);if(f<0)throw c("ValueError","r must be non-negative");const _=[...Array(u).keys()],d=[];for(let p=u;p>u-f;p--)d.push(p);let g=!0,x=f>u;return t("permutations",()=>{if(x)return T;if(g)return g=!1,new E(_.slice(0,f).map(p=>l[p]));Se();for(let p=f-1;p>=0;p--)if(d[p]--,d[p]===0){const m=_.splice(p,1)[0];_.push(m),d[p]=u-p}else{const m=d[p],y=_[p];return _[p]=_[u-m],_[u-m]=y,new E(_.slice(0,f).map(I=>l[I]))}return x=!0,T})});const r=(s,i)=>(o,a)=>{const[l,u]=ae(s,o,a||X,["iterable","r"],2),f=te(l),_=f.length,d=he(u);if(d<0)throw c("ValueError","r must be non-negative");const g=i?new Array(d).fill(0):[...Array(d).keys()];let x=!0,p=i?!_&&d>0:d>_;return t(s,()=>{if(p)return T;if(x)return x=!1,new E(g.map(y=>f[y]));Se();let m=d-1;if(i){for(;m>=0&&g[m]===_-1;)m--;if(m<0)return p=!0,T;const y=g[m]+1;for(let I=m;I<d;I++)g[I]=y}else{for(;m>=0&&g[m]===m+_-d;)m--;if(m<0)return p=!0,T;g[m]++;for(let y=m+1;y<d;y++)g[y]=g[y-1]+1}return new E(g.map(y=>f[y]))})};O(e,"combinations",r("combinations",!1)),O(e,"combinations_with_replacement",r("combinations_with_replacement",!0))});const $o=st("partial","functools",{__call__:(e,t)=>{const n=e[0],r=new se;for(const s in n.kw)r[s]=n.kw[s];if(t)for(const s in t)r[s]=t[s];return B(n.func,n.args.concat(e.slice(1)),Jt(r)?r:null)},__repr__:e=>{const t=e[0],n=[J(t.func),...t.args.map(J)];for(const r in t.kw)n.push(`${r}=${J(t.kw[r])}`);return`functools.partial(${n.join(", ")})`},func:Le("func",e=>e.func),args:Le("args",e=>new E(e.args.slice())),keywords:Le("keywords",e=>us(e.kw))});function dm(e,t,n){if(!ui(e))throw c("TypeError","the first argument must be callable");if(e instanceof ue&&e.cls===$o){t=e.args.concat(t);const r=Object.assign(new se,e.kw);n&&Object.assign(r,n),n=r,e=e.func}return en($o,{func:e,args:t,kw:n||new se})}const vo=st("KeyWrapper","functools",{});for(const[e,t]of[["<","__lt__"],[">","__gt__"],["<=","__le__"],[">=","__ge__"],["==","__eq__"],["!=","__ne__"]])vo.d[t]=oe(t,n=>{const r=n[0],s=n[1];if(!(s instanceof ue&&s.cls===vo))throw c("TypeError","other argument must be K instance");const i=B(r.cmp,[r.obj,s.obj],null);return wr(e,i,0n)});vo.d.__hash__=null;function $l(e,t,n){if(!ui(e))throw c("TypeError","the first argument must be callable");const r=new M;let s=0n,i=0n;const o=(l,u)=>{const f=l.slice();if(u&&Jt(u)){f.push(pm);for(const _ in u)f.push(_,u[_])}if(n)for(const _ of l)f.push(xe(_));return f.length===1&&(typeof f[0]=="bigint"||typeof f[0]=="string")?f[0]:new E(f)},a=new Ee(e.name||"wrapper",(l,u)=>{const f=o(l,u),_=ht(r,f);if(_!==void 0)return s++,t!==null&&(ts(r,f),Ne(r,f,_)),_;i++;const d=e instanceof Ce?Yt(e,l,u):B(e,l,u);return(t===null||t>0)&&(t!==null&&r.m.size>=t&&!Li(r,f)&&r.m.delete(r.m.keys().next().value),Ne(r,f,d)),d},!1);return a.d=new se,a.d.__wrapped__=e,a.d.__name__=e instanceof Ce?e.name:ce(Ye(e,"__name__")),a.d.cache_info=de("cache_info",()=>mm(s,i,t===null?null:BigInt(t),BigInt(r.m.size))),a.d.cache_clear=de("cache_clear",()=>(Ri(r.m),s=0n,i=0n,null)),a.d.cache_parameters=de("cache_parameters",()=>Bs([["maxsize",t===null?null:BigInt(t)],["typed",n]])),a.bind=!0,a}const pm=new Xr("<kwd_mark>","object");let vl=null;const mm=(e,t,n,r)=>{vl||(vl=Co("CacheInfo",["hits","misses","maxsize","currsize"],[],"functools"));const s=new E([e,t,n,r]);return s.cls=vl,s};Ze("_numtext",e=>{const t=(r,s)=>{if(k(r,s,1,1),typeof s[0]!="bigint")throw c("TypeError",`'${N(s[0])}' object cannot be interpreted as an integer`);return s[0].toString()},n=(r,s)=>{if(k(r,s,1,1),typeof s[0]!="string")throw c("TypeError",`expected a text, got '${N(s[0])}'`);return s[0]};O(e,"digits",r=>t("digits",r)),O(e,"size",r=>BigInt(t("size",r).length)),O(e,"number",r=>{const s=yo(n("number",r));if(!/^\d+$/.test(s))throw c("ValueError",`not a number: ${J(s)}`);return BigInt(s)}),O(e,"read",r=>{const s=/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d{1,9}))?$/.exec(n("read",r)),i=s&&s[3]||"";return s&&(s[2]||i)?new E([s[1]==="-"?1n:0n,BigInt(s[2]+i),BigInt(Number(s[4]||0)-i.length)]):null}),O(e,"parse",([r])=>{const s=Yu.exec(lr(r));if(!s||s[9]===""&&!s[10])return null;if((s[7]||"").length>18||(s[9]||"").length>18)throw c("OverflowError","cannot fit 'int' into an index-sized integer");return new E([s[1]||null,s[2]||null,s[3]||"",!!s[4],!!s[5],!!s[6],BigInt(s[7]||0),s[8]||"",s[9]?BigInt(s[9]):null,s[10]||"",s[11]||""])}),O(e,"layout",([r,s,i,o,a])=>{const[l,u,f,,_,d,g,x,,p]=r.items,m=/^\d/.test(i),y={fill:l||(d&&m?"0":" "),sign:f,width:Number(g)},I=u||(d&&m?"=":">"),$=ti(j(s),y);if(y.width>4e6)throw c("MemoryError","");p&&(o=o.replace(/(\d{3})(?=\d)/g,"$1"+p));const q=(o||_&&m?".":"")+o+a;return x&&m&&(i=Ha(i,x,3,d&&I==="="?y.width-$.length-q.length:0)),Ya(y,$,"",i,q,I)})}),Ze("_functools",e=>{O(e,"reduce",(t,n)=>{const r=ae("reduce",t,n||X,["","","initial"],2,2);let s;try{s=re(r[1])}catch(o){throw o instanceof fe&&o.pyType==="TypeError"?c("TypeError","reduce() arg 2 must support iteration"):o}let i=r[2]!==void 0?r[2]:s();if(i===T)throw c("TypeError","reduce() of empty iterable with no initial value");for(let o=s();o!==T;o=s())Se(),i=B(r[0],[i,o],null);return i}),e.partial=$o,$o.fast=(t,n)=>{if(!t.length)throw c("TypeError","type 'partial' takes at least one argument");return dm(t[0],t.slice(1),n)},O(e,"cmp_to_key",(t,n)=>{const s=ae("cmp_to_key",t,n||X,["mycmp"],1)[0];return new Ee("K",i=>en(vo,{cmp:s,obj:i[0]}))}),O(e,"lru_cache",Y("lru_cache(maxsize=, typed=)",([t,n])=>{if(t!=null&&!ge(t)){if(ui(t))return $l(t,128,!1);throw c("TypeError","Expected first argument to be an integer, a callable, or None")}const r=t===void 0?128:t===null?null:Math.max(0,he(t));return n=n!==void 0&&j(n),de("decorating_function",s=>$l(s[0],r,n))})),O(e,"cache",Y("cache(user_function)",t=>$l(t[0],null,!1)))}),Ze("operator",e=>{const t={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and_:"&",or_:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"};for(const i in t){O(e,i,a=>(k(i,a,2,2),He(t[i],a[0],a[1])));const o="i"+i.replace(/_$/,"");O(e,o,a=>(k(o,a,2,2),Sn(t[i],a[0],a[1]))),e[`__${i.replace(/_$/,"")}__`]=e[i]}const n={lt:"<",le:"<=",eq:"==",ne:"!=",gt:">",ge:">="};for(const i in n)O(e,i,o=>(k(i,o,2,2),wr(n[i],o[0],o[1]))),e[`__${i}__`]=e[i];O(e,"neg",i=>Pn("-",i[0])),O(e,"pos",i=>Pn("+",i[0])),O(e,"invert",i=>Pn("~",i[0])),O(e,"not_",i=>!j(i[0])),O(e,"truth",i=>j(i[0])),O(e,"abs",i=>B(Xe.abs,i,null)),O(e,"index",i=>{const o=Te(i[0]);if(o===null)throw c("TypeError",`'${N(i[0])}' object cannot be interpreted as an integer`);return o}),O(e,"is_",i=>Ci(i[0],i[1])),O(e,"is_not",i=>!Ci(i[0],i[1])),O(e,"is_none",i=>i[0]===null),O(e,"is_not_none",i=>i[0]!==null),O(e,"contains",i=>jn(i[0],i[1])),O(e,"countOf",i=>{let o=0n;const a=re(i[0]);for(let l=a();l!==T;l=a())qt(l,i[1])&&o++;return o}),O(e,"indexOf",i=>{let o=0n;const a=re(i[0]);for(let l=a();l!==T;l=a(),o++)if(qt(l,i[1]))return o;throw c("ValueError","sequence.index(x): x not in sequence")});const r=i=>(i=Z(i),typeof i=="string"||Array.isArray(i)||i instanceof E||i instanceof v||ie(i)&&On(i,"__getitem__")&&!(i instanceof M));O(e,"concat",i=>{if(!r(i[0]))throw c("TypeError",`'${N(i[0])}' object can't be concatenated`);return He("+",i[0],i[1])}),O(e,"getitem",i=>ke(i[0],i[1])),O(e,"setitem",i=>(yt(i[0],i[1],i[2]),null)),O(e,"delitem",i=>(Qt(i[0],i[1]),null)),O(e,"length_hint",i=>{try{return It(i[0])}catch{return i.length>1?i[1]:0n}}),O(e,"call",(i,o)=>B(i[0],i.slice(1),o)),O(e,"itemgetter",i=>{if(!i.length)throw c("TypeError","itemgetter expected 1 argument, got 0");const o=i.slice(),a=new Ee("itemgetter",l=>o.length===1?ke(l[0],o[0]):new E(o.map(u=>ke(l[0],u))));return a.repr=()=>`operator.itemgetter(${o.map(J).join(", ")})`,a});const s=(i,o)=>{for(const a of o.split("."))i=Ye(i,a);return i};O(e,"attrgetter",i=>{if(!i.length)throw c("TypeError","attrgetter expected 1 argument, got 0");const o=i.map(a=>Me(a,"attribute name"));return new Ee("attrgetter",a=>o.length===1?s(a[0],o[0]):new E(o.map(l=>s(a[0],l))))}),O(e,"methodcaller",(i,o)=>{const a=Me(i[0],"method name"),l=i.slice(1);return new Ee("methodcaller",u=>Ie(u[0],a,l,o))});for(const i of["itemgetter","attrgetter","methodcaller"])e[i].of="";am(e,"1 neg pos invert not_ truth abs index is_none is_not_none,2 is_ is_not contains countOf indexOf concat getitem delitem,3 setitem,1-2 length_hint"),e.inv=de("inv",e.invert.fn),e.inv.of=e.invert.of});const Mo=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],Vc=["_","case","match","type"];function Co(e,t,n,r,s){const i=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;if(s){const _=new Set;t=t.map((d,g)=>{const x=!i.test(d)||Mo.includes(d)||d.startsWith("_")||_.has(d);return _.add(d),x?"_"+g:d})}for(const _ of[e,...t]){if(!i.test(_))throw c("ValueError",`Type names and field names must be valid identifiers: ${at(_)}`);if(Mo.includes(_))throw c("ValueError",`Type names and field names cannot be a keyword: ${at(_)}`)}const o=new Set;for(const _ of t){if(_.startsWith("_"))throw c("ValueError",`Field names cannot start with an underscore: ${at(_)}`);if(o.has(_))throw c("ValueError",`Encountered duplicate field name: ${at(_)}`);o.add(_)}if(n.length>t.length)throw c("TypeError","Got more default values than field names");const a=new K(e,[h.tuple]);a.mro=Zt(a),a.layout="tuple",a.user=!0,a.module=r||"__main__",a.slots=new Set;const l=t.length,u=l-n.length,f=(_,d,g)=>{const x=new Array(l);if(d.length>l)throw c("TypeError",`${e}.__new__() takes ${l+1} positional argument${l?"s":""} but ${d.length+1} were given`);for(let y=0;y<d.length;y++)x[y]=d[y];if(g)for(const y in g){const I=t.indexOf(y);if(I<0)throw fn(`${e}.__new__`,y,t);if(I<d.length)throw c("TypeError",`${e}.__new__() got multiple values for argument '${y}'`);x[I]=g[y]}const p=[];for(let y=0;y<l;y++)x[y]===void 0&&(y>=u?x[y]=n[y-u]:p.push(t[y]));if(p.length)throw c("TypeError",`${e}.__new__() missing ${qa(p.length,"required positional argument")}: ${Ra(p)}`);const m=new E(x);return m.cls=_,_!==a&&(m.d=new se),m};return a.d.__new__=new Tt(de("__new__",(_,d)=>f(_[0],_.slice(1),d))),t.forEach((_,d)=>{a.d[_]=new bt(de(_,g=>g[0].items[d]),null,null,`Alias for field number ${d}`),a.d[_].name=_}),a.d._fields=new E(t.slice()),a.d.__match_args__=new E(t.slice()),a.d._field_defaults=Bs(n.map((_,d)=>[t[u+d],_])),a.d.__repr__=oe("__repr__",_=>jt(_[0],`${_[0].cls.name}(`,")",()=>t.map((d,g)=>`${d}=${J(_[0].items[g])}`).join(", "))),a.d._asdict=oe("_asdict",_=>Bs(t.map((d,g)=>[d,_[0].items[g]]))),a.d._replace=oe("_replace",(_,d)=>{const g=_[0].items.slice();if(d)for(const x in d){const p=t.indexOf(x);if(p<0)throw c("ValueError",`Got unexpected field names: [${at(x)}]`);g[p]=d[x]}return B(_[0].cls,g,null)}),a.d._make=new Ge(de("_make",_=>{const d=te(_[1]);if(d.length!==l)throw c("TypeError",`Expected ${l} arguments, got ${d.length}`);return f(_[0],d,null)})),a.d.__getnewargs__=oe("__getnewargs__",_=>new E(_[0].items.slice())),a.d.__doc__=`${e}(${t.join(", ")})`,a.doc=a.d.__doc__,a}function hm(e){return e=Z(e),typeof e=="string"?e.replace(/,/g," ").split(/\s+/).filter(Boolean):te(e).map(t=>ce(t))}const Wm=e=>e.n,zr=(e,t)=>e.buf[e.h+t&e.buf.length-1];function Gc(e){const t=e.buf,n=new Array(t.length*2);for(let r=0;r<e.n;r++)n[r]=t[e.h+r&t.length-1];e.buf=n,e.h=0}function xs(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Gc(e),e.buf[e.h+e.n&e.buf.length-1]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&Wc(e))}function Ml(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Gc(e),e.h=e.h-1&e.buf.length-1,e.buf[e.h]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&Cl(e))}function Cl(e){if(!e.n)throw c("IndexError","pop from an empty deque");e.n--,e.state++;const t=e.h+e.n&e.buf.length-1,n=e.buf[t];return e.buf[t]=void 0,n}function Wc(e){if(!e.n)throw c("IndexError","pop from an empty deque");const t=e.buf[e.h];return e.buf[e.h]=void 0,e.h=e.h+1&e.buf.length-1,e.n--,e.state++,t}const Ve=e=>{const t=new Array(e.n);for(let n=0;n<e.n;n++)t[n]=zr(e,n);return t};function Br(e,t){let n=8;for(;n<t.length;)n*=2;e.buf=new Array(n);for(let r=0;r<t.length;r++)e.buf[r]=t[r];e.h=0,e.n=t.length,e.state++}function Fl(e,t,n){const r=Te(t);if(r===null)throw c("TypeError",`sequence index must be integer, not '${N(t)}'`);let s=Number(r);if(s<0&&(s+=e.n),s<0||s>=e.n)throw _s(r)?so(t,r,""):c("IndexError",`deque ${n}index out of range`);return s}const Ke=e=>{if(!(e instanceof ue&&e.q))throw c("TypeError",`descriptor requires a 'collections.deque' object but received '${N(e)}'`);return e.q},hi=st("deque","collections",{__init__:(e,t)=>{const[n,r]=ae("deque",e.slice(1),t||X,["iterable","maxlen"]);let s=null;if(r!=null){if(Te(r)===null)throw c("TypeError","an integer is required");if(s=he(r),s<0)throw c("ValueError","maxlen must be non-negative")}const i={buf:new Array(8),h:0,n:0,maxlen:s,state:0};if(e[0].q=i,n!==void 0){const o=re(n);for(let a=o();a!==T;a=o())Se(),xs(i,a)}return null},append:e=>(xs(Ke(e[0]),e[1]),null),appendleft:e=>(Ml(Ke(e[0]),e[1]),null),pop:e=>Cl(Ke(e[0])),popleft:e=>Wc(Ke(e[0])),extend:e=>{const t=Ke(e[0]),n=e[1]===e[0]?Ve(t):te(e[1]);for(const r of n)xs(t,r);return null},extendleft:e=>{const t=Ke(e[0]),n=e[1]===e[0]?Ve(t):te(e[1]);for(const r of n)Ml(t,r);return null},clear:e=>(Br(Ke(e[0]),[]),null),copy:e=>{const t=Ke(e[0]);return B(e[0].cls,[Ve(t),t.maxlen===null?null:BigInt(t.maxlen)],null)},__copy__:e=>Ie(e[0],"copy",[],null),count:e=>{const t=Ke(e[0]);let n=0n;for(let r=0;r<t.n;r++)qt(zr(t,r),e[1])&&n++;return n},index:e=>{const t=Ke(e[0]),[n,r]=ps(t.n,e.slice(1),1,"");for(let s=n;s<Math.min(r,t.n);s++)if(qt(zr(t,s),e[1]))return BigInt(s);throw c("ValueError","deque.index(x): x not in deque")},insert:e=>{const t=Ke(e[0]);if(t.maxlen!==null&&t.n>=t.maxlen)throw c("IndexError","deque already at its maximum size");const n=Ve(t);let r=he(e[1]);return r<0?(r+=n.length,r<0&&(r=0)):r>n.length&&(r=n.length),n.splice(r,0,e[2]),Br(t,n),null},remove:e=>{const t=Ke(e[0]),n=Ve(t);for(let r=0;r<n.length;r++)if(qt(n[r],e[1]))return n.splice(r,1),Br(t,n),null;throw c("ValueError","deque.remove(x): x not in deque")},reverse:e=>{const t=Ke(e[0]);return Br(t,Ve(t).reverse()),null},rotate:e=>{const t=Ke(e[0]);let n=e.length>1?he(e[1]):1;if(t.n<=1)return null;n%=t.n,n<0&&(n+=t.n);for(let r=0;r<n;r++)Ml(t,Cl(t));return null},maxlen:Le("maxlen",e=>e.q.maxlen===null?null:BigInt(e.q.maxlen)),__len__:e=>BigInt(Ke(e[0]).n),__bool__:e=>Ke(e[0]).n>0,__getitem__:e=>{const t=Ke(e[0]);if(e[1]instanceof $e)throw c("TypeError","sequence index must be integer, not 'slice'");return zr(t,Fl(t,e[1],""))},__setitem__:e=>{const t=Ke(e[0]);return t.buf[t.h+Fl(t,e[1],"")&t.buf.length-1]=e[2],null},__delitem__:e=>{const t=Ke(e[0]),n=Ve(t);return n.splice(Fl(t,e[1],""),1),Br(t,n),null},__contains__:e=>{const t=Ke(e[0]);for(let n=0;n<t.n;n++)if(qt(zr(t,n),e[1]))return!0;return!1},__iter__:e=>{const t=Ke(e[0]),n=t.state;let r=0;return new Fe(()=>{if(t.state!==n)throw c("RuntimeError","deque mutated during iteration");return r<t.n?zr(t,r++):T},"_collections._deque_iterator")},__reversed__:e=>{const t=Ke(e[0]);let n=t.n;return new Fe(()=>n>0?zr(t,--n):T,"_collections._deque_reverse_iterator")},__repr__:e=>{const t=Ke(e[0]);return jt(e[0],`${e[0].cls.name}([`,t.maxlen===null?"])":`], maxlen=${t.maxlen})`,()=>Ve(t).map(J).join(", "))},__eq__:e=>e[1]instanceof ue&&e[1].q?Un(Ve(e[0].q),Ve(e[1].q)):H,__ne__:e=>e[1]instanceof ue&&e[1].q?!Un(Ve(e[0].q),Ve(e[1].q)):H,__lt__:e=>e[1]instanceof ue&&e[1].q?yr("<",Ve(e[0].q),Ve(e[1].q)):H,__le__:e=>e[1]instanceof ue&&e[1].q?yr("<=",Ve(e[0].q),Ve(e[1].q)):H,__gt__:e=>e[1]instanceof ue&&e[1].q?yr(">",Ve(e[0].q),Ve(e[1].q)):H,__ge__:e=>e[1]instanceof ue&&e[1].q?yr(">=",Ve(e[0].q),Ve(e[1].q)):H,__add__:e=>{if(!(e[1]instanceof ue&&e[1].q))throw c("TypeError",`can only concatenate deque (not "${N(e[1])}") to deque`);const t=Ie(e[0],"copy",[],null);for(const n of Ve(e[1].q))xs(t.q,n);return t},__iadd__:e=>(Ie(e[0],"extend",[e[1]],null),e[0]),__mul__:e=>{const t=Ve(e[0].q),n=Ie(e[0],"copy",[],null),r=n.q.maxlen;if(Br(n.q,[]),Te(e[1])===null)throw c("TypeError",`can't multiply sequence by non-int of type '${N(e[1])}'`);let s=Math.max(0,vn(e[1]));if(r!==null&&t.length&&(s=Math.min(s,Math.ceil(r/t.length))),t.length*s>4e6)throw c("MemoryError","that would be way too long!");if(t.length)for(let i=0;i<s;i++)for(const o of t)xs(n.q,o);return n},__class_getitem__:new Ge(de("__class_getitem__",e=>new lt(e[0],[e[1]]))),__imul__:e=>{const t=Ie(e[0],"__mul__",[e[1]],null);return Br(e[0].q,Ve(t.q)),e[0]}},null,"0 clear copy pop popleft reverse,1 append appendleft count extend extendleft remove,0-1 rotate,1-3 index,2 insert");hi.d.__rmul__=oe("__rmul__",e=>Ie(e[0],"__mul__",[e[1]],null)),dl(hi),hi.d.__hash__=null,hi.seqMatch=!0;const Kc=st("defaultdict","collections",{__init__:(e,t)=>{const n=e[0],r=e.length>1?e[1]:null;if(r!==null&&!ui(r))throw c("TypeError","first argument must be callable or None");return n.factory=r,$r(n,e.slice(2),t||X,"defaultdict"),null},__missing__:e=>{const t=e[0];if(t.factory===null||t.factory===void 0)throw Dt(e[1]);const n=B(t.factory,[],null);return Ne(t,e[1],n),n},__repr__:e=>jt(e[0],`${e[0].cls.name}(`,")",()=>`${e[0].factory===null||e[0].factory===void 0?"None":J(e[0].factory)}, ${Ai(xn(e[0]))}`),copy:e=>{const t=B(e[0].cls,[e[0].factory===void 0?null:e[0].factory],null);for(const n of e[0].m.values())Ne(t,n[0],n[1]);return t},__copy__:e=>Ie(e[0],"copy",[],null),__or__:e=>{if(!(e[1]instanceof M))return H;const t=Ie(e[0],"copy",[],null);return Ft(t,e[1]),t},default_factory:Le("default_factory",e=>e.factory===void 0?null:e.factory,(e,t)=>{e.factory=t})},[h.dict],"0 copy");Kc.d.default_factory.fdel=de("default_factory",e=>(e[0].factory=null,null));const Dl=st("OrderedDict","collections",{move_to_end:(e,t)=>{const[n,r]=ae("move_to_end",e.slice(1),t||X,["key","last"],1),s=e[0],i=ht(s,n);if(i===void 0)throw Dt(n);if(ts(s,n),r===void 0||j(r))Ne(s,n,i);else{const o=[...s.m.values()];Ri(s.m),Ne(s,n,i);for(const a of o)Ne(s,a[0],a[1])}return null},popitem:(e,t)=>{const[n]=ae("popitem",e.slice(1),t||X,["last"]),r=e[0];if(!r.m.size)throw Dt("dictionary is empty");const s=[...r.m.keys()],i=n===void 0||j(n)?s[s.length-1]:s[0],o=r.m.get(i);return r.m.delete(i),new E([o[0],o[1]])},__repr__:e=>e[0].m.size?jt(e[0],`${e[0].cls.name}(`,")",()=>Ai(xn(e[0]))):`${e[0].cls.name}()`,__eq__:e=>{const t=e[0],n=e[1];if(!(n instanceof M))return H;if(!li(t,n))return!1;if(n.cls&&me(n.cls,Dl)){const r=[...t.m.values()],s=[...n.m.values()];for(let i=0;i<r.length;i++)if(!tt(r[i][0],s[i][0]))return!1}return!0},__ne__:e=>{const t=Ie(e[0],"__eq__",[e[1]],null);return t===H?t:!t},copy:e=>{const t=B(e[0].cls,[],null);for(const n of e[0].m.values())Ne(t,n[0],n[1]);return t},__copy__:e=>Ie(e[0],"copy",[],null),__reversed__:e=>ol.__reversed__(e[0]),__or__:e=>{if(!(e[1]instanceof M))return H;const t=Ie(e[0],"copy",[],null);return Ft(t,e[1]),t}},[h.dict],"0 copy");Dl.d.__hash__=null,Ze("_collections",e=>{e.deque=hi,e.defaultdict=Kc,e.OrderedDict=Dl,O(e,"namedtuple",Y("namedtuple(typename, field_names, *, rename=, defaults=, module=)",([t,n],r)=>{const s=r.defaults===null?[]:te(r.defaults),i=r.module!==null?ce(r.module):b.globals.__name__||"__main__";return Co(Me(t,"typename"),hm(n),s,i,j(r.rename))})),O(e,"_count_elements",t=>{const n=t[0],r=re(t[1]),s=n instanceof M&&(!n.cls||!F(n.cls,"__setitem__")&&!F(n.cls,"__getitem__")&&!F(n.cls,"get"));for(let i=r();i!==T;i=r())if(Se(),s){const o=ht(n,i);Ne(n,i,o===void 0?1n:typeof o=="bigint"?o+1n:He("+",o,1n))}else yt(n,i,He("+",Ie(n,"get",[i,0n],null),1n));return null})});const Hc={Hashable:"int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis",Iterable:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview",Iterator:"generator",Reversible:"list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque",Sized:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Container:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Collection:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Sequence:"str bytes bytearray list tuple range memoryview deque",MutableSequence:"list bytearray deque",ByteString:"bytes bytearray",Set:"set frozenset dict_keys dict_items",MutableSet:"set",Mapping:"dict",MutableMapping:"dict",MappingView:"dict_keys dict_values dict_items",KeysView:"dict_keys",ItemsView:"dict_items",ValuesView:"dict_values",Callable:"function builtin_function_or_method method type",Generator:"generator",Coroutine:"coroutine",Awaitable:"coroutine",AsyncGenerator:"async_generator",AsyncIterable:"async_generator",AsyncIterator:"async_generator",Buffer:"bytes bytearray memoryview"},gm={Hashable:["__hash__"],Iterable:["__iter__"],Iterator:["__iter__","__next__"],Reversible:["__reversed__","__iter__"],Sized:["__len__"],Container:["__contains__"],Collection:["__len__","__iter__","__contains__"],Callable:["__call__"],Generator:["__iter__","__next__","send","throw","close"],Awaitable:["__await__"],Coroutine:["__await__","send","throw","close"],AsyncIterable:["__aiter__"],AsyncIterator:["__aiter__","__anext__"],Buffer:["__buffer__"]},ym={Iterator:["Iterable"],Reversible:["Iterable"],Collection:["Sized","Iterable","Container"],Generator:["Iterator"],Sequence:["Reversible","Collection"],MutableSequence:["Sequence"],ByteString:["Sequence"],Set:["Collection"],MutableSet:["Set"],Mapping:["Collection"],MutableMapping:["Mapping"],MappingView:["Sized"],KeysView:["MappingView","Set"],ItemsView:["MappingView","Set"],ValuesView:["MappingView","Collection"],Coroutine:["Awaitable"],AsyncIterator:["AsyncIterable"],AsyncGenerator:["AsyncIterator"]};let Pr=null;function ql(){if(Pr)return Pr;Pr=Object.create(null);const e=r=>{const s=r[0];let i=0n;return new Fe(()=>{try{return ke(s,i++)}catch(o){if(o instanceof fe&&nt(o,h.IndexError))return T;throw o}},"iterator")},t={Iterator:{__iter__:r=>r[0]},Sequence:{__iter__:e,__contains__:r=>{const s=e([r[0]]).next;for(let i=s();i!==T;i=s())if(qt(i,r[1]))return!0;return!1},__reversed__:r=>{const s=r[0];let i=It(s);return new Fe(()=>i>0n?ke(s,--i):T,"reversed")},index:Y("Sequence.index(self, value, start=, stop=)",r=>{const s=Number(It(r[0])),[i,o]=ps(s,[r[2]===void 0?null:r[2],r[3]===void 0?null:r[3]],0);for(let a=i;a<o;a++){const l=ke(r[0],BigInt(a));if(qt(l,r[1]))return BigInt(a)}throw c("ValueError","")}),count:Y("Sequence.count(self, value)",r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==T;o=s())qt(o,r[1])&&i++;return i})},MutableSequence:{append:Y("MutableSequence.append(self, value)",r=>(Ie(r[0],"insert",[It(r[0]),r[1]],null),null)),extend:Y("MutableSequence.extend(self, values)",r=>{for(const s of te(r[1]))Ie(r[0],"append",[s],null);return null}),pop:Y("MutableSequence.pop(self, index=)",r=>{const s=r[1]===void 0?-1n:r[1],i=ke(r[0],s);return Qt(r[0],s),i}),remove:Y("MutableSequence.remove(self, value)",r=>(Qt(r[0],Ie(r[0],"index",[r[1]],null)),null)),reverse:r=>{const s=It(r[0]);for(let i=0n;i<s/2n;i++){const o=ke(r[0],i),a=ke(r[0],s-1n-i);yt(r[0],i,a),yt(r[0],s-1n-i,o)}return null},clear:r=>{for(;It(r[0])>0n;)Qt(r[0],-1n);return null},__iadd__:r=>(Ie(r[0],"extend",[r[1]],null),r[0])},Mapping:{get:Y("Mapping.get(self, key, default=)",r=>{try{return ke(r[0],r[1])}catch(s){if(s instanceof fe&&nt(s,h.KeyError))return r[2]===void 0?null:r[2];throw s}}),__contains__:r=>{try{return ke(r[0],r[1]),!0}catch(s){if(s instanceof fe&&nt(s,h.KeyError))return!1;throw s}},keys:r=>te(r[0]),items:r=>te(r[0]).map(s=>new E([s,ke(r[0],s)])),values:r=>te(r[0]).map(s=>ke(r[0],s)),__eq__:r=>{const s=r[1];if(!(s instanceof M||ie(s)&&On(s,"keys")))return H;const i=new M,o=new M;return Ft(i,r[0]),Ft(o,s),li(i,o)}},MutableMapping:{pop:Y("MutableMapping.pop(self, key, default=)",r=>{try{const s=ke(r[0],r[1]);return Qt(r[0],r[1]),s}catch(s){if(s instanceof fe&&nt(s,h.KeyError)&&r[2]!==void 0)return r[2];throw s}}),popitem:r=>{const s=re(r[0])();if(s===T)throw c("KeyError","");const i=ke(r[0],s);return Qt(r[0],s),new E([s,i])},clear:r=>{for(const s of te(r[0]))Qt(r[0],s);return null},update:(r,s)=>{const i=new M;$r(i,r.slice(1),s||X,"update");for(const o of i.m.values())yt(r[0],o[0],o[1]);return null},setdefault:Y("MutableMapping.setdefault(self, key, default=)",r=>{try{return ke(r[0],r[1])}catch(s){if(!(s instanceof fe&&nt(s,h.KeyError)))throw s;const i=r[2]===void 0?null:r[2];return yt(r[0],r[1],i),i}})}},n=r=>{if(Pr[r])return Pr[r];const s=(ym[r]||[]).map(n),i=st(r,"collections.abc",t[r]||{},s.length?s:[h.object]),o=new Set((Hc[r]||"").split(" ").filter(Boolean)),a=gm[r];return i.subhook=l=>{if(l instanceof K){for(const u of l.mro)if(!u.user&&o.has(u.name))return!0;if(r==="Iterator"&&l.mro.some(u=>u.name.endsWith("iterator")||u===h.enumerate||u===h.zip||u===h.map||u===h.filter||u===h.reversed)||r==="Iterable"&&l.mro.some(u=>u.name.endsWith("iterator")||u===h.enumerate||u===h.zip||u===h.map||u===h.filter||u===h.reversed)||a&&l.user&&a.every(u=>{const f=Re(l,u);return f!=null&&!(f instanceof Ee&&f.dflt)}))return!0}},i.d.__class_getitem__=new Ge(de("__class_getitem__",l=>new lt(l[0],l[1]instanceof E?l[1].items:[l[1]]))),i.d.register=new Ge(de("register",l=>{const u=i.subhook;return i.subhook=f=>f instanceof K&&(f===l[1]||f.mro.includes(l[1]))?!0:u(f),l[1]})),Pr[r]=i,i};for(const r of Object.keys(Hc))n(r);return Pr}Ze("collections.abc",e=>{Object.assign(e,ql())}),Ze("_collections_abc",e=>{Object.assign(e,ql())});const Es=2,gi=4,Ur=8,Ns=16,jr=32,ks=64,Is=256,wm="\\p{L}\\p{N}_";let yn=null;function Ue(e,t,n){yn||(yn=new K("PatternError",[h.Exception]),yn.mro=Zt(yn),yn.layout="exc",yn.module="re",yn.user=!0);const r=n===void 0?e:`${e} at position ${n}`,s=new fe("PatternError",r);return s.exc=An(yn,[r]),s.exc.d.msg=e,s.exc.d.pattern=t,s.exc.d.pos=n===void 0?null:BigInt(n),s}function bm(e,t){typeof e!="string"&&(e=Pe(rr(e)));let n=/^\(\?([aiLmsux]+)\)/.exec(e);for(;n;){for(const m of n[1])t|={a:Is,i:Es,L:gi,m:Ur,s:Ns,u:jr,x:ks}[m];e=e.slice(n[0].length),n=/^\(\?([aiLmsux]+)\)/.exec(e)}const r=!!(t&Is),s=!!(t&ks),i=r?"A-Za-z0-9_":wm,o=r?" \\t\\n\\r\\f\\v":or,a=new Map,l=[];let u="",f=0,_=0,d=!1;const g=e.length,x=m=>/[\^$\\.*+?()[\]{}|/]/.test(m)?"\\"+m:m===`
`?"\\n":m,p=m=>{const y=e[f++];if(y===void 0)throw Ue("bad escape (end of pattern)",e,f-1);switch(y){case"d":return r?m?"0-9":"[0-9]":"\\p{Nd}";case"D":return r?"[^0-9]":"\\P{Nd}";case"w":return m?i:`[${i}]`;case"W":return m?"\\W":`[^${i}]`;case"s":return m?o:`[${o}]`;case"S":return m?"\\S":`[^${o}]`;case"b":return m?"\\x08":`(?:(?<=[${i}])(?![${i}])|(?<![${i}])(?=[${i}]))`;case"B":return`(?:(?<=[${i}])(?=[${i}])|(?<![${i}])(?![${i}]))`;case"A":return"(?<![\\s\\S])";case"Z":case"z":return"(?![\\s\\S])";case"n":return"\\n";case"t":return"\\t";case"r":return"\\r";case"f":return"\\f";case"v":return"\\v";case"a":return"\\x07";case"x":{const I=/^[0-9a-fA-F]{2}/.exec(e.slice(f));if(!I)throw Ue("incomplete escape \\x",e,f-2);return f+=2,x(String.fromCharCode(parseInt(I[0],16)))}case"u":case"U":{const I=y==="u"?4:8,$=new RegExp(`^[0-9a-fA-F]{${I}}`).exec(e.slice(f));if(!$)throw Ue(`incomplete escape \\${y}`,e,f-2);return f+=I,x(String.fromCodePoint(parseInt($[0],16)))}case"N":throw Ue("named Unicode escapes are not supported here",e,f-2)}if(y>="0"&&y<="9"){if(y==="0"||m&&y<="7"){let $=y;for(;$.length<3&&/[0-7]/.test(e[f]||"");)$+=e[f++];return x(String.fromCharCode(parseInt($,8)))}if(m)throw Ue(`bad escape \\${y}`,e,f-2);let I=y;if(/[0-9]/.test(e[f]||"")){if(/[0-7]/.test(y)&&/[0-7]/.test(e[f])&&/[0-7]/.test(e[f+1]||"")){const $=y+e[f]+e[f+1];return f+=2,x(String.fromCharCode(parseInt($,8)))}I+=e[f++]}if(Number(I)>_)throw Ue(`invalid group reference ${I}`,e,f-I.length);return`\\${I}(?:)`}if(/[A-Za-z]/.test(y))throw Ue(`bad escape \\${y}`,e,f-2);return m&&(y==="-"||y==="]"||y==="\\"||y==="^"||y==="[")?"\\"+y:x(y)};for(;f<g;){let m=e[f];if(s&&/\s/.test(m)){f++;continue}if(s&&m==="#"){for(;f<g&&e[f]!==`
`;)f++;continue}if(m==="\\"){f++;const y=p(!1);u+=y,d=!/^\(\?<?[=!]/.test(y)&&y!=="(?<![\\s\\S])"&&y!=="(?![\\s\\S])";continue}if(m==="["){f++;let y="[";for(e[f]==="^"&&(y+="^",f++),e[f]==="]"&&(y+="\\]",f++);f<g&&e[f]!=="]";){const I=e[f];if(I==="\\"){f++,y+=p(!0);continue}if(I==="["){y+="\\[",f++;continue}if(I==="&"||I==="~"||I==="|"){y+=I,f++;continue}y+=I===`
`?"\\n":I,f++}if(f>=g)throw Ue("unterminated character set",e,u.length);f++,u+=y+"]",d=!0;continue}if(m==="("){if(e[f+1]==="?"){const y=e.slice(f+2);if(y.startsWith("P<")||y[0]==="<"&&y[1]!=="="&&y[1]!=="!"){const $=y.startsWith("P<")?4:3,q=e.indexOf(">",f+$),D=e.slice(f+$,q);if(q<0||!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(D))throw Ue(`bad character in group name ${at(D)}`,e,f+$);if(a.has(D))throw Ue(`redefinition of group name ${at(D)} as group ${_+1}; was group ${a.get(D)}`,e,f+$);_++,a.set(D,_),l.push(f),u+=`(?<${D}>`,f=q+1,d=!1;continue}if(y.startsWith("P=")){const $=e.indexOf(")",f),q=e.slice(f+4,$);if(!a.has(q))throw Ue(`unknown group name ${at(q)}`,e,f+4);u+=`\\k<${q}>`,f=$+1,d=!0;continue}if(y[0]==="#"){const $=e.indexOf(")",f);f=$<0?g:$+1;continue}if(y[0]===":"||y[0]==="="||y[0]==="!"||y.startsWith("<=")||y.startsWith("<!")){const $=y[0]==="<"?4:3;l.push(f),u+=e.slice(f,f+$),f+=$,d=!1;continue}const I=/^([aiLmsux]*)(?:-([imsx]+))?:/.exec(y);if(I){for(const $ of I[1])t|={a:Is,i:Es,L:gi,m:Ur,s:Ns,u:jr,x:ks}[$];l.push(f),u+="(?:",f+=2+I[0].length,d=!1;continue}throw/^[aiLmsux]+\)/.test(y)?Ue("global flags not at the start of the expression",e,f):Ue(y[0]===">"?"atomic groups are not supported here":y[0]==="("?"conditional groups are not supported here":`unknown extension ?${y[0]||""}`,e,f+1)}l.push(f),_++,u+="(",f++,d=!1;continue}if(m===")"){if(!l.length)throw Ue("unbalanced parenthesis",e,f);l.pop(),u+=")",f++,d=!0;continue}if(m==="."){u+=t&Ns?"[\\s\\S]":"[^\\n]",f++,d=!0;continue}if(m==="^"){u+=t&Ur?"(?:(?<![\\s\\S])|(?<=\\n))":"(?<![\\s\\S])",f++,d=!1;continue}if(m==="$"){u+=t&Ur?"(?=\\n|(?![\\s\\S]))":"(?=\\n?(?![\\s\\S]))",f++,d=!1;continue}if(m==="*"||m==="+"||m==="?"||m==="{"){let y=m;if(m==="{"){const I=/^\{(\d*)(?:(,)(\d*))?\}/.exec(e.slice(f));if(!I||I[1]===""&&I[2]===void 0){u+="\\{",f++,d=!0;continue}if(I[1]!==""&&I[3]!==void 0&&I[3]!==""&&Number(I[3])<Number(I[1]))throw Ue("min repeat greater than max repeat",e,f+1);y=`{${I[1]||"0"}${I[2]?","+(I[3]||""):""}}`,f+=I[0].length}else f++;if(!d)throw Ue(u.endsWith("*")||u.endsWith("+")||u.endsWith("?")||u.endsWith("}")?"multiple repeat":"nothing to repeat",e,f-1);if(e[f]==="?")y+="?",f++;else if(e[f]==="+")throw Ue("possessive quantifiers are not supported here",e,f);u+=y,d=!1;continue}if(m==="}"){u+="\\}",f++,d=!0;continue}if(m==="|"){u+="|",f++,d=!1;continue}u+=x(m),f++,d=!0}if(l.length)throw Ue("missing ), unterminated subpattern",e,l.pop());return{src:u,flags:t|(r?0:jr),groups:_,names:a,jsFlags:"du"+(t&Es?"i":"")}}const yi=new Map;let wi=null,Rl=null;function Ts(e,t){if(e instanceof ue&&e.cls===wi){if(t)throw c("ValueError","cannot process flags argument with a compiled pattern");return e}if(typeof e!="string"&&!(e instanceof v))throw c("TypeError","first argument must be string or compiled pattern");const n=(typeof e=="string"?"s":"b")+t+":"+(typeof e=="string"?e:Pe(e.a));let r=yi.get(n);if(!r){const s=bm(e,t);let i,o,a;try{i=new RegExp(s.src,s.jsFlags+"g"),o=new RegExp(s.src,s.jsFlags+"y"),a=new RegExp(`(?:${s.src})(?![\\s\\S])`,s.jsFlags+"y")}catch(l){throw Ue(String(l.message).replace(/^Invalid regular expression: (\/.*\/\w*: )?/s,""),e)}r=en(wi,{t:s,g:i,y:o,full:a,src:e,bytes:typeof e!="string"}),yi.size>200&&yi.clear(),yi.set(n,r)}return r}const cr=(e,t)=>{if(typeof t!="string"&&!(t instanceof v))throw c("TypeError",`expected string or bytes-like object, got '${N(t)}'`);if(e.bytes){if(typeof t=="string")throw c("TypeError","cannot use a bytes pattern on a string-like object");return Pe(t.a)}if(typeof t!="string")throw c("TypeError","cannot use a string pattern on a bytes-like object");return t},Fo=(e,t)=>wn(e)?Qa(e,t):t,Yc=(e,t)=>wn(e)?nc(e,t):t;function Ll(e,t,n){const r=qe(e);let s=t==null?0:he(t),i=n==null?r:he(n);return s<0&&(s=0),s>r&&(s=r),i<0&&(i=0),i>r&&(i=r),[s,i]}function zl(e,t,n,r,s){return en(Rl,{p:e,s:t,m:n,pos:r,endpos:s})}function Do(e,t,n,r,s){const i=cr(e,n),[o,a]=Ll(i,r,s),l=a<qe(i)?i.slice(0,Fo(i,a)):i,u=t==="match"?e.y:t==="full"?e.full:e.g;if(u.lastIndex=Fo(i,o),o>a)return null;const f=u.exec(l);return f?zl(e,n,f,o,a):null}function qo(e,t,n,r,s,i){const o=cr(e,t),[a,l]=Ll(o,n,r),u=l<qe(o)?o.slice(0,Fo(o,l)):o,f=e.g;f.lastIndex=Fo(o,a);let _=0;for(;f.lastIndex<=u.length&&(s<=0||_<s);){Se();const d=f.exec(u);if(!d)break;if(_++,i(d,o,a,l),d[0]===""){if(d.index>=u.length)break;f.lastIndex=d.index+(u.codePointAt(d.index)>65535?2:1)}}}const Vr=(e,t)=>{const n=e.m[t];return n===void 0?null:e.p.bytes?mn(n,!1):n};function Ss(e,t){if(typeof t=="string"){const r=e.p.t.names.get(t);if(r===void 0)throw c("IndexError","no such group");return r}const n=Te(t);if(n===null||n<0n||n>BigInt(e.p.t.groups))throw c("IndexError","no such group");return Number(n)}function Ro(e,t){const n=e.m.indices[t];if(!n)return[-1,-1];const r=e.p.bytes?Pe(e.s.a):e.s;return[Yc(r,n[0]),Yc(r,n[1])]}function Xc(e,t){let n="";for(let r=0;r<t.length;r++){const s=t[r];if(s!=="\\"){n+=s;continue}const i=t[++r];if(i===void 0)throw Ue("bad escape (end of pattern)",t,r-1);if(i==="g"){const a=/^<([^>]*)>/.exec(t.slice(r+1));if(!a)throw Ue("missing <",t,r+1);const l=a[1];let u;if(/^\d+$/.test(l)){if(u=Number(l),u>e.p.t.groups)throw Ue(`invalid group reference ${l}`,t,r+2)}else if(u=e.p.t.names.get(l),u===void 0)throw c("IndexError",`unknown group name '${l}'`);n+=e.m[u]===void 0?"":e.m[u],r+=a[0].length;continue}if(/[0-9]/.test(i)){let a=i;if(/[0-9]/.test(t[r+1]||"")&&(a+=t[++r]),i==="0"||a.length===2&&/[0-7]/.test(t[r+1]||"")&&/^[0-7]+$/.test(a)){let u=a;for(;u.length<3&&/[0-7]/.test(t[r+1]||"");)u+=t[++r];n+=String.fromCharCode(parseInt(u,8)&255);continue}const l=Number(a);if(l>e.p.t.groups)throw Ue(`invalid group reference ${l}`,t,r-a.length+1);n+=e.m[l]===void 0?"":e.m[l];continue}const o={n:`
`,t:"	",r:"\r",f:"\f",v:"\v",a:"\x07",b:"\b","\\":"\\"}[i];if(o!==void 0){n+=o;continue}if(/[A-Za-z]/.test(i))throw Ue(`bad escape \\${i}`,t,r-1);n+="\\"+i}return n}function Bl(e,t,n,r,s){t=Z(t),n=Z(n);const i=cr(e,n);let o="",a=0,l=0;const u=!(typeof t=="string"||t instanceof v),f=u?null:cr(e,t),_=!u&&!f.includes("\\");qo(e,n,void 0,void 0,r,(g,x)=>{if(o+=x.slice(a,g.index),u){const p=B(t,[zl(e,n,g,0,qe(i))],null);o+=cr(e,p)}else o+=_?f:Xc({p:e,m:g,s:n},f);a=g.index+g[0].length,l++}),o+=i.slice(a);const d=e.bytes?mn(o,!1):o;return s?new E([d,BigInt(l)]):d}function Zc(e,t,n){const r=cr(e,t),s=[];let i=0;const o=a=>a===void 0?null:e.bytes?mn(a,!1):a;return qo(e,t,void 0,void 0,n,a=>{s.push(o(r.slice(i,a.index)));for(let l=1;l<=e.t.groups;l++)s.push(o(a[l]));i=a.index+a[0].length}),s.push(o(r.slice(i))),s}function Jc(e,t,n,r){const s=[],i=o=>o===void 0?e.bytes?new v([],!1):"":e.bytes?mn(o,!1):o;return qo(e,t,n,r,0,o=>{const a=e.t.groups;if(a===0)s.push(i(o[0]));else if(a===1)s.push(i(o[1]));else{const l=[];for(let u=1;u<=a;u++)l.push(i(o[u]));s.push(new E(l))}}),s}function Qc(e,t,n,r){const s=[];qo(e,t,n,r,0,u=>s.push(u));const i=cr(e,t),[o,a]=Ll(i,n,r);let l=0;return new Fe(()=>l<s.length?zl(e,t,s[l++],o,a):T,"callable_iterator")}const xm=e=>{const t=[];for(const[n,r]of[[Es,"IGNORECASE"],[gi,"LOCALE"],[Ur,"MULTILINE"],[Ns,"DOTALL"],[jr,"UNICODE"],[ks,"VERBOSE"],[Is,"ASCII"]])e&n&&t.push("re."+r);return t.join("|")},e_=e=>new Tt(de("__new__",()=>{throw c("TypeError",`cannot create '${e}' instances`)}));wi=st("Pattern","re",{__new__:e_("re.Pattern"),match:(e,t)=>{const[n,r,s]=ae("match",e.slice(1),t||X,["string","pos","endpos"],1);return Do(e[0],"match",n,r,s)},fullmatch:(e,t)=>{const[n,r,s]=ae("fullmatch",e.slice(1),t||X,["string","pos","endpos"],1);return Do(e[0],"full",n,r,s)},search:(e,t)=>{const[n,r,s]=ae("search",e.slice(1),t||X,["string","pos","endpos"],1);return Do(e[0],"search",n,r,s)},findall:(e,t)=>{const[n,r,s]=ae("findall",e.slice(1),t||X,["string","pos","endpos"],1);return Jc(e[0],n,r,s)},finditer:(e,t)=>{const[n,r,s]=ae("finditer",e.slice(1),t||X,["string","pos","endpos"],1);return Qc(e[0],n,r,s)},sub:(e,t)=>{const[n,r,s]=ae("sub",e.slice(1),t||X,["repl","string","count"],2);return Bl(e[0],n,r,s===void 0?0:he(s),!1)},subn:(e,t)=>{const[n,r,s]=ae("subn",e.slice(1),t||X,["repl","string","count"],2);return Bl(e[0],n,r,s===void 0?0:he(s),!0)},split:(e,t)=>{const[n,r]=ae("split",e.slice(1),t||X,["string","maxsplit"],1);return Zc(e[0],n,r===void 0?0:he(r))},pattern:Le("pattern",e=>e.src),flags:Le("flags",e=>BigInt(e.t.flags)),groups:Le("groups",e=>BigInt(e.t.groups)),groupindex:Le("groupindex",e=>Bs([...e.t.names].map(([t,n])=>[t,BigInt(n)]))),__repr__:e=>{const t=e[0].t.flags&~jr;return`re.compile(${J(e[0].src)}${t?", "+xm(t):""})`},__eq__:e=>e[1]instanceof ue&&e[1].cls===wi?tt(e[0].src,e[1].src)&&e[0].t.flags===e[1].t.flags:H,__hash__:e=>on(new E([e[0].src,BigInt(e[0].t.flags)]))}),Rl=st("Match","re",{__new__:e_("re.Match"),group:e=>{const t=e[0];return e.length<=1?Vr(t,0):e.length===2?Vr(t,Ss(t,e[1])):new E(e.slice(1).map(n=>Vr(t,Ss(t,n))))},__getitem__:e=>Vr(e[0],Ss(e[0],e[1])),groups:(e,t)=>{const[n]=ae("groups",e.slice(1),t||X,["default"]),r=[];for(let s=1;s<=e[0].p.t.groups;s++){const i=Vr(e[0],s);r.push(i===null&&n!==void 0?n:i)}return new E(r)},groupdict:(e,t)=>{const[n]=ae("groupdict",e.slice(1),t||X,["default"]);return Bs([...e[0].p.t.names].map(([r,s])=>{const i=Vr(e[0],s);return[r,i===null&&n!==void 0?n:i]}))},start:e=>BigInt(Ro(e[0],e.length>1?Ss(e[0],e[1]):0)[0]),end:e=>BigInt(Ro(e[0],e.length>1?Ss(e[0],e[1]):0)[1]),span:e=>new E(Ro(e[0],e.length>1?Ss(e[0],e[1]):0).map(BigInt)),expand:(e,t)=>{const[n]=ae("expand",e.slice(1),t||X,["template"],1),r=Xc(e[0],cr(e[0].p,n));return e[0].p.bytes?mn(r,!1):r},string:Le("string",e=>e.s),re:Le("re",e=>e.p),pos:Le("pos",e=>BigInt(e.pos)),endpos:Le("endpos",e=>BigInt(e.endpos)),lastindex:Le("lastindex",e=>{let t=-1,n=-1;for(let r=1;r<=e.p.t.groups;r++){const s=e.m.indices[r];s&&s[1]>n&&(t=r,n=s[1])}return t<0?null:BigInt(t)}),lastgroup:Le("lastgroup",e=>{const t=Ye(e,"lastindex");if(t===null)return null;for(const[n,r]of e.p.t.names)if(BigInt(r)===t)return n;return null}),__repr__:e=>{const[t,n]=Ro(e[0],0);return`<re.Match object; span=(${t}, ${n}), match=${J(Vr(e[0],0))}>`},__bool__:()=>!0},null,"0-1 start end span"),Ze("re",e=>{Object.assign(e,{I:BigInt(Es),IGNORECASE:BigInt(Es),M:BigInt(Ur),MULTILINE:BigInt(Ur),S:BigInt(Ns),DOTALL:BigInt(Ns),X:BigInt(ks),VERBOSE:BigInt(ks),A:BigInt(Is),ASCII:BigInt(Is),U:BigInt(jr),UNICODE:BigInt(jr),L:BigInt(gi),LOCALE:BigInt(gi),NOFLAG:0n,DEBUG:128n}),Ue(""),e.error=yn,e.PatternError=yn,e.Pattern=wi,e.Match=Rl;const t=n=>n==null?0:Number(ne(n));O(e,"compile",Y("compile(pattern, flags=)",([n,r])=>Ts(n,t(r))));for(const[n,r]of[["match","match"],["fullmatch","full"],["search","search"]])O(e,n,Y(n+"(pattern, string, flags=)",([s,i,o])=>Do(Ts(s,t(o)),r,i)));O(e,"findall",Y("findall(pattern, string, flags=)",([n,r,s])=>Jc(Ts(n,t(s)),r))),O(e,"finditer",Y("finditer(pattern, string, flags=)",([n,r,s])=>Qc(Ts(n,t(s)),r)));for(const[n,r]of[["sub",!1],["subn",!0]])O(e,n,Y(n+"(pattern, repl, string, count=, flags=)",([s,i,o,a,l])=>Bl(Ts(s,t(l)),i,o,a===void 0?0:he(a),r)));O(e,"split",Y("split(pattern, string, maxsplit=, flags=)",([n,r,s,i])=>Zc(Ts(n,t(i)),r,s===void 0?0:he(s)))),O(e,"escape",Y("escape(pattern)",n=>{const r=s=>s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g,i=>"\\"+i);return n[0]instanceof v?mn(r(Pe(n[0].a)),!1):r(Me(n[0],"pattern"))})),O(e,"purge",n=>{if(n.length)throw c("TypeError",`purge() takes 0 positional arguments but ${n.length} ${n.length>1?"were":"was"} given`);return yi.clear(),null})});let Mn=null;function pt(e,t,n){Mn||(Mn=new K("JSONDecodeError",[h.ValueError]),Mn.mro=Zt(Mn),Mn.layout="exc",Mn.module="json.decoder",Mn.user=!0);const r=t.slice(0,n),s=(r.match(/\n/g)||[]).length+1,i=n-r.lastIndexOf(`
`),o=`${e}: line ${s} column ${i} (char ${n})`,a=new fe("JSONDecodeError",o);return a.exc=An(Mn,[o]),Object.assign(a.exc.d,{msg:e,doc:t,pos:BigInt(n),lineno:BigInt(s),colno:BigInt(i)}),a}function Pl(e,t,n){const r=e,s=r.length;let i=n||0;const o=()=>{for(;i<s&&(r[i]===" "||r[i]==="	"||r[i]===`
`||r[i]==="\r");)i++},a=()=>{const _=i++;let d="";for(;;){const g=i;for(;i<s&&r[i]!=='"'&&r[i]!=="\\"&&r.charCodeAt(i)>=32;)i++;if(d+=r.slice(g,i),i>=s)throw pt("Unterminated string starting at",r,_);const x=r[i];if(x==='"')return i++,d;if(x!=="\\")throw pt("Invalid control character at",r,i);const p=r[i+1];if(p===void 0)throw pt("Unterminated string starting at",r,_);const m={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[p];if(m!==void 0){d+=m,i+=2;continue}if(p!=="u")throw pt("Invalid \\escape",r,i);const y=r.slice(i+2,i+6);if(!/^[0-9a-fA-F]{4}$/.test(y))throw pt("Invalid \\uXXXX escape",r,i+1);d+=String.fromCharCode(parseInt(y,16)),i+=6}},l=_=>{if(_>900)throw c("RecursionError","maximum recursion depth exceeded while decoding a JSON document");const d=r[i];if(d==='"')return a();if(d==="{"){i++,o();const x=[];if(r[i]==="}")return i++,u(x);for(;;){if(r[i]!=='"')throw pt(x.length?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",r,i);const p=a();if(o(),r[i]!==":")throw pt("Expecting ':' delimiter",r,i);if(i++,o(),i>=s)throw pt("Expecting value",r,i);if(x.push([p,l(_+1)]),o(),r[i]==="}")return i++,u(x);if(r[i]!==",")throw pt("Expecting ',' delimiter",r,i);if(i++,o(),r[i]!=='"')throw pt(r[i]==="}"?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",r,r[i]==="}"?i-1-(r.slice(0,i).length-r.slice(0,i).trimEnd().length):i)}}if(d==="["){i++,o();const x=[];if(r[i]==="]")return i++,x;for(;;){if(i>=s)throw pt("Expecting value",r,i);if(x.push(l(_+1)),o(),r[i]==="]")return i++,x;if(r[i]!==",")throw pt("Expecting ',' delimiter",r,i);const p=i;if(i++,o(),r[i]==="]")throw pt("Illegal trailing comma before end of array",r,p)}}const g=/^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(r.slice(i,i+400));if(g&&g[0]!=="-")return i+=g[0].length,g[1]||g[2]?t.parseFloat?B(t.parseFloat,[g[0]],null):parseFloat(g[0]):t.parseInt?B(t.parseInt,[g[0]],null):fi(g[0],10);for(const[x,p]of[["null",null],["true",!0],["false",!1]])if(r.startsWith(x,i))return i+=x.length,p;for(const[x,p]of[["NaN",NaN],["Infinity",1/0],["-Infinity",-1/0]])if(r.startsWith(x,i))return i+=x.length,t.parseConstant?B(t.parseConstant,[x],null):p;throw pt("Expecting value",r,i)},u=_=>{if(t.pairsHook)return B(t.pairsHook,[_.map(g=>new E(g))],null);const d=new M;for(const[g,x]of _)Ne(d,g,x);return t.hook?B(t.hook,[d],null):d};if(n===void 0&&o(),i>=s)throw pt("Expecting value",r,i);const f=l(0);if(n!==void 0)return[f,BigInt(i)];if(o(),i<s)throw pt("Extra data",r,i);return f}function t_(e,t){let n='"';for(const r of e){const s=r.codePointAt(0);if(r==='"')n+='\\"';else if(r==="\\")n+="\\\\";else if(s<32)n+={8:"\\b",9:"\\t",10:"\\n",12:"\\f",13:"\\r"}[s]||"\\u"+s.toString(16).padStart(4,"0");else if(t&&s>126)if(s>65535){const i=s-65536;n+="\\u"+(55296+(i>>10)).toString(16)+"\\u"+(56320+(i&1023)).toString(16)}else n+="\\u"+s.toString(16).padStart(4,"0");else n+=r}return n+'"'}function n_(e,t){const n=new Set,r=i=>{if(Number.isFinite(i))return Rn(i);if(!t.allowNan)throw c("ValueError",`Out of range float values are not JSON compliant: ${Rn(i)}`);return Number.isNaN(i)?"NaN":i>0?"Infinity":"-Infinity"},s=(i,o)=>{if(Se(),i=Z(i),i==null)return"null";if(i===!0)return"true";if(i===!1)return"false";if(typeof i=="string")return t_(i,t.ascii);if(typeof i=="bigint")return Zr(i);if(typeof i=="number")return r(i);if(Array.isArray(i)||i instanceof E){const a=Array.isArray(i)?i:i.items;if(!a.length)return"[]";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const l=a.map(f=>s(f,o+1));if(n.delete(i),t.indent===null)return"["+l.join(t.itemSep)+"]";const u=`
`+t.indent.repeat(o+1);return"["+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"]"}if(i instanceof M){if(!i.m.size)return"{}";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);let a=[...i.m.values()];if(t.sortKeys){const f=a.map(_=>_[0]);po(f,null,!1),a=f.map(_=>[_,ht(i,_)])}const l=[];for(const[f,_]of a){const d=Z(f);let g;if(typeof d=="string")g=d;else if(d===!0)g="true";else if(d===!1)g="false";else if(d===null)g="null";else if(typeof d=="bigint")g=Zr(d);else if(typeof d=="number")g=r(d);else{if(t.skipKeys)continue;throw c("TypeError",`keys must be str, int, float, bool or None, not ${N(d)}`)}l.push(t_(g,t.ascii)+t.keySep+s(_,o+1))}if(n.delete(i),t.indent===null)return"{"+l.join(t.itemSep)+"}";const u=`
`+t.indent.repeat(o+1);return"{"+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"}"}if(t.dflt!==null){if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const a=s(B(t.dflt,[i],null),o);return n.delete(i),a}throw r_(i)};return s(e,0)}const r_=e=>c("TypeError",`Object of type ${xe(e).name} is not JSON serializable`);function s_(e){const t=Lr("JSONEncoder.__init__",e,["skipkeys","ensure_ascii","check_circular","allow_nan","indent","separators","default","sort_keys"]);let n=t.indent===void 0||t.indent===null?null:typeof t.indent=="string"?t.indent:" ".repeat(Math.max(0,he(t.indent))),r=n===null?", ":",",s=": ";if(t.separators!==void 0&&t.separators!==null){const i=te(t.separators);r=Me(i[0],"separator"),s=Me(i[1],"separator")}return{indent:n,itemSep:r,keySep:s,skipKeys:t.skipkeys!==void 0&&j(t.skipkeys),ascii:t.ensure_ascii===void 0||j(t.ensure_ascii),allowNan:t.allow_nan===void 0||j(t.allow_nan),dflt:t.default===void 0?null:t.default,sortKeys:t.sort_keys!==void 0&&j(t.sort_keys)}}function i_(e){const t=Lr("JSONDecoder.__init__",e,["object_hook","parse_float","parse_int","parse_constant","object_pairs_hook","strict"]),n=r=>t[r]===void 0?null:t[r];return{hook:n("object_hook"),parseFloat:n("parse_float"),parseInt:n("parse_int"),parseConstant:n("parse_constant"),pairsHook:n("object_pairs_hook")}}Ze("json",e=>{pt("","",0),e.JSONDecodeError=Mn,e.JSONEncoder=st("JSONEncoder","json.encoder",{__init__:(a,l)=>(t("JSONEncoder",a),a[0].opts=s_(l),null),default:Y("JSONEncoder.default(self, o)",a=>{throw r_(a[1])}),encode:Y("JSONEncoder.encode(self, o)",a=>n_(a[1],{...a[0].opts,dflt:a[0].opts.dflt||Ye(a[0],"default")})),iterencode:Y("JSONEncoder.iterencode(self, o)",a=>Ga([Ie(a[0],"encode",[a[1]],null)]))}),e.JSONDecoder=st("JSONDecoder","json.decoder",{__init__:(a,l)=>(t("JSONDecoder",a),a[0].opts=i_(l),null),decode:Y("JSONDecoder.decode(self, s)",a=>Pl(o(a[1]),a[0].opts)),raw_decode:Y("JSONDecoder.raw_decode(self, s, idx=)",a=>new E(Pl(o(a[1]),a[0].opts,a[2]===void 0?0:he(a[2]))))});const t=(a,l)=>{if(l.length>1)throw c("TypeError",`${a}.__init__() takes 1 positional argument but ${l.length} were given`)},n=(a,l)=>{const u=Y(a,d=>d),f={},_={};for(const d in l||{})(new RegExp(`\\b${d}\\b`).test(a)?f:_)[d]=l[d];return[d=>u(d,f),_]},r=(a,l,u,f)=>{const _=a.cls;return delete a.cls,_==null?f(a):Ie(B(_,[],a),l,[u],null)},s=(a,l)=>r(l,"encode",a,u=>n_(a,s_(u))),i=(a,l)=>(a=o(a),r(l,"decode",a,u=>Pl(a,i_(u))));O(e,"dumps",(a,l)=>{const[u,f]=n("dumps(obj)",l);return s(u(a)[0],f)}),O(e,"dump",(a,l)=>{const[u,f]=n("dump(obj, fp)",l),[_,d]=u(a);return Ie(d,"write",[s(_,f)],null),null});const o=a=>typeof a=="string"?a:a instanceof v?si(a.a,"utf-8"):(()=>{throw c("TypeError",`the JSON object must be str, bytes or bytearray, not ${N(a)}`)})();O(e,"loads",(a,l)=>{const[u,f]=n("loads(s)",l);return i(u(a)[0],f)}),O(e,"load",(a,l)=>{const[u,f]=n("load(fp)",l);return i(Ie(u(a)[0],"read",[],null),f)})});function Em(e){if(e===null||typeof e!="object"||e instanceof K||e instanceof Ce||e instanceof Ee||e instanceof Je)return e;if(e.cls){const n=F(e.cls,"__copy__");if(n!==void 0)return U(n,e,[])}if(e instanceof E&&!e.cls||e instanceof G&&e.frozen&&!e.cls||e instanceof v&&!e.mut||e instanceof Oe||e instanceof z||e instanceof Xr||e instanceof $e)return e;let t;if(Array.isArray(e))t=e.slice(),e.cls&&(t.cls=e.cls);else if(e instanceof M)t=xn(e),e.cls&&(t.cls=e.cls,e.factory!==void 0&&(t.factory=e.factory));else if(e instanceof G)t=Lt(e,e.frozen),e.cls&&(t.cls=e.cls);else if(e instanceof v)t=new v(e.a.slice(),!0);else if(e instanceof E)t=new E(e.items.slice()),t.cls=e.cls;else if(e instanceof ue){if(e.q)return t=Ie(e,"copy",[],null),t;t=e instanceof be?o_(e):new ue(e.cls);for(const n of Object.keys(e))n!=="cls"&&n!=="d"&&(t[n]=e[n]);e.args&&(t.args=e.args)}else return e;if(e.d){t.d=new se;for(const n in e.d)t.d[n]=e.d[n]}return t}function o_(e){const t=F(e.cls,"__new__");return t===void 0?new be(e.cls,e.v):B(t instanceof Tt?t.f:t,[e.cls,e.v],null)}function Cn(e,t){if(e===null||typeof e!="object"||e instanceof K||e instanceof Ce||e instanceof Ee||e instanceof Je||e instanceof Oe||e instanceof z||e instanceof Xr||e instanceof v&&!e.mut)return e;const n=t.get(e);if(n!==void 0)return n;if(Se(),e.cls){const s=F(e.cls,"__deepcopy__");if(s!==void 0){const i=new M;i.memo=t;const o=U(s,e,[i]);return t.set(e,o),o}}let r;if(Array.isArray(e)){r=[],e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of e)r.push(Cn(s,t))}else if(e instanceof E){const s=e.items.map(i=>Cn(i,t));if(!e.cls&&s.every((i,o)=>i===e.items[o]))return t.set(e,e),e;r=new E(s),r.cls=e.cls}else if(e instanceof M){r=new M,e.cls&&(r.cls=e.cls,e.factory!==void 0&&(r.factory=e.factory)),t.set(e,r);for(const s of e.m.values())Ne(r,Cn(s[0],t),Cn(s[1],t))}else if(e instanceof G){r=new G(e.frozen),e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of ji(e))En(r,Cn(s,t))}else if(e instanceof v)r=new v(e.a.slice(),!0);else if(e instanceof ue){if(e.q){r=B(e.cls,[[],e.q.maxlen===null?null:BigInt(e.q.maxlen)],null),t.set(e,r);for(const s of Ve(e.q))xs(r.q,Cn(s,t));return r}r=e instanceof be?o_(e):new ue(e.cls),t.set(e,r);for(const s of Object.keys(e))s!=="cls"&&s!=="d"&&(r[s]=e[s]);e.args&&(r.args=Cn(e.args,t))}else return e;if(t.set(e,r),e.d){r.d=new se;for(const s in e.d)r.d[s]=Cn(e.d[s],t)}return r}Ze("copy",e=>{O(e,"copy",Y("copy(x)",t=>Em(t[0]))),O(e,"deepcopy",Y("deepcopy(x, memo=, _nil=)",t=>Cn(t[0],t[1]instanceof M&&t[1].memo?t[1].memo:new Map))),O(e,"replace",(t,n)=>Ie(t[0],"__replace__",t.slice(1),n)),e.Error=h.Exception}),Ze("keyword",e=>{e.kwlist=Mo.slice(),e.softkwlist=Vc.slice(),O(e,"iskeyword",t=>Mo.includes(t[0])),O(e,"issoftkeyword",t=>Vc.includes(t[0]))}),Ze("io",e=>{e.StringIO=Io("StringIO","_io",!1),e.BytesIO=Io("BytesIO","_io",!0),e.TextIOWrapper=No,e.UnsupportedOperation=h.UnsupportedOperation,e.SEEK_SET=0n,e.SEEK_CUR=1n,e.SEEK_END=2n,O(e,"open",(t,n)=>B(Xe.open,t,n))}),Ze("os.path",e=>{O(e,"join",t=>{if(!t.length)throw c("TypeError","join() missing 1 required positional argument: 'path'");return t.forEach((n,r)=>{if(typeof Z(n)!="string")throw c("TypeError",r?`join() argument must be str, bytes, or os.PathLike object, not '${N(n)}'`:`expected str, bytes or os.PathLike object, not ${N(n)}`)}),t.map(n=>ce(n)).reduce((n,r)=>r.startsWith("/")?r:n===""||n.endsWith("/")?n+r:n+"/"+r)}),O(e,"exists",Y("exists(path)",t=>b.files.has(ce(t[0])))),O(e,"isfile",Y("isfile(path)",t=>b.files.has(ce(t[0])))),O(e,"isdir",Y("isdir(s)",t=>ce(t[0])==="/"||ce(t[0])===".")),O(e,"basename",Y("basename(p)",t=>ce(t[0]).slice(ce(t[0]).lastIndexOf("/")+1))),O(e,"dirname",Y("dirname(p)",t=>{const n=ce(t[0]),r=n.lastIndexOf("/");return r<0?"":n.slice(0,r)||"/"})),O(e,"split",Y("split(p)",t=>{const n=ce(t[0]),r=n.lastIndexOf("/");return new E([r<0?"":n.slice(0,r)||"/",n.slice(r+1)])})),O(e,"splitext",Y("splitext(p)",t=>{const n=ce(t[0]),r=/^(.*?)(\.[^./]*)?$/.exec(n);return new E([r[1]&&!r[2]?n:r[1],r[2]||""])})),O(e,"abspath",Y("abspath(path)",t=>ce(t[0]).startsWith("/")?ce(t[0]):"/"+ce(t[0]))),e.sep="/"}),Ze("os",e=>{e.path=b.modules["os.path"]||(b.modules["os.path"]=new Je("os.path",ws["os.path"]())),e.environ=new M,e.sep="/",e.linesep=`
`,e.name="posix",e.curdir=".",e.pardir="..",e.devnull="/dev/null",O(e,"getenv",Y("getenv(key, default=)",t=>t[1]===void 0?null:t[1])),O(e,"getcwd",()=>"/"),O(e,"listdir",()=>[...b.files.keys()]),O(e,"cpu_count",()=>1n),O(e,"getpid",()=>4242n),O(e,"urandom",t=>new v(Array.from({length:he(t[0])},()=>Math.floor(Math.random()*256)),!1)),O(e,"remove",t=>{if(!b.files.delete(ce(t[0])))throw c("FileNotFoundError",`[Errno 2] No such file or directory: ${at(ce(t[0]))}`);return null}),O(e,"_exit",t=>bo(t))});const Ul=st("TypeAliasType","typing",{__repr__:e=>e[0].name,__getitem__:e=>new lt(e[0],e[1]instanceof E?e[1].items:[e[1]]),__or__:e=>new vt([e[0],e[1]]),__ror__:e=>new vt([e[1],e[0]]),__call__:()=>{throw c("TypeError","'typing.TypeAliasType' object is not callable")},__value__:Le("__value__",e=>e.value===void 0?e.value=e.thunk():e.value),__type_params__:Le("__type_params__",e=>e.tparams),__parameters__:Le("__parameters__",e=>e.tparams)});Ul.final=!0;function Nm(e,t,n){const r=en(Ul,{name:e,thunk:t,tparams:n,value:void 0});return r.d.__name__=e,r.d.__qualname__=e,r.d.__module__=b.globals.__name__!==void 0?b.globals.__name__:"__main__",r}function jl(e,t,n){const r=hn("typing",n).attrs.TypeVar,s=Wt(new se,t,!1,null),i=[];for(const o of e){const a=B(r,[o.name],null);a.d.__infer_variance__=!0,s.vars[o.name]=a,i.push(a)}for(let o=0;o<e.length;o++){const a=e[o],l=i[o];if(a.bound){let u;try{u=C(a.bound,s)}catch(f){if(!(f instanceof fe))throw f;continue}u instanceof E?l.d.__constraints__=u:l.d.__bound__=u}if(a.dflt)try{l.d.__default__=C(a.dflt,s)}catch(u){if(!(u instanceof fe))throw u}}return s.tparams=new E(i),s}const Vl=st("SimpleNamespace","types",{__init__:(e,t)=>{if(k("SimpleNamespace",e,1,2),e.length>1){const n=new M;Ft(n,e[1]);for(const r of n.m.values())e[0].d[ce(r[0])]=r[1]}if(t)for(const n in t)e[0].d[n]=t[n];return null},__repr__:e=>jt(e[0],`${e[0].cls===Vl?"namespace":e[0].cls.name}(`,")",()=>Object.keys(e[0].d).map(t=>`${t}=${J(e[0].d[t])}`).join(", ")),__eq__:e=>e[1]instanceof ue&&me(e[1].cls,Vl)?li(us(e[0].d),us(e[1].d)):H});Ze("types",e=>{Object.assign(e,{SimpleNamespace:Vl,FunctionType:h.function,LambdaType:h.function,BuiltinFunctionType:h.builtin_function_or_method,MethodType:h.method,GeneratorType:h.generator,CoroutineType:h.coroutine,ModuleType:h.module,NoneType:h.NoneType,GenericAlias:h.GenericAlias,UnionType:h.UnionType,EllipsisType:h.ellipsis,NotImplementedType:h.NotImplementedType,MappingProxyType:h.mappingproxy,CodeType:Vo("code")})});function bi(e,t){const n=new Ee(e,()=>{throw c("TypeError",`Cannot instantiate typing.${e}`)});return n.getitem=t||(r=>new lt(n,r instanceof E?r.items:[r])),n.repr=()=>"typing."+e,n}Ze("typing",e=>{const t={List:h.list,Dict:h.dict,Set:h.set,FrozenSet:h.frozenset,Tuple:h.tuple,Type:h.type,Text:h.str};Object.assign(e,t);const n=hn("_collections",b.line).attrs,r=ql();Object.assign(e,{Deque:n.deque,DefaultDict:n.defaultdict,OrderedDict:n.OrderedDict,Counter:null,ChainMap:null});for(const f of["Iterable","Iterator","Generator","Sequence","MutableSequence","Mapping","MutableMapping","Set","MutableSet","Callable","Hashable","Sized","Container","Collection","Reversible","Awaitable","Coroutine","AsyncIterable","AsyncIterator","AsyncGenerator","KeysView","ItemsView","ValuesView","MappingView"])e[f]=r[f];e.AbstractSet=r.Set;const s=st("Any","typing",{});s.subhook=()=>!0,e.Any=s,e.Optional=bi("Optional",f=>new vt([f,null])),e.Union=bi("Union",f=>new vt(f instanceof E?f.items:[f]));for(const f of["Literal","Final","ClassVar","Annotated","Concatenate","Required","NotRequired","ReadOnly","Unpack","TypeGuard","TypeIs"])e[f]=bi(f);for(const f of["NoReturn","Never","Self","LiteralString","TypeAlias"])e[f]=bi(f);e.TYPE_CHECKING=!1,e.AnyStr=bi("AnyStr"),O(e,"cast",Y("cast(typ, val)",f=>f[1])),O(e,"overload",f=>f[0]),O(e,"final",f=>f[0]),O(e,"override",f=>f[0]),O(e,"no_type_check",f=>f[0]),O(e,"runtime_checkable",f=>f[0]),O(e,"assert_never",f=>{throw c("AssertionError",`Expected code to be unreachable, but got: ${J(f[0])}`)}),O(e,"assert_type",f=>f[0]),O(e,"reveal_type",f=>(b.errOut.push(`Runtime type is ${at(xe(f[0]).name)}
`),f[0])),O(e,"get_type_hints",Y("get_type_hints(obj, globalns=, localns=, include_extras=)",f=>f[0]instanceof K?Du(f[0]):new M)),O(e,"get_origin",f=>f[0]instanceof lt?f[0].origin:null),O(e,"get_args",f=>new E(f[0]instanceof lt||f[0]instanceof vt?f[0].args:[]));const i=st("TypeVar","typing",{__init__:(f,_)=>(f[0].d.__name__=f[1],f[0].d.__constraints__=new E(f.slice(2)),f[0].d.__bound__=_&&_.bound!==void 0?_.bound:null,null),__repr__:f=>(f[0].d.__infer_variance__===!0?"":"~")+ce(f[0].d.__name__)});e.TypeAliasType=Ul,e.TypeVar=i,e.ParamSpec=i,e.TypeVarTuple=i,O(e,"NewType",Y("NewType(name, tp)",f=>{const _=Me(f[0],"name"),d=f[1],g=new Ee(_,x=>x[0]);return g.d=new se,g.d.__supertype__=d,g}));const o=st("Generic","typing",{});o.onSubclass=f=>{f.generic=!0},o.d.__class_getitem__=new Ge(de("__class_getitem__",f=>{const _=new lt(f[0],f[1]instanceof E?f[1].items:[f[1]]);return _.mroEntry=f[0],_})),e.Generic=o;const a=st("Protocol","typing",{});a.onSubclass=f=>{f.generic=!0},a.d.__class_getitem__=o.d.__class_getitem__,e.Protocol=a;const l=new K("NamedTuple",[h.tuple]);l.mro=Zt(l),l.layout="tuple",l.user=!0,l.module="typing",l.onSubclass=f=>{const _=f.ann||[],d=_.map(p=>p.name),g=[];for(const p of d)if(f.d[p]!==void 0&&!(f.d[p]instanceof bt))g.push(f.d[p]);else if(g.length)throw c("TypeError",`Non-default namedtuple field ${p} cannot follow default field${g.length>1?"s":""} ${d.slice(0,d.indexOf(p)).filter(m=>f.d[m]!==void 0).join(", ")}`);const x=Co(f.name,d,g,f.module,!1);for(const p in x.d)(f.d[p]===void 0||d.includes(p))&&(f.d[p]=x.d[p]);f.bases=[h.tuple],f.mro=Zt(f),f.slots=new Set},e.NamedTuple=l,l.fast=(f,_)=>{const d=Me(f[0],"typename"),g=f.length>1?te(f[1]).map(x=>ce(te(x)[0])):_?Object.keys(_):[];return Co(d,g,[],b.globals.__name__||"__main__",!1)};const u=new K("TypedDict",[h.dict]);u.mro=Zt(u),u.layout="dict",u.user=!0,u.module="typing",u.onSubclass=f=>{f.fast=(_,d)=>{const g=new M;return $r(g,_,d||X,f.name),g},f.bases=[h.dict],f.mro=Zt(f)},u.fast=f=>{const _=new K(Me(f[0],"typename"),[h.dict]);return _.mro=Zt(_),_.layout="dict",_.user=!0,u.onSubclass(_),_},e.TypedDict=u}),et.collections=String.raw`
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

    @classmethod
    def fromkeys(cls, iterable, value=None, /):
        return cls(dict.fromkeys(iterable, value))

    def __ior__(self, other):
        self.maps[0].update(other)
        return self

    def __or__(self, other):
        if not isinstance(other, _Mapping):
            return NotImplemented
        m = self.copy()
        m.maps[0].update(other)
        return m

    def __ror__(self, other):
        if not isinstance(other, _Mapping):
            return NotImplemented
        m = dict(other)
        for child in reversed(self.maps):
            m.update(child)
        return self.__class__(m)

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
`,et.functools=String.raw`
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
`,et.abc=String.raw`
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
`,et.dataclasses=String.raw`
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
`,et.enum=String.raw`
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
`,et.fractions=String.raw`
import math as _math
import sys as _sys
import _numtext

_PyHASH_MODULUS = 2305843009213693951
_PyHASH_INF = 314159

def _digits(s):
    return all(p.isdecimal() for p in s.split('_'))

def _rounded(n, d, power):
    # n/d in units of 10**power, rounded half to even
    n, d = (n, d * 10 ** power) if power >= 0 else (n * 10 ** -power, d)
    q, r = divmod(n, d)
    return q + (2 * r > d or (2 * r == d and q % 2))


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
            elif not isinstance(numerator, type) and hasattr(numerator, 'as_integer_ratio'):
                n, d = numerator.as_integer_ratio()
                self._numerator = n
                self._denominator = d
                return self
            else:
                raise TypeError('argument should be a string or a Rational instance or have the as_integer_ratio() method')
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
    def from_number(cls, number):
        if isinstance(number, (int, Fraction)) or not isinstance(number, type) and hasattr(number, 'as_integer_ratio'):
            return cls._from_coprime_ints(*number.as_integer_ratio())
        raise TypeError('argument should be a Rational instance or have the as_integer_ratio() method')

    @classmethod
    def from_float(cls, f):
        if not isinstance(f, (int, float)):
            raise TypeError('%s.from_float() only takes floats, not %r (%s)' % (cls.__name__, f, type(f).__name__))
        return cls._from_coprime_ints(*f.as_integer_ratio())

    @classmethod
    def from_decimal(cls, dec):
        from decimal import Decimal
        if not isinstance(dec, (int, Decimal)):
            raise TypeError('%s.from_decimal() only takes Decimals, not %r (%s)' % (cls.__name__, dec, type(dec).__name__))
        return cls._from_coprime_ints(*dec.as_integer_ratio())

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

    @property
    def real(self):
        return +self

    @property
    def imag(self):
        return 0

    def conjugate(self):
        return +self

    def __repr__(self):
        return '%s(%s, %s)' % (self.__class__.__name__, self._numerator, self._denominator)

    def __str__(self):
        if self._denominator == 1:
            return str(self._numerator)
        return '%s/%s' % (self._numerator, self._denominator)

    def __format__(self, format_spec):
        if not isinstance(format_spec, str):
            raise TypeError('cannot use a string pattern on a bytes-like object' if isinstance(format_spec, (bytes, bytearray)) else f"expected string or bytes-like object, got '{type(format_spec).__name__}'")
        n, d = abs(self._numerator), self._denominator
        minus = self._numerator < 0
        fill, align, sign, z, alt, zero, width, group, prec, fgroup, t = _numtext.parse(format_spec) or (None,) * 10 + ('?',)
        if not (t or z or fgroup or prec is not None or (zero and width)):
            below = '/' + format(d, group) if d > 1 or alt else ''
            return _numtext.layout((fill, align, sign, z, False, False, width, '', None, '', ''), minus, format(n, group), '', below)
        kind = t.lower()
        if not kind or kind not in 'efg%' or (zero and width and align):
            raise ValueError(f'Invalid format specifier {format_spec!r} for object of type {type(self).__name__!r}')
        prec = 6 if prec is None else prec
        tail = ''
        if kind in 'f%':
            digits = _rounded(n, d, -prec - 2 * (kind == '%'))
            point = prec
            tail = kind if kind == '%' else ''
            minus = minus and (digits > 0 or not z)
        else:
            figures = prec + 1 if kind == 'e' else max(prec, 1)
            digits, power = 0, 1 - figures
            if n:
                power = len(str(n)) - len(str(d)) + (str(d) <= str(n)) - figures
                digits = _rounded(n, d, power)
                if len(str(digits)) > figures: # like 9.99 rounded to 10.0
                    digits, power = digits // 10, power + 1
            point = -power
            if kind == 'e' or power > 0 or power + figures < -3:
                point = figures - 1
                tail = f'{"e" if t in "eg" else "E"}{power + point:+03d}'
        digits = str(digits).zfill(point + 1)
        whole, part = digits[:len(digits) - point], digits[len(digits) - point:]
        if kind == 'g' and not alt:
            part = part.rstrip('0')
        if zero or (fill == '0' and align == '='):
            fill, align, zero = '0', '=', True
        return _numtext.layout((fill, align, sign, z, alt, zero, width, group, prec, fgroup, t), minus, whole, part, tail)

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
            return float(a) + b
        return NotImplemented

    def __radd__(b, a):
        if isinstance(a, int):
            return b + a
        if isinstance(a, float):
            return a + float(b)
        if isinstance(a, complex):
            return a + float(b)
        return NotImplemented

    def __sub__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._denominator - b2._numerator * a._denominator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) - b
        if isinstance(b, complex):
            return float(a) - b
        return NotImplemented

    def __rsub__(b, a):
        if isinstance(a, int):
            return Fraction(a) - b
        if isinstance(a, float):
            return a - float(b)
        if isinstance(a, complex):
            return a - float(b)
        return NotImplemented

    def __mul__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            return Fraction(a._numerator * b2._numerator, a._denominator * b2._denominator)
        if isinstance(b, float):
            return float(a) * b
        if isinstance(b, complex):
            return float(a) * b
        return NotImplemented

    def __rmul__(b, a):
        if isinstance(a, int):
            return b * a
        if isinstance(a, float):
            return a * float(b)
        if isinstance(a, complex):
            return a * float(b)
        return NotImplemented

    def __truediv__(a, b):
        b2 = a._operands(b)
        if b2 is not None:
            if b2._numerator == 0:
                raise ZeroDivisionError('Fraction(%s, 0)' % b2._denominator)
            return Fraction(a._numerator * b2._denominator, a._denominator * b2._numerator)
        if isinstance(b, float):
            return float(a) / b
        if isinstance(b, complex):
            return float(a) / b
        return NotImplemented

    def __rtruediv__(b, a):
        if isinstance(a, int):
            return Fraction(a) / b
        if isinstance(a, float):
            return a / float(b)
        if isinstance(a, complex):
            return a / float(b)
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
        b2 = a._operands(b)
        if b2 is not None:
            return (a // b2, a % b2)
        if isinstance(b, float):
            return divmod(float(a), b)
        return NotImplemented

    def __rdivmod__(b, a):
        if isinstance(a, int):
            return divmod(Fraction(a), b)
        if isinstance(a, float):
            return divmod(a, float(b))
        return NotImplemented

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
        if isinstance(b, Fraction):
            return float(a) ** float(b)
        if isinstance(b, (float, complex)):
            return float(a) ** b
        return NotImplemented

    def __rpow__(b, a, modulo=None):
        if modulo is not None:
            return NotImplemented
        if b._denominator == 1 and b._numerator >= 0:
            return a ** b._numerator
        if isinstance(a, int):
            return Fraction(a) ** b
        return a ** (b._numerator if b._denominator == 1 else float(b))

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
`,et.statistics=String.raw`
import bisect as _bisect
import math as _math
import sys as _sys
from fractions import Fraction as _Fraction
from collections import Counter as _Counter, namedtuple as _namedtuple

class StatisticsError(ValueError):
    pass

LinearRegression = _namedtuple('LinearRegression', ('slope', 'intercept'))
LinearRegression.__module__ = 'statistics'

# ----- exact sums: every value is taken as a fraction, and only the result is rounded -----
def _ratio(x):
    # x as numerator and denominator; the denominator is None for inf and nan
    try:
        return x.as_integer_ratio()
    except AttributeError:
        pass
    except (OverflowError, ValueError):
        return x, None
    try:
        return x.numerator, x.denominator
    except AttributeError:
        raise TypeError(f"can't convert type '{type(x).__name__}' to numerator/denominator") from None

def _is_decimal(T):
    decimal = _sys.modules.get('decimal')
    return decimal is not None and issubclass(T, decimal.Decimal)

def _common(types):
    # the type of a result: ints give way to all others, and fractions to floats
    T = int
    for S in types:
        if T is S or S is int or S is bool or issubclass(T, S) and T is not int:
            continue
        if T is int or issubclass(S, T) or issubclass(T, int) or issubclass(T, _Fraction) and issubclass(S, float):
            T = S
        elif not (issubclass(S, int) or issubclass(T, float) and issubclass(S, _Fraction)):
            raise TypeError(f"don't know how to coerce {T.__name__} and {S.__name__}")
    return T

def _total(parts):
    # parts: the sums of the numerators by denominator
    return parts[None] if None in parts else sum([_Fraction(parts[d], d) for d in parts], _Fraction(0))

def _sum(data):
    types, parts, count = {}, {}, 0
    for x in data:
        types[type(x)] = True
        n, d = _ratio(x)
        count += 1
        parts[d] = parts.get(d, 0) + n
    return _common(types), _total(parts), count

def _squares(data, c=None):
    # the sum of (x - c)**2, where c is the mean unless it is given: (type, sum, c, how many)
    if c is not None:
        T, total, count = _sum((d := x - c) * d for x in data)
        return T, total, c, count
    types, parts, squares, count = {}, {}, {}, 0
    for x in data:
        types[type(x)] = True
        n, d = _ratio(x)
        count += 1
        parts[d] = parts.get(d, 0) + n
        if d is not None:
            squares[d * d] = squares.get(d * d, 0) + n * n
    T, total = _common(types), _total(parts)
    if not count or None in parts:
        return T, total, total, count
    return T, (count * _total(squares) - total * total) / count, total / count, count

def _convert(x, T):
    if type(x) is T:
        return x
    if issubclass(T, int) and x.denominator != 1:
        T = float
    if _is_decimal(T) and isinstance(x, _Fraction):
        return T(x.numerator) / T(x.denominator)
    return T(x)

def _root(x, T):
    # the square root of a fraction, rounded once
    try:
        n, m = x.numerator, x.denominator
    except AttributeError:
        raise ValueError('inf or nan encountered in data') from None
    if not _is_decimal(T):
        k = (n.bit_length() - m.bit_length() - 109) // 2
        n, m = (n, m << 2 * k) if k >= 0 else (n << -2 * k, m)
        r = _math.isqrt(n // m)
        r |= r * r * m != n # the last bit says that there is more
        return (r << k) / 1 if k >= 0 else r / (1 << -k)
    D = _sys.modules['decimal'].Decimal
    if not n:
        return D('0.0')
    r = (D(n) / D(m)).sqrt()
    for near, up in (r.next_plus(), True), (r.next_minus(), False):
        a, b = r.as_integer_ratio(), near.as_integer_ratio()
        left, right = 4 * n * (a[1] * b[1]) ** 2, m * (a[1] * b[0] + b[1] * a[0]) ** 2
        if left > right if up else left < right: # the root is nearer to this one
            return near
    return r

def _not_negative(values, message):
    for x in values:
        if x < 0:
            raise StatisticsError(message)
        yield x

# ----- averages -----
def mean(data):
    T, total, n = _sum(data)
    if n < 1:
        raise StatisticsError('mean requires at least one data point')
    return _convert(total / n, T)

def fmean(data, weights=None):
    if weights is None:
        if not hasattr(data, '__len__'):
            data = list(data)
        total = _math.fsum(data)
        if not len(data):
            raise StatisticsError('fmean requires at least one data point')
        return total / len(data)
    if not isinstance(weights, (list, tuple)):
        weights = list(weights)
    try:
        total = _math.sumprod(data, weights)
    except ValueError:
        raise StatisticsError('data and weights must be the same length') from None
    weight = _math.fsum(weights)
    if not weight:
        raise StatisticsError('sum of weights must be non-zero')
    return total / weight

def geometric_mean(data):
    n, zero, logs = 0, False, []
    for x in data:
        n += 1
        if x > 0.0 or _math.isnan(x):
            logs.append(_math.log(x))
        elif x == 0.0:
            zero = True
        else:
            raise StatisticsError('No negative inputs allowed', x)
    total = _math.fsum(logs)
    if not n:
        raise StatisticsError('Must have a non-empty dataset')
    if _math.isnan(total) or zero and total == _math.inf:
        return _math.nan
    return 0.0 if zero else _math.exp(total / n)

def harmonic_mean(data, weights=None):
    if iter(data) is data:
        data = list(data)
    negative, n = 'harmonic mean does not support negative values', len(data)
    if n < 1:
        raise StatisticsError('harmonic_mean requires at least one data point')
    if n == 1 and weights is None:
        x = data[0]
        if not isinstance(x, (int, float, _Fraction)) and not _is_decimal(type(x)):
            raise TypeError('unsupported type')
        if x < 0:
            raise StatisticsError(negative)
        return x
    if weights is None:
        weights = [1] * n
        weight = n
    else:
        if iter(weights) is weights:
            weights = list(weights)
        if len(weights) != n:
            raise StatisticsError('Number of weights does not match data size')
        _, weight, _ = _sum(_not_negative(weights, negative))
    try:
        T, total, _ = _sum(w / x if w else 0 for w, x in zip(weights, _not_negative(data, negative)))
    except ZeroDivisionError:
        return 0
    if total <= 0:
        raise StatisticsError('Weighted sum must be positive')
    return _convert(weight / total, T)

# ----- the middle and the most common -----
def _ordered(data):
    data = sorted(data)
    if not data:
        raise StatisticsError('no median for empty data')
    return data, len(data) // 2

def median(data):
    data, i = _ordered(data)
    return data[i] if len(data) % 2 else (data[i - 1] + data[i]) / 2

def median_low(data):
    data, i = _ordered(data)
    return data[i] if len(data) % 2 else data[i - 1]

def median_high(data):
    data, i = _ordered(data)
    return data[i]

def median_grouped(data, interval=1.0):
    data, i = _ordered(data)
    x = data[i]
    below = _bisect.bisect_left(data, x)
    same = _bisect.bisect_right(data, x, lo=below) - below
    try:
        interval, x = float(interval), float(x)
    except ValueError:
        raise TypeError('Value cannot be converted to a float') from None
    return x - interval / 2.0 + interval * (len(data) / 2 - below) / same

def mode(data):
    pairs = _Counter(iter(data)).most_common(1)
    if not pairs:
        raise StatisticsError('no mode for empty data')
    return pairs[0][0]

def multimode(data):
    counts = _Counter(iter(data))
    most = max(counts.values(), default=0)
    return [value for value, count in counts.items() if count == most]

def quantiles(data, *, n=4, method='exclusive'):
    if n < 1:
        raise StatisticsError('n must be at least 1')
    data = sorted(data)
    size = len(data)
    if size < 2:
        if size == 1:
            return data * (n - 1)
        raise StatisticsError('must have at least one data point')
    if method not in ('inclusive', 'exclusive'):
        raise ValueError(f'Unknown method: {method!r}')
    cuts = []
    for i in range(1, n):
        if method == 'inclusive':
            j, part = divmod(i * (size - 1), n)
            j += 1
        else:
            j = min(max(i * (size + 1) // n, 1), size - 1)
            part = i * (size + 1) - j * n
        cuts.append((data[j - 1] * (n - part) + data[j] * part) / n)
    return cuts

# ----- how far the values spread -----
def _spread(data, c, name, less):
    T, total, _, n = _squares(data, c)
    if n <= less:
        raise StatisticsError(f'{name} requires at least {"two data points" if less else "one data point"}')
    return total / (n - less), T

def variance(data, xbar=None):
    return _convert(*_spread(data, xbar, 'variance', 1))

def pvariance(data, mu=None):
    return _convert(*_spread(data, mu, 'pvariance', 0))

def stdev(data, xbar=None):
    return _root(*_spread(data, xbar, 'stdev', 1))

def pstdev(data, mu=None):
    return _root(*_spread(data, mu, 'pstdev', 0))

# ----- two lists of values -----
def _pairs(x, y, name):
    n = len(x)
    if len(y) != n:
        raise StatisticsError(f'{name} requires that both inputs have same number of data points')
    if n < 2:
        raise StatisticsError(f'{name} requires at least two data points')
    return n

def _centred(x, y, n):
    # both lists without their means, and the means
    xbar, ybar = _math.fsum(x) / n, _math.fsum(y) / n
    return [v - xbar for v in x], [v - ybar for v in y], xbar, ybar

def _ranks(data):
    # the places of the values, equal ones share theirs; the middle place is 0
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

def _root_of_product(x, y):
    h = _math.sqrt(x * y)
    if _math.isinf(h) and not _math.isinf(x) and not _math.isinf(y):
        return _root_of_product(2.0 ** -512 * x, 2.0 ** -512 * y) / 2.0 ** -512
    if not h and x and y:
        return _root_of_product(2.0 ** 537 * x, 2.0 ** 537 * y) / 2.0 ** 537
    return h + _math.sumprod((x, h), (y, -h)) / (2.0 * h) if h and _math.isfinite(h) else h

def covariance(x, y, /):
    n = _pairs(x, y, 'covariance')
    x, y, _, _ = _centred(x, y, n)
    return _math.sumprod(x, y) / (n - 1)

def correlation(x, y, /, *, method='linear'):
    n = _pairs(x, y, 'correlation')
    if method not in ('linear', 'ranked'):
        raise ValueError(f'Unknown method: {method!r}')
    x, y = (_ranks(x), _ranks(y)) if method == 'ranked' else _centred(x, y, n)[:2]
    both, xx, yy = _math.sumprod(x, y), _math.sumprod(x, x), _math.sumprod(y, y)
    try:
        return both / _root_of_product(xx, yy)
    except ZeroDivisionError:
        raise StatisticsError('at least one of the inputs is constant') from None

def linear_regression(x, y, /, *, proportional=False):
    n = _pairs(x, y, 'linear regression')
    if not proportional:
        x, y, xbar, ybar = _centred(x, y, n)
    both, xx = _math.sumprod(x, y) + 0.0, _math.sumprod(x, x)
    try:
        slope = both / xx
    except ZeroDivisionError:
        raise StatisticsError('x is constant') from None
    return LinearRegression(slope, 0.0 if proportional else ybar - slope * xbar)

# ----- the normal distribution -----
def _ratio_of(r, above, below):
    a = b = 0.0
    for k in above:
        a = a * r + k
    for k in below:
        b = b * r + k
    return a, b

def _inverse_normal(p, mu, sigma):
    # the algorithm AS241 by Michael Wichura
    q = p - 0.5
    if _math.fabs(q) <= 0.425:
        r = 0.180625 - q * q
        a, b = _ratio_of(r, (2509.0809287301227, 33430.57558358813, 67265.7709270087, 45921.95393154987, 13731.69376550946, 1971.5909503065513, 133.14166789178438, 3.3871328727963665),
            (5226.495278852854, 28729.085735721943, 39307.89580009271, 21213.794301586597, 5394.196021424751, 687.1870074920579, 42.31333070160091, 1.0))
        return mu + a * q / b * sigma
    r = _math.sqrt(-_math.log(p if q <= 0.0 else 1.0 - p))
    if r <= 5.0:
        a, b = _ratio_of(r - 1.6, (0.0007745450142783414, 0.022723844989269184, 0.2417807251774506, 1.2704582524523684, 3.6478483247632045, 5.769497221460691, 4.630337846156546, 1.4234371107496835),
            (1.0507500716444169e-09, 0.0005475938084995345, 0.015198666563616457, 0.14810397642748008, 0.6897673349851, 1.6763848301838038, 2.053191626637759, 1.0))
    else:
        a, b = _ratio_of(r - 5.0, (2.0103343992922881e-07, 2.7115555687434876e-05, 0.0012426609473880784, 0.026532189526576124, 0.29656057182850487, 1.7848265399172913, 5.463784911164114, 6.657904643501103),
            (2.0442631033899397e-15, 1.421511758316446e-07, 1.8463183175100548e-05, 0.0007868691311456133, 0.014875361290850615, 0.1369298809227358, 0.599832206555888, 1.0))
    return mu + (-(a / b) if q < 0.0 else a / b) * sigma

class NormalDist:
    __slots__ = ('_mu', '_sigma')

    def __init__(self, mu=0.0, sigma=1.0):
        if sigma < 0.0:
            raise StatisticsError('sigma must be non-negative')
        self._mu = float(mu)
        self._sigma = float(sigma)

    @classmethod
    def from_samples(cls, data):
        T, total, middle, n = _squares(data)
        if n < 2:
            raise StatisticsError('stdev requires at least two data points')
        if not isinstance(total, _Fraction):
            return cls(float(middle), float(middle) / float(total))
        return cls(float(middle), _root(total / (n - 1), float))

    def samples(self, n, *, seed=None):
        import random
        draw = random.random if seed is None else random.Random(seed).random
        return [_inverse_normal(draw(), self._mu, self._sigma) for _ in range(n)]

    def _known(self, name):
        if not self._sigma:
            raise StatisticsError(f'{name}() not defined when sigma is zero')

    def pdf(self, x):
        self._known('pdf')
        v, d = self._sigma * self._sigma, x - self._mu
        return _math.exp(d * d / (-2.0 * v)) / _math.sqrt(_math.tau * v)

    def cdf(self, x):
        self._known('cdf')
        return 0.5 * _math.erfc((self._mu - x) / (self._sigma * 1.4142135623730951))

    def inv_cdf(self, p):
        if p <= 0.0 or p >= 1.0:
            raise StatisticsError('p must be in the range 0.0 < p < 1.0')
        return _inverse_normal(p, self._mu, self._sigma)

    def quantiles(self, n=4):
        return [self.inv_cdf(i / n) for i in range(1, n)]

    def overlap(self, other):
        if not isinstance(other, NormalDist):
            raise TypeError('Expected another NormalDist instance')
        x, y = sorted((self, other), key=lambda d: (d._sigma, d._mu))
        vx, vy = x.variance, y.variance
        if not vx or not vy:
            raise StatisticsError('overlap() not defined when sigma is zero')
        dv, dm = vy - vx, _math.fabs(y._mu - x._mu)
        if not dv:
            return _math.erfc(dm / (2.0 * x._sigma * 1.4142135623730951))
        a = x._mu * vy - y._mu * vx
        b = x._sigma * y._sigma * _math.sqrt(dm * dm + dv * _math.log(vy / vx))
        p, q = (a + b) / dv, (a - b) / dv
        return 1.0 - (_math.fabs(y.cdf(p) - x.cdf(p)) + _math.fabs(y.cdf(q) - x.cdf(q)))

    def zscore(self, x):
        self._known('zscore')
        return (x - self._mu) / self._sigma

    @property
    def mean(self):
        return self._mu

    median = mode = mean

    @property
    def stdev(self):
        return self._sigma

    @property
    def variance(self):
        return self._sigma * self._sigma

    def __add__(self, other):
        if isinstance(other, NormalDist):
            return NormalDist(self._mu + other._mu, _math.hypot(self._sigma, other._sigma))
        return NormalDist(self._mu + other, self._sigma)

    __radd__ = __add__

    def __sub__(self, other):
        if isinstance(other, NormalDist):
            return NormalDist(self._mu - other._mu, _math.hypot(self._sigma, other._sigma))
        return NormalDist(self._mu - other, self._sigma)

    def __rsub__(self, other):
        return -(self - other)

    def __mul__(self, k):
        return NormalDist(self._mu * k, self._sigma * _math.fabs(k))

    __rmul__ = __mul__

    def __truediv__(self, k):
        return NormalDist(self._mu / k, self._sigma / _math.fabs(k))

    def __pos__(self):
        return NormalDist(self._mu, self._sigma)

    def __neg__(self):
        return NormalDist(-self._mu, self._sigma)

    def __eq__(self, other):
        if not isinstance(other, NormalDist):
            return NotImplemented
        return self._mu == other._mu and self._sigma == other._sigma

    def __hash__(self):
        return hash((self._mu, self._sigma))

    def __repr__(self):
        return f'{type(self).__name__}(mu={self._mu!r}, sigma={self._sigma!r})'
`,et.string=String.raw`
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
`,et.textwrap=String.raw`
_SPACES = '\t\n\x0b\x0c\r '

def _letter(text, i):
    return 0 <= i < len(text) and (text[i].isalpha() or text[i] == '_')

def _pieces(word):
    """Cut a word where a line may end: after the hyphen of a compound word, and around a dash (--)."""
    out = []
    start = i = 0
    while i < len(word):
        if word[i] != '-':
            i += 1
            continue
        end = i
        while end < len(word) and word[end] == '-':
            end += 1
        if end - i > 1:
            before, after = word[i - 1:i], word[end:end + 1]
            if i and (before.isalnum() or before in '_!"\'&.,?') and (after.isalnum() or after == '_'):
                if i > start:
                    out.append(word[start:i])
                out.append(word[i:end])
                start = end
        elif (_letter(word, i - 1) and (_letter(word, i - 2) or _letter(word, i - 3) and word[i - 2] == '-')
                and _letter(word, i + 1) and (_letter(word, i + 2) or word[i + 2:i + 3] == '-' and _letter(word, i + 3))
                and i > start):
            out.append(word[start:end])
            start = end
        i = end
    if start < len(word):
        out.append(word[start:])
    return out

class TextWrapper:
    def __init__(self, width=70, initial_indent='', subsequent_indent='', expand_tabs=True, replace_whitespace=True,
                 fix_sentence_endings=False, break_long_words=True, drop_whitespace=True, break_on_hyphens=True,
                 tabsize=8, *, max_lines=None, placeholder=' [...]'):
        self.width = width
        self.initial_indent = initial_indent
        self.subsequent_indent = subsequent_indent
        self.expand_tabs = expand_tabs
        self.replace_whitespace = replace_whitespace
        self.fix_sentence_endings = fix_sentence_endings
        self.break_long_words = break_long_words
        self.drop_whitespace = drop_whitespace
        self.break_on_hyphens = break_on_hyphens
        self.tabsize = tabsize
        self.max_lines = max_lines
        self.placeholder = placeholder

    def _split(self, text):
        """The words of the text and the white space between them, in their order."""
        if self.expand_tabs:
            text = text.expandtabs(self.tabsize)
        if self.replace_whitespace:
            text = text.translate({ord(c): ' ' for c in _SPACES})
        parts = []
        start = 0
        for i in range(1, len(text) + 1):
            if i == len(text) or (text[i] in _SPACES) != (text[start] in _SPACES):
                part = text[start:i]
                if self.break_on_hyphens and '-' in part:
                    parts.extend(_pieces(part))
                else:
                    parts.append(part)
                start = i
        if self.fix_sentence_endings:
            for i in range(1, len(parts)):
                end = parts[i - 1][:-1] if parts[i - 1][-1] in '"\'' else parts[i - 1]
                if parts[i] == ' ' and len(end) > 1 and end[-1] in '.!?' and 'a' <= end[-2] <= 'z':
                    parts[i] = '  '
        return parts

    def _cut(self, part, room):
        """How much of a word that is longer than a line goes on this line."""
        if self.break_on_hyphens:
            hyphen = part.rfind('-', 0, room)
            if hyphen > 0 and part[:hyphen].strip('-'):
                return hyphen + 1
        return room

    def wrap(self, text):
        parts = self._split(text)
        if self.width <= 0 or self.width != self.width:
            raise ValueError(f'invalid width {self.width!r} (must be > 0)')
        if self.max_lines is not None:
            indent = self.subsequent_indent if self.max_lines > 1 else self.initial_indent
            if len(indent) + len(self.placeholder.lstrip()) > self.width:
                raise ValueError('placeholder too large for max width')
        lines = []
        at = 0
        while at < len(parts):
            indent = self.subsequent_indent if lines else self.initial_indent
            room = self.width - len(indent)
            if self.drop_whitespace and lines and not parts[at].strip():
                at += 1
            line = []
            size = 0
            while at < len(parts) and size + len(parts[at]) <= room:
                line.append(parts[at])
                size += len(parts[at])
                at += 1
            if at < len(parts) and len(parts[at]) > room:
                left = 1 if room < 1 else room - size
                if self.break_long_words and left > 0:
                    cut = self._cut(parts[at], left)
                    line.append(parts[at][:cut])
                    if parts[at]:
                        parts[at] = parts[at][cut:]
                    else:
                        at += 1
                elif not line:
                    line.append(parts[at])
                    at += 1
                size = sum(map(len, line))
            if self.drop_whitespace and line and not line[-1].strip():
                size -= len(line.pop())
            if not line:
                continue
            rest = parts[at:]
            if (self.max_lines is None or len(lines) + 1 < self.max_lines
                    or (not rest or self.drop_whitespace and len(rest) == 1 and not rest[0].strip()) and size <= room):
                lines.append(indent + ''.join(line))
                continue
            # the last line that is allowed, and more text: end it with the placeholder
            while line and not (line[-1].strip() and size + len(self.placeholder) <= room):
                size -= len(line.pop())
            if line:
                lines.append(indent + ''.join(line) + self.placeholder)
            elif lines and len(lines[-1].rstrip()) + len(self.placeholder) <= self.width:
                lines[-1] = lines[-1].rstrip() + self.placeholder
            else:
                lines.append(indent + self.placeholder.lstrip())
            break
        return lines

    def fill(self, text):
        return '\n'.join(self.wrap(text))

def wrap(text, width=70, **kwargs):
    return TextWrapper(width=width, **kwargs).wrap(text)

def fill(text, width=70, **kwargs):
    return TextWrapper(width=width, **kwargs).fill(text)

def shorten(text, width, **kwargs):
    return TextWrapper(width=width, max_lines=1, **kwargs).fill(' '.join(text.split()))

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
`,et.queue=String.raw`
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
`,et.contextlib=String.raw`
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
`,et.numbers=String.raw`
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
`,et.__future__=String.raw`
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
`,et.pprint=String.raw`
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
`,et.decimal=String.raw`
import math as _math
import numbers as _numbers
import _numtext
from _collections import namedtuple as _namedtuple

ROUND_DOWN = 'ROUND_DOWN'
ROUND_HALF_UP = 'ROUND_HALF_UP'
ROUND_HALF_EVEN = 'ROUND_HALF_EVEN'
ROUND_CEILING = 'ROUND_CEILING'
ROUND_FLOOR = 'ROUND_FLOOR'
ROUND_UP = 'ROUND_UP'
ROUND_HALF_DOWN = 'ROUND_HALF_DOWN'
ROUND_05UP = 'ROUND_05UP'
MAX_PREC = MAX_EMAX = 999999999999999999
MIN_EMIN = -999999999999999999
MIN_ETINY = -1999999999999999997
HAVE_THREADS = HAVE_CONTEXTVAR = True
_ROUNDINGS = (ROUND_UP, ROUND_DOWN, ROUND_CEILING, ROUND_FLOOR, ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN, ROUND_05UP)
_NEAREST = (ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN)
_HASH_MODULUS = 2305843009213693951

DecimalTuple = _namedtuple('DecimalTuple', 'sign digits exponent')
DecimalTuple.__module__ = 'decimal'

class DecimalException(ArithmeticError):
    pass

class Clamped(DecimalException):
    pass

class InvalidOperation(DecimalException):
    pass

class ConversionSyntax(InvalidOperation):
    pass

class DivisionByZero(DecimalException, ZeroDivisionError):
    pass

class DivisionImpossible(InvalidOperation):
    pass

class DivisionUndefined(InvalidOperation, ZeroDivisionError):
    pass

class Inexact(DecimalException):
    pass

class InvalidContext(InvalidOperation):
    pass

class Rounded(DecimalException):
    pass

class Subnormal(DecimalException):
    pass

class Overflow(Inexact, Rounded):
    pass

class Underflow(Inexact, Rounded, Subnormal):
    pass

class FloatOperation(DecimalException, TypeError):
    pass

_SIGNALS = (InvalidOperation, FloatOperation, DivisionByZero, Overflow, Underflow, Subnormal, Inexact, Rounded, Clamped)
_ConversionSyntax, _DivisionImpossible, _DivisionUndefined = ConversionSyntax, DivisionImpossible, DivisionUndefined
del ConversionSyntax, DivisionImpossible, DivisionUndefined, InvalidContext

_SHOWN = (Clamped, InvalidOperation, DivisionByZero, Inexact, FloatOperation, Overflow, Rounded, Subnormal, Underflow)
_WRONG_SIGNAL = 'valid values for signals are:\n  [InvalidOperation, FloatOperation, DivisionByZero,\n   Overflow, Underflow, Subnormal, Inexact, Rounded,\n   Clamped]'
_WRONG_ROUNDING = 'valid values for rounding are:\n  [ROUND_CEILING, ROUND_FLOOR, ROUND_UP, ROUND_DOWN,\n   ROUND_HALF_UP, ROUND_HALF_DOWN, ROUND_HALF_EVEN,\n   ROUND_05UP]'

class SignalDict(dict):
    # a context's flags or traps: which of the nine signals are on
    def __repr__(self):
        return '{' + ', '.join(f'{s!r}:{self[s]}' for s in self) + '}'

    def __missing__(self, s):
        raise KeyError(_WRONG_SIGNAL)

    def __setitem__(self, s, on):
        if s not in _SIGNALS:
            raise KeyError(_WRONG_SIGNAL)
        dict.__setitem__(self, s, bool(on))

    def __delitem__(self, s):
        raise ValueError('signal keys cannot be deleted')

    def copy(self):
        return dict(self)

def _signal_dict(given, lists=True):
    if isinstance(given, dict):
        if set(given) != set(_SIGNALS):
            raise KeyError('invalid signal dict')
        given = [s for s in _SIGNALS if given[s]]
    elif not lists or not isinstance(given, list):
        raise TypeError('argument must be a signal dict')
    d = SignalDict({s: False for s in _SIGNALS})
    for s in given:
        d[s] = True
    return d

def _unexpected(names):
    raise TypeError(f"this function got an unexpected keyword argument '{list(names)[0]}'")

class Context:
    def __init__(self, prec=None, rounding=None, Emin=None, Emax=None, capitals=None, clamp=None, flags=None, traps=None, **other):
        if other:
            _unexpected(other)
        self.prec = 28 if prec is None else prec
        self.rounding = ROUND_HALF_EVEN if rounding is None else rounding
        self.Emin = -999999 if Emin is None else Emin
        self.Emax = 999999 if Emax is None else Emax
        self.capitals = 1 if capitals is None else capitals
        self.clamp = 0 if clamp is None else clamp
        self._signals('flags', [] if flags is None else flags)
        self._signals('traps', [InvalidOperation, DivisionByZero, Overflow] if traps is None else traps)

    def _signals(self, name, given):
        object.__setattr__(self, name, _signal_dict(given))

    def __setattr__(self, name, value):
        if name in ('prec', 'Emin', 'Emax', 'capitals', 'clamp'):
            if not isinstance(value, int):
                raise TypeError('an integer is required')
            if not -2 ** 63 <= value < 2 ** 63:
                raise OverflowError('Python int too large to convert to C ssize_t')
            low, high, shown = {'prec': (1, MAX_PREC, '[1, MAX_PREC]'), 'Emin': (MIN_EMIN, 0, '[MIN_EMIN, 0]'), 'Emax': (0, MAX_EMAX, '[0, MAX_EMAX]')}.get(name, (0, 1, ''))
            if not low <= value <= high:
                raise ValueError(f'valid range for {name} is {shown}' if shown else f'valid values for {name} are 0 or 1')
            value = int(value)
        elif name == 'rounding':
            if value not in _ROUNDINGS:
                raise TypeError(_WRONG_ROUNDING)
        elif name in ('flags', 'traps'):
            value = _signal_dict(value, False)
        else:
            raise AttributeError(f"'decimal.Context' object has no attribute '{name}'")
        object.__setattr__(self, name, value)

    def __delattr__(self, name):
        raise AttributeError('context attributes cannot be deleted')

    def __repr__(self):
        on = lambda d: '[' + ', '.join(s.__name__ for s in _SHOWN if d[s]) + ']'
        return f'Context(prec={self.prec}, rounding={self.rounding}, Emin={self.Emin}, Emax={self.Emax}, capitals={self.capitals}, clamp={self.clamp}, flags={on(self.flags)}, traps={on(self.traps)})'

    def copy(self):
        return Context(self.prec, self.rounding, self.Emin, self.Emax, self.capitals, self.clamp, self.flags, self.traps)

    __copy__ = copy

    def clear_flags(self):
        for s in _SIGNALS:
            self.flags[s] = False

    def clear_traps(self):
        for s in _SIGNALS:
            self.traps[s] = False

    def Etiny(self):
        return self.Emin - self.prec + 1

    def Etop(self):
        return self.Emax - self.prec + 1

    def radix(self):
        return Decimal(10)

    def _report(self, signals, why=None):
        flags, traps, caught = self.flags, self.traps, False
        for s in signals:
            if not flags[s]:
                flags[s] = True
            if traps[s]:
                caught = True
        if caught:
            caught = [s for s in _SIGNALS if s in signals and traps[s]]
            raise caught[0]([why or s for s in caught])

    def _invalid(self, why=None):
        self._report((InvalidOperation,), why)
        return _make(0, 0, 0, 'n')

    def _quiet(self, **changes):
        # the same limits, without any error: for steps inside an operation
        c = Context(self.prec, self.rounding, self.Emin, self.Emax, self.capitals, self.clamp, [], [])
        for name in changes:
            setattr(c, name, changes[name])
        return c

    def create_decimal(self, num='0'):
        if isinstance(num, str):
            d = _read(num) if num == num.strip() and '_' not in num else None
            if d is None:
                return self._invalid(_ConversionSyntax)
        else:
            d = Decimal(num, self)
        if not d.is_nan():
            return _fix(d, self)
        return d if not d._int or _size(d._int) <= self.prec - self.clamp else self._invalid(_ConversionSyntax)

    def create_decimal_from_float(self, f):
        return _fix(Decimal.from_float(f), self)

    def power(self, a, b, modulo=None):
        return _whole(a).__pow__(b, modulo, self)

def _context_method(name, method, count):
    def call(self, *args):
        if len(args) != count:
            raise TypeError(f'function takes exactly {count} arguments ({len(args)} given)' if count > 1 else f'Context.{name}() takes exactly one argument ({len(args)} given)')
        args = [_whole(x) for x in args]
        return getattr(args[0], method)(*args[1:], context=self)
    call.__name__ = name
    call.__qualname__ = 'Context.' + name
    setattr(Context, name, call)

_context = Context()

def getcontext():
    return _context

def setcontext(context):
    global _context
    if not isinstance(context, Context):
        raise TypeError('argument must be a context')
    _context = context.copy() if context in (DefaultContext, BasicContext, ExtendedContext) else context

class ContextManager:
    def __init__(self, new):
        self.new = new

    def __enter__(self):
        global _context
        self.saved = _context
        _context = self.new
        return self.new

    def __exit__(self, *a):
        global _context
        _context = self.saved
        return False

def localcontext(ctx=None, **changes):
    if ctx is not None and not isinstance(ctx, Context):
        raise TypeError('optional argument must be a context')
    new = (_context if ctx is None else ctx).copy()
    for name in changes:
        if name in ('flags', 'traps'):
            new._signals(name, changes[name])
        elif name in ('prec', 'rounding', 'Emin', 'Emax', 'capitals', 'clamp'):
            setattr(new, name, changes[name])
        else:
            _unexpected([name])
    return ContextManager(new)

def _read(text):
    # the number a text stands for, None for a wrong text
    text = text.strip().replace('_', '').lower()
    sign = int(text[:1] == '-')
    if text[:1] in ('+', '-'):
        text = text[1:]
    if text in ('inf', 'infinity'):
        return _make(sign, 0, 0, 'F')
    if text[:3] == 'nan' or text[:4] == 'snan':
        load = text[3 + (text[0] == 's'):]
        return _make(sign, _numtext.number(load or '0'), 0, 'N' if text[0] == 's' else 'n') if not load or load.isdecimal() else None
    head, mark, power = text.partition('e')
    whole, _, part = head.partition('.')
    bare = power[1:] if power[:1] in ('+', '-') else power
    if not (whole + part).isdecimal() or mark and not bare.isdecimal():
        return None
    return _make(sign, _numtext.number(whole + part), (int(power) if mark else 0) - len(part))

def _round_int(n, drop, rounding, sign):
    # n // 10**drop, rounded by the rule
    if drop <= 0:
        return n * 10 ** -drop
    p = 10 ** drop
    q, r = divmod(n, p)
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
        up = not sign
    elif rounding == ROUND_FLOOR:
        up = sign
    else:
        up = q % 5 == 0
    return q + 1 if up else q

def _make(sign, n, e, special=None):
    d = object.__new__(Decimal)
    d._sign, d._int, d._exp, d._special = sign, n, e, special
    return d

_size = _numtext.size # how many digits a whole number has

def _tell(signals, c, told):
    # a signal may be an error: so those of one operation are reported together, by the caller if he gives a list
    if told is None:
        c._report(signals)
    else:
        told.extend(signals)

def _overflow(sign, c, told):
    _tell((Overflow, Inexact, Rounded), c, told)
    if c.rounding in _NEAREST or c.rounding == ROUND_UP or c.rounding == (ROUND_FLOOR if sign else ROUND_CEILING):
        return _make(sign, 0, 0, 'F')
    return _make(sign, 10 ** c.prec - 1, c.Emax - c.prec + 1)

def _finish(sign, n, e, c, told=None):
    # The number n * 10**e with its sign, as the context c allows it: not more digits than its precision, inside its limits.
    prec = c.prec
    tiny, top = c.Emin - prec + 1, c.Emax - prec + 1
    if not n:
        inside = min(max(e, tiny), top if c.clamp else c.Emax)
        if inside != e:
            _tell((Clamped,), c, told)
        return _make(sign, 0, inside)
    size = _size(n)
    least = size + e - prec # the last place that is kept
    if least > top:
        return _overflow(sign, c, told)
    small = least < tiny
    if small:
        least = tiny
    if e < least:
        drop = least - e
        if drop > size:
            n, drop = 1, 2 # far below the last place
        q = _round_int(n, drop, c.rounding, sign)
        changed = q * 10 ** drop != n
        if _size(q) > prec:
            q //= 10
            least += 1
        if least > top:
            return _overflow(sign, c, told)
        signals = [Rounded]
        if changed:
            signals.append(Inexact)
        if small:
            signals.append(Subnormal)
            if changed:
                signals.append(Underflow)
            if not q:
                signals.append(Clamped)
        _tell(signals, c, told)
        return _make(sign, q, least)
    signals = [Subnormal] if small else []
    if c.clamp and e > top:
        signals.append(Clamped)
        n, e = n * 10 ** (e - top), top
    if signals:
        _tell(signals, c, told)
    return _make(sign, n, e)

def _fix(d, c):
    if not d._special:
        return _finish(d._sign, d._int, d._exp, c)
    return _nan(c, d) if d._special != 'F' else d

def _nan(c, *numbers):
    # What comes out when one of the numbers is a NaN; None when none is.
    for d in numbers:
        if d._special == 'N':
            c._report((InvalidOperation,))
            return _make(d._sign, d._int % 10 ** (c.prec - c.clamp), 0, 'n')
    for d in numbers:
        if d._special == 'n':
            return _make(d._sign, d._int % 10 ** (c.prec - c.clamp), 0, 'n')
    return None

def _whole(x):
    # a Decimal or a whole number, as the methods take them
    if isinstance(x, Decimal):
        return x
    if isinstance(x, int):
        return Decimal(x)
    raise TypeError(f'conversion from {type(x).__name__} to Decimal is not supported')

def _given(context):
    if context is not None and not isinstance(context, Context):
        raise TypeError('optional argument must be a context')
    return context or _context

def _operand(x):
    return x if isinstance(x, Decimal) else Decimal(x) if isinstance(x, int) else None

def _order(a, b):
    # -1, 0 or 1 for a < b, a == b, a > b (no NaN)
    if a._special or b._special:
        x, y = ((1 - 2 * d._sign) * (d._special == 'F') for d in (a, b))
        return (x > y) - (x < y)
    if not a._int or not b._int:
        return (1 - 2 * a._sign) * (a._int > 0) - (1 - 2 * b._sign) * (b._int > 0)
    side = 1 - 2 * a._sign
    if a._sign != b._sign:
        return side
    x, y = a.adjusted(), b.adjusted()
    if x == y:
        x, y = a._int, b._int
        gap = a._exp - b._exp
        if gap > 0:
            x *= 10 ** gap
        elif gap:
            y *= 10 ** -gap
    return side * ((x > y) - (x < y))

def _total_key(d):
    # compare_total() puts numbers that are equal in order, too: by the exponent; NaN come last.
    return {None: 0, 'F': 1, 'N': 2, 'n': 3}[d._special]

def _total(a, b):
    if a._sign != b._sign:
        return -1 if a._sign else 1
    side = 1 - 2 * a._sign
    x, y = _total_key(a), _total_key(b)
    if x == y and x == 0:
        o = _order(a, b)
        return o if o else side * ((a._exp > b._exp) - (a._exp < b._exp))
    if x == y:
        x, y = a._int, b._int
    return side * ((x > y) - (x < y))

def _sum(a, b, flip, c):
    # a + b, or a - b with flip
    sign = b._sign ^ flip
    if a._special or b._special:
        nan = _nan(c, a, b)
        if nan is not None:
            return nan
        if a._special and b._special and a._sign != sign:
            return c._invalid()
        return a if a._special else _make(sign, 0, 0, 'F')
    x, y, e, gap = a._int, b._int, a._exp, a._exp - b._exp
    far = c.prec + 3 + max(_size(x), _size(y)) if gap > 50 or gap < -50 else 0
    if gap > 0:
        e = b._exp
        if x and far and gap > far:
            e, x, y = a._exp - far, x * 10 ** far, 1 if y else 0
        elif x:
            x *= 10 ** gap
    elif y:
        if far and -gap > far:
            e, y, x = b._exp - far, y * 10 ** far, 1 if x else 0
        elif gap:
            y *= 10 ** -gap
    s = (-x if a._sign else x) + (-y if sign else y)
    if not s:
        return _finish(a._sign if a._sign == sign else int(c.rounding == ROUND_FLOOR), 0, e, c)
    return _finish(int(s < 0), abs(s), e, c)

def _no_divisor(a, b, c, signal, why=None):
    # division by 0
    if not a._int and not a._special:
        return c._invalid(_DivisionUndefined)
    c._report((signal,))
    return _make(a._sign ^ b._sign, 0, 0, 'F') if signal is DivisionByZero else _make(0, 0, 0, 'n')

def _int_parts(a, b, c):
    # the whole quotient of two numbers without their signs, and the rest as a whole number in units of 10**e; None: too many digits
    e = min(a._exp, b._exp)
    if not a._int:
        return 0, 0, e
    if a.adjusted() - b.adjusted() > c.prec:
        return None
    if a.adjusted() < b.adjusted() - 1:
        q, r = 0, a._int * 10 ** (a._exp - e)
    else:
        q, r = divmod(a._int * 10 ** (a._exp - e), b._int * 10 ** (b._exp - e))
    return None if q >= 10 ** c.prec else (q, r, e)

# ----- e**x, logarithms and powers: worked out in whole numbers, with more digits until the rounding is sure -----
_ln10_kept = (0, 2)

def _ln10(p):
    # ln(10) * 10**p
    global _ln10_kept
    if _ln10_kept[0] < p:
        w = p + 20
        one, total = 10 ** w, 0
        for times, m in (46, 31), (34, 49), (20, 161):
            t = s = one // m
            k = 3
            while t:
                t //= m * m
                s += t // k
                k += 2
            total += times * s
        _ln10_kept = (w - 5, total // 10 ** 5)
    return _ln10_kept[1] // 10 ** (_ln10_kept[0] - p)

def _exp_digits(x, p):
    # e**(x / 10**(p + 10)): (m, q, slip) with the result m * 10**(q - p), 1 <= m / 10**p < 10, m not further off than slip
    q, r = divmod(x, _ln10(p + 10))
    one = 10 ** p
    halvings = int(p ** 0.5) + 2
    r = (r // 10 ** 10) >> halvings
    t = m = one
    k = 1
    while t:
        t = t * r // (one * k)
        m += t
        k += 1
    for _ in range(halvings):
        m = m * m // one
    return m, q, (k + 8) << (halvings + 4)

def _ln_digits(n, e, p):
    # (ln(n * 10**e) * 10**p, slip)
    size = _size(n)
    one, k = 10 ** p, e + size - 1
    m = n * 10 ** (p - size + 1) if p >= size - 1 else n // 10 ** (size - 1 - p)
    roots = int(p ** 0.5) + 2
    for _ in range(roots):
        m = _math.isqrt(m * one)
    z = (m - one) * one // (m + one)
    square = z * z // one
    s = t = z
    j = 3
    while t > 0:
        t = t * square // one
        s += t // j
        j += 2
    return (s << (roots + 1)) + k * _ln10(p), ((j + 8) << (roots + 1)) + 2 * abs(k) + 2

def _sure(m, slip, prec, rounding, sign):
    # Does m keep its rounding to prec digits when it moves by slip?
    low, high = m - slip, m + slip
    drop = _size(m) - prec
    return low > 0 and drop > 1 and _size(low) == _size(high) and _round_int(low, drop, rounding, sign) == _round_int(high, drop, rounding, sign)

def _exp(d, c):
    x, e = (-d._int if d._sign else d._int), d._exp
    if d.adjusted() > _size(c.Emax) + 3:
        return _finish(0, 1, c.Emin - 2 * c.prec if d._sign else c.Emax + 1, c)
    if _order(d.copy_abs(), _make(0, 9, -c.prec - 1)) <= 0:
        c._report((Inexact, Rounded))
        return _make(0, 10 ** (c.prec - 1), 1 - c.prec)
    extra = 10
    while True:
        p = c.prec + extra
        shift = e + p + 10
        scaled = x * 10 ** shift if shift >= 0 else x // 10 ** -shift
        m, q, slip = _exp_digits(scaled, p)
        if _sure(m, slip, c.prec, c.rounding, 0) or extra > 3000:
            return _finish(0, m * 10 + 1, q - p - 1, c)
        if m - slip <= 10 ** p <= m + slip: # next to 1
            over = not d._sign
            return _finish(0, 10 ** (c.prec + 5) + (1 if over else -1), -c.prec - 5, c)
        extra *= 3

def _log(d, c, ten):
    n, e = d._int, d._exp
    p = c.prec + 10
    while True:
        m, slip = _ln_digits(n, e, p)
        if ten:
            m, slip = m * 10 ** p // _ln10(p), slip + abs(m) // 10 ** p + 4
        sign, m = int(m < 0), abs(m)
        if _sure(m, slip, c.prec, c.rounding, sign) or p > 20000:
            return _finish(sign, m * 10 + 1, -p - 1, c)
        p += max(10, c.prec + _size(slip) + 3 - _size(m)) if m > slip else p

def _hand_over(c, *steps):
    # what happened inside an operation, told at its end
    c._report([s for s in _SIGNALS if any(w.flags[s] for w in steps)])

def _power(a, y, whole, sign, c):
    # a ** y as the library libmpdec works it out, which Python uses: y whole by multiplying, otherwise e ** (y * ln(a))
    end, far = c._quiet(), a.adjusted()
    # so large or so small that it is over the limit for sure?
    if far > 0 or far < -1:
        low = _size(far if far > 0 else -far - 1) - 1
    else:
        low = _sum(a.copy_abs(), _make(0, 1, 0), 1, Context(MAX_PREC, traps=[])).adjusted() - (1 if far else 2)
    small = (far < 0) != bool(y._sign)
    if low + y.adjusted() > _size(-c.Etiny() if small else c.Emax):
        d = _finish(sign, 1, c.Etiny() - 1 if small else MAX_EMAX, end)
        _hand_over(c, end)
        return d
    if not whole:
        w = Context(max(_size(a._int), c.prec) + 23, ROUND_HALF_EVEN, MIN_EMIN, MAX_EMAX, traps=[])
        d = _exp(_log(a, w, False).__mul__(y, w), w)
        if d == 1:
            d = _make(0, 10 ** (c.prec - 1), 1 - c.prec)
        d = _finish(0, d._int, d._exp, end)
        end.flags[Inexact] = end.flags[Rounded] = True
        _hand_over(c, end)
        return d
    n = abs(int(y))
    w = c._quiet(prec=c.prec + _size(y._int) + y._exp + 2 + y._sign, rounding=ROUND_HALF_EVEN, clamp=0)
    if not y._sign and n * _size(a._int) <= w.prec and c.Emin <= far * n and (far + 1) * n <= c.Emax:
        return _finish(sign, a._int ** n, a._exp * n, c)
    b = d = _make(0, 1, 0).__truediv__(a, w) if y._sign else a
    for bit in bin(n)[3:]:
        d = d.__mul__(d, w)
        if bit == '1':
            d = d.__mul__(b, w)
        if d._special or not d._int and w.flags[Clamped]:
            break
    d = _finish(sign, 1, MAX_EMAX, end) if d._special else _finish(sign, d._int, d._exp, end)
    _hand_over(c, w, end)
    return d

class Decimal:
    __slots__ = ('_sign', '_int', '_exp', '_special')

    def __new__(cls, value='0', context=None):
        self = object.__new__(cls)
        self._special = None
        if context is not None and not isinstance(context, Context):
            raise TypeError('optional argument must be a context')
        if isinstance(value, str):
            parts = _numtext.read(value)
            if parts is not None:
                self._sign, self._int, self._exp = parts
                return self
            d = _read(value)
            if d is None or not MIN_ETINY <= d._exp <= MAX_EMAX - (_size(d._int) - 1 if d._int else 0):
                return (context or _context)._invalid(_ConversionSyntax if d is None else None)
            self._sign, self._int, self._exp, self._special = d._sign, d._int, d._exp, d._special
            return self
        if isinstance(value, int):
            self._sign, self._int, self._exp = int(value < 0), abs(int(value)), 0
        elif isinstance(value, Decimal):
            self._sign, self._int, self._exp, self._special = value._sign, value._int, value._exp, value._special
        elif isinstance(value, float):
            (context or _context)._report((FloatOperation,))
            self._sign = int(_math.copysign(1, value) < 0)
            if value != value or value in (_math.inf, -_math.inf):
                self._int, self._exp, self._special = 0, 0, 'n' if value != value else 'F'
                return self
            n, d = abs(value).as_integer_ratio()
            k = d.bit_length() - 1
            self._int, self._exp = n * 5 ** k, -k
        elif isinstance(value, (tuple, list)):
            if len(value) != 3:
                raise ValueError('argument must be a sequence of length 3')
            sign, digits, e = value
            if not isinstance(sign, int) or sign not in (0, 1):
                raise ValueError('sign must be an integer with the value 0 or 1')
            if isinstance(e, str):
                if e not in ('F', 'n', 'N'):
                    raise ValueError("string argument in the third position must be 'F', 'n' or 'N'")
                self._special = e
            elif not isinstance(e, int):
                raise ValueError('exponent must be an integer')
            n = 0
            for x in digits if isinstance(digits, (tuple, list)) else [None]:
                if not isinstance(x, int) or not 0 <= x <= 9:
                    raise ValueError('coefficient must be a tuple of digits')
                n = n * 10 + x
            self._sign, self._int, self._exp = int(sign), 0 if e == 'F' else n, 0 if self._special else int(e)
        else:
            raise TypeError(f'conversion from {type(value).__name__} to Decimal is not supported')
        return self

    @classmethod
    def from_float(cls, f):
        if not isinstance(f, (int, float)):
            raise TypeError('argument must be int or float')
        with localcontext() as c:
            c.traps[FloatOperation] = False
            return cls(f)

    @classmethod
    def from_number(cls, number):
        if not isinstance(number, (int, float, Decimal)):
            raise TypeError(f'conversion from {type(number).__name__} to Decimal is not supported')
        return cls(number)

    # ----- texts -----
    def _text(self, engineering, c):
        sign = '-' if self._sign else ''
        if self._special:
            return sign + {'F': 'Infinity', 'n': 'NaN', 'N': 'sNaN'}[self._special] + (_numtext.digits(self._int) if self._int else '')
        digits, e = _numtext.digits(self._int), self._exp
        left = e + len(digits) # digits before the point, when it stands in its place
        if e <= 0 and left > -6:
            dot = left
        elif not engineering:
            dot = 1
        elif self._int:
            dot = (left - 1) % 3 + 1
        else:
            dot = (left + 1) % 3 - 1
        if dot <= 0:
            digits = '0.' + '0' * -dot + digits
        elif dot < len(digits):
            digits = digits[:dot] + '.' + digits[dot:]
        else:
            digits += '0' * (dot - len(digits))
        return sign + digits + ('' if left == dot else f'{"E" if (c or _context).capitals else "e"}{left - dot:+d}')

    def __str__(self):
        return self._text(False, None)

    def __repr__(self):
        return f"Decimal('{self._text(False, None)}')"

    def to_eng_string(self, context=None):
        return self._text(True, context)

    def _sci(self, context=None):
        return self._text(False, context)

    def __format__(self, spec, context=None):
        if not isinstance(spec, str):
            raise TypeError('format arg must be str')
        p = _numtext.parse(spec)
        if p is None or p[-1] not in 'eEfFgGn%' or (p[1] and p[5]):
            raise ValueError('invalid format string')
        prec, t = p[8], p[-1]
        kind = {'': 'g', 'n': 'g'}.get(t, t.lower())
        tail = '%' if t == '%' else ''
        if self._special:
            return _numtext.layout(p, self._sign, self.copy_abs()._text(False, None), '', tail)
        n, e, rounding = self._int, self._exp + 2 * (t == '%'), (context or _context).rounding
        if prec is not None and kind in 'f%':
            n, e = _round_int(n, -prec - e, rounding, self._sign), -prec
        elif prec is not None and n:
            figures = prec + 1 if kind == 'e' else max(prec, 1)
            drop = _size(n) - figures
            if drop > 0 or kind == 'e':
                n, e = _round_int(n, drop, rounding, self._sign), e + drop
                if _size(n) > figures: # like 9.99 rounded to 10.0
                    n, e = n // 10, e + 1
        if not n and e > 0 and kind in 'f%':
            e = 0
        digits = _numtext.digits(n)
        left = e + len(digits)
        if kind in 'f%' or (kind == 'g' and e <= 0 and left > -6):
            dot = left
        else:
            dot = 1 if kind == 'g' or n or prec is None else 1 - prec
        if kind == 'e' or left != dot:
            big = t in ('E', 'G') or (not t and (context or _context).capitals)
            tail = f'{"E" if big else "e"}{left - dot:+d}'
        digits += '0' * (dot - len(digits))
        whole, part = (digits[:dot], digits[dot:]) if dot > 0 else ('0', '0' * -dot + digits)
        return _numtext.layout(p, self._sign and (n or not p[3]), whole, part, tail)

    # ----- other kinds of numbers -----
    def _finite(self, what):
        if self._special:
            raise (OverflowError if self._special == 'F' else ValueError)(f'cannot convert {"Infinity" if self._special == "F" else "NaN"} to {what}')

    def __float__(self):
        if self._special == 'N':
            raise ValueError('cannot convert signaling NaN to float')
        if self._special:
            return float('nan' if self._special == 'n' else '-inf' if self._sign else 'inf')
        return float(self._text(False, None))

    def __complex__(self):
        return complex(float(self))

    def __int__(self):
        self._finite('integer')
        n = self._int * 10 ** self._exp if self._exp >= 0 else self._int // 10 ** -self._exp if -self._exp <= _size(self._int) else 0
        return -n if self._sign else n

    __trunc__ = __int__

    def __floor__(self):
        self._finite('integer')
        return int(self.to_integral_value(ROUND_FLOOR))

    def __ceil__(self):
        self._finite('integer')
        return int(self.to_integral_value(ROUND_CEILING))

    def __round__(self, n=None):
        if n is None:
            self._finite('integer')
            return int(self.to_integral_value(ROUND_HALF_EVEN))
        if not isinstance(n, int):
            raise TypeError('optional arg must be an integer')
        return self.quantize(_make(0, 1, -n))

    def __bool__(self):
        return bool(self._int or self._special)

    def as_integer_ratio(self):
        self._finite('integer ratio')
        if not self._int:
            return 0, 1
        n, d = (self._int * 10 ** self._exp, 1) if self._exp >= 0 else (self._int, 10 ** -self._exp)
        g = _math.gcd(n, d)
        return (-n if self._sign else n) // g, d // g

    def as_tuple(self):
        digits = () if self._special and self._special != 'F' and not self._int else tuple(map(int, _numtext.digits(self._int)))
        return DecimalTuple(self._sign, digits, self._special or self._exp)

    def __hash__(self):
        if self._special:
            if self._special == 'N':
                raise TypeError('Cannot hash a signaling NaN value')
            return object.__hash__(self) if self._special == 'n' else -314159 if self._sign else 314159
        h = self._int * pow(10 if self._exp >= 0 else pow(10, _HASH_MODULUS - 2, _HASH_MODULUS), abs(self._exp), _HASH_MODULUS) % _HASH_MODULUS
        h = -h if self._sign else h
        return -2 if h == -1 else h

    @property
    def real(self):
        return self

    @property
    def imag(self):
        return Decimal(0)

    def conjugate(self):
        return self

    def __copy__(self):
        return self

    def __deepcopy__(self, memo):
        return self

    def __reduce__(self):
        return type(self), (str(self),)

    # ----- comparisons -----
    def _compared(self, other, equal):
        # (a, b) to compare instead of (self, other), or None
        if isinstance(other, Decimal):
            return self, other
        if isinstance(other, int):
            return self, Decimal(other)
        if equal and isinstance(other, complex) and other.imag == 0:
            other = other.real
        if isinstance(other, float):
            if equal:
                _context.flags[FloatOperation] = True
            else:
                _context._report((FloatOperation,))
            return self, Decimal.from_float(other)
        if isinstance(other, _numbers.Rational):
            return (self if self._special else _make(self._sign, self._int * other.denominator, self._exp)), Decimal(other.numerator)
        return None

    def __eq__(self, other):
        pair = self._compared(other, True)
        if pair is None:
            return NotImplemented
        a, b = pair
        if a._special in ('n', 'N') or b._special in ('n', 'N'):
            if 'N' in (a._special, b._special):
                _context._invalid()
            return False
        return _order(a, b) == 0

    def _less(self, other, sides):
        pair = self._compared(other, False)
        if pair is None:
            return NotImplemented
        a, b = pair
        if a._special in ('n', 'N') or b._special in ('n', 'N'):
            _context._invalid()
            return False
        return _order(a, b) in sides

    def __lt__(self, other):
        return self._less(other, (-1,))

    def __le__(self, other):
        return self._less(other, (-1, 0))

    def __gt__(self, other):
        return self._less(other, (1,))

    def __ge__(self, other):
        return self._less(other, (0, 1))

    def compare(self, other, context=None):
        other = _whole(other)
        nan = _nan(_given(context), self, other)
        return Decimal(_order(self, other)) if nan is None else nan

    def compare_signal(self, other, context=None):
        other, c = _whole(other), _given(context)
        if self.is_nan() or other.is_nan():
            c._report((InvalidOperation,))
            return _nan(c, self, other)
        return Decimal(_order(self, other))

    def compare_total(self, other, context=None):
        return Decimal(_total(self, _whole(other)))

    def compare_total_mag(self, other, context=None):
        return Decimal(_total(self.copy_abs(), _whole(other).copy_abs()))

    def _chosen(self, other, c, largest, size_only):
        other, c = _whole(other), c or _context
        if self._special in ('n', 'N') or other._special in ('n', 'N'):
            if self._special == 'n' and other._special in (None, 'F'):
                return _fix(other, c)
            if other._special == 'n' and self._special in (None, 'F'):
                return _fix(self, c)
            return _nan(c, self, other)
        o = _order(self.copy_abs(), other.copy_abs()) if size_only else 0
        o = o or _order(self, other) or _total(self, other)
        return _fix(other if (o < 0) == largest else self, c)

    def max(self, other, context=None):
        return self._chosen(other, context, True, False)

    def min(self, other, context=None):
        return self._chosen(other, context, False, False)

    def max_mag(self, other, context=None):
        return self._chosen(other, context, True, True)

    def min_mag(self, other, context=None):
        return self._chosen(other, context, False, True)

    # ----- arithmetic -----
    def __add__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(self, other, 0, context or _context)

    __radd__ = __add__

    def __sub__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(self, other, 1, context or _context)

    def __rsub__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else _sum(other, self, 1, context or _context)

    def __mul__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        if self._special or other._special:
            nan = _nan(c, self, other)
            if nan is not None:
                return nan
            return _make(sign, 0, 0, 'F') if self and other else c._invalid()
        return _finish(sign, self._int * other._int, self._exp + other._exp, c)

    __rmul__ = __mul__

    def __truediv__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        if self._special or other._special:
            nan = _nan(c, self, other)
            if nan is not None:
                return nan
            if self._special:
                return c._invalid() if other._special else _make(sign, 0, 0, 'F')
            c._report((Clamped,))
            return _make(sign, 0, c.Etiny())
        if not other._int:
            return _no_divisor(self, other, c, DivisionByZero)
        ideal = self._exp - other._exp
        if not self._int:
            return _finish(sign, 0, ideal, c)
        shift = max(_size(other._int) - _size(self._int) + c.prec + 1, 0)
        q, r = divmod(self._int * 10 ** shift, other._int)
        e = ideal - shift
        if r:
            return _finish(sign, q * 10 + 1, e - 1, c)
        while e < ideal and q % 10 == 0:
            q //= 10
            e += 1
        return _finish(sign, q, e, c)

    def __rtruediv__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__truediv__(self, context)

    def __floordiv__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign = context or _context, self._sign ^ other._sign
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid() if other._special else _make(sign, 0, 0, 'F')
        if other._special:
            return _make(sign, 0, 0)
        if not other._int:
            return _no_divisor(self, other, c, DivisionByZero)
        parts = _int_parts(self, other, c)
        return c._invalid(_DivisionImpossible) if parts is None else _finish(sign, parts[0], 0, c)

    def __rfloordiv__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__floordiv__(self, context)

    def __mod__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c = context or _context
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid()
        if other._special:
            return _fix(self, c)
        if not other._int:
            return _no_divisor(self, other, c, InvalidOperation)
        parts = _int_parts(self, other, c)
        return c._invalid(_DivisionImpossible) if parts is None else _finish(self._sign, parts[1], parts[2], c)

    def __rmod__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__mod__(self, context)

    def __divmod__(self, other, context=None):
        other = _operand(other)
        if other is None:
            return NotImplemented
        c, sign, nothing = context or _context, self._sign ^ other._sign, _make(0, 0, 0, 'n')
        nan = _nan(c, self, other)
        if nan is not None:
            return nan, nan
        if self._special:
            c._invalid()
            return (nothing if other._special else _make(sign, 0, 0, 'F')), nothing
        if other._special:
            return _make(sign, 0, 0), _fix(self, c)
        if not other._int:
            if not self._int:
                return c._invalid(_DivisionUndefined), nothing
            c._report((InvalidOperation, DivisionByZero))
            return _make(sign, 0, 0, 'F'), nothing
        parts = _int_parts(self, other, c)
        if parts is None:
            return c._invalid(_DivisionImpossible), nothing
        told = []
        q, r = _finish(sign, parts[0], 0, c, told), _finish(self._sign, parts[1], parts[2], c, told)
        if told:
            c._report(told)
        return q, r

    def __rdivmod__(self, other, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__divmod__(self, context)

    def remainder_near(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if self._special:
            return c._invalid()
        if other._special:
            return _fix(self, c)
        if not other._int:
            return _no_divisor(self, other, c, InvalidOperation)
        parts = _int_parts(self, other, c)
        if parts is None:
            return c._invalid(_DivisionImpossible)
        q, r, e = parts
        if not r or self.adjusted() < other.adjusted() - 1:
            return _finish(self._sign, r, e, c)
        unit, sign = other._int * 10 ** (other._exp - e), self._sign
        if 2 * r + q % 2 > unit:
            q, r, sign = q + 1, unit - r, 1 - sign
        return c._invalid(_DivisionImpossible) if q >= 10 ** c.prec else _finish(sign, r, e, c)

    def fma(self, other, third, context=None):
        other, third, c = _whole(other), _whole(third), _given(context)
        if self._special or other._special:
            nan = _nan(c, self, other) if 'N' in (self._special, other._special) else _nan(c, third) if third._special == 'N' else _nan(c, self, other)
            if nan is not None:
                return nan
            if not self or not other:
                return c._invalid()
            return _sum(_make(self._sign ^ other._sign, 0, 0, 'F'), third, 0, c)
        return _sum(_make(self._sign ^ other._sign, self._int * other._int, self._exp + other._exp), third, 0, c)

    def __neg__(self, context=None):
        c = context or _context
        if self._special:
            nan = _nan(c, self)
            return self.copy_negate() if nan is None else nan
        return _finish((1 - self._sign) if self._int or c.rounding == ROUND_FLOOR else 0, self._int, self._exp, c)

    def __pos__(self, context=None):
        c = context or _context
        if self._special:
            return _fix(self, c)
        return _finish(self._sign if self._int or c.rounding == ROUND_FLOOR else 0, self._int, self._exp, c)

    def __abs__(self, context=None):
        c = context or _context
        if self._special in ('n', 'N'):
            return _nan(c, self)
        return _fix(self.copy_abs(), c)

    # ----- powers, roots and logarithms -----
    def __pow__(self, other, modulo=None, context=None):
        other, c = _operand(other), context or _context
        if other is None:
            return NotImplemented
        if modulo is not None:
            modulo = _operand(modulo)
            return NotImplemented if modulo is None else self._pow_mod(other, modulo, c)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        places = min(-other._exp, _size(other._int) + 1) # of a whole number, behind its last digit
        whole = not other._special and (places <= 0 or other._int % 10 ** places == 0)
        sign = int(self._sign and whole and places >= 0 and other._int // 10 ** places % 2 == 1)
        if not self:
            return c._invalid() if not other else _make(sign, 0, 0, 'F' if other._sign else None)
        if self._sign and not whole:
            return c._invalid()
        size = _order(self.copy_abs(), _make(0, 1, 0))
        if other._special and size:
            return _make(0, 0, 0, 'F' if (size > 0) != bool(other._sign) else None)
        if not other:
            return _make(0, 1, 0)
        if self._special:
            return _make(sign, 0, 0, None if other._sign else 'F')
        if size:
            return _power(self, other, whole, sign, c)
        if not whole: # 1 ** 0.5
            c._report((Inexact, Rounded))
            return _make(0, 10 ** (c.prec - 1), 1 - c.prec)
        zeros = 0 if other._sign else -self._exp * int(other)
        if zeros > c.prec - 1: # 1.00 ** 3 is 1.000000
            zeros = c.prec - 1
            c._report((Rounded,))
        return _make(sign, 10 ** max(zeros, 0), -zeros)

    def __rpow__(self, other, modulo=None, context=None):
        other = _operand(other)
        return NotImplemented if other is None else other.__pow__(self, modulo, context)

    def _pow_mod(self, other, modulo, c):
        nan = _nan(c, self, other, modulo)
        if nan is not None:
            return nan
        if not all(d._special is None and d == d.to_integral_value() for d in (self, other, modulo)) or other._sign and other or not modulo or modulo.adjusted() >= c.prec or not self and not other:
            return c._invalid()
        n = pow(abs(int(self)), int(other), abs(int(modulo)))
        return _make(int(self._sign and int(other) % 2), n, 0)

    def sqrt(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return nan if nan is not None else c._invalid() if self._sign else self
        ideal = self._exp // 2
        if not self._int:
            return _finish(self._sign, 0, ideal, c)
        if self._sign:
            return c._invalid()
        n, e = (self._int * 10, self._exp - 1) if self._exp % 2 else (self._int, self._exp)
        shift = max(0, c.prec + 2 - (_size(n) + 1) // 2)
        n, e = n * 10 ** (2 * shift), e // 2 - shift
        r = _math.isqrt(n)
        if r * r != n:
            return self._half_even(0, r * 10 + 1, e - 1, c)
        while e < ideal and r % 10 == 0:
            r //= 10
            e += 1
        return self._half_even(0, r, e, c)

    def _half_even(self, sign, n, e, c):
        if c.rounding == ROUND_HALF_EVEN:
            return _finish(sign, n, e, c)
        rounding = c.rounding
        c.rounding = ROUND_HALF_EVEN
        try:
            return _finish(sign, n, e, c)
        finally:
            c.rounding = rounding

    def _transcendent(self, c, work, *more):
        rounding = c.rounding
        c.rounding = ROUND_HALF_EVEN
        try:
            return work(self, c, *more)
        finally:
            c.rounding = rounding

    def exp(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return nan if nan is not None else _make(0, 0, 0) if self._sign else self
        return self._transcendent(c, _exp) if self._int else _make(0, 1, 0)

    def ln(self, context=None):
        return self._logarithm(_given(context), False)

    def log10(self, context=None):
        return self._logarithm(_given(context), True)

    def _logarithm(self, c, ten):
        nan = _nan(c, self)
        if nan is not None:
            return nan
        if not self:
            return _make(1, 0, 0, 'F')
        if self._sign:
            return c._invalid()
        if self._special:
            return self
        size = _size(self._int)
        k = self._exp + size - 1
        if (ten or not k) and self._int == 10 ** (size - 1): # a power of 10
            return self._half_even(int(k < 0), abs(k), 0, c)
        return self._transcendent(c, _log, ten)

    # ----- rounding -----
    def quantize(self, exp, rounding=None, context=None):
        exp, c = _whole(exp), _given(context)
        if rounding is None:
            rounding = c.rounding
        elif rounding not in _ROUNDINGS:
            raise TypeError(_WRONG_ROUNDING)
        nan = _nan(c, self, exp)
        if nan is not None:
            return nan
        if self._special or exp._special:
            return self if self._special and exp._special else c._invalid()
        e = exp._exp
        if not c.Etiny() <= e <= c.Emax:
            return c._invalid()
        if not self._int:
            return _finish(self._sign, 0, e, c)
        if self.adjusted() > c.Emax or self.adjusted() - e + 1 > c.prec:
            return c._invalid()
        drop = e - self._exp
        n = _round_int(*((1, 2) if drop > _size(self._int) else (self._int, drop)), rounding, self._sign)
        if _size(n) > c.prec or (n and _size(n) + e - 1 > c.Emax):
            return c._invalid()
        told = [] if drop <= 0 else [Rounded, Inexact] if drop > _size(self._int) or n * 10 ** drop != self._int else [Rounded]
        d = _finish(self._sign, n, e, c, told)
        if told:
            c._report(told)
        return d

    def to_integral_exact(self, rounding=None, context=None):
        return self._integral(rounding, _given(context), True)

    def to_integral_value(self, rounding=None, context=None):
        return self._integral(rounding, _given(context), False)

    to_integral = to_integral_value

    def _integral(self, rounding, c, tell):
        if self._special:
            nan = _nan(c, self)
            return self if nan is None else nan
        if self._exp >= 0:
            return self
        if not self._int:
            return _make(self._sign, 0, 0)
        drop = -self._exp
        far = drop > _size(self._int)
        n = _round_int(*((1, 2) if far else (self._int, drop)), rounding or c.rounding, self._sign)
        if tell:
            c._report((Rounded, Inexact) if far or n * 10 ** drop != self._int else (Rounded,))
        return _make(self._sign, n, 0)

    def normalize(self, context=None):
        c = _given(context)
        d = _fix(self, c)
        if d._special:
            return d
        if not d._int:
            return _make(d._sign, 0, 0)
        n, e, top = d._int, d._exp, c.Etop() if c.clamp else c.Emax
        while n % 10 == 0 and e < top:
            n //= 10
            e += 1
        return _make(d._sign, n, e)

    def same_quantum(self, other, context=None):
        other = _whole(other)
        if self._special or other._special:
            return self.is_nan() and other.is_nan() or self.is_infinite() and other.is_infinite()
        return self._exp == other._exp

    def scaleb(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        if other._special or other._exp != 0 or other._int > 2 * (c.Emax + c.prec):
            return c._invalid()
        return self if self._special else _finish(self._sign, self._int, self._exp + int(other), c)

    def logb(self, context=None):
        c = _given(context)
        if self._special:
            nan = _nan(c, self)
            return self.copy_abs() if nan is None else nan
        if not self._int:
            c._report((DivisionByZero,))
            return _make(1, 0, 0, 'F')
        return _fix(Decimal(self.adjusted()), c)

    def _next(self, c, rounding, up):
        nan = _nan(c, self)
        if nan is not None:
            return nan
        if self._special:
            return self if bool(self._sign) != up else _make(self._sign, 10 ** c.prec - 1, c.Etop())
        quiet = c._quiet(rounding=rounding)
        near = _fix(self, quiet)
        return near if _order(near, self) else _sum(self, _make(int(not up), 1, c.Etiny() - 1), 0, quiet)

    def next_plus(self, context=None):
        return self._next(_given(context), ROUND_CEILING, True)

    def next_minus(self, context=None):
        return self._next(_given(context), ROUND_FLOOR, False)

    def next_toward(self, other, context=None):
        other, c = _whole(other), _given(context)
        nan = _nan(c, self, other)
        if nan is not None:
            return nan
        o = _order(self, other)
        if o == 0:
            return self.copy_sign(other)
        d = self.next_plus(c) if o < 0 else self.next_minus(c)
        if d._special:
            c._report((Overflow, Inexact, Rounded))
        elif d.adjusted() < c.Emin:
            c._report((Underflow, Subnormal, Inexact, Rounded) + (() if d._int else (Clamped,)))
        return d

    # ----- questions and small things -----
    def adjusted(self):
        return 0 if self._special else self._exp + _size(self._int) - 1

    def canonical(self, context=None):
        return self

    def radix(self):
        return Decimal(10)

    def copy_abs(self, context=None):
        return _make(0, self._int, self._exp, self._special)

    def copy_negate(self, context=None):
        return _make(1 - self._sign, self._int, self._exp, self._special)

    def copy_sign(self, other, context=None):
        return _make(_whole(other)._sign, self._int, self._exp, self._special)

    def _copy(self, context=None):
        return self

    def is_canonical(self, context=None):
        return True

    def is_finite(self, context=None):
        return not self._special

    def is_infinite(self, context=None):
        return self._special == 'F'

    def is_nan(self, context=None):
        return self._special in ('n', 'N')

    def is_qnan(self, context=None):
        return self._special == 'n'

    def is_snan(self, context=None):
        return self._special == 'N'

    def is_signed(self, context=None):
        return bool(self._sign)

    def is_zero(self, context=None):
        return not self._int and not self._special

    def is_normal(self, context=None):
        return bool(self._int) and not self._special and self.adjusted() >= (_given(context)).Emin

    def is_subnormal(self, context=None):
        return bool(self._int) and not self._special and self.adjusted() < (_given(context)).Emin

    def number_class(self, context=None):
        if self.is_nan():
            return 'sNaN' if self._special == 'N' else 'NaN'
        kind = 'Infinity' if self._special else 'Zero' if not self._int else 'Normal' if self.is_normal(context) else 'Subnormal'
        return '+-'[self._sign] + kind

for _name, _method, _count in [(n, n, 1) for n in ('exp', 'ln', 'log10', 'logb', 'sqrt', 'normalize', 'next_plus', 'next_minus', 'number_class', 'to_integral_value', 'to_integral_exact', 'to_eng_string', 'canonical', 'copy_abs', 'copy_negate',
        'is_canonical', 'is_finite', 'is_infinite', 'is_nan', 'is_qnan', 'is_snan', 'is_signed', 'is_zero', 'is_normal', 'is_subnormal')] + [
        ('abs', '__abs__', 1), ('plus', '__pos__', 1), ('minus', '__neg__', 1), ('to_sci_string', '_sci', 1), ('copy_decimal', '_copy', 1), ('add', '__add__', 2), ('subtract', '__sub__', 2), ('multiply', '__mul__', 2),
        ('divide', '__truediv__', 2), ('divide_int', '__floordiv__', 2), ('remainder', '__mod__', 2), ('divmod', '__divmod__', 2), ('fma', 'fma', 3)] + [(n, n, 2) for n in ('remainder_near', 'compare', 'compare_signal',
        'compare_total', 'compare_total_mag', 'max', 'min', 'max_mag', 'min_mag', 'quantize', 'same_quantum', 'scaleb', 'copy_sign', 'next_toward')]:
    _context_method(_name, _method, _count)
del _name, _method, _count, _context_method

DefaultContext = Context()
BasicContext = Context(9, ROUND_HALF_UP, traps=[DivisionByZero, Overflow, InvalidOperation, Clamped, Underflow])
ExtendedContext = Context(9, ROUND_HALF_EVEN, traps=[])
_numbers.Number.register(Decimal)
`,et.calendar=String.raw`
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
`,et.datetime=String.raw`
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

def _format_arg(fmt):
    if not isinstance(fmt, str):
        raise TypeError(f'__format__() argument 1 must be str, not {"None" if fmt is None else type(fmt).__name__}')
    return fmt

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
        return self.strftime(_format_arg(fmt)) if fmt != '' else str(self)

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
        return self.strftime(_format_arg(fmt)) if fmt != '' else str(self)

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
`,et.asyncio=String.raw`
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
`;class a_ extends Error{}class l_{constructor(){this.n=0}}const km=2e4,As=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Imag"||e.k==="Bytes"||e.k==="Unary"&&e.op==="-"&&e.e.k==="Num"||(e.k==="List"||e.k==="Tuple"||e.k==="Set")&&!e.st&&e.items.length<12&&e.items.every(As)||e.k==="Dict"&&e.keys.length<12&&e.keys.every((t,n)=>t!==null&&As(t)&&As(e.vals[n]));function Im(e){const t=new Set,n=(r,s)=>{if(!(r===null||typeof r!="object"||t.has(r))){if(Array.isArray(r)){for(const i of r)n(i,s);return}if(t.add(r),typeof r.k=="string"){if(r.dbg=1,s&&(r.nb=1),r.k==="Comp"){r.gens.forEach((i,o)=>{n(i.target,!0),n(i.iter,s||o>0),n(i.ifs,!0)}),n(r.elt,!0),r.value&&n(r.value,!0);return}if(r.k==="Lambda"){n(r.params,s),n(r.body,!0),n(r.lbody,!0);return}}for(const i in r)i!=="scope"&&n(r[i],s)}};n(e,!1)}function Gr(e,t,n){return Os(e,{n:t,fp:n?new Set:null,open:[]})}function Os(e,t){if(t.n<=0)return"…";const n=t.n,r=Array.isArray(e)||e instanceof E||e instanceof M;let s;if(r){if(t.open.includes(e))return Array.isArray(e)?"[...]":e instanceof M?"{...}":"(...)";t.open.push(e)}if(e==null)s="None";else if(typeof e=="string")if(e.length>t.n+8){const i=J(e.slice(0,Math.max(4,t.n)));s=i.slice(0,-1)+"…"+i.slice(-1)}else s=J(e);else if(typeof e!="object")s=J(e),s.length>60&&typeof e=="bigint"&&(s=s.slice(0,24)+"…"+s.slice(-8));else if(Array.isArray(e))s=Wl("[","]",e,t);else if(e instanceof E)s=Wl("(",e.items.length===1?",)":")",e.items,t);else if(e instanceof G){const i=ji(e);s=i.length?(e.frozen?"frozenset(":"")+Wl("{","}",i,t)+(e.frozen?")":""):e.frozen?"frozenset()":"set()"}else if(e instanceof M){let i="{",o=!0;for(const[a,l]of e.m.values()){if(t.n<=0){i+=", …";break}i+=(o?"":", ")+Os(a,t)+": "+Os(l,t),t.n-=4,o=!1}s=i+"}"}else Gl(e)?s=`${e.cls.name}.${e.d._name_}`:e instanceof be?s=`${e.cls.name}(${Os(e.v,t)})`:e instanceof ue?s=e.cls.user?t.fp?Tm(e,t):`<${e.cls.name} object>`:Sm(e):e instanceof Ce?s=`<function ${e.name}>`:e instanceof K?s=`<class '${e.name}'>`:e instanceof Je?s=`<module '${e.name}'>`:e instanceof Ee||e instanceof nn?s=`<built-in function ${e.name}>`:e instanceof it?s=`<bound method ${e.f&&e.f.name?e.f.name:""}>`:e instanceof Oe||e instanceof z||e instanceof $e||e instanceof v?(s=J(e),s.length>t.n+8&&(s=s.slice(0,Math.max(8,t.n))+"…")):s=`<${xe(e).name} object>`;return r&&t.open.pop(),t.n=n-s.length,s}const Gl=e=>e instanceof ue&&!!e.d&&e.d.__objclass__===e.cls&&typeof e.d._name_=="string";function Wl(e,t,n,r){let s=e;for(let i=0;i<n.length;i++){if(r.n<=0){s+=(i?", ":"")+"…";break}s+=(i?", ":"")+Os(n[i],r),r.n-=2}return s+t}function Tm(e,t){if(!e.d||t.fp.has(e))return`<${e.cls.name} object>`;t.fp.add(e);let n=`<${e.cls.name}`;for(const r in e.d){if(t.n<=0){n+=" …";break}n+=" "+r+"="+Os(e.d[r],t),t.n-=r.length+2}return n+">"}let Lo=e=>e();function Sm(e){try{return Lo(()=>J(e))}catch{return`<${xe(e).name} object>`}}const Am=e=>e===null||typeof e!="object"||Array.isArray(e)||e instanceof E||e instanceof M||e instanceof G||e instanceof Oe||e instanceof z||e instanceof v||e instanceof $e||e instanceof ue;function f_(e,t,n=[]){const r=xe(e).name,s=Gr(e,90);let i=null,o=0;if(Array.isArray(e)||e instanceof E){const l=Array.isArray(e)?e:e.items;o=l.length,i=l.slice(0,40).map((u,f)=>[String(f),u])}else if(e instanceof G){const l=ji(e);o=l.length,i=l.slice(0,40).map(u=>["",u])}else if(e instanceof M){o=e.m.size,i=[];for(const[l,u]of e.m.values()){if(i.length>=40)break;i.push([Gr(l,30),u])}}else e instanceof ue&&e.cls.user&&e.d&&(i=Object.keys(e.d).filter(l=>!Gl(e)||l[0]!=="_").slice(0,40).map(l=>[l,e.d[l]]),Gl(e)&&i.unshift(["name",e.d._name_],["value",e.d._value_]),o=-1);const a={t:r,r:s};return i&&o>=0&&(a.n=o),i&&i.length&&t.n>0&&!n.includes(e)&&(t.n-=i.length,n.push(e),a.c=i.map(([l,u])=>[l,f_(u,t,n)]),n.pop()),a}function Om(e){if(e==null)return!1;switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0}if(Array.isArray(e)&&!e.cls)return e.length>0;if(e instanceof E&&!e.cls)return e.items.length>0;if(e instanceof M&&!e.cls)return e.m.size>0}function $m(e,t,n={}){const r=Tl(e);Im(r);const s=Hf(String(e)),i=[0];for(let w=0;w<s.length;w++)s[w]===`
`&&i.push(w+1);const o=w=>{let S=0,A=i.length-1;for(;S<A;){const R=S+A+1>>1;i[R]<=w?S=R:A=R-1}return S+1},a=w=>w.replace(/\s*\n\s*/g," "),l=w=>a(s.slice(w.p,w.q)),u=(w,S=70)=>w.length>S?w.slice(0,S-1)+"…":w,f=n.maxSteps||km,_=Cc(t,{maxSteps:n.maxRunSteps||12e6,maxMs:n.maxMs||2500}),d=[],g=[];let x=0,p=1,m=null,y=0;const I=w=>{if(w.dbgB)return w.dbgB;let S=w.line||0;const A=new Set,R=L=>{if(!(L===null||typeof L!="object"||A.has(L))){if(A.add(L),Array.isArray(L)){L.forEach(R);return}typeof L.k=="string"&&(L.line>S&&(S=L.line),L.q!==void 0&&L.q>0&&(S=Math.max(S,o(L.q-1))));for(const ee in L)ee!=="scope"&&R(L[ee])}};return R(w),w.dbgB=S},$=w=>w&&w.length?[w[0].line,Math.max(...w.map(I))]:null;function q(w,S,A){const R=w.qualname.includes(".")&&!w.qualname.includes("<locals>")&&S.length&&S[0]instanceof ue,L=(R?S.slice(1):S).map(W=>Gr(W,24));if(A)for(const W in A)L.push(W+"="+Gr(A[W],24));const ee=w.P,V=[...ee.args.map(W=>W.name),...ee.vararg?[ee.vararg]:[],...ee.kwonly.map(W=>W.name),...ee.kwarg?[ee.kwarg]:[]];return{id:p++,f:w,env:null,t:u(`${R?w.qualname:w.name}(${L.join(", ")})`,64),a:w.node.line,b:I(w.node),ln:w.node.line,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!0,params:V}}const D={id:0,f:null,env:null,t:"",a:0,b:0,ln:0,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!1};g.push(D);const Ae=w=>w===null||typeof w!="object";function Rt(w){const S=w===D?_.globals:w.env&&w.env.vars;if(!S)return w.vs;const A=[];let R=!0,L=0;for(const ee in S){if(w===D&&ee.startsWith("__")&&ee.endsWith("__"))continue;const V=S[ee];if(V===void 0)continue;let W=w.vc.get(ee);if(!W||W.v!==V||!Ae(V)){const Fn=Ae(V)?null:Gr(V,3e3,!0);!W||(Ae(V)?W.v!==V:W.fp!==Fn||xe(W.v)!==xe(V))?(W={v:V,fp:Fn,view:f_(V,{n:200})},w.vc.set(ee,W)):(W.v=V,W.fp=Fn)}const je=w.vs[L];(!je||je[0]!==ee||je[1]!==W.view)&&(R=!1),A.push(je&&je[0]===ee&&je[1]===W.view?je:[ee,W.view]),L++}return R&&A.length===w.vs.length?w.vs:w.vs=A}function Ut(w,S){const A=S?Rt(w):w.vs,R=w.snap;return R&&R.ln===w.ln&&R.box===w.bs&&R.sk===w.sk&&R.v===A?R:w.snap={id:w.id,t:w.t,a:w.a,b:w.b,ln:w.ln,box:w.bs,sk:w.sk,v:A}}function ze(w,S){if(d.length>=f)throw new a_;m=null;const A=g.length-1,R=d[d.length-1],L=g.map((V,W)=>Ut(V,W===0||W>=A-1||V.vs.some(je=>je[1].c||je[1].n!==void 0))),ee=R&&R.fr.length===L.length&&L.every((V,W)=>V===R.fr[W]);d.push({k:w,fr:ee?R.fr:L,o:_.outLen,i:_.lineIdx,m:S})}function _r(w,S,A,R){const L=[...w.reps.keys()].filter(V=>V.p>=S&&V.q<=A).sort((V,W)=>V.p-W.p);let ee=S;for(const V of L)V.p<ee||(V.p>ee&&R.push([a(s.slice(ee,V.p)),0]),R.push([w.reps.get(V),w.hot.has(V)?2:1]),ee=V.q);return ee<A&&R.push([a(s.slice(ee,A)),0]),R}function zo(w){const S=w.root;if(w.reps.has(S))return[[w.reps.get(S),w.hot.has(S)?2:1]];if(!w.aug)return _r(w,S.p,S.q,[]);const A=_r(w,S.l.p,S.l.q,[]);return A.push([` ${w.aug} `,0]),_r(w,S.r.p,S.r.q,A)}const xi=(w,S)=>w.reps.has(S)?w.reps.get(S):S===w.root&&w.aug?zo(w).map(A=>A[0]).join(""):_r(w,S.p,S.q,[]).map(A=>A[0]).join(""),Kl=(w,S)=>{w.bs={p:S.root.p,q:S.root.q,seg:zo(S)}};function Hl(w,S,A,R,L){const ee=A===S.root,V=w.cur;for(const Be of S.reps.keys())if(Be!==A&&Be.p<=A.p&&A.q<=Be.q)return;if(ee&&V.k==="Expr"&&R===null&&A.k==="Call"){const Be=d.length?d[d.length-1].o:0,Hr=_.outLen>Be?_.out.join("").slice(Be):null;ze("e",[L?["eRetNone",L]:Hr!==null?["ePrint",u(Hr.replace(/\n$/,""),80)]:["eDone",u(xi(S,A))]]);return}if(!Am(R)||!ee&&A.k==="Name"&&R instanceof ue&&R.cls.user)return;const W=Gr(R,60),je=u(xi(S,A));if(W===l(A)||W===je)return;const Fn=A.k==="Call"&&A.args.length===1&&!A.args[0].star?xi(S,A.args[0].e):"";if(A.k==="Name"&&!ee&&S.names&&d.length-1===S.namesAt){S.reps.set(A,W),S.hot.add(A),S.names.push(A.id),Kl(w,S);const Be=d[d.length-1].m;Be[0]=["eNames",S.names.slice()],d.pop(),ze("e",Be);return}for(const Be of[...S.reps.keys()])Be.p>=A.p&&Be.q<=A.q&&S.reps.delete(Be);S.reps.set(A,W),S.hot=new Set([A]),Kl(w,S);let Kr;if(A.k==="Name")Kr=["eNames",[A.id]];else if(A.k==="Call"){const Be=A.fn.k==="Name"?A.fn.id:"";L?Kr=["eRet",L,W]:Be==="input"?Kr=["eInput",W]:(Be==="int"||Be==="float")&&/^['"]/.test(Fn)?Kr=["eConv",je,W,Be]:Kr=["eGives",je,W]}else Kr=["eIs",je,W];const ki=[Kr];if(ee){const Be=S.dec;if(Be){const Hr=Om(R);Hr!==void 0&&(ki[0]=[Be.kind==="while"?"eWhile":"eIf",je,W,Hr,Be.kind,Hr?"":Be.next,Be.round||0],w.sk=Hr?Be.yes:Be.no,w.skN=1,Kl(w,S))}else S.aug?ki[0]=["eAug",je,W,l(S.root.l)]:V.k==="Assign"?ki.push(["toVar",V.targets.map(l).join(" = ")]):V.k==="Return"&&ki.push(["retVal",W])}ze("e",ki),S.names=A.k==="Name"&&!ee?[A.id]:null,S.namesAt=d.length-1}function $s(w,S,A,R,L){w.cur=S,w.ln=S.line,w.sk&&(w.skN>0?w.skN--:w.sk=null),w.box=R&&!As(R)&&R.p!==void 0?{root:R,aug:"",reps:new Map,hot:new Set,dec:L||null,names:null,namesAt:-1,outAt:_.outLen}:null,w.bs=null;const ee=[A];w.fresh&&(w.fresh=!1,ee.unshift(["call",w.t,w.params])),ze("s",ee)}const Ei={},vm=w=>w.k==="Name"||w.k==="Num"||w.k==="Str"||w.k==="Unary"&&w.e.k==="Num";function u_(w,S){x++;try{if(w.k==="Name")return Ar(w,S);if(w.k==="Attr"&&w.obj.k==="Name"){const A=Ar(w.obj,S);return A instanceof ue&&A.cls.user&&A.d&&A.d[w.name]!==void 0&&!A.cls.ga?A.d[w.name]:Ei}if(w.k==="Index"&&w.obj.k==="Name"&&w.idx.k!=="Slice"&&vm(w.idx)){const A=Ar(w.obj,S);if((Array.isArray(A)||A instanceof M)&&!A.cls)return ke(A,Ni(w.idx,S))}}catch(A){if(!Kt(A))throw A}finally{x--}return Ei}const Yl=w=>(w.k==="Tuple"||w.k==="List")&&!w.paren?w.items.map(Yl).join(", "):l(w),Mm=w=>w.k==="Call"&&w.fn.k==="Name"&&w.fn.id==="print";function Cm(w,S,A){let R=null,L,ee=Ei;switch(w.k){case"Expr":R=w.e,L=[Mm(w.e)?"sPrint":"sExpr"];break;case"Assign":{R=w.value;const W=w.targets.map(Yl).join(" = ");L=As(w.value)?["sAssignLit",W,l(w.value)]:["sAssign",W];break}case"AnnAssign":R=w.value,L=w.value?["sAssign",l(w.target)]:["sOther"];break;case"AugAssign":ee=u_(w.target,S),R=ee!==Ei&&w.target.p!==void 0?{k:"BinOp",op:w.op,l:w.target,r:w.value,p:w.target.p,q:w.value.q}:w.value,L=["sAug",l(w.target),w.op,l(w.value)];break;case"Return":R=w.value,L=w.value?["sReturn",u(l(w.value),50)]:["sReturnNone"];break;case"Def":L=["sDef",w.name];break;case"Class":L=["sClass",w.name];break;case"Import":L=["sImport",w.names.map(W=>W.name).join(", ")];break;case"ImportFrom":L=["sImport",w.mod];break;case"Break":L=["sBreak"];break;case"Continue":L=["sContinue"];break;case"Pass":L=["sPass"];break;case"Try":L=["sTry"];break;case"Raise":R=w.exc,L=["sRaise"];break;case"Assert":R=w.test,L=["sAssert"];break;case"Global":L=["sGlobal",w.names.join(", ")];break;case"Nonlocal":L=["sNonlocal",w.names.join(", ")];break;case"Match":R=w.subject,L=["sMatch"];break;default:L=["sOther"]}$s(A,w,L,R);const V=A.box;if(w.k==="AugAssign"&&V&&R!==w.value){V.aug=w.op,Hl(A,V,w.target,ee);const W=Bo(w,S);if(A.box===V){const je=u_(w.target,S);je!==Ei&&Hl(A,V,V.root,je)}return W}return Bo(w,S)}function c_(w,S,A,R){Se(),b.line=w.line;const L=w.orelse,ee=L.length===1&&L[0].k==="If"&&L[0].line!==w.line&&/^\s*elif\b/.test(s.slice(i[L[0].line-1],i[L[0].line]||s.length)),V=$(w.body),W=L.length?[V?V[1]+1:w.line+1,Math.max(...L.map(I))]:null;return $s(A,w,[R==="elif"?"sElif":"sIf",u(l(w.test),60)],w.test,{kind:R,next:ee?"elif":L.length?"else":"",yes:W,no:V}),j(C(w.test,S))?dt(w.body,S):ee?c_(L[0],S,A,"elif"):L.length?dt(L,S):0}function Fm(w,S,A){const R=$(w.body);for(let L=1;Se(),b.line=w.line,$s(A,w,["sWhile",u(l(w.test),60),L],w.test,{kind:"while",next:"",yes:null,no:R,round:L}),!!j(C(w.test,S));L++){let ee=0;for(let V=0;V<w.body.length&&(ee=$t(w.body[V],S))===0;V++);if(ee===Zn)return 0;if(ee===ot)return ot}return w.orelse.length?dt(w.orelse,S):0}function Dm(w,S,A){Se(),b.line=w.line;const R=Yl(w.target),L=new l_;$s(A,w,["sFor0",u(l(w.iter),60)],w.iter);const ee=re(C(w.iter,S));let V=0;for(let W=ee();W!==T;W=ee()){V++,w.target.k==="Name"?ct(w.target,W,S):_t(w.target,W,S),$s(A,w,["sFor",R,Gr(W,40),V,L]);let je=0;for(let Fn=0;Fn<w.body.length&&(je=$t(w.body[Fn],S))===0;Fn++);if(je===Zn)return 0;if(je===ot)return ot;Se()}return L.n=V,V||(A.sk=$(w.body),A.skN=2),$s(A,w,["sForEnd",V]),w.orelse.length?dt(w.orelse,S):0}function qm(w,S){let A=S.pyType||"Error",R=S.message||"";x++;try{A=Or(S).name,R=Da(S)+ru(S)}catch{}finally{x--}ze("x",[["raise",A,u(String(R),120)]])}const Ni=C,Bo=$t,Po=Yt,__=Xt,Rm=(w,S)=>{if(x||!w.dbg||w.nb)return Ni(w,S);const A=g[g.length-1],R=A.box;if(!R||w.p===void 0||w.p<R.root.p||w.q>R.root.q)return Ni(w,S);const L=y,ee=Ni(w,S);if(A.box===R&&!As(w)){const V=m,W=w.k==="Call"&&V&&V.at>L&&V.v===ee&&(w.fn.k==="Name"?Ar(w.fn,S)===V.f:w.fn.k!=="Attr"||w.fn.name===V.f.name)?V.f.name:"";Hl(A,R,w,ee,W)}return ee},Lm=(w,S)=>{if(x||!w.dbg||!w.line)return Bo(w,S);const A=g[g.length-1];A.f&&!A.env&&(A.env=S);try{return w.k==="If"?c_(w,S,A,"if"):w.k==="While"?Fm(w,S,A):w.k==="For"&&!w.isAsync?Dm(w,S,A):Cm(w,S,A)}catch(R){throw R instanceof fe&&!R.dbgSeen&&(R.dbgSeen=!0,qm(A,R)),R}},zm=(w,S,A)=>{const R=w.node;if(x||R.isGen||R.isAsync)return Po(w,S,A);if(!R.dbg||R.k==="Lambda"){x++;try{return Po(w,S,A)}finally{x--}}const L=q(w,S,A),ee=++y;g.push(L);let V=!1,W;try{return W=Po(w,S,A),V=!0,W}finally{g.pop(),V&&(m={f:w,v:W,at:ee})}},Bm=(w,S,A)=>{x++;try{return __(w,S,A)}finally{x--}},Pm=b,Um=Lo;b=_,Lo=w=>{x++;try{return w()}finally{x--}},C=Rm,$t=Lm,Yt=zm,Xt=Bm;let Wr="ok",dr=null;try{D.env=Fc(_),dt(r,D.env)}catch(w){w instanceof a_?Wr="long":{status:Wr,error:dr}=Dc(w,_)}finally{C=Ni,$t=Bo,Yt=Po,Xt=__,b=Pm,Lo=Um}g.length=1,D.box=null,D.bs=null,D.sk=null,dr&&dr.line&&(D.ln=dr.line);const jm=Wr==="ok"?["end"]:Wr==="long"?["cut",f]:Wr==="tle"?["tle"]:Wr==="ole"?["ole"]:["endErr",dr.type,u(String(dr.msg||""),120),dr.line||0];d.length=Math.min(d.length,f),_.steps=0;const Vm=b;b=_;try{d.push({k:"end",fr:[Ut(D,!0)],o:_.outLen,i:_.lineIdx,m:[jm]})}finally{b=Vm}for(const w of d)for(const S of w.m)for(let A=1;A<S.length;A++)S[A]instanceof l_&&(S[A]=S[A].n);return{status:Wr,error:dr,src:s,steps:d,stdout:_.out.join(""),lines:_.lines,ms:St()-_.t0}}return{compile:Tl,execute:qc,run:im,debug:$m,tokenize:Ws,PyError:fe,formatValue:sr,pyRepr:J}})();typeof module<"u"&&module.exports&&(module.exports=PyMini),typeof WorkerGlobalScope<"u"&&(self.onmessage=fe=>self.postMessage(PyMini.run(...fe.data)));
