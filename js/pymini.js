const PyMini=(()=>{"use strict";class le extends Error{constructor(t,n,r){super(n),this.pyType=t,this.line=r||0,this.exc=null,this.args=null}}class Jr extends Error{}class qo extends Error{}const c=(e,t,n)=>new le(e,t,n),T=Symbol("done");function ne(){}ne.prototype=Object.create(null);const pr=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);let Vl=1;const Ul=new WeakMap,Wl=new Map;function e_(e){const t=typeof e+":"+String(e);let n=Wl.get(t);return n===void 0&&(n=Vl++,Wl.set(t,n)),n}function qn(e){if(e===null||typeof e!="object"&&typeof e!="function")return e_(e);let t=Ul.get(e);return t===void 0&&(t=Vl++,Ul.set(e,t)),t}const mr=e=>"0x"+(0x7f3a5c000000+qn(e)*48).toString(16),m=Object.create(null);class x{constructor(t){this.items=t}typ(){return this.cls||m.tuple}}x.prototype.cls=null;class Ae{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}get length(){const{start:t,stop:n,step:r}=this;return r>0n?t<n?(n-t+r-1n)/r:0n:t>n?(t-n-r-1n)/-r:0n}typ(){return m.range}}class M{constructor(){this.m=new Map}typ(){return this.cls||m.dict}}class t_{constructor(t,n){this.ns=t,this[0]=n}get 1(){return this.ns[this[0]]}set 1(t){this.ns[this[0]]=t}*[Symbol.iterator](){yield this[0],yield this[1]}}const Ei=e=>typeof e=="string"&&e.charCodeAt(0)!==0;class Fo{constructor(t){this.ns=t,this.more=new Map}get size(){let t=this.more.size;for(const n in this.ns)this.ns[n]!==void 0&&t++;return t}has(t){return Ei(t)?this.ns[t]!==void 0:this.more.has(t)}get(t){return Ei(t)?this.ns[t]!==void 0?new t_(this.ns,t):void 0:this.more.get(t)}set(t,n){return Ei(t)?this.ns[t]=n[1]:this.more.set(t,n),this}delete(t){if(!Ei(t))return this.more.delete(t);const n=this.ns[t]!==void 0;return delete this.ns[t],n}clear(){for(const t of Object.keys(this.ns))delete this.ns[t];this.more.clear()}*keys(){for(const t of Object.keys(this.ns))this.ns[t]!==void 0&&(yield t);yield*this.more.keys()}*values(){for(const t of this.keys())yield this.get(t)}*[Symbol.iterator](){for(const t of this.keys())yield[t,this.get(t)]}}function en(e){const t=new M;return t.m=new Fo(e),t.ns=e,t}M.prototype.cls=null,M.prototype.d=null;class U{constructor(t){this.m=new Map,this.frozen=!!t,this.t=[null,null,null,null,null,null,null,null],this.mask=7,this.fill=0,this.finger=0}typ(){return this.cls||(this.frozen?m.frozenset:m.set)}}U.prototype.cls=null,U.prototype.d=null;class L{constructor(t,n){this.re=t,this.im=n}typ(){return this.cls||m.complex}}L.prototype.cls=null,L.prototype.d=null;class O{constructor(t,n){this.a=t,this.mut=!!n}typ(){return this.cls||(this.mut?m.bytearray:m.bytes)}}O.prototype.cls=null,O.prototype.d=null;class $e{constructor(t,n,r){this.start=t,this.stop=n,this.step=r}typ(){return m.slice}}class ve{constructor(t,n,r,s,i,o,a){this.name=t,this.qualname=t,this.P=n,this.defaults=r,this.kwdefaults=s,this.body=i,this.parent=o,this.node=a,this.ce=null,this.d=null,this.doc=null}typ(){return m.function}}class Ee{constructor(t,n,r){this.name=t,this.fn=n,this.meth=!!r}typ(){return m.builtin_function_or_method}}Ee.prototype.dflt=!1,Ee.prototype.self=void 0,Ee.prototype.of="";class tn{constructor(t,n,r){this.self=t,this.name=n,this.fn=r}typ(){return m.builtin_function_or_method}get of(){return k(this.self)+"."}}class it{constructor(t,n){this.self=t,this.f=n}typ(){return m.method}}class qe{constructor(t,n){this.next=t,this.name=n||"iterator"}typ(){return Ro(this.name)}}class Xe{constructor(t,n){this.name=t,this.attrs=n}typ(){return m.module}}class K{constructor(t,n,r,s){this.name=t,this.qualname=t,this.module="builtins",this.bases=n,this.d=r||new ne,this.meta=s||null,this.mro=[this],this.user=!1,this.layout="object",this.fast=null,this.doc=null,this.ann=null,this.tp=null}typ(){return this.meta||m.type}get cls(){return this.meta!==null&&this.meta.user?this.meta:null}}class fe{constructor(t){this.cls=t,this.d=new ne}typ(){return this.cls}}class be extends fe{constructor(t,n){super(t),this.v=n,Fn=!0}}let Fn=!1;const se=e=>e instanceof be?e.v:e;class bt{constructor(t,n,r,s){this.fget=t,this.fset=n,this.fdel=r,this.doc=s,this.name=null}typ(){return m.property}}class Tt{constructor(t){this.f=t}typ(){return m.staticmethod}}class We{constructor(t){this.f=t}typ(){return m.classmethod}}class xi{constructor(t,n){this.start=t,this.obj=n}typ(){return m.super}}class Ge{constructor(t,n){this.d=t,this.kind=n}typ(){return m["dict_"+this.kind]}}class ft{constructor(t,n){this.origin=t,this.args=n}typ(){return m.GenericAlias}}class Mt{constructor(t){this.args=t}typ(){return m.UnionType}}class Zr{constructor(t,n){this.name=t,this.type=n}typ(){return m[this.type]}}const Os=new Zr("Ellipsis","ellipsis"),ie=new Zr("NotImplemented","NotImplementedType"),Do=Object.create(null);function Ro(e){let t=Do[e];if(t===void 0){const n=e.indexOf(".");t=Do[e]=new K(e.slice(n+1),[m.object]),t.iter=!0,n>0&&(t.module=e.slice(0,n),t.tp=e)}return t}let b=null;const St=()=>typeof performance<"u"?performance.now():Date.now();function Se(){if(++b.steps>b.maxSteps)throw new Jr;if((b.steps&8191)===0&&St()-b.t0>b.maxMs)throw new Jr}function nn(e){if(!b||!e)return;const t=b.steps;if((b.steps+=e)>b.maxSteps)throw new Jr;if(t>>13!==b.steps>>13&&St()-b.t0>b.maxMs)throw new Jr}function Ne(e){switch(typeof e){case"bigint":return m.int;case"number":return m.float;case"boolean":return m.bool;case"string":return m.str;case"undefined":return m.NoneType}return e===null?m.NoneType:Array.isArray(e)?e.cls||m.list:e.typ()}const k=e=>{const t=Ne(e);return t.tp||t.name},_e=e=>typeof e=="object"&&e!==null&&!!e.cls,n_=/[\uD800-\uDFFF]/;let Ms="",Cs=null,Lo="",Bo=null;function yn(e){if(e.length<2)return null;if(e===Ms)return Cs;if(e===Lo){const n=Bo;return Lo=Ms,Bo=Cs,Ms=e,Cs=n,n}const t=n_.test(e)?Array.from(e):null;return Lo=Ms,Bo=Cs,Ms=e,Cs=t,t}const De=e=>{const t=yn(e);return t?t.length:e.length};function r_(e){const t=e[0]==="-"?"-":"+";let n=e.replace(/^[+-]/,"");return n.length<2&&(n="0"+n),t+n}function Dn(e){if(Number.isNaN(e))return"nan";if(e===1/0)return"inf";if(e===-1/0)return"-inf";if(e===0)return Object.is(e,-0)?"-0.0":"0.0";const t=Math.abs(e);if(t>=1e16||t<1e-4){const[r,s]=e.toExponential().split("e");return r+"e"+r_(s)}let n=String(e);return n.includes(".")||(n+=".0"),n}const s_=/[\p{C}\p{Z}]/u;function Gl(e,t){const n=e.codePointAt(0);return e===`
`?"\\n":e==="	"?"\\t":e==="\r"?"\\r":n<32||n===127?"\\x"+n.toString(16).padStart(2,"0"):e===" "?e:t&&n>126||s_.test(e)?n<256?"\\x"+n.toString(16).padStart(2,"0"):n<65536?"\\u"+n.toString(16).padStart(4,"0"):"\\U"+n.toString(16).padStart(8,"0"):e}function at(e,t){const n=e.includes("'")&&!e.includes('"')?'"':"'";let r=n;for(const s of e)s==="\\"?r+="\\\\":s===n?r+="\\"+n:s<" "||s>"~"?r+=Gl(s,t):r+=s;return r+n}function Po(e,t="b"){let n=!1,r=!1;for(const o of e)o===39?r=!0:o===34&&(n=!0);const s=r&&!n?'"':"'";let i=t+s;for(const o of e)o===92?i+="\\\\":o===s.charCodeAt(0)?i+="\\"+s:o===10?i+="\\n":o===13?i+="\\r":o===9?i+="\\t":o<32||o>=127?i+="\\x"+o.toString(16).padStart(2,"0"):i+=String.fromCharCode(o);return i+s}const Kl=10n**4290n;function Xr(e){const t=b?b.maxDigits:4300;if(t>0&&(e>=Kl||e<=-Kl)){if(sn(e)>t*3.33+8)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);const n=e.toString();if(n.length-(e<0n?1:0)>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion; use sys.set_int_max_str_digits() to increase the limit`);return n}return e.toString()}const zo=new Set;function jt(e,t,n,r){if(zo.has(e))return t+"..."+n;zo.add(e);try{return t+r()+n}finally{zo.delete(e)}}function Z(e){switch(typeof e){case"bigint":return Xr(e);case"number":return Dn(e);case"boolean":return e?"True":"False";case"string":return at(e);case"undefined":return"None"}if(e===null)return"None";if(e.cls){const t=Re(e.cls,"__repr__");if(t!==void 0&&!t.dflt)return Yl(t,e,"__repr__")}return Array.isArray(e)?jt(e,"[","]",()=>e.map(Z).join(", ")):ki(e)}function ue(e){if(typeof e=="string")return e;if(typeof e=="object"&&e!==null&&e.cls){const t=Re(e.cls,"__str__");if(t!==void 0&&!t.dflt)return Yl(t,e,"__str__");if(e instanceof be&&typeof e.v=="string")return e.v;if(e.cls===m.mappingproxy)return Z(bn(e))}return Z(e)}function Yl(e,t,n){const r=P(e instanceof ve||e.meth?new it(t,e):e,e instanceof ve||e.meth?[]:[t],null);if(typeof se(r)!="string")throw c("TypeError",`${n} returned non-string (type ${k(r)})`);return se(r)}const jo=e=>Number.isInteger(e)&&Math.abs(e)<1e16?String(e):Dn(e);function Hl(e){const t=r=>Object.is(r,-0)?"-0":jo(r),n=t(e.im)+"j";return e.re===0&&!Object.is(e.re,-0)?n:"("+t(e.re)+(n[0]==="-"?"":"+")+n+")"}function ki(e){if(e instanceof x)return jt(e,"(",")",()=>e.items.map(Z).join(", ")+(e.items.length===1?",":""));if(e instanceof M)return jt(e,e.cls===m.mappingproxy?"mappingproxy({":"{",e.cls===m.mappingproxy?"})":"}",()=>[...e.m.values()].map(([t,n])=>Z(t)+": "+Z(n)).join(", "));if(e instanceof U){const t=k(e);if(!e.m.size)return t+"()";const n=jt(e,"{","}",()=>Di(e).map(Z).join(", "));return t==="set"?n:`${t}(${n})`}if(e instanceof L)return Hl(e);if(e instanceof Ae)return e.step===1n?`range(${e.start}, ${e.stop})`:`range(${e.start}, ${e.stop}, ${e.step})`;if(e instanceof O)return e.mut?`${k(e)}(${Po(e.a)})`:Po(e.a);if(e instanceof $e)return`slice(${Z(e.start)}, ${Z(e.stop)}, ${Z(e.step)})`;if(e instanceof ve)return`<function ${e.qualname} at ${mr(e)}>`;if(e instanceof Ee)return e.meth?`<method '${e.name}' objects>`:`<built-in function ${e.name}>`;if(e instanceof tn)return`<built-in method ${e.name} of ${k(e.self)} object at ${mr(e)}>`;if(e instanceof it)return`<bound method ${e.f.qualname||e.f.name} of ${Z(e.self)}>`;if(e instanceof Xe)return`<module '${e.name}' (built-in)>`;if(e instanceof K)return e.module==="builtins"?`<class '${e.qualname}'>`:`<class '${e.module}.${e.qualname}'>`;if(e instanceof rt){let t=e.within;for(;t&&!t.f;)t=t.parent;return`<${k(e)} object ${e.f?e.f.qualname:(t?t.f.qualname+".<locals>.":"")+e.name} at ${mr(e)}>`}return e instanceof qe?e.rep?e.rep():`<${e.name} object at ${mr(e)}>`:e instanceof Ge?jt(e,`dict_${e.kind}([`,"])",()=>ee(e).map(Z).join(", ")):e instanceof bt?`<property object at ${mr(e)}>`:e instanceof Tt?`<staticmethod(${Z(e.f)})>`:e instanceof We?`<classmethod(${Z(e.f)})>`:e instanceof xi?`<super: <class '${e.start.name}'>, <${k(e.obj)} object>>`:e instanceof ft?Vo(e.origin)+"["+e.args.map(Vo).join(", ")+"]":e instanceof Mt?e.args.map(Vo).join(" | "):e instanceof Zr?e.name:e instanceof be?Z(e.v):e instanceof fe?`<${e.cls.module==="builtins"?"":e.cls.module+"."}${e.cls.qualname} object at ${mr(e)}>`:typeof e.repr=="function"?e.repr():"<object>"}const Vo=e=>e instanceof K?e.module==="builtins"?e.qualname:e.module+"."+e.qualname:e===null?"None":e===Os?"...":Z(e),pe=e=>typeof e=="bigint"||typeof e=="boolean",we=e=>typeof e=="bigint"||typeof e=="number"||typeof e=="boolean",J=e=>typeof e=="boolean"?e?1n:0n:e,rn=e=>e<0n?-e:e;function lt(e){if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;const t=Number(e);if(!Number.isFinite(t))throw c("OverflowError","int too large to convert to float");return t}function sn(e){if(e=rn(e),e===0n)return 0;const t=e.toString(16);return(t.length-1)*4+(32-Math.clz32(parseInt(t[0],16)))}function Ni(e,t){const n=e/t;return e%t!==0n&&e<0n!=t<0n?n-1n:n}function Ii(e,t){const n=e%t;return n!==0n&&n<0n!=t<0n?n+t:n}function i_(e,t){let n=e%t;return n!==0?n<0!=t<0&&(n+=t):n=t<0?-0:0,n}function o_(e,t){const n=e%t;let r=(e-n)/t;if(n&&t<0!=n<0&&(r-=1),r){const s=Math.floor(r);return r-s>.5?s+1:s}return 0*(e/t)||0*Math.sign(e/t)}function a_(e,t){const n=Number(e),r=Number(t);if(Math.abs(n)<=9007199254740992&&Math.abs(r)<=9007199254740992)return n/r;const s=e<0n!=t<0n,i=rn(e),o=rn(t),a=BigInt(Math.max(0,64-(sn(i)-sn(o)))),l=(i<<a)/o,u=(i<<a)%o;let f=Number(l|(u?1n:0n))/2**Number(a);if(!Number.isFinite(f)&&(f=Number(l)*2**-Number(a),!Number.isFinite(f)))throw c("OverflowError","integer division result too large for a float");return s?-f:f}function l_(e,t){if(t<0n){if(e===0n)throw c("ZeroDivisionError","zero to a negative power");return Nn(lt(e),Number(t))}if(e===0n||e===1n)return t===0n?1n:e;if(e===-1n)return t%2n===0n?1n:-1n;if(BigInt(sn(e))*t>4000000n)throw c("MemoryError","this number would be gigantic (more than a million digits)!");return e**t}const f_=()=>c("OverflowError","cannot fit 'int' into an index-sized integer");function Ti(e,t){if(t>9223372036854775807n||t<-9223372036854775808n)throw f_();const n=t<0n?0:Number(t),r=typeof e=="string"||Array.isArray(e)?e.length:e instanceof O?e.a.length:e.items.length;if(r*n>4e6)throw c("MemoryError","that would be way too long!");if(typeof e=="string")return e.repeat(n);const s=Array.isArray(e)?e:e instanceof O?e.a:e.items,i=[];if(r)for(let o=0;o<n;o++)for(const a of s)i.push(a);return e instanceof O?new O(i,e.mut):Array.isArray(e)?i:new x(i)}const Jl=e=>e instanceof L?e:new L(lt(e),0),Uo=e=>e<0||Object.is(e,-0),At=(e,t)=>Uo(e)===Uo(t)?e:-e,Rn=e=>At(Math.abs(e)===1/0?1:0,e),Ln=e=>Number.isNaN(e)?0:e;function Wo(e,t){let n=e.re,r=e.im,s=t.re,i=t.im;const o=n*s,a=r*i,l=n*i,u=r*s,f=o-a,_=l+u,d=(h,E)=>Math.abs(h)===1/0||Math.abs(E)===1/0;if(Number.isNaN(f)&&Number.isNaN(_)){let h=!1;if(d(n,r)&&(n=Rn(n),r=Rn(r),s=Ln(s),i=Ln(i),h=!0),d(s,i)&&(s=Rn(s),i=Rn(i),n=Ln(n),r=Ln(r),h=!0),!h&&(d(o,a)||d(l,u))&&(n=Ln(n),r=Ln(r),s=Ln(s),i=Ln(i),h=!0),h)return new L(1/0*(n*s-r*i),1/0*(n*i+r*s))}return new L(f,_)}function Zl(e,t,n){const r=Math.abs(n.re),s=Math.abs(n.im),i=t===void 0?0:t;let o=NaN,a=NaN;if(r>=s){if(r===0)throw c("ZeroDivisionError","division by zero");const l=n.im/n.re,u=n.re+n.im*l;t===void 0?(o=e/u,a=-e*l/u):(o=(e+t*l)/u,a=(t-e*l)/u)}else if(s>=r){const l=n.re/n.im,u=n.re*l+n.im;t===void 0?(o=e*l/u,a=-e/u):(o=(e*l+t)/u,a=(t*l-e)/u)}if(Number.isNaN(o)&&Number.isNaN(a)){if((Math.abs(e)===1/0||Math.abs(i)===1/0)&&Number.isFinite(r)&&Number.isFinite(s)){const l=Rn(e),u=Rn(i);o=1/0*(l*n.re+u*n.im),a=1/0*(u*n.re-l*n.im)}else if((r===1/0||s===1/0)&&Number.isFinite(e)&&Number.isFinite(i)){const l=Rn(n.re),u=Rn(n.im);o=0*(e*l+i*u),a=0*(i*l-e*u)}}return new L(o,a)}const Go=(e,t)=>Zl(e.re,e.im,t);function Xl(e,t){let n;if(t.im===0&&Number.isInteger(t.re)&&Math.abs(t.re)<=100){let r=Math.abs(t.re),s=e;for(n=new L(1,0);r>0;)r&1&&(n=Wo(n,s)),r>>=1,r&&(s=Wo(s,s));if(t.re<=0){if(n.re===0&&n.im===0)throw c("ZeroDivisionError","zero to a negative or complex power");n=Go(new L(1,0),n)}}else{if(e.re===0&&e.im===0){if(t.im!==0||t.re<0)throw c("ZeroDivisionError","zero to a negative or complex power");return new L(0,0)}const r=gt([e.re,e.im]),s=Et(e.im,e.re);let i=Nn(r,t.re),o=s*t.re;t.im!==0&&(i*=xn(-s*t.im),o+=t.im*ct(r)),n=new L(i*Jn(o),i*kn(o))}if(Math.abs(n.re)===1/0||Math.abs(n.im)===1/0)throw c("OverflowError","complex exponentiation");return n}function u_(e,t,n){const r=t instanceof L,s=n instanceof L,i=r?t:lt(t),o=s?n:lt(n);switch(e){case"+":return r&&s?new L(i.re+o.re,i.im+o.im):r?new L(i.re+o,i.im):new L(i+o.re,o.im);case"-":return r&&s?new L(i.re-o.re,i.im-o.im):r?new L(i.re-o,i.im):new L(i-o.re,-o.im);case"*":return r&&s?Wo(i,o):r?new L(i.re*o,i.im*o):new L(i*o.re,i*o.im);case"/":if(!r)return Zl(i,void 0,o);if(s)return Go(i,o);if(o===0)throw c("ZeroDivisionError","division by zero");return new L(i.re/o,i.im/o);case"**":return Xl(Jl(t),Jl(n))}return ie}const Ql={"+":"add","-":"sub","*":"mul","/":"truediv","//":"floordiv","%":"mod","**":"pow","@":"matmul","&":"and","|":"or","^":"xor","<<":"lshift",">>":"rshift"};function tt(e,t,n){const r=typeof t,s=typeof n;if((r==="bigint"||r==="boolean")&&(s==="bigint"||s==="boolean")){const i=J(t),o=J(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0n)throw c("ZeroDivisionError","division by zero");return a_(i,o);case"//":if(o===0n)throw c("ZeroDivisionError","division by zero");return Ni(i,o);case"%":if(o===0n)throw c("ZeroDivisionError","division by zero");return Ii(i,o);case"**":return l_(i,o);case"&":return r==="boolean"&&s==="boolean"?t&&n:i&o;case"|":return r==="boolean"&&s==="boolean"?t||n:i|o;case"^":return r==="boolean"&&s==="boolean"?t!==n:i^o;case"<<":if(o<0n)throw c("ValueError","negative shift count");if(o>4000000n)throw c("MemoryError","shift too large");return i<<o;case">>":if(o<0n)throw c("ValueError","negative shift count");return i>>o}}else if((r==="number"||r==="bigint"||r==="boolean")&&(s==="number"||s==="bigint"||s==="boolean")){const i=lt(t),o=lt(n);switch(e){case"+":return i+o;case"-":return i-o;case"*":return i*o;case"/":if(o===0)throw c("ZeroDivisionError","division by zero");return i/o;case"//":if(o===0)throw c("ZeroDivisionError","division by zero");return o_(i,o);case"%":if(o===0)throw c("ZeroDivisionError","division by zero");return i_(i,o);case"**":{if(i===0&&o<0)throw c("ZeroDivisionError","zero to a negative power");if(i<0&&!Number.isInteger(o)&&Number.isFinite(o))return Xl(new L(i,0),new L(o,0));const a=Nn(i,o);if(!Number.isFinite(a)&&Number.isFinite(i)&&Number.isFinite(o))throw c("OverflowError","(34, 'Numerical result out of range')");return a}}}else if(r==="string"&&s==="string"&&e==="+")return t+n;return c_(e,t,n)}function vs(e,t,n){const r=c("TypeError",`unsupported operand type(s) for ${e==="**"?"** or pow()":e}: '${k(t)}' and '${k(n)}'`);return r.a=t,r.b=n,r}function c_(e,t,n){if(_e(t)||_e(n)){const i=d_(e,t,n);if(i!==ie)return i}if(t instanceof be||n instanceof be)return __(e,t,n);const r=typeof t,s=typeof n;switch(e){case"+":if(Array.isArray(t)&&Array.isArray(n))return t.concat(n);if(t instanceof x&&n instanceof x)return new x(t.items.concat(n.items));if(t instanceof O&&n instanceof O)return new O(t.a.concat(n.a),t.mut);if(r==="string")throw c("TypeError",`can only concatenate str (not "${k(n)}") to str`);if(Array.isArray(t))throw c("TypeError",`can only concatenate list (not "${k(n)}") to list`);if(t instanceof x)throw c("TypeError",`can only concatenate tuple (not "${k(n)}") to tuple`);if(t instanceof O)throw c("TypeError",`can't concat ${k(n)} to ${k(t)}`);break;case"*":{const i=r==="string"||Array.isArray(t)||t instanceof x||t instanceof O,o=s==="string"||Array.isArray(n)||n instanceof x||n instanceof O;if(i&&pe(n))return Ti(t,J(n));if(o&&pe(t))return Ti(n,J(t));if(i&&!(n instanceof L)&&!_e(n))throw c("TypeError",`can't multiply sequence by non-int of type '${k(n)}'`);if(o&&!(t instanceof L)&&!_e(t))throw c("TypeError",`can't multiply sequence by non-int of type '${k(t)}'`);break}case"%":if(r==="string")return ja(t,n);if(t instanceof O)return new O(Array.from(ja(ze(t.a),n,!0),i=>i.charCodeAt(0)&255),t.mut);break;case"|":case"&":case"-":case"^":{const i=hr(t),o=hr(n);if(i&&o)return df(e,i,o,t instanceof U?t.frozen:!1);if(i&&t instanceof Ge||o&&n instanceof Ge){const a=new U(!1),l=new U(!1);return Wn(a,t),Wn(l,n),df(e,a,l,!1)}if(e==="|"&&t instanceof M&&n instanceof M){const a=bn(t);for(const l of n.m.values())xe(a,l[0],l[1]);return a}if(e==="|"&&ef(t)&&ef(n)&&(t!==null||n!==null))return new Mt([...t instanceof Mt?t.args:[t],...n instanceof Mt?n.args:[n]]);break}}if(t instanceof L&&(we(n)||n instanceof L)||n instanceof L&&we(t)){const i=u_(e,t,n);if(i!==ie)return i;throw vs(e,t,n)}throw vs(e,t,n)}function __(e,t,n){const r=se(t),s=se(n),i=l=>typeof l=="string",o=l=>i(l)||Array.isArray(l)||l instanceof x||l instanceof O,a=l=>we(l)||l instanceof L;if(e==="%"&&i(r))return ja(r,n);if(a(r)&&a(s)||e==="+"&&i(r)&&i(s)||e==="*"&&(o(r)&&pe(s)||pe(r)&&o(s))||e==="%"&&r instanceof O)return tt(e,r,s);throw e==="+"&&i(r)?c("TypeError",`can only concatenate str (not "${k(n)}") to str`):e==="+"&&Array.isArray(r)?c("TypeError",`can only concatenate list (not "${k(n)}") to list`):e==="+"&&r instanceof x?c("TypeError",`can only concatenate tuple (not "${k(n)}") to tuple`):e==="*"&&o(r)?c("TypeError",`can't multiply sequence by non-int of type '${k(n)}'`):e==="*"&&o(s)?c("TypeError",`can't multiply sequence by non-int of type '${k(t)}'`):vs(e,t,n)}const ef=e=>e instanceof K||e===null||e instanceof Mt||e instanceof ft;function hr(e){if(e instanceof U)return e;if(e instanceof Ge&&e.kind!=="values"){const t=new U(!1);return Wn(t,e),t}return null}function d_(e,t,n){const r="__"+Ql[e]+"__",s="__r"+Ql[e]+"__",i=Ne(t),o=Ne(n),a=i.user?q(i,r):void 0;let l=o!==i&&o.user?q(o,s):void 0;if(l!==void 0&&a!==void 0&&ge(o,i)){const u=j(l,n,[t]);if(u!==ie)return u;l=void 0}if(a!==void 0){const u=j(a,t,[n]);if(u!==ie)return u}else if(l!==void 0&&t instanceof be&&n instanceof be&&we(t.v)&&we(n.v)&&!ge(o,i))return ie;if(l!==void 0){const u=j(l,n,[t]);if(u!==ie)return u}return ie}function Bn(e,t){const n=typeof t;if(e==="not")return!W(t);if(e==="-"){if(n==="bigint"||n==="number")return-t;if(n==="boolean")return t?-1n:0n;if(t instanceof L)return new L(-t.re,-t.im)}else if(e==="+"){if(we(t))return J(t);if(t instanceof L)return t}else if(pe(t))return~J(t);if(_e(t)){const r=q(t.cls,e==="-"?"__neg__":e==="+"?"__pos__":"__invert__");if(r!==void 0)return j(r,t,[]);if(t instanceof be&&we(t.v)&&(e!=="~"||pe(t.v)))return Bn(e,t.v)}throw c("TypeError",`bad operand type for unary ${e}: '${k(t)}'`)}function Ye(e,t){if(e===t)return!0;const n=typeof e,r=typeof t;return n==="object"&&e!==null||r==="object"&&t!==null?p_(e,t):n==="string"||r==="string"?!1:we(e)&&we(t)?J(e)==J(t):!1}function Pn(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n]&&!Ye(e[n],t[n]))return nn(n),!1;return nn(e.length),!0}function p_(e,t){if(_e(e)||_e(t)){const n=Ko("==",e,t);if(n!==ie)return W(n);if(e instanceof be||t instanceof be)return Ye(se(e),se(t))}if(Array.isArray(e))return Array.isArray(t)&&Pn(e,t);if(e instanceof x)return t instanceof x&&Pn(e.items,t.items);if(e instanceof M){if(!(t instanceof M)||e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ht(t,n[0]);if(r===void 0||r!==n[1]&&!Ye(n[1],r))return!1}return!0}if(e instanceof U||e instanceof Ge){const n=hr(e),r=hr(t);return!n||!r?e instanceof Ge&&t instanceof Ge&&e.kind==="values"?e===t:!1:n.m.size===r.m.size&&Gn(n,r)}if(e instanceof Ae){if(!(t instanceof Ae))return!1;const n=e.length;return n!==t.length?!1:n===0n||e.start===t.start&&(n===1n||e.step===t.step)}if(e instanceof L||t instanceof L){const[n,r]=e instanceof L?[e,t]:[t,e];return r instanceof L?n.re===r.re&&n.im===r.im:we(r)&&n.im===0&&Ye(n.re,r)}return e instanceof O?t instanceof O&&Pn(e.a,t.a):e instanceof $e?t instanceof $e&&Ye(e.start,t.start)&&Ye(e.stop,t.stop)&&Ye(e.step,t.step):e instanceof it?t instanceof it&&e.self===t.self&&e.f===t.f:e instanceof tn?t instanceof tn&&e.self===t.self&&e.name===t.name:e instanceof ft?t instanceof ft&&e.origin===t.origin&&Pn(e.args,t.args):!1}function m_(e,t){const n=se(e),r=se(t);return we(n)&&we(r)||typeof n=="string"&&typeof r=="string"||Array.isArray(n)&&Array.isArray(r)||n instanceof x&&r instanceof x||n instanceof U&&r instanceof U||n instanceof M&&r instanceof M||n instanceof O&&r instanceof O}const h_={"<":">",">":"<","<=":">=",">=":"<=","==":"==","!=":"!="},tf={"<":"__lt__",">":"__gt__","<=":"__le__",">=":"__ge__","==":"__eq__","!=":"__ne__"};function Ko(e,t,n){const r=Ne(t),s=Ne(n),i=tf[e],o=tf[h_[e]];let a=s.user?q(s,o):void 0;if(a!==void 0&&s!==r&&ge(s,r)){const u=j(a,n,[t]);if(u!==ie)return u;a=void 0}const l=r.user?q(r,i):void 0;if(l!==void 0){const u=j(l,t,[n]);if(u!==ie)return u}else if(r.user&&r.layout!=="object"&&r.layout!=="exc"&&(a!==void 0||e==="!=")&&m_(t,n))return wr(e,lr(t),lr(n));if(a!==void 0){const u=j(a,n,[t]);if(u!==ie)return u}if(e==="!="&&l===void 0){const u=r.user?q(r,"__eq__"):void 0;if(u!==void 0){const f=j(u,t,[n]);if(f!==ie)return!W(f)}}return ie}function g_(e,t){if(_e(e)||_e(t)){const n=Ko("!=",e,t);if(n!==ie)return W(n)}return!Ye(e,t)}function Si(e,t,n){return e==="<"?t<n:e==="<="?t<=n:e===">"?t>n:t>=n}function gr(e,t,n){const r=typeof t,s=typeof n;return(r==="bigint"||r==="number")&&(s==="bigint"||s==="number")||r==="string"&&s==="string"?Si(e,t,n):we(t)&&we(n)?Si(e,J(t),J(n)):y_(e,t,n)}function y_(e,t,n){if(_e(t)||_e(n)){const i=Ko(e,t,n);if(i!==ie)return W(i)}if(t instanceof be||n instanceof be){const i=se(t),o=se(n);if(we(i)&&we(o)||typeof i=="string"&&typeof o=="string")return gr(e,i,o)}if(Array.isArray(t)&&Array.isArray(n))return yr(e,t,n);if(t instanceof x&&n instanceof x)return yr(e,t.items,n.items);if(t instanceof O&&n instanceof O)return yr(e,t.a,n.a);const r=t instanceof U||t instanceof Ge&&t.kind!=="values"?hr(t):null,s=r&&(n instanceof U||n instanceof Ge&&n.kind!=="values")?hr(n):null;if(r&&s){const i=r.m.size,o=s.m.size;switch(e){case"<=":return i<=o&&Gn(r,s);case"<":return i<o&&Gn(r,s);case">=":return i>=o&&Gn(s,r);case">":return i>o&&Gn(s,r)}}throw c("TypeError",`'${e}' not supported between instances of '${k(t)}' and '${k(n)}'`)}function yr(e,t,n){const r=Math.min(t.length,n.length);for(let s=0;s<r;s++)if(t[s]!==n[s]&&!Ye(t[s],n[s]))return gr(e,t[s],n[s]);return Si(e,t.length,n.length)}function Ai(e,t){return e===t?!0:typeof e==typeof t&&(typeof e=="bigint"||typeof e=="number")&&e===t}function zn(e,t){if(typeof e=="string"){if(typeof se(t)!="string")throw c("TypeError",`'in <string>' requires string as left operand, not ${k(t)}`);return e.includes(se(t))}if(e!==null&&typeof e=="object"&&e.cls){const n=q(e.cls,"__contains__");if(n===null)throw c("TypeError",`'${k(e)}' object is not a container`);if(n!==void 0)return W(j(n,e,[t]));if(e instanceof be&&typeof e.v=="string")return zn(e.v,t);if(q(e.cls,"__iter__")!==void 0||e instanceof fe&&!(e instanceof be))return $i(e,t)}if(Array.isArray(e))return nf(e,t);if(e instanceof x)return nf(e.items,t);if(e instanceof M)return Ci(e,t);if(e instanceof U)return uf(e,t);if(e instanceof Ae){if(t instanceof be&&q(t.cls,"__eq__")===void 0&&(t=t.v),!we(t))return $i(e,t);let n=J(t);if(typeof n=="number"){if(!Number.isInteger(n))return!1;n=BigInt(n)}const{start:r,stop:s,step:i}=e;return(i>0n?n<r||n>=s:n>r||n<=s)?!1:(n-r)%i===0n}if(e instanceof Ge){if(e.kind==="keys")return Ci(e.d,t);if(e.kind==="items"){if(!(t instanceof x)||t.items.length!==2)return!1;const n=ht(e.d,t.items[0]);return n!==void 0&&Ye(n,t.items[1])}return $i(e,t)}if(e instanceof O){if(pe(t))return e.a.includes(Number(J(t)));if(t instanceof O)return ze(e.a).includes(ze(t.a));throw c("TypeError",`a bytes-like object is required, not '${k(t)}'`)}if(e===null||typeof e!="object"||e instanceof be||e instanceof ve||e instanceof Ee)throw c("TypeError",`argument of type '${k(e)}' is not a container or iterable`);return $i(e,t)}function nf(e,t){for(let n=0;n<e.length;n++)if(e[n]===t||Ye(t,e[n]))return nn(n),!0;return nn(e.length),!1}function $i(e,t){let n;try{n=te(e)}catch(r){throw r instanceof le&&r.pyType==="TypeError"?c("TypeError",`argument of type '${k(e)}' is not a container or iterable`):r}for(let r=n();r!==T;r=n())if(Se(),r===t||Ye(t,r))return!0;return!1}function wr(e,t,n){switch(e){case"==":return Ye(t,n);case"!=":return g_(t,n);case"in":return zn(n,t);case"not in":return!zn(n,t);case"is":return Ai(t,n);case"is not":return!Ai(t,n)}return gr(e,t,n)}function W(e){switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0;case"undefined":return!1}if(e===null)return!1;if(e.cls){const t=q(e.cls,"__bool__");if(t!==void 0){const r=j(t,e,[]);if(typeof r!="boolean")throw c("TypeError",`__bool__ should return bool, returned ${k(r)}`);return r}if(q(e.cls,"__len__")!==void 0)return It(e)>0n;if(e instanceof be)return W(e.v)}return Array.isArray(e)?e.length>0:e instanceof x?e.items.length>0:e instanceof M||e instanceof U?e.m.size>0:e instanceof Ae?e.length>0n:e instanceof L?e.re!==0||e.im!==0:e instanceof O?e.a.length>0:e instanceof Ge?e.d.m.size>0:!0}let jn=0,wn=0;const Oi=(1n<<61n)-1n;function qs(e){wn=e>>>0,jn=Math.floor(e/4294967296)>>>0}function Yo(e){const t=BigInt.asUintN(64,e);wn=Number(t&0xffffffffn),jn=Number(t>>32n)}const Qr=()=>BigInt.asIntN(64,BigInt(jn)<<32n|BigInt(wn));function Ho(e){let t=rn(e)%Oi;return e<0n&&(t=-t),t===-1n?-2n:t}const ut=new DataView(new ArrayBuffer(8));function Jo(e){ut.setFloat64(0,e);const t=ut.getUint32(0),n=ut.getUint32(4),r=t>>>20&2047;let s=BigInt(t&1048575)*4294967296n+BigInt(n);return r&&(s+=1n<<52n),[e<0?-s:s,(r||1)-1075]}function Zo(e){if(Number.isInteger(e))return Math.abs(e)<9007199254740992?BigInt(e===-1?-2:e):Ho(BigInt(e));if(!Number.isFinite(e))return Number.isNaN(e)?0n:e>0?314159n:-314159n;const[t,n]=Jo(e);let r=rn(t)%Oi*((1n<<BigInt((n%61+61)%61))%Oi)%Oi;return e<0&&(r=-r),r===-1n?-2n:r}function rf(e){let t=2166136261,n=2538058380;for(let r=0;r<e.length;r++){const s=e.charCodeAt(r);t=Math.imul(t^s,16777619),n=Math.imul(n^s,1540483477),n^=n>>>15}wn=t>>>0,jn=n>>>0,wn===4294967295&&jn===4294967295&&(wn=4294967294)}let Xo=0,Qo=0;function sf(e,t,n,r){const s=t&65535,i=t>>>16,o=r&65535,a=r>>>16,l=s*a+i*o,u=s*o+l%65536*65536;Qo=u>>>0,Xo=i*a+Math.floor(l/65536)+Math.floor(u/4294967296)+Math.imul(e,r)+Math.imul(t,n)>>>0}function Fs(e){let t=668265263,n=374761413;for(let i=0;i<e.length;i++){ea(e[i]),sf(jn,wn,3266489917,668265295);const o=n+Qo;n=o>>>0,t=t+Xo+(o>4294967295?1:0)>>>0;const a=(t<<31|n>>>1)>>>0,l=(n<<31|t>>>1)>>>0;sf(a,l,2654435761,2246822535),t=Xo,n=Qo}const r=(375633078^e.length)>>>0,s=n+r;n=s>>>0,t=t+668265263+(s>4294967295?1:0)>>>0,t===4294967295&&n===4294967295&&(t=0,n=1546275796),jn=t,wn=n}function w_(e){const t=(1n<<64n)-1n,n=s=>(s^89869747n^s<<16n&t)*3644798167n&t;let r=0n;for(const s of e.m.values())r^=n(BigInt(s[1])<<32n|BigInt(s[2]));return r^=(BigInt(e.m.size)+1n)*1927868237n&t,r^=r>>11n^r>>25n,r=r*69069n+907133923n&t,r===t&&(r=590923713n),BigInt.asIntN(64,r)}function ea(e){switch(typeof e){case"bigint":if(e>=-9007199254740991n&&e<=9007199254740991n){const t=Number(e);qs(t===-1?-2:t);return}Yo(Ho(e));return;case"boolean":qs(e?1:0);return;case"number":if(Number.isInteger(e)&&Math.abs(e)<9007199254740992){qs(e===-1?-2:e);return}Yo(Zo(e));return;case"string":rf(e);return;case"undefined":qs(4238894112);return}if(e===null){qs(4238894112);return}if(e instanceof x&&!(e.cls&&q(e.cls,"__hash__")!==void 0)){Fs(e.items);return}Yo(Vn(e))}function Vn(e){if(typeof e!="object"||e===null||e instanceof x&&!e.cls)return ea(e),Qr();if(e.cls){const t=Re(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${k(e)}'`);if(t!==void 0&&!t.dflt){let n=j(t,e,[]);if(!pe(n))throw c("TypeError","__hash__ method should return an integer");return n=J(n),n>=-(2n**63n)&&n<2n**63n&&n!==-1n?n:Ho(n)}if(q(e.cls,"__eq__")!==void 0)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof be)return Vn(e.v);if(e instanceof x)return Fs(e.items),Qr()}if(Array.isArray(e)||e instanceof M||e instanceof U&&!e.frozen||e instanceof O&&e.mut)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof U)return w_(e);if(e instanceof L){const t=(1n<<64n)-1n;let n=BigInt.asUintN(64,Zo(e.re))+1000003n*BigInt.asUintN(64,Zo(e.im))&t;return n=BigInt.asIntN(64,n),n===-1n?-2n:n}return e instanceof O?(rf(ze(e.a)),Qr()):e instanceof Ae?(Fs([e.length,e.start,e.step]),Qr()):e instanceof $e?(Fs([e.start,e.stop,e.step]),Qr()):BigInt(qn(e))*1000003n%2305843009213693951n}const br=Symbol("custom");function es(e){switch(typeof e){case"bigint":return e;case"string":return e.charCodeAt(0)===0?"\0"+e:e;case"boolean":return e?1n:0n;case"number":return Number.isInteger(e)?BigInt(e):"\0f"+e;case"undefined":return"\0N"}return e===null?"\0N":e instanceof x&&!e.cls?ta(e.items):b_(e)}function ta(e){let t="\0t";for(let n=0;n<e.length;n++){const r=es(e[n]);if(typeof r=="bigint")t+="i"+r+";";else if(typeof r=="string")t+="s"+r.length+":"+r;else return br}return t}function b_(e){if(e.cls){const t=Re(e.cls,"__hash__");if(t===null)throw c("TypeError",`unhashable type: '${k(e)}'`);if(t!==void 0&&!t.dflt||q(e.cls,"__eq__")!==void 0)return Vn(e),br;if(e instanceof x)return ta(e.items);if(e instanceof be)return es(e.v);if(!(e instanceof O||e instanceof L))return"\0o"+qn(e)}if(Array.isArray(e)||e instanceof M||e instanceof U&&!e.frozen||e instanceof O&&e.mut)throw c("TypeError",`unhashable type: '${k(e)}'`);if(e instanceof U){const t=[];for(const n of e.m.values()){const r=n[4];if(typeof r=="symbol")return br;t.push(typeof r=="bigint"?"i"+r+";":"s"+r.length+":"+r)}return"\0F"+t.sort().join("")}if(e instanceof L)return e.im===0?es(e.re):"\0c"+e.re+","+e.im;if(e instanceof O)return"\0b"+ze(e.a);if(e instanceof Ae){const t=e.length;return"\0r"+t+(t===0n?"":t===1n?","+e.start:","+e.start+","+e.step)}if(e instanceof it)return"\0m"+qn(e.self)+","+qn(e.f);if(e instanceof $e){const t=ta([e.start,e.stop,e.step]);return t===br?t:"\0l"+t.slice(2)}return"\0o"+qn(e)}function na(e,t,n){const r="\0h"+Vn(t)+"#",s=e.hc||(e.hc=new Map),i=s.has(r)?s.get(r):-1;let o=-1;for(let a=0;a<=i;a++){const l=e.get(r+a);if(l===void 0){o<0&&(o=a);continue}if(l[0]===t||Ye(l[0],t))return r+a}return n?(o<0&&(o=i+1,s.set(r,o)),r+o):null}function Mi(e,t,n){let r;try{r=es(t)}catch(s){throw of(s,t,"a dict key")}return r===br?na(e,t,n):r}function Un(e,t,n){let r;try{r=es(t)}catch(s){throw of(s,t,"a set element")}return r===br?na(e,t,n):r}function of(e,t,n){return e instanceof le&&Or(e)===m.TypeError?c("TypeError",`cannot use '${k(t)}' as ${n} (${Ta(e)})`):e}function ht(e,t){const n=e.m.get(Mi(e.m,t,!1));return n===void 0?void 0:n[1]}function Ci(e,t){return e.m.has(Mi(e.m,t,!1))}function xe(e,t,n){const r=Mi(e.m,t,!0),s=e.m.get(r);s!==void 0?s[1]=n:e.m.set(r,[t,n])}function ts(e,t){const n=Mi(e.m,t,!1);return n!==null&&e.m.delete(n)}function bn(e){const t=new M;for(const n of e.m.values())xe(t,n[0],n[1]);return t}function Ds(e){const t=new M;for(const[n,r]of e)xe(t,n,r);return t}const on={dummy:!0};function af(e,t,n,r){let s=r&t,i=n,o=r,a=-1;for(;;){const l=s+9<=t?s+9:s;for(let u=s;u<=l;u++){const f=e[u];if(f===null)return a>=0?a:u;f===on&&a<0&&(a=u)}o=(o>>>5|i<<27)>>>0,i>>>=5,s=s*5+1+o&t}}function vi(e,t){let n=8;for(;n<=t;)n*=2;const r=e.t,s=new Array(n).fill(null),i=n-1;for(let o=0;o<r.length;o++){const a=r[o];if(a!==null&&a!==on){const l=af(s,i,a[1],a[2]);s[l]=a,a[3]=l}}e.t=s,e.mask=i,e.fill=e.m.size}function lf(e,t,n,r,s){const i=af(e.t,e.mask,r,s),o=e.t[i]===on,a=[t,r,s,i,n];e.t[i]=a,e.m.set(n,a),o||(e.fill++,e.fill*5>=e.mask*3&&vi(e,e.m.size>5e4?e.m.size*2:e.m.size*4))}function En(e,t){const n=Un(e.m,t,!0);return e.m.has(n)?!1:(ea(t),lf(e,t,n,jn,wn),!0)}function qi(e,t){const n=typeof t[4]=="string"&&t[4].startsWith("\0h")?Un(e.m,t[0],!0):t[4];return e.m.has(n)?!1:(lf(e,t[0],n,t[1],t[2]),!0)}const ff=(e,t)=>Un(e.m,t instanceof U&&!t.frozen&&!t.cls?Dt(t,!0):t,!1),uf=(e,t)=>e.m.has(ff(e,t));function ra(e,t){return e.m.has(typeof t[4]=="string"&&t[4].startsWith("\0h")?Un(e.m,t[0],!1):t[4])}function Fi(e,t){const n=e.m.get(t);return n===void 0?!1:(e.t[n[3]]=on,e.m.delete(t),!0)}const cf=(e,t)=>Fi(e,ff(e,t));function Rs(e){e.m.clear(),e.t=[null,null,null,null,null,null,null,null],e.mask=7,e.fill=0}function Ls(e){const t=[];for(const n of e.t)n!==null&&n!==on&&t.push(n);return t}const Di=e=>Ls(e).map(t=>t[0]);function Bs(e,t){const n=t.m.size;if(!(t===e||n===0)){if((e.fill+n)*5>=e.mask*3&&vi(e,(e.m.size+n)*2),e.fill===0&&e.mask===t.mask&&t.fill===n&&!t.m.hc){for(let r=0;r<=t.mask;r++){const s=t.t[r];if(s!==null){const i=[s[0],s[1],s[2],r,s[4]];e.t[r]=i,e.m.set(s[4],i)}}e.fill=n;return}for(let r=0;r<=t.mask;r++){const s=t.t[r];s!==null&&s!==on&&qi(e,s)}}}function Wn(e,t){if(t instanceof U){Bs(e,t);return}if(t instanceof M){const r=t.m.size;(e.fill+r)*5>=e.mask*3&&vi(e,(e.m.size+r)*2);for(const s of t.m.values())En(e,s[0]);return}const n=te(t);for(let r=n();r!==T;r=n())Se(),En(e,r)}function Dt(e,t){const n=new U(t);return Bs(n,e),n}function Er(e,t){const n=new U(t);return Wn(n,e),n}function Gn(e,t){for(const n of e.m.values())if(!ra(t,n))return!1;return!0}function E_(e,t){const n=es(t);return n===br?na(e.m,t,!1):n}function ns(e,t,n){const r=new U(n);if(e===t)return Dt(e,n);if(t instanceof U){let i=e,o=t;if(o.m.size>i.m.size){const a=i;i=o,o=a}for(const a of Ls(o))ra(i,a)&&qi(r,a);return r}const s=te(t);for(let i=s();i!==T&&!(e.m.has(E_(e,i))&&(En(r,i),r.m.size>=e.m.size));i=s());return r}function Ri(e,t){if(e===t){Rs(e);return}if(t instanceof U){const n=t.m.size>>3>e.m.size?ns(e,t,!1):t;for(const r of Ls(n))Fi(e,typeof r[4]=="string"&&r[4].startsWith("\0h")?Un(e.m,r[0],!1):r[4])}else{const n=te(t);for(let r=n();r!==T;r=n())Fi(e,Un(e.m,r,!1))}e.fill-e.m.size>e.mask>>2&&vi(e,e.m.size>5e4?e.m.size*2:e.m.size*4)}function _f(e,t,n){const r=t instanceof U||t instanceof M?t.m.size:-1;if(r<0||e.m.size>>2>r){const o=Dt(e,n);return Ri(o,t),o}const s=new U(n),i=t instanceof U?t:Er(t,!1);for(const o of Ls(e))ra(i,o)||qi(s,o);return s}function Li(e,t){if(e===t){Rs(e);return}const n=t instanceof U?t:Er(t,!1);for(const r of Ls(n)){const s=typeof r[4]=="string"&&r[4].startsWith("\0h")?Un(e.m,r[0],!1):r[4];Fi(e,s)||qi(e,r)}}function df(e,t,n,r){switch(e){case"|":{const s=Dt(t,r);return Bs(s,n),s}case"&":return ns(t,n,r);case"-":return _f(t,n,r);case"^":{const s=Dt(n,r);return Li(s,t),s}}return ie}function x_(e){if(!e.m.size)throw qt("pop from an empty set");let t=e.finger&e.mask;for(;e.t[t]===null||e.t[t]===on;)t++,t>e.mask&&(t=0);const n=e.t[t];return e.t[t]=on,e.m.delete(n[4]),e.finger=t+1,n[0]}function pf(e,t){if(!t||e.length<3){const r=new U(!1);for(const s of e)En(r,s);return r}const n=new U(!0);for(const r of e)En(n,r);return Dt(n,!1)}function te(e){if(Array.isArray(e)&&!e.cls){let t=0;return()=>t<e.length?e[t++]:T}if(typeof e=="string"){const t=yn(e);let n=0;return t?()=>n<t.length?t[n++]:T:()=>n<e.length?e[n++]:T}if(e!==null&&typeof e=="object"){if(e.cls){const t=k_(e);if(t)return t}if(Array.isArray(e)){let t=0;return()=>t<e.length?e[t++]:T}if(e instanceof x){const t=e.items;let n=0;return()=>n<t.length?t[n++]:T}if(e instanceof Ae){let t=e.start;const{stop:n,step:r}=e;if(r===1n&&t>=-9007199254740991n&&n<=9007199254740991n){let s=Number(t);const i=Number(n);return()=>s<i?BigInt(s++):T}return r>0n?()=>{if(t<n){const s=t;return t+=r,s}return T}:()=>{if(t>n){const s=t;return t+=r,s}return T}}if(e instanceof qe)return e.next;if(e instanceof rt)return()=>xd(e);if(e instanceof M)return sa(e.m,0,"dictionary");if(e instanceof U){const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==on)return s[0]}return T}}if(e instanceof Ge)return sa(e.d.m,e.kind==="keys"?0:e.kind==="values"?1:2,"dictionary");if(e instanceof O){const t=e.a;let n=0;return()=>n<t.length?BigInt(t[n++]):T}if(e instanceof K&&e.iterMembers){const t=e.iterMembers();let n=0;return()=>n<t.length?t[n++]:T}}throw c("TypeError",`'${k(e)}' object is not iterable`)}function sa(e,t,n){const r=e.values(),s=e.size;return()=>{if(e.size!==s)throw c("RuntimeError",`${n} changed size during iteration`);const i=r.next();return i.done?T:t===0?i.value[0]:t===1?i.value[1]:new x([i.value[0],i.value[1]])}}function k_(e){const t=q(e.cls,"__iter__");if(t!==void 0){const n=j(t,e,[]);if(n===e&&!q(e.cls,"__next__"))throw c("TypeError",`iter() returned non-iterator of type '${k(n)}'`);if(!_e(n))return te(n);const r=q(n.cls,"__next__");if(r===void 0)throw c("TypeError",`iter() returned non-iterator of type '${k(n)}'`);return()=>{try{return j(r,n,[])}catch(s){if(s instanceof le&&Gs(s))return T;throw s}}}if(e instanceof be&&typeof e.v=="string")return te(e.v);if(e instanceof fe){const n=q(e.cls,"__getitem__");if(n!==void 0){let r=0n;return()=>{try{return j(n,e,[r++])}catch(s){if(s instanceof le&&(nt(s,m.IndexError)||Gs(s)))return T;throw s}}}throw c("TypeError",`'${k(e)}' object is not iterable`)}return null}function ee(e){if(Array.isArray(e)&&!e.cls)return e.slice();if(e instanceof x&&!e.cls)return e.items.slice();const t=te(e),n=[];for(let r=t();r!==T;r=t())Se(),n.push(r);return n}function Kn(e){return Array.isArray(e)&&!e.cls?e:e instanceof x&&!e.cls?e.items:ee(e)}function Bi(e){const t=Kn(e);return(Array.isArray(e)&&!e.cls||e instanceof x&&!e.cls)&&nn(t.length),t}const ze=e=>{let t="";for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode.apply(null,e.slice(n,n+8192));return t};let z=0,$t=0;function Oe(e,t,n){let r=134217729*e;const s=r-(r-e),i=e-s;r=134217729*t;const o=r-(r-t),a=t-o;return s*o-n+s*a+i*o+i*a}function Fe(e,t){const n=e+t,r=n-e;return z=e-(n-r)+(t-r),n}function xr(e,t,n,r){const s=e/n,i=s*n;return Fe(s,(e-i-Oe(s,n,i)+t-s*r)/n)}function ia(e,t){if(e=Fe(e,t),t=z,e===0)return 0;const n=Math.sqrt(e),r=n*n;return Fe(n,(e-r-Oe(n,n,r)+t)/(2*n))}function Rt(e,t){for(;t>1e3;)e*=10715086071862673e285,t-=1e3;for(;t<-1e3;)e*=11830521861667747e-287,t+=900;return e*2**t}function oa(e,t,n){if(n>-1022||n===-1022&&e>=1)return Rt(e+t,n);const r=2**(-1022-n),s=Fe(r,e);return Rt(s+(z+t)-r,n)}const mf=e=>{const t=Number(e);return z=Number(e-BigInt(t))*2**-200,t*2**-200};let Pi=null,Yn=null,hf=null,gf=null;function yf(e){const t=new Float64Array(2*e.length);return e.forEach((n,r)=>{t[2*r]=mf(n),t[2*r+1]=z}),t}function N_(){let e=2n<<200n;for(let n=0;n<7;n++)e=yo(e<<200n);const t=[1n<<200n];for(;t.length<128;)t.push(t[t.length-1]*e>>200n);Pi=yf(t)}function I_(){const e=[];for(let t=0n;t<52n;t++)for(const n of[1n,0n]){const r=(t<<200n)/64n;let s=n?r:1n<<200n,i=s;for(let o=n+1n;s;o+=2n)s=-(s*r>>200n)*r/(o*(o+1n))>>200n,s===-1n&&(s=0n),i+=s;e.push(i)}Yn=yf(e)}function wf(){const e=1n<<1320n,t=n=>{let r=e/n,s=r;for(let i=3n;r;i+=2n)r=-r/(n*n),s+=r/i;return s};return hf||(hf=16n*t(5n)-4n*t(239n)>>20n)}function bf(e){let t=0;if(Math.abs(e)>=9007199254740992)for(;Math.abs(e)>=9007199254740992;)e/=2,t++;else for(;!Number.isInteger(e);){const n=Math.abs(e)<8881784197001252e-31?50:1;e*=2**n,t-=n}return[BigInt(e),t]}function Ps(e,t){Pi===null&&N_();const n=Math.round(e*184.6649652337873),r=e-n*.0054152123475432745,s=t-n*5812982117197185e-28,i=r+s,o=i-r,a=r-(i-o)+(s-o),l=(n&127)*2,u=Pi[l],f=Pi[l+1],_=i*i,d=_/2,h=u*i,E=u*d,p=u+h,g=p+E,y=_*i*(1/6+i*(1/24+i*(1/120+i/720)))+Oe(i,i,_)/2+a+a*i;return $t=(n-(n&127))/128,z=h-(p-u)+(E-(g-p))+(Oe(u,i,h)+Oe(u,d,E)+f+f*(i+d)+u*y),g}function xn(e){if(!(e>-746&&e<710))return e>0?1/0:e<0?0:NaN;const t=Ps(e,0);return oa(t,z,$t)}function T_(e){if(!(e>-50&&e<700))return e<0?-1:xn(e);if(Math.abs(e)<.001){if(e===0)return e;const i=e*e;return Fe(e,i/2)+(z+Oe(e,e,i)/2+i*e*(.16666666666666666+e*(.041666666666666664+e/120)))}let t=Ps(e,0),n=z;const r=2**$t;return t*=r,n*=r,Fe(t,-1)+(z+n)}function kr(e){if(e<23e-309){const a=kr(e*1152921504606847e3),l=z,u=60*.6931471805599453,f=Fe(a,-u);return z+=l-Oe(60,.6931471805599453,u)-13914280883077797e-31,f}const t=e-1;if(t>-.001&&t<.001){const a=t*t,l=t-a/2;return z=t-l-a/2+(t*a*(.3333333333333333-t*(.25-t*(.2-t*(.16666666666666666-t/7))))-Oe(t,t,a)/2),l}const n=Math.log(e),r=Ps(-n,0),s=z,i=Rt(e,$t),o=i*r;return z=o-1+(Oe(i,r,o)+i*s),n}const ct=e=>e===1/0?e:kr(e)+z;function Ef(e,t,n){if(e===1/0)return e;const r=kr(e),s=z,i=r*t;return i+(Oe(r,t,i)+r*n+s*t)}const S_=e=>Ef(e,1.4426950408889634,20355273740931033e-33),A_=e=>Ef(e,.4342944819032518,1098319650216765e-32);function aa(e){if(e===1/0||Math.abs(e)<1e-17)return e;const t=Fe(1,e),n=z;return kr(t)+(z+n/t)}function la(e,t){const n=Fe(e,t),r=z,s=kr(n);return z+=r/n,s}function $_(e){const t=Math.abs(e);if(t<.7853981633974483)return $t=0,z=0,e;if(t<1e6){const l=Math.round(e*.6366197723675814),u=e-l*1.5707963267341256,f=l*6077100506303966e-26,_=u-f,d=_-u,h=u-(_-d)-(f+d),E=l*20222662487111665e-37,p=_-E,g=p-_;return $t=l&3,Fe(p,_-(p-g)-(E+g)+(h-l*84784276603689e-45))}const[n,r]=bf(t),s=wf()>>1n,i=n<<BigInt(1300+r),o=(2n*i+s)/(2n*s),a=i-o*s>>1100n;return $t=Number(e<0?-o&3n:o&3n),mf(e<0?-a:a)}function O_(e,t){const n=Math.abs(e);if(n<.0078){const s=e*e,i=e*s,o=i*-.16666666666666666;return C_(e,o,t+i*s*(.008333333333333333-s/5040)+Oe(i,-.16666666666666666,o)-i*925185853854297e-32-(Oe(e,s,i)+e*Oe(e,e,s))/6)}const r=xf(n,e<0?-t:t,0);return e<0?(z=-z,-r):r}const M_=(e,t)=>xf(Math.abs(e),e<0?-t:t,1),C_=(e,t,n)=>{const r=Fe(e,t);return Fe(r,z+n)};function xf(e,t,n){Yn===null&&I_();const r=Math.round(e*64),s=4*r+2*n,i=4*r+2-2*n,o=e-r/64,a=Yn[s],l=n?-Yn[i]:Yn[i],u=Yn[s+1],f=n?-Yn[i+1]:Yn[i+1],_=o*o,d=-_/2,h=l*o,E=a*d,p=a+h,g=p+E,y=a*(_*_*(1/24-_/720)-Oe(o,o,_)/2-o*t)+l*(t-o*_*(1/6-_*(1/120-_/5040))),I=h-(p-a)+(E-(g-p))+(Oe(l,o,h)+Oe(a,d,E)+u+f*o+y);return Fe(g,I)}function Hn(e,t){const n=$_(e),r=$t+t&3,s=r&1?M_(n,z):O_(n,z);return r<2?s:(z=-z,-s)}const kn=e=>e===0||!Number.isFinite(e)?e===0?e:NaN:Hn(e,0)+z,Jn=e=>Number.isFinite(e)?Hn(e,1)+z:NaN;function kf(e){if(e===0||!Number.isFinite(e))return e===0?e:NaN;const t=Hn(e,0),n=z,r=Hn(e,1);return xr(t,n,r,z)+z}function v_(e){const t=Math.asin(e);if(!(Math.abs(t)>1e-8))return t;const n=Hn(t,0);return t+(e-n-z)/Math.cos(t)}function q_(e){const t=Math.acos(e);if(!(t>0))return t;const n=Hn(t,1);return t+(n-e+z)/Math.sin(t)}function Et(e,t){const n=Math.atan2(e,t);if(t===0||e===0||!Number.isFinite(t)||!Number.isFinite(e)||Math.abs(n)<1e-290)return n;const r=-Math.floor(Math.log2(Math.max(Math.abs(t),Math.abs(e))));t=Rt(t,r),e=Rt(e,r);const s=Hn(n,0),i=z,o=Hn(n,1),a=z,l=e*o,u=t*s;return n+(l-u+(Oe(e,o,l)-Oe(t,s,u)+(e*a-t*i)))/(t*o+e*s)}const F_=e=>Math.abs(e)<1e-8||!Number.isFinite(e)?Math.atan(e):Et(e,1);function zi(e,t){const n=Ps(e,0),r=Fe(n,z),s=z,i=$t;if(e>40)return $t=i-1,r;const o=xr(1,0,r,s),a=t*2**(-2*i),l=z*a,u=Fe(r,o*a);return $t=i-1,Fe(u,z+(s+l))}function zs(e){const t=Math.abs(e),n=e*e;if(t<.001||!(t<711))return t<.001?e+e*n*(.16666666666666666+n/120):e<0?-1/0:e>0?1/0:e;const r=zi(t,-1);return Rt(e<0?-(r+z):r+z,$t)}function rs(e){if(!(Math.abs(e)<711))return Number.isNaN(e)?e:1/0;const t=zi(Math.abs(e),1);return Rt(t+z,$t)}function Nf(e){const t=Math.abs(e),n=e*e;if(!(t<22)||e===0)return t>=22?Math.sign(e):e;if(t<.001)return e-e*n*(.3333333333333333-n*2/15);const r=zi(t,-1),s=z,i=zi(t,1),o=xr(r,s,i,z)+z;return e<0?-o:o}function ji(e){const t=Math.abs(e);if(t<1e-8||!Number.isFinite(e))return e;let n;if(t>1e10){const r=kr(t),s=z;n=Fe(r,.6931471805599453)+(z+s+23190468138462996e-33)}else{const r=t*t,s=Oe(t,t,r),i=Fe(r,1),o=ia(i,z+s),a=z,l=Fe(t,o);n=la(l,z+a)+z}return e<0?-n:n}function D_(e){if(!(e>1))return e===1?0:NaN;if(e>1e10){if(e===1/0)return e;const a=kr(e),l=z;return Fe(a,.6931471805599453)+(z+l+23190468138462996e-33)}const t=e*e,n=Oe(e,e,t),r=Fe(t,-1),s=ia(r,z+n),i=z,o=Fe(e,s);return la(o,z+i)+z}function R_(e){const t=Math.abs(e);if(t<1e-8||!(t<1))return t<1e-8?e:t===1?e*(1/0):NaN;const n=Fe(1,t),r=z,s=Fe(1,-t),i=xr(n,r,s,z),o=(la(i,z)+z)/2;return e<0?-o:o}function fa(e){const t=Math.cbrt(e);if(e===0||!Number.isFinite(e))return t;if(Math.abs(e)<1e-280||Math.abs(e)>1e280)return Math.abs(e)<1?fa(e*8452712498170644e255)*4909093465297727e-106:fa(e*11830521861667747e-287)*2037035976334486e75;const n=t*t,r=Oe(t,t,n),s=n*t;return t+(e-s-(Oe(n,t,s)+r*t))/(3*n)}function gt(e){let t=0,n=!1;for(const o of e){const a=Math.abs(o);a>t?t=a:a!==a&&(n=!0)}if(t===1/0)return t;if(n||t===0||e.length<2)return n?NaN:t;const r=t>1e140||t<1e-140?-Math.floor(Math.log2(t)):0;let s=0,i=0;for(let o of e){r&&(o=Rt(o,r));const a=o*o;s=Fe(s,a),i+=z+Oe(o,o,a)}return s=ia(s,i),r?Rt(s+z,-r):s+z}function Nn(e,t){if(e===1||t===0||e===-1&&Math.abs(t)===1/0)return 1;if(t===2)return e*e;if(t===.5&&e>0)return Math.sqrt(e);const n=Math.pow(e,t),r=Math.abs(t);if(r>1024||r<1||!Number.isInteger(t)||!(Math.abs(n)>1e-280&&Math.abs(n)<1e280))return n;let s=1,i=0,o=e,a=0;for(let l=r;;o=Fe(o,a),a=z){if(l&1){const f=s*o;i=Oe(s,o,f)+(s*a+i*o),s=Fe(f,i),i=z}if(l>>=1,!l)break;const u=o*o;a=Oe(o,o,u)+2*o*a,o=u}return t<0&&(s=xr(1,0,s,i),i=z),Number.isFinite(s+i)?s+i:n}const If=[2353137688041076e-5,429198036426491e-4,3571195923735567e-5,1792103442603721e-5,6039542586352028e-6,14397204073117216e-7,24887455786205417e-8,31426415585400194e-9,2.8763706289353725e6,186056.26539522348,8071.672002365816,210.82427775157936,2.5066282746310002],Tf=[0,39916800,120543840,150917976,105258076,45995730,13339535,2637558,357423,32670,1925,66,1],Nr=6.02468004077673;function ua(e){let t=0,n=0;if(e<5)for(let r=12;r>=0;r--)t=t*e+If[r],n=n*e+Tf[r];else for(let r=0;r<13;r++)t=t/e+If[r],n=n/e+Tf[r];return t/n}function ca(e){const t=Math.abs(e)%2,n=Math.round(2*t),r=n===0?kn(Math.PI*t):n===1?Jn(Math.PI*(t-.5)):n===2?kn(Math.PI*(1-t)):n===3?-Jn(Math.PI*(t-1.5)):kn(Math.PI*(t-2));return e<0?-r:r}function L_(e){if(!Number.isFinite(e))return e;if(Number.isInteger(e)&&e<=23){let o=1;for(let a=2;a<e;a++)o*=a;return o}const t=Math.abs(e),n=t+(Nr-.5);if(t<1e-20)return 1/e;if(t>200)return e>0?1/0:0/ca(e);const r=(t>Nr-.5?n-t-(Nr-.5):n-(Nr-.5)-t)*Nr/n,s=t<140?0:Nn(n,t/2-.25);let i=e<0?-Math.PI/ca(t)/t*xn(n)/ua(t):ua(t)/xn(n);return i+=e<0?-r*i:r*i,e<0?s?i/s/s:i/Nn(n,t-.5):s?i*s*s:i*Nn(n,t-.5)}function B_(e){if(!Number.isFinite(e))return Number.isNaN(e)?e:1/0;if(e===1||e===2)return 0;const t=Math.abs(e);if(t<1e-20)return-ct(t);const n=ct(ua(t))-Nr+(t-.5)*(ct(t+Nr-.5)-1);return e<0?1.1447298858494002-ct(Math.abs(ca(t)))-ct(t)-n:n}function Sf(e){const[t,n]=bf(e),r=t<<BigInt(320+n),s=r*r>>320n;let i=r,o=r;for(let a=1n;i>0n||i<-1n;a++)i=-i*s/a>>320n,o+=i/(2n*a+1n);return 2n*o*(1n<<640n)/(gf||(gf=yo(wf()>>20n)))}function P_(e){if(Math.abs(e)>=6)return Math.sign(e);if(!(Math.abs(e)>1e-20)){if(!e)return e;const t=Math.floor(Math.log2(Math.abs(e)))+1,n=Rt(Math.abs(e),-t),r=n*1.1283791670955126;return Math.sign(e)*oa(r,Oe(n,1.1283791670955126,r)+n*1533545961316588e-32,t)}return Number(Sf(e))*46816763546921983e-113}function z_(e){if(!(e>-7))return Number.isNaN(e)?e:2;if(e<6)return Math.abs(e)<1e-20?1:Number((1n<<320n)-Sf(e))*46816763546921983e-113;if(e>27.3)return 0;let t=e,n=0;for(let f=60;f>=1;f--){const _=xr(f/2,0,t,n),d=z;t=Fe(e,_),n=z+d}const r=e*e,s=Ps(-r,-Oe(e,e,r)),i=z,o=$t,a=xr(s,i,t,n),l=z,u=a*.5641895835477563;return oa(u*64,(Oe(a,.5641895835477563,u)+a*766772980658294e-32+l*.5641895835477563)*64,o-6)}const Af=new Set(["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"]),j_=["**=","//=",">>=","<<=","..."],V_=["**","//","==","!=","<=",">=","+=","-=","*=","/=","%=","&=","|=","^=","@=","->","<<",">>",":=","<>"],U_="+-*/%<>=()[]{},:.;@&|^~!",$f=/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y,Of=/[A-Za-z_][A-Za-z0-9_]*/y,Mf=/[\p{XID_Start}_]\p{XID_Continue}*/uy;function Cf(e,t){Of.lastIndex=t;let n=Of.exec(e);return e.charCodeAt(t+(n?n[0].length:0))>127&&(Mf.lastIndex=t,n=Mf.exec(e)),n?n[0]:""}const vf={"×":"*","·":"*","⋅":"*","∗":"*","＊":"*","÷":"/","∕":"/","／":"/","–":"-","—":"-","−":"-","‐":"-","－":"-","＋":"+","≤":"<=","⩽":"<=","≥":">=","⩾":">=","≠":"!=","＝":"=","＜":"<","＞":">","（":"(","）":")","［":"[","］":"]","｛":"{","｝":"}","，":",","、":",","；":";","：":":","．":".","…":"...","％":"%","＃":"#","²":"** 2","³":"** 3","＂":'"',"＇":"'","«":'"',"»":'"',"„":'"',"´":"'"};function W_(e){const t="U+"+e.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");return/[^\p{C}\p{Z}]/u.test(e)?`invalid character '${e}' (${t})${vf[e]?` — write ${vf[e]} instead`:""}`:`invalid non-printable character ${t}`}const qf=new Set(["+=","-=","*=","/=","//=","%=","**=","&=","|=","^=","<<=",">>=","@="]),G_=new Set(["<",">","==",">=","<=","!="]),K_={BULLET:"•","DEGREE SIGN":"°","EM DASH":"—","EN DASH":"–","HORIZONTAL ELLIPSIS":"…","NO-BREAK SPACE":" ","MULTIPLICATION SIGN":"×","DIVISION SIGN":"÷","PLUS-MINUS SIGN":"±",INFINITY:"∞","SQUARE ROOT":"√","NOT EQUAL TO":"≠","LESS-THAN OR EQUAL TO":"≤","GREATER-THAN OR EQUAL TO":"≥","ALMOST EQUAL TO":"≈","GREEK SMALL LETTER PI":"π","GREEK SMALL LETTER ALPHA":"α","GREEK SMALL LETTER BETA":"β","GREEK SMALL LETTER THETA":"θ","GREEK CAPITAL LETTER DELTA":"Δ","GREEK CAPITAL LETTER SIGMA":"Σ","GREEK CAPITAL LETTER OMEGA":"Ω","MICRO SIGN":"µ","COPYRIGHT SIGN":"©","REGISTERED SIGN":"®","TRADE MARK SIGN":"™","EURO SIGN":"€","POUND SIGN":"£","YEN SIGN":"¥","CENT SIGN":"¢","SECTION SIGN":"§","PILCROW SIGN":"¶","MIDDLE DOT":"·","CHECK MARK":"✓","HEAVY CHECK MARK":"✔","BALLOT X":"✗","BLACK STAR":"★","WHITE STAR":"☆","BLACK HEART SUIT":"♥",SNOWMAN:"☃","WHITE SMILING FACE":"☺","RIGHTWARDS ARROW":"→","LEFTWARDS ARROW":"←","UPWARDS ARROW":"↑","DOWNWARDS ARROW":"↓","FULL BLOCK":"█","LIGHT SHADE":"░","BOX DRAWINGS LIGHT HORIZONTAL":"─","BOX DRAWINGS LIGHT VERTICAL":"│","LATIN SMALL LETTER E WITH ACUTE":"é","LATIN SMALL LETTER A WITH GRAVE":"à","LATIN SMALL LETTER N WITH TILDE":"ñ","LATIN SMALL LETTER SHARP S":"ß","GRINNING FACE":"😀","THUMBS UP SIGN":"👍",FIRE:"🔥",SPARKLES:"✨","PARTY POPPER":"🎉",ROCKET:"🚀","RED APPLE":"🍎","ROBOT FACE":"🤖",SPACE:" ","LINE FEED":`
`,"CHARACTER TABULATION":"	",NULL:"\0",SNAKE:"🐍","HEAVY BLACK HEART":"❤"};function Vi(e,t,n){const r=o=>c("SyntaxError",`(unicode error) can't decode ${o}`,n);let s="";for(let o=0;o<e.length;o++){const a=e[o];if(a!=="\\"){if(t&&a.charCodeAt(0)>127)throw c("SyntaxError","bytes can only contain ASCII literal characters",n);s+=a;continue}const l=e[++o];switch(l){case`
`:break;case"n":s+=`
`;break;case"t":s+="	";break;case"r":s+="\r";break;case"\\":s+="\\";break;case"'":s+="'";break;case'"':s+='"';break;case"a":s+="\x07";break;case"b":s+="\b";break;case"f":s+="\f";break;case"v":s+="\v";break;case"x":{const u=e.substr(o+1,2);if(!/^[0-9a-fA-F]{2}$/.test(u))throw r("a truncated \\xXX escape");s+=String.fromCharCode(parseInt(u,16)),o+=2;break}case"u":case"U":{if(t){s+="\\"+l;break}const u=l==="u"?4:8,f=e.substr(o+1,u);if(!new RegExp(`^[0-9a-fA-F]{${u}}$`).test(f))throw r(`a truncated \\${l} escape`);const _=parseInt(f,16);if(_>1114111)throw r("an illegal Unicode character");s+=String.fromCodePoint(_),o+=u;break}case"N":{if(t){s+="\\N";break}const u=/^\{([^}]*)\}/.exec(e.slice(o+1));if(!u)throw r("a malformed \\N character escape");const f=K_[u[1].toUpperCase()];if(f===void 0)throw r(`the character name '${u[1]}' (this game knows only common names)`);s+=f,o+=u[0].length;break}default:if(l>="0"&&l<="7"){let u=o,f=0;for(;u<e.length&&u<o+3&&e[u]>="0"&&e[u]<="7";)f=f*8+(e.charCodeAt(u++)-48);s+=String.fromCharCode(f),o=u-1;break}s+="\\"+(l===void 0?"":l)}}if(!t)return s;const i=[];for(let o=0;o<s.length;o++)i.push(s.charCodeAt(o)&255);return i}const _a={"	":"    "," ":" ","“":'"',"”":'"',"‘":"'","’":"'"};function Ff(e){return e=String(e).replace(/\r\n?/g,`
`),/[\t\u00a0“”‘’]/.test(e)?Y_(e):e}function Y_(e){const t=e.length,n=o=>_a[o]||o,r=(o,a)=>{let l="",u=0;for(;o<t;){const f=e[o],_=n(f);if(_==='"'||_==="'"){const d=f===_&&s(o,!1)||s(o,!0)||i(o);l+=d[0],o=d[1];continue}if(f==="#"&&!a){const d=i(o);l+=d[0],o=d[1];continue}if(a&&"([{".includes(f)&&u++,a&&")]}".includes(f)&&u--===0)return[l,o];l+=_,o++}return a?null:[l,o]},s=(o,a)=>{const l=n(e[o]),u=g=>g===l||a&&_a[g]===l,f=u(e[o+1])&&u(e[o+2]),_=f?3:1,d=/(?:^|[^A-Za-z0-9_])(?:f|rf|fr)$/i.test(e.slice(Math.max(0,o-3),o)),h=g=>a&&"“”‘’".includes(g)?_a[g]:g;let E=l.repeat(_),p=o+_;for(;p<t&&(f||e[p]!==`
`);){const g=e[p];if(u(g)&&(!f||u(e[p+1])&&u(e[p+2])))return[E+l.repeat(_),p+_];if(g==="\\"&&p+1<t){E+=g+h(e[p+1]),p+=2;continue}if(d&&g==="{"&&e[p+1]==="{"){E+="{{",p+=2;continue}if(d&&g==="{"){const y=r(p+1,!0);if(!y)return null;E+=g+y[0],p=y[1],e[p]==="}"&&(E+="}",p++);continue}E+=h(g),p++}return null},i=o=>{const a=e.indexOf(`
`,o);return[e.slice(o,a<0?t:a),a<0?t:a]};return r(0,!1)[0]}function js(e){e=Ff(e),e.endsWith(`
`)||(e+=`
`);const t=[],n=[0],r=[],s=e.length;let i=0,o=1,a=!0,l=0;const u=(p,g,y=o)=>t.push({type:p,value:g,line:y,p:l,q:i}),f=(p,g=o)=>c("SyntaxError",p,g),_=p=>c("SyntaxError","unterminated string literal (a closing quote is missing)",p);function d(){const p=e[i],g=e.substr(i,3)===p+p+p;for(i+=g?3:1;;){if(i>=s)throw _(o);const y=e[i];if(y==="\\"){i+=2;continue}if(g?e.substr(i,3)===p+p+p:y===p){i+=g?3:1;return}if(y===`
`){if(!g)throw _(o);o++}i++}}function h(p){const g=e[i],y=e.substr(i,3)===g+g+g,I=o,C=p.includes("r"),B=p.includes("f"),F=p.includes("b");i+=y?3:1;const Ce=i;let Qt=0,zt;for(;;){if(i>=s)throw Qt>0?c("SyntaxError","f-string: '{' was never closed",I):_(I);const Be=e[i];if(Qt>0){if(Be==='"'||Be==="'"){const _r=i,Mo=o;try{d()}catch(gi){throw e.startsWith(e.slice(Ce-(y?3:1),Ce),_r)?c("SyntaxError","f-string: expecting '}' — a closing } is missing",Mo):gi}continue}Be==="{"||Be==="["||Be==="("?Qt++:Be==="}"||Be==="]"||Be===")"?Qt--:Be===`
`&&o++,i++;continue}if(y?e.substr(i,3)===g+g+g:Be===g){zt=e.slice(Ce,i),i+=y?3:1;break}if(Be===`
`){if(!y)throw _(I);o++}if(Be==="\\"){e[i+1]===`
`&&o++,i+=2;continue}if(B&&Be==="{"){if(e[i+1]==="{"){i+=2;continue}Qt=1}else if(B&&Be==="}"&&e[i+1]==="}"){i+=2;continue}i++}B?u("FSTR",{text:zt,raw:C,at:Ce},I):F?u("BYTES",C?Array.from(zt,Be=>Be.charCodeAt(0)&255):Vi(zt,!0,I),I):u("STR",C?zt:Vi(zt,!1,I),I)}for(;i<s;){if(a){a=!1;let B=0,F=i;for(;F<s&&(e[F]===" "||e[F]==="\f");)e[F]===" "&&B++,F++;if(F>=s){i=F;break}if(e[F]===`
`||e[F]==="#"){for(;F<s&&e[F]!==`
`;)F++;i=F+1,o++,a=!0;continue}if(e[F]==="\\"&&e[F+1]===`
`)i=F;else{const Ce=n[n.length-1];if(B>Ce)n.push(B),u("INDENT",B);else if(B<Ce){for(;B<n[n.length-1];)n.pop(),u("DEDENT",B);if(B!==n[n.length-1])throw c("IndentationError","unindent does not match any outer indentation level",o)}i=F;continue}}l=i;const p=e[i];if(p===`
`){r.length===0&&(u("NEWLINE",""),a=!0),i++,o++;continue}if(p===" "||p==="\f"){i++;continue}if(p==="#"){for(;i<s&&e[i]!==`
`;)i++;continue}if(p==="\\"){if(i+2>=s)throw f("unexpected EOF while parsing (the \\ at the end joins the next line, but there is none)");if(e[i+1]===`
`){i+=2,o++;continue}throw f("unexpected character after line continuation character")}if(p>="0"&&p<="9"||p==="."&&e[i+1]>="0"&&e[i+1]<="9"){$f.lastIndex=i;const B=$f.exec(e)[0];if(i+=B.length,B.includes("_")&&(/^0[xob]/i.test(B)?/__|_$/:/__|_$|_\.|\._|_e|e[+-]?_/i).test(B))throw f(`invalid number '${B}' — a _ may only stand between two digits`);const F=B.replace(/_/g,"");if((e[i]==="j"||e[i]==="J")&&!/[A-Za-z0-9_]/.test(e[i+1]||"")&&!/^0[xob]/i.test(F)){i++,u("IMAG",parseFloat(F));continue}const Ce=Cf(e,i);if(Ce&&!Af.has(Ce))throw f(`invalid number '${B}${Ce}' — did you forget a * between ${B} and ${Ce}?`);if(/^0[xob]/i.test(F)){if(F.length<3)throw f(`invalid number '${B}'`);u("NUM",BigInt(F))}else if(/[.eE]/.test(F))u("NUM",parseFloat(F));else{if(F.length>1&&F[0]==="0"&&/[1-9]/.test(F))throw f("leading zeros in numbers are not allowed (write 7 instead of 07)");u("NUM",BigInt(F))}continue}const g=Cf(e,i);if(g){const B=e[i+g.length];if((B==='"'||B==="'")&&/^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(g)){i+=g.length,h(g.toLowerCase());continue}i+=g.length,u(Af.has(g)?"KW":"NAME",/[^\x00-\x7f]/.test(g)?g.normalize("NFKC"):g);continue}if(p==='"'||p==="'"){h("");continue}let y=null;const I=e.substr(i,3),C=e.substr(i,2);if(j_.includes(I)?y=I:V_.includes(C)?y=C:U_.includes(p)&&(y=p),!y)throw f(p==="$"||p==="?"||p==="`"?`invalid character '${p}' — Python doesn't use it`:W_(String.fromCodePoint(e.codePointAt(i))));if(C==="&&"||C==="||")throw f(`invalid syntax — Python writes '${C==="&&"?"and":"or"}', not '${C}'`);if(y==="<>")throw f("invalid syntax — use != for 'not equal'");if(y==="!")throw f("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");if("([{".includes(y))r.push({ch:y,line:o});else if(")]}".includes(y)){const B=r.pop(),F={")":"(","]":"[","}":"{"}[y];if(!B)throw f(`unmatched '${y}' — there is no opening bracket for it`);if(B.ch!==F)throw f(`closing bracket '${y}' does not match opening bracket '${B.ch}'${B.line!==o?" on line "+B.line:""}`)}i+=y.length,u("OP",y)}if(r.length){const p=r[r.length-1];throw c("SyntaxError",`'${p.ch}' was never closed`,p.line)}const E=t[t.length-1];for(E&&E.type!=="NEWLINE"&&E.type!=="DEDENT"&&u("NEWLINE","");n.length>1;)n.pop(),u("DEDENT",0);return u("EOF",""),t}function Df(e,t,n){let r=0;for(;t<e.length;t++){const s=e[t];if(s==='"'||s==="'"){const i=e.substr(t,3)===s+s+s;for(t+=i?3:1;t<e.length&&!(i?e.substr(t,3)===s+s+s:e[t]===s);)t+=e[t]==="\\"?2:1;i&&(t+=2);continue}if("([{".includes(s))r++;else if(r>0&&")]}".includes(s))r--;else if(r===0&&n(s,t))return t}return-1}function Rf(e,t,n,r,s,i=0){if(i>2)throw c("SyntaxError","f-string: expressions nested too deeply",n);const o=[];let a=0,l="";const u=()=>{l&&(o.push(t?l:Vi(l,!1,n)),l="")};for(;a<e.length;){const f=e[a];if(f==="\\"&&!t){if(e[a+1]==="N"&&e[a+2]==="{"){const _=e.indexOf("}",a);l+=e.slice(a,_+1),a=_+1;continue}l+=e.substr(a,2),a+=2;continue}if(f==="{"){if(e[a+1]==="{"){l+="{",a+=2;continue}const _=Df(e,a+1,F=>F==="}");if(_<0)throw c("SyntaxError","f-string: expecting '}'",n);const d=e.slice(a+1,_);let h=Df(d,0,(F,Ce)=>F===":"||F==="!"&&d[Ce+1]!=="=");h<0&&(h=d.length);let E=d.slice(0,h),p=d.slice(h),g="",y="",I=h;if(p[0]==="!"){if(g=p[1],!"rsa".includes(g||"?"))throw c("SyntaxError","f-string: invalid conversion character (use !r, !s or !a)",n);const F=/^\s*/.exec(p.slice(2))[0].length;if(p=p.slice(2+F),I+=2+F,p&&p[0]!==":")throw c("SyntaxError","f-string: expecting ':' or '}' after !"+g,n)}p[0]===":"&&(y=p.slice(1),I++);let C="";const B=/^(.*[^=!<>])=(\s*)$/s.exec(E);if(B&&(C=E,E=B[1],!g&&!y&&(g="r")),!E.trim())throw c("SyntaxError","f-string: empty expression not allowed",n);C&&(l+=C),u(),o.push({e:Lf(E,n,r+a+1,s),conv:g,spec:y.includes("{")?Rf(y,t,n,r+a+1+I,s,i+1):t?y:Vi(y,!1,n)}),a=_+1}else if(f==="}"){if(e[a+1]==="}"){l+="}",a+=2;continue}throw c("SyntaxError","f-string: single '}' is not allowed",n)}else l+=f,a++}return u(),o}function Lf(e,t,n,r){const s=n!==void 0;let i;try{i=js(`(${e}${s?"":`
`})`)}catch(l){throw s&&l instanceof le&&/^'\(' was never closed/.test(l.message)?c("SyntaxError","f-string: a comment (#) in {...} hides the closing }",t):l}for(const l of i)l.line=t,l.p+=n-1,l.q+=n-1;i[0].added=!0,i.findLast(l=>l.type==="OP"&&l.value===")").shown=n===void 0?"the end of the expression":"'}'";const o=new ss(i);r&&(o.fns=r);const a=o.parseStarList(!0);if(o.tok.type!=="NEWLINE"&&o.tok.type!=="EOF")throw c("SyntaxError","f-string: invalid expression",t);if(a.k==="Comp"&&a.kind==="gen"&&!e.trimStart().startsWith("("))throw c("SyntaxError",`${s?"f-string: ":""}a generator expression needs its own brackets: (x for x in y)`,t);return a.p=n+e.length-e.trimStart().length,a.q=n+e.trimEnd().length,a}function Vs(e){return e.p==="wild"?"wildcard":e.p==="capture"?`name capture '${e.name}'`:e.p==="as"?Vs(e.pat):e.p==="or"?Vs(e.alts[e.alts.length-1]):null}const Bf=(e,t)=>c("SyntaxError",`${e} makes remaining patterns unreachable`,t);function da(e,t){const n=[],r=a=>c("SyntaxError",a,t),s=(a,l,u)=>{if(a.includes(l))throw r(u);a.push(l)},i=a=>{a&&s(n,a,`multiple assignments to name '${a}' in pattern`)},o=a=>da(a,t).forEach(i);if(e.p==="capture"||e.p==="star")i(e.name);else if(e.p==="as")o(e.pat),i(e.name);else if(e.p==="seq"){if(e.items.filter(a=>a.p==="star").length>1)throw r("multiple starred names in sequence pattern");e.items.forEach(o)}else if(e.p==="map"){const a=[];for(const l of e.keys)(l.k==="Num"||l.k==="Str"||l.k==="Const")&&s(a,typeof l.v=="string"?"s"+l.v:l.v===null?"None":Number(l.v),`mapping pattern checks duplicate key (${Z(l.v)})`);e.pats.forEach(o),i(e.rest)}else if(e.p==="class"){const a=[];for(const l of e.kwargs)s(a,l.name,`attribute name repeated in class pattern: ${l.name}`);e.args.forEach(o),e.kwargs.forEach(l=>o(l.pat))}else if(e.p==="or"){const a=e.alts.map(l=>da(l,t));if(a.some(l=>l.length!==a[0].length||l.some(u=>!a[0].includes(u))))throw r("alternative patterns bind different names");a[0].forEach(i)}return n}const Pf=new Set(["Def","Lambda","Class","Comp"]);function an(e){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){let n=!1;for(const r of e)an(r)&&(n=!0);return n}if(e.k==="Yield"||e.k==="YieldFrom"||e.k==="Await")return an(e.e),e.y=!0,!0;if(e.k==="Comp"){let n=!1;for(const r of e.gens)r.isAsync&&(n=!0),an(r.iter)&&(n=!0),an(r.ifs)&&(n=!0);return an(e.elt)&&(n=!0),e.value&&an(e.value)&&(n=!0),e.kind==="gen"&&(n=an(e.gens[0].iter)),n&&(e.y=!0),n}if(Pf.has(e.k)){const n=e.params||{},r=[e.decorators,e.bases,e.keywords,n.args,n.kwonly].map(an).includes(!0);return r&&(e.y=!0),r}let t=(e.k==="With"||e.k==="For")&&e.isAsync===!0;for(const n in e){if(n==="line"||n==="k"||n==="y")continue;const r=e[n];r&&typeof r=="object"&&an(r)&&(t=!0)}return t&&e.k&&(e.y=!0),t}class ss{constructor(t){this.toks=t,this.i=0,this.loops=0,this.fns=[],this.exStar=0}get tok(){return this.toks[this.i]}peek(t=1){return this.toks[Math.min(this.i+t,this.toks.length-1)]}next(){return this.toks[this.i++]}isOp(t){const n=this.tok;return n.type==="OP"&&n.value===t}isKw(t){const n=this.tok;return n.type==="KW"&&n.value===t}isName(t){const n=this.tok;return n.type==="NAME"&&n.value===t}isCompFor(){return this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for"}eatOp(t){return this.isOp(t)?(this.i++,!0):!1}eatKw(t){return this.isKw(t)?(this.i++,!0):!1}fail(t,n=this.tok){return c("SyntaxError",t,n.line)}span(t,n){return t.p=n,t.q=this.toks[this.i-1].q,t}expectOp(t,n){if(!this.eatOp(t))throw this.fail(n||`expected '${t}'`)}expectName(t="a name"){const n=this.tok;if(n.type==="NAME")return this.i++,n.value;throw n.type==="KW"?this.fail(`'${n.value}' is a Python keyword, so it can't be used as a name`):this.fail(`expected ${t} here`)}curFunc(){for(let t=this.fns.length-1;t>=0;t--)if(this.fns[t].kind!=="class")return this.fns[t];return null}describe(t){return t.shown?t.shown:t.type==="NEWLINE"?"the end of the line":t.type==="EOF"?"the end of the program":t.type==="STR"||t.type==="FSTR"||t.type==="BYTES"?"a string":t.type==="NUM"||t.type==="IMAG"?`the number ${t.value}`:`'${t.value}'`}plusPlus(){const t=this.toks[this.i-2],n=this.toks[this.i-1];return!t||t.type!=="OP"||n.type!=="OP"||t.value!==n.value||!/^[+-]$/.test(t.value)||t.q!==n.p?"":`invalid syntax — Python has no '${t.value}${t.value}'. Write ${t.value}= 1 instead (like: i ${t.value}= 1)`}unexpected(){const t=this.tok;return t.type==="INDENT"?c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line):this.plusPlus()?this.fail(this.plusPlus()):t.type==="OP"&&t.value==="="?this.fail("invalid syntax — '=' stores a value; to compare two things use '=='"):t.type==="NAME"||t.type==="NUM"||t.type==="STR"||t.type==="FSTR"?this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`):this.fail(`invalid syntax near ${this.describe(t)}`)}parseProgram(){const t=[];for(;this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}t.push(...this.parseStatement())}return t}parseStatement(){const t=this.tok;if(t.type==="INDENT")throw c("IndentationError","unexpected indent (this line has extra spaces at the start)",t.line);if(t.type==="OP"&&t.value==="@")return[this.parseDecorated()];if(t.type==="KW")switch(t.value){case"if":return[this.parseIf()];case"while":return[this.parseWhile()];case"for":return[this.parseFor(!1)];case"def":return[this.parseDef([],!1)];case"class":return[this.parseClass([])];case"try":return[this.parseTry()];case"with":return[this.parseWith(!1)];case"async":{const n=this.peek();if(n.type==="KW"&&n.value==="def")return this.i++,[this.parseDef([],!0)];if(n.type==="KW"&&(n.value==="for"||n.value==="with")){const r=this.curFunc();if(!r||!r.async)throw this.fail(`'async ${n.value}' can only be used inside an 'async def' function`);return this.i++,[n.value==="for"?this.parseFor(!0):this.parseWith(!0)]}throw this.fail("'async' must be followed by def, for or with")}case"elif":case"else":throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);case"except":case"finally":throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`)}return t.type==="NAME"&&t.value==="match"&&this.isMatchStmt()?[this.parseMatch()]:this.parseSimpleLine()}isMatchStmt(){const t=this.peek();if((t.type==="NEWLINE"||t.type==="OP"&&"=.,)]}:".includes(t.value)&&t.value!=="("&&t.value!=="["&&t.value!=="{")&&!(t.type==="OP"&&(t.value==="("||t.value==="["||t.value==="{"||t.value==="-")))return!1;let n=this.i+1;for(;n<this.toks.length&&this.toks[n].type!=="NEWLINE"&&this.toks[n].type!=="EOF";)n++;const r=this.toks[n-1],s=this.toks[n+1],i=this.toks[n+2];return!!(r&&r.type==="OP"&&r.value===":"&&s&&s.type==="INDENT"&&i&&i.type==="NAME"&&i.value==="case")}parseSimpleLine(){const t=[this.parseSmall()];for(;this.eatOp(";")&&!(this.tok.type==="NEWLINE"||this.tok.type==="EOF");)t.push(this.parseSmall());if(this.tok.type==="NEWLINE")this.i++;else if(this.tok.type!=="EOF")throw this.unexpected();return t}dotted(t){let n=this.expectName(t);for(;this.eatOp(".");)n+="."+this.expectName(t);return n}parseSmall(){const t=this.tok,n=t.line;if(t.type==="KW")switch(t.value){case"pass":return this.i++,{k:"Pass",line:n};case"break":case"continue":if(this.i++,this.notInStar(t,this.exStar&&!this.loops),!this.loops)throw this.fail(`'${t.value}' can only be used inside a loop`,t);return{k:t.value==="break"?"Break":"Continue",line:n};case"return":{this.i++;const i=this.curFunc();if(!i||this.fns[this.fns.length-1].kind==="class")throw this.fail("'return' can only be used inside a function (def)",t);if(this.notInStar(t,this.exStar),this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Return",value:null,line:n};const o=this.parseStarList(!1);if(o.k==="Starred")throw c("SyntaxError","can't use starred expression here",n);return i.gives=n,{k:"Return",value:o,line:n}}case"global":case"nonlocal":{if(this.i++,t.value==="nonlocal"&&!this.curFunc())throw this.fail("nonlocal declaration not allowed at module level",t);const i=[this.expectName()];for(;this.eatOp(",");)i.push(this.expectName());return{k:t.value==="global"?"Global":"Nonlocal",names:i,line:n}}case"import":{this.i++;const i=[];do{const o=this.dotted("a module name"),a=this.eatKw("as")?this.expectName():null;i.push({name:o,as:a})}while(this.eatOp(","));return{k:"Import",names:i,line:n}}case"from":{this.i++;let i=0;for(;this.isOp(".")||this.isOp("...");)i+=this.tok.value.length,this.i++;const o=i&&this.isKw("import")?"":this.dotted("a module name");if(!this.eatKw("import"))throw this.fail("expected 'import' (like: from math import sqrt)");const a=[];if(this.eatOp("*"))a.push({name:"*",as:null});else{const l=this.eatOp("(");do{if(l&&this.isOp(")"))break;const u=this.expectName(),f=this.eatKw("as")?this.expectName():null;a.push({name:u,as:f})}while(this.eatOp(","));if(!a.length)throw this.unexpected();l&&this.expectOp(")")}return{k:"ImportFrom",mod:o,level:i,names:a,line:n}}case"raise":{if(this.i++,this.tok.type==="NEWLINE"||this.tok.type==="EOF"||this.isOp(";"))return{k:"Raise",exc:null,cause:null,line:n};const i=this.parseTest(),o=this.eatKw("from")?this.parseTest():null;return{k:"Raise",exc:i,cause:o,line:n}}case"del":{this.i++;const i=[];do{if(this.tok.type==="NEWLINE"||this.isOp(";"))break;const o=this.parseOr();this.checkDel(o),i.push(o)}while(this.eatOp(","));if(!i.length)throw this.fail("'del' needs something to delete (like: del a[0])");return{k:"Del",targets:i,line:n}}case"assert":{this.i++;const i=this.parseTest(),o=this.eatOp(",")?this.parseTest():null;return{k:"Assert",test:i,msg:o,line:n}}}if(t.type==="NAME"&&t.value==="type"&&this.peek().type==="NAME"&&this.peek(2).type==="OP"&&(this.peek(2).value==="="||this.peek(2).value==="[")){this.i++;const i=this.expectName(),o=this.isOp("[")?this.parseTypeParams():null;return this.expectOp("="),{k:"TypeAlias",name:i,tparams:o,value:this.parseTest(),line:n}}if(t.type==="NAME"&&t.value==="print"&&["STR","NAME","NUM","FSTR"].includes(this.peek().type))throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");const r=this.isKw("yield")?this.parseYield():this.parseStarList(!1);if(this.isOp("=")){const i=[r];for(;this.eatOp("=");)i.push(this.isKw("yield")?this.parseYield():this.parseStarList(!1));const o=i.pop();for(const a of i)this.checkTarget(a,!1,!0);if(o.k==="Starred")throw c("SyntaxError","can't use a starred expression here",o.line);return{k:"Assign",targets:i,value:o,line:n}}if(this.isOp(":")){if(r.k!=="Name"&&r.k!=="Attr"&&r.k!=="Index")throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");this.i++;const i=this.parseTest(),o=this.eatOp("=")?this.isKw("yield")?this.parseYield():this.parseStarList(!1):null;return{k:"AnnAssign",target:r,ann:i,value:o,line:n}}const s=this.tok;if(s.type==="OP"&&qf.has(s.value))return this.i++,this.checkTarget(r,!0),{k:"AugAssign",target:r,op:s.value.slice(0,-1),value:this.isKw("yield")?this.parseYield():this.parseStarList(!1),line:n};if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return{k:"Expr",e:r,line:n}}parseTypeParams(){this.expectOp("[");const t=[],n=new Set;for(;!this.isOp("]");){const r=this.eatOp("**")?"**":this.eatOp("*")?"*":"",s=this.expectName("a type parameter name");if(n.has(s))throw this.fail(`duplicate type parameter '${s}'`);n.add(s);const i={name:s,kind:r,bound:null,dflt:null};if(this.eatOp(":")){if(r)throw this.fail(`cannot use bound with ${r==="*"?"TypeVarTuple":"ParamSpec"}`);i.bound=this.parseTest()}if(this.eatOp("=")&&(r==="*"&&this.isOp("*")&&this.i++,i.dflt=this.parseTest()),t.push(i),!this.eatOp(","))break}if(!t.length)throw this.fail("Type parameter list cannot be empty");return this.expectOp("]","expected ']' to close the type parameters"),t}checkTarget(t,n,r){if(t.k==="Name"||t.k==="Index"||t.k==="Attr"){if(t.k==="Name"&&t.id==="__debug__")throw c("SyntaxError","cannot assign to __debug__",t.line);return}if(!n&&(t.k==="Tuple"||t.k==="List")){let s=0;for(const i of t.items)if(i.k==="Starred"){if(++s>1)throw c("SyntaxError","multiple starred expressions in assignment",t.line);this.checkTarget(i.e)}else this.checkTarget(i);return}throw t.k==="Starred"?c("SyntaxError","a starred assignment target must be in a list or tuple (like: a, *b = ...)",t.line):t.k==="Call"?c("SyntaxError","can't assign to a function call — did you mean '==' to compare?",t.line):t.k==="Num"||t.k==="Str"||t.k==="FStr"||t.k==="Bytes"||t.k==="Imag"||t.k==="Const"&&r?c("SyntaxError","can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)",t.line):t.k==="Const"?c("SyntaxError",`cannot assign to ${t.v===null?"None":t.v===!0?"True":t.v===!1?"False":"Ellipsis"}`,t.line):t.k==="Compare"?c("SyntaxError","can't assign to a comparison — did you mean '==' to compare?",t.line):n&&(t.k==="Tuple"||t.k==="List")?c("SyntaxError","'+=' and the like work on one variable at a time",t.line):c("SyntaxError","can't assign to this expression — maybe you meant '==' to compare?",t.line)}checkDel(t){if(!(t.k==="Name"||t.k==="Index"||t.k==="Attr")){if(t.k==="Tuple"||t.k==="List"){t.items.forEach(n=>this.checkDel(n));return}throw c("SyntaxError","can't delete this — 'del' works on names, items like a[0], and attributes",t.line)}}expectColon(t){if(!this.eatOp(":"))throw this.isOp("=")?this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)"):this.fail(`expected ':' at the end of the '${t}' line`)}parseBlock(t,n){if(this.expectColon(t),this.tok.type==="NEWLINE"){if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after '${t}' on line ${n} (add 4 spaces at the start of the next line)`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}r.push(...this.parseStatement())}return this.tok.type==="DEDENT"&&this.i++,r}return this.parseSimpleLine()}parseIf(){const t=this.next(),n=t.line;if(this.isOp(":"))throw this.fail(`the '${t.value}' needs a condition before the ':' (like: ${t.value} x > 0:)`);const r=this.parseNamed(),s=this.parseBlock(t.value,n);let i=[];if(this.isKw("elif"))i=[this.parseIf()];else if(this.isKw("else")){const o=this.next().line;if(!this.isOp(":"))throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");i=this.parseBlock("else",o)}return{k:"If",test:r,body:s,orelse:i,line:n}}parseLoopBody(t,n){this.loops++;try{return this.parseBlock(t,n)}finally{this.loops--}}parseLoopElse(){if(!this.isKw("else"))return[];const t=this.next().line;return this.parseBlock("else",t)}parseWhile(){const t=this.next().line;if(this.isOp(":"))throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");const n=this.parseNamed(),r=this.parseLoopBody("while",t);return{k:"While",test:n,body:r,orelse:this.parseLoopElse(),line:t}}parseFor(t){const n=this.next().line,r=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");const s=this.parseStarList(!1),i=this.parseLoopBody("for",n);return{k:"For",target:r,iter:s,body:i,orelse:this.parseLoopElse(),isAsync:t,line:n}}parseTargetList(){const t=[this.parseTargetItem()];let n=!1;for(;this.isOp(",")&&(n=!0,this.i++,!(this.isKw("in")||this.isOp("=")));)t.push(this.parseTargetItem());if(!n){if(t[0].k==="Starred")throw c("SyntaxError","a starred target must be in a list or tuple",t[0].line);return t[0]}const r={k:"Tuple",items:t,line:t[0].line};return this.checkTarget(r),r}parseTargetItem(){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseTargetItem(),line:n}}if(this.isOp("(")||this.isOp("[")){const n=this.tok.value,r=n==="("?")":"]",s=this.next().line,i=[];let o=!1;for(;!this.isOp(r)&&(i.push(this.parseTargetItem()),!!this.eatOp(","));)o=!0;if(this.expectOp(r),n==="("&&!o&&i.length===1)return i[0];const a={k:n==="("?"Tuple":"List",items:i,line:s};return this.checkTarget(a),a}const t=this.parseAtomExpr();return this.checkTarget(t),t}parseParams(t,n){const r={args:[],posonly:0,vararg:null,kwonly:[],kwarg:null},s=new Set,i=u=>{if(s.has(u))throw this.fail(`duplicate parameter '${u}' in the function definition`);s.add(u)},o=u=>{n&&this.eatOp(":")&&(this.isOp("*")&&this.i++,(r.ann||(r.ann=[])).push({name:u,e:this.parseTest()}))};let a=!1,l=!1;for(;!this.isOp(t);){if(r.kwarg)throw this.fail("nothing can come after **kwargs");if(this.eatOp("/")){if(a||r.posonly||!r.args.length)throw this.fail("'/' must come after at least one parameter and before '*'");r.posonly=r.args.length}else if(this.eatOp("**"))r.kwarg=this.expectName("a parameter name"),i(r.kwarg),o(r.kwarg);else if(this.eatOp("*")){if(a)throw this.fail("'*' can appear only once among the parameters");a=!0,this.tok.type==="NAME"&&(r.vararg=this.next().value,i(r.vararg),o(r.vararg))}else{const u=this.expectName("a parameter name");i(u),o(u);let f=null;if(this.eatOp("=")&&(f=this.parseTest()),a)r.kwonly.push({name:u,def:f});else{if(f)l=!0;else if(l)throw this.fail("a parameter without a default value cannot follow one with a default value");r.args.push({name:u,def:f})}}if(!this.eatOp(","))break}if(a&&!r.vararg&&!r.kwonly.length)throw this.fail("a bare '*' must be followed by keyword-only parameters");return r}parseDef(t,n){const r=this.next().line,s=this.expectName("a function name"),i=this.isOp("[")?this.parseTypeParams():null;this.expectOp("(","expected '(' after the function name");const o=this.parseParams(")",!0);this.expectOp(")","expected ')' to close the parameter list"),this.eatOp("->")&&(o.ann||(o.ann=[])).push({name:"return",e:this.parseTest()});const a=this.loops,l={kind:"def",gen:!1,async:n};this.loops=0,this.fns.push(l);let u;try{u=this.parseBlock("def",r)}finally{this.loops=a,this.fns.pop()}if(n&&l.yields&&l.gives)throw c("SyntaxError","'return' with value in async generator",l.gives);const f={k:"Def",name:s,params:o,body:u,decorators:t,isGen:l.gen,isAsync:n,line:r,doc:zf(u),tparams:i};return(l.gen||n)&&an(u),f}parseClass(t){const n=this.next().line,r=this.expectName("a class name"),s=this.isOp("[")?this.parseTypeParams():null;let i=[],o=[];if(this.eatOp("(")){const u=this.parseCallArgs(n);i=u.args,o=u.kwargs}const a=this.loops;this.loops=0,this.fns.push({kind:"class"});let l;try{l=this.parseBlock("class",n)}finally{this.loops=a,this.fns.pop()}return{k:"Class",name:r,bases:i,keywords:o,body:l,decorators:t,line:n,doc:zf(l),tparams:s}}parseDecorated(){const t=[];for(;this.isOp("@");){if(this.i++,t.push(this.parseNamed()),this.tok.type!=="NEWLINE")throw this.fail("expected a new line after the decorator");for(;this.tok.type==="NEWLINE";)this.i++}if(this.isKw("def"))return this.parseDef(t,!1);if(this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="def")return this.i++,this.parseDef(t,!0);if(this.isKw("class"))return this.parseClass(t);throw this.fail("a decorator (@...) must be followed by 'def' or 'class'")}notInStar(t,n){if(n&&this.exStar===this.fns.length+1)throw this.fail("'break', 'continue' and 'return' cannot appear in an except* block",t)}parseTry(){const t=this.next().line,n=this.parseBlock("try",t),r=[];let s=[],i=[],o=!1;for(;this.isKw("except");){const a=this.next().line,l=this.eatOp("*");let u=null,f=null;if(r.length&&r[0].star!==l)throw this.fail("cannot have both 'except' and 'except*' on the same 'try'");if(l&&this.isOp(":"))throw this.fail("expected one or more exception types");if(this.isOp(":"))o=!0;else{if(o)throw this.fail("a plain 'except:' must be the last one");if(u=this.parseTest(),this.isOp(",")){const h=[u];for(;this.eatOp(",");)h.push(this.parseTest());if(u={k:"Tuple",items:h,line:a},this.isKw("as"))throw this.fail("multiple exception types must be parenthesized when using 'as' (like: except (A, B) as e:)")}this.eatKw("as")&&(f=this.expectName())}const{loops:_,exStar:d}=this;l&&(this.loops=0,this.exStar=this.fns.length+1),r.push({type:u,name:f,body:this.parseBlock("except",a),line:a,star:l}),this.loops=_,this.exStar=d}if(this.isKw("else")){if(!r.length)throw this.fail("an 'else' after 'try' needs an 'except' before it");const a=this.next().line;s=this.parseBlock("else",a)}if(this.isKw("finally")){const a=this.next().line;i=this.parseBlock("finally",a)}if(!r.length&&!i.length)throw this.fail("expected 'except' or 'finally' after the 'try' block");return{k:"Try",body:n,handlers:r,orelse:s,finalbody:i,line:t}}parseWithItem(){const t=this.parseTest(),n=this.eatKw("as")?this.parseTargetItem():null;return{ctx:t,target:n}}parseWith(t){const n=this.next().line;let r=null;if(this.isOp("(")){const s=this.i;try{for(this.i++,r=[];!this.isOp(")")&&(r.push(this.parseWithItem()),!!this.eatOp(",")););if(this.expectOp(")"),!this.isOp(":")||!r.length)throw 0}catch{this.i=s,r=null}}if(!r)for(r=[this.parseWithItem()];this.eatOp(",");)r.push(this.parseWithItem());return{k:"With",items:r,body:this.parseBlock("with",n),isAsync:t,line:n}}parseMatch(){const t=this.next().line,n=this.parseStarList(!0);if(this.expectColon("match"),this.tok.type!=="NEWLINE")throw this.unexpected();if(this.i++,this.tok.type!=="INDENT")throw c("IndentationError",`expected an indented block after 'match' on line ${t}`,this.tok.line);this.i++;const r=[];for(;this.tok.type!=="DEDENT"&&this.tok.type!=="EOF";){if(this.tok.type==="NEWLINE"){this.i++;continue}if(!this.isName("case"))throw this.fail("expected 'case' inside the 'match' block");const s=this.next().line,i=this.parsePatterns(),o=this.eatKw("if")?this.parseNamed():null;r.push({pattern:i,guard:o,body:this.parseBlock("case",s),line:s})}if(this.tok.type==="DEDENT"&&this.i++,!r.length)throw this.fail("a 'match' needs at least one 'case'");return r.forEach((s,i)=>{da(s.pattern,s.line);const o=Vs(s.pattern);if(o&&!s.guard&&i<r.length-1)throw Bf(o,s.line)}),{k:"Match",subject:n,cases:r,line:t}}parsePatterns(){const t=this.parseStarPattern();if(!this.isOp(",")){if(t.p==="star")throw this.fail("a star pattern must be inside a sequence pattern");return t}const n=[t];for(;this.eatOp(",")&&!(this.isOp(":")||this.isKw("if"));)n.push(this.parseStarPattern());return{p:"seq",items:n}}parseStarPattern(){if(this.eatOp("*")){const t=this.expectName();return{p:"star",name:t==="_"?null:t}}return this.parsePattern()}parsePattern(){let t=this.parseOrPattern();if(this.eatKw("as")){if(this.isName("_"))throw this.fail("cannot use '_' as a target");const n=this.expectName();t={p:"as",pat:t,name:n}}return t}parseOrPattern(){const t=[this.parseClosedPattern()];for(;this.eatOp("|");)t.push(this.parseClosedPattern());for(const n of t.slice(0,-1))if(Vs(n))throw Bf(Vs(n),this.tok.line);return t.length===1?t[0]:{p:"or",alts:t}}parseLiteralPattern(){const t=this.tok,n=t.line;let r;if(this.isOp("-")){this.i++;const s=this.tok;if(s.type==="NUM")this.i++,r={k:"Num",v:-s.value,line:n};else if(s.type==="IMAG")this.i++,r={k:"Imag",v:-s.value,line:n};else throw this.fail("expected a number after - in the pattern")}else t.type==="NUM"?(this.i++,r={k:"Num",v:t.value,line:n}):t.type==="IMAG"&&(this.i++,r={k:"Imag",v:t.value,line:n});if((this.isOp("+")||this.isOp("-"))&&this.peek().type==="IMAG"){const s=this.next().value,i=this.next();r={k:"BinOp",op:s,l:r,r:{k:"Imag",v:i.value,line:n},line:n}}return r}parseClosedPattern(){const t=this.tok,n=t.line;if(t.type==="NUM"||t.type==="IMAG"||this.isOp("-"))return{p:"lit",e:this.parseLiteralPattern()};if(t.type==="STR"||t.type==="BYTES")return{p:"lit",e:this.parseAtom()};if(t.type==="FSTR")throw this.fail("an f-string can't be used as a pattern");if(t.type==="KW"&&(t.value==="None"||t.value==="True"||t.value==="False"))return this.i++,{p:"single",v:t.value==="None"?null:t.value==="True"};if(t.type==="NAME"){this.i++;let r={k:"Name",id:t.value,line:n},s=!1;for(;this.eatOp(".");)s=!0,r={k:"Attr",obj:r,name:this.expectName(),line:n};if(this.isOp("(")){this.i++;const i=[],o=[];for(;!this.isOp(")");){if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const a=this.next().value;this.i++,o.push({name:a,pat:this.parsePattern()})}else{if(o.length)throw this.fail("positional patterns must come before keyword patterns");i.push(this.parsePattern())}if(!this.eatOp(","))break}return this.expectOp(")"),{p:"class",cls:r,args:i,kwargs:o}}return s?{p:"value",e:r}:t.value==="_"?{p:"wild"}:{p:"capture",name:t.value}}if(this.isOp("(")||this.isOp("[")){const r=this.next().value,s=r==="("?")":"]",i=[];let o=!1;for(;!this.isOp(s)&&(i.push(this.parseStarPattern()),!!this.eatOp(","));)o=!0;if(this.expectOp(s),r==="("&&i.length===1&&!o){if(i[0].p==="star")throw this.fail("a star pattern must be inside a sequence");return i[0]}return{p:"seq",items:i}}if(this.isOp("{")){this.i++;const r=[],s=[];let i=null;for(;!this.isOp("}");){if(this.eatOp("**")){if(this.isName("_"))throw this.unexpected();i=this.expectName(),this.eatOp(",");break}let o;const a=this.tok;if(a.type==="NUM"||a.type==="IMAG"||this.isOp("-"))o=this.parseLiteralPattern();else if(a.type==="STR"||a.type==="BYTES")o=this.parseAtom();else if(a.type==="KW"&&(a.value==="None"||a.value==="True"||a.value==="False"))this.i++,o={k:"Const",v:a.value==="None"?null:a.value==="True",line:a.line};else if(a.type==="NAME"){if(this.i++,o={k:"Name",id:a.value,line:a.line},!this.isOp("."))throw this.fail("a mapping pattern key must be a literal or a dotted name like Color.RED");for(;this.eatOp(".");)o={k:"Attr",obj:o,name:this.expectName(),line:a.line}}else throw this.fail("a mapping pattern key must be a literal or a dotted name");if(this.expectOp(":"),r.push(o),s.push(this.parsePattern()),!this.eatOp(","))break}return this.expectOp("}"),{p:"map",keys:r,pats:s,rest:i}}throw this.fail(`invalid pattern near ${this.describe(t)}`)}atExprEnd(){const t=this.tok;return t.type==="NEWLINE"||t.type==="EOF"||t.type==="OP"&&(")]}=;:".includes(t.value)||qf.has(t.value))}parseStarList(t){const n=this.tok.line,r=this.parseStarItem(t);if(!this.isOp(","))return r;const s=[r];for(;this.eatOp(",")&&!(this.atExprEnd()||this.isKw("in"));)s.push(this.parseStarItem(t));return{k:"Tuple",items:s,line:n}}parseTestList(){return this.parseStarList(!1)}parseStarItem(t){if(this.isOp("*")){const n=this.next().line;return{k:"Starred",e:this.parseBin(0),line:n}}return t?this.parseNamed():this.parseTest()}parseNamed(){const t=this.tok;if(t.type==="NAME"&&this.peek().type==="OP"&&this.peek().value===":=")return this.i+=2,{k:"NamedExpr",target:{k:"Name",id:t.value,line:t.line},value:this.parseTest(),line:t.line};const n=this.parseTest();if(this.isOp(":="))throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");return n}parseYield(){const t=this.next(),n=this.curFunc();if(!n||this.fns[this.fns.length-1].kind==="class")throw this.fail("'yield' can only be used inside a function (def)",t);if(n.kind==="lambda")throw this.fail("'yield' inside a lambda is not supported in this game",t);if(n.gen=n.yields=!0,this.eatKw("from")){if(n.async)throw this.fail("'yield from' can't be used inside an 'async def' function",t);return{k:"YieldFrom",e:this.parseTest(),line:t.line}}return this.atExprEnd()||this.isOp(")")?{k:"Yield",e:null,line:t.line}:{k:"Yield",e:this.parseStarList(!1),line:t.line}}parseTest(){if(this.isKw("lambda"))return this.parseLambda();const t=this.tok.line,n=this.parseOr();if(this.isKw("if")){this.i++;const r=this.parseOr();if(!this.eatKw("else"))throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");return{k:"IfExp",test:r,body:n,orelse:this.parseTest(),line:t}}return n}parseLambda(){const t=this.next().line,n=this.parseParams(":",!1);this.expectOp(":"),this.fns.push({kind:"lambda"});let r;try{r=this.parseTest()}finally{this.fns.pop()}return{k:"Lambda",params:n,body:r,line:t}}parseOr(){let t=this.parseAnd();for(;this.isKw("or");){const n=this.next().line;t=this.span({k:"BoolOp",op:"or",l:t,r:this.parseAnd(),line:n},t.p)}return t}parseAnd(){let t=this.parseNot();for(;this.isKw("and");){const n=this.next().line;t=this.span({k:"BoolOp",op:"and",l:t,r:this.parseNot(),line:n},t.p)}return t}parseNot(){if(this.isKw("not")){const t=this.next().line;return{k:"Unary",op:"not",e:this.parseNot(),line:t}}return this.parseComparison()}parseComparison(){const t=this.tok.line,n=this.parseBin(0),r=[],s=[];for(;;){const i=this.tok;let o=null;if(i.type==="OP"&&G_.has(i.value))o=i.value,this.i++;else{if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value==="<")throw this.fail("'=<' is not an operator — write '<=' instead");if(i.type==="OP"&&i.value==="="&&this.peek().type==="OP"&&this.peek().value===">"&&this.peek().p===i.q)throw this.fail("'=>' is not an operator — write '>=' instead");if(i.type==="KW"&&i.value==="in")o="in",this.i++;else if(i.type==="KW"&&i.value==="not"&&this.peek().type==="KW"&&this.peek().value==="in")o="not in",this.i+=2;else if(i.type==="KW"&&i.value==="is")this.i++,o=this.eatKw("not")?"is not":"is";else break}r.push(o),s.push(this.parseBin(0))}return r.length?{k:"Compare",first:n,ops:r,rest:s,line:t}:n}parseBin(t){const n=[["|"],["^"],["&"],["<<",">>"],["+","-"],["*","/","//","%","@"]];if(t===n.length)return this.parseFactor();let r=this.parseBin(t+1);for(;;){const s=this.tok;if(s.type!=="OP"||!n[t].includes(s.value))return r;this.i++,r=this.span({k:"BinOp",op:s.value,l:r,r:this.parseBin(t+1),line:s.line},r.p)}}parseFactor(){if(this.isOp("-")||this.isOp("+")||this.isOp("~")){const t=this.next(),n=this.parseFactor();return t.value==="-"&&n.k==="Num"?{k:"Num",v:-n.v,line:t.line}:{k:"Unary",op:t.value,e:n,line:t.line}}return this.parsePower()}parsePower(){let t;if(this.isKw("await")){const n=this.next(),r=this.curFunc();if(!r||!r.async)throw this.fail("'await' can only be used inside an 'async def' function",n);r.gen=!0,t=this.span({k:"Await",e:this.parseAtomExpr(),line:n.line},n.p)}else t=this.parseAtomExpr();if(this.isOp("**")){const n=this.next();return{k:"BinOp",op:"**",l:t,r:this.parseFactor(),line:n.line}}return t}parseAtomExpr(){let t=this.parseAtom();for(;;){const n=this.tok;if(n.type!=="OP")break;if(n.value==="("){this.i++;const r=this.parseCallArgs(n.line);t=this.span({k:"Call",fn:t,args:r.args,kwargs:r.kwargs,line:n.line},t.p)}else if(n.value==="[")this.i++,t={k:"Index",obj:t,idx:this.parseSubscript(),line:n.line},this.expectOp("]","expected ']'"),this.span(t,t.obj.p);else if(n.value===".")this.i++,t={k:"Attr",obj:t,name:this.expectName("a name after the dot"),line:n.line},this.span(t,t.obj.p);else break}return t}parseCallArgs(t){const n=[],r=[];let s=!1;for(;!this.isOp(")");){if(this.eatOp("*")){if(s)throw this.fail("*iterable must come before **mapping in a call");n.push({star:!0,e:this.parseTest()})}else if(this.eatOp("**"))s=!0,r.push({name:null,e:this.parseTest()});else if(this.tok.type==="NAME"&&this.peek().type==="OP"&&this.peek().value==="="){const i=this.next().value;if(this.i++,r.some(o=>o.name===i))throw this.fail(`keyword argument repeated: ${i}`);r.push({name:i,e:this.parseTest()})}else{if(r.length)throw this.fail(s?"a positional argument cannot come after **kwargs":"a positional argument cannot come after a keyword argument");let i=this.parseNamed();if(this.isCompFor()&&(i=this.span(this.parseComprehension(i,"gen"),i.p),n.length||this.isOp(",")))throw this.fail("a generator expression must be in its own brackets when the call has more arguments");n.push({e:i})}if(!this.eatOp(","))break}if(!this.isOp(")"))throw this.isOp("=")?this.fail("invalid syntax — use '==' to compare inside brackets"):this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");return this.i++,{args:n,kwargs:r}}parseSlicePart(){const t=this.tok.line;let n=null,r=null,s=null;if(!this.isOp(":")){const i=this.isOp("(");if(n=this.isOp("*")?this.parseStarItem(!0):this.parseNamed(),!this.isOp(":"))return n;if(n.k==="Starred"||n.k==="NamedExpr"&&!i)throw this.unexpected()}return this.i++,!this.isOp("]")&&!this.isOp(":")&&!this.isOp(",")&&(r=this.parseTest()),this.eatOp(":")&&!this.isOp("]")&&!this.isOp(",")&&(s=this.parseTest()),{k:"Slice",lo:n,hi:r,step:s,line:t}}parseSubscript(){const t=this.tok.line,n=this.parseSlicePart();if(!this.isOp(","))return n;const r=[n];for(;this.eatOp(",")&&!this.isOp("]");)r.push(this.parseSlicePart());return{k:"Tuple",items:r,line:t}}parseComprehension(t,n,r){const s=[];for(;this.isKw("for")||this.isKw("async")&&this.peek().type==="KW"&&this.peek().value==="for";){const o=this.eatKw("async"),a=this.curFunc();if(o&&!(a&&a.async))throw this.fail("asynchronous comprehension outside of an asynchronous function");this.i++;const l=this.parseTargetList();if(!this.eatKw("in"))throw this.fail("expected 'in'");const u=this.parseOr(),f=[];for(;this.isKw("if");)this.i++,f.push(this.parseOr());s.push({target:l,iter:u,ifs:f,isAsync:o})}const i={k:"Comp",kind:n,elt:t,gens:s,line:t.line};return r&&(i.value=r),i}parseStrings(){const t=this.tok.line,n=[];let r=!1,s=null,i=0;for(;this.tok.type==="STR"||this.tok.type==="FSTR"||this.tok.type==="BYTES";){const a=this.next();if(a.type==="BYTES"){s=(s||[]).concat(a.value);continue}i++,a.type==="STR"?n.push(a.value):(r=!0,n.push(...Rf(a.value.text,a.value.raw,a.line,a.value.at,this.fns)))}if(s&&i)throw c("SyntaxError","cannot mix bytes and nonbytes literals",t);if(s)return{k:"Bytes",v:s,line:t};if(!r)return{k:"Str",v:n.join(""),line:t};const o=[];for(const a of n)typeof a=="string"&&typeof o[o.length-1]=="string"?o[o.length-1]+=a:o.push(a);return{k:"FStr",parts:o.filter(a=>a!==""),line:t}}parseAtom(){const t=this.tok,n=t.line;switch(t.type){case"NUM":return this.i++,{k:"Num",v:t.value,line:n};case"IMAG":return this.i++,{k:"Imag",v:t.value,line:n};case"NAME":return this.i++,{k:"Name",id:t.value,line:n};case"STR":case"FSTR":case"BYTES":return this.parseStrings();case"KW":if(t.value==="True"||t.value==="False"||t.value==="None")return this.i++,{k:"Const",v:t.value==="None"?null:t.value==="True",line:n};throw t.value==="lambda"?this.fail("a lambda inside a longer expression needs its own brackets: (lambda x: ...)"):t.value==="yield"?this.fail("a 'yield' inside an expression needs brackets around it: (yield x)"):t.value==="else"||t.value==="elif"?this.fail(`'${t.value}' must start its own line`):this.fail(`'${t.value}' can't be used here`);case"OP":if(t.value==="...")return this.i++,{k:"Const",v:Os,line:n};if(t.value==="("){if(this.i++,this.eatOp(")"))return{k:"Tuple",items:[],line:n};if(this.isKw("yield")){const i=this.parseYield();return this.expectOp(")"),i}const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a generator expression");const i=this.parseComprehension(r,"gen");return this.expectOp(")"),i}if(this.eatOp(")")){if(r.k==="Starred")throw c("SyntaxError","can't use a starred expression here",r.line);return r.k==="NamedExpr"?r:this.span(Object.assign({},r,{paren:!0}),t.p)}const s=[r];for(;this.eatOp(",")&&!this.isOp(")");)s.push(this.parseStarItem(!0));if(t.added&&!this.isOp(")"))throw this.unexpected();return this.expectOp(")","expected ')' — did you forget a comma or a closing bracket?"),{k:"Tuple",items:s,line:n}}if(t.value==="["){if(this.i++,this.eatOp("]"))return{k:"List",items:[],line:n};const r=this.parseStarItem(!0);if(this.isKw("for")||this.isKw("async")&&this.peek().value==="for"){if(r.k==="Starred")throw this.fail("a starred expression can't be used in a list comprehension");const i=this.parseComprehension(r,"list");return this.expectOp("]"),i}const s=[r];for(;this.eatOp(",")&&!this.isOp("]");)s.push(this.parseStarItem(!0));return this.expectOp("]","expected ']' — did you forget a comma between list items?"),{k:"List",items:s,line:n}}if(t.value==="{"){if(this.i++,this.eatOp("}"))return{k:"Dict",keys:[],vals:[],line:n};if(this.isOp("**"))return this.parseDictRest(n,[],[]);const r=this.isOp("("),s=this.parseStarItem(!0);if(s.k==="NamedExpr"&&!r&&this.isOp(":"))throw this.unexpected();if(s.k!=="Starred"&&this.eatOp(":")){const o=this.parseTest();if(this.isCompFor()){const a=this.parseComprehension(s,"dict",o);return this.expectOp("}"),a}return this.parseDictRest(n,[s],[o])}if(this.isCompFor()){if(s.k==="Starred")throw this.fail("a starred expression can't be used in a set comprehension");const o=this.parseComprehension(s,"set");return this.expectOp("}"),o}const i=[s];for(;this.eatOp(",")&&!this.isOp("}");)i.push(this.parseStarItem(!0));return this.expectOp("}","expected '}' — did you forget a comma, or a ':' between a key and its value?"),{k:"Set",items:i,line:n}}if(t.value==="=")throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");if(t.value==="*")throw this.fail("a '*' can't be used here");break;case"NEWLINE":case"EOF":throw this.fail(this.plusPlus()||"invalid syntax — the line ended, but something is missing at the end");case"INDENT":throw c("IndentationError","unexpected indent",n)}throw this.unexpected()}parseDictRest(t,n,r){if(n.length&&!this.eatOp(","))return this.expectOp("}","expected '}' or a comma"),{k:"Dict",keys:n,vals:r,line:t};for(;!this.isOp("}");){if(this.eatOp("**"))n.push(null),r.push(this.parseBin(0));else{const s=this.parseTest();if(!this.isOp(":"))throw this.fail("expected ':' between the key and its value");if(this.i++,n.push(s),r.push(this.parseTest()),this.isKw("for"))throw this.fail("a dict comprehension must have just one key: value before the for")}if(!this.eatOp(","))break}return this.expectOp("}","expected '}' — did you forget a comma between the pairs?"),{k:"Dict",keys:n,vals:r,line:t}}}for(const e of["parseStarList","parseStarItem","parseNamed","parseYield","parseTest","parseLambda","parseOr","parseAnd","parseNot","parseComparison","parseBin","parseFactor","parsePower","parseAtomExpr","parseSlicePart","parseSubscript","parseStrings","parseAtom"]){const t=ss.prototype[e];ss.prototype[e]=function(n,r){const s=this.i,i=t.call(this,n,r);return i&&i.p===void 0&&this.i>s&&(i.p=this.toks[s].p,i.q=this.toks[this.i-1].q),i}}function zf(e){const t=e[0];return t&&t.k==="Expr"&&t.e.k==="Str"?t.e.v:null}const Ir=0,pa=1,is=2,Ui=3,H_=4;class Tr{constructor(t,n){this.kind=t,this.parent=n,this.bound=new Set,this.globals=new Set,this.nonlocals=new Set,this.names=[],this.stored=new Set,this.free=new Set,this.params=null,this.locals=null,this.iter=0}}const Vt=(e,t)=>({k:"Name",id:e,line:t});function ma(e,t){const n=new Tr(t?"dyn":"module",null),r=[n];Ct(n,e,r);for(const s of r)s.locals=new Set([...s.bound].filter(i=>!s.globals.has(i)&&!s.nonlocals.has(i)));for(const s of r)for(const i of s.names)X_(s,i);return e}function Lt(e,t){e.bound.add(t.id),e.names.push(t),e.stored.add(t)}function J_(e,t,n,r){const s=o=>c("SyntaxError",o,r),i=e.names.filter(o=>o.id===t&&!e.free.has(o));if(e.params&&e.params.includes(t))throw s(`name '${t}' is parameter and ${n}`);if(i.length)throw s(`name '${t}' is ${i.every(o=>e.stored.has(o))?"assigned to before":"used prior to"} ${n} declaration`);if(n==="nonlocal"){const o=Vt(t,r);e.names.push(o),e.free.add(o)}if((n==="global"?e.globals:e.nonlocals).add(t),e.globals.has(t)&&e.nonlocals.has(t))throw s(`name '${t}' is nonlocal and global`)}function Ct(e,t,n){for(const r of t)Z_(e,r,n)}function Z_(e,t,n){switch(t.k){case"Expr":ye(e,t.e,n);break;case"Assign":ye(e,t.value,n);for(const r of t.targets)In(e,r,n);break;case"AugAssign":In(e,t.target,n),ye(e,t.value,n);break;case"AnnAssign":t.value&&ye(e,t.value,n),t.target.k==="Name"?(t.value||e.kind!=="module")&&Lt(e,t.target):In(e,t.target,n);break;case"If":case"While":ye(e,t.test,n),Ct(e,t.body,n),Ct(e,t.orelse,n);break;case"For":ye(e,t.iter,n),In(e,t.target,n),Ct(e,t.body,n),Ct(e,t.orelse,n);break;case"Return":t.value&&ye(e,t.value,n);break;case"Def":{for(const i of t.decorators)ye(e,i,n);const r=t.tparams?ga(e,t.tparams,n):e;jf(e,t.params,n,r),t.target=Vt(t.name,t.line),Lt(e,t.target);const s=new Tr("function",r);n.push(s),(s.params=ha(t.params)).forEach(i=>s.bound.add(i)),Ct(s,t.body,n),t.scope=s;break}case"Class":{for(const i of t.decorators)ye(e,i,n);const r=t.tparams?ga(e,t.tparams,n):e;for(const i of t.bases)ye(r,i.e,n);for(const i of t.keywords)ye(r,i.e,n);t.target=Vt(t.name,t.line),Lt(e,t.target);const s=new Tr("class",r);n.push(s),Ct(s,t.body,n);break}case"Global":case"Nonlocal":for(const r of t.names)J_(e,r,t.k.toLowerCase(),t.line);break;case"Import":for(const r of t.names)r.target=Vt(r.as||r.name.split(".")[0],t.line),Lt(e,r.target),e.free.add(r.target);break;case"ImportFrom":for(const r of t.names){if(r.name==="*"){if(e.kind!=="module"&&e.kind!=="dyn")throw c("SyntaxError","'import *' is only allowed at the top level of a program",t.line);continue}r.target=Vt(r.as||r.name,t.line),Lt(e,r.target),e.free.add(r.target)}break;case"Try":Ct(e,t.body,n);for(const r of t.handlers)r.type&&ye(e,r.type,n),r.name&&(r.target=Vt(r.name,r.line),Lt(e,r.target)),Ct(e,r.body,n);Ct(e,t.orelse,n),Ct(e,t.finalbody,n);break;case"Raise":t.exc&&ye(e,t.exc,n),t.cause&&ye(e,t.cause,n);break;case"Del":for(const r of t.targets)In(e,r,n);break;case"Assert":ye(e,t.test,n),t.msg&&ye(e,t.msg,n);break;case"With":for(const r of t.items)ye(e,r.ctx,n),r.target&&In(e,r.target,n);Ct(e,t.body,n);break;case"Match":ye(e,t.subject,n);for(const r of t.cases)Sr(e,r.pattern,n),r.guard&&ye(e,r.guard,n),Ct(e,r.body,n);break;case"TypeAlias":{t.target=Vt(t.name,t.line),Lt(e,t.target);const r=new Tr("function",t.tparams?ga(e,t.tparams,n):e);n.push(r),ye(r,t.value,n);break}}}function ha(e){const t=e.args.map(n=>n.name);e.vararg&&t.push(e.vararg);for(const n of e.kwonly)t.push(n.name);return e.kwarg&&t.push(e.kwarg),t}function ga(e,t,n){const r=new Tr("function",e);n.push(r);for(const s of t)r.bound.add(s.name),s.bound&&ye(r,s.bound,n),s.dflt&&ye(r,s.dflt,n);return r}function jf(e,t,n,r){for(const s of t.args)s.def&&ye(e,s.def,n);for(const s of t.kwonly)s.def&&ye(e,s.def,n);if(t.ann)for(const s of t.ann)ye(r||e,s.e,n);t.simple=!t.vararg&&!t.kwarg&&!t.kwonly.length}function In(e,t,n){switch(t.k){case"Name":Lt(e,t);break;case"Tuple":case"List":for(const r of t.items)In(e,r,n);break;case"Starred":In(e,t.e,n);break;case"Attr":ye(e,t.obj,n);break;case"Index":ye(e,t.obj,n),ye(e,t.idx,n);break;default:ye(e,t,n)}}function Sr(e,t,n){switch(t.p){case"capture":t.target=Vt(t.name,0),Lt(e,t.target);break;case"star":t.name&&(t.target=Vt(t.name,0),Lt(e,t.target));break;case"as":Sr(e,t.pat,n),t.target=Vt(t.name,0),Lt(e,t.target);break;case"or":for(const r of t.alts)Sr(e,r,n);break;case"seq":for(const r of t.items)Sr(e,r,n);break;case"map":for(const r of t.keys)ye(e,r,n);for(const r of t.pats)Sr(e,r,n);t.rest&&(t.target=Vt(t.rest,0),Lt(e,t.target));break;case"class":ye(e,t.cls,n);for(const r of t.args)Sr(e,r,n);for(const r of t.kwargs)Sr(e,r.pat,n);break;case"lit":case"value":ye(e,t.e,n);break}}function ye(e,t,n){if(!(t===null||typeof t!="object")){if(Array.isArray(t)){for(const r of t)ye(e,r,n);return}switch(t.k){case"Name":e.names.push(t);return;case"Num":case"Str":case"Const":case"Bytes":case"Imag":return;case"NamedExpr":{ye(e,t.value,n);let r=e;for(;;r=r.parent){if(r.iter)throw c("SyntaxError","assignment expression cannot be used in a comprehension iterable expression",t.line);if(r.kind!=="comp")break;if(r.bound.has(t.target.id))throw c("SyntaxError",`assignment expression cannot rebind comprehension iteration variable '${t.target.id}'`,t.line)}if(r.kind==="class"&&r!==e)throw c("SyntaxError","assignment expression within a comprehension cannot be used in a class body",t.line);r.bound.add(t.target.id),e.names.push(t.target);return}case"Lambda":{jf(e,t.params,n);const r=new Tr("function",e);n.push(r),ha(t.params).forEach(s=>r.bound.add(s)),ye(r,t.body,n),t.lbody=[{k:"Return",value:t.body,line:t.line}],t.scope=r;return}case"Comp":{const r=(i,o)=>{i.iter++,ye(i,o,n),i.iter--};r(e,t.gens[0].iter);const s=new Tr("comp",e);n.push(s),s.name={list:"list comprehension",set:"set comprehension",dict:"dict comprehension",gen:"generator expression"}[t.kind],t.gens.forEach((i,o)=>{o&&r(s,i.iter),In(s,i.target,n);for(const a of i.ifs)ye(s,a,n)}),ye(s,t.elt,n),t.value&&ye(s,t.value,n);return}case"Yield":case"YieldFrom":if(e.kind==="comp")throw c("SyntaxError",`'yield' inside ${e.name}`,t.line);break;case"List":case"Tuple":case"Set":t.st=t.items.some(r=>r.k==="Starred");break;case"Call":t.simple=!t.args.some(r=>r.star)&&!t.kwargs.some(r=>r.name===null);break}for(const r in t){if(r==="line"||r==="k"||r==="y")continue;const s=t[r];s!==null&&typeof s=="object"&&ye(e,s,n)}}}function ya(e,t,n){for(;e;e=e.parent)if(e.kind!=="class"){if(e.kind==="module"||e.kind==="dyn"||e.globals.has(t))return-1;if(e.locals.has(t))return n;n++}return-1}function X_(e,t){const n=t.id;if(e.kind==="module"){t.sc=Ir;return}if(e.kind==="dyn"){t.sc=H_;return}if(e.globals.has(n)){t.sc=Ir;return}if(e.kind==="class"){t.sc=Ui,t.up=e.nonlocals.has(n)||!e.locals.has(n)?ya(e.parent,n,1):-1;return}if(e.nonlocals.has(n)){const s=ya(e.parent,n,1);if(s<0)throw c("SyntaxError",`no binding for nonlocal '${n}' found`,t.line);t.sc=is,t.up=s;return}if(e.locals.has(n)){t.sc=pa;return}const r=ya(e.parent,n,1);r>=0?(t.sc=is,t.up=r):t.sc=Ir}const Zn=1,Q_=2,ot=3,H=new ne,Ut=(e,t,n,r)=>({vars:e,parent:t,isClass:n,ret:null,f:r});function Xn(e){if(b.outLen+=e.length,b.outLen>2e5)throw new qo;b.out.push(e)}const Ar=2,ed=1;function td(e,t,n){if(Math.abs(e.length-t.length)*Ar>n)return n+1;let r=Array.from({length:t.length+1},(s,i)=>i*Ar);for(let s=1;s<=e.length;s++){const i=[s*Ar],o=e[s-1];for(let a=1;a<=t.length;a++){const l=t[a-1],u=o===l?0:o.toLowerCase()===l.toLowerCase()?ed:Ar;i.push(Math.min(r[a-1]+u,r[a]+Ar,i[a-1]+Ar))}r=i}return r[t.length]}function wa(e,t){let n=null,r=1/0;if(e.length<=40)for(const s of t){if(s===e)continue;const i=Math.min(Math.floor((s.length+e.length+3)*Ar/6),r-1),o=td(e,s,i);o<=i&&(n=s,r=o)}return n}function ln(e,t,n){const r=wa(t,n);return c("TypeError",`${e}() got an unexpected keyword argument '${t}'${r===null?"":`. Did you mean '${r}'?`}`)}const ba=e=>e===null?"":`. Did you mean: '${e}'?`;function nd(e,t){let n=t,r=rd[e]||null;for(;n.parent&&!n.f&&!n.isClass;)n=n.parent;if(r===null&&n.vars.self!==void 0&&An(n.vars.self,e)&&(r="self."+e),r===null){const s=[];for(let i=t;i;i=i.parent)s.push(...Object.keys(i.vars));r=wa(e,s.concat(Object.keys(b.globals),Object.keys(Je)))}return e!=="sys"&&ys[e]===void 0&&et[e]===void 0?ba(r):r===null?`. Did you forget to import '${e}'?`:`${ba(r)} Or did you forget to import '${e}'?`}function Vf(e,t,n){const r=Je.dir.fn([e]),s=t[0]==="_"||n&&n.vars.self===e;return ba(wa(t,s?r:r.filter(i=>i[0]!=="_")))}function Uf(e){const t=e.hint||e.exc&&e.exc.hint;let n="";try{t&&(n=t())}catch{n=""}for(const r of e.exc&&e.exc.notes||[])n+=`
`+r;return n}const rd={true:"True",false:"False",none:"None",null:"None",TRUE:"True",FALSE:"False",NONE:"None",Print:"print",PRINT:"print",Input:"input",INPUT:"input",Int:"int",INT:"int",elseif:"elif",elsif:"elif"};function Ea(e,t,n){const r=c("NameError",`name '${e}' is not defined`,n);return r.about={name:e},r.hint=()=>nd(e,t),r}const Us=(e,t)=>{let n=e;for(;t>0;t--)n=n.parent;return n};function $r(e,t){const n=e.id;let r;switch(e.sc){case pa:if(r=t.vars[n],r!==void 0)return r;throw c("UnboundLocalError",`cannot access local variable '${n}' where it is not associated with a value`,e.line);case Ir:return r=b.globals[n],r!==void 0||(r=Je[n],r!==void 0)?r:Gf(n,t,e.line);case is:if(r=Us(t,e.up).vars[n],r!==void 0)return r;throw c("NameError",`cannot access free variable '${n}' where it is not associated with a value in enclosing scope`,e.line);case Ui:if(r=t.map?sd(t.map,n):t.vars[n],r!==void 0||e.up>0&&(r=Us(t,e.up).vars[n],r!==void 0))return r;break;default:if(r=t.vars[n],r!==void 0)return r}return r=b.globals[n],r!==void 0||(r=Je[n],r!==void 0)?r:Gf(n,t,e.line)}function Wf(e){for(;e;e=e.parent)if(e.f&&e.f.ce!==null)return e.f.ce;return null}function Gf(e,t,n){if(e==="__class__"){const r=Wf(t);if(r!==null&&r.cls)return r.cls}throw Ea(e,t,n)}function sd(e,t){if(!e.cls)return ht(e,t);try{return ke(e,t)}catch(n){if(n instanceof le&&nt(n,m.KeyError))return;throw n}}function _t(e,t,n){switch(e.sc){case Ir:b.globals[e.id]=t;return;case is:Us(n,e.up).vars[e.id]=t;return;case Ui:n.map&&(yt(n.map,e.id,t),t=al(n.map,e.id)),n.vars[e.id]=t;return;default:n.vars[e.id]=t}}function id(e,t){if(e.sc===Ui&&t.map){if(ht(t.map,e.id)===void 0)throw Ea(e.id,t,e.line);Zt(t.map,e.id),delete t.vars[e.id];return}const n=e.sc===Ir?b.globals:e.sc===is?Us(t,e.up).vars:t.vars;if(n[e.id]===void 0)throw e.sc===pa?c("UnboundLocalError",`cannot access local variable '${e.id}' where it is not associated with a value`,e.line):Ea(e.id,t,e.line);delete n[e.id]}const xt=(e,t)=>e?v(e,t):null;function v(e,t){let n,r,s;switch(e.k){case"Num":case"Str":case"Const":case"Val":return e.v;case"Name":return $r(e,t);case"BinOp":return tt(e.op,v(e.l,t),v(e.r,t));case"Call":return n=e.fn,n.k==="Attr"?(r=v(n.obj,t),r instanceof fe&&r.cls.user&&!r.cls.ga&&r.d[n.name]===void 0&&(s=Re(r.cls,n.name),s instanceof ve)?(n=Qn(e,t),n.unshift(r),Kt(s,n,er(e,t))):ld(e,r,t)):(r=v(n,t),r instanceof ve?Kt(r,Qn(e,t),er(e,t)):r instanceof Ee&&!Fn?(n=Qn(e,t),s=er(e,t),s!==null&&ka(r,s),r.fn(n,s)):P(r,Qn(e,t),er(e,t)));case"Compare":for(n=v(e.first,t),s=0;s<e.ops.length;s++){if(r=v(e.rest[s],t),!wr(e.ops[s],n,r))return!1;n=r}return!0;case"Attr":return He(v(e.obj,t),e.name);case"Index":return n=v(e.obj,t),r=e.idx,r.k==="Slice"?dn(n,xt(r.lo,t),xt(r.hi,t),xt(r.step,t)):ke(n,v(r,t));case"BoolOp":return n=v(e.l,t),e.op==="and"?W(n)?v(e.r,t):n:W(n)?n:v(e.r,t);case"Unary":return Bn(e.op,v(e.e,t));case"IfExp":return W(v(e.test,t))?v(e.body,t):v(e.orelse,t);case"NamedExpr":return n=v(e.value,t),_t(e.target,n,t),n}return od(e,t)}function od(e,t){switch(e.k){case"List":return e.st?xa(e.items,t):e.items.map(n=>v(n,t));case"Tuple":return new x(e.st?xa(e.items,t):e.items.map(n=>v(n,t)));case"Dict":return ad(e,t);case"Set":return pf(e.st?xa(e.items,t):e.items.map(n=>v(n,t)),e.allConst===void 0?e.allConst=e.items.every(Kf):e.allConst);case"FStr":return Yf(e.parts,t);case"Comp":return fd(e,t);case"Lambda":return su(e,t,"<lambda>");case"Imag":return new L(0,e.v);case"Bytes":return new O(e.v,!1);case"Slice":return new $e(xt(e.lo,t),xt(e.hi,t),xt(e.step,t));case"Starred":throw c("SyntaxError","can't use starred expression here",e.line);case"Yield":case"YieldFrom":throw c("SyntaxError","'yield' outside function",e.line);case"Await":throw c("SyntaxError","'await' outside async function",e.line)}throw c("SyntaxError","unsupported expression",e.line)}const Kf=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Bytes"||e.k==="Imag"||e.k==="Unary"&&(e.op==="-"||e.op==="+")&&(e.e.k==="Num"||e.e.k==="Imag")||e.k==="Tuple"&&!e.st&&e.items.every(Kf);function xa(e,t){const n=[];for(const r of e)if(r.k==="Starred"){const s=v(r.e,t);for(const i of Kn(s))n.push(i)}else n.push(v(r,t));return n}function ad(e,t){const n=new M;for(let r=0;r<e.keys.length;r++){const s=e.keys[r];if(s===null){vt(n,v(e.vals[r],t));continue}const i=v(s,t);xe(n,i,v(e.vals[r],t))}return n}function vt(e,t){if(t instanceof M&&!(t.cls&&q(t.cls,"keys"))){for(const n of t.m.values())xe(e,n[0],n[1]);return}if(t instanceof M||_e(t)){const n=ee(Ie(t,"keys",[],null));for(const r of n)xe(e,r,ke(t,r));return}throw c("TypeError",`'${k(t)}' object is not a mapping`)}function Yf(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=v(r.e,t);r.conv==="r"?s=Z(s):r.conv==="s"?s=ue(s):r.conv==="a"&&(s=os(s)),n+=sr(s,typeof r.spec=="string"?r.spec:Yf(r.spec,t))}return n}function*Hf(e,t){let n="";for(const r of e){if(typeof r=="string"){n+=r;continue}let s=yield*me(r.e,t);r.conv==="r"?s=Z(s):r.conv==="s"?s=ue(s):r.conv==="a"&&(s=os(s)),n+=sr(s,typeof r.spec=="string"?r.spec:yield*Hf(r.spec,t))}return n}const os=e=>typeof e=="string"?at(e,!0):Z(e).replace(/[^\x00-\x7e]/gu,t=>Gl(t,!0));function Qn(e,t){const n=e.args,r=[];if(e.simple){for(let s=0;s<n.length;s++)r.push(v(n[s].e,t));return r}for(const s of n)if(s.star)for(const i of Bi(v(s.e,t)))r.push(i);else r.push(v(s.e,t));return r}function er(e,t){const n=e.kwargs;if(!n.length)return null;const r=new ne;for(const s of n){if(s.name!==null){r[s.name]=v(s.e,t);continue}const i=v(s.e,t),o=new M;vt(o,i);for(const[a,l]of o.m.values()){if(typeof se(a)!="string")throw c("TypeError","keywords must be strings");if(r[a]!==void 0)throw c("TypeError",`got multiple values for keyword argument '${a}'`);r[a]=l}}return r}function ld(e,t,n){const r=e.fn.name;if(t instanceof fe){const i=t.cls.user?Re(t.cls,r):void 0;if(i instanceof ve&&t.d[r]===void 0&&!t.cls.ga){const o=Qn(e,n);return o.unshift(t),Kt(i,o,er(e,n))}if(i instanceof Ee&&i.meth&&t.d[r]===void 0&&!t.cls.ga){const o=Qn(e,n),a=er(e,n);return o.unshift(t),a!==null&&ka(i,a),Fn?Wi(i.fn,o,a):i.fn(o,a)}}else if(!(t!==null&&typeof t=="object"&&t.cls)){const i=lo(t),o=i!==null?i[r]:void 0;if(o!==void 0){const a=Qn(e,n),l=er(e,n);return l!==null&&o.length<3&&Ws(`${k(t)}.${r}`,l),Fn?Wi((u,f)=>o(t,u,f||H),a,l):o(t,a,l||H)}}const s=He(t,r);return P(s,Qn(e,n),er(e,n))}function Ws(e,t){for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)}function ka(e,t){e.fn.length<2&&e.name!=="__new__"&&Ws(e.of+e.name,t)}function Ie(e,t,n,r){if(!(e!==null&&typeof e=="object"&&e.cls)){const s=lo(e),i=s!==null?s[t]:void 0;if(i!==void 0)return Fn?Wi((o,a)=>i(e,o,a||H),n,r):i(e,n,r||H)}return P(He(e,t),n,r)}function Wi(e,t,n){const r=b.steps;try{return e(t,n)}catch(s){if(!(s instanceof le)||s.pyType!=="TypeError"||b.steps!==r||/^unhashable type|^cannot use '|\(\) (missing|takes|got) | expected .*, got \d+$/.test(s.message))throw s;let i=n,o=0;const a=t.map(l=>l instanceof be?(o++,l.v):l);if(n){i=new ne;for(const l in n)n[l]instanceof be&&o++,i[l]=se(n[l])}if(!o)throw s;try{return e(a,i)}catch(l){throw l instanceof le&&l.pyType==="TypeError"?s:l}}}function fd(e,t){const n=te(v(e.gens[0].iter,t)),r=Ut(new ne,t.isClass?t.parent:t,!1,null);if(e.kind==="gen"){const i=new rt(null,r,"gen",()=>Td(e,r,n),"<genexpr>");return i.within=t,i}const s=e.kind==="list"?[]:e.kind==="set"?new U(!1):new M;return Jf(e,0,r,n,s),s}function Jf(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.ifs;e:for(let l=r();l!==T;l=r()){Se(),dt(i.target,l,n);for(let u=0;u<a.length;u++)if(!W(v(a[u],n)))continue e;if(!o)Jf(e,t+1,n,te(v(e.gens[t+1].iter,n)),s);else if(e.kind==="list")s.push(v(e.elt,n));else if(e.kind==="set")En(s,v(e.elt,n));else{const u=v(e.elt,n);xe(s,u,v(e.value,n))}}}function Na(e,t){if(e!==null&&typeof e=="object"&&!e.cls){if(Array.isArray(e))return e;if(e instanceof x)return e.items}if(we(e)||e===null||e===void 0)throw c("TypeError",`cannot unpack non-iterable ${k(e)} object`);if(t<0)return ee(e);const n=te(e),r=[];for(let s=n();s!==T;s=n())if(r.push(s),r.length>t)throw c("ValueError",`too many values to unpack (expected ${t})`);return r}function ud(e,t,n){let r=-1;for(let a=0;a<e.length;a++)if(e[a].k==="Starred"){r=a;break}const s=e.length;if(r<0){const a=Na(t,s);if(a.length!==s)throw a.length>s?c("ValueError",`too many values to unpack (expected ${s}, got ${a.length})`):c("ValueError",`not enough values to unpack (expected ${s}, got ${a.length})`);for(let l=0;l<s;l++)dt(e[l],a[l],n);return}const i=Na(t,-1),o=s-r-1;if(i.length<s-1)throw c("ValueError",`not enough values to unpack (expected at least ${s-1}, got ${i.length})`);for(let a=0;a<r;a++)dt(e[a],i[a],n);dt(e[r].e,i.slice(r,i.length-o),n);for(let a=0;a<o;a++)dt(e[r+1+a],i[i.length-o+a],n)}function dt(e,t,n){switch(e.k){case"Name":_t(e,t,n);return;case"Tuple":case"List":ud(e.items,t,n);return;case"Index":{const r=v(e.obj,n),s=e.idx;s.k==="Slice"?Js(r,xt(s.lo,n),xt(s.hi,n),xt(s.step,n),t):yt(r,v(s,n),t);return}case"Attr":Ys(v(e.obj,n),e.name,t);return}throw c("SyntaxError","cannot assign here",e.line)}function Ia(e,t){switch(e.k){case"Name":id(e,t);return;case"Tuple":case"List":for(const n of e.items)Ia(n,t);return;case"Index":{const n=v(e.obj,t),r=e.idx;r.k==="Slice"?Zt(n,new $e(xt(r.lo,t),xt(r.hi,t),xt(r.step,t))):Zt(n,v(r,t));return}case"Attr":va(v(e.obj,t),e.name);return}throw c("SyntaxError","cannot delete this",e.line)}function Zf(e,t,n){switch(e){case"|":Bs(t,n);break;case"&":{const r=ns(t,n,!1);t.m=r.m,t.t=r.t,t.mask=r.mask,t.fill=r.fill;break}case"-":Ri(t,n);break;case"^":Li(t,n);break}return t}const cd={"+":"__iadd__","-":"__isub__","*":"__imul__","/":"__itruediv__","//":"__ifloordiv__","%":"__imod__","**":"__ipow__","@":"__imatmul__","&":"__iand__","|":"__ior__","^":"__ixor__","<<":"__ilshift__",">>":"__irshift__"};function Tn(e,t,n){if(t!==null&&typeof t=="object"){if(t.cls){const r=q(t.cls,cd[e]);if(r!==void 0){const s=j(r,t,[n]);if(s!==ie)return s}}if(Array.isArray(t)){if(e==="+"){const r=Kn(n);for(let s=0,i=r.length;s<i;s++)t.push(r[s]);return t}if(e==="*"&&pe(n)){const r=Ti(t,J(n));t.length=0;for(const s of r)t.push(s);return t}}else{if(t instanceof U&&!t.frozen&&n instanceof U&&"|&-^".includes(e))return Zf(e,t,n);if(t instanceof M&&e==="|")return Mr(t,[n],H,"update"),t;if(t instanceof O&&t.mut&&e==="+"){const r=se(n);if(!(r instanceof O))throw c("TypeError",`can't concat ${k(n)} to ${k(t)}`);for(const s of r.a.slice())t.a.push(s);return t}}if(e==="*"&&(t instanceof M||t instanceof U||t instanceof Ge||t instanceof Ae)&&!_e(n))throw vs("*=",t,n)}try{return tt(e,t,n)}catch(r){throw r instanceof le&&r.a===t&&r.b===n&&r.a!==void 0?vs(e+"=",t,n):r}}function _d(e,t){const n=e.target;if(n.k==="Name"){const r=$r(n,t);_t(n,Tn(e.op,r,v(e.value,t)),t);return}if(n.k==="Attr"){const r=v(n.obj,t),s=He(r,n.name);Ys(r,n.name,Tn(e.op,s,v(e.value,t)));return}if(n.k==="Index"){const r=v(n.obj,t),s=n.idx;if(s.k==="Slice"){const o=xt(s.lo,t),a=xt(s.hi,t),l=xt(s.step,t);Js(r,o,a,l,Tn(e.op,dn(r,o,a,l),v(e.value,t)));return}const i=v(s,t);yt(r,i,Tn(e.op,ke(r,i),v(e.value,t)));return}throw c("SyntaxError","'+=' and the like need a variable, an item or an attribute on the left",e.line)}function pt(e,t){for(let n=0;n<e.length;n++){const r=Ot(e[n],t);if(r!==0)return r}return 0}function Ot(e,t){Se(),b.line=e.line;let n,r,s,i;switch(e.k){case"Expr":return v(e.e,t),0;case"Assign":for(n=v(e.value,t),r=e.targets,s=0;s<r.length;s++)dt(r[s],n,t);return 0;case"If":for(r=W(v(e.test,t))?e.body:e.orelse,s=0;s<r.length;s++)if((i=Ot(r[s],t))!==0)return i;return 0;case"Return":return t.ret=e.value?v(e.value,t):null,ot;case"For":n=te(v(e.iter,t)),r=e.body;for(let o=n();o!==T;o=n()){for(e.target.k==="Name"?_t(e.target,o,t):dt(e.target,o,t),i=0,s=0;s<r.length&&(i=Ot(r[s],t))===0;s++);if(i===Zn)return 0;if(i===ot)return ot;Se()}return e.orelse.length?pt(e.orelse,t):0;case"While":for(r=e.body;W(v(e.test,t));){for(i=0,s=0;s<r.length&&(i=Ot(r[s],t))===0;s++);if(i===Zn)return 0;if(i===ot)return ot;b.line=e.line}return e.orelse.length?pt(e.orelse,t):0;case"AugAssign":return _d(e,t),0;case"Break":return Zn;case"Continue":return Q_;case"Pass":case"Global":case"Nonlocal":return 0}return dd(e,t)}function dd(e,t){switch(e.k){case"AnnAssign":return e.value?dt(e.target,v(e.value,t),t):e.target.k!=="Name"&&v(e.target.obj,t),t.isClass&&e.target.k==="Name"&&(t.ann||(t.ann=[])).push({name:e.target.id,node:e.ann,has:!!e.value}),0;case"Def":{const n=e.decorators.map(s=>v(s,t));let r=su(e,t,e.name);if(e.tparams){const s=Dl(e.tparams,r.parent,e.line);r.parent=s,r.annEnv=s,r.tparams=s.tparams}for(let s=n.length-1;s>=0;s--)r=P(n[s],[r],null);return _t(e.target,r,t),0}case"Class":return Md(e,t),0;case"Try":return md(e,t);case"Raise":throw Qf(e,t);case"Del":for(const n of e.targets)Ia(n,t);return 0;case"Assert":if(!W(v(e.test,t))){if(!e.msg)throw c("AssertionError","",e.line);const n=v(e.msg,t),r=c("AssertionError",ue(n),e.line);throw r.args=[n],r}return 0;case"With":return ru(e,0,t);case"Match":return hd(e,t);case"Import":for(const n of e.names){const r=mn(n.name,e.line);_t(n.target,n.as?r:mn(n.name.split(".")[0],e.line),t)}return 0;case"ImportFrom":{if(e.level)throw c("ImportError","attempted relative import with no known parent package",e.line);const n=mn(e.mod,e.line);for(const r of e.names){if(r.name==="*"){const i=n.attrs.__all__,o=i!==void 0?ee(i):Object.keys(n.attrs).filter(a=>!a.startsWith("_"));for(const a of o)b.globals[a]=n.attrs[a];continue}let s=n.attrs[r.name];if(s===void 0)try{s=mn(e.mod+"."+r.name,e.line)}catch{const o=c("ImportError",`cannot import name '${r.name}' from '${e.mod}'`,e.line);throw o.about={name:e.mod},o.hint=()=>Vf(n,r.name,null),o}_t(r.target,s,t)}return 0}case"TypeAlias":{const n=t.isClass?t.parent:t,r=e.tparams?Dl(e.tparams,n,e.line):null;return _t(e.target,lm(e.name,()=>v(e.value,Ut(new ne,r||n,!1,null)),r?r.tparams:new x([])),t),0}}throw c("SyntaxError","unsupported statement",e.line)}function Or(e){return e.exc?e.exc.cls:m[e.pyType]instanceof K&&m[e.pyType].layout==="exc"?m[e.pyType]:m.Exception}function nt(e,t){return ge(Or(e),t)}const Gs=e=>nt(e,m.StopIteration),Xf=e=>ge(e,m.NameError)?["name"]:ge(e,m.AttributeError)?["name","obj"]:ge(e,m.ImportError)?["name","path"]:null;function Sn(e,t){const n=new fe(e);return n.args=new x(t),n.cause=null,n.context=null,n.notes=null,n}function fn(e){return e.exc||(e.exc=Sn(Or(e),e.args?e.args:e.message?[e.message]:[]),e.exc.hint=e.hint,e.exc.about=e.about),e.exc}function tr(e,t){const n=new le(e.cls.name,"",t);return n.exc=e,n}function Ta(e){if(!e.exc)return e.message;try{return ue(e.exc)}catch{return"<exception str() failed>"}}function Wt(e){if(e instanceof le)return e;if(e instanceof Error&&!(e instanceof Jr)&&!(e instanceof qo)){const t=typeof e.message=="string"?e.message:"";if(t.indexOf("call stack")>=0||t.indexOf("too much recursion")>=0){b.deep=!0;const n=c("RecursionError","maximum recursion depth exceeded");return n.line=b.line,n}if(e instanceof RangeError){const n=c("MemoryError","a value got too big");return n.line=b.line,n}}return null}function Qf(e,t){if(!e.exc){const s=b.excStack[b.excStack.length-1];return s||c("RuntimeError","No active exception to reraise",e.line)}let n=v(e.exc,t);if(n instanceof K){if(!ge(n,m.BaseException))return c("TypeError","exceptions must derive from BaseException",e.line);n=P(n,[],null)}if(!(n instanceof fe&&ge(n.cls,m.BaseException)))return c("TypeError","exceptions must derive from BaseException",e.line);if(e.cause){let s=v(e.cause,t);s instanceof K&&(s=P(s,[],null)),n.cause=s}const r=b.excStack[b.excStack.length-1];return r&&r.exc!==n&&!n.context&&(n.context=fn(r)),tr(n,e.line)}function eu(e,t,n){if(!e.type)return!0;const r=v(e.type,n),s=r instanceof x?r.items:[r],i=Or(t);for(const o of s){if(!(o instanceof K)||!ge(o,m.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",e.line);if(ge(i,o))return!0}return!1}function tu(e,t,n){e.target&&_t(e.target,fn(t),n),b.excStack.push(t);try{return pt(e.body,n)}finally{if(b.excStack.pop(),e.target){const r=e.target.sc===Ir?b.globals:e.target.sc===is?Us(n,e.target.up).vars:n.vars;delete r[e.target.id]}}}function Gi(e,t,n){e===m.BaseExceptionGroup&&n.every(s=>ge(s.cls,m.Exception))&&(e=m.ExceptionGroup);const r=Sn(e,[t,n]);return r.d.message=t,r.d.exceptions=new x(n),r}function nu(e,t){if((o=>t.some(a=>ge(o.cls,a)))(e))return[e,null];if(!ge(e.cls,m.BaseExceptionGroup))return[null,e];const r=[],s=[];for(const o of e.d.exceptions.items){const[a,l]=nu(o,t);a&&r.push(a),l&&s.push(l)}const i=o=>{const a=Gi(e.cls,e.d.message,o);return a.cause=e.cause,a.context=e.context,a};return[r.length?s.length?i(r):e:null,s.length?r.length?i(s):e:null]}function pd(e,t,n){const r=fn(t),s=!ge(r.cls,m.BaseExceptionGroup);let i=s?Gi(m.BaseExceptionGroup,"",[r]):r;const o=[];for(const a of e.handlers){if(!i)break;const l=v(a.type,n),u=l instanceof x?l.items:[l];for(const h of u){if(!(h instanceof K)||!ge(h,m.BaseException))throw c("TypeError","catching classes that do not inherit from BaseException is not allowed",a.line);if(ge(h,m.BaseExceptionGroup))throw c("TypeError","catching ExceptionGroup with except* is not allowed. Use except instead.",a.line)}const[f,_]=nu(i,u);if(!f)continue;i=_;const d=tr(f,t.line);try{tu(a,d,n)}catch(h){const E=Wt(h);if(!E)throw h;const p=fn(E);p!==f?o.push(p):i=i?Gi(r.cls,r.d?r.d.message:"",[f,...i.d.exceptions.items]):f}}if(o.length)throw tr(Gi(m.BaseExceptionGroup,"",i?[...o,i]:o),t.line);if(i)throw s&&i.d.exceptions.items.length===1&&i.d.exceptions.items[0]===r?t:tr(i,t.line);return 0}function md(e,t){let n=0,r=!1;try{let s=null;try{n=pt(e.body,t)}catch(i){if(s=Wt(i),!s)throw r=!0,i}if(s&&e.handlers.length&&e.handlers[0].star)n=pd(e,s,t);else if(s){let i=null;for(const o of e.handlers)if(eu(o,s,t)){i=o;break}if(!i)throw s;n=tu(i,s,t)}else n===0&&e.orelse.length&&(n=pt(e.orelse,t))}catch(s){throw Wt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=pt(e.finalbody,t);if(s!==0)return s}}return n}function Ki(e,t){if(e!==null&&typeof e=="object"&&e.cls)return Re(e.cls,t)}function ru(e,t,n){if(t===e.items.length)return pt(e.body,n);const r=e.items[t],s=v(r.ctx,n),i=Ki(s,"__enter__"),o=Ki(s,"__exit__");if(i===void 0||o===void 0)throw c("TypeError",`'${k(s)}' object does not support the context manager protocol`,e.line);const a=j(i,s,[]);r.target&&dt(r.target,a,n);let l;try{l=ru(e,t+1,n)}catch(u){const f=Wt(u);if(!f)throw u;const _=fn(f);b.excStack.push(f);let d;try{d=W(j(o,s,[_.cls,_,null]))}finally{b.excStack.pop()}if(d)return 0;throw f}return j(o,s,[null,null,null]),l}function hd(e,t){const n=v(e.subject,t);for(const r of e.cases)if(Gt(r.pattern,n,t)&&(!r.guard||W(v(r.guard,t))))return pt(r.body,t);return 0}const gd=new Set(["bool","bytearray","bytes","dict","float","frozenset","int","list","set","str","tuple"]);function yd(e){return typeof e=="string"||e instanceof O||e instanceof M?null:Array.isArray(e)?e:e instanceof x?e.items:e instanceof Ae||e instanceof fe&&e.cls.seqMatch?ee(e):null}function Gt(e,t,n){switch(e.p){case"wild":return!0;case"capture":return _t(e.target,t,n),!0;case"lit":return Ye(t,v(e.e,n));case"single":return t===e.v;case"value":return Ye(t,v(e.e,n));case"as":return Gt(e.pat,t,n)?(_t(e.target,t,n),!0):!1;case"or":for(const r of e.alts)if(Gt(r,t,n))return!0;return!1;case"seq":{const r=yd(t);if(!r)return!1;const s=e.items.findIndex(a=>a.p==="star"),i=e.items.length;if(s<0){if(r.length!==i)return!1;for(let a=0;a<i;a++)if(!Gt(e.items[a],r[a],n))return!1;return!0}if(r.length<i-1)return!1;const o=i-s-1;for(let a=0;a<s;a++)if(!Gt(e.items[a],r[a],n))return!1;for(let a=0;a<o;a++)if(!Gt(e.items[s+1+a],r[r.length-o+a],n))return!1;return e.items[s].target&&_t(e.items[s].target,r.slice(s,r.length-o),n),!0}case"map":{if(!(t instanceof M))return!1;const r=[];for(let s=0;s<e.keys.length;s++){const i=v(e.keys[s],n);let o=ht(t,i);if(o===void 0&&t.cls)try{o=ke(t,i)}catch{o=void 0}if(o===void 0||!Gt(e.pats[s],o,n))return!1;r.push(i)}if(e.target){const s=bn(t);for(const i of r)ts(s,i);_t(e.target,s,n)}return!0}case"class":{const r=v(e.cls,n);if(!(r instanceof K))throw c("TypeError","called match pattern must be a class");if(!ge(Ne(t),r))return!1;if(e.args.length)if(!r.user&&gd.has(r.name)&&!q(Ne(t),"__match_args__")){if(e.args.length>1)throw c("TypeError",`${r.name}() accepts 1 positional sub-pattern (${e.args.length} given)`);if(!Gt(e.args[0],t,n))return!1}else{const s=Re(r,"__match_args__"),i=s===void 0?[]:Kn(s);if(e.args.length>i.length)throw c("TypeError",`${r.name}() accepts ${i.length} positional sub-pattern${i.length===1?"":"s"} (${e.args.length} given)`);for(let o=0;o<e.args.length;o++){let a;try{a=He(t,i[o])}catch(l){if(l instanceof le&&nt(l,m.AttributeError))return!1;throw l}if(!Gt(e.args[o],a,n))return!1}}for(const{name:s,pat:i}of e.kwargs){let o;try{o=He(t,s)}catch(a){if(a instanceof le&&nt(a,m.AttributeError))return!1;throw a}if(!Gt(i,o,n))return!1}return!0}}return!1}function su(e,t,n){const r=e.params,s=[];let i=null;for(const l of r.args)l.def&&s.push(v(l.def,t));for(const l of r.kwonly)l.def&&((i||(i=new ne))[l.name]=v(l.def,t));const o=t.isClass?t.parent:t,a=new ve(n,r,s,i,e.k==="Lambda"?e.lbody:e.body,o,e);return a.g=b.globals,t.isClass?(a.qualname=(t.vars.__qualname__||"")+"."+n,a.ce=t):t.f&&(a.qualname=t.f.qualname+".<locals>."+n),a.doc=e.doc===void 0?null:e.doc,r.ann&&(a.annP=r.ann,a.annEnv=t),a}const Sa=(e,t)=>`${e} ${t}${e===1?"":"s"}`;function Aa(e){const t=e.map(n=>`'${n}'`);return t.length===1?t[0]:t.length===2?t.join(" and "):t.slice(0,-1).join(", ")+", and "+t[t.length-1]}function iu(e,t,n,r){const s=e.P,i=s.args,o=i.length,a=e.qualname+"()",l=Math.min(t.length,o);for(let d=0;d<l;d++)r[i[d].name]=t[d];if(t.length>o){if(s.vararg===null){const d=e.defaults.length,h=t.length,E=d?`from ${o-d} to ${o}`:String(o);throw c("TypeError",`${a} takes ${E} positional argument${o===1&&!d?"":"s"} but ${h} ${h===1?"was":"were"} given`)}r[s.vararg]=new x(t.slice(o))}else s.vararg!==null&&(r[s.vararg]=new x([]));let u=s.kwarg!==null?new M:null;if(n!==null)for(const d in n){let h=-1;for(let E=0;E<o;E++)if(i[E].name===d){h=E;break}if(h>=s.posonly){if(h<l)throw c("TypeError",`${a} got multiple values for argument '${d}'`);r[d]=n[d];continue}if(s.kwonly.some(E=>E.name===d)){r[d]=n[d];continue}if(u!==null){xe(u,d,n[d]);continue}throw h>=0?c("TypeError",`${a} got some positional-only arguments passed as keyword arguments: '${i.slice(0,s.posonly).map(E=>E.name).filter(E=>E in n).join(", ")}'`):ln(a.slice(0,-2),d,[...i.slice(s.posonly),...s.kwonly].map(E=>E.name))}const f=o-e.defaults.length;let _=null;for(let d=l;d<o;d++){const h=i[d].name;r[h]===void 0&&(d>=f?r[h]=e.defaults[d-f]:(_||(_=[])).push(h))}if(_)throw c("TypeError",`${a} missing ${Sa(_.length,"required positional argument")}: ${Aa(_)}`);for(const d of s.kwonly)if(r[d.name]===void 0){const h=e.kwdefaults!==null?e.kwdefaults[d.name]:void 0;h!==void 0?r[d.name]=h:(_||(_=[])).push(d.name)}if(_)throw c("TypeError",`${a} missing ${Sa(_.length,"required keyword-only argument")}: ${Aa(_)}`);u!==null&&(r[s.kwarg]=u)}function Y(e,t){const[,n,r]=/^(.*)\((.*)\)$/.exec(e),s=r.split(", "),i=s.indexOf("*"),o=_=>_.endsWith("="),a=_=>_.replace("=",""),l=i<0?s:s.slice(0,i),u=i<0?[]:s.slice(i+1),f={qualname:n,defaults:l.filter(o).map(()=>{}),kwdefaults:Object.fromEntries(u.map(_=>[a(_),null])),P:{args:l.map(_=>({name:a(_)})),kwonly:u.map(_=>({name:a(_)})),vararg:null,kwarg:null,posonly:0}};return(_,d)=>{if(!d&&_.length===l.length&&!u.length)return t(_);const h=new ne;return iu(f,_,d||null,h),t(f.P.args.map(E=>h[E.name]),h)}}function ou(e,t,n){const r=e.P,s=new ne;if(r.simple&&n===null&&t.length===r.args.length){const i=r.args;for(let o=0;o<i.length;o++)s[i[o].name]=t[o]}else iu(e,t,n,s);return s}function wd(e,t,n){const r=Ut(ou(e,t,n),e.parent,!1,e),s=e.node;return s.isAsync&&s.agen===void 0&&(s.agen=!!s.isGen&&bd(s)),new rt(e,r,s.isAsync?s.agen?"agen":"coro":"gen",()=>Id(e,r),e.name)}function Kt(e,t,n){if(e.node.isGen||e.node.isAsync)return wd(e,t,n);const r=Ut(ou(e,t,n),e.parent,!1,e),s=e.body;if(++b.depth>=b.recLimit)throw b.depth--,c("RecursionError","maximum recursion depth exceeded");const i=b.frame,o=b.line,a=b.globals;b.frame=r,b.globals=e.g;try{for(let l=0,u;l<s.length;l++)if((u=Ot(s[l],r))!==0)return u===ot?r.ret:null;return null}catch(l){throw l instanceof RangeError?Wt(l):(l instanceof le&&!l.line&&(l.line=b.line),l)}finally{b.depth--,b.frame=i,b.line=o,b.globals=a}}function bd(e){let t=!1;const n=r=>{if(!(t||r===null||typeof r!="object")){if(Array.isArray(r)){r.forEach(n);return}if(r.k==="Yield"||r.k==="YieldFrom"){t=!0;return}if(!Pf.has(r.k))for(const s in r)s!=="line"&&n(r[s])}};return e.body.forEach(n),t}function P(e,t,n){if(e instanceof ve)return Kt(e,t,n);if(e instanceof Ee||e instanceof tn)return n&&ka(e,n),Fn?Wi(e.fn,t,n):e.fn(t,n);if(e instanceof it){const r=e.f,s=[e.self];for(let i=0;i<t.length;i++)s.push(t[i]);return r instanceof ve?Kt(r,s,n):P(r,s,n)}if(e instanceof K)return e.fast===null?Cd(e,t,n):(n&&e.fast.length<2&&Ws(e.name,n),e.fast(t,n));if(e instanceof ft){const r=P(e.origin,t,n);return r instanceof fe&&r.d&&(r.d.__orig_class__=e),r}if(e!==null&&typeof e=="object"){if(e.cls){const r=q(e.cls,"__call__");if(r!==void 0)return j(r,e,t,n)}if(e instanceof Tt)return P(e.f,t,n)}throw c("TypeError",`'${k(e)}' object is not callable`)}function j(e,t,n,r){if(e instanceof ve){const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return Kt(e,s,r||null)}if(e instanceof Ee){if(!e.meth)return e.fn(n,r||null);const s=[t];for(let i=0;i<n.length;i++)s.push(n[i]);return e.fn(s,r||null)}return P(nr(e,t,Ne(t)),n,r||null)}class rt{constructor(t,n,r,s,i){this.f=t,this.env=n,this.kind=r,this.start=s,this.name=i,this.it=null,this.state=0,this.ret=null,this.g=t?t.g:b.globals}typ(){return this.kind==="coro"?m.coroutine:this.kind==="agen"?m.async_generator:m.generator}}const au=0,Ed=1,Yi=2,un=3;function Yt(e,t,n){if(e.state===un){if(t===1)throw n;return T}if(e.state===Yi)throw c("ValueError",`${e.kind==="coro"?"coroutine":"generator"} already executing`);if(e.it===null){if(t===0&&n!==null&&n!==void 0)throw c("TypeError","can't send non-None value to a just-started generator");if(t===1)throw e.state=un,n;e.it=e.start()}if(++b.depth>=b.recLimit)throw b.depth--,c("RecursionError","maximum recursion depth exceeded");e.state=Yi;const r=b.frame,s=b.line,i=b.globals;b.frame=e.env,b.globals=e.g;let o;try{o=t===1?e.it.throw(n):e.it.next(n)}catch(a){throw e.state=un,a instanceof le&&Gs(a)&&!(t===1&&a===n)?c("RuntimeError",`${e.kind==="coro"?"coroutine":"generator"} raised StopIteration`):a instanceof RangeError?Wt(a):a}finally{b.depth--,b.frame=r,b.line=s,b.globals=i,e.state===Yi&&(e.state=Ed)}return o.done?(e.state=un,e.ret=o.value,T):o.value}const xd=e=>Yt(e,0,null);function as(e){const t=c("StopIteration","");return e!=null&&(t.args=[e]),t}function kd(e,t){const n=Yt(e,0,t);if(n===T)throw as(e.ret);return n}function Nd(e,t){const n=Yt(e,1,t);if(n===T)throw as(e.ret);return n}function lu(e){if(e.state===au||e.state===un)return e.state=un,null;const t=tr(Sn(m.GeneratorExit,[]),b.line);try{Yt(e,1,t)}catch(n){if(n===t||n instanceof le&&(nt(n,m.GeneratorExit)||Gs(n)))return null;throw n}if(e.state!==un)throw c("RuntimeError","generator ignored GeneratorExit");return null}function*fu(e,t,n,r,s){const i=e.gens[t],o=t+1===e.gens.length,a=i.isAsync?Ie(r,"__aiter__",[],null):null,l=i.isAsync?null:te(r);for(;;){let u;if(a!==null)try{u=yield*ls(Ie(a,"__anext__",[],null))}catch(_){if(_ instanceof le&&nt(_,m.StopAsyncIteration))break;throw _}else if((u=l())===T)break;Se(),dt(i.target.y?yield*_n(i.target,n):i.target,u,n);let f=!0;for(const _ of i.ifs)if(!W(yield*me(_,n))){f=!1;break}if(f)if(!o)yield*fu(e,t+1,n,yield*me(e.gens[t+1].iter,n),s);else if(e.kind==="list")s.push(yield*me(e.elt,n));else if(e.kind==="set")En(s,yield*me(e.elt,n));else{const _=yield*me(e.elt,n);xe(s,_,yield*me(e.value,n))}}}function*Id(e,t){return(yield*kt(e.body,t))===ot?t.ret:null}function*Td(e,t,n){yield*uu(e,0,t,n)}function*uu(e,t,n,r){const s=e.gens[t],i=t+1===e.gens.length;e:for(let o=r();o!==T;o=r()){Se(),dt(s.target,o,n);for(const a of s.ifs)if(!W(v(a,n)))continue e;i?yield v(e.elt,n):yield*uu(e,t+1,n,te(v(e.gens[t+1].iter,n)))}}function*kt(e,t){for(let n=0;n<e.length;n++){const r=e[n],s=r.y?yield*Sd(r,t):Ot(r,t);if(s!==0)return s}return 0}const me=function*(e,t){return e.y?yield*Ma(e,t):v(e,t)},cn=function*(e,t){return e&&e.y?{k:"Val",v:yield*Ma(e,t)}:e};function*_n(e,t){if(!e.y)return e;const n=Object.assign({},e);if(e.items){n.items=[];for(const r of e.items)n.items.push(yield*_n(r,t))}else e.k==="Starred"?n.e=yield*_n(e.e,t):(n.obj={k:"Val",v:yield*me(e.obj,t)},e.idx&&(n.idx=yield*cn(e.idx,t)));return n}function*cu(e,t){const n=Object.assign({},e),r=function*(s,i){const o=[];for(const a of s)o.push(a[i]?Object.assign({},a,{[i]:yield*cn(a[i],t)}):a);return o};if(e.decorators){n.decorators=[];for(const s of e.decorators)n.decorators.push(yield*cn(s,t))}return e.params&&(n.params=Object.assign({},e.params,{args:yield*r(e.params.args,"def"),kwonly:yield*r(e.params.kwonly,"def")})),e.bases&&(n.bases=yield*r(e.bases,"e"),n.keywords=yield*r(e.keywords,"e")),n}function*Sd(e,t){switch(Se(),b.line=e.line,e.k){case"Expr":return yield*Ma(e.e,t),0;case"Assign":{const n=yield*me(e.value,t);for(const r of e.targets)dt(yield*_n(r,t),n,t);return 0}case"AnnAssign":if(e.value){const n=yield*me(e.value,t);dt(yield*_n(e.target,t),n,t)}return 0;case"AugAssign":{const n=yield*_n(e.target,t);if(n.k==="Name"){const i=$r(n,t);return _t(n,Tn(e.op,i,yield*me(e.value,t)),t),0}if(n.k==="Attr"){const i=v(n.obj,t),o=He(i,n.name);return Ys(i,n.name,Tn(e.op,o,yield*me(e.value,t))),0}const r=v(n.obj,t),s=v(n.idx,t);return yt(r,s,Tn(e.op,ke(r,s),yield*me(e.value,t))),0}case"Return":return t.ret=e.value?yield*me(e.value,t):null,ot;case"If":return W(yield*me(e.test,t))?yield*kt(e.body,t):yield*kt(e.orelse,t);case"While":for(;W(yield*me(e.test,t));){const n=yield*kt(e.body,t);if(n===Zn)return 0;if(n===ot)return ot;Se()}return yield*kt(e.orelse,t);case"For":{const n=yield*me(e.iter,t);if(e.isAsync){const s=Ie(n,"__aiter__",[],null);for(;;){let i;try{i=yield*ls(Ie(s,"__anext__",[],null))}catch(a){if(a instanceof le&&nt(a,m.StopAsyncIteration))break;throw a}dt(e.target.y?yield*_n(e.target,t):e.target,i,t);const o=yield*kt(e.body,t);if(o===Zn)return 0;if(o===ot)return ot}return yield*kt(e.orelse,t)}const r=te(n);for(let s=r();s!==T;s=r()){dt(e.target.y?yield*_n(e.target,t):e.target,s,t);const i=yield*kt(e.body,t);if(i===Zn)return 0;if(i===ot)return ot;Se()}return yield*kt(e.orelse,t)}case"Try":{let n=0,r=!1;try{let s=null;try{n=yield*kt(e.body,t)}catch(i){if(s=Wt(i),!s)throw r=!0,i}if(s){let i=null;for(const o of e.handlers)if(eu(o.type&&o.type.y?{type:yield*cn(o.type,t),line:o.line}:o,s,t)){i=o;break}if(!i)throw s;i.target&&_t(i.target,fn(s),t),b.excStack.push(s);try{n=yield*kt(i.body,t)}finally{b.excStack.splice(b.excStack.lastIndexOf(s),1)}}else n===0&&e.orelse.length&&(n=yield*kt(e.orelse,t))}catch(s){throw Wt(s)||(r=!0),s}finally{if(e.finalbody.length&&!r){const s=yield*kt(e.finalbody,t);if(s!==0)return s}}return n}case"With":return yield*_u(e,0,t);case"Match":{const n=yield*me(e.subject,t);for(const r of e.cases)if(Gt(r.pattern,n,t)&&(!r.guard||W(yield*me(r.guard,t))))return yield*kt(r.body,t);return 0}case"Raise":{const n=yield*cn(e.exc,t);throw Qf({exc:n,cause:yield*cn(e.cause,t),line:e.line},t)}case"Assert":{const n=yield*me(e.test,t);return W(n)?0:Ot(Object.assign({},e,{test:{k:"Val",v:!1},msg:yield*cn(e.msg,t)}),t)}case"Del":for(const n of e.targets)Ia(yield*_n(n,t),t);return 0;case"Def":case"Class":return Ot(yield*cu(e,t),t)}return Ot(e,t)}function*_u(e,t,n){if(t===e.items.length)return yield*kt(e.body,n);const r=e.items[t],s=yield*me(r.ctx,n),i=e.isAsync,o=Ki(s,i?"__aenter__":"__enter__"),a=Ki(s,i?"__aexit__":"__exit__");if(o===void 0||a===void 0)throw c("TypeError",`'${k(s)}' object does not support the ${i?"asynchronous ":""}context manager protocol`,e.line);let l=j(o,s,[]);i&&(l=yield*ls(l)),r.target&&dt(yield*_n(r.target,n),l,n);let u;try{u=yield*_u(e,t+1,n)}catch(_){const d=Wt(_);if(!d)throw _;const h=fn(d);let E=j(a,s,[h.cls,h,null]);if(i&&(E=yield*ls(E)),W(E))return 0;throw d}const f=j(a,s,[null,null,null]);return i&&(yield*ls(f)),u}function*Hi(e){if(!(e instanceof rt)){const r=te(e);for(let s=r();s!==T;s=r())yield s;return null}let t=0,n=null;for(;;){let r;try{r=Yt(e,t,n)}catch(s){throw s}if(r===T)return e.ret;try{n=yield r,t=0}catch(s){if(s instanceof le&&nt(s,m.GeneratorExit))throw lu(e),s;t=1,n=s}}}function*ls(e){if(e instanceof rt&&e.kind==="coro")return yield*Hi(e);if(e!==null&&typeof e=="object"&&e.cls){const t=q(e.cls,"__await__");if(t!==void 0)return yield*Hi(j(t,e,[]))}if(e instanceof rt&&e.isIterCoro)return yield*Hi(e);throw c("TypeError",`'${k(e)}' object can't be awaited`)}class $a{constructor(t){this.v=t}}function*Ad(e,t,n){for(;;){const r=Yt(e,t,n);if(r===T)throw c("StopAsyncIteration","");if(r instanceof $a)return r.v;try{n=yield r,t=0}catch(s){t=1,n=s}}}const Oa=(e,t,n,r)=>new rt(null,e.env,"coro",()=>Ad(e,t,n),r);function*$d(e){if(e.state===au||e.state===un)return e.state=un,null;let t=1,n=tr(Sn(m.GeneratorExit,[]),b.line);for(;;){let r;try{r=Yt(e,t,n)}catch(s){if(s instanceof le&&(nt(s,m.GeneratorExit)||nt(s,m.StopAsyncIteration)))return null;throw s}if(r===T)return null;if(r instanceof $a)throw c("RuntimeError","async generator ignored GeneratorExit");try{n=yield r,t=0}catch(s){t=1,n=s}}}function Od(e){switch(e.k){case"BinOp":return["l","r"];case"Unary":case"Starred":return["e"];case"Attr":return["obj"];case"Index":return["obj","idx"];case"NamedExpr":return["value"]}return null}function*Ma(e,t){switch(e.k){case"Yield":{const r=e.e?yield*me(e.e,t):null;return yield t.f!==null&&t.f.node.isAsync?new $a(r):r}case"YieldFrom":{const r=yield*me(e.e,t);if(r instanceof rt&&r.kind==="coro")throw c("TypeError","cannot 'yield from' a coroutine object in a non-coroutine generator");return yield*Hi((r instanceof rt,r))}case"Await":return yield*ls(yield*me(e.e,t));case"BoolOp":{const r=yield*me(e.l,t);return e.op==="and"?W(r)?yield*me(e.r,t):r:W(r)?r:yield*me(e.r,t)}case"IfExp":return W(yield*me(e.test,t))?yield*me(e.body,t):yield*me(e.orelse,t);case"Compare":{let r=yield*me(e.first,t);for(let s=0;s<e.ops.length;s++){const i=yield*me(e.rest[s],t);if(!wr(e.ops[s],r,i))return!1;r=i}return!0}case"List":case"Tuple":case"Set":{const r=[];for(const s of e.items)if(s.k==="Starred")for(const i of Kn(yield*me(s.e,t)))r.push(i);else r.push(yield*me(s,t));return e.k==="List"?r:e.k==="Tuple"?new x(r):pf(r,!1)}case"Dict":{const r=new M;for(let s=0;s<e.keys.length;s++){if(e.keys[s]===null){vt(r,yield*me(e.vals[s],t));continue}const i=yield*me(e.keys[s],t);xe(r,i,yield*me(e.vals[s],t))}return r}case"Call":{const r=e.fn;let s;r.k==="Attr"?s=He(yield*me(r.obj,t),r.name):s=yield*me(r,t);const i=[];for(const a of e.args){const l=yield*me(a.e,t);if(a.star)for(const u of Bi(l))i.push(u);else i.push(l)}let o=null;for(const a of e.kwargs){const l=yield*me(a.e,t);if(o||(o=new ne),a.name!==null)o[a.name]=l;else{const u=new M;vt(u,l);for(const[f,_]of u.m.values())o[f]=_}}return P(s,i,o)}case"Comp":{const r=yield*me(e.gens[0].iter,t);if(e.kind==="gen")return v(Object.assign({},e,{gens:[Object.assign({},e.gens[0],{iter:{k:"Val",v:r}}),...e.gens.slice(1)]}),t);const s=Ut(new ne,t.isClass?t.parent:t,!1,null),i=e.kind==="list"?[]:e.kind==="set"?new U(!1):new M;return yield*fu(e,0,s,r,i),i}case"FStr":return yield*Hf(e.parts,t);case"Lambda":return v(yield*cu(e,t),t);case"Slice":{const[r,s,i]=[yield*cn(e.lo,t),yield*cn(e.hi,t),yield*cn(e.step,t)];return v(Object.assign({},e,{lo:r,hi:s,step:i}),t)}}const n=Od(e);if(n){const r=Object.assign({},e);for(const s of n)r[s]={k:"Val",v:yield*me(e[s],t)};return v(r,t)}throw c("SyntaxError","'yield' can't be used in this part of an expression in this game",e.line)}function Re(e,t){const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r].d[t];if(s!==void 0)return s}}function q(e,t){if(!e.user)return;const n=e.mro;for(let r=0;r<n.length;r++){const s=n[r],i=s.d[t];if(i!==void 0){if(s.user)return i;if(i!==null&&s!==m.object)return}}}function ge(e,t){if(e===t)return!0;if(t instanceof x)return t.items.some(n=>ge(e,n));if(t instanceof Mt)return t.args.some(n=>ge(e,n===null?m.NoneType:n));if(t instanceof K&&t.subhook){const n=t.subhook(e);if(n!==void 0)return n}return e.mro.includes(t)}const du=(e,t)=>ge(Ne(e),t);function Ht(e){const t=e.bases.map(r=>r.mro.slice()).concat([e.bases.slice()]),n=[e];for(;;){const r=t.filter(i=>i.length);if(!r.length)return n;let s=null;for(const i of r){const o=i[0];if(!r.some(a=>a.indexOf(o)>0)){s=o;break}}if(!s)throw c("TypeError",`Cannot create a consistent method resolution order (MRO) for bases ${e.bases.map(i=>i.name).join(", ")}`);n.push(s);for(const i of r)i[0]===s&&i.shift()}}function pu(e){let t="object";for(const n of e)if(n.layout!=="object"){if(t!=="object"&&t!==n.layout&&!(t==="exc"&&n.layout==="exc"))throw c("TypeError","multiple bases have instance lay-out conflict");t=n.layout}return t}function Md(e,t){const n=e.decorators.map(g=>v(g,t)),r=e.tparams?Dl(e.tparams,t.isClass?t.parent:t,e.line):null,s=r||t,i=[];for(const g of e.bases)g.star?i.push(...Kn(v(g.e,s))):i.push(v(g.e,s));const o=new ne;for(const g of e.keywords)if(g.name===null){const y=new M;vt(y,v(g.e,s));for(const[I,C]of y.m.values())o[I]=C}else o[g.name]=v(g.e,s);const a=new ne;a.__module__=b.globals.__name__!==void 0?b.globals.__name__:"__main__",a.__qualname__=t.isClass?t.vars.__qualname__+"."+e.name:t.f?t.f.qualname+".<locals>."+e.name:e.name,e.doc!==null&&e.doc!==void 0&&(a.__doc__=e.doc);const l=Ut(a,r||(t.isClass?t.parent:t),!0,null);l.ann=null;const u=mu(i);let f=o.metaclass;if(delete o.metaclass,f===void 0)for(const g of u)g.meta&&g.meta.user&&(f===void 0||ge(g.meta,f))&&(f=g.meta);const _=b.line;let d=null;if(f instanceof K&&f.user&&Re(f,"__prepare__")!==m.type.d.__prepare__){if(d=P(Eu(f,"__prepare__"),[e.name,new x(i)],Jt(o)?o:null),!(d instanceof M))throw c("TypeError",`${f.name}.__prepare__() must return a mapping, not ${k(d)}`);for(const g in a)yt(d,g,a[g]);for(const[g,y]of d.m.values())typeof g=="string"&&a[g]===void 0&&(a[g]=y)}l.map=d;const h=b.frame,E=b.body;b.frame=l;try{pt(e.body,l)}finally{b.frame=h}b.line=_,l.map=null,l.qual=a.__qualname__;let p;if(f!==void 0&&!(f instanceof K&&!f.user)){b.body=l;try{p=P(f,[e.name,new x(i),d!==null?d:fs(a)],Jt(o)?o:null)}finally{b.body=E}p instanceof K&&!l.cls&&(l.cls=p)}else p=hu(e.name,u,a,f instanceof K&&f!==m.type?f:null,o,l);r&&p instanceof K&&(p.tparams=r.tparams,p.generic=!0);for(let g=n.length-1;g>=0;g--)p=P(n[g],[p],null);_t(e.target,p,t)}function mu(e){const t=[];for(const n of e)if(n instanceof K)t.push(n);else if(n instanceof ft&&n.origin instanceof K)t.push(n.origin);else if(n!==null&&typeof n=="object"&&n.mroEntry)t.push(n.mroEntry);else throw c("TypeError",`bases must be types, not ${k(n)}`);return t}function hu(e,t,n,r,s,i){t.length||(t=[m.object]);for(const l of t)if(l.final)throw c("TypeError",`type '${l.name}' is not an acceptable base type`);if(!r)for(const l of t){const u=l.meta;u&&(!r||ge(u,r))&&(r=u)}const o=new K(e,t,n,r&&r!==m.type?r:null);o.module=n.__module__||"__main__",o.qualname=n.__qualname__||e,delete n.__qualname__,o.user=!0;for(const l of t)l.user&&(l.subs||(l.subs=[])).push(o);if(o.mro=Ht(o),o.layout=pu(t),pr(n,"__slots__")){const l=n.__slots__,u=typeof l=="string"?[l]:ee(l).map(d=>ue(d)),f=new Set(u);let _=!1;for(const d of o.mro.slice(1))if(d.user)if(d.slots)for(const h of d.slots)f.add(h);else _=!0;_||(o.slots=f)}n.__doc__!==void 0&&(o.doc=n.__doc__),o.ann=i?i.ann:null,i&&(i.cls=o),n.__new__ instanceof ve&&(n.__new__=new Tt(n.__new__));for(const l of["__init_subclass__","__class_getitem__"])n[l]instanceof ve&&(n[l]=new We(n[l]));pr(n,"__eq__")&&!pr(n,"__hash__")&&(n.__hash__=null);for(const l in n){const u=n[l];u instanceof bt&&u.name===null&&(u.name=l)}o.ga=!!q(o,"__getattribute__")||!!q(o,"__getattr__"),t.some(l=>l.seqMatch)&&(o.seqMatch=!0);for(const l of t)l.onSubclass&&l.onSubclass(o);for(const l in n){const u=n[l];if(u!==null&&typeof u=="object"&&u.cls){const f=q(u.cls,"__set_name__");f!==void 0&&j(f,u,[o,l])}}const a=gu(o,o,"__init_subclass__");if(a!==void 0&&a!==m.object.d.__init_subclass__)P(a instanceof We?new it(o,a.f):a,[],Jt(s)?s:null);else if(Jt(s))throw c("TypeError",`${e}.__init_subclass__() takes no keyword arguments`);return o}const Jt=e=>{for(const t in e)return!0;return!1};function fs(e){const t=new M;for(const n in e)e[n]!==void 0&&xe(t,n,e[n]);return t}function Cd(e,t,n){if(e.meta&&e.meta.user){const r=q(e.meta,"__call__");if(r!==void 0)return j(r,e,t,n)}return ac(e,t,n)}function gu(e,t,n){const r=t.mro;let s=r.indexOf(e);for(s++;s>0&&s<r.length;s++){const i=r[s].d[n];if(i!==void 0)return i}}function vd(e){if(e.length>2)throw c("TypeError",`super() expected at most 2 arguments, got ${e.length}`);if(e.length>=1){const o=e[0],a=e.length>1?e[1]:null;if(!(o instanceof K))throw c("TypeError",`super() argument 1 must be a type, not ${k(o)}`);return new xi(o,a)}let t=b.frame;for(;t&&!t.f;)t=t.parent;const n=t?t.f.P:null,r=n===null?null:n.args.length?n.args[0].name:n.vararg;let s=r?t.vars[r]:void 0;if(s instanceof x&&!n.args.length&&(s=s.items[0]),s===void 0)throw c("RuntimeError","super(): no arguments");const i=Wf(t);if(i===null)throw c("RuntimeError","super(): __class__ cell not found");if(!i.cls)throw c("RuntimeError","super(): empty __class__ cell");return new xi(i.cls,s)}function qd(e,t){const n=e.obj,r=n instanceof K&&ge(n,e.start),s=r?n:Ne(n),i=gu(e.start,s,t);if(i===void 0){if(t==="__class__")return m.super;throw c("AttributeError",`'super' object has no attribute '${t}'`)}return r?i instanceof We?new it(n,i.f):i instanceof Tt?i.f:i:nr(i,n,s)}function yu(e){return e instanceof bt?!0:e!==null&&typeof e=="object"&&e.cls&&e.cls.user?q(e.cls,"__set__")!==void 0||q(e.cls,"__delete__")!==void 0:!1}function nr(e,t,n){if(e instanceof ve)return new it(t,e);if(e instanceof Ee)return e.meth||e.bind?new it(t,e):e;if(e instanceof bt){if(e.fget===null)throw c("AttributeError",`property '${e.name}' of '${n.name}' object has no getter`);return P(e.fget,[t],null)}if(e instanceof Tt)return e.f;if(e instanceof We)return new it(n,e.f);if(e!==null&&typeof e=="object"&&e.cls&&e.cls.user){const r=q(e.cls,"__get__");if(r!==void 0)return j(r,e,[t,n])}return e}function Ji(e,t,n){const r=c("AttributeError",`${e} has no attribute '${n}'`),s=b.frame;return r.about={name:n,obj:t},r.hint=()=>Vf(t,n,s),r}const Ks=(e,t)=>Ji(`'${k(e)}' object`,e,t);function wu(e,t){const n=e.cls;if(n.ga){const o=q(n,"__getattribute__");if(o!==void 0)try{return j(o,e,[t])}catch(a){const l=q(n,"__getattr__");if(l!==void 0&&a instanceof le&&nt(a,m.AttributeError))return j(l,e,[t]);throw a}}const r=Re(n,t);if(r!=null&&yu(r))return nr(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return nr(r,e,n);const i=bu(e,t);if(i!==void 0)return i;if(n.ga){const o=q(n,"__getattr__");if(o!==void 0)return j(o,e,[t])}throw Ks(e,t)}function Fd(e,t){const n=Ne(e),r=Re(n,t);if(r!=null&&yu(r))return nr(r,e,n);const s=e.d;if(s!=null){const o=s[t];if(o!==void 0)return o}if(r!==void 0)return nr(r,e,n);const i=bu(e,t);if(i!==void 0)return i;throw Ks(e,t)}function bu(e,t){switch(t){case"__class__":return e.cls;case"__dict__":return Ca(e);case"__doc__":return e.cls.doc;case"__module__":if(e.cls.module==="builtins")break;return e.cls.module;case"real":case"imag":case"numerator":case"denominator":if(e.cls.layout!=="object"){const n=se(e);if(we(n)||n instanceof L)return Iu(n,t)}}if(e.cls.layout==="exc"){switch(t){case"args":return e.args;case"__cause__":return e.cause===void 0?null:e.cause;case"__context__":return e.context===void 0?null:e.context;case"__traceback__":return null;case"__suppress_context__":return!!e.cause;case"__notes__":if(e.notes)return e.notes;break}if(t==="value"&&ge(e.cls,m.StopIteration))return e.args.items.length?e.args.items[0]:null;if(t==="code"&&ge(e.cls,m.SystemExit))return e.args.items.length===1?e.args.items[0]:e.args.items.length?e.args:null;const n=Xf(e.cls);if(n!==null&&n.includes(t))return e.about&&e.about[t]!==void 0?e.about[t]:null;if(t==="msg"&&ge(e.cls,m.ImportError))return e.args.items.length===1?e.args.items[0]:null}}function Ca(e){return(e.d===null||e.d===void 0)&&(e.d=new ne),en(e.d)}function Dd(e,t){if(!(t instanceof M))throw c("TypeError",`__dict__ must be set to a dictionary, not a '${k(t)}'`);if(!(t.m instanceof Fo)){const n=t.m;t.ns=new ne,t.m=new Fo(t.ns);for(const[r,s]of n)t.m.set(r,s);t.m.hc=n.hc}e.d=t.m.ns}function He(e,t){if(e instanceof fe)return wu(e,t);if(e instanceof Xe){const r=e.attrs[t];if(r!==void 0)return r;if(t==="__name__")return e.name;if(t==="__dict__")return en(e.attrs);if(t==="__doc__")return null;if(t==="__class__")return m.module;throw Ji(`module '${e.name}'`,e,t)}if(e instanceof K)return Eu(e,t);if(e!==null&&typeof e=="object"&&e.cls)return wu(e,t);const n=lo(e);if(n!==null){const r=n[t];if(r!==void 0)return new tn(e,t,r.length<3?s=>r(e,s,H):(s,i)=>r(e,s,i||H))}return e instanceof xi?qd(e,t):Iu(e,t)}function Eu(e,t){const n=Re(e,t);if(n!==void 0){if(n instanceof Tt)return n.f;if(n instanceof We)return new it(e,n.f);if(n!==null&&typeof n=="object"&&n.cls&&n.cls.user){const s=q(n.cls,"__get__");if(s!==void 0)return j(s,n,[null,e])}return n}switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__module__":return e.module;case"__mro__":return new x(e.mro.slice());case"__bases__":return new x(e.bases.slice());case"__base__":return e.bases.length?e.bases[0]:null;case"__dict__":return dl(en(e.d));case"__doc__":return e.doc;case"__class__":return Ne(e);case"__annotations__":return xu(e);case"__type_params__":return e.tparams||new x([]);case"mro":return new Ee("mro",()=>e.mro.slice());case"__subclasses__":return new Ee("__subclasses__",()=>(e.subs||[]).slice());case"__members__":if(e.members)return e.members();break}const r=Re(e.meta||m.type,t);if(r!==void 0)return nr(r,e,e.meta||m.type);throw Ji(`type object '${e.name}'`,e,t)}function xu(e){const t=new M;for(const n of e.mro.slice().reverse())if(!(n!==e||!n.ann))for(const r of n.ann){let s;try{s=v(r.node,Ut(n.d,null,!0,null))}catch{s=r.node.k==="Name"?r.node.id:"?"}xe(t,r.name,s)}return t}function Ys(e,t,n){if(e instanceof fe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof K)){const r=e.cls.user?q(e.cls,"__setattr__"):void 0;if(r!==void 0){j(r,e,[t,n]);return}Nu(e,t,n);return}if(e instanceof K){const r=e.cls!==null?q(e.cls,"__setattr__"):void 0;r!==void 0?j(r,e,[t,n]):ku(e,t,n);return}if(e instanceof ve){if(/^__(qual)?name__$/.test(t)&&typeof n!="string")throw c("TypeError",`${t} must be set to a string object`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:t==="__defaults__"?e.defaults=n===null?[]:Kn(n).slice():(e.d||(e.d=new ne))[t]=n;return}if(e instanceof Xe){e.attrs[t]=n;return}if(e instanceof Ee&&e.d){e.d[t]=n;return}throw us(e,t)}const Rd=/^(range|slice|complex|re\.Pattern\.(pattern|flags|groups)|re\.Match\.(string|re|pos|endpos)|datetime\.timedelta\..*)\b/;function us(e,t,n){const r=k(e);let s;try{s=He(e,t)}catch(a){if(!(a instanceof le))throw a;return c("AttributeError",`'${r}' object has no attribute '${t}' and no __dict__ for setting new attributes`)}const i=e!==null&&typeof e=="object"&&e.cls instanceof K&&e.cls.user?Re(e.cls,t):void 0,o=i instanceof bt;return!o&&r!=="builtin_function_or_method"&&(i!==void 0||t.startsWith("__")||s instanceof tn||s instanceof Ee||s instanceof it)?c("AttributeError",`'${r}' object attribute '${t}' is read-only`):o&&e instanceof x?c("AttributeError",`can't ${n?"delete":"set"} attribute`):Rd.test(`${r}.${t}`)?c("AttributeError","readonly attribute"):c("AttributeError",`attribute '${t}' of '${r==="bool"?"int":r}' objects is not writable`)}function ku(e,t,n){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.name}'`);if(/^__(qual)?name__$/.test(t)&&typeof n!="string")throw c("TypeError",`can only assign string to ${e.name}.${t}, not '${k(n)}'`);t==="__name__"?e.name=n:t==="__qualname__"?e.qualname=n:t==="__doc__"?e.doc=n:e.d[t]=n,(t==="__getattr__"||t==="__getattribute__")&&(e.ga=!0)}function Nu(e,t,n){if(e instanceof K){ku(e,t,n);return}const r=e.cls,s=Re(r,t);if(s instanceof bt){if(s.fset===null)throw s.fget instanceof Ee||r.tp?us(e,t):c("AttributeError",`property '${s.name}' of '${r.name}' object has no setter`);P(s.fset,[e,n],null);return}if(s!==null&&typeof s=="object"&&s!==void 0&&s.cls&&s.cls.user){const i=q(s.cls,"__set__");if(i!==void 0){j(i,s,[e,n]);return}}if(r.layout==="exc"){if(t==="args"){e.args=new x(ee(n));return}if(t==="__cause__"){e.cause=n;return}if(t==="__context__"){e.context=n;return}if(t==="__traceback__"||t==="__suppress_context__")return}if(t==="__class__"){if(!(n instanceof K))throw c("TypeError","__class__ must be set to a class");e.cls=n;return}if(t==="__dict__"&&!r.slots){Dd(e,n);return}if(r===m.object||r.slots&&!r.slots.has(t)&&!r.slots.has("__dict__"))throw us(e,t);(e.d===null||e.d===void 0)&&(e.d=new ne),e.d[t]=n}function va(e,t){if(e instanceof fe||e!==null&&typeof e=="object"&&e.cls&&!(e instanceof K)){const n=e.cls.user?q(e.cls,"__delattr__"):void 0;if(n!==void 0){j(n,e,[t]);return}qa(e,t);return}if(e instanceof K){const n=e.cls!==null?q(e.cls,"__delattr__"):void 0;n!==void 0?j(n,e,[t]):qa(e,t);return}if(e instanceof ve&&e.d&&e.d[t]!==void 0){delete e.d[t];return}if(e instanceof ve&&t==="__doc__"){e.doc=null;return}if(e instanceof ve&&/^__(qual)?name__$/.test(t))throw c("TypeError",`${t} must be set to a string object`);if(e instanceof Xe&&e.attrs[t]!==void 0){delete e.attrs[t];return}throw e instanceof ve||e instanceof Xe?Ks(e,t):us(e,t)}function qa(e,t){if(e instanceof K){if(!e.user)throw c("TypeError",`cannot set '${t}' attribute of immutable type '${e.tp||e.name}'`);if(/^__(name|qualname|doc)__$/.test(t))throw c("TypeError",`cannot delete '${t}' attribute of immutable type '${e.name}'`);if(e.d[t]===void 0)throw Ji(`type object '${e.name}'`,e,t);delete e.d[t];return}const n=Re(e.cls,t);if(n instanceof bt){if(n.fdel===null)throw n.fget instanceof Ee||e.cls.tp?us(e,t,!0):c("AttributeError",`property '${n.name}' of '${e.cls.name}' object has no deleter`);P(n.fdel,[e],null);return}if(!e.d||e.d[t]===void 0)throw e.cls===m.object||e.cls.slots&&!e.cls.slots.has(t)&&!e.cls.slots.has("__dict__")?us(e,t):Ks(e,t);delete e.d[t]}function An(e,t){try{return He(e,t),!0}catch(n){if(n instanceof le&&nt(n,m.AttributeError))return!1;throw n}}function Iu(e,t){if(t==="__class__")return Ne(e);if(typeof e=="bigint"||typeof e=="boolean")switch(t){case"real":case"numerator":return J(e);case"imag":return 0n;case"denominator":return 1n}else if(typeof e=="number"){if(t==="real")return e;if(t==="imag")return 0}else if(e instanceof L){if(t==="real")return e.re;if(t==="imag")return e.im}else if(e instanceof Ae||e instanceof $e){if(t==="start"||t==="stop"||t==="step")return e[t]}else if(e instanceof ve){switch(t){case"__name__":return e.name;case"__qualname__":return e.qualname;case"__doc__":return e.doc;case"__module__":return e.g&&e.g.__name__!==void 0?e.g.__name__:"__main__";case"__globals__":return en(e.g||b.globals);case"__wrapped__":if(e.d&&e.d.__wrapped__!==void 0)return e.d.__wrapped__;break;case"__defaults__":return e.defaults.length?new x(e.defaults.slice()):null;case"__kwdefaults__":return e.kwdefaults?fs(e.kwdefaults):null;case"__dict__":return Ca(e);case"__annotations__":if(e.d&&e.d.__annotations__!==void 0)return e.d.__annotations__;if(!e.annDict){const r=new M;if(e.annP)for(const s of e.annP)xe(r,s.name,v(s.e,e.annEnv));e.annDict=r}return e.annDict;case"__closure__":return null;case"__type_params__":return e.tparams||new x([]);case"__code__":return new Xe("code",Object.assign(new ne,{co_name:e.name,co_argcount:BigInt(e.P.args.length),co_varnames:new x(ha(e.P))}));case"__get__":return new Ee("__get__",r=>r[0]===null?e:new it(r[0],e));case"__call__":return new Ee("__call__",(r,s)=>Kt(e,r,s))}if(e.d){const r=e.d[t];if(r!==void 0)return r}}else if(e instanceof Ee){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__doc__")return null;if(t==="__module__")return"builtins";if(t==="__self__")return null;if(t==="__call__")return e;if(e.d){const r=e.d[t];if(r!==void 0)return r}}else{if(e instanceof it)return t==="__self__"?e.self:t==="__func__"?e.f:t==="__call__"?e:He(e.f,t);if(e instanceof tn){if(t==="__self__")return e.self;if(t==="__name__"||t==="__qualname__")return e.name;if(t==="__module__")return null;if(t==="__call__")return e}else if(e instanceof bt){if(t==="fget"||t==="fset"||t==="fdel")return e[t];if(t==="__doc__")return e.doc;if(t==="__isabstractmethod__")return[e.fget,e.fset,e.fdel].some(r=>r!==null&&An(r,t)&&W(He(r,t)));if(t==="getter"||t==="setter"||t==="deleter")return new Ee(t,r=>new bt(t==="getter"?r[0]:e.fget,t==="setter"?r[0]:e.fset,t==="deleter"?r[0]:e.fdel,e.doc))}else if(e instanceof Tt||e instanceof We){if(t==="__func__"||t==="__wrapped__")return e.f;if(t==="__isabstractmethod__")return An(e.f,t)&&W(He(e.f,t))}else if(e instanceof rt){if(t==="__name__"||t==="__qualname__")return e.name;if(t==="gi_running"||t==="cr_running")return e.state===Yi;if(t==="gi_frame"||t==="cr_frame")return e.state===un?null:Os}else{if(e instanceof ft)return t==="__origin__"?e.origin:t==="__args__"?new x(e.args):He(e.origin,t);if(e instanceof Mt&&t==="__args__")return new x(e.args)}}if(t==="__doc__")return null;const n=Fa(e,t);if(n!==null)return n;throw Ks(e,t)}const Tu=new Map;function Su(e,t){if(e!==m.object&&Su(m.object,t))return!0;for(const n of e.mro){if(n.user)continue;let r=Tu.get(n.tp||n.name);if(r===void 0&&Tu.set(n.tp||n.name,r=new Set((ms[n.name]!==void 0?ms[n.name]:n.iter?"iter next"+(/_iterator$/.test(n.name)?" length_hint":""):"").split(" "))),r.has(t))return!0}return!1}const Au=Object.create(null);for(const[e,t,n]of[["abs bool bytes ceil complex dir float floor hash index int invert iter len neg next pos repr reversed sizeof str trunc",0,0],["round",0,1],["add and delattr delitem div divmod eq floordiv format ge getattribute getitem contains gt iadd iand imul instancecheck ior isub ixor le lshift lt matmul mod mul ne or radd rand rdivmod rfloordiv rlshift rmatmul rmod rmul ror rrshift rshift rsub rtruediv rxor sub subclasscheck truediv xor",1,1],["pow rpow get",1,2],["setattr setitem set",2,2]])for(const r of e.split(" "))Au[`__${r}__`]=[t,n];function $u(e,t){const n=Au[e];if(n===void 0||t>=n[0]&&t<=n[1])return;const r=t<n[0]?n[0]:n[1];throw c("TypeError",`expected ${n[0]===n[1]?"":t<n[0]?"at least ":"at most "}${r} argument${r===1?"":"s"}, got ${t}`)}function Fa(e,t){if(!/^__[a-z_]+__$/.test(t)||!Su(Ne(e),t.slice(2,-2)))return null;const n=/^__(r?)(add|sub|mul|truediv|floordiv|mod|pow|and|or|xor|lshift|rshift|matmul)__$/.exec(t),r={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and:"&",or:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"},s=o=>new tn(e,t,a=>($u(t,a.length),o(a)));if(n){const o=r[n[2]],a=pe(e)?pe:we(e)?we:e instanceof L?u=>we(u)||u instanceof L:null,l=typeof e=="string"||Array.isArray(e)||e instanceof x||e instanceof O;return s(u=>{if(a!==null&&!a(se(u[0])))return ie;if(l&&o==="*"&&Te(u[0])===null)throw c("TypeError",`'${k(u[0])}' object cannot be interpreted as an integer`);try{return n[1]?tt(o,u[0],e):tt(o,e,u[0])}catch(f){if(!l&&f instanceof le&&f.pyType==="TypeError")return ie;throw f}})}const i={__eq__:"==",__ne__:"!=",__lt__:"<",__le__:"<=",__gt__:">",__ge__:">="}[t];if(i==="=="||i==="!=")return s(o=>{const a=se(o[0]),l=typeof e=="boolean"?m.int:Ne(e);return(typeof e=="number"?we(a):e instanceof L?we(a)||a instanceof L:l===m.int?pe(a):e instanceof U||e instanceof Ge&&e.kind!=="values"?hr(a)!==null:ms[l.name]!==void 0&&l.name!=="NoneType"?Ne(a)===l:e===a)?wr(i,e,a):ie});if(i)return s(o=>{try{return wr(i,e,o[0])}catch(a){if(a instanceof le&&a.pyType==="TypeError")return ie;throw a}});switch(t){case"__len__":return s(()=>It(e));case"__str__":return s(()=>ue(e));case"__repr__":return s(()=>Z(e));case"__hash__":return s(()=>Vn(e));case"__bool__":return s(()=>W(e));case"__iter__":return s(()=>Da(e));case"__next__":if(e instanceof qe||e instanceof rt)return s(()=>Mu(e,void 0));break;case"__contains__":return s(o=>zn(e,o[0]));case"__getitem__":return s(o=>ke(e,o[0]));case"__setitem__":return s(o=>(yt(e,o[0],o[1]),null));case"__delitem__":return s(o=>(Zt(e,o[0]),null));case"__neg__":return s(()=>Bn("-",e));case"__pos__":return s(()=>Bn("+",e));case"__abs__":return s(()=>P(Je.abs,[e],null));case"__int__":return s(()=>P(m.int,[e],null));case"__float__":return s(()=>P(m.float,[e],null));case"__index__":if(pe(e))return s(()=>J(e));break;case"__format__":return s(o=>sr(e,Qs(o[0])));case"__sizeof__":return s(()=>64n);case"__invert__":if(pe(e))return s(()=>Bn("~",e));break;case"__complex__":return s(()=>e);case"__get__":return s(o=>o[0]===null?e:nr(e,o[0],o.length>1?o[1]:Ne(o[0])));case"__set__":if(e instanceof bt)return s(o=>{if(e.fset===null)throw c("AttributeError",`property '${e.name}' of '${k(o[0])}' object has no setter`);return P(e.fset,[o[0],o[1]],null),null});break;case"__delete__":if(e instanceof bt)return s(o=>{if(e.fdel===null)throw c("AttributeError",`property '${e.name}' of '${k(o[0])}' object has no deleter`);return P(e.fdel,[o[0]],null),null});break;case"__iadd__":case"__imul__":case"__ior__":case"__iand__":case"__isub__":case"__ixor__":return s(o=>Tn({a:"+",m:"*",o:"|",s:"-",x:"^"}[t==="__iand__"?"":t[3]]||"&",e,o[0]));case"__divmod__":case"__rdivmod__":if(we(e))return s(o=>we(se(o[0]))?P(Je.divmod,t==="__divmod__"?[e,o[0]]:[o[0],e],null):ie);break;case"__round__":if(we(e))return s(o=>P(Je.round,[e,...o],null));break;case"__trunc__":if(we(e))return s(()=>uo(e));break;case"__floor__":case"__ceil__":if(we(e))return s(()=>pe(e)?J(e):uo(t==="__floor__"?Math.floor(e):Math.ceil(e)));break;case"__init__":return s(()=>null);case"__reversed__":return s(()=>P(m.reversed,[e],null))}return null}function Da(e){if(e instanceof qe||e instanceof rt)return e;if(_e(e)&&q(e.cls,"__next__")!==void 0&&q(e.cls,"__iter__")!==void 0){const t=j(q(e.cls,"__iter__"),e,[]);if(t!==null&&typeof t=="object"&&t.cls)return t}return new qe(te(e),Ou(e))}function Ou(e){return typeof e=="string"?"str_ascii_iterator":Array.isArray(e)?"list_iterator":e instanceof x?"tuple_iterator":e instanceof Ae?"range_iterator":e instanceof M?"dict_keyiterator":e instanceof U?"set_iterator":e instanceof O?"bytes_iterator":e instanceof Ge?e.kind==="items"?"dict_itemiterator":e.kind==="values"?"dict_valueiterator":"dict_keyiterator":"iterator"}function Mu(e,t){let n;if(e instanceof qe)n=e.next();else if(e instanceof rt)n=Yt(e,0,null);else if(_e(e)){const r=q(e.cls,"__next__");if(r===void 0)throw c("TypeError",`'${k(e)}' object is not an iterator`);if(t===void 0)return j(r,e,[]);try{return j(r,e,[])}catch(s){if(s instanceof le&&Gs(s))return t;throw s}}else throw c("TypeError",`'${k(e)}' object is not an iterator`);if(n===T){if(t!==void 0)return t;throw as(e instanceof rt?e.ret:null)}return n}function Te(e){if(typeof e=="bigint")return e;if(typeof e=="boolean")return e?1n:0n;if(e instanceof be&&pe(e.v))return J(e.v);if(_e(e)){const t=q(e.cls,"__index__");if(t!==void 0){const n=j(t,e,[]);if(pe(n))return J(n)}}return null}function Nt(e,t,n){const r=typeof e=="bigint"?e:Te(e);if(r===null)throw c("TypeError",n==="string"?`string indices must be integers, not '${k(e)}'`:`${n==="list assignment"?"list":n} indices must be integers or slices, not ${k(e)}`);let s=Number(r);if(s<0&&(s+=t),!(s>=0&&s<t))throw Zi(e,r,n);return s}const cs=e=>e>=9223372036854775808n||e<-9223372036854775808n;function Zi(e,t,n){return c("IndexError",cs(t)?`cannot fit '${k(e)}' into an index-sized integer`:n==="byte"?"index out of range":`${n} index out of range`)}function qt(e){const t=c("KeyError",Z(e));return t.args=[e],t}function ke(e,t){if(Array.isArray(e)&&!e.cls){if(typeof t=="bigint"){let n=Number(t);if(n<0&&(n+=e.length),n>=0&&n<e.length)return e[n];throw Zi(t,t,"list")}return t instanceof $e?dn(e,t.start,t.stop,t.step):e[Nt(t,e.length,"list")]}if(e instanceof M&&!e.cls){const n=ht(e,t);if(n!==void 0)return n;throw qt(t)}if(typeof e=="string"){if(t instanceof $e)return dn(e,t.start,t.stop,t.step);const n=yn(e);return n?n[Nt(t,n.length,"string")]:e[Nt(t,e.length,"string")]}return Ld(e,t)}function Ld(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=q(e.cls,"__getitem__");if(n!==void 0)return j(n,e,[t]);if(e instanceof be&&typeof e.v=="string")return ke(e.v,t);if(e instanceof M){const r=ht(e,t);if(r!==void 0)return r;const s=q(e.cls,"__missing__");if(s!==void 0)return j(s,e,[t]);throw qt(t)}if(Array.isArray(e))return t instanceof $e?dn(e,t.start,t.stop,t.step):e[Nt(t,e.length,"list")]}if(e instanceof x)return t instanceof $e?dn(e,t.start,t.stop,t.step):e.items[Nt(t,e.items.length,"tuple")];if(e instanceof Ae){if(t instanceof $e)return dn(e,t.start,t.stop,t.step);let n=Te(t);if(n===null)throw c("TypeError",`range indices must be integers or slices, not ${k(t)}`);if(n<0n&&(n+=e.length),n<0n||n>=e.length)throw c("IndexError","range object index out of range");return e.start+e.step*n}if(e instanceof O)return t instanceof $e?dn(e,t.start,t.stop,t.step):BigInt(e.a[Nt(t,e.a.length,e.mut?"bytearray":"byte")]);if(e instanceof K){const n=Re(e,"__class_getitem__");if(n!==void 0)return P(n instanceof We?new it(e,n.f):n,[t],null);if(!e.user||e.generic)return new ft(e,t instanceof x?t.items:[t]);throw c("TypeError",`type '${e.name}' is not subscriptable`)}if(e instanceof ft)return new ft(e.origin,t instanceof x?t.items:[t]);if(e instanceof Ge)throw c("TypeError",`'${k(e)}' object is not subscriptable`);if(e instanceof Ee&&e.getitem)return e.getitem(t);throw c("TypeError",`'${k(e)}' object is not subscriptable`)}function yt(e,t,n){if(Array.isArray(e)&&!e.cls){if(t instanceof $e){Js(e,t.start,t.stop,t.step,n);return}e[Nt(t,e.length,"list assignment")]=n;return}if(e instanceof M&&!e.cls){xe(e,t,n);return}if(e!==null&&typeof e=="object"&&e.cls){const r=q(e.cls,"__setitem__");if(r!==void 0){j(r,e,[t,n]);return}if(e instanceof M&&e.cls!==m.mappingproxy){xe(e,t,n);return}if(Array.isArray(e)){t instanceof $e?Js(e,t.start,t.stop,t.step,n):e[Nt(t,e.length,"list assignment")]=n;return}}if(e instanceof O&&e.mut){if(t instanceof $e){Js(e,t.start,t.stop,t.step,n);return}const r=Te(t),s=Te(n);if((r===null||cs(r))&&Nt(t,e.a.length,"bytearray"),s===null||s<0n||s>255n)throw c(s===null?"TypeError":"ValueError",s===null?`'${k(n)}' object cannot be interpreted as an integer`:"byte must be in range(0, 256)");e.a[Nt(t,e.a.length,"bytearray")]=Number(s);return}throw Cu(e,t),c("TypeError",`'${k(e)}' object does not support item assignment`)}const Bd=/^(int|float|bool|complex|NoneType|function|method|builtin_function_or_method|type|module|mappingproxy|generator|zip|map|filter|enumerate|reversed|slice|\w+iterator|itertools\.\w+)$/;function Cu(e,t){const n=Bd.test(k(e))?null:Te(t);if(n!==null&&cs(n))throw Zi(t,n,"");return n}function Zt(e,t){if(e!==null&&typeof e=="object"&&e.cls){const n=q(e.cls,"__delitem__");if(n!==void 0){j(n,e,[t]);return}}if(Array.isArray(e)||e instanceof O&&e.mut){const n=Array.isArray(e)?e:e.a;if(t instanceof $e){const[r,s,i,o]=Hs(n.length,t.start,t.stop,t.step);Ra(n,r,i,o);return}n.splice(Nt(t,n.length,Array.isArray(e)?"list assignment":"bytearray"),1);return}if(e instanceof M&&e.cls!==m.mappingproxy){if(!ts(e,t))throw qt(t);return}throw c("TypeError",`'${k(e)}' object ${Cu(e,t)===null?"does not":"doesn't"} support item deletion`)}function Xi(e,t,n,r){const s=Te(e);if(s===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");let i=s<-9007199254740991n?-1/0:s>9007199254740991n?1/0:Number(s);return i<0?(i+=t,i<n&&(i=n)):i>r&&(i=r),i}function Hs(e,t,n,r){let s=1;if(r!=null){const l=Te(r);if(l===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");if(l===0n)throw c("ValueError","slice step cannot be zero");s=l>9007199254740991n?9007199254740991:l<-9007199254740991n?-9007199254740991:Number(l)}let i,o;s>0?(i=t==null?0:Xi(t,e,0,e),o=n==null?e:Xi(n,e,0,e)):(i=t==null?e-1:Xi(t,e,-1,e-1),o=n==null?-1:Xi(n,e,-1,e-1));const a=s>0?o>i?Math.floor((o-i-1)/s)+1:0:i>o?Math.floor((i-o-1)/-s)+1:0;return[i,o,s,a]}function dn(e,t,n,r){if(typeof e=="string"){const s=yn(e),i=s?s.length:e.length,[o,a,l,u]=Hs(i,t,n,r);if(l===1)return s?s.slice(o,a).join(""):e.slice(o,Math.max(o,a));let f="";for(let _=0,d=o;_<u;_++,d+=l)f+=s?s[d]:e[d];return f}if(e!==null&&typeof e=="object"&&e.cls){const s=q(e.cls,"__getitem__");if(s!==void 0)return j(s,e,[new $e(t,n,r)]);if(e instanceof be&&typeof e.v=="string")return dn(e.v,t,n,r)}return qu(e,t,n,r)}function vu(e,t,n){const r=s=>s===void 0?null:s;return new $e(r(e),r(t),r(n))}function qu(e,t,n,r){if(typeof e=="string")return dn(e,t,n,r);let s=Array.isArray(e)?e:e instanceof x?e.items:e instanceof O?e.a:null;if(e instanceof Ae){const f=C=>{const B=Te(C);if(B===null)throw c("TypeError","slice indices must be integers or None or have an __index__ method");return B},_=C=>C==null,d=_(r)?1n:f(r);if(d===0n)throw c("ValueError","slice step cannot be zero");const h=e.length,E=d<0n?-1n:0n,p=d<0n?h-1n:h,g=(C,B)=>{if(_(C))return B;let F=f(C);return F<0n&&(F+=h),F<E?E:F>p?p:F},y=g(t,d<0n?p:E),I=g(n,d<0n?E:p);return new Ae(e.start+e.step*y,e.start+e.step*I,e.step*d)}if(!s){if(e instanceof M)return al(e,vu(t,n,r));throw c("TypeError",`'${k(e)}' object is not subscriptable`)}const[i,o,a,l]=Hs(s.length,t,n,r);let u;if(a===1)u=s.slice(i,Math.max(i,o));else{u=new Array(l);for(let f=0,_=i;f<l;f++,_+=a)u[f]=s[_]}return Array.isArray(e)?u:e instanceof O?new O(u,e.mut):new x(u)}function Js(e,t,n,r,s){if(e!==null&&typeof e=="object"&&e.cls){const i=q(e.cls,"__setitem__");if(i!==void 0){j(i,e,[new $e(t,n,r),s]);return}}Fu(e,t,n,r,s)}function Pd(e){if((Array.isArray(e)||e instanceof x)&&!e.cls)return ee(e);let t;try{t=te(e)}catch(r){throw r instanceof le&&Or(r)===m.TypeError?c("TypeError","must assign iterable to extended slice"):r}const n=[];for(let r=t();r!==T;r=t())Se(),n.push(r);return n}function Ra(e,t,n,r){if(n===1){r>0&&e.splice(t,r);return}const s=new Set;for(let o=0,a=t;o<r;o++,a+=n)s.add(a);let i=0;for(let o=0;o<e.length;o++)s.has(o)||(e[i++]=e[o]);e.length=i}function Fu(e,t,n,r,s){const i=Array.isArray(e)?e:e instanceof O&&e.mut?e.a:null;if(e instanceof M&&e.cls!==m.mappingproxy){xe(e,vu(t,n,r),s);return}if(!i)throw c("TypeError",`'${k(e)}' object does not support item assignment`);const[o,a,l,u]=Hs(i.length,t,n,r),f=se(s),_=e instanceof O;if(_&&(typeof f=="string"||typeof f=="number"||pe(f)||f instanceof L))throw c("TypeError","can assign only bytes, buffers, or iterables of ints in range(0, 256)");const d=_?rr(s):Pd(s);if(l===1){const h=Math.max(0,a-o);if(d.length>1e5){const E=i.splice(o,h);E.length=0;const p=i.splice(o);for(const g of d)i.push(g);for(const g of p)i.push(g)}else i.splice(o,h,...d);return}if(_&&!d.length){Ra(i,o,l,u);return}if(d.length!==u)throw c("ValueError",`attempt to assign ${_?"bytes":"sequence"} of size ${d.length} to extended slice of size ${u}`);for(let h=0,E=o;h<u;h++,E+=l)i[E]=d[h]}function It(e){if(typeof e=="string")return BigInt(De(e));if(e!==null&&typeof e=="object"){if(e.cls){const t=q(e.cls,"__len__");if(t!==void 0){const n=j(t,e,[]);if(!pe(n))throw c("TypeError",`'${k(n)}' object cannot be interpreted as an integer`);const r=J(n);if(r<0n)throw c("ValueError","__len__() should return >= 0");return r}if(e instanceof be&&typeof e.v=="string")return BigInt(De(e.v))}if(Array.isArray(e))return BigInt(e.length);if(e instanceof x)return BigInt(e.items.length);if(e instanceof M||e instanceof U)return BigInt(e.m.size);if(e instanceof Ae)return e.length;if(e instanceof O)return BigInt(e.a.length);if(e instanceof Ge)return BigInt(e.d.m.size);if(e instanceof K&&e.iterMembers)return BigInt(e.iterMembers().length)}throw c("TypeError",`object of type '${k(e)}' has no len()`)}function rr(e){if(e instanceof O)return e.a.slice();if(typeof e=="string")throw c("TypeError","can't concat str to bytes");return ee(e).map(t=>{const n=Te(t);if(n===null)throw c("TypeError",`'${k(t)}' object cannot be interpreted as an integer`);if(n<0n||n>255n)throw c("ValueError","bytes must be in range(0, 256)");return Number(n)})}const Du=/^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;function Qi(e,t,n){const r=Du.exec(e);if(!r)throw zd(e,t);const s={fill:r[1]===void 0?null:r[1],align:r[2]||null,sign:r[3]||null,z:!!r[4],alt:!!r[5],zero:!!r[6],width:r[7]?+r[7]:0,group:r[8]||null,prec:r[9]===void 0?null:r[9]===""?-1:+r[9],fgroup:r[10]||null,type:r[11]||""};if(s.prec===-1){if(!s.fgroup)throw c("ValueError","Format specifier missing precision");s.prec=null}if(s.zero&&s.fill===null&&(s.fill="0"),s.fill===null&&(s.fill=" "),s.width>4e6||s.prec!==null&&s.prec>4e6)throw c("ValueError","Too many decimal digits in format string");if(s.group&&Ru(s.group,s.type||n||"d"),s.fgroup&&s.type==="n")throw c("ValueError",`Cannot specify '${s.fgroup}' with 'n'.`);return s}const La=e=>e>" "&&e<="~"?e:"\\x"+e.codePointAt(0).toString(16);function Ru(e,t){if(!"defgEG%F".includes(t)&&!("boxX".includes(t)&&e==="_"))throw c("ValueError",`Cannot specify '${e}' with '${La(t)}'.`)}function zd(e,t){const n=Array.from(e),r=(l,u)=>l<n.length&&u.includes(n[l]);let s=r(1,"<>=^")?2:r(0,"<>=^")?1:0;for(const l of["-+ ","z","#"])r(s,l)&&s++;const i=()=>{const l=s;for(;r(s,"0123456789");)s++;return s-l},o=()=>{let l="";if(r(s,",")&&(l=n[s++]),r(s,"_")){if(l)throw c("ValueError","Cannot specify both ',' and '_'.");l=n[s++]}if(l==="_"&&r(s,","))throw c("ValueError","Cannot specify both ',' and '_'.");return l};i();const a=o();if(r(s,".")){s++;const l=i();if(!o()&&!l)return c("ValueError","Format specifier missing precision")}return n.length-s!==1?c("ValueError",`Invalid format specifier '${e}' for object of type '${t}'`):(a&&Ru(a,n[s]),c("ValueError",`Unknown format code '${La(n[s])}' for object of type '${t}'`))}function eo(e,t,n,r){const s=De(e);if(s>=t)return e;const i=t-s;if(r==="<")return e+n.repeat(i);if(r==="^"){const o=i>>1;return n.repeat(o)+e+n.repeat(i-o)}return n.repeat(i)+e}function Ba(e,t,n,r){let s="",i=0,o=e.length;for(;;){if(o>0){i===n&&(s=t+s,i=0),s=e[--o]+s,i++;continue}if(s.length>=r)break;if(i===n&&(s=t+s,i=0,s.length>=r)){s="0"+s;break}s="0"+s,i++}return s}function Pa(e,t,n,r,s,i){if(i==="="){const o=t.length+n.length+r.length+De(s);return t+n+(e.width>o?e.fill.repeat(e.width-o):"")+r+s}return eo(t+n+r+s,e.width,e.fill,i)}const Zs=(e,t)=>e?"-":t.sign==="+"?"+":t.sign===" "?" ":"";function _s(e,t){const[n,r]=Jo(e);let s=n,i=1n;r>0?s<<=BigInt(r):r<0&&(i<<=BigInt(-r)),t>0?s*=10n**BigInt(t):t<0&&(i*=10n**BigInt(-t));let o=s/i;const a=(s-o*i)*2n;return(a>i||a===i&&o&1n)&&(o+=1n),o}function jd(e){ut.setFloat64(0,e);const t=ut.getUint32(0),n=ut.getUint32(4),r=t>>>20&2047,s=(r||1)-1075;if(n!==0)return s+31-Math.clz32(n&-n);const i=t&1048575|(r?1048576:0);return s+63-Math.clz32(i&-i)}function Lu(e,t){let n=Math.floor(Math.log10(e));const r=10n**BigInt(t),s=r/10n;let i=_s(e,t-1-n);return i>=r?(n++,i=_s(e,t-1-n)):i<s&&(n--,i=_s(e,t-1-n),i>=r&&(n++,i=_s(e,t-1-n))),[i.toString(),n+1]}function to(e,t,n){let r;if(e<1e21&&t<=100&&(e===0||jd(e)!==-(t+1)))r=e.toFixed(t);else{const s=_s(e,t).toString().padStart(t+1,"0");r=t>0?s.slice(0,s.length-t)+"."+s.slice(s.length-t):s}return n&&t===0?r+".":r}const Bu=e=>"e"+(e<0?"-":"+")+String(Math.abs(e)).padStart(2,"0");function za(e,t,n){let r,s=0;if(e===0)r="0".repeat(t+1);else{const i=Lu(e,t+1);r=i[0],s=i[1]-1}return r[0]+(t>0?"."+r.slice(1):n?".":"")+Bu(s)}function Xs(e,t,n,r){t===0&&(t=1);let s="0",i=1;return e!==0&&([s,i]=Lu(e,t)),s=n?s.padEnd(t,"0"):s.replace(/0+$/,"")||"0",i<=-4||i>(r?t-1:t)?s[0]+(s.length>1?"."+s.slice(1):n?".":"")+Bu(i-1):i<=0?"0."+"0".repeat(-i)+s:i>=s.length?s+"0".repeat(i-s.length)+(n?".":r?".0":""):s.slice(0,i)+"."+s.slice(i)}function sr(e,t){if(typeof t!="string"&&(t=Qs(t)),e!==null&&typeof e=="object"&&e.cls){const n=Re(e.cls,"__format__");if(n!==void 0&&!n.dflt){const r=j(n,e,[t]);if(typeof r!="string")throw c("TypeError",`__format__ must return a str, not ${k(r)}`);return r}}switch(typeof e){case"string":return t===""?e:Vd(e,t);case"bigint":return t===""?Xr(e):Pu(e,t,"int");case"boolean":return t===""?e?"True":"False":Pu(e?1n:0n,t,"bool");case"number":return t===""?Dn(e):zu(e,Qi(t,"float"))}if(t==="")return ue(e);if(e instanceof be)return sr(e.v,t);if(e instanceof L)return Wd(e,t);throw c("TypeError",`unsupported format string passed to ${k(e)}.__format__`)}function Vd(e,t){const n=Qi(t,"str","s");if(n.type&&n.type!=="s")throw c("ValueError",`Unknown format code '${n.type}' for object of type 'str'`);if(n.sign)throw c("ValueError",`${n.sign===" "?"Space":"Sign"} not allowed in string format specifier`);if(n.alt)throw c("ValueError","Alternate form (#) not allowed in string format specifier");if(n.z)throw c("ValueError","Negative zero coercion (z) not allowed in format specifier");if(n.align==="=")throw c("ValueError","'=' alignment not allowed in string format specifier");return eo(n.prec!==null?ro(e,0,n.prec):e,n.width,n.fill,n.align||"<")}const Ud={b:2,o:8,x:16,X:16,d:10,n:10,"":10};function Pu(e,t,n){const r=Qi(t,n),s=r.type;if(s&&"eEfFgG%".includes(s))return zu(lt(e),r);if(s==="s")throw c("ValueError",`Unknown format code 's' for object of type '${n}'`);if(r.prec!==null)throw c("ValueError","Precision not allowed in integer format specifier");if(r.z)throw c("ValueError","Negative zero coercion (z) not allowed in integer format specifier");const i=r.align||(r.zero?"=":">");if(s==="c"){if(r.sign)throw c("ValueError","Sign not allowed with integer format specifier 'c'");if(r.alt)throw c("ValueError","Alternate form (#) not allowed with integer format specifier 'c'");if(cs(e))throw c("OverflowError","Python int too large to convert to C long");if(e<0n||e>0x10ffffn)throw c("OverflowError","%c arg not in range(0x110000)");return eo(String.fromCodePoint(Number(e)),r.width,r.fill,i==="="?">":i)}const o=Ud[s],a=e<0n,l=a?-e:e;let u=o===10?Xr(l):l.toString(o);s==="X"&&(u=u.toUpperCase());const f=Zs(a,r),_=r.alt&&o!==10?"0"+s:"";return r.group&&(u=Ba(u,r.group,o===10?3:4,r.fill==="0"&&i==="="?r.width-f.length-_.length:0)),Pa(r,f,_,u,"",i)}function zu(e,t){const n=t.type,r=t.prec;if(n&&"bcdoxXs".includes(n))throw c("ValueError",`Unknown format code '${n}' for object of type 'float'`);let s=e<0||Object.is(e,-0),i;const o=Math.abs(n==="%"?e*100:e);if(!Number.isFinite(o))i=Number.isNaN(e)?"nan":"inf",Number.isNaN(e)&&(s=!1),(n==="E"||n==="F"||n==="G")&&(i=i.toUpperCase()),n==="%"&&(i+="%");else switch(n){case"f":case"F":i=to(o,r===null?6:r,t.alt);break;case"%":i=to(o,r===null?6:r,t.alt)+"%";break;case"e":case"E":i=za(o,r===null?6:r,t.alt),n==="E"&&(i=i.toUpperCase());break;case"g":case"G":case"n":i=Xs(o,r===null?6:r,t.alt,!1),n==="G"&&(i=i.toUpperCase());break;default:i=r===null?Dn(o):Xs(o,r,t.alt,!0)}s&&t.z&&!/[1-9]/.test(i)&&(s=!1);const a=Zs(s,t),l=t.align||(t.zero?"=":">"),u=/^(\d*)([\s\S]*)$/.exec(i);let f=u[1],_=u[2];return t.fgroup&&(_=_.replace(/^\.(\d+)/,(d,h)=>"."+h.replace(/(\d{3})(?=\d)/g,"$1"+t.fgroup))),t.group&&f&&(f=Ba(f,t.group,3,t.fill==="0"&&l==="="?t.width-a.length-_.length:0)),Pa(t,a,"",f,_,l)}function Wd(e,t){if(t==="")return Hl(e);const n=Qi(t,"complex"),r=n.type;if(n.zero)throw c("ValueError","Zero padding is not allowed in complex format specifier");if(n.align==="=")throw c("ValueError","'=' alignment flag is not allowed in complex format specifier");if(r&&!"eEfFgGn".includes(r))throw c("ValueError",`Unknown format code '${r}' for object of type 'complex'`);const s=n.prec===null?6:n.prec,i=_=>{const d=Math.abs(_);return Number.isNaN(_)?"nan":d===1/0?"inf":r?r==="f"||r==="F"?to(d,s,n.alt):r==="e"||r==="E"?za(d,s,n.alt):Xs(d,s,n.alt,!1):n.prec!==null?Xs(d,n.prec,n.alt,!1):n.alt?jo(d).replace(/^\d+(?=e|$)/,"$&."):jo(d)},o=i(e.re),a=i(e.im),l=!r&&e.re===0&&!Object.is(e.re,-0),u=(_,d)=>(_<0||Object.is(_,-0))&&!(n.z&&/^[0.e+]+$/.test(d));let f=l?"":Zs(u(e.re,o),n)+o;return f+=(u(e.im,a)?"-":l?Zs(!1,n):"+")+a+"j",!r&&!l&&(f="("+f+")"),(r==="E"||r==="F"||r==="G")&&(f=f.toUpperCase().replace("J","j")),eo(f,n.width,n.fill,n.align||">")}function ja(e,t,n){const r=t instanceof x,s=r?t.items:null,i=!r&&(t instanceof M||Array.isArray(t)||t instanceof Ae||t instanceof O||_e(t)&&q(t.cls,"__getitem__")!==void 0);let o=0,a="",l=0;const u=e.length,f=()=>{if(r){if(o>=s.length)throw c("TypeError","not enough arguments for format string");return s[o++]}if(o>0)throw c("TypeError","not enough arguments for format string");return o=1,t};for(;l<u;){const _=e.indexOf("%",l);if(_<0){a+=e.slice(l);break}if(a+=e.slice(l,_),l=_+1,l>=u)throw c("ValueError","incomplete format");if(e[l]==="%"){a+="%",l++;continue}let d,h=!1;if(e[l]==="("){if(!i)throw c("TypeError","format requires a mapping");let I=1,C=l+1;for(;C<u&&I;)e[C]==="("?I++:e[C]===")"&&I--,C++;if(I)throw c("ValueError","incomplete format key");const B=e.slice(l+1,C-1);d=ke(t,n?new O(Array.from(B,F=>F.charCodeAt(0)),!1):B),h=!0,l=C}let E="";for(;l<u&&"-+ #0".includes(e[l]);)E+=e[l++];let p=0;if(e[l]==="*"){const I=se(f());if(!pe(I))throw c("TypeError","* wants int");if(cs(J(I)))throw c("OverflowError","Python int too large to convert to C ssize_t");p=Number(J(I)),p<0&&(E+="-",p=-p),l++}else{const I=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;l>I&&(p=+e.slice(I,l))}let g=null;if(e[l]===".")if(l++,e[l]==="*"){const I=se(f());if(!pe(I))throw c("TypeError","* wants int");if(J(I)>2147483647n||J(I)<-2147483648n)throw c("OverflowError","Python int too large to convert to C int");g=Math.max(0,Number(J(I))),l++}else{const I=l;for(;l<u&&e[l]>="0"&&e[l]<="9";)l++;g=l>I?+e.slice(I,l):0}for(;l<u&&"hlL".includes(e[l]);)l++;if(l>=u)throw c("ValueError","incomplete format");const y=e[l++];h||(d=f()),a+=Gd(y,d,E,p,g,n,l-1)}if(r&&o<s.length||!r&&!i&&o===0)throw c("TypeError",`not all arguments converted during ${n?"bytes":"string"} formatting`);return a}function Gd(e,t,n,r,s,i,o){const a=n.includes("-"),l=n.includes("0")&&!a,u=n.includes("+"),f=n.includes(" "),_=n.includes("#");let d,h="",E="";t instanceof be&&!"sra".includes(e)&&(t=t.v);const p=y=>{const I=r-De(y);return I>0?a?y+" ".repeat(I):" ".repeat(I)+y:y};switch(e){case"s":case"r":case"a":case"b":{if(i&&(e==="s"||e==="b")){if(!(t instanceof O))throw c("TypeError",`%b requires a bytes-like object, or an object that implements __bytes__, not '${k(t)}'`);d=ze(t.a)}else{if(e==="b")throw c("ValueError",`unsupported format character 'b' (0x62) at index ${o}`);d=e==="s"?ue(t):os(t)}return e==="r"&&!i&&(d=Z(t)),s!==null&&(d=ro(d,0,s)),p(d)}case"c":{if(pe(t)){const y=J(t);if(y<0n||y>(i?255n:0x10ffffn))throw c("OverflowError",`%c arg not in range(${i?256:"0x110000"})`);d=String.fromCodePoint(Number(y))}else if(typeof t=="string"&&!i&&De(t)===1)d=t;else if(i&&t instanceof O&&t.a.length===1)d=String.fromCharCode(t.a[0]);else throw c("TypeError",i?"%c requires an integer in range(256) or a single byte":`%c requires an int or a unicode character, not ${typeof t=="string"?"a string of length "+De(t):k(t)}`);return p(d)}case"d":case"i":case"u":case"x":case"X":case"o":{let y=null;if(pe(t))y=J(t);else if(typeof t=="number"&&"diu".includes(e)){if(!Number.isFinite(t))throw c(Number.isNaN(t)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(t)?"NaN":"infinity"} to integer`);y=BigInt(Math.trunc(t))}else if(_e(t)&&(y=Te(t),y===null&&"diu".includes(e))){const B=q(t.cls,"__int__");B!==void 0&&(y=J(j(B,t,[])))}if(y===null)throw c("TypeError",`%${e} format: ${"diu".includes(e)?"a real number":"an integer"} is required, not ${k(t)}`);const I=y<0n,C=I?-y:y;d=e==="x"?C.toString(16):e==="X"?C.toString(16).toUpperCase():e==="o"?C.toString(8):Xr(C),s!==null&&d.length<s&&(d="0".repeat(s-d.length)+d),_&&"xXo".includes(e)&&(E="0"+e),h=I?"-":u?"+":f?" ":"";break}case"e":case"E":case"f":case"F":case"g":case"G":{let y;if(typeof t=="number")y=t;else if(we(t))y=lt(t);else if(_e(t)&&q(t.cls,"__float__")!==void 0)y=lt(j(q(t.cls,"__float__"),t,[]));else throw c("TypeError",`must be real number, not ${k(t)}`);const I=s===null?6:s,C=Math.abs(y);Number.isFinite(y)?e==="f"||e==="F"?d=to(C,I,_):e==="e"||e==="E"?d=za(C,I,_):d=Xs(C,I,_,!1):d=Number.isNaN(y)?"nan":"inf",(e==="E"||e==="F"||e==="G")&&(d=d.toUpperCase()),h=(y<0||Object.is(y,-0))&&!Number.isNaN(y)?"-":u?"+":f?" ":"";break}default:throw c("ValueError",`unsupported format character '${e}' (0x${e.codePointAt(0).toString(16)}) at index ${o}`)}const g=h.length+E.length+d.length;return r<=g?h+E+d:a?h+E+d+" ".repeat(r-g):l?h+E+"0".repeat(r-g)+d:" ".repeat(r-g)+h+E+d}const ju=/[{}]/g;function Va(e,t,n,r,s=2,i={next:0,mode:0}){if(s<=0)throw c("ValueError","Max string recursion exceeded");const o=e.length;let a="",l=0;for(;l<o;){ju.lastIndex=l;const u=ju.exec(e);if(!u)return a+e.slice(l);const f=u[0],_=u.index+1;if(e[_]===f){a+=e.slice(l,_),l=_+1;continue}if(f==="}"||_>=o)throw c("ValueError",`Single '${f}' encountered in format string`);a+=e.slice(l,_-1);let d=_,h="",E="",p="",g=!1;for(;d<o;d++){if(h=e[d],h==="{")throw c("ValueError","unexpected '{' in field name");if(h==="[")for(;d<o&&e[d]!=="]";)d++;else if(h==="}"||h===":"||h==="!")break}if(d>=o)throw c("ValueError","expected '}' before end of string");const y=e.slice(_,d);if(h==="!"){if(++d>=o)throw c("ValueError","end of string while looking for conversion specifier");if(E=String.fromCodePoint(e.codePointAt(d)),d+=E.length,h=d<o?e[d]:":",h!=="}"&&h!==":")throw c("ValueError","expected ':' after conversion specifier")}if(h===":"){const C=++d;for(let B=1;d<o;d++)if(e[d]==="{")g=!0,B++;else if(e[d]==="}"&&--B===0)break;if(d>=o)throw c("ValueError","unmatched '{' in format spec");p=e.slice(C,d)}l=d+1;let I=Kd(y,t,n,r,i);if(E==="r")I=Z(I);else if(E==="s")I=ue(I);else if(E==="a")I=os(I);else if(E)throw c("ValueError",`Unknown conversion specifier ${La(E)}`);g&&(p=Va(p,t,n,r,s-1,i)),a+=sr(I,p)}return a}function Kd(e,t,n,r,s){const i=e.search(/[.[]/),o=i<0?e:e.slice(0,i),a=o===""?1:/^\d+$/.test(o)?2:0;let l;if(a){if(s.mode||(s.mode=a),s.mode!==a)throw c("ValueError",a===1?"cannot switch from manual field specification to automatic field numbering":"cannot switch from automatic field numbering to manual field specification");const u=a===1?s.next++:+o;if(!Number.isSafeInteger(u))throw c("ValueError","Too many decimal digits in format string");if(r!==void 0)throw c("ValueError","Format string contains positional fields");if(u>=t.length)throw c("IndexError",`Replacement index ${u} out of range for positional args tuple`);l=t[u]}else if(r!==void 0)l=ke(r,o);else if(l=n?n[o]:void 0,l===void 0)throw qt(o);for(let u=i<0?"":e.slice(i);u;){const f=u[0]==="."?/^\.([^.[]*)/.exec(u):u[0]==="["?/^\[([^\]]*)\]/.exec(u):null;if(!f)throw c("ValueError",u[0]==="["?"Missing ']' in format string":"Only '.' or '[' may follow ']' in format field specifier");if(!f[1])throw c("ValueError","Empty attribute in format string");l=u[0]==="."?He(l,f[1]):ke(l,/^\d+$/.test(f[1])?BigInt(f[1]):f[1]),u=u.slice(f[0].length)}return l}function N(e,t,n,r,s){const i=t.length;if(i>=n&&i<=r)return;if(n===r&&r<2&&!m[e]&&!s)throw c("TypeError",`${e}() takes ${n?"exactly one argument":"no arguments"} (${i} given)`);const o=i<n?n:r;throw c("TypeError",`${e.slice(e.lastIndexOf(".")+1)} expected ${n===r?"":i<n?"at least ":"at most "}${o} argument${o>1?"s":""}, got ${i}`)}function no(e,t,n,r){if(t.length>r)throw c("TypeError",`${e}() takes at most ${r} arguments (${t.length} given)`);if(t.length!==n)throw c("TypeError",`${e}() takes exactly ${n} positional argument${n>1?"s":""} (${t.length} given)`)}function oe(e,t,n,r,s,i=0,o=r.length){const a=t.length+(n===H?0:Object.keys(n).length);if(a>r.length)throw c("TypeError",`${e}() takes at most ${r.length} ${t.length?"":"keyword "}argument${r.length===1?"":"s"} (${a} given)`);if(t.length>o)throw c("TypeError",`${e}() takes ${(s||0)<o?"at most":"exactly"} ${o} positional argument${o===1?"":"s"} (${t.length} given)`);if(t.length<i)throw c("TypeError",`${e}() takes ${i<r.length?"at least":"exactly"} ${i} positional argument${i===1?"":"s"} (${t.length} given)`);const l=t.slice();let u=null;if(l.length=r.length,n!==H)for(const f in n){const _=r.indexOf(f);if(_<i){u=f;continue}if(l[_]!==void 0)throw c("TypeError",`argument for ${e}() given by name ('${f}') and position (${_+1})`);l[_]=n[f]}for(let f=0;f<(s||0);f++)if(l[f]===void 0)throw c("TypeError",`${e}() missing required argument '${r[f]}' (pos ${f+1})`);if(u!==null)throw ln(e,u,r.slice(i));return l}const $n=e=>e===null?"None":k(e),Me=(e,t)=>{if(typeof e!="string")throw c("TypeError",`${t}${t?" ":""}must be str, not ${/\(\) argument/.test(t)?$n(e):k(e)}`);return e},Qs=e=>Me(lr(e),"__format__() argument");function he(e){if(typeof e=="bigint")return e>9007199254740991n?9007199254740991:e<-9007199254740991n?-9007199254740991:Number(e);const t=Te(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);return he(t)}const Om=he;function On(e,t="cannot fit 'int' into an index-sized integer"){const n=Te(e);if(n!==null&&(n>9223372036854775807n||n<-9223372036854775808n))throw c("OverflowError",t);return he(e)}function ro(e,t,n){const r=yn(e);return r?r.slice(t,Math.max(t,n)).join(""):e.slice(t,Math.max(t,n))}const Ua=(e,t)=>{const n=yn(e);return n?n.slice(0,t).join("").length:t},Vu=(e,t)=>yn(e)?Array.from(e.slice(0,t)).length:t;function ds(e,t,n,r="None or "){const s=a=>{if(typeof a!="bigint"&&Te(a)===null)throw c("TypeError",`slice indices must be integers or ${r}have an __index__ method`);return he(a)};let i=t.length>n&&(t[n]!==null||!r)?s(t[n]):0,o=t.length>n+1&&(t[n+1]!==null||!r)?s(t[n+1]):e;return o>e?o=e:o<0&&(o+=e,o<0&&(o=0)),i<0&&(i+=e,i<0&&(i=0)),[i,o]}function ir(e,t,n,r){N(n,t,1,3);const s=t[0];if(typeof s!="string")throw c("TypeError",`${n}() argument 1 must be str, not ${$n(s)}`);const i=De(e),[o,a]=ds(i,t,1);if(o>i||a-o<De(s))return-1;const l=Ua(e,o),u=Ua(e,a),f=r?e.lastIndexOf(s,u-s.length):e.indexOf(s,l);return f<0||f<l||f+s.length>u?-1:Vu(e,f)}function Uu(e,t){N("count",t,1,3);const n=t[0];if(typeof n!="string")throw c("TypeError",`count() argument 1 must be str, not ${$n(n)}`);const r=De(e),[s,i]=ds(r,t,1);if(s>r||i-s<De(n))return 0n;if(n==="")return BigInt(i-s+1);const o=s===0&&i===r?e:ro(e,s,i);let a=0,l=0;for(;(l=o.indexOf(n,l))>=0;)a++,l+=n.length;return BigInt(a)}function Wu(e,t,n,r){N(n,t,1,3);const s=De(e),[i,o]=ds(s,t,1),a=t[0]instanceof x?t[0].items.map(se):[t[0]];for(const l of a){if(typeof l!="string")throw c("TypeError",`${n} first arg must be str or a tuple of str, not ${k(l)}`);if(i>s||o-i<De(l))continue;const u=i===0&&o===s?e:ro(e,i,o);if(r?u.endsWith(l):u.startsWith(l))return!0}return!1}const or="\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000",Yd=new RegExp(`[${or}]+`),ar=new RegExp(`^[${or}]+|[${or}]+$`,"g"),so=new RegExp(`[${or}]`),Hd=new RegExp(`^[${or}]+$`);function Jd(e,t,n){if(t<0){const o=e.replace(ar,"");return o===""?[]:o.split(Yd)}const r=[],s=e.length;if(!n){let o=0;for(;;){for(;o<s&&so.test(e[o]);)o++;if(o>=s)break;if(r.length===t){r.push(e.slice(o).replace(ar,""));break}let a=o;for(;a<s&&!so.test(e[a]);)a++;r.push(e.slice(o,a)),o=a}return r}let i=s;for(;;){for(;i>0&&so.test(e[i-1]);)i--;if(i<=0)break;if(r.length===t){r.push(e.slice(0,i).replace(ar,""));break}let o=i;for(;o>0&&!so.test(e[o-1]);)o--;r.push(e.slice(o,i)),i=o}return r.reverse()}function Gu(e,t,n,r){const[s,i]=oe(r?"rsplit":"split",t,n,["sep","maxsplit"]),o=i===void 0?-1:On(i,"Python int too large to convert to C ssize_t");if(s==null)return Jd(e,o,r);if(typeof s!="string")throw c("TypeError",`must be str or None, not ${k(s)}`);if(s==="")throw c("ValueError","empty separator");if(o<0)return e.split(s);const a=[];if(!r){let u=0;for(;a.length<o;){const f=e.indexOf(s,u);if(f<0)break;a.push(e.slice(u,f)),u=f+s.length}return a.push(e.slice(u)),a}let l=e.length;for(;a.length<o&&l-s.length>=0;){const u=e.lastIndexOf(s,l-s.length);if(u<0)break;a.push(e.slice(u+s.length,l)),l=u}return a.push(e.slice(0,l)),a.reverse()}function Wa(e,t,n,r,s){if(t==null)return n&&r?e.replace(ar,""):n?e.replace(new RegExp(`^[${or}]+`),""):e.replace(new RegExp(`[${or}]+$`),"");if(typeof t!="string")throw c("TypeError",`${s} arg must be None or str`);const i=new Set(Array.from(t)),o=Array.from(e);let a=0,l=o.length;if(n)for(;a<l&&i.has(o[a]);)a++;if(r)for(;l>a&&i.has(o[l-1]);)l--;return a===0&&l===o.length?e:o.slice(a,l).join("")}function Zd(e,t){const n=[],r=e.length;let s=0,i=0;for(;s<r;){const o=e.charCodeAt(s);let a=0;o===13?a=e.charCodeAt(s+1)===10?2:1:(o===10||o===11||o===12||o===28||o===29||o===30||o===133||o===8232||o===8233)&&(a=1),a?(n.push(e.slice(i,t?s+a:s)),s+=a,i=s):s++}return i<r&&n.push(e.slice(i)),n}function Xd(e,t,n,r){if(r===0)return e;if(t===""){const o=Array.from(e);return r<0||r>o.length?n+o.join(n)+(o.length?n:""):n+o.slice(0,r).join(n)+o.slice(r).join("")}if(r<0)return e.split(t).join(n);let s="",i=0;for(;r-- >0;){const o=e.indexOf(t,i);if(o<0)break;s+=e.slice(i,o)+n,i=o+t.length}return s+e.slice(i)}function Qd(e){const t=he(e);if(t>2147483647||t<-2147483648)throw c("OverflowError","Python int too large to convert to C int");return t}function Ga(e){if(typeof e!="string")throw c("TypeError",`The fill character must be a unicode character, not ${k(e)}`);if(De(e)!==1)throw c("TypeError","The fill character must be exactly one character long");return e}function ep(e,t){let n="",r=0;for(const s of e)if(s==="	"){if(t>0){const i=t-r%t;n+=" ".repeat(i),r+=i}}else n+=s,r=s===`
`||s==="\r"?0:r+1;return n}const tp=/[\p{Lowercase}\p{Uppercase}\p{Lt}]/u,Ka=/[\p{Uppercase}\p{Lt}]/u,Ya=/\p{Lowercase}/u,np={ǆ:"ǅ",Ǆ:"ǅ",ǉ:"ǈ",Ǉ:"ǈ",ǌ:"ǋ",Ǌ:"ǋ",ǳ:"ǲ",Ǳ:"ǲ",ß:"Ss",ﬀ:"Ff",ﬁ:"Fi",ﬂ:"Fl",ﬃ:"Ffi",ﬄ:"Ffl",ﬅ:"St",ﬆ:"St"},Ku=e=>np[e]||e.toUpperCase();function rp(e){if(/^[\x00-\x7f]*$/.test(e))return e.toLowerCase().replace(/(^|[^a-z])([a-z])/g,(r,s,i)=>s+i.toUpperCase());let t="",n=!1;for(const r of e){const s=tp.test(r);t+=n?r.toLowerCase():Ku(r),n=s}return t}function sp(e){let t=!1,n=!1;for(const r of e)if(Ka.test(r)){if(t)return!1;t=n=!0}else if(Ya.test(r)){if(!t)return!1;t=n=!0}else t=!1;return n}const ip=/^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u,op=/^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u,ap=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;function io(e,t,n){t!==void 0&&Me(t,"encode() argument 'encoding'"),n!==void 0&&Me(n,"encode() argument 'errors'");const r=(t===void 0?"utf-8":t).toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"){const l=[];for(const u of e){let f=u.codePointAt(0);if(f>=55296&&f<=57343){if(s)throw c("UnicodeEncodeError",`'utf-8' codec can't encode character '\\u${f.toString(16)}': surrogates not allowed`);if(n==="ignore")continue;f=63}f<128?l.push(f):f<2048?l.push(192|f>>6,128|f&63):f<65536?l.push(224|f>>12,128|f>>6&63,128|f&63):l.push(240|f>>18,128|f>>12&63,128|f>>6&63,128|f&63)}return l}const i=r==="ascii"||r==="usascii"?128:r==="latin1"||r==="iso88591"||r==="l1"?256:0;if(!i)throw c("LookupError",`unknown encoding: ${t}`);const o=[];let a=0;for(const l of e){const u=l.codePointAt(0);if(u<i)o.push(u);else{if(s)throw c("UnicodeEncodeError",`'${i===128?"ascii":"latin-1"}' codec can't encode character ${at(l).replace(/^'|'$/g,"'")} in position ${a}: ordinal not in range(${i})`);n==="replace"?o.push(63):n!=="ignore"&&o.push(...Array.from(`\\x${u.toString(16)}`,f=>f.charCodeAt(0)))}a++}return o}function ei(e,t,n){t!==void 0&&Me(t,"decode() argument 'encoding'"),n!==void 0&&Me(n,"decode() argument 'errors'");const r=(t===void 0?"utf-8":t).toLowerCase().replace(/[-_ ]/g,""),s=!n||n==="strict";if(r==="utf8"||r==="utf8sig"){let i="",o=r==="utf8sig"&&e[0]===239&&e[1]===187&&e[2]===191?3:0;for(;o<e.length;){const a=e[o];let l=-1,u=0;if(a<128?(l=a,u=1):a>=194&&a<224&&(e[o+1]&192)===128?(l=(a&31)<<6|e[o+1]&63,u=2):a>=224&&a<240&&(e[o+1]&192)===128&&(e[o+2]&192)===128?(l=(a&15)<<12|(e[o+1]&63)<<6|e[o+2]&63,u=3,(l<2048||l>=55296&&l<=57343)&&(l=-1)):a>=240&&a<245&&(e[o+1]&192)===128&&(e[o+2]&192)===128&&(e[o+3]&192)===128&&(l=(a&7)<<18|(e[o+1]&63)<<12|(e[o+2]&63)<<6|e[o+3]&63,u=4,(l<65536||l>1114111)&&(l=-1)),l<0){if(s)throw c("UnicodeDecodeError",`'utf-8' codec can't decode byte 0x${a.toString(16).padStart(2,"0")} in position ${o}: invalid start byte`);n==="replace"&&(i+="�"),o++;continue}i+=String.fromCodePoint(l),o+=u}return i}if(r==="ascii"||r==="usascii"){let i="";for(let o=0;o<e.length;o++)if(e[o]<128)i+=String.fromCharCode(e[o]);else{if(s)throw c("UnicodeDecodeError",`'ascii' codec can't decode byte 0x${e[o].toString(16)} in position ${o}: ordinal not in range(128)`);n==="replace"&&(i+="�")}return i}if(r==="latin1"||r==="iso88591"||r==="l1")return ze(e);throw c("LookupError",`unknown encoding: ${t}`)}function Yu(e){const t=new M;if(e.length===1){if(!(e[0]instanceof M))throw c("TypeError","if you give only one argument to maketrans it must be a dict");for(const[s,i]of e[0].m.values()){const o=se(s);if(typeof o=="string"){if(De(o)!==1)throw c("ValueError","string keys in translatetable must be of length 1");xe(t,BigInt(o.codePointAt(0)),i)}else if(pe(o))xe(t,J(o),i);else throw c("TypeError","keys in translate table must be strings or integers")}return t}N("maketrans",e,1,3);const n=Array.from(Me(e[0],"maketrans() argument 1")),r=Array.from(Me(e[1],"maketrans() argument 2"));if(n.length!==r.length)throw c("ValueError","the first two maketrans arguments must have equal length");for(let s=0;s<n.length;s++)xe(t,BigInt(n[s].codePointAt(0)),BigInt(r[s].codePointAt(0)));if(e.length>2)for(const s of Me(e[2],"maketrans() argument 3"))xe(t,BigInt(s.codePointAt(0)),null);return t}function lp(e,t){let n="";for(const r of e){let s;try{s=se(ke(t,BigInt(r.codePointAt(0))))}catch(i){if(i instanceof le&&nt(i,m.LookupError)){n+=r;continue}throw i}if(s!==null)if(typeof s=="string")n+=s;else if(pe(s))n+=String.fromCodePoint(Number(J(s)));else throw c("TypeError","character mapping must return integer, None or str")}return n}const ti={split:(e,t,n)=>Gu(e,t,n,!1),rsplit:(e,t,n)=>Gu(e,t,n,!0),splitlines:(e,t,n)=>{const[r]=oe("splitlines",t,n,["keepends"]);return Zd(e,r!==void 0&&W(r))},strip:(e,t)=>(N("strip",t,0,1),Wa(e,t[0],!0,!0,"strip")),lstrip:(e,t)=>(N("lstrip",t,0,1),Wa(e,t[0],!0,!1,"lstrip")),rstrip:(e,t)=>(N("rstrip",t,0,1),Wa(e,t[0],!1,!0,"rstrip")),lower:(e,t)=>(N("str.lower",t,0,0),e.toLowerCase()),upper:(e,t)=>(N("str.upper",t,0,0),e.toUpperCase()),casefold:(e,t)=>(N("str.casefold",t,0,0),/^[\x00-\x7f]*$/.test(e)?e.toLowerCase():e.toUpperCase().toLowerCase()),title:(e,t)=>(N("str.title",t,0,0),rp(e)),capitalize:(e,t)=>{if(N("str.capitalize",t,0,0),!e)return e;const n=String.fromCodePoint(e.codePointAt(0));return Ku(n)+e.slice(n.length).toLowerCase()},swapcase:(e,t)=>{N("str.swapcase",t,0,0);let n="";for(const r of e)n+=Ka.test(r)?r.toLowerCase():Ya.test(r)?r.toUpperCase():r;return n},isdigit:e=>e!==""&&ip.test(e),isnumeric:e=>e!==""&&op.test(e),isdecimal:e=>/^\p{Nd}+$/u.test(e),isalpha:e=>/^\p{L}+$/u.test(e),isalnum:e=>/^[\p{L}\p{N}]+$/u.test(e),isascii:e=>/^[\x00-\x7f]*$/.test(e),isspace:e=>Hd.test(e),isupper:e=>/\p{Uppercase}/u.test(e)&&!/[\p{Lowercase}\p{Lt}]/u.test(e),islower:e=>Ya.test(e)&&!Ka.test(e),istitle:e=>sp(e),isidentifier:e=>ap.test(e),isprintable:e=>!/[\p{C}\p{Z}]/u.test(e.replace(/ /g,"")),startswith:(e,t)=>Wu(e,t,"startswith",!1),endswith:(e,t)=>Wu(e,t,"endswith",!0),removeprefix:(e,t)=>{N("str.removeprefix",t,1,1);const n=Me(t[0],"removeprefix() argument");return n&&e.startsWith(n)?e.slice(n.length):e},removesuffix:(e,t)=>{N("str.removesuffix",t,1,1);const n=Me(t[0],"removesuffix() argument");return n&&e.endsWith(n)?e.slice(0,e.length-n.length):e},replace:(e,t,n)=>{const[r,s,i]=oe("replace",t,n,["old","new","count"],2,2);if(typeof r!="string")throw c("TypeError",`replace() argument 1 must be str, not ${$n(r)}`);if(typeof s!="string")throw c("TypeError",`replace() argument 2 must be str, not ${$n(s)}`);return Xd(e,r,s,i===void 0?-1:he(i))},find:(e,t)=>BigInt(ir(e,t,"find",!1)),rfind:(e,t)=>BigInt(ir(e,t,"rfind",!0)),index:(e,t)=>{const n=ir(e,t,"index",!1);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},rindex:(e,t)=>{const n=ir(e,t,"rindex",!0);if(n<0)throw c("ValueError","substring not found");return BigInt(n)},count:(e,t)=>Uu(e,t),join:(e,t)=>{N("str.join",t,1,1);let n;try{n=Bi(t[0])}catch(r){throw r instanceof le&&r.message===`'${k(t[0])}' object is not iterable`?c("TypeError","can only join an iterable"):r}Fn&&(n=n.map(se));for(let r=0;r<n.length;r++)if(typeof n[r]!="string")throw c("TypeError",`sequence item ${r}: expected str instance, ${k(n[r])} found`);return n.join(e)},partition:(e,t)=>{N("str.partition",t,1,1);const n=Me(t[0],"");if(!n)throw c("ValueError","empty separator");const r=e.indexOf(n);return new x(r<0?[e,"",""]:[e.slice(0,r),n,e.slice(r+n.length)])},rpartition:(e,t)=>{N("str.rpartition",t,1,1);const n=Me(t[0],"");if(!n)throw c("ValueError","empty separator");const r=e.lastIndexOf(n);return new x(r<0?["","",e]:[e.slice(0,r),n,e.slice(r+n.length)])},zfill:(e,t)=>{N("str.zfill",t,1,1);const n=On(t[0],"Python int too large to convert to C ssize_t"),r=De(e);if(r>=n)return e;const s=e[0]==="+"||e[0]==="-"?e[0]:"";return s+"0".repeat(n-r)+e.slice(s.length)},rjust:(e,t)=>{N("rjust",t,1,2);const n=On(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?Ga(t[1]):" ",s=De(e);return s>=n?e:r.repeat(n-s)+e},ljust:(e,t)=>{N("ljust",t,1,2);const n=On(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?Ga(t[1]):" ",s=De(e);return s>=n?e:e+r.repeat(n-s)},center:(e,t)=>{N("center",t,1,2);const n=On(t[0],"Python int too large to convert to C ssize_t"),r=t.length>1?Ga(t[1]):" ",s=De(e);if(s>=n)return e;const i=n-s,o=(i>>1)+(i&n&1);return r.repeat(o)+e+r.repeat(i-o)},expandtabs:(e,t,n)=>{const[r]=oe("expandtabs",t,n,["tabsize"]);return ep(e,r===void 0?8:Qd(r))},encode:(e,t,n)=>{const[r,s]=oe("encode",t,n,["encoding","errors"]);return new O(io(e,r,s),!1)},format:(e,t,n)=>Va(e,t,n),format_map:(e,t)=>(N("str.format_map",t,1,1),Va(e,[],null,t[0])),translate:(e,t)=>(N("str.translate",t,1,1),lp(e,t[0])),maketrans:(e,t)=>Yu(t)};function Ft(e,t){return e===t||Ye(e,t)}function Ha(e,t,n){N("index",t,1,3);const[r,s]=ds(e.length,t,1,"");for(let i=r;i<s&&i<e.length;i++)if(Ft(e[i],t[0]))return nn(i-r),BigInt(i);throw nn(Math.max(0,Math.min(s,e.length)-r)),c("ValueError",`${n}.index(x): x not in ${n}`)}function Ja(e,t){let n=0;nn(e.length);for(let r=0;r<e.length;r++)Ft(e[r],t)&&n++;return BigInt(n)}function oo(e,t,n){const r=e.slice();e.length=0;try{const s=t!=null,i=s?r.map(u=>P(t,[u],null)):r;n&&(i.reverse(),s&&r.reverse());let o=null;const a=i.length;if(a>1){let u=typeof i[0];for(let _=1;_<a&&u!=="mixed";_++){const d=typeof i[_];d!==u&&(u=(d==="bigint"||d==="number")&&(u==="bigint"||u==="number")?"num":"mixed")}const f=u==="bigint"||u==="number"||u==="num"||u==="string";s?(o=Array.from(i,(_,d)=>d),o.sort(f?(_,d)=>i[_]<i[d]?-1:0:(_,d)=>gr("<",i[_],i[d])?-1:0)):i.sort(f?(_,d)=>_<d?-1:0:(_,d)=>gr("<",_,d)?-1:0)}if(e.length)throw c("ValueError","list modified during sort");const l=o?o.map(u=>r[u]):s?r:i;n&&l.reverse();for(let u=0;u<l.length;u++)e.push(l[u])}catch(s){if(!e.length)for(const i of r)e.push(i);throw s}}function Hu(e,t,n){const r=t.length+Object.keys(n||{}).length;if(e==="sort"&&r>2)throw c("TypeError",`sort() takes at most 2 ${t.length?"":"keyword "}arguments (${r} given)`);if(t.length)throw c("TypeError",`${e}() takes no positional arguments`);let s=null,i=!1;for(const o in n)if(o==="key")s=n.key;else if(o==="reverse")i=W(n.reverse);else throw ln(e,o,["key","reverse"]);return[s,i]}const Ju={append:(e,t)=>(t.length!==1&&N("list.append",t,1,1),e.push(t[0]),null),extend:(e,t)=>{N("list.extend",t,1,1);const n=Kn(t[0]);for(let r=0,s=n.length;r<s;r++)e.push(n[r]);return null},insert:(e,t)=>{N("insert",t,2,2);let n=he(t[0]);return n<0?(n+=e.length,n<0&&(n=0)):n>e.length&&(n=e.length),e.splice(n,0,t[1]),null},pop:(e,t)=>{if(N("pop",t,0,1),!e.length&&!t.length)throw c("IndexError","pop from empty list");if(!t.length)return e.pop();let n=On(t[0],"Python int too large to convert to C ssize_t");if(!e.length)throw c("IndexError","pop from empty list");if(n<0&&(n+=e.length),n<0||n>=e.length)throw c("IndexError","pop index out of range");return n===e.length-1?e.pop():e.splice(n,1)[0]},remove:(e,t)=>{N("list.remove",t,1,1);for(let n=0;n<e.length;n++)if(Ft(e[n],t[0]))return nn(n),e.splice(n,1),null;throw nn(e.length),c("ValueError","list.remove(x): x not in list")},index:(e,t)=>Ha(e,t,"list"),count:(e,t)=>(N("list.count",t,1,1),Ja(e,t[0])),sort:(e,t,n)=>{const[r,s]=Hu("sort",t,n);return oo(e,r,s),null},reverse:(e,t)=>(N("list.reverse",t,0,0),e.reverse(),null),clear:(e,t)=>(N("list.clear",t,0,0),e.length=0,null),copy:(e,t)=>(N("list.copy",t,0,0),e.slice())},Zu={index:(e,t)=>Ha(e.items,t,"tuple"),count:(e,t)=>(N("tuple.count",t,1,1),Ja(e.items,t[0]))};function Mr(e,t,n,r){if(N(r,t,0,1),t.length){const s=t[0];if(s instanceof M||_e(s)&&An(s,"keys"))vt(e,s);else{const i=te(s);let o=0;for(let a=i();a!==T;a=i(),o++){let l;try{l=Na(a,2)}catch(u){if(!(u instanceof le&&u.pyType==="TypeError"))throw u;const f=c("TypeError","object is not iterable");throw fn(f).notes=[`Cannot convert dictionary update sequence element #${o} to a sequence`],f}if(l.length!==2)throw c("ValueError",`dictionary update sequence element #${o} has length ${l.length}; 2 is required`);xe(e,l[0],l[1])}}}for(const s in n)xe(e,s,n[s])}const Za={get:(e,t)=>{N("get",t,1,2);const n=ht(e,t[0]);return n!==void 0?n:t.length>1?t[1]:null},keys:(e,t)=>(N("dict.keys",t,0,0),new Ge(e,"keys")),values:(e,t)=>(N("dict.values",t,0,0),new Ge(e,"values")),items:(e,t)=>(N("dict.items",t,0,0),new Ge(e,"items")),pop:(e,t)=>{N("pop",t,1,2);const n=ht(e,t[0]);if(n===void 0){if(t.length>1)return t[1];throw qt(t[0])}return ts(e,t[0]),n},popitem:(e,t)=>{if(N("dict.popitem",t,0,0),!e.m.size)throw qt("popitem(): dictionary is empty");let n;for(const i of e.m.keys())n=i;const r=e.m.get(n),s=new x([r[0],r[1]]);return e.m.delete(n),s},setdefault:(e,t)=>{N("setdefault",t,1,2);const n=ht(e,t[0]);if(n!==void 0)return n;const r=t.length>1?t[1]:null;return xe(e,t[0],r),r},update:(e,t,n)=>(Mr(e,t,n,"update"),null),clear:(e,t)=>(N("dict.clear",t,0,0),e.m.clear(),e.m.hc&&e.m.hc.clear(),null),copy:(e,t)=>(N("dict.copy",t,0,0),bn(e)),fromkeys:(e,t)=>Xu(Ne(e),t),__reversed__:e=>{const t=[...e.m.values()].map(r=>r[0]).reverse();let n=0;return new qe(()=>n<t.length?t[n++]:T,"dict_reversekeyiterator")}};function Xu(e,t){N("fromkeys",t,1,2);const n=t.length>1?t[1]:null,r=e===m.dict?new M:P(e,[],null),s=te(t[0]);for(let i=s();i!==T;i=s())r instanceof M&&!r.cls?xe(r,i,n):yt(r,i,n);return r}const Qu={isdisjoint:(e,t)=>{N("dict_keys.isdisjoint",t,1,1);const n=te(t[0]);for(let r=n();r!==T;r=n())if(zn(e,r))return!1;return!0}},fp=e=>e instanceof U?e:Er(e,!1),ni={add:(e,t)=>(N("set.add",t,1,1),En(e,t[0]),null),remove:(e,t)=>{if(N("set.remove",t,1,1),!cf(e,t[0]))throw qt(t[0]);return null},discard:(e,t)=>(N("set.discard",t,1,1),cf(e,t[0]),null),pop:(e,t)=>(N("set.pop",t,0,0),x_(e)),clear:(e,t)=>(N("set.clear",t,0,0),Rs(e),null),copy:e=>Dt(e,e.frozen),update:(e,t)=>{for(const n of t)Wn(e,n);return null},union:(e,t)=>{const n=Dt(e,e.frozen);for(const r of t)Wn(n,r);return n},intersection:(e,t)=>{let n=Dt(e,e.frozen);for(const r of t)n=ns(n,r,e.frozen);return n},intersection_update:(e,t)=>{let n=e;for(const r of t)n=ns(n,r,!1);return n!==e&&(Rs(e),Bs(e,n)),null},difference:(e,t)=>{if(!t.length)return Dt(e,e.frozen);const n=_f(e,t[0],e.frozen);for(let r=1;r<t.length;r++)Ri(n,t[r]);return n},difference_update:(e,t)=>{for(const n of t)Ri(e,n);return null},symmetric_difference:(e,t)=>{const n=Er(t[0],e.frozen);return Li(n,e),n},symmetric_difference_update:(e,t)=>(N("set.symmetric_difference_update",t,1,1),Li(e,t[0]instanceof U?t[0]:Er(t[0],!1)),null),issubset:(e,t)=>{const n=t[0]instanceof U?t[0]:ns(e,t[0],!1);return e.m.size<=n.m.size&&Gn(e,n)},issuperset:(e,t)=>{const n=fp(t[0]);return Gn(n,e)},isdisjoint:(e,t)=>{const n=te(t[0]);for(let r=n();r!==T;r=n())if(e.m.has(Un(e.m,r,!1)))return!1;return!0}},ri={};for(const e of["copy","union","intersection","difference","symmetric_difference","issubset","issuperset","isdisjoint"])ri[e]=ni[e];for(const[e,t]of[["set",ni],["frozenset",ri]])for(const n of["symmetric_difference","issubset","issuperset","isdisjoint"]){const r=t[n],s=`${e}.${n}`;t[n]=(i,o)=>(N(s,o,1,1),r(i,o))}function up(e,t,n){const[r,s,i]=oe("to_bytes",t,n,["length","byteorder","signed"]),o=r===void 0?1:On(r,"Python int too large to convert to C ssize_t"),a=s==="little";if(o<0)throw c("ValueError","length argument must be non-negative");if(o>4e6)throw c("MemoryError","that would be way too long!");if(s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const l=i!==void 0&&W(i);let u=J(e);if(u<0n&&!l)throw c("OverflowError","can't convert negative int to unsigned");u<0n&&(u+=1n<<BigInt(8*o));const f=[];for(let _=0;_<o;_++)f.push(Number(u&255n)),u>>=8n;if(u!==0n||l&&J(e)>=0n&&o>0&&f[o-1]>=128||l&&J(e)<0n&&o>0&&f[o-1]<128)throw c("OverflowError","int too big to convert");return new O(a?f:f.reverse(),!1)}function ec(e,t,n){const[r,s,i]=oe("from_bytes",t,n,["bytes","byteorder","signed"],1);if(s!==void 0&&Me(s,"from_bytes() argument 'byteorder'"),s!==void 0&&s!=="big"&&s!=="little")throw c("ValueError","byteorder must be either 'little' or 'big'");const o=se(r);if(!(o instanceof O||Array.isArray(o)||o instanceof x||o!==null&&typeof o=="object"&&An(o,"__iter__")))throw c("TypeError",`cannot convert '${k(r)}' object to bytes`);const a=rr(o instanceof O?o:ee(o)),l=s==="little";let u=0n;const f=l?a.slice().reverse():a;for(const _ of f)u=u<<8n|BigInt(_);return i!==void 0&&W(i)&&a.length&&f[0]>=128&&(u-=1n<<BigInt(8*a.length)),u}function cp(e){if(!Number.isFinite(e))throw c(Number.isNaN(e)?"ValueError":"OverflowError",`cannot convert ${Number.isNaN(e)?"NaN":"Infinity"} to integer ratio`);let[t,n]=Jo(e);if(t===0n)return[0n,1n];for(;(t&1n)===0n;)t>>=1n,n++;return n>=0?[t<<BigInt(n),1n]:[t,1n<<BigInt(-n)]}function _p(e){if(Number.isNaN(e))return"nan";if(!Number.isFinite(e))return e>0?"inf":"-inf";const t=e<0||Object.is(e,-0)?"-":"";if(e===0)return t+"0x0.0p+0";ut.setFloat64(0,e);const n=ut.getUint32(0),r=ut.getUint32(4),s=n>>>20&2047,i=(n&1048575).toString(16).padStart(5,"0")+r.toString(16).padStart(8,"0"),o=s?s-1023:-1022;return`${t}0x${s?1:0}.${i}p${o<0?"":"+"}${o}`}function tc(e){if(N("float.fromhex",e,1,1),typeof se(e[0])!="string")throw c("TypeError","bad argument type for built-in operation");const t=se(e[0]).trim().toLowerCase(),n=/^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);if(/^[+-]?inf(inity)?$/.test(t))return t[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(t))return NaN;if(!n||!n[2]&&!n[3])throw c("ValueError","invalid hexadecimal floating-point string");const r=(n[2]||"")+(n[3]||"");let s=0;for(const i of r)s=s*16+parseInt(i,16);return s*=Math.pow(2,(n[4]?+n[4]:0)-4*(n[3]||"").length),n[1]==="-"?-s:s}const Xa={bit_length:e=>BigInt(sn(J(e))),bit_count:e=>{let t=rn(J(e)),n=0;for(;t;)n+=t&1n?1:0,t>>=1n;return BigInt(n)},to_bytes:(e,t,n)=>up(e,t,n),from_bytes:(e,t,n)=>ec(m.int,t,n),as_integer_ratio:e=>new x([J(e),1n]),conjugate:e=>J(e),is_integer:()=>!0},Qa={is_integer:e=>Number.isInteger(e),as_integer_ratio:e=>new x(cp(e)),hex:e=>_p(e),fromhex:(e,t)=>tc(t),conjugate:e=>e},el={conjugate:e=>new L(e.re,-e.im)},nc={count:(e,t)=>(N("range.count",t,1,1),zn(e,t[0])?pe(t[0])?1n:Ja(ee(e),t[0]):0n),index:(e,t)=>{if(N("range.index",t,1,1),!zn(e,t[0]))throw c("ValueError",pe(t[0])?"range.index(x): x not in range":"sequence.index(x): x not in sequence");return pe(t[0])?(J(t[0])-e.start)/e.step:Ha(ee(e),t,"list")}},Cr=e=>{if(e instanceof O)return ze(e.a);if(pe(e))return String.fromCharCode(Number(J(e))&255);if(e instanceof x)return new x(e.items.map(Cr));if(e==null)return e;throw c("TypeError",`a bytes-like object is required, not '${k(e)}'`)},pn=(e,t)=>new O(Array.from(e,n=>n.charCodeAt(0)),t);function rc(e,t){return(n,r,s)=>{ti[e].length<3&&Ws(`${k(n)}.${e}`,s);const i=ti[e](ze(n.a),r.map(o=>typeof o=="bigint"&&!["center","ljust","rjust","zfill","expandtabs","split","rsplit","replace","find","rfind","index","rindex","count","startswith","endswith"].includes(e)?o:o instanceof O||o instanceof x?Cr(o):o),s);return t?typeof i=="string"?pn(i,n.mut):Array.isArray(i)?i.map(o=>pn(o,n.mut)):i instanceof x?new x(i.items.map(o=>pn(o,n.mut))):i:i}}const sc={isdigit:/^[0-9]+$/,isalpha:/^[A-Za-z]+$/,isalnum:/^[A-Za-z0-9]+$/,isspace:/^[ \t\n\r\x0b\x0c]+$/},vr={decode:(e,t,n)=>{const[r,s]=oe("decode",t,n,["encoding","errors"]);return ei(e.a,r,s)},hex:(e,t)=>{const n=t.length?ue(t[0]):"";return e.a.map(r=>r.toString(16).padStart(2,"0")).join(n)},fromhex:(e,t)=>tl(t[0],e.mut),join:(e,t)=>{N("bytes.join",t,1,1);const n=[];return ee(t[0]).forEach((r,s)=>{if(!(r instanceof O))throw c("TypeError",`sequence item ${s}: expected a bytes-like object, ${k(r)} found`);s&&n.push(...e.a),n.push(...r.a)}),new O(n,e.mut)},upper:e=>new O(e.a.map(t=>t>=97&&t<=122?t-32:t),e.mut),lower:e=>new O(e.a.map(t=>t>=65&&t<=90?t+32:t),e.mut),isupper:e=>e.a.some(t=>t>=65&&t<=90)&&!e.a.some(t=>t>=97&&t<=122),islower:e=>e.a.some(t=>t>=97&&t<=122)&&!e.a.some(t=>t>=65&&t<=90),isascii:e=>e.a.every(t=>t<128),count:(e,t)=>{const n=ze(e.a);return Uu(n,[Cr(t[0]),...t.slice(1)])},find:(e,t)=>BigInt(ir(ze(e.a),[Cr(t[0]),...t.slice(1)],"find",!1)),rfind:(e,t)=>BigInt(ir(ze(e.a),[Cr(t[0]),...t.slice(1)],"rfind",!0)),index:(e,t)=>{const n=ir(ze(e.a),[Cr(t[0]),...t.slice(1)],"index",!1);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)},rindex:(e,t)=>{const n=ir(ze(e.a),[Cr(t[0]),...t.slice(1)],"rindex",!0);if(n<0)throw c("ValueError","subsection not found");return BigInt(n)}};for(const e of["split","rsplit","strip","lstrip","rstrip","replace","partition","rpartition","center","ljust","rjust","zfill","removeprefix","removesuffix","expandtabs","splitlines","title","capitalize","swapcase"])vr[e]=rc(e,!0);for(const e of["startswith","endswith"])vr[e]=rc(e,!1);for(const e in sc)vr[e]=t=>sc[e].test(ze(t.a));function tl(e,t){const n=se(e);if(typeof n!="string")throw c("TypeError",`fromhex() argument must be str or bytes-like, not ${k(e)}`);const r=n.replace(/\s+/g,""),s=/^(?:\s*[0-9a-fA-F]{2})*\s*(?:[0-9a-fA-F](?=[^]))?/.exec(n)[0].length;if(/^[0-9a-fA-F]*$/.test(r)&&r.length%2)throw c("ValueError","fromhex() arg must contain an even number of hexadecimal digits");if(!/^([0-9a-fA-F]{2})*$/.test(r))throw c("ValueError",`non-hexadecimal number found in fromhex() arg at position ${s}`);const i=[];for(let o=0;o<r.length;o+=2)i.push(parseInt(r.slice(o,o+2),16));return new O(i,t)}const nl=e=>{const t=Te(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);if(t<0n||t>255n)throw c("ValueError","byte must be in range(0, 256)");return Number(t)},rl=Object.assign({},vr,{append:(e,t)=>(N("bytearray.append",t,1,1),e.a.push(nl(t[0])),null),extend:(e,t)=>{N("bytearray.extend",t,1,1);for(const n of rr(t[0]))e.a.push(n);return null},pop:(e,t)=>{if(!e.a.length)throw c("IndexError","pop from empty bytearray");let n=t.length?he(t[0]):e.a.length-1;if(n<0&&(n+=e.a.length),n<0||n>=e.a.length)throw c("IndexError","pop index out of range");return BigInt(e.a.splice(n,1)[0])},insert:(e,t)=>{let n=he(t[0]);return n<0&&(n=Math.max(0,n+e.a.length)),e.a.splice(Math.min(n,e.a.length),0,nl(t[1])),null},remove:(e,t)=>{const n=e.a.indexOf(nl(t[0]));if(n<0)throw c("ValueError","value not found in bytearray");return e.a.splice(n,1),null},reverse:e=>(e.a.reverse(),null),clear:e=>(e.a.length=0,null),copy:e=>new O(e.a.slice(),!0)}),ao={send:(e,t)=>(N("generator.send",t,1,1),kd(e,t[0])),throw:(e,t)=>{N("throw",t,1,3);let n=t[0];if(n instanceof K&&(n=P(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof fe&&ge(n.cls,m.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+k(n));return Nd(e,tr(n,b.line))},close:e=>lu(e)},ic={__aiter__:e=>e,__anext__:e=>Oa(e,0,null,"__anext__"),asend:(e,t)=>(N("async_generator.asend",t,1,1),Oa(e,0,t[0],"asend")),athrow:(e,t)=>{N("athrow",t,1,3);let n=t[0];if(n instanceof K&&(n=P(n,t.length>1&&t[1]!==null?[t[1]]:[],null)),!(n instanceof fe&&ge(n.cls,m.BaseException)))throw c("TypeError","exceptions must be classes or instances deriving from BaseException, not "+k(n));return Oa(e,1,tr(n,b.line),"athrow")},aclose:e=>new rt(null,e.env,"coro",()=>$d(e),"aclose")};for(const[e,t]of Object.entries({str:ti,int:Xa,float:Qa,complex:el,frozenset:ri,set:ni,bytes:vr,bytearray:rl,generator:ao}))for(const n in t){const r=t[n];r.length<2&&n[0]!=="_"&&(t[n]=(s,i)=>(i&&i.length&&N(`${e}.${n}`,i,0,0),r(s)))}function lo(e){switch(typeof e){case"string":return ti;case"bigint":case"boolean":return Xa;case"number":return Qa}return e==null?null:Array.isArray(e)?Ju:e instanceof M?Za:e instanceof U?e.frozen?ri:ni:e instanceof x?Zu:e instanceof rt?e.kind==="agen"?ic:ao:e instanceof O?e.mut?rl:vr:e instanceof Ge?Qu:e instanceof Ae?nc:e instanceof L?el:null}function ce(e,t,n,r){const s=new K(e,t);return s.mro=t.length?Ht(s):[s],s.layout=n||(t.length?t[0].layout:"object"),s.fast=r||null,m[e]=s,s}const re=(e,t,n)=>{const r=new Ee(e,t,!0);return n&&(r.dflt=!0),r},de=(e,t)=>new Ee(e,t,!1),fo=new Map,dp=new Set("ceil class_getitem dir floor format getnewargs instancecheck length_hint reduce reduce_ex reversed round sizeof subclasscheck subclasses trunc".split(" ").map(e=>`__${e}__`));function oc(e){const t=Object.create(null);for(const n of e.split(",")){const[r,...s]=n.split(" "),[i,o=i]=r.split("-").map(Number);for(const a of s)t[a]=[i,o]}return t}function sl(e,t){for(const n in e.d){const r=e.d[n];if(!(r instanceof Ee))continue;const s=r.fn,i=fo.get(r);if(i!==void 0){i.includes(e)||i.push(e);continue}if(!r.meth){if(n!=="__new__")continue;fo.set(r,[e]),r.fn=(f,_)=>{if(!f.length)throw c("TypeError",`${e.name}.__new__(): not enough arguments`);if(!(f[0]instanceof K))throw c("TypeError",`${e.name}.__new__(X): X is not a type object (${k(f[0])})`);if(!ge(f[0],e))throw c("TypeError",`${e.name}.__new__(${f[0].name}): ${f[0].name} is not a subtype of ${e.name}`);return s(f,_)};continue}const o=[e],a=/^__/.test(n)&&!dp.has(n),l=t&&t[n],u=f=>{if(!f.length)throw c("TypeError",a?`descriptor '${n}' of '${e.name}' object needs an argument`:`unbound method ${e.name}.${n}() needs an argument`);const _=Ne(f[0]);if(_!==e&&e!==m.object&&!o.some(d=>ge(_,d)))throw c("TypeError",a?`descriptor '${n}' requires a '${e.name}' object but received a '${_.name}'`:`descriptor '${n}' for '${e.name}' objects doesn't apply to a '${_.name}' object`);l?(f.length<=l[0]||f.length>l[1]+1)&&N(`${e.name}.${n}`,f.slice(1),l[0],l[1]):$u(n,f.length-1)};fo.set(r,o),r.fn=s.length<2?f=>(u(f),s(f)):(f,_)=>(u(f),s(f,_))}}ce("object",[]),ce("type",[m.object]);function qr(e,t){switch(e.layout){case"list":{const n=[];return e!==m.list&&(n.cls=e,n.d=new ne),n}case"dict":{const n=new M;return e!==m.dict&&(n.cls=e,n.d=new ne),n}case"set":case"frozenset":{const n=new U(e.layout==="frozenset");return e!==m.set&&e!==m.frozenset&&(n.cls=e,n.d=new ne),n}case"tuple":{const n=new x(t&&t.length?ee(t[0]):[]);return e!==m.tuple&&(n.cls=e,n.d=new ne),n}case"exc":return Sn(e,t||[]);case"int":case"float":case"str":case"complex":case"bytes":case"bytearray":throw c("TypeError",`object.__new__(${e.name}) is not safe, use ${e.mro.find(n=>!n.user||!pr(n.d,"__new__")).name}.__new__()`)}if(e.layout!=="object")throw c("TypeError",`cannot create '${e.name}' instances`);return new fe(e)}function ac(e,t,n){const r=e.d.__abstractmethods__;if(r!=null&&W(r)){const l=ee(r).map(u=>ue(u)).sort();throw c("TypeError",`Can't instantiate abstract class ${e.name} without an implementation for abstract method${l.length>1?"s":""} ${l.map(u=>`'${u}'`).join(", ")}`)}const s=Re(e,"__new__");let i;s===m.object.d.__new__?i=qr(e,t):i=P(s instanceof Tt?s.f:s,[e,...t],n);const o=Ne(i);if(!(o instanceof K)||!ge(o,e))return i;const a=Re(o,"__init__");if(a===m.object.d.__init__){if((t.length||n!==null&&Jt(n))&&s===m.object.d.__new__)throw c("TypeError",`${e.name}() takes no arguments`)}else{const l=j(a,i,t,n);if(l!==null)throw c("TypeError",`__init__() should return None, not '${k(l)}'`)}return i}const Qe=m.object.d;Qe.__new__=de("__new__",(e,t)=>{const n=e[0];if(e.length>1||t&&Jt(t)){if(Re(n,"__new__")!==Qe.__new__)throw c("TypeError","object.__new__() takes exactly one argument (the type to instantiate)");if(Re(n,"__init__")===Qe.__init__)throw c("TypeError",`${n.name}() takes no arguments`)}return qr(n,e.slice(1))}),Qe.__init__=re("__init__",(e,t)=>{if(e.length>1||t&&Jt(t)){const n=Ne(e[0]);if(Re(n,"__init__")!==Qe.__init__)throw c("TypeError","object.__init__() takes exactly one argument (the instance to initialize)");if(Re(n,"__new__")===Qe.__new__)throw c("TypeError",`${n.name}() takes no arguments`)}return null},!0),Qe.__repr__=re("__repr__",e=>{const t=e[0];return t instanceof fe?`<${t.cls.module==="builtins"?"":t.cls.module+"."}${t.cls.qualname} object at ${mr(t)}>`:Z(t)},!0),Qe.__str__=re("__str__",e=>Z(e[0]),!0),Qe.__eq__=re("__eq__",e=>e[0]===e[1]?!0:ie,!0),Qe.__ne__=re("__ne__",e=>{const t=j(Re(Ne(e[0]),"__eq__"),e[0],[e[1]]);return t===ie?ie:!W(t)},!0);for(const e of["__lt__","__le__","__gt__","__ge__"])Qe[e]=re(e,()=>ie,!0);Qe.__hash__=re("__hash__",e=>BigInt(qn(e[0]))*1000003n%2305843009213693951n,!0);const il=e=>_e(e)||e instanceof K,ol=e=>{if(typeof se(e)!="string")throw c("TypeError",`attribute name must be string, not '${k(e)}'`);return se(e)};Qe.__getattribute__=re("__getattribute__",e=>(il(e[0])?Fd:He)(e[0],ol(e[1])),!0),Qe.__setattr__=re("__setattr__",e=>((il(e[0])?Nu:Ys)(e[0],ol(e[1]),e[2]),null),!0),Qe.__delattr__=re("__delattr__",e=>((il(e[0])?qa:va)(e[0],ol(e[1])),null),!0),Qe.__format__=re("__format__",e=>{if(Qs(e[1])!=="")throw c("TypeError",`unsupported format string passed to ${k(e[0])}.__format__`);return ue(e[0])},!0),Qe.__init_subclass__=new We(de("__init_subclass__",()=>null)),Qe.__subclasshook__=new We(de("__subclasshook__",()=>ie)),Qe.__dir__=re("__dir__",e=>_c(e[0]),!0),Qe.__sizeof__=re("__sizeof__",()=>32n,!0),Qe.__reduce_ex__=re("__reduce_ex__",e=>new x([Ne(e[0]),new x([])]),!0);const Fr=m.type.d;Fr.__call__=re("__call__",(e,t)=>ac(e[0],e.slice(1),t),!0),Fr.__new__=de("__new__",(e,t)=>lc(e,t)),Fr.__init__=re("__init__",()=>null,!0),Fr.__prepare__=new We(de("__prepare__",()=>new M)),Fr.__instancecheck__=re("__instancecheck__",e=>du(e[1],e[0]),!0),Fr.__subclasscheck__=re("__subclasscheck__",e=>{if(!(e[1]instanceof K))throw c("TypeError","issubclass() arg 1 must be a class");return ge(e[1],e[0])},!0),Fr.mro=re("mro",e=>e[0].mro.slice(),!0);function lc(e,t){const n=e[0];if(e.length===2)return Ne(e[1]);if(e.length!==4)throw c("TypeError","type() takes 1 or 3 arguments");const[,r,s,i]=e;if(typeof r!="string")throw c("TypeError",`type.__new__() argument 1 must be str, not ${$n(r)}`);if(!(s instanceof x))throw c("TypeError",`type.__new__() argument 2 must be tuple, not ${k(s)}`);if(!(i instanceof M))throw c("TypeError",`type.__new__() argument 3 must be dict, not ${k(i)}`);const o=new ne;for(const[l,u]of i.m.values())o[ue(l)]=u;o.__module__===void 0&&(o.__module__=b&&b.globals.__name__!==void 0?b.globals.__name__:"__main__");const a=b&&b.body&&b.body.qual===o.__qualname__?b.body:null;return a&&(a.vars=o),hu(r,mu(s.items),o,n===m.type?null:n,t||new ne,a)}m.type.fast=(e,t)=>{if(e.length===1&&!t)return Ne(e[0]);if(e.length===3){const n=e[1]instanceof x?e[1].items:[];let r=m.type;for(const s of n)s instanceof K&&s.meta&&ge(s.meta,r)&&(r=s.meta);return r!==m.type?P(r,e,t):lc([m.type,...e],t)}throw c("TypeError","type() takes 1 or 3 arguments")};function fc(e){const t=e.args?e.args.items:[];return t.length===1&&ge(e.cls,m.KeyError)?Z(t[0]):t.length===0?"":t.length===1?ue(t[0]):Z(e.args)}ce("BaseException",[m.object],"exc");const Dr=m.BaseException.d;Dr.__new__=de("__new__",e=>Sn(e[0],e.slice(1))),Dr.__init__=re("__init__",(e,t)=>{if(t&&Jt(t)){const n=Xf(e[0].cls);if(n!==null&&Object.keys(t).every(r=>n.includes(r)))e[0].about={...t};else if(Re(Ne(e[0]),"__init__")===Dr.__init__)throw c("TypeError",`${k(e[0])}() takes no keyword arguments`)}return e[0].args=new x(e.slice(1)),null}),Dr.__str__=re("__str__",e=>fc(e[0])),Dr.__repr__=re("__repr__",e=>`${e[0].cls.qualname}(${e[0].args.items.map(Z).join(", ")})`),Dr.with_traceback=re("with_traceback",e=>e[0]),Dr.add_note=re("add_note",e=>{if(typeof e[1]!="string")throw c("TypeError",`note must be a str, not '${k(e[1])}'`);return(e[0].notes||(e[0].notes=[])).push(e[1]),null});const uc=[["BaseExceptionGroup","BaseException"],["GeneratorExit","BaseException"],["KeyboardInterrupt","BaseException"],["SystemExit","BaseException"],["Exception","BaseException"],["ArithmeticError","Exception"],["FloatingPointError","ArithmeticError"],["OverflowError","ArithmeticError"],["ZeroDivisionError","ArithmeticError"],["AssertionError","Exception"],["AttributeError","Exception"],["BufferError","Exception"],["EOFError","Exception"],["ImportError","Exception"],["ModuleNotFoundError","ImportError"],["LookupError","Exception"],["IndexError","LookupError"],["KeyError","LookupError"],["MemoryError","Exception"],["NameError","Exception"],["UnboundLocalError","NameError"],["OSError","Exception"],["BlockingIOError","OSError"],["ChildProcessError","OSError"],["ConnectionError","OSError"],["BrokenPipeError","ConnectionError"],["ConnectionAbortedError","ConnectionError"],["ConnectionRefusedError","ConnectionError"],["ConnectionResetError","ConnectionError"],["FileExistsError","OSError"],["FileNotFoundError","OSError"],["InterruptedError","OSError"],["IsADirectoryError","OSError"],["NotADirectoryError","OSError"],["PermissionError","OSError"],["ProcessLookupError","OSError"],["TimeoutError","OSError"],["ReferenceError","Exception"],["RuntimeError","Exception"],["NotImplementedError","RuntimeError"],["PythonFinalizationError","RuntimeError"],["RecursionError","RuntimeError"],["StopAsyncIteration","Exception"],["StopIteration","Exception"],["SyntaxError","Exception"],["IndentationError","SyntaxError"],["TabError","IndentationError"],["SystemError","Exception"],["TypeError","Exception"],["ValueError","Exception"],["UnicodeError","ValueError"],["UnicodeDecodeError","UnicodeError"],["UnicodeEncodeError","UnicodeError"],["UnicodeTranslateError","UnicodeError"],["Warning","Exception"],["BytesWarning","Warning"],["DeprecationWarning","Warning"],["EncodingWarning","Warning"],["FutureWarning","Warning"],["ImportWarning","Warning"],["PendingDeprecationWarning","Warning"],["ResourceWarning","Warning"],["RuntimeWarning","Warning"],["SyntaxWarning","Warning"],["UnicodeWarning","Warning"],["UserWarning","Warning"]];for(const[e,t]of uc)ce(e,[m[t]],"exc");ce("ExceptionGroup",[m.BaseExceptionGroup,m.Exception],"exc"),ce("UnsupportedOperation",[m.OSError,m.ValueError],"exc").module="io";for(const e of[m.BaseExceptionGroup,m.ExceptionGroup])e.d.__new__=de("__new__",t=>{if(t.length!==3)throw c("TypeError",`${t[0].name}.__new__() takes exactly 2 arguments (${t.length-1} given)`);const n=Sn(t[0],[t[1],t[2]]);return n.d.message=t[1],n.d.exceptions=new x(ee(t[2])),n}),e.d.__str__=re("__str__",t=>{const n=t[0].d.exceptions.items.length;return`${ue(t[0].d.message)} (${n} sub-exception${n===1?"":"s"})`});m.KeyError.d.__str__=re("__str__",e=>fc(e[0]));const Bt=(e,t)=>{if(t)for(const n in t)throw c("TypeError",`${e}() takes no keyword arguments`)};ce("int",[m.object],"int",(e,t)=>xp(e,t)),ce("bool",[m.int],"int",(e,t)=>(Bt("bool",t),N("bool",e,0,1),e.length?W(e[0]):!1)),ce("float",[m.object],"float",(e,t)=>(Bt("float",t),N("float",e,0,1),e.length?fl(e[0]):0)),ce("complex",[m.object],"complex",(e,t)=>Np(e,t)),ce("str",[m.object],"str",(e,t)=>Ip(e,t)),ce("list",[m.object],"list",(e,t)=>(Bt("list",t),N("list",e,0,1),e.length?ee(e[0]):[])),ce("tuple",[m.object],"tuple",(e,t)=>(Bt("tuple",t),N("tuple",e,0,1),new x(e.length?ee(e[0]):[]))),ce("dict",[m.object],"dict",(e,t)=>{const n=new M;return Mr(n,e,t||H,"dict"),n}),ce("set",[m.object],"set",(e,t)=>(Bt("set",t),N("set",e,0,1),e.length?Er(e[0],!1):new U(!1))),ce("frozenset",[m.object],"frozenset",(e,t)=>(Bt("frozenset",t),N("frozenset",e,0,1),e.length?e[0]instanceof U&&e[0].frozen&&!e[0].cls?e[0]:Er(e[0],!0):new U(!0))),ce("bytes",[m.object],"bytes",(e,t)=>ul(e,t,!1)),ce("bytearray",[m.object],"bytearray",(e,t)=>ul(e,t,!0)),ce("range",[m.object],"range",(e,t)=>Tp(e,t)),ce("slice",[m.object],"slice",e=>(N("slice",e,1,3),e.length===1?new $e(null,e[0],null):new $e(e[0],e[1],e.length>2?e[2]:null))),ce("NoneType",[m.object],"none",e=>(N("NoneType",e,0,0),null)),ce("ellipsis",[m.object],"none",()=>Os),ce("NotImplementedType",[m.object],"none",()=>ie),ce("function",[m.object],"function"),ce("builtin_function_or_method",[m.object],"function"),ce("method",[m.object],"function"),ce("module",[m.object],"module",e=>new Xe(Me(e[0],"module name"),new ne)),ce("generator",[m.object],"gen"),ce("coroutine",[m.object],"gen"),ce("async_generator",[m.object],"gen"),ce("property",[m.object],"property",(e,t)=>{const[n,r,s,i]=oe("property",e,t||H,["fget","fset","fdel","doc"]);return new bt(n===void 0?null:n,r===void 0?null:r,s===void 0?null:s,i??(n instanceof ve?n.doc:null))}),ce("staticmethod",[m.object],"object",e=>(N("staticmethod",e,1,1),new Tt(e[0]))),ce("classmethod",[m.object],"object",e=>(N("classmethod",e,1,1),new We(e[0]))),ce("super",[m.object],"object",e=>vd(e)),ce("dict_keys",[m.object],"view"),ce("dict_values",[m.object],"view"),ce("dict_items",[m.object],"view"),ce("GenericAlias",[m.object],"object"),ce("UnionType",[m.object],"object"),ce("enumerate",[m.object],"iter",(e,t)=>Sp(e,t)),ce("zip",[m.object],"iter",(e,t)=>Ap(e,t)),ce("map",[m.object],"iter",(e,t)=>$p(e,t)),ce("filter",[m.object],"iter",(e,t)=>(Bt("filter",t),N("filter",e,2,2),Op(e[0],e[1]))),ce("reversed",[m.object],"iter",(e,t)=>(Bt("reversed",t),N("reversed",e,1,1),cl(e[0]))),ce("memoryview",[m.object],"object",(e,t)=>new O(rr(oe("memoryview",e,t||H,["object"],1)[0]),!1)),m.object.fast=(e,t)=>{if(e.length||t&&Jt(t))throw c("TypeError","object() takes no arguments");return new fe(m.object)};for(const e of["enumerate","zip","map","filter","reversed"])Do[e]=m[e];for(const e of["bool","NoneType","ellipsis","NotImplementedType","function","builtin_function_or_method","method","generator","coroutine","async_generator","range","slice","memoryview","dict_keys","dict_values","dict_items"])m[e].final=!0;for(const e of["int","float","str","complex","bytes","bytearray"])m[e].d.__new__=de("__new__",(t,n)=>{const r=t[0];if(!r.user)return r.fast(t.slice(1),n);if(e==="bytearray"){const o=new O([],!0);return o.cls=r,o.d=new ne,o}const s=m[e].fast(t.slice(1),n);if(e!=="complex"&&e!=="bytes")return new be(r,s);const i=e==="bytes"?new O(s.a,!1):new L(s.re,s.im);return i.cls=r,i.d=new ne,i});m.bytearray.d.__init__=re("__init__",(e,t)=>(e[0].a=ul(e.slice(1),t,!0).a,null),!0),m.bytearray.d.__hash__=null,m.bool.d.__repr__=re("__repr__",e=>e[0]?"True":"False",!0),m.NoneType.d.__bool__=re("__bool__",()=>!1,!0);function wt(e,t,n){for(const r in t){const s=t[r];e.d[r]===void 0&&(e.d[r]=re(r,(i,o)=>{if(!i.length)throw c("TypeError",`unbound method ${e.name}.${r}() needs an argument`);const a=se(i[0]);if(!n(a))throw c("TypeError",`descriptor '${r}' for '${e.name}' objects doesn't apply to a '${k(a)}' object`);return o&&s.length<3&&Ws(`${e.name}.${r}`,o),s(a,i.slice(1),o||H)}),fo.set(e.d[r],[e]))}}m.dict.d.fromkeys=new We(de("fromkeys",e=>Xu(e[0],e.slice(1)))),m.int.d.from_bytes=new We(de("from_bytes",(e,t)=>ec(e[0],e.slice(1),t||H))),m.float.d.fromhex=new We(de("fromhex",e=>tc(e.slice(1)))),m.bytes.d.fromhex=new We(de("fromhex",e=>tl(e[1],!1))),m.bytearray.d.fromhex=new We(de("fromhex",e=>tl(e[1],!0))),m.str.d.maketrans=new Tt(de("maketrans",e=>Yu(e))),wt(m.str,ti,e=>typeof e=="string"),wt(m.list,Ju,e=>Array.isArray(e)),wt(m.tuple,Zu,e=>e instanceof x),wt(m.dict,Za,e=>e instanceof M),wt(m.set,ni,e=>e instanceof U),wt(m.frozenset,ri,e=>e instanceof U),wt(m.int,Xa,e=>pe(e)),wt(m.float,Qa,e=>typeof e=="number"),wt(m.complex,el,e=>e instanceof L),wt(m.bytes,vr,e=>e instanceof O),wt(m.bytearray,rl,e=>e instanceof O&&e.mut),wt(m.range,nc,e=>e instanceof Ae),wt(m.generator,ao,e=>e instanceof rt),wt(m.coroutine,ao,e=>e instanceof rt),wt(m.async_generator,ic,e=>e instanceof rt&&e.kind==="agen");for(const e of["keys","values","items"])wt(m["dict_"+e],Qu,t=>t instanceof Ge);function pp(e,t){const n=(r,s)=>{e.d[r]=re(r,(i,o)=>{if(!i.length||!t(i[0]))throw c("TypeError",`descriptor '${r}' requires a '${e.name}' object`);return s(i,o)},!0)};n("__getitem__",r=>al(r[0],r[1])),n("__len__",r=>BigInt(gp(r[0]))),n("__contains__",r=>yp(r[0],r[1])),n("__iter__",r=>new qe(wp(r[0]),Ou(r[0]))),n("__repr__",r=>bp(r[0])),n("__eq__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?si(r[0],r[1]):ie),n("__ne__",r=>typeof r[1]=="object"&&r[1]!==null&&t(r[1])?!si(r[0],r[1]):ie),e!==m.tuple&&e!==m.frozenset&&(n("__setitem__",r=>(mp(r[0],r[1],r[2]),null)),n("__delitem__",r=>(hp(r[0],r[1]),null)))}for(const e of["list","tuple","dict","set","frozenset"])pp(m[e],e==="list"?Array.isArray:e==="tuple"?t=>t instanceof x:e==="dict"?t=>t instanceof M:t=>t instanceof U);m.list.d.__init__=re("__init__",(e,t)=>{Bt("list",t),N("list",e,1,2);const n=e[0],r=e.length>1?ee(e[1]):[];n.length=0;for(const s of r)n.push(s);return null},!0),m.list.d.__iadd__=re("__iadd__",e=>{for(const t of ee(e[1]))e[0].push(t);return e[0]},!0),m.list.d.__add__=re("__add__",e=>Array.isArray(e[1])?e[0].concat(e[1]):ie,!0),m.list.d.__reversed__=re("__reversed__",e=>cl(e[0].slice()),!0),m.list.d.__hash__=null,m.dict.d.__init__=re("__init__",(e,t)=>(Mr(e[0],e.slice(1),t||H,"dict"),null),!0),m.dict.d.__or__=re("__or__",e=>{if(!(e[1]instanceof M))return ie;const t=bn(e[0]);return vt(t,e[1]),t},!0),m.dict.d.__ior__=re("__ior__",e=>(vt(e[0],e[1]),e[0]),!0),m.dict.d.__hash__=null,m.set.d.__init__=re("__init__",(e,t)=>(Bt("set",t),N("set",e,1,2),Rs(e[0]),e.length>1&&Wn(e[0],e[1]),null),!0),m.set.d.__hash__=null,m.tuple.d.__new__=de("__new__",(e,t)=>(Bt("tuple",t),qr(e[0],e.slice(1)))),m.frozenset.d.__new__=de("__new__",e=>{const t=qr(e[0]);return e.length>1&&Wn(t,e[1]),t}),m.tuple.d.__hash__=re("__hash__",e=>(Fs(e[0].items),Qr()),!0),m.list.d.__new__=de("__new__",e=>qr(e[0])),m.dict.d.__new__=de("__new__",e=>qr(e[0])),m.set.d.__new__=de("__new__",e=>qr(e[0]));function al(e,t){if(t instanceof $e&&!(e instanceof M))return qu(e,t.start,t.stop,t.step);if(Array.isArray(e))return e[Nt(t,e.length,"list")];if(e instanceof x)return e.items[Nt(t,e.items.length,"tuple")];if(e instanceof M){const n=ht(e,t);if(n!==void 0)return n;if(e.cls){const r=q(e.cls,"__missing__");if(r!==void 0)return j(r,e,[t])}throw qt(t)}throw c("TypeError",`'${k(e)}' object is not subscriptable`)}function mp(e,t,n){if(Array.isArray(e)){t instanceof $e?Fu(e,t.start,t.stop,t.step,n):e[Nt(t,e.length,"list assignment")]=n;return}if(e instanceof M){xe(e,t,n);return}throw c("TypeError",`'${k(e)}' object does not support item assignment`)}function hp(e,t){if(e instanceof M){if(!ts(e,t))throw qt(t);return}if(Array.isArray(e)){if(t instanceof $e){const[n,,r,s]=Hs(e.length,t.start,t.stop,t.step);Ra(e,n,r,s);return}e.splice(Nt(t,e.length,"list assignment"),1);return}throw c("TypeError",`'${k(e)}' object doesn't support item deletion`)}const gp=e=>Array.isArray(e)?e.length:e instanceof x?e.items.length:e.m.size;function yp(e,t){if(Array.isArray(e)||e instanceof x){const n=Array.isArray(e)?e:e.items;for(let r=0;r<n.length;r++)if(Ft(n[r],t))return!0;return!1}return e instanceof M?Ci(e,t):uf(e,t)}function wp(e){if(Array.isArray(e)){let s=0;return()=>s<e.length?e[s++]:T}if(e instanceof x){const s=e.items;let i=0;return()=>i<s.length?s[i++]:T}if(e instanceof M)return sa(e.m,0,"dictionary");const t=e.t,n=e.m.size;let r=0;return()=>{if(e.m.size!==n)throw c("RuntimeError","Set changed size during iteration");for(;r<t.length;){const s=t[r++];if(s!==null&&s!==on)return s[0]}return T}}function bp(e){return Array.isArray(e)?jt(e,"[","]",()=>e.map(Z).join(", ")):ki(e)}function si(e,t){if(Array.isArray(e))return Pn(e,t);if(e instanceof x)return Pn(e.items,t.items);if(e instanceof M){if(e.m.size!==t.m.size)return!1;for(const n of e.m.values()){const r=ht(t,n[0]);if(r===void 0||r!==n[1]&&!Ye(n[1],r))return!1}return!0}return e.m.size===t.m.size&&Gn(e,t)}function Ep(e){let t=e.codePointAt(0),n=t;for(;/\p{Nd}/u.test(String.fromCodePoint(n-1));)n--;return(t-n)%10}const ll=e=>/[^\x00-\x7f]/.test(e)?e.replace(/\p{Nd}/gu,Ep):e;function cc(e){const t=b?b.maxDigits:4300;if(t>0&&e.length>t)throw c("ValueError",`Exceeds the limit (${t} digits) for integer string conversion: value has ${e.length} digits; use sys.set_int_max_str_digits() to increase the limit`)}function ii(e,t){const n=()=>c("ValueError",`invalid literal for int() with base ${t}: ${at(e)}`);if(t!==0&&(t<2||t>36))throw c("ValueError","int() base must be >= 2 and <= 36, or 0");let r=ll(e.replace(ar,"")),s=!1;(r[0]==="+"||r[0]==="-")&&(s=r[0]==="-",r=r.slice(1));let i=t;const o=r.slice(0,2).toLowerCase();if(t===0&&(i=o==="0x"?16:o==="0o"?8:o==="0b"?2:10,i===10&&/^0/.test(r)&&!/^0+(_0+)*$/.test(r))||((i===16&&o==="0x"||i===8&&o==="0o"||i===2&&o==="0b")&&(r=r.slice(2),r[0]==="_"&&(r=r.slice(1))),!r||!/^[0-9a-z]+(_[0-9a-z]+)*$/i.test(r)))throw n();r=r.replace(/_/g,"").toLowerCase();let a;if(i===10){if(!/^\d+$/.test(r))throw n();cc(r),a=BigInt(r)}else{for(const l of r)if(parseInt(l,36)>=i)throw n();if(i===16)a=BigInt("0x"+r);else if(i===8)a=BigInt("0o"+r);else if(i===2)a=BigInt("0b"+r);else{(i&i-1)!==0&&cc(r),a=0n;const l=BigInt(i);for(const u of r)a=a*l+BigInt(parseInt(u,36))}}return s?-a:a}function uo(e){switch(typeof e){case"bigint":return e;case"boolean":return e?1n:0n;case"number":if(Number.isNaN(e))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(e))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(Math.trunc(e));case"string":return ii(e,10)}if(e instanceof O)return ii(ze(e.a),10);if(_e(e))for(const t of["__int__","__index__","__trunc__"]){if(e instanceof be&&t!=="__int__")return uo(e.v);const n=q(e.cls,t);if(n!==void 0){const r=j(n,e,[]);if(!pe(r))throw c("TypeError",`${t} returned non-int (type ${k(r)})`);return J(r)}}throw c("TypeError",`int() argument must be a string, a bytes-like object or a real number, not '${k(e)}'`)}function xp(e,t){let n;if(t)for(const s in t)if(s==="base")n=t.base;else throw ln("int",s,["base"]);if(N("int",e,0,2),e.length===2&&(n=e[1]),!e.length){if(n!==void 0)throw c("TypeError","int() missing string argument");return 0n}const r=e[0];if(n!==void 0){const s=he(n);if(typeof se(r)=="string")return ii(se(r),s);if(r instanceof O)return ii(ze(r.a),s);throw c("TypeError","int() can't convert non-string with explicit base")}return uo(r)}function ps(e,t){const n=ll(e.replace(ar,"")).toLowerCase();if(/^[+-]?(\d(_?\d)*(\.(\d(_?\d)*)?)?|\.\d(_?\d)*)(e[+-]?\d(_?\d)*)?$/.test(n))return parseFloat(n.replace(/_/g,""));if(/^[+-]?(inf|infinity)$/.test(n))return n[0]==="-"?-1/0:1/0;if(/^[+-]?nan$/.test(n))return NaN;throw c("ValueError",`could not convert string to float: ${at(t)}`)}function fl(e){if(typeof e=="number")return e;if(we(e))return lt(e);if(typeof e=="string")return ps(e,e);if(e instanceof O)return ps(ze(e.a),Po(e.a));if(_e(e)){const t=q(e.cls,"__float__");if(t!==void 0){const r=j(t,e,[]);if(typeof r!="number")throw c("TypeError",`${k(e)}.__float__ returned non-float (type ${k(r)})`);return r}if(e instanceof be)return fl(e.v);const n=q(e.cls,"__index__");if(n!==void 0)return lt(j(n,e,[]))}throw c("TypeError",`float() argument must be a string or a real number, not '${k(e)}'`)}function kp(e){const t=ll(e);if(/(^|\D)_|_(\D|$)/.test(t))throw c("ValueError",`could not convert string to complex: ${Z(e)}`);const n=t.replace(ar,"").replace(/^\((.*)\)$/s,"$1").trim().toLowerCase().replace(/_/g,""),r="(?:(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?|inf(?:inity)?|nan)";let s=new RegExp(`^([+-]?${r})?(?:([+-])(${r})?j)?$`).exec(n);const i=()=>c("ValueError","complex() arg is a malformed string");if(s&&(s[1]!==void 0||s[2]!==void 0)&&n)return s[2]===void 0?new L(ps(s[1],e),0):new L(s[1]!==void 0?ps(s[1],e):0,(s[2]==="-"?-1:1)*(s[3]!==void 0?ps(s[3],e):1));if(s=new RegExp(`^([+-]?)(${r})?j$`).exec(n),s)return new L(0,(s[1]==="-"?-1:1)*(s[2]!==void 0?ps(s[2],e):1));throw i()}function Np(e,t){const[n,r]=oe("complex",e,t||H,["real","imag"]).map(se);if(n===void 0&&r===void 0)return new L(0,0);if(typeof n=="string"&&r===void 0)return kp(n);const s=(l,u)=>{if(l instanceof L)return l;if(we(l))return new L(lt(l),0);if(_e(l)){const f=q(l.cls,"__complex__");return f!==void 0?j(f,l,[]):new L(fl(l),0)}throw c("TypeError",`complex() argument ${r===void 0?"must be a string or a number":`'${u}' must be a real number`}, not ${k(l)}`)},i=n===void 0?new L(0,0):s(n,"real");if(r===void 0)return i;const o=s(r,"imag"),a=l=>l instanceof L||_e(l)&&q(l.cls,"__complex__")!==void 0;return new L(a(r)?i.re-o.im:i.re,a(n)?i.im+o.re:o.re)}function Ip(e,t){if(e.length===1&&!t)return ue(e[0]);N("str",e,0,3);const[n,r,s]=oe("str",e,t||H,["object","encoding","errors"]);if(n===void 0)return"";if(r!==void 0||s!==void 0){for(const[i,o]of[[r,"encoding"],[s,"errors"]])i!==void 0&&Me(i,`str() argument '${o}'`);if(typeof n=="string")throw c("TypeError","decoding str is not supported");if(!(n instanceof O))throw c("TypeError",`decoding to str: need a bytes-like object, ${k(n)} found`);return ei(n.a,r,s)}return ue(n)}function ul(e,t,n){const[r,s,i]=oe(n?"bytearray":"bytes",e,t||H,["source","encoding","errors"]).map(se);if(r===void 0)return new O([],n);if(typeof r=="string"){if(s===void 0)throw c("TypeError","string argument without an encoding");return new O(io(r,s,i),n)}if(s!==void 0)throw c("TypeError","encoding without a string argument");if(pe(r)){const o=J(r);if(o<0n)throw c("ValueError","negative count");if(o>4000000n)throw c("MemoryError","that would be way too long!");return new O(new Array(Number(o)).fill(0),n)}if(_e(r)){const o=q(r.cls,"__bytes__");if(o!==void 0)return new O(rr(j(o,r,[])),n)}return new O(rr(r),n)}function Tp(e,t){Bt("range",t),N("range",e,1,3);const n=e.map(s=>{const i=Te(s);if(i===null)throw c("TypeError",`'${k(s)}' object cannot be interpreted as an integer`);return i});if(n.length===1)return new Ae(0n,n[0],1n);const r=n.length===3?n[2]:1n;if(r===0n)throw c("ValueError","range() arg 3 must not be zero");return new Ae(n[0],n[1],r)}function Sp(e,t){for(const o in t)if(o!=="iterable"&&o!=="start")throw c("TypeError",`'${o}' is an invalid keyword argument for enumerate()`);const[n,r]=oe("enumerate",e,t||H,["iterable","start"]);if(n===void 0)throw c("TypeError","enumerate() missing required argument 'iterable'");const s=te(n);let i=r===void 0?0n:Te(r);if(i===null)throw c("TypeError",`'${k(r)}' object cannot be interpreted as an integer`);return new qe(()=>{const o=s();return o===T?T:new x([i++,o])},"enumerate")}function Ap(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=W(t.strict);else throw ln("zip",i,["strict"]);const r=e.map(te);let s=!1;return new qe(()=>{if(s||!r.length)return T;const i=[];for(let o=0;o<r.length;o++){const a=r[o]();if(a===T){if(s=!0,n){if(o>0)throw c("ValueError",`zip() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);for(let l=1;l<r.length;l++)if(r[l]()!==T)throw c("ValueError",`zip() argument ${l+1} is longer than argument${l>1?"s 1-"+l:" 1"}`)}return T}i.push(a)}return new x(i)},"zip")}function $p(e,t){let n=!1;if(t)for(const i in t)if(i==="strict")n=W(t.strict);else throw ln("map",i,["strict"]);if(e.length<2)throw c("TypeError","map() must have at least two arguments.");const r=e[0],s=e.slice(1).map(te);if(s.length===1){const i=s[0];return new qe(()=>{const o=i();return o===T?T:P(r,[o],null)},"map")}return new qe(()=>{const i=[];for(let o=0;o<s.length;o++){const a=s[o]();if(a===T){if(n&&o>0)throw c("ValueError",`map() argument ${o+1} is shorter than argument${o>1?"s 1-"+o:" 1"}`);return T}i.push(a)}return P(r,i,null)},"map")}function Op(e,t){const n=te(t);return new qe(()=>{for(;;){const r=n();if(r===T)return T;if(Se(),W(e===null?r:P(e,[r],null)))return r}},"filter")}function cl(e){if(_e(e)){const t=q(e.cls,"__reversed__");if(t!==void 0)return j(t,e,[]);if(e instanceof be&&typeof e.v=="string")return cl(e.v);if(e instanceof fe){const n=q(e.cls,"__getitem__");if(n===void 0||q(e.cls,"__len__")===void 0)throw c("TypeError",`'${k(e)}' object is not reversible`);let r=It(e);return new qe(()=>r>0n?j(n,e,[--r]):T,"reversed")}}if(Array.isArray(e)){let t=e.length;return new qe(()=>(t>e.length&&(t=e.length),t>0?e[--t]:T),"list_reverseiterator")}if(typeof e=="string"){const t=Array.from(e);let n=t.length;return new qe(()=>n>0?t[--n]:T,"reversed")}if(e instanceof x){const t=e.items;let n=t.length;return new qe(()=>n>0?t[--n]:T,"reversed")}if(e instanceof Ae){let n=e.length;return new qe(()=>n>0n?e.start+e.step*--n:T,"range_iterator")}if(e instanceof O){const t=e.a;let n=t.length;return new qe(()=>n>0?BigInt(t[--n]):T,"reversed")}if(e instanceof M||e instanceof Ge){const t=e instanceof M?e:e.d,n=e instanceof M?"keys":e.kind,r=[...t.m.values()].reverse();let s=0;return new qe(()=>{if(s>=r.length)return T;const i=r[s++];return n==="keys"?i[0]:n==="values"?i[1]:new x([i[0],i[1]])},`dict_reverse${n==="keys"?"key":n==="values"?"value":"item"}iterator`)}throw c("TypeError",`'${k(e)}' object is not reversible`)}const Je=new ne;function ae(e,t){Je[e]=de(e,t)}for(const e of["object","type","int","bool","float","complex","str","list","tuple","dict","set","frozenset","bytes","bytearray","range","slice","property","staticmethod","classmethod","super","enumerate","zip","map","filter","reversed","memoryview"])Je[e]=m[e];for(const[e]of uc)Je[e]=m[e];Je.BaseException=m.BaseException,Je.ExceptionGroup=m.ExceptionGroup,Je.EnvironmentError=m.OSError,Je.IOError=m.OSError,Je.Ellipsis=Os,Je.NotImplemented=ie,Je.__debug__=!0;function Mp(e,t){if(e==null){const n=b.modules.sys;e=n?n.attrs.stdout:Rr}if(e===Rr){Xn(t);return}if(e===hs){b.errOut.push(t);return}Ie(e,"write",[t],null)}ae("print",(e,t)=>{let n=" ",r=`
`,s=null;if(t)for(const o in t){const a=o==="file"?t[o]:se(t[o]);if(o==="sep"||o==="end"){if(a!==null&&typeof a!="string")throw c("TypeError",`${o} must be None or a string, not ${k(a)}`);o==="sep"?n=a===null?" ":a:r=a===null?`
`:a}else if(o==="file")s=a;else if(o!=="flush")throw ln("print",o,["sep","end","file","flush"])}let i;if(e.length===1)i=typeof e[0]=="string"?e[0]:ue(e[0]);else{i="";for(let o=0;o<e.length;o++)i+=(o?n:"")+ue(e[o])}return Mp(s,i+r),null});function Cp(){return b.lineIdx>=b.lines.length?null:b.lines[b.lineIdx++]}ae("input",e=>{if(N("input",e,0,1),e.length){const n=ue(e[0]);n.length&&(b.usedPrompt=!0,Xn(n))}const t=Cp();if(t===null)throw c("EOFError","EOF when reading a line");return t}),ae("repr",e=>(N("repr",e,1,1),Z(e[0]))),ae("ascii",e=>(N("ascii",e,1,1),os(e[0]))),ae("format",e=>{N("format",e,1,2);const t=e.length>1?lr(e[1]):"";if(typeof t!="string")throw c("TypeError",`format() argument 2 must be str, not ${$n(t)}`);return sr(e[0],t)}),ae("len",e=>(N("len",e,1,1),It(e[0]))),ae("abs",e=>{N("abs",e,1,1);const t=e[0];if(typeof t=="bigint")return t<0n?-t:t;if(typeof t=="number")return Math.abs(t);if(typeof t=="boolean")return t?1n:0n;if(t instanceof L)return gt([t.re,t.im]);if(_e(t)){const n=q(t.cls,"__abs__");if(n!==void 0)return j(n,t,[])}throw c("TypeError",`bad operand type for abs(): '${k(t)}'`)}),ae("hash",e=>(N("hash",e,1,1),Vn(e[0]))),ae("id",e=>(N("id",e,1,1),BigInt(qn(e[0]))*16n+140000000000000n));const oi=e=>W(P(Je.callable,[e],null));ae("callable",e=>{N("callable",e,1,1);const t=e[0];return t instanceof ve||t instanceof Ee||t instanceof tn||t instanceof it||t instanceof K||_e(t)&&q(t.cls,"__call__")!==void 0});function _l(e,t){if(e instanceof K)return!0;if(e instanceof x)return e.items.every(n=>_l(n,t));if(e instanceof Mt)return!0;throw c("TypeError",`${t}() arg 2 must be a type, a tuple of types, or a union`)}ae("isinstance",e=>{N("isinstance",e,2,2);const t=e[1];if(t instanceof K){if(t.meta&&t.meta.user){const r=q(t.meta,"__instancecheck__");if(r!==void 0)return W(j(r,t,[e[0]]))}return du(e[0],t)||t.virtual!==void 0&&t.virtual(e[0])}return _l(t,"isinstance"),(t instanceof x?t.items:t.args).some(r=>r===null?e[0]===null:P(Je.isinstance,[e[0],r],null))}),ae("issubclass",e=>{if(N("issubclass",e,2,2),!(e[0]instanceof K))throw c("TypeError","issubclass() arg 1 must be a class");if(_l(e[1],"issubclass"),e[1]instanceof K&&e[1].meta&&e[1].meta.user){const t=q(e[1].meta,"__subclasscheck__");if(t!==void 0)return W(j(t,e[1],[e[0]]))}return ge(e[0],e[1])}),ae("getattr",e=>{N("getattr",e,2,3);const t=se(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${k(t)}'`);if(e.length<3)return He(e[0],t);try{return He(e[0],t)}catch(n){if(n instanceof le&&nt(n,m.AttributeError))return e[2];throw n}}),ae("setattr",e=>{N("setattr",e,3,3);const t=se(e[1]);if(typeof t!="string")throw c("TypeError",`attribute name must be string, not '${k(t)}'`);return Ys(e[0],t,e[2]),null}),ae("hasattr",e=>{if(N("hasattr",e,2,2),typeof e[1]!="string")throw c("TypeError",`attribute name must be string, not '${k(e[1])}'`);return An(e[0],e[1])}),ae("delattr",e=>(N("delattr",e,2,2),va(e[0],Me(e[1],"attribute name")),null));const ms={object:"class delattr dir doc eq format ge getattribute getstate gt hash init init_subclass le lt ne new reduce reduce_ex repr setattr sizeof str subclasshook",int:"abs add and bool ceil divmod float floor floordiv getnewargs index int invert lshift mod mul neg or pos pow radd rand rdivmod rfloordiv rlshift rmod rmul ror round rpow rrshift rshift rsub rtruediv rxor sub truediv trunc xor",float:"abs add bool ceil divmod float floor floordiv getformat getnewargs int mod mul neg pos pow radd rdivmod rfloordiv rmod rmul round rpow rsub rtruediv sub truediv trunc",complex:"abs add bool complex getnewargs mul neg pos pow radd rmul rpow rsub rtruediv sub truediv",str:"add contains getitem getnewargs iter len mod mul rmod rmul",list:"add class_getitem contains delitem getitem iadd imul iter len mul reversed rmul setitem",tuple:"add class_getitem contains getitem getnewargs iter len mul rmul",dict:"class_getitem contains delitem getitem ior iter len or reversed ror setitem",set:"and class_getitem contains iand ior isub iter ixor len or rand ror rsub rxor sub xor",frozenset:"and class_getitem contains iter len or rand ror rsub rxor sub xor",bytes:"add buffer bytes contains getitem getnewargs iter len mod mul rmod rmul",bytearray:"add alloc buffer contains delitem getitem iadd imul iter len mod mul release_buffer rmod rmul setitem",range:"bool contains getitem iter len reversed",NoneType:"bool",NotImplementedType:"bool",ellipsis:"",slice:"",generator:"class_getitem del iter name next qualname",coroutine:"await class_getitem del name qualname",async_generator:"aiter anext class_getitem del name qualname",function:"annotate annotations builtins call closure code defaults dict get globals kwdefaults module name qualname type_params",builtin_function_or_method:"call module name qualname self text_signature",method:"call func get self",property:"delete get isabstractmethod name set set_name",staticmethod:"annotations call class_getitem dict func get isabstractmethod wrapped",classmethod:"annotations class_getitem dict func get isabstractmethod wrapped",dict_values:"iter len reversed",dict_keys:"and contains iter len or rand reversed ror rsub rxor sub xor",dict_items:"and contains iter len or rand reversed ror rsub rxor sub xor",enumerate:"class_getitem iter next",zip:"iter next setstate",map:"iter next setstate",filter:"iter next",reversed:"iter length_hint next setstate",GenericAlias:"args call getitem instancecheck iter mro_entries or origin parameters ror subclasscheck",UnionType:"args getitem mro_entries or origin parameters ror"},lr=e=>e instanceof be?e.v:e===null||typeof e!="object"||!e.cls?e:Array.isArray(e)?e.slice():e instanceof x?new x(e.items):e instanceof M?bn(e):e instanceof U?Dt(e,e.frozen):e instanceof O?new O(e.a,e.mut):e instanceof L?new L(e.re,e.im):e;for(const[e,t]of Object.entries({int:1n,float:1.5,complex:new L(0,1),str:"a",bytes:new O([1],!1),bytearray:new O([1],!0),list:[1n],tuple:new x([1n]),dict:new M,set:new U(!1),frozenset:new U(!0),range:new Ae(0n,1n,1n)})){const n=m[e];for(const r of new Set([...ms[e].split(" "),"eq","ne","lt","le","gt","ge","repr","hash"])){const s=`__${r}__`,i=!["getitem","contains","setitem","delitem"].includes(r);pr(n.d,s)||/^i(add|mul|or|and|sub|xor)$/.test(r)||Fa(t,s)===null||(n.d[s]=re(s,(o,a)=>{if(!o.length)throw c("TypeError",`unbound method ${e}.${s}() needs an argument`);if(!ge(Ne(o[0]),n))throw c("TypeError",`descriptor '${s}' requires a '${e}' object but received a '${k(o[0])}'`);return P(Fa(lr(o[0]),s),o.slice(1).map(i?lr:l=>l),a)},!0))}pr(n.d,"__new__")&&e!=="bytearray"&&e!=="bytes"&&e!=="tuple"&&e!=="frozenset"&&(n.d.__format__=re("__format__",r=>Qs(r[1])===""?ue(r[0]):sr(lr(r[0]),Qs(r[1])),!0))}m.str.d.__str__=re("__str__",e=>se(e[0]),!0),m.list.d.__imul__=re("__imul__",e=>{const t=Te(e[1]);if(t===null)return ie;const n=Ti(e[0],t);e[0].length=0;for(const r of n)e[0].push(r);return e[0]},!0);for(const[e,t]of[["ior","|"],["iand","&"],["isub","-"],["ixor","^"]])m.set.d[`__${e}__`]=re(`__${e}__`,n=>n[1]instanceof U?Zf(t,n[0],n[1]):ie,!0);function dl(e){const t=new M;return t.m=e.m,t.cls=m.mappingproxy,t.d=new ne,t}ce("mappingproxy",[m.object],"object",e=>{if(N("mappingproxy",e,1,1),!(e[0]instanceof M))throw c("TypeError",`mappingproxy() argument must be a mapping, not ${k(e[0])}`);return dl(e[0])}),m.mappingproxy.final=!0;for(const e of["get","keys","values","items","copy","__getitem__","__contains__","__iter__","__len__","__eq__","__ne__","__or__","__reversed__"])pr(m.dict.d,e)&&(m.mappingproxy.d[e]=m.dict.d[e]);function _c(e){const t=new Set;if(e instanceof Xe)Object.keys(e.attrs).forEach(n=>t.add(n));else if(e instanceof K){for(const n of e.mro)Object.keys(n.d).forEach(r=>t.add(r));["__name__","__qualname__","__module__","__doc__","__mro__","__bases__","__dict__","__class__"].forEach(n=>t.add(n))}else{e!==null&&typeof e=="object"&&e.d&&Object.keys(e.d).forEach(r=>t.add(r));for(const r of Ne(e).mro)if(Object.keys(r.d).forEach(s=>t.add(s)),!r.user&&ms[r.name]!==void 0)for(const s of ms[r.name].split(" "))t.add("__"+s+"__");const n=lo(e);n&&Object.keys(n).forEach(r=>t.add(r)),t.add("__class__")}return[...t].sort()}ae("dir",e=>{if(N("dir",e,0,1),e.length){const t=e[0];if(_e(t)){const n=q(t.cls,"__dir__");if(n!==void 0)return ee(j(n,t,[])).sort()}return _c(t)}return Object.keys(b.frame&&b.frame.vars!==b.globals?b.frame.vars:b.globals).sort()}),ae("globals",e=>(N("globals",e,0,0),en(b.globals)));function dc(){const e=b.frame;return e?e.map?e.map:e.f?fs(e.vars):en(e.vars):en(b.globals)}ae("locals",e=>(N("locals",e,0,0),dc())),ae("vars",e=>{if(N("vars",e,0,1),!e.length)return dc();const t=e[0];if(t instanceof Xe)return en(t.attrs);if(t instanceof K)return dl(en(t.d));if(t!==null&&typeof t=="object"&&t.d)return Ca(t);throw c("TypeError","vars() argument must have __dict__ attribute")});function pc(e,t,n,r){let s=null,i;if(!t.length)throw c("TypeError",`${e} expected at least 1 argument, got 0`);if(n)for(const f in n)if(f==="key")s=n.key;else if(f==="default")i=n.default;else throw ln(e,f,["key","default"]);let o;if(t.length===1)o=Bi(t[0]);else{if(i!==void 0)throw c("TypeError",`Cannot specify a default for ${e}() with multiple positional arguments`);o=t}if(!o.length){if(i!==void 0)return i;throw c("ValueError",`${e}() iterable argument is empty`)}let a=o[0],l=s!==null?P(s,[a],null):a;const u=typeof l=="bigint"||typeof l=="number";for(let f=1;f<o.length;f++){const _=o[f],d=s!==null?P(s,[_],null):_;(u&&(typeof d=="bigint"||typeof d=="number")?r===">"?d>l:d<l:gr(r,d,l))&&(a=_,l=d)}return a}ae("max",(e,t)=>pc("max",e,t,">")),ae("min",(e,t)=>pc("min",e,t,"<")),ae("sorted",(e,t)=>{if(e.length!==1)throw c("TypeError",`sorted expected 1 argument, got ${e.length}`);const n=ee(e[0]),[r,s]=Hu("sort",[],t||H);return oo(n,r,s),n}),ae("sum",(e,t)=>{const[n,r]=oe("sum",e,t||H,["iterable","start"],1,1);let s=r===void 0?0n:r;if(typeof se(s)=="string")throw c("TypeError","sum() can't sum strings [use ''.join(seq) instead]");if(s instanceof O)throw c("TypeError",`sum() can't sum ${s.mut?"bytearray":"bytes"} [use b''.join(seq) instead]`);const i=te(n);let o=null,a=0;for(let l=i();l!==T;l=i()){if(Se(),typeof s=="bigint"&&typeof l=="bigint"){s+=l;continue}if(o!==null){if(typeof l=="number"||(typeof l=="bigint"||typeof l=="boolean")&&Number.isFinite(Number(J(l)))){const u=typeof l=="number"?l:Number(J(l)),f=o+u;a+=Math.abs(o)>=Math.abs(u)?o-f+u:u-f+o,o=f;continue}s=a&&Number.isFinite(a)?o+a:o,o=null,a=0}s=tt("+",s,l),typeof s=="number"&&(o=s,a=0)}return o!==null&&(s=a&&Number.isFinite(a)?o+a:o),s});function vp(e){return Math.abs(e%1)===.5?2*Math.round(e/2):Math.round(e)}function qp(e,t){if(!Number.isFinite(e)||e===0||t>320)return e;if(t<-320)return 0*e;let r=_s(Math.abs(e),t).toString();t>0?(r=r.padStart(t+1,"0"),r=r.slice(0,-t)+"."+r.slice(-t)):t<0&&(r+="0".repeat(-t));const s=parseFloat(r);if(!Number.isFinite(s))throw c("OverflowError","rounded value too large to represent");return e<0?-s:s}ae("round",(e,t)=>{const[n,r]=oe("round",e,t||H,["number","ndigits"],1);if(_e(n)){const i=q(n.cls,"__round__");if(i!==void 0)return j(i,n,r===void 0?[]:[r])}if(!we(n))throw c("TypeError",`type ${k(n)} doesn't define __round__ method`);if(r==null){if(pe(n))return J(n);if(!Number.isFinite(n))throw c(Number.isNaN(n)?"ValueError":"OverflowError",`cannot convert float ${Number.isNaN(n)?"NaN":"infinity"} to integer`);return BigInt(vp(n))}const s=he(r);if(pe(n)){const i=J(n);if(s>=0)return i;const o=10n**BigInt(-s),a=Ni(i,o),l=2n*(i-a*o);return(l>o||l===o&&a%2n!==0n?a+1n:a)*o}return qp(n,s)});function Fp(e,t){let[n,r]=[Ii(e,t),t],[s,i]=[1n,0n];for(;r!==0n;){const o=n/r;[n,r]=[r,n-o*r],[s,i]=[i,s-o*i]}if(n!==1n&&n!==-1n)throw c("ValueError","base is not invertible for the given modulus");return Ii(n===1n?s:-s,t)}function Dp(e,t,n){if(n===0n)throw c("ValueError","pow() 3rd argument cannot be 0");const r=n<0n,s=r?-n:n;t<0n&&(e=Fp(e,s),t=-t);let i=1n%s;for(e=Ii(e,s);t>0n;)t&1n&&(i=i*e%s),e=e*e%s,t>>=1n;return r&&i!==0n?i-s:i}ae("pow",(e,t)=>{const[n,r,s]=oe("pow",e,t||H,["base","exp","mod"],2);if(s!=null){if(_e(n)){const i=q(n.cls,"__pow__");if(i!==void 0)return j(i,n,[r,s])}if(!pe(n)||!pe(r)||!pe(s))throw c("TypeError","pow() 3rd argument not allowed unless all arguments are integers");return Dp(J(n),J(r),J(s))}return tt("**",n,r)}),ae("divmod",e=>{N("divmod",e,2,2);const[t,n]=e;if(_e(t)||_e(n)){const r=_e(t)?q(t.cls,"__divmod__"):void 0;if(r!==void 0){const i=j(r,t,[n]);if(i!==ie)return i}const s=_e(n)?q(n.cls,"__rdivmod__"):void 0;if(s!==void 0){const i=j(s,n,[t]);if(i!==ie)return i}}if(!we(t)||!we(n))throw c("TypeError",`unsupported operand type(s) for divmod(): '${k(t)}' and '${k(n)}'`);return new x([tt("//",t,n),tt("%",t,n)])}),ae("chr",e=>{N("chr",e,1,1);const t=Te(e[0]);if(t===null)throw c("TypeError",`'${k(e[0])}' object cannot be interpreted as an integer`);if(t<0n||t>0x10ffffn)throw c("ValueError","chr() arg not in range(0x110000)");return String.fromCodePoint(Number(t))}),ae("ord",e=>{N("ord",e,1,1);const t=e[0];if(typeof t=="string"){const n=De(t);if(n!==1)throw c("TypeError",`ord() expected a character, but string of length ${n} found`);return BigInt(t.codePointAt(0))}if(t instanceof O){if(t.a.length!==1)throw c("TypeError",`ord() expected a character, but string of length ${t.a.length} found`);return BigInt(t.a[0])}throw c("TypeError",`ord() expected string of length 1, but ${k(t)} found`)}),ae("any",e=>{N("any",e,1,1);const t=te(e[0]);for(let n=t();n!==T;n=t())if(Se(),W(n))return!0;return!1}),ae("all",e=>{N("all",e,1,1);const t=te(e[0]);for(let n=t();n!==T;n=t())if(Se(),!W(n))return!1;return!0}),ae("iter",e=>{if(N("iter",e,1,2),e.length===2){const t=e[0],n=e[1];if(!oi(t))throw c("TypeError","iter(v, w): v must be callable");let r=!1;return new qe(()=>{if(r)return T;const s=P(t,[],null);return Ye(s,n)?(r=!0,T):s},"callable_iterator")}return Da(e[0])}),ae("next",e=>(N("next",e,1,2),Mu(e[0],e.length>1?e[1]:void 0))),ae("aiter",e=>(N("aiter",e,1,1),Ie(e[0],"__aiter__",[],null))),ae("anext",e=>(N("anext",e,1,2),Ie(e[0],"__anext__",[],null)));for(const[e,t,n]of[["bin",2,"0b"],["oct",8,"0o"],["hex",16,"0x"]])ae(e,r=>{N(e,r,1,1);const s=Te(r[0]);if(s===null)throw c("TypeError",`'${k(r[0])}' object cannot be interpreted as an integer`);return(s<0n?"-":"")+n+rn(s).toString(t)});function co(e){const t=e.length?e[0]:null,n=c("SystemExit",t===null?"":ue(t));throw n.args=e.length?[t]:[],n}ae("exit",e=>co(e)),ae("quit",e=>co(e)),ae("breakpoint",()=>null),ae("help",e=>(Xn(e.length?`Help on ${k(e[0])}: ${e[0]instanceof ve&&e[0].doc?e[0].doc:"no help here, try the real Python!"}
`:`Type help(object) for help about object.
`),null)),ae("copyright",()=>(Xn(`Copyright (c) 2001 Python Software Foundation.
`),null)),ae("credits",()=>(Xn(`Thanks to the Python community!
`),null)),ae("license",()=>(Xn(`See https://www.python.org/psf/license/
`),null)),ae("__import__",(e,t)=>{N("__import__",e,1,5);const n=Me(e[0],"__import__() argument 1"),r=mn(n,b.line),s=e.length>3?e[3]:t&&t.fromlist;return s&&W(s)?r:mn(n.split(".")[0],b.line)}),ae("__build_class__",()=>{throw c("TypeError","__build_class__ is not available")});class mc{constructor(t,n,r){this.body=t,this.src=n,this.mode=r}typ(){return m.code||Ro("code")}}function pl(e,t){if(e instanceof mc)return e;if(e instanceof O&&(e=ei(e.a)),typeof e!="string")throw c("TypeError",`${t}() arg 1 must be a string, bytes or code object`);const n=t==="eval"?e.replace(ar,""):e;if(t==="eval"&&!n)throw c("SyntaxError","invalid syntax — there is no expression");const r=js(t==="eval"?n+`
`:n),s=new ss(r);let i;return t==="eval"?i=[{k:"Return",value:Lf(n,b.line),line:b.line}]:i=s.parseProgram(),new mc(ma(i,!0),e,t)}function hc(e,t,n){const r=b.globals,s=b.frame,i=b.line;let o=b.globals,a=b.frame?b.frame.f?Object.assign(new ne,b.frame.vars):b.frame.vars:b.globals,l=null,u=null;if(t!=null){if(!(t instanceof M))throw c("TypeError",`globals must be a dict, not ${k(t)}`);if(l=t,o=t.ns||new ne,!t.ns)for(const[_,d]of t.m.values())typeof _=="string"&&(o[_]=d);a=o}if(n!=null&&(u=n,a=n instanceof M&&n.ns?n.ns:new ne,!(n instanceof M&&n.ns)))for(const[_,d]of n.m.values())typeof _=="string"&&(a[_]=d);const f=Ut(a,b.frame&&!l?b.frame.parent:null,!1,b.frame&&!l?b.frame.f:null);b.globals=o;try{return pt(e.body,f)===ot?f.ret:null}finally{if(b.globals=r,b.frame=s,b.line=i,l&&!l.ns)for(const _ in o)xe(l,_,o[_]);if(u&&!(u instanceof M&&u.ns))for(const _ in a)yt(u,_,a[_])}}ae("eval",(e,t)=>{const[n,r,s]=oe("eval",e,t||H,["source","globals","locals"],1,1);return hc(pl(n,"eval"),r,s)}),ae("exec",(e,t)=>{const[n,r,s]=oe("exec",e,t||H,["source","globals","locals"],1,1);return hc(pl(n,"exec"),r,s),null}),ae("compile",(e,t)=>{const[n,,r]=oe("compile",e,t||H,["source","filename","mode","flags","dont_inherit","optimize"],3);if(r!=="exec"&&r!=="eval"&&r!=="single")throw c("ValueError","compile() mode must be 'exec', 'eval' or 'single'");return pl(n,r==="eval"?"eval":"exec")});let Rr=null,hs=null,fr=null;ae("open",(e,t)=>{const[n,r,,s]=oe("open",e,t||H,["file","mode","buffering","encoding","errors","newline","closefd","opener"],1),i=r===void 0?"r":Me(r,"open() argument mode");if(pe(n)||n==="/dev/stdin"){if(J(n==="/dev/stdin"?0n:n)===0n)return i.includes("b")?fr.attrs.buffer:fr;if(J(n)===1n)return Rr;if(J(n)===2n)return hs;throw c("OSError","[Errno 9] Bad file descriptor")}const o=typeof n=="string"?n:ue(n);return zp(o,i,s)});for(const e in m)sl(m[e]),gc(m[e]);function gc(e){for(const t in e.d){let n=e.d[t];(n instanceof Tt||n instanceof We)&&(n=n.f),n instanceof Ee&&!n.of&&(n.of=e.name+".")}}function st(e,t,n,r,s){const i=new K(e,r||[m.object]);i.mro=Ht(i),i.module=t,i.user=!0,i.layout=pu(i.bases);for(const o in n){const a=n[o];i.d[o]=typeof a=="function"?re(o,a):a}return/^(deque|defaultdict|Pattern|Match|KeyWrapper)$/.test(e)&&(i.slots=new Set),(i.slots||/^(OrderedDict|partial|SimpleNamespace|TypeVar|TypeAliasType|TextIOWrapper|BufferedReader|StringIO|BytesIO)$/.test(e))&&(i.tp=t+"."+e),sl(i,s?oc(s):null),gc(i),i}const Xt=(e,t)=>Object.assign(new fe(e),t),Le=(e,t,n)=>new bt(de(e,r=>t(r[0])),n?de(e,r=>(n(r[0],r[1]),null)):null,null,null);function Rp(){const e=b.lines;let t="";for(let n=b.lineIdx;n<e.length;n++)t+=(n===b.lineIdx&&b.col?e[n].slice(b.col):e[n])+`
`;return t}function yc(e){if(e==null||e<0){const n=Rp();return b.lineIdx=b.lines.length,b.col=0,n}let t="";for(;t.length<e&&b.lineIdx<b.lines.length;){const n=b.lines[b.lineIdx].slice(b.col)+`
`,r=n.slice(0,e-t.length);t+=r,r.length===n.length?(b.lineIdx++,b.col=0):b.col+=r.length}return t}function gs(e=-1){if(b.lineIdx>=b.lines.length)return"";const t=b.lines[b.lineIdx].slice(b.col)+`
`;return e>=0&&e<t.length?(b.col+=e,t.slice(0,e)):(b.lineIdx++,b.col=0,t)}function ml(e,t){const n=[];let r=0;for(let s=e();s&&(n.push(s),r+=s.length,!(t>0&&r>=t));s=e());return n}const _o=e=>{if(e!=null&&Te(e)===null)throw c("TypeError",`argument should be integer or None, not '${k(e)}'`);return ai(e)},po=e=>new O(io(e,"utf-8","replace"),!1),ai=e=>e==null?-1:he(e),mo=st("TextIOWrapper","_io",{read:e=>e[0].kind==="in"?yc(_o(e[1])):ho(),readline:e=>e[0].kind==="in"?gs(e[1]===void 0?-1:he(e[1])):ho(),readlines:e=>(e[0].kind!=="in"&&ho(),ml(()=>gs(),ai(e[1]))),write:e=>{if(e[0].kind==="in")throw c("UnsupportedOperation","not writable");if(typeof e[1]!="string")throw c("TypeError",`write() argument must be str, not ${$n(e[1])}`);return e[0].kind==="err"?b.errOut.push(e[1]):Xn(e[1]),BigInt(De(e[1]))},writelines:e=>{for(const t of ee(e[1]))Ie(e[0],"write",[t],null);return null},flush:()=>null,close:()=>null,fileno:e=>e[0].kind==="in"?0n:e[0].kind==="out"?1n:2n,isatty:()=>!1,readable:e=>e[0].kind==="in",writable:e=>e[0].kind!=="in",__iter__:e=>e[0],__next__:e=>{e[0].kind!=="in"&&ho();const t=gs();if(!t)throw as(null);return t},__enter__:e=>e[0],__exit__:()=>!1,__repr__:e=>`<_io.TextIOWrapper name='<${e[0].kind==="in"?"stdin":e[0].kind==="out"?"stdout":"stderr"}>' mode='${e[0].kind==="in"?"r":"w"}' encoding='utf-8'>`,name:Le("name",e=>`<${e.kind==="in"?"stdin":e.kind==="out"?"stdout":"stderr"}>`),encoding:Le("encoding",()=>"utf-8"),closed:Le("closed",()=>!1)});function ho(){throw c("UnsupportedOperation","not readable")}const hl=st("BufferedReader","_io",{read:e=>{const t=yc(ai(e[1]));return po(t)},readline:e=>po(gs(ai(e[1]))),readlines:e=>ml(()=>gs(),ai(e[1])).map(po),write:e=>{const t=rr(e[1]),n=ei(t,"utf-8","replace");return e[0].kind==="err"?b.errOut.push(n):Xn(n),BigInt(t.length)},flush:()=>null,__iter__:e=>e[0],__next__:()=>{const e=gs();if(!e)throw as(null);return po(e)}});fr=Xt(mo,{kind:"in"}),Rr=Xt(mo,{kind:"out"}),hs=Xt(mo,{kind:"err"}),fr.attrs={buffer:Xt(hl,{kind:"in"})},fr.d.buffer=fr.attrs.buffer,Rr.d.buffer=Xt(hl,{kind:"out"}),hs.d.buffer=Xt(hl,{kind:"err"});const Lp="0 close flush getvalue readable writable seekable tell isatty fileno detach,1 write writelines,0-1 read readline readlines truncate,1-2 seek";function go(e,t,n,r){const s=f=>n?pn(f,!1):f,i=(f,_)=>{if(f.closed)throw c("ValueError",`I/O operation on closed file${r||n||_?".":""}`)},o=(f,_)=>{const d=f.buf.slice(f.pos,_);return f.pos+=d.length,d},a=(f,_)=>{const d=f.buf.indexOf(`
`,f.pos),h=d<0?f.buf.length:d+1;return o(f,_>=0?Math.min(h,f.pos+_):h)},l=(f,_)=>f.universal?_.replace(/\r\n?/g,`
`):_;return st(e,t,{__init__:(f,_)=>{const[d,h]=oe(e,f.slice(1),_||H,n?["initial_bytes"]:["initial_value","newline"]),E=f[0];if(h!=null&&typeof h!="string")throw c("TypeError",`StringIO() argument 2 must be str or None, not ${k(h)}`);if(h!=null&&!["",`
`,"\r",`\r
`].includes(h))throw c("ValueError",`illegal newline value: ${at(h)}`);if(d!=null&&!n&&typeof d!="string")throw c("TypeError",`initial_value must be str or None, not ${k(d)}`);if(n&&d!==void 0&&d!==null&&!(d instanceof O))throw c("TypeError",`a bytes-like object is required, not '${k(d)}'`);return E.universal=h===null,E.buf=d==null?"":n?ze(d.a):l(E,d),E.pos=0,E.closed=!1,E.mode="r+",null},read:f=>{const _=f[0],d=_o(f[1]);return i(_),s(o(_,d<0?_.buf.length:_.pos+d))},readline:f=>{const _=_o(f[1]);return i(f[0]),s(a(f[0],_))},readlines:f=>{const _=_o(f[1]);return i(f[0]),ml(()=>a(f[0],-1),_).map(s)},write:f=>{const _=f[0];if(!n&&typeof f[1]!="string")throw c("TypeError",r?`write() argument must be str, not ${$n(f[1])}`:`string argument expected, got '${k(f[1])}'`);if(n&&!(f[1]instanceof O))throw c("TypeError",`a bytes-like object is required, not '${k(f[1])}'`);if(i(_),_.mode==="r")throw c("UnsupportedOperation",r&&n?"write":"not writable");const d=n?ze(f[1].a):l(_,f[1]);return _.mode==="a"&&(_.pos=_.buf.length),d&&(_.buf=_.buf.slice(0,_.pos).padEnd(_.pos,"\0")+d+_.buf.slice(_.pos+d.length)),_.pos+=d.length,_.file&&b.files.set(_.file,_.buf),BigInt(n?d.length:De(f[1]))},writelines:f=>{i(f[0]);const _=te(f[1]);for(let d=_();d!==T;d=_())Ie(f[0],"write",[d],null);return null},getvalue:f=>(i(f[0]),s(f[0].buf)),seek:f=>{const _=f[0],d=he(f[1]),h=f.length>2?he(f[2]):0;if(i(_),h<0||h>2)throw c("ValueError",`invalid whence (${h}, should be 0, 1 or 2)`.replace("i",n?"i":"I"));if(h&&d&&!n)throw r?c("UnsupportedOperation",`can't do nonzero ${h===1?"cur":"end"}-relative seeks`):c("OSError","Can't do nonzero cur-relative seeks");if(!h&&d<0)throw c("ValueError",n?`negative seek value ${d}`:r?`negative seek position ${d}`:`Negative seek position ${d}`);return _.pos=Math.max(0,d+(h===2?_.buf.length:h===1?_.pos:0)),BigInt(_.pos)},tell:f=>(i(f[0]),BigInt(f[0].pos)),truncate:f=>{const _=f[0];i(_);const d=f.length>1&&f[1]!==null?he(f[1]):_.pos;if(d<0)throw c("ValueError",n?`negative size value ${d}`:`Negative size value ${d}`);return _.buf=_.buf.slice(0,d),_.file&&b.files.set(_.file,_.buf),BigInt(d)},close:f=>(f[0].closed=!0,null),flush:f=>(r&&i(f[0]),null),readable:f=>(i(f[0]),!r||f[0].mode==="r"||f[0].mode==="r+"),writable:f=>(i(f[0]),f[0].mode!=="r"),seekable:f=>(i(f[0]),!0),isatty:f=>(i(f[0],!0),!1),fileno:()=>{throw c("UnsupportedOperation","fileno")},detach:()=>{throw c("UnsupportedOperation","detach")},__iter__:f=>(i(f[0],!0),f[0]),__next__:f=>{i(f[0]);const _=a(f[0],-1);if(!_)throw as(null);return s(_)},__enter__:f=>(i(f[0],!0),f[0]),__exit__:f=>(f[0].closed=!0,!1),closed:Le("closed",f=>f.closed),...r?{name:Le("name",f=>f.name),mode:Le("mode",f=>f.mode),encoding:Le("encoding",()=>"utf-8")}:n?{}:{encoding:Le("encoding",()=>null),newlines:Le("newlines",()=>null)}},null,Lp)}const Bp=go("TextIOWrapper","_io",!1,!0),Pp=go("BufferedReader","_io",!0,!0);function zp(e,t,n){const r=/^([rwax])(\+?)(b?)(t?)(\+?)$/.exec(t.replace(/(.)(?=.*\1)/g,""));if(!r)throw c("ValueError",`invalid mode: '${t}'`);const s=r[1],i=!!r[3];if(b.files.has(e)){if(s==="x")throw c("FileExistsError",`[Errno 17] File exists: ${at(e)}`)}else if(s==="r"){const a=c("FileNotFoundError",`[Errno 2] No such file or directory: ${at(e)}`);throw a.args=[2n,"No such file or directory"],a}(s==="w"||s==="x")&&b.files.set(e,""),s==="a"&&!b.files.has(e)&&b.files.set(e,"");const o=new fe(i?Pp:Bp);return o.buf=b.files.get(e),o.pos=s==="a"?o.buf.length:0,o.closed=!1,o.name=e,o.mode=s==="r"&&!r[2]&&!r[5]?"r":s,o.file=e,o}function jp(){const e=new ne,t=(n,r)=>de(n,r);return Object.assign(e,{stdin:fr,stdout:Rr,stderr:hs,__stdin__:fr,__stdout__:Rr,__stderr__:hs,argv:[""],maxsize:9223372036854775807n,maxunicode:1114111n,byteorder:"little",platform:"linux",version:"3.14.0 (main) [PyMini]",hexversion:0x30e00f0n,executable:"/usr/bin/python3",path:[""],prefix:"/usr",implementation:new Xe("implementation",Object.assign(new ne,{name:"cpython",version:new x([3n,14n,0n,"final",0n])})),version_info:new x([3n,14n,0n,"final",0n]),float_info:new Xe("float_info",Object.assign(new ne,{max:Number.MAX_VALUE,min:22250738585072014e-324,epsilon:Number.EPSILON,dig:15n,mant_dig:53n,max_exp:1024n,min_exp:-1021n,max_10_exp:308n,min_10_exp:-307n,radix:2n,rounds:1n})),int_info:new Xe("int_info",Object.assign(new ne,{bits_per_digit:30n,sizeof_digit:4n,default_max_str_digits:4300n,str_digits_check_threshold:640n})),modules:en(b.modules),builtin_module_names:new x(Object.keys(ys).sort()),exit:t("exit",n=>co(n)),setrecursionlimit:t("setrecursionlimit",n=>{N("sys.setrecursionlimit",n,1,1);const r=Te(n[0]);if(r===null)throw c("TypeError","'"+k(n[0])+"' object cannot be interpreted as an integer");if(r>2147483647n||r<-2147483648n)throw c("OverflowError","Python int too large to convert to C int");if(r<1n)throw c("ValueError","recursion limit must be greater or equal than 1");if(r<=BigInt(b.depth+1))throw c("RecursionError",`cannot set the recursion limit to ${r} at the recursion depth ${b.depth+1}: the limit is too low`);return b.recLimit=r>1000000n?1e6:Number(r),null}),getrecursionlimit:t("getrecursionlimit",n=>(N("sys.getrecursionlimit",n,0,0),BigInt(b.recLimit))),set_int_max_str_digits:t("set_int_max_str_digits",(n,r)=>{const s=he(oe("set_int_max_str_digits",n,r||H,["maxdigits"],1)[0]);if(s!==0&&s<640)throw c("ValueError","maxdigits must be >= 640 or 0 for unlimited");return b.maxDigits=s,null}),get_int_max_str_digits:t("get_int_max_str_digits",n=>(N("sys.get_int_max_str_digits",n,0,0),BigInt(b.maxDigits))),getsizeof:t("getsizeof",Y("getsizeof(object, default=)",n=>{const r=n[0];return typeof r=="bigint"?BigInt(28+4*Math.max(0,Math.ceil(sn(r)/30)-1)):typeof r=="string"?BigInt(41+De(r)):Array.isArray(r)?BigInt(56+8*r.length):64n})),exc_info:t("exc_info",n=>{N("sys.exc_info",n,0,0);const r=b.excStack[b.excStack.length-1];if(!r)return new x([null,null,null]);const s=fn(r);return new x([s.cls,s,null])}),exception:t("exception",()=>{const n=b.excStack[b.excStack.length-1];return n?fn(n):null}),intern:t("intern",n=>(N("sys.intern",n,1,1),Me(n[0],"intern() argument"))),getdefaultencoding:t("getdefaultencoding",()=>"utf-8"),is_finalizing:t("is_finalizing",()=>!1),flags:new Xe("flags",Object.assign(new ne,{optimize:0n,debug:0n,utf8_mode:1n}))}),e}const ys=Object.create(null),et=Object.create(null),wc=Object.create(null);function Ze(e,t){ys[e]=()=>{const n=new ne;return n.__name__=e,t(n),n}}function mn(e,t){const n=b.modules[e];if(n)return n;let r;const s=e.lastIndexOf(".");if(s>0&&(mn(e.slice(0,s),t),b.modules[e]))return b.modules[e];if(ys[e])r=new Xe(e,ys[e]()),b.modules[e]=r;else if(et[e]!==void 0)r=Up(e);else{const i=c("ModuleNotFoundError",`No module named '${e}'`,t);throw i.about={name:e},i}return s>0&&(mn(e.slice(0,s),t).attrs[e.slice(s+1)]=r),r}function gl(e,t){if(!(e===null||typeof e!="object"||t.has(e))){if(t.add(e),Array.isArray(e)){for(const n of e)gl(n,t);return}typeof e.line=="number"&&(e.line=0);for(const n in e)n!=="v"&&n!=="scope"&&gl(e[n],t)}}const Vp={datetime:["date","datetime","time","timedelta","timezone","tzinfo"],decimal:["Decimal","Context"]};function Up(e){let t=wc[e];if(!t){const l=new ss(js(et[e])).parseProgram();gl(l,new Set),t=ma(l,!1),wc[e]=t}const n=new ne;n.__name__=e;const r=new Xe(e,n);b.modules[e]=r;const s=b.globals,i=b.frame,o=b.line;b.globals=n;const a=Ut(n,null,!1,null);b.frame=a;try{pt(t,a);for(const l of Vp[e]||[])n[l].tp=e+"."+l}catch(l){throw delete b.modules[e],l}finally{b.globals=s,b.frame=i,b.line=o}return r}function yl(e){try{return ma(new ss(js(String(e))).parseProgram(),!1)}catch(t){throw t instanceof le?t:t instanceof RangeError?c("SyntaxError","too many nested parentheses",0):c("SyntaxError","this program is too complicated to read",0)}}function bc(e,t){Fn=!1;const n=String(e).replace(/\r\n?/g,`
`).split(`
`);return n.length&&n[n.length-1]===""&&n.pop(),{lines:n,lineIdx:0,col:0,out:[],outLen:0,errOut:[],steps:0,depth:0,line:0,usedPrompt:!1,maxSteps:t.maxSteps||12e6,maxMs:t.maxMs||2e3,t0:St(),globals:new ne,modules:Object.create(null),maxDigits:4300,recLimit:1e3,excStack:[],frame:null,body:null,files:new Map}}function Ec(e){const t=e.globals;t.__name__="__main__",t.__doc__=null,t.__builtins__=new Xe("builtins",Je),e.modules.sys=new Xe("sys",jp());const n=Ut(t,null,!1,null);return e.frame=n,n}function xc(e,t){if(e instanceof Jr)return{status:"tle",error:null};if(e instanceof qo)return{status:"ole",error:null};const n=Wt(e);if(!n)return{status:"re",error:{type:"InternalError",msg:String(e&&e.message||e),line:t.line}};const r=Or(n);if(ge(r,m.SystemExit)){const i=n.exc?n.exc.args.items:n.args||[],o=i.length?i[0]:null;return o===null||o===0n||o===!1?{status:"ok",error:null}:(pe(o)||t.errOut.push(ue(o)+`
`),{status:"re",error:{type:"SystemExit",msg:ue(o),line:n.line||t.line}})}let s;try{s=Ta(n)+Uf(n)}catch{s=""}return{status:"re",error:{type:r.name,msg:s,line:n.line||t.line,value:ge(r,m.ValueError)}}}function kc(e,t,n={}){const r=bc(t,n),s=b;b=r;let i={status:"ok",error:null};try{pt(e,Ec(r))}catch(o){i=xc(o,r)}finally{b=s}return{status:i.status,stdout:r.out.join(""),stderr:r.errOut.join(""),error:i.error,steps:r.steps,ms:St()-r.t0,usedPrompt:r.usedPrompt,inputLeft:r.lines.length-r.lineIdx,deep:!!r.deep}}const li=new Map;function Wp(e,t,n){let r=li.get(e);if(!r)try{r=yl(e),li.size>5&&li.delete(li.keys().next().value),li.set(e,r)}catch(s){return{status:"ce",stdout:"",stderr:"",error:{type:s.pyType||"SyntaxError",msg:s.message,line:s.line||0},steps:0,ms:0}}return kc(r,t,n)}const X=(e,t)=>{if(typeof e=="number")return e;if(typeof e=="bigint"||typeof e=="boolean")return lt(e);if(_e(e)){const n=q(e.cls,"__float__");if(n!==void 0)return lt(j(n,e,[]));if(e instanceof be&&we(e.v))return lt(e.v);const r=q(e.cls,"__index__");if(r!==void 0)return lt(j(r,e,[]))}throw c("TypeError",`must be real number, not ${k(e)}`)},ur=e=>{const t=Te(e);if(t===null)throw c("TypeError",`'${k(e)}' object cannot be interpreted as an integer`);return t};function yo(e){if(e<0n)throw c("ValueError","isqrt() argument must be nonnegative");if(e<2n)return e;if(e<4503599627370496n){let n=BigInt(Math.floor(Math.sqrt(Number(e))));for(;n*n>e;)n--;for(;(n+1n)*(n+1n)<=e;)n++;return n}let t=1n<<BigInt(Math.ceil(sn(e)/2));for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function wo(e,t){if(t-e<16n){let r=1n;for(let s=e;s<=t;s++)r*=s;return r}const n=e+t>>1n;return wo(e,n)*wo(n+1n,t)}function bo(e,t){if(pe(e)){const r=J(e),s=Number(r);if(r<=0n)throw c("ValueError","expected a positive input");if(s!==1/0)return t(s);const i=sn(r),o=BigInt(i-64),a=r>>o;return t(Number(a<<o===r?a:a|1n)/18446744073709552e3)+t(2)*i}const n=X(e);if(n<=0)throw c("ValueError",`expected a positive input, got ${Dn(n)}`);return Number.isNaN(n)?n:t(n)}function wl(e){const t=[];let n=0,r=0;for(const o of e){let a=X(o);if(!Number.isFinite(a)){Number.isNaN(a)?n=NaN:r&&r!==a?n=NaN:r=a;continue}let l=0;for(let u of t){if(Math.abs(a)<Math.abs(u)){const d=a;a=u,u=d}const f=a+u,_=u-(f-a);_&&(t[l++]=_),a=f}t.length=l,t.push(a)}if(Number.isNaN(n))throw c("ValueError","-inf + inf in fsum");if(r)return r;let s=t.length,i=0;if(s>0){i=t[--s];let o=0;for(;s>0;){const a=i,l=t[--s];i=a+l;const u=i-a;if(o=l-u,o)break}if(s>0&&(o<0&&t[s-1]<0||o>0&&t[s-1]>0)){const a=o*2,l=i+a,u=l-i;a===u&&(i=l)}}return i}Ze("math",e=>{const t=(i,o)=>{e[i]=de(i,o),e[i].of="math."},n=()=>c("ValueError","math domain error"),r=()=>c("OverflowError","math range error");Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN});const s=(i,o,a)=>{for(const l in i)t(l,u=>{N("math."+l,u,1,1);const f=X(u[0]);if(Number.isNaN(f))return f;if(o&&!o(f))throw c("ValueError",`expected ${a}, got ${Dn(f)}`);const _=i[l](f);if(!Number.isFinite(_)&&Number.isFinite(f))throw r();return _})};s({sqrt:Math.sqrt},i=>i>=0,"a nonnegative input"),s({sin:kn,cos:Jn,tan:kf},Number.isFinite,"a finite input"),s({asin:v_,acos:q_},i=>i>=-1&&i<=1,"a number in range from -1 up to 1"),s({acosh:D_},i=>i>=1,"argument value not less than 1"),s({atanh:R_},i=>i>-1&&i<1,"a number between -1 and 1"),s({log1p:aa},i=>i>-1,"argument value > -1"),s({gamma:L_},i=>i>0||!Number.isInteger(i)&&i!==-1/0,"a noninteger or positive integer"),s({lgamma:B_},i=>i>0||!Number.isInteger(i),"a noninteger or positive integer"),s({exp:xn,exp2:i=>2**i,expm1:T_,atan:F_,sinh:zs,cosh:rs,tanh:Nf,asinh:ji,cbrt:fa,erf:P_,erfc:z_}),t("isqrt",i=>(N("math.isqrt",i,1,1),yo(ur(i[0]))));for(const[i,o,a]of[["floor",Math.floor,"__floor__"],["ceil",Math.ceil,"__ceil__"],["trunc",Math.trunc,"__trunc__"]])t(i,l=>{N("math."+i,l,1,1);const u=l[0];if(pe(u))return J(u);if(_e(u)){const _=q(u.cls,a);if(_!==void 0)return j(_,u,[])}if(i==="trunc"&&!we(u)&&!_e(u))throw c("TypeError",`type ${k(u)} doesn't define __trunc__ method`);const f=X(u);if(Number.isNaN(f))throw c("ValueError","cannot convert float NaN to integer");if(!Number.isFinite(f))throw c("OverflowError","cannot convert float infinity to integer");return BigInt(o(f))});t("fabs",i=>(N("math.fabs",i,1,1),Math.abs(X(i[0])))),t("gcd",i=>{let o=0n;for(const a of i){let l=rn(ur(a)),u=o;for(;u;)[l,u]=[u,l%u];o=l}return o}),t("lcm",i=>{let o=1n;for(const a of i){const l=rn(ur(a));if(o===0n||l===0n){o=0n;continue}let u=o,f=l;for(;f;)[u,f]=[f,u%f];o=o/u*l}return o}),t("pow",i=>{N("pow",i,2,2);const o=X(i[0]),a=X(i[1]);if(o===0&&a<0&&Number.isFinite(a)||o<0&&Number.isFinite(o)&&!Number.isInteger(a)&&Number.isFinite(a))throw n();const l=Nn(o,a);if(!Number.isFinite(l)&&Number.isFinite(o)&&Number.isFinite(a))throw r();return l}),t("log",i=>{N("log",i,1,2);const o=bo(i[0],ct);if(i.length<2)return o;const a=bo(i[1],ct);if(a===0)throw c("ZeroDivisionError","division by zero");return o/a}),t("log2",i=>(N("math.log2",i,1,1),bo(i[0],S_))),t("log10",i=>(N("math.log10",i,1,1),bo(i[0],A_))),t("atan2",i=>(N("atan2",i,2,2),Et(X(i[0]),X(i[1])))),t("hypot",i=>gt(i.map(o=>X(o)))),t("dist",i=>{N("dist",i,2,2);const o=ee(i[0]),a=ee(i[1]);if(o.length!==a.length)throw c("ValueError","both points must have the same number of dimensions");return gt(o.map((l,u)=>X(l)-X(a[u])))}),t("degrees",i=>X(i[0])*(180/Math.PI)),t("radians",i=>X(i[0])*(Math.PI/180)),t("factorial",i=>{if(N("math.factorial",i,1,1),typeof i[0]=="number")throw c("TypeError","'float' object cannot be interpreted as an integer");const o=ur(i[0]);if(o<0n)throw c("ValueError","factorial() not defined for negative values");if(o>300000n)throw c("MemoryError","that factorial is too gigantic");return o<2n?1n:wo(2n,o)}),t("comb",i=>{N("comb",i,2,2);const o=ur(i[0]);let a=ur(i[1]);if(o<0n)throw c("ValueError","n must be a non-negative integer");if(a<0n)throw c("ValueError","k must be a non-negative integer");if(a>o)return 0n;if(a>o-a&&(a=o-a),a>200000n)throw c("MemoryError","that number is too gigantic");let l=1n;for(let u=0n;u<a;u++)l=l*(o-u)/(u+1n);return l}),t("perm",i=>{N("perm",i,1,2);const o=ur(i[0]),a=i.length<2||i[1]===null,l=a?o:ur(i[1]);if(a&&o<0n)throw c("ValueError","factorial() not defined for negative values");if(o<0n)throw c("ValueError","n must be a non-negative integer");if(l<0n)throw c("ValueError","k must be a non-negative integer");if(l>o)return 0n;if(l>300000n)throw c("MemoryError","that number is too gigantic");return l===0n?1n:wo(o-l+1n,o)}),t("prod",(i,o)=>{no("prod",i,1,2);const a=i[0],{start:l}=Br("prod",o,["start"]);let u=l===void 0?1n:l;const f=te(a);for(let _=f();_!==T;_=f())Se(),u=tt("*",u,_);return u}),t("fsum",i=>(N("math.fsum",i,1,1),wl(ee(i[0])))),t("sumprod",i=>{N("sumprod",i,2,2);const o=ee(i[0]),a=ee(i[1]),l=o.concat(a);if(o.length!==a.length)throw c("ValueError","Inputs are not the same length");if(l.every(we)&&l.some(f=>typeof f=="number")){const f=[];for(let _=0;_<o.length;_++){const d=lt(o[_]),h=lt(a[_]),E=d*h;f.push(E,Number.isFinite(E)?Oe(d,h,E):0)}return f.every(Number.isFinite)?wl(f):f.reduce((_,d)=>_+d,0)}let u=0n;for(let f=0;f<o.length;f++)u=tt("+",u,tt("*",o[f],a[f]));return u}),t("isclose",(i,o)=>{i.length>2&&no("isclose",i,2,4);const[a,l,u,f]=oe("isclose",i,o||H,["a","b","rel_tol","abs_tol"],2),_=X(a),d=X(l),h=u===void 0?1e-9:X(u),E=f===void 0?0:X(f);if(h<0||E<0)throw c("ValueError","tolerances must be non-negative");if(_===d)return!0;if(!Number.isFinite(_)||!Number.isFinite(d))return!1;const p=Math.abs(d-_);return p<=Math.abs(h*d)||p<=Math.abs(h*_)||p<=E}),t("isfinite",i=>Number.isFinite(X(i[0]))),t("isinf",i=>{const o=X(i[0]);return o===1/0||o===-1/0}),t("isnan",i=>Number.isNaN(X(i[0]))),t("copysign",i=>{const o=Math.abs(X(i[0])),a=X(i[1]);return a<0||Object.is(a,-0)||Number.isNaN(a)&&!1?-o:o}),t("fmod",i=>{const o=X(i[0]),a=X(i[1]);if(a===0||!Number.isFinite(o)){if(Number.isNaN(o)||Number.isNaN(a))return NaN;throw n()}return o%a}),t("remainder",i=>{const o=X(i[0]),a=X(i[1]);if(Number.isNaN(o)||Number.isNaN(a))return NaN;if(!Number.isFinite(o)||a===0)throw n();if(!Number.isFinite(a))return o;const l=Math.abs(o),u=Math.abs(a),f=l%u,_=u-f,d=f<_?f:f>_?-_:f-2*(.5*(l-f)%u);return o<0||Object.is(o,-0)?-d:d}),t("modf",i=>{const o=X(i[0]);if(!Number.isFinite(o))return new x([Number.isNaN(o)?o:o>0?0:-0,o]);const a=Math.trunc(o);return new x([At(o-a,o),a])}),t("frexp",i=>{const o=X(i[0]);if(o===0||!Number.isFinite(o))return new x([o,0n]);let a=Math.floor(Math.log2(Math.abs(o)))+1,l=Rt(o,-a);for(;Math.abs(l)<.5;)l*=2,a--;for(;Math.abs(l)>=1;)l/=2,a++;return new x([l,BigInt(a)])}),t("ldexp",i=>{const o=X(i[0]),a=Te(i[1]);if(a===null)throw c("TypeError","Expected an int as second argument to ldexp.");if(o===0||!Number.isFinite(o))return o;const l=Rt(o,Math.max(-5e3,Math.min(5e3,Number(a))));if(!Number.isFinite(l))throw r();return l}),t("nextafter",(i,o)=>{no("nextafter",i,2,3);const a=X(i[0]),l=X(i[1]),{steps:u}=Br("nextafter",o,["steps"]),f=u==null?1n:Te(u);if(f===null)throw c("TypeError",`'${k(u)}' object cannot be interpreted as an integer`);if(f<0n)throw c("ValueError","steps must be a non-negative integer");if(Number.isNaN(a)||Number.isNaN(l))return NaN;const _=p=>{ut.setFloat64(0,p);const g=ut.getBigUint64(0);return g>>63n?(1n<<63n)-g:g},d=_(a),h=_(l),E=h>d?d+f:d-f;return(h>d?E>=h:E<=h)?l:(ut.setBigUint64(0,E<0n?(1n<<63n)-E:E),ut.getFloat64(0))}),t("ulp",i=>{const o=Math.abs(X(i[0]));return Number.isFinite(o)?o===Number.MAX_VALUE?Math.pow(2,971):(ut.setFloat64(0,o),ut.setBigUint64(0,ut.getBigUint64(0)+1n),ut.getFloat64(0)-o):o}),t("fma",i=>{const[o,a,l]=i.map(d=>X(d)),u=o*a,f=Oe(o,a,u),_=Number.isFinite(f)&&Number.isFinite(l)?wl([u,f,l]):u+l;if(Number.isNaN(_)&&![o,a,l].some(Number.isNaN)){if([o,a].some(Number.isFinite)&&Math.abs(l)===1/0&&o!==0&&a!==0)return l;throw c("ValueError","invalid operation in fma")}if(Math.abs(_)===1/0&&[o,a,l].every(Number.isFinite))throw c("OverflowError","overflow in fma");return _===0?u+l:_});for(const[i,o]of[[1,"degrees radians frexp modf isfinite isinf isnan ulp"],[2,"copysign fmod ldexp remainder"],[3,"fma"]])for(const a of o.split(" ")){const l=e[a],u=l.fn,f="math."+a;l.fn=_=>(N(f,_,i,i),u(_))}}),Ze("cmath",e=>{const t=(p,g)=>new L(p,g),n=Number.MAX_VALUE/4,r=708,s=()=>c("ValueError","math domain error"),i=p=>{if(p instanceof L)return p;if(_e(p)){const g=q(p.cls,"__complex__");if(g!==void 0)return j(g,p,[])}return t(X(p),0)},o=p=>Math.abs(p.re)>n||Math.abs(p.im)>n,a=p=>ct(gt([p.re/2,p.im/2]))+Math.LN2*2,l=p=>t(-p.im,p.re),u=p=>t(p.im,-p.re),f=(p,g)=>g===0?At(g,p)*At(1,g):p*g,_=(p,g,y)=>{if(Math.abs(p.im)===1/0&&Number.isFinite(p.re))throw s();return t(f(g,Jn(p.im)),f(y,kn(p.im)))},d={sqrt(p){if(p.re===0&&p.im===0)return t(0,p.im);if(Math.abs(p.im)===1/0)return t(1/0,p.im);if(Math.abs(p.re)===1/0){const B=Number.isNaN(p.im)?NaN:At(0,p.im);return p.re>0?t(1/0,B):t(Math.abs(B),Number.isNaN(p.im)?1/0:At(1/0,p.im))}let g=Math.abs(p.re),y;const I=Math.abs(p.im);g<23e-309&&I<23e-309?(g*=2**54,y=Math.sqrt(g+gt([g,I*2**54]))*2**-27/Math.SQRT2):(g/=8,y=2*Math.sqrt(g+gt([g,I/8])));const C=I/(2*y);return p.re>=0?t(y,At(C,p.im)):t(C,At(y,p.im))},log(p){const g=Math.abs(p.re),y=Math.abs(p.im),I=Et(p.im,p.re);if(g===0&&y===0)throw s();if(o(p))return t(g===1/0||y===1/0?1/0:ct(gt([g/2,y/2]))+Math.LN2,I);if(g<23e-309&&y<23e-309)return t(ct(gt([g*2**53,y*2**53]))-53*Math.LN2,I);const C=gt([g,y]),B=Math.max(g,y),F=Math.min(g,y);return t(C>=.71&&C<=1.73?aa((B-1)*(B+1)+F*F)/2:ct(C),I)},log10(p){const g=d.log(p);return t(g.re/Math.LN10,g.im/Math.LN10)},exp(p){const g=p.re>r,y=xn(g?p.re-1:p.re),I=_(p,y,y);return g?t(I.re*Math.E,I.im*Math.E):I},sinh(p){if(Math.abs(p.re)>r){const g=p.re-Math.sign(p.re),y=_(p,zs(g),rs(g));return t(y.re*Math.E,y.im*Math.E)}return _(p,zs(p.re),rs(p.re))},cosh(p){if(Math.abs(p.re)>r){const g=p.re-Math.sign(p.re),y=_(p,rs(g),zs(g));return t(y.re*Math.E,y.im*Math.E)}return _(p,rs(p.re),zs(p.re))},tanh(p){if(Math.abs(p.im)===1/0&&Number.isFinite(p.re))throw s();if(Number.isNaN(p.re))return t(NaN,p.im===0?p.im:NaN);if(Math.abs(p.re)>r)return t(Math.sign(p.re),4*kn(p.im)*Jn(p.im)*xn(-2*Math.abs(p.re)));const g=Nf(p.re),y=kf(p.im),I=1/rs(p.re),C=g*y,B=1+C*C;return t(g*(1+y*y)/B,y/B*I*I)},asinh(p){if(Number.isNaN(p.re)&&p.im===0)return p;if(o(p))return t(p.im>=0?At(a(p),p.re):-At(a(p),-p.re),Et(p.im,Math.abs(p.re)));const g=d.sqrt(t(1+p.im,-p.re)),y=d.sqrt(t(1-p.im,p.re));return t(ji(g.re*y.im-y.re*g.im),Et(p.im,g.re*y.re-g.im*y.im))},acosh(p){if(o(p))return t(a(p),Et(p.im,p.re));const g=d.sqrt(t(p.re-1,p.im)),y=d.sqrt(t(p.re+1,p.im));return t(ji(g.re*y.re+g.im*y.im),2*Et(g.im,y.re))},atanh(p){if(Uo(p.re)){const y=d.atanh(t(-p.re,-p.im));return t(-y.re,-y.im)}const g=Math.abs(p.im);if(p.re>67e152||g>67e152){const y=gt([p.re/2,p.im/2]);return t(y===1/0?0:p.re/4/y/y,-At(Math.PI/2,-p.im))}if(p.re===1&&g<15e-155){if(g===0)throw s();return t(-ct(Math.sqrt(g)/Math.sqrt(gt([g,2]))),At(Et(2,-g)/2,p.im))}return t(aa(4*p.re/((1-p.re)*(1-p.re)+g*g))/4,-Et(-2*p.im,(1-p.re)*(1+p.re)-g*g)/2)},acos(p){if(o(p))return t(Et(Math.abs(p.im),p.re),p.re<0?-At(a(p),p.im):At(a(p),-p.im));const g=d.sqrt(t(1-p.re,-p.im)),y=d.sqrt(t(1+p.re,p.im));return t(2*Et(g.re,y.re),ji(y.re*g.im-y.im*g.re))},sin:p=>u(d.sinh(l(p))),cos:p=>d.cosh(l(p)),tan:p=>u(d.tanh(l(p))),asin:p=>u(d.asinh(l(p))),atan:p=>u(d.atanh(l(p)))},h=(p,g,y)=>{e[p]=de(p,I=>(N("cmath."+p,I,g,g),y(...I)))};Object.assign(e,{pi:Math.PI,e:Math.E,tau:2*Math.PI,inf:1/0,nan:NaN,infj:t(0,1/0),nanj:t(0,NaN)});const E=(p,g)=>{if((Math.abs(p.re)===1/0||Math.abs(p.im)===1/0)&&Number.isFinite(g.re)&&Number.isFinite(g.im))throw c("OverflowError","math range error");return p};for(const p in d)h(p,1,g=>{const y=i(g);return E(d[p](y),y)});e.log=de("log",p=>{N("log",p,1,2);const g=i(p[0]),y=p.length>1?i(p[1]):null,I=y&&g.re===0&&g.im===0?t(-1/0,Et(g.im,g.re)):d.log(g);if(!y)return I;const C=d.log(y);if(C.re===0&&C.im===0)throw s();return Go(I,C)}),h("phase",1,p=>{const g=i(p);return Et(g.im,g.re)}),h("polar",1,p=>{const g=i(p),y=gt([g.re,g.im]);return E(t(y,0),g),new x([y,Et(g.im,g.re)])}),e.rect=de("rect",p=>{N("rect",p,2,2);const g=X(p[0]),y=X(p[1]);if(Math.abs(y)===1/0&&g!==0&&!Number.isNaN(g))throw s();return g===0&&!Number.isFinite(y)?t(0,0):t(g*Jn(y),f(g,kn(y)))}),e.isclose=de("isclose",(p,g)=>{p.length>2&&no("isclose",p,2,4);const[y,I,C,B]=oe("isclose",p,g||H,["a","b","rel_tol","abs_tol"],2),F=i(y),Ce=i(I),Qt=C===void 0?1e-9:X(C),zt=B===void 0?0:X(B);if(Qt<0||zt<0)throw c("ValueError","tolerances must be non-negative");if(F.re===Ce.re&&F.im===Ce.im)return!0;if([F.re,F.im,Ce.re,Ce.im].some(_r=>Math.abs(_r)===1/0))return!1;const Be=gt([F.re-Ce.re,F.im-Ce.im]);return Be<=Qt*gt([Ce.re,Ce.im])||Be<=Qt*gt([F.re,F.im])||Be<=zt}),h("isfinite",1,p=>{const g=i(p);return Number.isFinite(g.re)&&Number.isFinite(g.im)}),h("isnan",1,p=>{const g=i(p);return Number.isNaN(g.re)||Number.isNaN(g.im)}),h("isinf",1,p=>{const g=i(p);return Math.abs(g.re)===1/0||Math.abs(g.im)===1/0})}),Ze("time",e=>{const t=(s,i)=>{e[s]=de(s,i)},n=Date.now()/1e3-St()/1e3;t("time",()=>n+St()/1e3),t("time_ns",()=>BigInt(Math.round((n+St()/1e3)*1e9))),t("perf_counter",()=>St()/1e3),t("perf_counter_ns",()=>BigInt(Math.round(St()*1e6))),t("monotonic",()=>St()/1e3),t("monotonic_ns",()=>BigInt(Math.round(St()*1e6))),t("process_time",()=>(St()-b.t0)/1e3),t("process_time_ns",()=>BigInt(Math.round((St()-b.t0)*1e6))),t("sleep",s=>{if(X(s[0])<0)throw c("ValueError","sleep length must be non-negative");return null});const r=s=>new x([BigInt(s.getFullYear()),BigInt(s.getMonth()+1),BigInt(s.getDate()),BigInt(s.getHours()),BigInt(s.getMinutes()),BigInt(s.getSeconds()),BigInt((s.getDay()+6)%7),BigInt(Math.floor((s-new Date(s.getFullYear(),0,1))/864e5)+1),-1n]);t("localtime",s=>r(s.length&&s[0]!==null?new Date(X(s[0])*1e3):new Date)),t("gmtime",s=>{const i=s.length&&s[0]!==null?new Date(X(s[0])*1e3):new Date;return r(new Date(i.getTime()+i.getTimezoneOffset()*6e4))}),t("ctime",s=>new Date(s.length&&s[0]!==null?X(s[0])*1e3:Date.now()).toString().slice(0,24)),t("strftime",s=>{const i=Me(s[0],"strftime() argument 1"),o=s.length>1?ee(s[1]).map(_=>Number(_)):null,a=o?new Date(o[0],o[1]-1,o[2],o[3],o[4],o[5]):new Date,l=(_,d=2)=>String(_).padStart(d,"0"),u=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],f=["January","February","March","April","May","June","July","August","September","October","November","December"];return i.replace(/%([a-zA-Z%])/g,(_,d)=>({Y:a.getFullYear(),m:l(a.getMonth()+1),d:l(a.getDate()),H:l(a.getHours()),M:l(a.getMinutes()),S:l(a.getSeconds()),y:l(a.getFullYear()%100),A:u[a.getDay()],a:u[a.getDay()].slice(0,3),B:f[a.getMonth()],b:f[a.getMonth()].slice(0,3),j:l(Math.floor((a-new Date(a.getFullYear(),0,1))/864e5)+1,3),p:a.getHours()<12?"AM":"PM",I:l((a.getHours()+11)%12+1),"%":"%"})[d]??_)})});const Nc={operator:"_operator.",heapq:"_heapq.",bisect:"_bisect.",itertools:"",_functools:""},$=(e,t,n)=>{e[t]=de(t,n);const r=e.__name__;r&&(e[t].of=Nc[r]!==void 0?Nc[r]:r+".")};function Gp(e,t){const n=oc(t);for(const r in n){const s=e[r],i=s.fn,[o,a]=n[r],l=u=>{(u.length<o||u.length>a)&&N(s.of+r,u,o,a)};s.fn=i.length<2?u=>(l(u),i(u)):(u,f)=>(l(u),i(u,f))}}const Lr=(e,t)=>typeof e=="bigint"&&typeof t=="bigint"||typeof e=="number"&&typeof t=="number"?e<t:gr("<",e,t),fi=e=>e??null,Br=(e,t,n)=>{const r={};if(t)for(const s in t){if(!n.includes(s))throw ln(e,s,n);r[s]=t[s]}return r},ui=(e,t)=>{if(!Array.isArray(e))throw c("TypeError",`${t}() argument 1 must be list, not ${k(e)}`);return e};function Kp(e){let t=1n<<BigInt(Math.ceil(sn(e)/3)+1);for(;;){const n=(2n*t+e/(t*t))/3n;if(n>=t)return t;t=n}}let bl=null,Ic=null;function Yp(e){const t=(1n<<64n)-1n;if(!bl){const l=[];for(let u=2;l.length<80;u++)l.every(f=>u%f)&&l.push(u);bl=l.map(u=>Kp(BigInt(u)<<192n)&t),Ic=l.slice(0,8).map(u=>yo(BigInt(u)<<128n)&t)}const n=(l,u)=>(l>>BigInt(u)|l<<BigInt(64-u))&t,r=e.slice(),s=BigInt(e.length)*8n;for(r.push(128);r.length%128!==112;)r.push(0);for(let l=15;l>=0;l--)r.push(Number(s>>BigInt(l*8)&0xffn));const i=Ic.slice(),o=new Array(80);for(let l=0;l<r.length;l+=128){for(let y=0;y<16;y++){let I=0n;for(let C=0;C<8;C++)I=I<<8n|BigInt(r[l+y*8+C]);o[y]=I}for(let y=16;y<80;y++){const I=n(o[y-15],1)^n(o[y-15],8)^o[y-15]>>7n,C=n(o[y-2],19)^n(o[y-2],61)^o[y-2]>>6n;o[y]=o[y-16]+I+o[y-7]+C&t}let[u,f,_,d,h,E,p,g]=i;for(let y=0;y<80;y++){const I=g+(n(h,14)^n(h,18)^n(h,41))+(h&E^~h&t&p)+bl[y]+o[y]&t,C=(n(u,28)^n(u,34)^n(u,39))+(u&f^u&_^f&_)&t;g=p,p=E,E=h,h=d+I&t,d=_,_=f,f=u,u=I+C&t}[u,f,_,d,h,E,p,g].forEach((y,I)=>{i[I]=i[I]+y&t})}const a=[];for(const l of i)for(let u=7;u>=0;u--)a.push(Number(l>>BigInt(u*8)&0xffn));return a}function Hp(e,t){e[0]=19650218;for(let s=1;s<624;s++)e[s]=Math.imul(1812433253,e[s-1]^e[s-1]>>>30)+s>>>0;let n=1,r=0;for(let s=Math.max(624,t.length);s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1664525))+t[r]+r>>>0,n++,r++,n>=624&&(e[0]=e[623],n=1),r>=t.length&&(r=0);for(let s=623;s;s--)e[n]=(e[n]^Math.imul(e[n-1]^e[n-1]>>>30,1566083941))-n>>>0,n++,n>=624&&(e[0]=e[623],n=1);e[0]=2147483648}function ws(e){const t=e.mt;if(e.i>=624){let r=0,s;for(;r<227;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r+397]^s>>>1^(s&1?2567483615:0);for(;r<623;r++)s=t[r]&2147483648|t[r+1]&2147483647,t[r]=t[r-227]^s>>>1^(s&1?2567483615:0);s=t[623]&2147483648|t[0]&2147483647,t[623]=t[396]^s>>>1^(s&1?2567483615:0),e.i=0}let n=t[e.i++];return n^=n>>>11,n^=n<<7&2636928640,n^=n<<15&4022730752,n^=n>>>18,n>>>0}const Pt=e=>((ws(e)>>>5)*67108864+(ws(e)>>>6))/9007199254740992;function Tc(e,t){if(t>4e7)throw c("MemoryError","that would be way too long!");const n=[];for(;t>0;t-=32)n.push(t<32?ws(e)>>>32-t:ws(e));return n}const Sc=e=>{const t=On(e,"Python int too large for C uint64_t");if(t<0)throw c("ValueError","Cannot convert negative int");return t};function El(e,t){if(t===0)return 0n;if(t<=32)return BigInt(ws(e)>>>32-t);if(t>512)return BigInt("0x"+Tc(e,t).reverse().map(s=>s.toString(16).padStart(8,"0")).join(""));let n=0n,r=0n;for(let s=t;s>0;s-=32,r+=32n){let i=ws(e);s<32&&(i>>>=32-s),n|=BigInt(i)<<r}return n}function hn(e,t){const n=sn(t);let r=El(e,n);for(;r>=t;)r=El(e,n);return r}function xl(e,t){let n;if(t=se(t),t==null)n=BigInt(Math.floor(Math.random()*4503599627370496))*4096n+BigInt(Date.now()%4096);else if(pe(t))n=rn(J(t));else if(typeof t=="number"||t instanceof L)n=BigInt.asUintN(64,Vn(t));else if(typeof t=="string"||t instanceof O){const s=typeof t=="string"?io(t,"utf-8","surrogatepass"):t.a.slice();n=0n;for(const i of s.concat(Yp(s)))n=n<<8n|BigInt(i)}else throw c("TypeError",`The only supported seed types are:
None, int, float, str, bytes, and bytearray.`);const r=[];do r.push(Number(n&0xffffffffn)),n>>=32n;while(n>0n);Hp(e.mt,r),e.i=624,e.gauss=null}const Ac=()=>({mt:new Uint32Array(624),i:625,gauss:null});function Jp(e,t){const[n,r,s]=t,i=(_,d)=>{const h=Te(_);if(h===null)throw c("TypeError",`'${k(_)}' object cannot be interpreted as an integer`);return h},o=i(n);if(r==null){if(s!==void 0&&s!==1n)throw c("TypeError","Missing a non-None stop argument");if(o>0n)return hn(e,o);throw c("ValueError","empty range for randrange()")}const a=i(r),l=a-o,u=s===void 0?1n:i(s);if(u===1n){if(l>0n)return o+hn(e,l);throw c("ValueError",`empty range in randrange(${Z(n)}, ${Z(r)})`)}let f;if(u>0n)f=Ni(l+u-1n,u);else if(u<0n)f=Ni(l+u+1n,u);else throw c("ValueError","zero step for randrange()");if(f<=0n)throw c("ValueError",`empty range in randrange(${Z(n)}, ${Z(r)}, ${Z(s)})`);return o+u*hn(e,f)}function $c(e,t,n,r){for(;n<r;){const s=n+r>>1;Lr(t,e[s])?r=s:n=s+1}return n}const ci=st("Random","random",{__init__:Y("Random.__init__(self, x=)",e=>(e[0].st=Ac(),xl(e[0].st,e[1]===void 0?null:e[1]),null)),seed:Y("Random.seed(self, a=, version=)",e=>(xl(e[0].st,e[1]===void 0?null:e[1]),null)),random:e=>(e.length>1&&N("Random.random",e.slice(1),0,0),Pt(e[0].st)),getrandbits:e=>(N("Random.getrandbits",e.slice(1),1,1),El(e[0].st,Sc(e[1]))),randbytes:Y("Random.randbytes(self, n)",e=>{const t=Sc(e[1]),n=Tc(e[0].st,t*8),r=[];for(let s=0;s<t;s++)r.push(n[s>>2]>>>8*(s&3)&255);return new O(r,!1)}),randrange:Y("Random.randrange(self, start, stop=, step=)",e=>Jp(e[0].st,e.slice(1))),randint:Y("Random.randint(self, a, b)",e=>{const[t,n]=e.slice(1).map(r=>{const s=Te(r);if(s===null)throw c("TypeError",`'${k(r)}' object cannot be interpreted as an integer`);return s});if(n<t)throw c("ValueError",`empty range in randint(${t}, ${n})`);return t+hn(e[0].st,n-t+1n)}),choice:Y("Random.choice(self, seq)",e=>{const t=e[1];if((t instanceof U||t instanceof M)&&!t.m.size)throw c("IndexError","Cannot choose from an empty sequence");const n=It(t);if(n===0n)throw c("IndexError","Cannot choose from an empty sequence");return ke(t,hn(e[0].st,n))}),shuffle:Y("Random.shuffle(self, x)",e=>{const t=e[1],n=e[0].st;if(Array.isArray(t)&&!t.cls){for(let r=t.length-1;r>0;r--){const s=Number(hn(n,BigInt(r+1))),i=t[r];t[r]=t[s],t[s]=i}return null}for(let r=Number(It(t))-1;r>0;r--){const s=hn(n,BigInt(r+1)),i=BigInt(r),o=ke(t,i);yt(t,i,ke(t,s)),yt(t,s,o)}return null}),sample:Y("Random.sample(self, population, k, *, counts=)",(e,t)=>{const n=e[0].st,[,r,s]=e,{counts:i}=t;if(r instanceof U||r instanceof M||!(Array.isArray(r)||r instanceof x||typeof r=="string"||r instanceof Ae||r instanceof O||_e(r)))throw c("TypeError","Population must be a sequence.  For dicts or sets, use sorted(d).");const o=Number(It(r)),a=he(s);if(i!==null){const f=[];let _=0n;for(const E of ee(i))_=tt("+",_,E),f.push(_);if(f.length!==o)throw c("ValueError","The number of counts does not match the population");const d=f.length?f.pop():0n;if(!pe(d))throw c("TypeError","Counts must be integers");if(d<0n)throw c("ValueError","Counts must be non-negative");return Ie(e[0],"sample",[new Ae(0n,J(d),1n),BigInt(a)],null).map(E=>ke(r,BigInt($c(f,E,0,f.length))))}if(!(a>=0&&a<=o))throw c("ValueError","Sample larger than population or is negative");const l=new Array(a);let u=21;if(a>5&&(u+=4**Math.ceil(Math.log(a*3)/Math.log(4))),o<=u){const f=ee(r);for(let _=0;_<a;_++){const d=Number(hn(n,BigInt(o-_)));l[_]=f[d],f[d]=f[o-_-1]}}else{const f=new Set;for(let _=0;_<a;_++){let d=Number(hn(n,BigInt(o)));for(;f.has(d);)d=Number(hn(n,BigInt(o)));f.add(d),l[_]=ke(r,BigInt(d))}}return l}),choices:Y("Random.choices(self, population, weights=, *, cum_weights=, k=)",(e,t)=>{const n=e[0].st,[,r,s]=e,i=t.k===null?1:he(t.k);let o=t.cum_weights;const a=Number(It(r));if(o===null){if(s==null){const _=[];for(let d=0;d<i;d++)_.push(ke(r,BigInt(Math.floor(Pt(n)*a))));return _}o=[];let f=null;for(const _ of ee(s))f=f===null?_:tt("+",f,_),o.push(f)}else if(s!=null)throw c("TypeError","Cannot specify both weights and cumulative weights");if(o=ee(o),o.length!==a)throw c("ValueError","The number of weights does not match the population");const l=X(o[o.length-1])+0;if(l<=0)throw c("ValueError","Total of weights must be greater than zero");if(!Number.isFinite(l))throw c("ValueError","Total of weights must be finite");const u=[];for(let f=0;f<i;f++)u.push(ke(r,BigInt($c(o,Pt(n)*l,0,a-1))));return u}),uniform:Y("Random.uniform(self, a, b)",e=>{const t=X(e[1]),n=X(e[2]);return t+(n-t)*Pt(e[0].st)}),triangular:Y("Random.triangular(self, low=, high=, mode=)",e=>{const[,t,n,r]=e;let s=t===void 0?0:X(t),i=n===void 0?1:X(n),o=Pt(e[0].st),a;if(i===s)return s;if(a=r==null?.5:(X(r)-s)/(i-s),o>a){o=1-o,a=1-a;const l=s;s=i,i=l}return s+(i-s)*Math.sqrt(o*a)}),gauss:Y("Random.gauss(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st;let s=r.gauss;if(r.gauss=null,s===null){const i=Pt(r)*2*Math.PI,o=Math.sqrt(-2*ct(1-Pt(r)));s=Jn(i)*o,r.gauss=kn(i)*o}return(t===void 0?0:X(t))+s*(n===void 0?1:X(n))}),normalvariate:Y("Random.normalvariate(self, mu=, sigma=)",e=>{const[,t,n]=e,r=e[0].st,s=4*xn(-.5)/Math.sqrt(2);let i;for(;;){const o=Pt(r),a=1-Pt(r);if(i=s*(o-.5)/a,i*i/4<=-ct(a))break}return(t===void 0?0:X(t))+i*(n===void 0?1:X(n))}),lognormvariate:Y("Random.lognormvariate(self, mu, sigma)",e=>xn(Ie(e[0],"normalvariate",e.slice(1).filter(t=>t!==void 0),null))),expovariate:Y("Random.expovariate(self, lambd=)",e=>-ct(1-Pt(e[0].st))/(e[1]===void 0?1:X(e[1]))),paretovariate:Y("Random.paretovariate(self, alpha)",e=>Nn(1-Pt(e[0].st),-1/X(e[1]))),weibullvariate:Y("Random.weibullvariate(self, alpha, beta)",e=>X(e[1])*Nn(-ct(1-Pt(e[0].st)),1/X(e[2]))),getstate:Y("Random.getstate(self)",e=>new x([3n,new x([...e[0].st.mt].map(BigInt).concat([BigInt(e[0].st.i)])),e[0].st.gauss])),setstate:Y("Random.setstate(self, state)",e=>{const t=ee(e[1]),n=ee(t[1]),r=e[0].st;for(let s=0;s<624;s++)r.mt[s]=Number(J(n[s]));return r.i=Number(J(n[624])),r.gauss=t[2],null})});Ze("random",e=>{const t=new fe(ci);t.st=Ac(),xl(t.st,null),e.Random=ci;for(const n of Object.keys(ci.d))n.startsWith("_")||(e[n]=new it(t,ci.d[n]));e.SystemRandom=ci});function Oc(e,t,n,r){const s=e[n];for(;n>t;){const i=n-1>>1,o=e[i];if(r(s,o)){e[n]=o,n=i;continue}break}e[n]=s}function Eo(e,t,n){const r=e.length,s=t,i=e[t];let o=2*t+1;for(;o<r;){const a=o+1;a<r&&!n(e[o],e[a])&&(o=a),e[t]=e[o],t=o,o=2*t+1}e[t]=i,Oc(e,s,t,n)}const Zp=(e,t)=>Lr(t,e);Ze("heapq",e=>{for(const[n,r]of[["",Lr],["_max",Zp]])$(e,"heappush"+n,s=>{N("_heapq.heappush"+n,s,2,2);const i=ui(s[0],"heappush"+n);return i.push(s[1]),Oc(i,0,i.length-1,r),null}),$(e,"heappop"+n,s=>{N("_heapq.heappop"+n,s,1,1);const i=ui(s[0],"heappop"+n);if(!i.length)throw c("IndexError","index out of range");const o=i.pop();if(!i.length)return o;const a=i[0];return i[0]=o,Eo(i,0,r),a}),$(e,"heapreplace"+n,s=>{N("_heapq.heapreplace"+n,s,2,2);const i=ui(s[0],"heapreplace"+n);if(!i.length)throw c("IndexError","index out of range");const o=i[0];return i[0]=s[1],Eo(i,0,r),o}),$(e,"heappushpop"+n,s=>{N("_heapq.heappushpop"+n,s,2,2);const i=ui(s[0],"heappushpop"+n);if(i.length&&r(i[0],s[1])){const o=i[0];return i[0]=s[1],Eo(i,0,r),o}return s[1]}),$(e,"heapify"+n,s=>{N("_heapq.heapify"+n,s,1,1);const i=ui(s[0],"heapify"+n);for(let o=(i.length>>1)-1;o>=0;o--)Se(),Eo(i,o,r);return null});for(const n of["heappop_max","heapreplace_max","heapify_max","heappush_max","heappushpop_max"])e["_"+n]=e[n];const t=(n,r)=>Y(n+"(n, iterable, key=)",s=>{const i=he(s[0]),o=ee(s[1]);return i<=0?[]:(oo(o,fi(s[2]),r),o.slice(0,i))});$(e,"nsmallest",t("nsmallest",!1)),$(e,"nlargest",t("nlargest",!0)),$(e,"merge",(n,r)=>{const s=Br("merge",r,["key","reverse"]),i=fi(s.key),o=s.reverse!==void 0&&W(s.reverse),a=n.map(()=>T),l=[];let u=null;const f=_=>{a[_]=u[_](),a[_]!==T&&(l[_]=i===null?a[_]:P(i,[a[_]],null))};return new qe(()=>{if(u===null){u=n.map(te);for(let h=0;h<u.length;h++)f(h)}let _=-1;for(let h=0;h<u.length;h++)a[h]!==T&&(_<0||(o?Lr(l[_],l[h]):Lr(l[h],l[_])))&&(_=h);if(_<0)return T;const d=a[_];return f(_),d},"generator")})}),Ze("bisect",e=>{const t=(r,s,i)=>{const[o,a,l,u,f]=oe(r,s,i||H,["a","x","lo","hi","key"],2,0,4),_=l===void 0?0:he(l);if(_<0)throw c("ValueError","lo must be non-negative");const d=u==null?Number(It(o)):he(u),h=se(o);if(h instanceof M)throw c("TypeError",`${k(o)} is not a sequence`);if(!(typeof h=="string"||Array.isArray(h)||h instanceof x||h instanceof Ae||h instanceof O)&&!An(o,"__getitem__"))throw c("TypeError",`'${k(o)}' object does not support indexing`);return[o,a,_,d,fi(f)]},n=(r,s,i,o,a,l)=>{const u=Array.isArray(r)&&!r.cls;for(;i<o;){const f=Math.floor((i+o)/2);if(u&&f>=r.length)throw c("IndexError","list index out of range");let _=u?r[f]:ke(r,BigInt(f));a!==null&&(_=P(a,[_],null)),(l?Lr(s,_):Lr(_,s))?l?o=f:i=f+1:l?i=f+1:o=f}return i};for(const[r,s]of[["bisect_left",!1],["bisect_right",!0]])$(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o);return BigInt(n(a,l,u,f,_,s))});for(const[r,s]of[["insort_left",!1],["insort_right",!0]])$(e,r,(i,o)=>{const[a,l,u,f,_]=t(r,i,o),d=n(a,_===null?l:P(_,[l],null),u,f,_,s);return Array.isArray(a)&&!a.cls?a.splice(d,0,l):Ie(a,"insert",[BigInt(d),l],null),null});e.bisect=e.bisect_right,e.insort=e.insort_right}),Ze("itertools",e=>{const t=(s,i,o)=>{const a=new qe(i,"itertools."+s);return o&&(a.rep=o),a};$(e,"count",(s,i)=>{const[o,a]=oe("count",s,i||H,["start","step"]);let l=o===void 0?0n:o;const u=a===void 0?1n:a;if(!we(l)&&!(l instanceof L)&&!_e(l))throw c("TypeError","a number is required");const f=t("count",()=>{const _=l;return l=typeof l=="bigint"&&typeof u=="bigint"?l+u:tt("+",l,u),_});return f.rep=()=>`count(${Z(l)}${a===void 0||u===1n?"":", "+Z(u)})`,f}),$(e,"cycle",s=>{N("cycle",s,1,1,!0);const i=te(s[0]),o=[];let a=-1;return t("cycle",()=>{if(a<0){const u=i();if(u!==T)return o.push(u),u;if(!o.length)return T;a=0}if(!o.length)return T;const l=o[a];return a=(a+1)%o.length,l})}),$(e,"repeat",(s,i)=>{const[o,a]=oe("repeat",s,i||H,["object","times"],1);let l=a===void 0?-1:Math.max(0,he(a));const u=t("repeat",()=>l===0?T:(l>0&&l--,o));return u.rep=()=>`repeat(${Z(o)}${a===void 0?"":", "+l})`,u}),$(e,"accumulate",(s,i)=>{const[o,a,l]=oe("accumulate",s,i||H,["iterable","func","initial"],1,0,2),u=fi(a),f=te(o);let _=l===void 0?null:l,d=!0;return t("accumulate",()=>{if(d)return d=!1,_===null&&(_=f()),_;if(_===T)return T;const h=f();return h===T?T:(_=u===null?tt("+",_,h):P(u,[_,h],null),_)})}),$(e,"batched",(s,i)=>{const[o,a,l]=oe("batched",s,i||H,["iterable","n","strict"],2,0,2),u=he(a),f=te(o);if(u<1)throw c("ValueError","n must be at least one");return t("batched",()=>{const _=[];for(;_.length<u;){const d=f();if(d===T)break;_.push(d)}if(!_.length)return T;if(l!==void 0&&W(l)&&_.length!==u)throw c("ValueError","batched(): incomplete batch");return new x(_)})});const n=s=>{const i=te(s);let o=null;return t("chain",()=>{for(;;){if(o===null){const l=i();if(l===T)return T;o=te(l)}const a=o();if(a!==T)return a;o=null}})};$(e,"chain",s=>n(s)),e.chain.d=new ne,e.chain.d.from_iterable=de("from_iterable",s=>(N("from_iterable",s,1,1),n(s[0]))),$(e,"compress",(s,i)=>{const o=oe("compress",s,i||H,["data","selectors"],2),a=te(o[0]),l=te(o[1]);return t("compress",()=>{for(;;){const u=a(),f=l();if(u===T||f===T)return T;if(W(f))return u}})}),$(e,"dropwhile",s=>{N("dropwhile",s,2,2);const i=te(s[1]);let o=!0;return t("dropwhile",()=>{for(;;){const a=i();if(a===T)return T;if(!(o&&W(P(s[0],[a],null))))return o=!1,a}})}),$(e,"takewhile",s=>{N("takewhile",s,2,2);const i=te(s[1]);let o=!1;return t("takewhile",()=>{if(o)return T;const a=i();return a===T?T:W(P(s[0],[a],null))?a:(o=!0,T)})}),$(e,"filterfalse",s=>{N("filterfalse",s,2,2);const i=te(s[1]);return t("filterfalse",()=>{for(;;){const o=i();if(o===T)return T;if(!W(s[0]===null?o:P(s[0],[o],null)))return o}})}),$(e,"groupby",(s,i)=>{const[o,a]=oe("groupby",s,i||H,["iterable","key"],1),l=fi(a),u=te(o),f={};let _=f,d=f,h=f,E=0,p=!1;const g=C=>l===null?C:P(l,[C],null),y=()=>{const C=u();return C===T?(p=!0,!1):(h=C,d=g(C),!0)},I=(C,B)=>C!==f&&B!==f&&Ye(C,B);return t("groupby",()=>{if(E++,p)return T;for(;d===f||I(d,_);)if(!y())return T;_=d;const C=E,B=_;let F=!0;const Ce=t("_grouper",()=>C!==E||p?T:F?(F=!1,I(d,B)?h:T):!y()||!I(d,B)?T:h);return new x([_,Ce])})}),$(e,"islice",s=>{N("islice",s,2,4);const i=(d,h)=>{if(d===null)return null;const E=Te(d);if(E===null||E<0n||E>9223372036854775807n)throw c("ValueError",h);return Number(E)};let o=0,a,l=1;if(s.length===2)a=i(s[1],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.");else if(o=i(s[1],"Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.")||0,a=i(s[2],"Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize."),s.length>3&&s[3]!==null){const d=Te(s[3]);if(d===null||d<1n)throw c("ValueError","Step for islice() must be a positive integer or None.");l=Number(d)}const u=te(s[0]);let f=0,_=o;return t("islice",()=>{if(a!==null&&_>=a){for(;f<a&&u()!==T;)f++;return T}for(;;){const d=u();if(d===T)return _=1/0,T;if(f++===_)return _+=l,d}})}),$(e,"pairwise",s=>{N("pairwise",s,1,1,!0);const i=te(s[0]);let o=T,a=!1;return t("pairwise",()=>{if(a||(a=!0,o=i()),o===T)return T;const l=i();if(l===T)return o=T,T;const u=new x([o,l]);return o=l,u})}),$(e,"starmap",s=>{N("starmap",s,2,2);const i=te(s[1]);return t("starmap",()=>{const o=i();return o===T?T:P(s[0],ee(o),null)})}),$(e,"tee",s=>{N("tee",s,1,2);const i=s.length>1?he(s[1]):2;if(i<0)throw c("ValueError","n must be >= 0");const o=te(s[0]),a=[],l=new Array(i).fill(0);let u=0;const f=[];for(let _=0;_<i;_++)f.push(t("_tee",()=>{if(l[_]-u>=a.length){const p=o();if(p===T)return T;a.push(p)}const h=a[l[_]-u];l[_]++;const E=Math.min(...l)-u;return E>64&&(a.splice(0,E),u+=E),h}));return new x(f)}),e.tee.of="itertools.",$(e,"zip_longest",(s,i)=>{const{fillvalue:o}=Br("zip_longest",i,["fillvalue"]),a=o===void 0?null:o,l=s.map(te),u=l.map(()=>!0);let f=l.length;return t("zip_longest",()=>{if(!f)return T;const _=[];for(let d=0;d<l.length;d++){if(!u[d]){_.push(a);continue}const h=l[d]();if(h===T){if(u[d]=!1,f--,!f)return T;_.push(a)}else _.push(h)}return new x(_)})}),$(e,"product",(s,i)=>{const{repeat:o}=Br("product",i,["repeat"]),a=o===void 0?1:he(o);if(a<0)throw c("ValueError","repeat argument cannot be negative");const l=s.map(ee),u=[];for(let h=0;h<a;h++)u.push(...l);const f=new Array(u.length).fill(0);let _=u.some(h=>!h.length),d=!0;return t("product",()=>{if(_)return T;if(d)d=!1;else{let h=u.length-1;for(;h>=0&&(f[h]++,!(f[h]<u[h].length));h--)f[h]=0;if(h<0)return _=!0,T}return Se(),new x(u.map((h,E)=>h[f[E]]))})}),$(e,"permutations",(s,i)=>{const[o,a]=oe("permutations",s,i||H,["iterable","r"],1),l=ee(o),u=l.length,f=a==null?u:he(a);if(f<0)throw c("ValueError","r must be non-negative");const _=[...Array(u).keys()],d=[];for(let p=u;p>u-f;p--)d.push(p);let h=!0,E=f>u;return t("permutations",()=>{if(E)return T;if(h)return h=!1,new x(_.slice(0,f).map(p=>l[p]));Se();for(let p=f-1;p>=0;p--)if(d[p]--,d[p]===0){const g=_.splice(p,1)[0];_.push(g),d[p]=u-p}else{const g=d[p],y=_[p];return _[p]=_[u-g],_[u-g]=y,new x(_.slice(0,f).map(I=>l[I]))}return E=!0,T})});const r=(s,i)=>(o,a)=>{const[l,u]=oe(s,o,a||H,["iterable","r"],2),f=ee(l),_=f.length,d=he(u);if(d<0)throw c("ValueError","r must be non-negative");const h=i?new Array(d).fill(0):[...Array(d).keys()];let E=!0,p=i?!_&&d>0:d>_;return t(s,()=>{if(p)return T;if(E)return E=!1,new x(h.map(y=>f[y]));Se();let g=d-1;if(i){for(;g>=0&&h[g]===_-1;)g--;if(g<0)return p=!0,T;const y=h[g]+1;for(let I=g;I<d;I++)h[I]=y}else{for(;g>=0&&h[g]===g+_-d;)g--;if(g<0)return p=!0,T;h[g]++;for(let y=g+1;y<d;y++)h[y]=h[y-1]+1}return new x(h.map(y=>f[y]))})};$(e,"combinations",r("combinations",!1)),$(e,"combinations_with_replacement",r("combinations_with_replacement",!0))});const xo=st("partial","functools",{__call__:(e,t)=>{const n=e[0],r=new ne;for(const s in n.kw)r[s]=n.kw[s];if(t)for(const s in t)r[s]=t[s];return P(n.func,n.args.concat(e.slice(1)),Jt(r)?r:null)},__repr__:e=>{const t=e[0],n=[Z(t.func),...t.args.map(Z)];for(const r in t.kw)n.push(`${r}=${Z(t.kw[r])}`);return`functools.partial(${n.join(", ")})`},func:Le("func",e=>e.func),args:Le("args",e=>new x(e.args.slice())),keywords:Le("keywords",e=>fs(e.kw))});function Xp(e,t,n){if(!oi(e))throw c("TypeError","the first argument must be callable");if(e instanceof fe&&e.cls===xo){t=e.args.concat(t);const r=Object.assign(new ne,e.kw);n&&Object.assign(r,n),n=r,e=e.func}return Xt(xo,{func:e,args:t,kw:n||new ne})}const ko=st("KeyWrapper","functools",{});for(const[e,t]of[["<","__lt__"],[">","__gt__"],["<=","__le__"],[">=","__ge__"],["==","__eq__"],["!=","__ne__"]])ko.d[t]=re(t,n=>{const r=n[0],s=n[1];if(!(s instanceof fe&&s.cls===ko))throw c("TypeError","other argument must be K instance");const i=P(r.cmp,[r.obj,s.obj],null);return wr(e,i,0n)});ko.d.__hash__=null;function kl(e,t,n){if(!oi(e))throw c("TypeError","the first argument must be callable");const r=new M;let s=0n,i=0n;const o=(l,u)=>{const f=l.slice();if(u&&Jt(u)){f.push(Qp);for(const _ in u)f.push(_,u[_])}if(n)for(const _ of l)f.push(Ne(_));return f.length===1&&(typeof f[0]=="bigint"||typeof f[0]=="string")?f[0]:new x(f)},a=new Ee(e.name||"wrapper",(l,u)=>{const f=o(l,u),_=ht(r,f);if(_!==void 0)return s++,t!==null&&(ts(r,f),xe(r,f,_)),_;i++;const d=e instanceof ve?Kt(e,l,u):P(e,l,u);return(t===null||t>0)&&(t!==null&&r.m.size>=t&&!Ci(r,f)&&r.m.delete(r.m.keys().next().value),xe(r,f,d)),d},!1);return a.d=new ne,a.d.__wrapped__=e,a.d.__name__=e instanceof ve?e.name:ue(He(e,"__name__")),a.d.cache_info=de("cache_info",()=>em(s,i,t===null?null:BigInt(t),BigInt(r.m.size))),a.d.cache_clear=de("cache_clear",()=>(r.m.clear(),r.m.hc&&r.m.hc.clear(),s=0n,i=0n,null)),a.d.cache_parameters=de("cache_parameters",()=>Ds([["maxsize",t===null?null:BigInt(t)],["typed",n]])),a.bind=!0,a}const Qp=new Zr("<kwd_mark>","object");let Nl=null;const em=(e,t,n,r)=>{Nl||(Nl=Io("CacheInfo",["hits","misses","maxsize","currsize"],[],"functools"));const s=new x([e,t,n,r]);return s.cls=Nl,s};Ze("_numtext",e=>{$(e,"parse",([t])=>{const n=Du.exec(lr(t));if(!n||n[9]===""&&!n[10])return null;if((n[7]||"").length>18||(n[9]||"").length>18)throw c("OverflowError","cannot fit 'int' into an index-sized integer");return new x([n[1]||null,n[2]||null,n[3]||"",!!n[4],!!n[5],!!n[6],BigInt(n[7]||0),n[8]||"",n[9]?BigInt(n[9]):null,n[10]||"",n[11]||""])}),$(e,"layout",([t,n,r,s,i])=>{const[o,a,l,,u,f,_,d,,h]=t.items,E=/^\d/.test(r),p={fill:o||(f&&E?"0":" "),sign:l,width:Number(_)},g=a||(f&&E?"=":">"),y=Zs(W(n),p);if(p.width>4e6)throw c("MemoryError","");h&&(s=s.replace(/(\d{3})(?=\d)/g,"$1"+h));const I=(s||u&&E?".":"")+s+i;return d&&E&&(r=Ba(r,d,3,f&&g==="="?p.width-y.length-I.length:0)),Pa(p,y,"",r,I,g)})}),Ze("_functools",e=>{$(e,"reduce",(t,n)=>{const r=oe("reduce",t,n||H,["","","initial"],2,2);let s;try{s=te(r[1])}catch(o){throw o instanceof le&&o.pyType==="TypeError"?c("TypeError","reduce() arg 2 must support iteration"):o}let i=r[2]!==void 0?r[2]:s();if(i===T)throw c("TypeError","reduce() of empty iterable with no initial value");for(let o=s();o!==T;o=s())Se(),i=P(r[0],[i,o],null);return i}),e.partial=xo,xo.fast=(t,n)=>{if(!t.length)throw c("TypeError","type 'partial' takes at least one argument");return Xp(t[0],t.slice(1),n)},$(e,"cmp_to_key",(t,n)=>{const s=oe("cmp_to_key",t,n||H,["mycmp"],1)[0];return new Ee("K",i=>Xt(ko,{cmp:s,obj:i[0]}))}),$(e,"lru_cache",Y("lru_cache(maxsize=, typed=)",([t,n])=>{if(t!=null&&!pe(t)){if(oi(t))return kl(t,128,!1);throw c("TypeError","Expected first argument to be an integer, a callable, or None")}const r=t===void 0?128:t===null?null:Math.max(0,he(t));return n=n!==void 0&&W(n),de("decorating_function",s=>kl(s[0],r,n))})),$(e,"cache",Y("cache(user_function)",t=>kl(t[0],null,!1)))}),Ze("operator",e=>{const t={add:"+",sub:"-",mul:"*",truediv:"/",floordiv:"//",mod:"%",pow:"**",and_:"&",or_:"|",xor:"^",lshift:"<<",rshift:">>",matmul:"@"};for(const i in t){$(e,i,a=>(N(i,a,2,2),tt(t[i],a[0],a[1])));const o="i"+i.replace(/_$/,"");$(e,o,a=>(N(o,a,2,2),Tn(t[i],a[0],a[1]))),e[`__${i.replace(/_$/,"")}__`]=e[i]}const n={lt:"<",le:"<=",eq:"==",ne:"!=",gt:">",ge:">="};for(const i in n)$(e,i,o=>(N(i,o,2,2),wr(n[i],o[0],o[1]))),e[`__${i}__`]=e[i];$(e,"neg",i=>Bn("-",i[0])),$(e,"pos",i=>Bn("+",i[0])),$(e,"invert",i=>Bn("~",i[0])),$(e,"not_",i=>!W(i[0])),$(e,"truth",i=>W(i[0])),$(e,"abs",i=>P(Je.abs,i,null)),$(e,"index",i=>{const o=Te(i[0]);if(o===null)throw c("TypeError",`'${k(i[0])}' object cannot be interpreted as an integer`);return o}),$(e,"is_",i=>Ai(i[0],i[1])),$(e,"is_not",i=>!Ai(i[0],i[1])),$(e,"is_none",i=>i[0]===null),$(e,"is_not_none",i=>i[0]!==null),$(e,"contains",i=>zn(i[0],i[1])),$(e,"countOf",i=>{let o=0n;const a=te(i[0]);for(let l=a();l!==T;l=a())Ft(l,i[1])&&o++;return o}),$(e,"indexOf",i=>{let o=0n;const a=te(i[0]);for(let l=a();l!==T;l=a(),o++)if(Ft(l,i[1]))return o;throw c("ValueError","sequence.index(x): x not in sequence")});const r=i=>(i=se(i),typeof i=="string"||Array.isArray(i)||i instanceof x||i instanceof O||_e(i)&&An(i,"__getitem__")&&!(i instanceof M));$(e,"concat",i=>{if(!r(i[0]))throw c("TypeError",`'${k(i[0])}' object can't be concatenated`);return tt("+",i[0],i[1])}),$(e,"getitem",i=>ke(i[0],i[1])),$(e,"setitem",i=>(yt(i[0],i[1],i[2]),null)),$(e,"delitem",i=>(Zt(i[0],i[1]),null)),$(e,"length_hint",i=>{try{return It(i[0])}catch{return i.length>1?i[1]:0n}}),$(e,"call",(i,o)=>P(i[0],i.slice(1),o)),$(e,"itemgetter",i=>{if(!i.length)throw c("TypeError","itemgetter expected 1 argument, got 0");const o=i.slice(),a=new Ee("itemgetter",l=>o.length===1?ke(l[0],o[0]):new x(o.map(u=>ke(l[0],u))));return a.repr=()=>`operator.itemgetter(${o.map(Z).join(", ")})`,a});const s=(i,o)=>{for(const a of o.split("."))i=He(i,a);return i};$(e,"attrgetter",i=>{if(!i.length)throw c("TypeError","attrgetter expected 1 argument, got 0");const o=i.map(a=>Me(a,"attribute name"));return new Ee("attrgetter",a=>o.length===1?s(a[0],o[0]):new x(o.map(l=>s(a[0],l))))}),$(e,"methodcaller",(i,o)=>{const a=Me(i[0],"method name"),l=i.slice(1);return new Ee("methodcaller",u=>Ie(u[0],a,l,o))});for(const i of["itemgetter","attrgetter","methodcaller"])e[i].of="";Gp(e,"1 neg pos invert not_ truth abs index is_none is_not_none,2 is_ is_not contains countOf indexOf concat getitem delitem,3 setitem,1-2 length_hint"),e.inv=de("inv",e.invert.fn),e.inv.of=e.invert.of});const No=["False","None","True","and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","nonlocal","not","or","pass","raise","return","try","while","with","yield"],Mc=["_","case","match","type"];function Io(e,t,n,r,s){const i=/^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;if(s){const _=new Set;t=t.map((d,h)=>{const E=!i.test(d)||No.includes(d)||d.startsWith("_")||_.has(d);return _.add(d),E?"_"+h:d})}for(const _ of[e,...t]){if(!i.test(_))throw c("ValueError",`Type names and field names must be valid identifiers: ${at(_)}`);if(No.includes(_))throw c("ValueError",`Type names and field names cannot be a keyword: ${at(_)}`)}const o=new Set;for(const _ of t){if(_.startsWith("_"))throw c("ValueError",`Field names cannot start with an underscore: ${at(_)}`);if(o.has(_))throw c("ValueError",`Encountered duplicate field name: ${at(_)}`);o.add(_)}if(n.length>t.length)throw c("TypeError","Got more default values than field names");const a=new K(e,[m.tuple]);a.mro=Ht(a),a.layout="tuple",a.user=!0,a.module=r||"__main__",a.slots=new Set;const l=t.length,u=l-n.length,f=(_,d,h)=>{const E=new Array(l);if(d.length>l)throw c("TypeError",`${e}.__new__() takes ${l+1} positional argument${l?"s":""} but ${d.length+1} were given`);for(let y=0;y<d.length;y++)E[y]=d[y];if(h)for(const y in h){const I=t.indexOf(y);if(I<0)throw ln(`${e}.__new__`,y,t);if(I<d.length)throw c("TypeError",`${e}.__new__() got multiple values for argument '${y}'`);E[I]=h[y]}const p=[];for(let y=0;y<l;y++)E[y]===void 0&&(y>=u?E[y]=n[y-u]:p.push(t[y]));if(p.length)throw c("TypeError",`${e}.__new__() missing ${Sa(p.length,"required positional argument")}: ${Aa(p)}`);const g=new x(E);return g.cls=_,_!==a&&(g.d=new ne),g};return a.d.__new__=new Tt(de("__new__",(_,d)=>f(_[0],_.slice(1),d))),t.forEach((_,d)=>{a.d[_]=new bt(de(_,h=>h[0].items[d]),null,null,`Alias for field number ${d}`),a.d[_].name=_}),a.d._fields=new x(t.slice()),a.d.__match_args__=new x(t.slice()),a.d._field_defaults=Ds(n.map((_,d)=>[t[u+d],_])),a.d.__repr__=re("__repr__",_=>jt(_[0],`${_[0].cls.name}(`,")",()=>t.map((d,h)=>`${d}=${Z(_[0].items[h])}`).join(", "))),a.d._asdict=re("_asdict",_=>Ds(t.map((d,h)=>[d,_[0].items[h]]))),a.d._replace=re("_replace",(_,d)=>{const h=_[0].items.slice();if(d)for(const E in d){const p=t.indexOf(E);if(p<0)throw c("ValueError",`Got unexpected field names: [${at(E)}]`);h[p]=d[E]}return P(_[0].cls,h,null)}),a.d._make=new We(de("_make",_=>{const d=ee(_[1]);if(d.length!==l)throw c("TypeError",`Expected ${l} arguments, got ${d.length}`);return f(_[0],d,null)})),a.d.__getnewargs__=re("__getnewargs__",_=>new x(_[0].items.slice())),a.d.__doc__=`${e}(${t.join(", ")})`,a.doc=a.d.__doc__,a}function tm(e){return e=se(e),typeof e=="string"?e.replace(/,/g," ").split(/\s+/).filter(Boolean):ee(e).map(t=>ue(t))}const Mm=e=>e.n,Pr=(e,t)=>e.buf[e.h+t&e.buf.length-1];function Cc(e){const t=e.buf,n=new Array(t.length*2);for(let r=0;r<e.n;r++)n[r]=t[e.h+r&t.length-1];e.buf=n,e.h=0}function bs(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Cc(e),e.buf[e.h+e.n&e.buf.length-1]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&vc(e))}function Il(e,t){e.maxlen!==0&&(e.n===e.buf.length&&Cc(e),e.h=e.h-1&e.buf.length-1,e.buf[e.h]=t,e.n++,e.state++,e.maxlen!==null&&e.n>e.maxlen&&Tl(e))}function Tl(e){if(!e.n)throw c("IndexError","pop from an empty deque");e.n--,e.state++;const t=e.h+e.n&e.buf.length-1,n=e.buf[t];return e.buf[t]=void 0,n}function vc(e){if(!e.n)throw c("IndexError","pop from an empty deque");const t=e.buf[e.h];return e.buf[e.h]=void 0,e.h=e.h+1&e.buf.length-1,e.n--,e.state++,t}const Ue=e=>{const t=new Array(e.n);for(let n=0;n<e.n;n++)t[n]=Pr(e,n);return t};function zr(e,t){let n=8;for(;n<t.length;)n*=2;e.buf=new Array(n);for(let r=0;r<t.length;r++)e.buf[r]=t[r];e.h=0,e.n=t.length,e.state++}function Sl(e,t,n){const r=Te(t);if(r===null)throw c("TypeError",`sequence index must be integer, not '${k(t)}'`);let s=Number(r);if(s<0&&(s+=e.n),s<0||s>=e.n)throw cs(r)?Zi(t,r,""):c("IndexError",`deque ${n}index out of range`);return s}const Ke=e=>{if(!(e instanceof fe&&e.q))throw c("TypeError",`descriptor requires a 'collections.deque' object but received '${k(e)}'`);return e.q},_i=st("deque","collections",{__init__:(e,t)=>{const[n,r]=oe("deque",e.slice(1),t||H,["iterable","maxlen"]);let s=null;if(r!=null){if(Te(r)===null)throw c("TypeError","an integer is required");if(s=he(r),s<0)throw c("ValueError","maxlen must be non-negative")}const i={buf:new Array(8),h:0,n:0,maxlen:s,state:0};if(e[0].q=i,n!==void 0){const o=te(n);for(let a=o();a!==T;a=o())Se(),bs(i,a)}return null},append:e=>(bs(Ke(e[0]),e[1]),null),appendleft:e=>(Il(Ke(e[0]),e[1]),null),pop:e=>Tl(Ke(e[0])),popleft:e=>vc(Ke(e[0])),extend:e=>{const t=Ke(e[0]),n=e[1]===e[0]?Ue(t):ee(e[1]);for(const r of n)bs(t,r);return null},extendleft:e=>{const t=Ke(e[0]),n=e[1]===e[0]?Ue(t):ee(e[1]);for(const r of n)Il(t,r);return null},clear:e=>(zr(Ke(e[0]),[]),null),copy:e=>{const t=Ke(e[0]);return P(e[0].cls,[Ue(t),t.maxlen===null?null:BigInt(t.maxlen)],null)},__copy__:e=>Ie(e[0],"copy",[],null),count:e=>{const t=Ke(e[0]);let n=0n;for(let r=0;r<t.n;r++)Ft(Pr(t,r),e[1])&&n++;return n},index:e=>{const t=Ke(e[0]),[n,r]=ds(t.n,e.slice(1),1,"");for(let s=n;s<Math.min(r,t.n);s++)if(Ft(Pr(t,s),e[1]))return BigInt(s);throw c("ValueError","deque.index(x): x not in deque")},insert:e=>{const t=Ke(e[0]);if(t.maxlen!==null&&t.n>=t.maxlen)throw c("IndexError","deque already at its maximum size");const n=Ue(t);let r=he(e[1]);return r<0?(r+=n.length,r<0&&(r=0)):r>n.length&&(r=n.length),n.splice(r,0,e[2]),zr(t,n),null},remove:e=>{const t=Ke(e[0]),n=Ue(t);for(let r=0;r<n.length;r++)if(Ft(n[r],e[1]))return n.splice(r,1),zr(t,n),null;throw c("ValueError","deque.remove(x): x not in deque")},reverse:e=>{const t=Ke(e[0]);return zr(t,Ue(t).reverse()),null},rotate:e=>{const t=Ke(e[0]);let n=e.length>1?he(e[1]):1;if(t.n<=1)return null;n%=t.n,n<0&&(n+=t.n);for(let r=0;r<n;r++)Il(t,Tl(t));return null},maxlen:Le("maxlen",e=>e.q.maxlen===null?null:BigInt(e.q.maxlen)),__len__:e=>BigInt(Ke(e[0]).n),__bool__:e=>Ke(e[0]).n>0,__getitem__:e=>{const t=Ke(e[0]);if(e[1]instanceof $e)throw c("TypeError","sequence index must be integer, not 'slice'");return Pr(t,Sl(t,e[1],""))},__setitem__:e=>{const t=Ke(e[0]);return t.buf[t.h+Sl(t,e[1],"")&t.buf.length-1]=e[2],null},__delitem__:e=>{const t=Ke(e[0]),n=Ue(t);return n.splice(Sl(t,e[1],""),1),zr(t,n),null},__contains__:e=>{const t=Ke(e[0]);for(let n=0;n<t.n;n++)if(Ft(Pr(t,n),e[1]))return!0;return!1},__iter__:e=>{const t=Ke(e[0]),n=t.state;let r=0;return new qe(()=>{if(t.state!==n)throw c("RuntimeError","deque mutated during iteration");return r<t.n?Pr(t,r++):T},"_collections._deque_iterator")},__reversed__:e=>{const t=Ke(e[0]);let n=t.n;return new qe(()=>n>0?Pr(t,--n):T,"_collections._deque_reverse_iterator")},__repr__:e=>{const t=Ke(e[0]);return jt(e[0],`${e[0].cls.name}([`,t.maxlen===null?"])":`], maxlen=${t.maxlen})`,()=>Ue(t).map(Z).join(", "))},__eq__:e=>e[1]instanceof fe&&e[1].q?Pn(Ue(e[0].q),Ue(e[1].q)):ie,__ne__:e=>e[1]instanceof fe&&e[1].q?!Pn(Ue(e[0].q),Ue(e[1].q)):ie,__lt__:e=>e[1]instanceof fe&&e[1].q?yr("<",Ue(e[0].q),Ue(e[1].q)):ie,__le__:e=>e[1]instanceof fe&&e[1].q?yr("<=",Ue(e[0].q),Ue(e[1].q)):ie,__gt__:e=>e[1]instanceof fe&&e[1].q?yr(">",Ue(e[0].q),Ue(e[1].q)):ie,__ge__:e=>e[1]instanceof fe&&e[1].q?yr(">=",Ue(e[0].q),Ue(e[1].q)):ie,__add__:e=>{if(!(e[1]instanceof fe&&e[1].q))throw c("TypeError",`can only concatenate deque (not "${k(e[1])}") to deque`);const t=Ie(e[0],"copy",[],null);for(const n of Ue(e[1].q))bs(t.q,n);return t},__iadd__:e=>(Ie(e[0],"extend",[e[1]],null),e[0]),__mul__:e=>{const t=Ue(e[0].q),n=Ie(e[0],"copy",[],null),r=n.q.maxlen;if(zr(n.q,[]),Te(e[1])===null)throw c("TypeError",`can't multiply sequence by non-int of type '${k(e[1])}'`);let s=Math.max(0,On(e[1]));if(r!==null&&t.length&&(s=Math.min(s,Math.ceil(r/t.length))),t.length*s>4e6)throw c("MemoryError","that would be way too long!");if(t.length)for(let i=0;i<s;i++)for(const o of t)bs(n.q,o);return n},__class_getitem__:new We(de("__class_getitem__",e=>new ft(e[0],[e[1]]))),__imul__:e=>{const t=Ie(e[0],"__mul__",[e[1]],null);return zr(e[0].q,Ue(t.q)),e[0]}},null,"0 clear copy pop popleft reverse,1 append appendleft count extend extendleft remove,0-1 rotate,1-3 index,2 insert");_i.d.__rmul__=re("__rmul__",e=>Ie(e[0],"__mul__",[e[1]],null)),sl(_i),_i.d.__hash__=null,_i.seqMatch=!0;const qc=st("defaultdict","collections",{__init__:(e,t)=>{const n=e[0],r=e.length>1?e[1]:null;if(r!==null&&!oi(r))throw c("TypeError","first argument must be callable or None");return n.factory=r,Mr(n,e.slice(2),t||H,"defaultdict"),null},__missing__:e=>{const t=e[0];if(t.factory===null||t.factory===void 0)throw qt(e[1]);const n=P(t.factory,[],null);return xe(t,e[1],n),n},__repr__:e=>jt(e[0],`${e[0].cls.name}(`,")",()=>`${e[0].factory===null||e[0].factory===void 0?"None":Z(e[0].factory)}, ${ki(bn(e[0]))}`),copy:e=>{const t=P(e[0].cls,[e[0].factory===void 0?null:e[0].factory],null);for(const n of e[0].m.values())xe(t,n[0],n[1]);return t},__copy__:e=>Ie(e[0],"copy",[],null),__or__:e=>{if(!(e[1]instanceof M))return ie;const t=Ie(e[0],"copy",[],null);return vt(t,e[1]),t},default_factory:Le("default_factory",e=>e.factory===void 0?null:e.factory,(e,t)=>{e.factory=t})},[m.dict],"0 copy");qc.d.default_factory.fdel=de("default_factory",e=>(e[0].factory=null,null));const Al=st("OrderedDict","collections",{move_to_end:(e,t)=>{const[n,r]=oe("move_to_end",e.slice(1),t||H,["key","last"],1),s=e[0],i=ht(s,n);if(i===void 0)throw qt(n);if(ts(s,n),r===void 0||W(r))xe(s,n,i);else{const o=[...s.m.values()];s.m.clear(),s.m.hc&&s.m.hc.clear(),xe(s,n,i);for(const a of o)xe(s,a[0],a[1])}return null},popitem:(e,t)=>{const[n]=oe("popitem",e.slice(1),t||H,["last"]),r=e[0];if(!r.m.size)throw qt("dictionary is empty");const s=[...r.m.keys()],i=n===void 0||W(n)?s[s.length-1]:s[0],o=r.m.get(i);return r.m.delete(i),new x([o[0],o[1]])},__repr__:e=>e[0].m.size?jt(e[0],`${e[0].cls.name}(`,")",()=>ki(bn(e[0]))):`${e[0].cls.name}()`,__eq__:e=>{const t=e[0],n=e[1];if(!(n instanceof M))return ie;if(!si(t,n))return!1;if(n.cls&&ge(n.cls,Al)){const r=[...t.m.values()],s=[...n.m.values()];for(let i=0;i<r.length;i++)if(!Ye(r[i][0],s[i][0]))return!1}return!0},__ne__:e=>{const t=Ie(e[0],"__eq__",[e[1]],null);return t===ie?t:!t},copy:e=>{const t=P(e[0].cls,[],null);for(const n of e[0].m.values())xe(t,n[0],n[1]);return t},__copy__:e=>Ie(e[0],"copy",[],null),__reversed__:e=>Za.__reversed__(e[0]),__or__:e=>{if(!(e[1]instanceof M))return ie;const t=Ie(e[0],"copy",[],null);return vt(t,e[1]),t}},[m.dict],"0 copy");Al.d.__hash__=null,Ze("_collections",e=>{e.deque=_i,e.defaultdict=qc,e.OrderedDict=Al,$(e,"namedtuple",Y("namedtuple(typename, field_names, *, rename=, defaults=, module=)",([t,n],r)=>{const s=r.defaults===null?[]:ee(r.defaults),i=r.module!==null?ue(r.module):b.globals.__name__||"__main__";return Io(Me(t,"typename"),tm(n),s,i,W(r.rename))})),$(e,"_count_elements",t=>{const n=t[0],r=te(t[1]),s=n instanceof M&&(!n.cls||!q(n.cls,"__setitem__")&&!q(n.cls,"__getitem__")&&!q(n.cls,"get"));for(let i=r();i!==T;i=r())if(Se(),s){const o=ht(n,i);xe(n,i,o===void 0?1n:typeof o=="bigint"?o+1n:tt("+",o,1n))}else yt(n,i,tt("+",Ie(n,"get",[i,0n],null),1n));return null})});const Fc={Hashable:"int bool float complex str bytes tuple frozenset range NoneType function builtin_function_or_method method type slice ellipsis",Iterable:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items generator deque memoryview",Iterator:"generator",Reversible:"list tuple str range dict bytes bytearray dict_keys dict_values dict_items deque",Sized:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Container:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Collection:"str bytes bytearray list tuple dict set frozenset range dict_keys dict_values dict_items deque memoryview",Sequence:"str bytes bytearray list tuple range memoryview deque",MutableSequence:"list bytearray deque",ByteString:"bytes bytearray",Set:"set frozenset dict_keys dict_items",MutableSet:"set",Mapping:"dict",MutableMapping:"dict",MappingView:"dict_keys dict_values dict_items",KeysView:"dict_keys",ItemsView:"dict_items",ValuesView:"dict_values",Callable:"function builtin_function_or_method method type",Generator:"generator",Coroutine:"coroutine",Awaitable:"coroutine",AsyncGenerator:"async_generator",AsyncIterable:"async_generator",AsyncIterator:"async_generator",Buffer:"bytes bytearray memoryview"},nm={Hashable:["__hash__"],Iterable:["__iter__"],Iterator:["__iter__","__next__"],Reversible:["__reversed__","__iter__"],Sized:["__len__"],Container:["__contains__"],Collection:["__len__","__iter__","__contains__"],Callable:["__call__"],Generator:["__iter__","__next__","send","throw","close"],Awaitable:["__await__"],Coroutine:["__await__","send","throw","close"],AsyncIterable:["__aiter__"],AsyncIterator:["__aiter__","__anext__"],Buffer:["__buffer__"]},rm={Iterator:["Iterable"],Reversible:["Iterable"],Collection:["Sized","Iterable","Container"],Generator:["Iterator"],Sequence:["Reversible","Collection"],MutableSequence:["Sequence"],ByteString:["Sequence"],Set:["Collection"],MutableSet:["Set"],Mapping:["Collection"],MutableMapping:["Mapping"],MappingView:["Sized"],KeysView:["MappingView","Set"],ItemsView:["MappingView","Set"],ValuesView:["MappingView","Collection"],Coroutine:["Awaitable"],AsyncIterator:["AsyncIterable"],AsyncGenerator:["AsyncIterator"]};let jr=null;function $l(){if(jr)return jr;jr=Object.create(null);const e=r=>{const s=r[0];let i=0n;return new qe(()=>{try{return ke(s,i++)}catch(o){if(o instanceof le&&nt(o,m.IndexError))return T;throw o}},"iterator")},t={Iterator:{__iter__:r=>r[0]},Sequence:{__iter__:e,__contains__:r=>{const s=e([r[0]]).next;for(let i=s();i!==T;i=s())if(Ft(i,r[1]))return!0;return!1},__reversed__:r=>{const s=r[0];let i=It(s);return new qe(()=>i>0n?ke(s,--i):T,"reversed")},index:Y("Sequence.index(self, value, start=, stop=)",r=>{const s=Number(It(r[0])),[i,o]=ds(s,[r[2]===void 0?null:r[2],r[3]===void 0?null:r[3]],0);for(let a=i;a<o;a++){const l=ke(r[0],BigInt(a));if(Ft(l,r[1]))return BigInt(a)}throw c("ValueError","")}),count:Y("Sequence.count(self, value)",r=>{const s=e([r[0]]).next;let i=0n;for(let o=s();o!==T;o=s())Ft(o,r[1])&&i++;return i})},MutableSequence:{append:Y("MutableSequence.append(self, value)",r=>(Ie(r[0],"insert",[It(r[0]),r[1]],null),null)),extend:Y("MutableSequence.extend(self, values)",r=>{for(const s of ee(r[1]))Ie(r[0],"append",[s],null);return null}),pop:Y("MutableSequence.pop(self, index=)",r=>{const s=r[1]===void 0?-1n:r[1],i=ke(r[0],s);return Zt(r[0],s),i}),remove:Y("MutableSequence.remove(self, value)",r=>(Zt(r[0],Ie(r[0],"index",[r[1]],null)),null)),reverse:r=>{const s=It(r[0]);for(let i=0n;i<s/2n;i++){const o=ke(r[0],i),a=ke(r[0],s-1n-i);yt(r[0],i,a),yt(r[0],s-1n-i,o)}return null},clear:r=>{for(;It(r[0])>0n;)Zt(r[0],-1n);return null},__iadd__:r=>(Ie(r[0],"extend",[r[1]],null),r[0])},Mapping:{get:Y("Mapping.get(self, key, default=)",r=>{try{return ke(r[0],r[1])}catch(s){if(s instanceof le&&nt(s,m.KeyError))return r[2]===void 0?null:r[2];throw s}}),__contains__:r=>{try{return ke(r[0],r[1]),!0}catch(s){if(s instanceof le&&nt(s,m.KeyError))return!1;throw s}},keys:r=>ee(r[0]),items:r=>ee(r[0]).map(s=>new x([s,ke(r[0],s)])),values:r=>ee(r[0]).map(s=>ke(r[0],s)),__eq__:r=>{const s=r[1];if(!(s instanceof M||_e(s)&&An(s,"keys")))return ie;const i=new M,o=new M;return vt(i,r[0]),vt(o,s),si(i,o)}},MutableMapping:{pop:Y("MutableMapping.pop(self, key, default=)",r=>{try{const s=ke(r[0],r[1]);return Zt(r[0],r[1]),s}catch(s){if(s instanceof le&&nt(s,m.KeyError)&&r[2]!==void 0)return r[2];throw s}}),popitem:r=>{const s=te(r[0])();if(s===T)throw c("KeyError","");const i=ke(r[0],s);return Zt(r[0],s),new x([s,i])},clear:r=>{for(const s of ee(r[0]))Zt(r[0],s);return null},update:(r,s)=>{const i=new M;Mr(i,r.slice(1),s||H,"update");for(const o of i.m.values())yt(r[0],o[0],o[1]);return null},setdefault:Y("MutableMapping.setdefault(self, key, default=)",r=>{try{return ke(r[0],r[1])}catch(s){if(!(s instanceof le&&nt(s,m.KeyError)))throw s;const i=r[2]===void 0?null:r[2];return yt(r[0],r[1],i),i}})}},n=r=>{if(jr[r])return jr[r];const s=(rm[r]||[]).map(n),i=st(r,"collections.abc",t[r]||{},s.length?s:[m.object]),o=new Set((Fc[r]||"").split(" ").filter(Boolean)),a=nm[r];return i.subhook=l=>{if(l instanceof K){for(const u of l.mro)if(!u.user&&o.has(u.name))return!0;if(r==="Iterator"&&l.mro.some(u=>u.name.endsWith("iterator")||u===m.enumerate||u===m.zip||u===m.map||u===m.filter||u===m.reversed)||r==="Iterable"&&l.mro.some(u=>u.name.endsWith("iterator")||u===m.enumerate||u===m.zip||u===m.map||u===m.filter||u===m.reversed)||a&&l.user&&a.every(u=>{const f=Re(l,u);return f!=null&&!(f instanceof Ee&&f.dflt)}))return!0}},i.d.__class_getitem__=new We(de("__class_getitem__",l=>new ft(l[0],l[1]instanceof x?l[1].items:[l[1]]))),i.d.register=new We(de("register",l=>{const u=i.subhook;return i.subhook=f=>f instanceof K&&(f===l[1]||f.mro.includes(l[1]))?!0:u(f),l[1]})),jr[r]=i,i};for(const r of Object.keys(Fc))n(r);return jr}Ze("collections.abc",e=>{Object.assign(e,$l())}),Ze("_collections_abc",e=>{Object.assign(e,$l())});const Es=2,di=4,Vr=8,xs=16,Ur=32,ks=64,Ns=256,sm="\\p{L}\\p{N}_";let gn=null;function je(e,t,n){gn||(gn=new K("PatternError",[m.Exception]),gn.mro=Ht(gn),gn.layout="exc",gn.module="re",gn.user=!0);const r=n===void 0?e:`${e} at position ${n}`,s=new le("PatternError",r);return s.exc=Sn(gn,[r]),s.exc.d.msg=e,s.exc.d.pattern=t,s.exc.d.pos=n===void 0?null:BigInt(n),s}function im(e,t){typeof e!="string"&&(e=ze(rr(e)));let n=/^\(\?([aiLmsux]+)\)/.exec(e);for(;n;){for(const g of n[1])t|={a:Ns,i:Es,L:di,m:Vr,s:xs,u:Ur,x:ks}[g];e=e.slice(n[0].length),n=/^\(\?([aiLmsux]+)\)/.exec(e)}const r=!!(t&Ns),s=!!(t&ks),i=r?"A-Za-z0-9_":sm,o=r?" \\t\\n\\r\\f\\v":or,a=new Map,l=[];let u="",f=0,_=0,d=!1;const h=e.length,E=g=>/[\^$\\.*+?()[\]{}|/]/.test(g)?"\\"+g:g===`
`?"\\n":g,p=g=>{const y=e[f++];if(y===void 0)throw je("bad escape (end of pattern)",e,f-1);switch(y){case"d":return r?g?"0-9":"[0-9]":"\\p{Nd}";case"D":return r?"[^0-9]":"\\P{Nd}";case"w":return g?i:`[${i}]`;case"W":return g?"\\W":`[^${i}]`;case"s":return g?o:`[${o}]`;case"S":return g?"\\S":`[^${o}]`;case"b":return g?"\\x08":`(?:(?<=[${i}])(?![${i}])|(?<![${i}])(?=[${i}]))`;case"B":return`(?:(?<=[${i}])(?=[${i}])|(?<![${i}])(?![${i}]))`;case"A":return"(?<![\\s\\S])";case"Z":case"z":return"(?![\\s\\S])";case"n":return"\\n";case"t":return"\\t";case"r":return"\\r";case"f":return"\\f";case"v":return"\\v";case"a":return"\\x07";case"x":{const I=/^[0-9a-fA-F]{2}/.exec(e.slice(f));if(!I)throw je("incomplete escape \\x",e,f-2);return f+=2,E(String.fromCharCode(parseInt(I[0],16)))}case"u":case"U":{const I=y==="u"?4:8,C=new RegExp(`^[0-9a-fA-F]{${I}}`).exec(e.slice(f));if(!C)throw je(`incomplete escape \\${y}`,e,f-2);return f+=I,E(String.fromCodePoint(parseInt(C[0],16)))}case"N":throw je("named Unicode escapes are not supported here",e,f-2)}if(y>="0"&&y<="9"){if(y==="0"||g&&y<="7"){let C=y;for(;C.length<3&&/[0-7]/.test(e[f]||"");)C+=e[f++];return E(String.fromCharCode(parseInt(C,8)))}if(g)throw je(`bad escape \\${y}`,e,f-2);let I=y;if(/[0-9]/.test(e[f]||"")){if(/[0-7]/.test(y)&&/[0-7]/.test(e[f])&&/[0-7]/.test(e[f+1]||"")){const C=y+e[f]+e[f+1];return f+=2,E(String.fromCharCode(parseInt(C,8)))}I+=e[f++]}if(Number(I)>_)throw je(`invalid group reference ${I}`,e,f-I.length);return`\\${I}(?:)`}if(/[A-Za-z]/.test(y))throw je(`bad escape \\${y}`,e,f-2);return g&&(y==="-"||y==="]"||y==="\\"||y==="^"||y==="[")?"\\"+y:E(y)};for(;f<h;){let g=e[f];if(s&&/\s/.test(g)){f++;continue}if(s&&g==="#"){for(;f<h&&e[f]!==`
`;)f++;continue}if(g==="\\"){f++;const y=p(!1);u+=y,d=!/^\(\?<?[=!]/.test(y)&&y!=="(?<![\\s\\S])"&&y!=="(?![\\s\\S])";continue}if(g==="["){f++;let y="[";for(e[f]==="^"&&(y+="^",f++),e[f]==="]"&&(y+="\\]",f++);f<h&&e[f]!=="]";){const I=e[f];if(I==="\\"){f++,y+=p(!0);continue}if(I==="["){y+="\\[",f++;continue}if(I==="&"||I==="~"||I==="|"){y+=I,f++;continue}y+=I===`
`?"\\n":I,f++}if(f>=h)throw je("unterminated character set",e,u.length);f++,u+=y+"]",d=!0;continue}if(g==="("){if(e[f+1]==="?"){const y=e.slice(f+2);if(y.startsWith("P<")||y[0]==="<"&&y[1]!=="="&&y[1]!=="!"){const C=y.startsWith("P<")?4:3,B=e.indexOf(">",f+C),F=e.slice(f+C,B);if(B<0||!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(F))throw je(`bad character in group name ${at(F)}`,e,f+C);if(a.has(F))throw je(`redefinition of group name ${at(F)} as group ${_+1}; was group ${a.get(F)}`,e,f+C);_++,a.set(F,_),l.push(f),u+=`(?<${F}>`,f=B+1,d=!1;continue}if(y.startsWith("P=")){const C=e.indexOf(")",f),B=e.slice(f+4,C);if(!a.has(B))throw je(`unknown group name ${at(B)}`,e,f+4);u+=`\\k<${B}>`,f=C+1,d=!0;continue}if(y[0]==="#"){const C=e.indexOf(")",f);f=C<0?h:C+1;continue}if(y[0]===":"||y[0]==="="||y[0]==="!"||y.startsWith("<=")||y.startsWith("<!")){const C=y[0]==="<"?4:3;l.push(f),u+=e.slice(f,f+C),f+=C,d=!1;continue}const I=/^([aiLmsux]*)(?:-([imsx]+))?:/.exec(y);if(I){for(const C of I[1])t|={a:Ns,i:Es,L:di,m:Vr,s:xs,u:Ur,x:ks}[C];l.push(f),u+="(?:",f+=2+I[0].length,d=!1;continue}throw/^[aiLmsux]+\)/.test(y)?je("global flags not at the start of the expression",e,f):je(y[0]===">"?"atomic groups are not supported here":y[0]==="("?"conditional groups are not supported here":`unknown extension ?${y[0]||""}`,e,f+1)}l.push(f),_++,u+="(",f++,d=!1;continue}if(g===")"){if(!l.length)throw je("unbalanced parenthesis",e,f);l.pop(),u+=")",f++,d=!0;continue}if(g==="."){u+=t&xs?"[\\s\\S]":"[^\\n]",f++,d=!0;continue}if(g==="^"){u+=t&Vr?"(?:(?<![\\s\\S])|(?<=\\n))":"(?<![\\s\\S])",f++,d=!1;continue}if(g==="$"){u+=t&Vr?"(?=\\n|(?![\\s\\S]))":"(?=\\n?(?![\\s\\S]))",f++,d=!1;continue}if(g==="*"||g==="+"||g==="?"||g==="{"){let y=g;if(g==="{"){const I=/^\{(\d*)(?:(,)(\d*))?\}/.exec(e.slice(f));if(!I||I[1]===""&&I[2]===void 0){u+="\\{",f++,d=!0;continue}if(I[1]!==""&&I[3]!==void 0&&I[3]!==""&&Number(I[3])<Number(I[1]))throw je("min repeat greater than max repeat",e,f+1);y=`{${I[1]||"0"}${I[2]?","+(I[3]||""):""}}`,f+=I[0].length}else f++;if(!d)throw je(u.endsWith("*")||u.endsWith("+")||u.endsWith("?")||u.endsWith("}")?"multiple repeat":"nothing to repeat",e,f-1);if(e[f]==="?")y+="?",f++;else if(e[f]==="+")throw je("possessive quantifiers are not supported here",e,f);u+=y,d=!1;continue}if(g==="}"){u+="\\}",f++,d=!0;continue}if(g==="|"){u+="|",f++,d=!1;continue}u+=E(g),f++,d=!0}if(l.length)throw je("missing ), unterminated subpattern",e,l.pop());return{src:u,flags:t|(r?0:Ur),groups:_,names:a,jsFlags:"du"+(t&Es?"i":"")}}const pi=new Map;let mi=null,Ol=null;function Is(e,t){if(e instanceof fe&&e.cls===mi){if(t)throw c("ValueError","cannot process flags argument with a compiled pattern");return e}if(typeof e!="string"&&!(e instanceof O))throw c("TypeError","first argument must be string or compiled pattern");const n=(typeof e=="string"?"s":"b")+t+":"+(typeof e=="string"?e:ze(e.a));let r=pi.get(n);if(!r){const s=im(e,t);let i,o,a;try{i=new RegExp(s.src,s.jsFlags+"g"),o=new RegExp(s.src,s.jsFlags+"y"),a=new RegExp(`(?:${s.src})(?![\\s\\S])`,s.jsFlags+"y")}catch(l){throw je(String(l.message).replace(/^Invalid regular expression: (\/.*\/\w*: )?/s,""),e)}r=Xt(mi,{t:s,g:i,y:o,full:a,src:e,bytes:typeof e!="string"}),pi.size>200&&pi.clear(),pi.set(n,r)}return r}const cr=(e,t)=>{if(typeof t!="string"&&!(t instanceof O))throw c("TypeError",`expected string or bytes-like object, got '${k(t)}'`);if(e.bytes){if(typeof t=="string")throw c("TypeError","cannot use a bytes pattern on a string-like object");return ze(t.a)}if(typeof t!="string")throw c("TypeError","cannot use a string pattern on a bytes-like object");return t},To=(e,t)=>yn(e)?Ua(e,t):t,Dc=(e,t)=>yn(e)?Vu(e,t):t;function Ml(e,t,n){const r=De(e);let s=t==null?0:he(t),i=n==null?r:he(n);return s<0&&(s=0),s>r&&(s=r),i<0&&(i=0),i>r&&(i=r),[s,i]}function Cl(e,t,n,r,s){return Xt(Ol,{p:e,s:t,m:n,pos:r,endpos:s})}function So(e,t,n,r,s){const i=cr(e,n),[o,a]=Ml(i,r,s),l=a<De(i)?i.slice(0,To(i,a)):i,u=t==="match"?e.y:t==="full"?e.full:e.g;if(u.lastIndex=To(i,o),o>a)return null;const f=u.exec(l);return f?Cl(e,n,f,o,a):null}function Ao(e,t,n,r,s,i){const o=cr(e,t),[a,l]=Ml(o,n,r),u=l<De(o)?o.slice(0,To(o,l)):o,f=e.g;f.lastIndex=To(o,a);let _=0;for(;f.lastIndex<=u.length&&(s<=0||_<s);){Se();const d=f.exec(u);if(!d)break;if(_++,i(d,o,a,l),d[0]===""){if(d.index>=u.length)break;f.lastIndex=d.index+(u.codePointAt(d.index)>65535?2:1)}}}const Wr=(e,t)=>{const n=e.m[t];return n===void 0?null:e.p.bytes?pn(n,!1):n};function Ts(e,t){if(typeof t=="string"){const r=e.p.t.names.get(t);if(r===void 0)throw c("IndexError","no such group");return r}const n=Te(t);if(n===null||n<0n||n>BigInt(e.p.t.groups))throw c("IndexError","no such group");return Number(n)}function $o(e,t){const n=e.m.indices[t];if(!n)return[-1,-1];const r=e.p.bytes?ze(e.s.a):e.s;return[Dc(r,n[0]),Dc(r,n[1])]}function Rc(e,t){let n="";for(let r=0;r<t.length;r++){const s=t[r];if(s!=="\\"){n+=s;continue}const i=t[++r];if(i===void 0)throw je("bad escape (end of pattern)",t,r-1);if(i==="g"){const a=/^<([^>]*)>/.exec(t.slice(r+1));if(!a)throw je("missing <",t,r+1);const l=a[1];let u;if(/^\d+$/.test(l)){if(u=Number(l),u>e.p.t.groups)throw je(`invalid group reference ${l}`,t,r+2)}else if(u=e.p.t.names.get(l),u===void 0)throw c("IndexError",`unknown group name '${l}'`);n+=e.m[u]===void 0?"":e.m[u],r+=a[0].length;continue}if(/[0-9]/.test(i)){let a=i;if(/[0-9]/.test(t[r+1]||"")&&(a+=t[++r]),i==="0"||a.length===2&&/[0-7]/.test(t[r+1]||"")&&/^[0-7]+$/.test(a)){let u=a;for(;u.length<3&&/[0-7]/.test(t[r+1]||"");)u+=t[++r];n+=String.fromCharCode(parseInt(u,8)&255);continue}const l=Number(a);if(l>e.p.t.groups)throw je(`invalid group reference ${l}`,t,r-a.length+1);n+=e.m[l]===void 0?"":e.m[l];continue}const o={n:`
`,t:"	",r:"\r",f:"\f",v:"\v",a:"\x07",b:"\b","\\":"\\"}[i];if(o!==void 0){n+=o;continue}if(/[A-Za-z]/.test(i))throw je(`bad escape \\${i}`,t,r-1);n+="\\"+i}return n}function vl(e,t,n,r,s){t=se(t),n=se(n);const i=cr(e,n);let o="",a=0,l=0;const u=!(typeof t=="string"||t instanceof O),f=u?null:cr(e,t),_=!u&&!f.includes("\\");Ao(e,n,void 0,void 0,r,(h,E)=>{if(o+=E.slice(a,h.index),u){const p=P(t,[Cl(e,n,h,0,De(i))],null);o+=cr(e,p)}else o+=_?f:Rc({p:e,m:h,s:n},f);a=h.index+h[0].length,l++}),o+=i.slice(a);const d=e.bytes?pn(o,!1):o;return s?new x([d,BigInt(l)]):d}function Lc(e,t,n){const r=cr(e,t),s=[];let i=0;const o=a=>a===void 0?null:e.bytes?pn(a,!1):a;return Ao(e,t,void 0,void 0,n,a=>{s.push(o(r.slice(i,a.index)));for(let l=1;l<=e.t.groups;l++)s.push(o(a[l]));i=a.index+a[0].length}),s.push(o(r.slice(i))),s}function Bc(e,t,n,r){const s=[],i=o=>o===void 0?e.bytes?new O([],!1):"":e.bytes?pn(o,!1):o;return Ao(e,t,n,r,0,o=>{const a=e.t.groups;if(a===0)s.push(i(o[0]));else if(a===1)s.push(i(o[1]));else{const l=[];for(let u=1;u<=a;u++)l.push(i(o[u]));s.push(new x(l))}}),s}function Pc(e,t,n,r){const s=[];Ao(e,t,n,r,0,u=>s.push(u));const i=cr(e,t),[o,a]=Ml(i,n,r);let l=0;return new qe(()=>l<s.length?Cl(e,t,s[l++],o,a):T,"callable_iterator")}const om=e=>{const t=[];for(const[n,r]of[[Es,"IGNORECASE"],[di,"LOCALE"],[Vr,"MULTILINE"],[xs,"DOTALL"],[Ur,"UNICODE"],[ks,"VERBOSE"],[Ns,"ASCII"]])e&n&&t.push("re."+r);return t.join("|")},zc=e=>new Tt(de("__new__",()=>{throw c("TypeError",`cannot create '${e}' instances`)}));mi=st("Pattern","re",{__new__:zc("re.Pattern"),match:(e,t)=>{const[n,r,s]=oe("match",e.slice(1),t||H,["string","pos","endpos"],1);return So(e[0],"match",n,r,s)},fullmatch:(e,t)=>{const[n,r,s]=oe("fullmatch",e.slice(1),t||H,["string","pos","endpos"],1);return So(e[0],"full",n,r,s)},search:(e,t)=>{const[n,r,s]=oe("search",e.slice(1),t||H,["string","pos","endpos"],1);return So(e[0],"search",n,r,s)},findall:(e,t)=>{const[n,r,s]=oe("findall",e.slice(1),t||H,["string","pos","endpos"],1);return Bc(e[0],n,r,s)},finditer:(e,t)=>{const[n,r,s]=oe("finditer",e.slice(1),t||H,["string","pos","endpos"],1);return Pc(e[0],n,r,s)},sub:(e,t)=>{const[n,r,s]=oe("sub",e.slice(1),t||H,["repl","string","count"],2);return vl(e[0],n,r,s===void 0?0:he(s),!1)},subn:(e,t)=>{const[n,r,s]=oe("subn",e.slice(1),t||H,["repl","string","count"],2);return vl(e[0],n,r,s===void 0?0:he(s),!0)},split:(e,t)=>{const[n,r]=oe("split",e.slice(1),t||H,["string","maxsplit"],1);return Lc(e[0],n,r===void 0?0:he(r))},pattern:Le("pattern",e=>e.src),flags:Le("flags",e=>BigInt(e.t.flags)),groups:Le("groups",e=>BigInt(e.t.groups)),groupindex:Le("groupindex",e=>Ds([...e.t.names].map(([t,n])=>[t,BigInt(n)]))),__repr__:e=>{const t=e[0].t.flags&~Ur;return`re.compile(${Z(e[0].src)}${t?", "+om(t):""})`},__eq__:e=>e[1]instanceof fe&&e[1].cls===mi?Ye(e[0].src,e[1].src)&&e[0].t.flags===e[1].t.flags:ie,__hash__:e=>Vn(new x([e[0].src,BigInt(e[0].t.flags)]))}),Ol=st("Match","re",{__new__:zc("re.Match"),group:e=>{const t=e[0];return e.length<=1?Wr(t,0):e.length===2?Wr(t,Ts(t,e[1])):new x(e.slice(1).map(n=>Wr(t,Ts(t,n))))},__getitem__:e=>Wr(e[0],Ts(e[0],e[1])),groups:(e,t)=>{const[n]=oe("groups",e.slice(1),t||H,["default"]),r=[];for(let s=1;s<=e[0].p.t.groups;s++){const i=Wr(e[0],s);r.push(i===null&&n!==void 0?n:i)}return new x(r)},groupdict:(e,t)=>{const[n]=oe("groupdict",e.slice(1),t||H,["default"]);return Ds([...e[0].p.t.names].map(([r,s])=>{const i=Wr(e[0],s);return[r,i===null&&n!==void 0?n:i]}))},start:e=>BigInt($o(e[0],e.length>1?Ts(e[0],e[1]):0)[0]),end:e=>BigInt($o(e[0],e.length>1?Ts(e[0],e[1]):0)[1]),span:e=>new x($o(e[0],e.length>1?Ts(e[0],e[1]):0).map(BigInt)),expand:(e,t)=>{const[n]=oe("expand",e.slice(1),t||H,["template"],1),r=Rc(e[0],cr(e[0].p,n));return e[0].p.bytes?pn(r,!1):r},string:Le("string",e=>e.s),re:Le("re",e=>e.p),pos:Le("pos",e=>BigInt(e.pos)),endpos:Le("endpos",e=>BigInt(e.endpos)),lastindex:Le("lastindex",e=>{let t=-1,n=-1;for(let r=1;r<=e.p.t.groups;r++){const s=e.m.indices[r];s&&s[1]>n&&(t=r,n=s[1])}return t<0?null:BigInt(t)}),lastgroup:Le("lastgroup",e=>{const t=He(e,"lastindex");if(t===null)return null;for(const[n,r]of e.p.t.names)if(BigInt(r)===t)return n;return null}),__repr__:e=>{const[t,n]=$o(e[0],0);return`<re.Match object; span=(${t}, ${n}), match=${Z(Wr(e[0],0))}>`},__bool__:()=>!0},null,"0-1 start end span"),Ze("re",e=>{Object.assign(e,{I:BigInt(Es),IGNORECASE:BigInt(Es),M:BigInt(Vr),MULTILINE:BigInt(Vr),S:BigInt(xs),DOTALL:BigInt(xs),X:BigInt(ks),VERBOSE:BigInt(ks),A:BigInt(Ns),ASCII:BigInt(Ns),U:BigInt(Ur),UNICODE:BigInt(Ur),L:BigInt(di),LOCALE:BigInt(di),NOFLAG:0n,DEBUG:128n}),je(""),e.error=gn,e.PatternError=gn,e.Pattern=mi,e.Match=Ol;const t=n=>n==null?0:Number(J(n));$(e,"compile",Y("compile(pattern, flags=)",([n,r])=>Is(n,t(r))));for(const[n,r]of[["match","match"],["fullmatch","full"],["search","search"]])$(e,n,Y(n+"(pattern, string, flags=)",([s,i,o])=>So(Is(s,t(o)),r,i)));$(e,"findall",Y("findall(pattern, string, flags=)",([n,r,s])=>Bc(Is(n,t(s)),r))),$(e,"finditer",Y("finditer(pattern, string, flags=)",([n,r,s])=>Pc(Is(n,t(s)),r)));for(const[n,r]of[["sub",!1],["subn",!0]])$(e,n,Y(n+"(pattern, repl, string, count=, flags=)",([s,i,o,a,l])=>vl(Is(s,t(l)),i,o,a===void 0?0:he(a),r)));$(e,"split",Y("split(pattern, string, maxsplit=, flags=)",([n,r,s,i])=>Lc(Is(n,t(i)),r,s===void 0?0:he(s)))),$(e,"escape",Y("escape(pattern)",n=>{const r=s=>s.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g,i=>"\\"+i);return n[0]instanceof O?pn(r(ze(n[0].a)),!1):r(Me(n[0],"pattern"))})),$(e,"purge",n=>{if(n.length)throw c("TypeError",`purge() takes 0 positional arguments but ${n.length} ${n.length>1?"were":"was"} given`);return pi.clear(),null})});let Mn=null;function mt(e,t,n){Mn||(Mn=new K("JSONDecodeError",[m.ValueError]),Mn.mro=Ht(Mn),Mn.layout="exc",Mn.module="json.decoder",Mn.user=!0);const r=t.slice(0,n),s=(r.match(/\n/g)||[]).length+1,i=n-r.lastIndexOf(`
`),o=`${e}: line ${s} column ${i} (char ${n})`,a=new le("JSONDecodeError",o);return a.exc=Sn(Mn,[o]),Object.assign(a.exc.d,{msg:e,doc:t,pos:BigInt(n),lineno:BigInt(s),colno:BigInt(i)}),a}function ql(e,t,n){const r=e,s=r.length;let i=n||0;const o=()=>{for(;i<s&&(r[i]===" "||r[i]==="	"||r[i]===`
`||r[i]==="\r");)i++},a=()=>{const _=i++;let d="";for(;;){const h=i;for(;i<s&&r[i]!=='"'&&r[i]!=="\\"&&r.charCodeAt(i)>=32;)i++;if(d+=r.slice(h,i),i>=s)throw mt("Unterminated string starting at",r,_);const E=r[i];if(E==='"')return i++,d;if(E!=="\\")throw mt("Invalid control character at",r,i);const p=r[i+1];if(p===void 0)throw mt("Unterminated string starting at",r,_);const g={'"':'"',"\\":"\\","/":"/",b:"\b",f:"\f",n:`
`,r:"\r",t:"	"}[p];if(g!==void 0){d+=g,i+=2;continue}if(p!=="u")throw mt("Invalid \\escape",r,i);const y=r.slice(i+2,i+6);if(!/^[0-9a-fA-F]{4}$/.test(y))throw mt("Invalid \\uXXXX escape",r,i+1);d+=String.fromCharCode(parseInt(y,16)),i+=6}},l=_=>{if(_>900)throw c("RecursionError","maximum recursion depth exceeded while decoding a JSON document");const d=r[i];if(d==='"')return a();if(d==="{"){i++,o();const E=[];if(r[i]==="}")return i++,u(E);for(;;){if(r[i]!=='"')throw mt(E.length?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",r,i);const p=a();if(o(),r[i]!==":")throw mt("Expecting ':' delimiter",r,i);if(i++,o(),i>=s)throw mt("Expecting value",r,i);if(E.push([p,l(_+1)]),o(),r[i]==="}")return i++,u(E);if(r[i]!==",")throw mt("Expecting ',' delimiter",r,i);if(i++,o(),r[i]!=='"')throw mt(r[i]==="}"?"Illegal trailing comma before end of object":"Expecting property name enclosed in double quotes",r,r[i]==="}"?i-1-(r.slice(0,i).length-r.slice(0,i).trimEnd().length):i)}}if(d==="["){i++,o();const E=[];if(r[i]==="]")return i++,E;for(;;){if(i>=s)throw mt("Expecting value",r,i);if(E.push(l(_+1)),o(),r[i]==="]")return i++,E;if(r[i]!==",")throw mt("Expecting ',' delimiter",r,i);const p=i;if(i++,o(),r[i]==="]")throw mt("Illegal trailing comma before end of array",r,p)}}const h=/^-?(?:0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?/.exec(r.slice(i,i+400));if(h&&h[0]!=="-")return i+=h[0].length,h[1]||h[2]?t.parseFloat?P(t.parseFloat,[h[0]],null):parseFloat(h[0]):t.parseInt?P(t.parseInt,[h[0]],null):ii(h[0],10);for(const[E,p]of[["null",null],["true",!0],["false",!1]])if(r.startsWith(E,i))return i+=E.length,p;for(const[E,p]of[["NaN",NaN],["Infinity",1/0],["-Infinity",-1/0]])if(r.startsWith(E,i))return i+=E.length,t.parseConstant?P(t.parseConstant,[E],null):p;throw mt("Expecting value",r,i)},u=_=>{if(t.pairsHook)return P(t.pairsHook,[_.map(h=>new x(h))],null);const d=new M;for(const[h,E]of _)xe(d,h,E);return t.hook?P(t.hook,[d],null):d};if(n===void 0&&o(),i>=s)throw mt("Expecting value",r,i);const f=l(0);if(n!==void 0)return[f,BigInt(i)];if(o(),i<s)throw mt("Extra data",r,i);return f}function jc(e,t){let n='"';for(const r of e){const s=r.codePointAt(0);if(r==='"')n+='\\"';else if(r==="\\")n+="\\\\";else if(s<32)n+={8:"\\b",9:"\\t",10:"\\n",12:"\\f",13:"\\r"}[s]||"\\u"+s.toString(16).padStart(4,"0");else if(t&&s>126)if(s>65535){const i=s-65536;n+="\\u"+(55296+(i>>10)).toString(16)+"\\u"+(56320+(i&1023)).toString(16)}else n+="\\u"+s.toString(16).padStart(4,"0");else n+=r}return n+'"'}function Vc(e,t){const n=new Set,r=i=>{if(Number.isFinite(i))return Dn(i);if(!t.allowNan)throw c("ValueError",`Out of range float values are not JSON compliant: ${Dn(i)}`);return Number.isNaN(i)?"NaN":i>0?"Infinity":"-Infinity"},s=(i,o)=>{if(Se(),i=se(i),i==null)return"null";if(i===!0)return"true";if(i===!1)return"false";if(typeof i=="string")return jc(i,t.ascii);if(typeof i=="bigint")return Xr(i);if(typeof i=="number")return r(i);if(Array.isArray(i)||i instanceof x){const a=Array.isArray(i)?i:i.items;if(!a.length)return"[]";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const l=a.map(f=>s(f,o+1));if(n.delete(i),t.indent===null)return"["+l.join(t.itemSep)+"]";const u=`
`+t.indent.repeat(o+1);return"["+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"]"}if(i instanceof M){if(!i.m.size)return"{}";if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);let a=[...i.m.values()];if(t.sortKeys){const f=a.map(_=>_[0]);oo(f,null,!1),a=f.map(_=>[_,ht(i,_)])}const l=[];for(const[f,_]of a){const d=se(f);let h;if(typeof d=="string")h=d;else if(d===!0)h="true";else if(d===!1)h="false";else if(d===null)h="null";else if(typeof d=="bigint")h=Xr(d);else if(typeof d=="number")h=r(d);else{if(t.skipKeys)continue;throw c("TypeError",`keys must be str, int, float, bool or None, not ${k(d)}`)}l.push(jc(h,t.ascii)+t.keySep+s(_,o+1))}if(n.delete(i),t.indent===null)return"{"+l.join(t.itemSep)+"}";const u=`
`+t.indent.repeat(o+1);return"{"+u+l.join(t.itemSep+u)+`
`+t.indent.repeat(o)+"}"}if(t.dflt!==null){if(n.has(i))throw c("ValueError","Circular reference detected");n.add(i);const a=s(P(t.dflt,[i],null),o);return n.delete(i),a}throw Uc(i)};return s(e,0)}const Uc=e=>c("TypeError",`Object of type ${Ne(e).name} is not JSON serializable`);function Wc(e){const t=Br("JSONEncoder.__init__",e,["skipkeys","ensure_ascii","check_circular","allow_nan","indent","separators","default","sort_keys"]);let n=t.indent===void 0||t.indent===null?null:typeof t.indent=="string"?t.indent:" ".repeat(Math.max(0,he(t.indent))),r=n===null?", ":",",s=": ";if(t.separators!==void 0&&t.separators!==null){const i=ee(t.separators);r=Me(i[0],"separator"),s=Me(i[1],"separator")}return{indent:n,itemSep:r,keySep:s,skipKeys:t.skipkeys!==void 0&&W(t.skipkeys),ascii:t.ensure_ascii===void 0||W(t.ensure_ascii),allowNan:t.allow_nan===void 0||W(t.allow_nan),dflt:t.default===void 0?null:t.default,sortKeys:t.sort_keys!==void 0&&W(t.sort_keys)}}function Gc(e){const t=Br("JSONDecoder.__init__",e,["object_hook","parse_float","parse_int","parse_constant","object_pairs_hook","strict"]),n=r=>t[r]===void 0?null:t[r];return{hook:n("object_hook"),parseFloat:n("parse_float"),parseInt:n("parse_int"),parseConstant:n("parse_constant"),pairsHook:n("object_pairs_hook")}}Ze("json",e=>{mt("","",0),e.JSONDecodeError=Mn,e.JSONEncoder=st("JSONEncoder","json.encoder",{__init__:(a,l)=>(t("JSONEncoder",a),a[0].opts=Wc(l),null),default:Y("JSONEncoder.default(self, o)",a=>{throw Uc(a[1])}),encode:Y("JSONEncoder.encode(self, o)",a=>Vc(a[1],{...a[0].opts,dflt:a[0].opts.dflt||He(a[0],"default")})),iterencode:Y("JSONEncoder.iterencode(self, o)",a=>Da([Ie(a[0],"encode",[a[1]],null)]))}),e.JSONDecoder=st("JSONDecoder","json.decoder",{__init__:(a,l)=>(t("JSONDecoder",a),a[0].opts=Gc(l),null),decode:Y("JSONDecoder.decode(self, s)",a=>ql(o(a[1]),a[0].opts)),raw_decode:Y("JSONDecoder.raw_decode(self, s, idx=)",a=>new x(ql(o(a[1]),a[0].opts,a[2]===void 0?0:he(a[2]))))});const t=(a,l)=>{if(l.length>1)throw c("TypeError",`${a}.__init__() takes 1 positional argument but ${l.length} were given`)},n=(a,l)=>{const u=Y(a,d=>d),f={},_={};for(const d in l||{})(new RegExp(`\\b${d}\\b`).test(a)?f:_)[d]=l[d];return[d=>u(d,f),_]},r=(a,l,u,f)=>{const _=a.cls;return delete a.cls,_==null?f(a):Ie(P(_,[],a),l,[u],null)},s=(a,l)=>r(l,"encode",a,u=>Vc(a,Wc(u))),i=(a,l)=>(a=o(a),r(l,"decode",a,u=>ql(a,Gc(u))));$(e,"dumps",(a,l)=>{const[u,f]=n("dumps(obj)",l);return s(u(a)[0],f)}),$(e,"dump",(a,l)=>{const[u,f]=n("dump(obj, fp)",l),[_,d]=u(a);return Ie(d,"write",[s(_,f)],null),null});const o=a=>typeof a=="string"?a:a instanceof O?ei(a.a,"utf-8"):(()=>{throw c("TypeError",`the JSON object must be str, bytes or bytearray, not ${k(a)}`)})();$(e,"loads",(a,l)=>{const[u,f]=n("loads(s)",l);return i(u(a)[0],f)}),$(e,"load",(a,l)=>{const[u,f]=n("load(fp)",l);return i(Ie(u(a)[0],"read",[],null),f)})});function am(e){if(e===null||typeof e!="object"||e instanceof K||e instanceof ve||e instanceof Ee||e instanceof Xe)return e;if(e.cls){const n=q(e.cls,"__copy__");if(n!==void 0)return j(n,e,[])}if(e instanceof x&&!e.cls||e instanceof U&&e.frozen&&!e.cls||e instanceof O&&!e.mut||e instanceof Ae||e instanceof L||e instanceof Zr||e instanceof $e)return e;let t;if(Array.isArray(e))t=e.slice(),e.cls&&(t.cls=e.cls);else if(e instanceof M)t=bn(e),e.cls&&(t.cls=e.cls,e.factory!==void 0&&(t.factory=e.factory));else if(e instanceof U)t=Dt(e,e.frozen),e.cls&&(t.cls=e.cls);else if(e instanceof O)t=new O(e.a.slice(),!0);else if(e instanceof x)t=new x(e.items.slice()),t.cls=e.cls;else if(e instanceof fe){if(e.q)return t=Ie(e,"copy",[],null),t;t=e instanceof be?Kc(e):new fe(e.cls);for(const n of Object.keys(e))n!=="cls"&&n!=="d"&&(t[n]=e[n]);e.args&&(t.args=e.args)}else return e;if(e.d){t.d=new ne;for(const n in e.d)t.d[n]=e.d[n]}return t}function Kc(e){const t=q(e.cls,"__new__");return t===void 0?new be(e.cls,e.v):P(t instanceof Tt?t.f:t,[e.cls,e.v],null)}function Cn(e,t){if(e===null||typeof e!="object"||e instanceof K||e instanceof ve||e instanceof Ee||e instanceof Xe||e instanceof Ae||e instanceof L||e instanceof Zr||e instanceof O&&!e.mut)return e;const n=t.get(e);if(n!==void 0)return n;if(Se(),e.cls){const s=q(e.cls,"__deepcopy__");if(s!==void 0){const i=new M;i.memo=t;const o=j(s,e,[i]);return t.set(e,o),o}}let r;if(Array.isArray(e)){r=[],e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of e)r.push(Cn(s,t))}else if(e instanceof x){const s=e.items.map(i=>Cn(i,t));if(!e.cls&&s.every((i,o)=>i===e.items[o]))return t.set(e,e),e;r=new x(s),r.cls=e.cls}else if(e instanceof M){r=new M,e.cls&&(r.cls=e.cls,e.factory!==void 0&&(r.factory=e.factory)),t.set(e,r);for(const s of e.m.values())xe(r,Cn(s[0],t),Cn(s[1],t))}else if(e instanceof U){r=new U(e.frozen),e.cls&&(r.cls=e.cls),t.set(e,r);for(const s of Di(e))En(r,Cn(s,t))}else if(e instanceof O)r=new O(e.a.slice(),!0);else if(e instanceof fe){if(e.q){r=P(e.cls,[[],e.q.maxlen===null?null:BigInt(e.q.maxlen)],null),t.set(e,r);for(const s of Ue(e.q))bs(r.q,Cn(s,t));return r}r=e instanceof be?Kc(e):new fe(e.cls),t.set(e,r);for(const s of Object.keys(e))s!=="cls"&&s!=="d"&&(r[s]=e[s]);e.args&&(r.args=Cn(e.args,t))}else return e;if(t.set(e,r),e.d){r.d=new ne;for(const s in e.d)r.d[s]=Cn(e.d[s],t)}return r}Ze("copy",e=>{$(e,"copy",Y("copy(x)",t=>am(t[0]))),$(e,"deepcopy",Y("deepcopy(x, memo=, _nil=)",t=>Cn(t[0],t[1]instanceof M&&t[1].memo?t[1].memo:new Map))),$(e,"replace",(t,n)=>Ie(t[0],"__replace__",t.slice(1),n)),e.Error=m.Exception}),Ze("keyword",e=>{e.kwlist=No.slice(),e.softkwlist=Mc.slice(),$(e,"iskeyword",t=>No.includes(t[0])),$(e,"issoftkeyword",t=>Mc.includes(t[0]))}),Ze("io",e=>{e.StringIO=go("StringIO","_io",!1),e.BytesIO=go("BytesIO","_io",!0),e.TextIOWrapper=mo,e.UnsupportedOperation=m.UnsupportedOperation,e.SEEK_SET=0n,e.SEEK_CUR=1n,e.SEEK_END=2n,$(e,"open",(t,n)=>P(Je.open,t,n))}),Ze("os.path",e=>{$(e,"join",t=>{if(!t.length)throw c("TypeError","join() missing 1 required positional argument: 'path'");return t.forEach((n,r)=>{if(typeof se(n)!="string")throw c("TypeError",r?`join() argument must be str, bytes, or os.PathLike object, not '${k(n)}'`:`expected str, bytes or os.PathLike object, not ${k(n)}`)}),t.map(n=>ue(n)).reduce((n,r)=>r.startsWith("/")?r:n===""||n.endsWith("/")?n+r:n+"/"+r)}),$(e,"exists",Y("exists(path)",t=>b.files.has(ue(t[0])))),$(e,"isfile",Y("isfile(path)",t=>b.files.has(ue(t[0])))),$(e,"isdir",Y("isdir(s)",t=>ue(t[0])==="/"||ue(t[0])===".")),$(e,"basename",Y("basename(p)",t=>ue(t[0]).slice(ue(t[0]).lastIndexOf("/")+1))),$(e,"dirname",Y("dirname(p)",t=>{const n=ue(t[0]),r=n.lastIndexOf("/");return r<0?"":n.slice(0,r)||"/"})),$(e,"split",Y("split(p)",t=>{const n=ue(t[0]),r=n.lastIndexOf("/");return new x([r<0?"":n.slice(0,r)||"/",n.slice(r+1)])})),$(e,"splitext",Y("splitext(p)",t=>{const n=ue(t[0]),r=/^(.*?)(\.[^./]*)?$/.exec(n);return new x([r[1]&&!r[2]?n:r[1],r[2]||""])})),$(e,"abspath",Y("abspath(path)",t=>ue(t[0]).startsWith("/")?ue(t[0]):"/"+ue(t[0]))),e.sep="/"}),Ze("os",e=>{e.path=b.modules["os.path"]||(b.modules["os.path"]=new Xe("os.path",ys["os.path"]())),e.environ=new M,e.sep="/",e.linesep=`
`,e.name="posix",e.curdir=".",e.pardir="..",e.devnull="/dev/null",$(e,"getenv",Y("getenv(key, default=)",t=>t[1]===void 0?null:t[1])),$(e,"getcwd",()=>"/"),$(e,"listdir",()=>[...b.files.keys()]),$(e,"cpu_count",()=>1n),$(e,"getpid",()=>4242n),$(e,"urandom",t=>new O(Array.from({length:he(t[0])},()=>Math.floor(Math.random()*256)),!1)),$(e,"remove",t=>{if(!b.files.delete(ue(t[0])))throw c("FileNotFoundError",`[Errno 2] No such file or directory: ${at(ue(t[0]))}`);return null}),$(e,"_exit",t=>co(t))});const Fl=st("TypeAliasType","typing",{__repr__:e=>e[0].name,__getitem__:e=>new ft(e[0],e[1]instanceof x?e[1].items:[e[1]]),__or__:e=>new Mt([e[0],e[1]]),__ror__:e=>new Mt([e[1],e[0]]),__call__:()=>{throw c("TypeError","'typing.TypeAliasType' object is not callable")},__value__:Le("__value__",e=>e.value===void 0?e.value=e.thunk():e.value),__type_params__:Le("__type_params__",e=>e.tparams),__parameters__:Le("__parameters__",e=>e.tparams)});Fl.final=!0;function lm(e,t,n){const r=Xt(Fl,{name:e,thunk:t,tparams:n,value:void 0});return r.d.__name__=e,r.d.__qualname__=e,r.d.__module__=b.globals.__name__!==void 0?b.globals.__name__:"__main__",r}function Dl(e,t,n){const r=mn("typing",n).attrs.TypeVar,s=Ut(new ne,t,!1,null),i=[];for(const o of e){const a=P(r,[o.name],null);a.d.__infer_variance__=!0,s.vars[o.name]=a,i.push(a)}for(let o=0;o<e.length;o++){const a=e[o],l=i[o];if(a.bound){let u;try{u=v(a.bound,s)}catch(f){if(!(f instanceof le))throw f;continue}u instanceof x?l.d.__constraints__=u:l.d.__bound__=u}if(a.dflt)try{l.d.__default__=v(a.dflt,s)}catch(u){if(!(u instanceof le))throw u}}return s.tparams=new x(i),s}const Rl=st("SimpleNamespace","types",{__init__:(e,t)=>{if(N("SimpleNamespace",e,1,2),e.length>1){const n=new M;vt(n,e[1]);for(const r of n.m.values())e[0].d[ue(r[0])]=r[1]}if(t)for(const n in t)e[0].d[n]=t[n];return null},__repr__:e=>jt(e[0],`${e[0].cls===Rl?"namespace":e[0].cls.name}(`,")",()=>Object.keys(e[0].d).map(t=>`${t}=${Z(e[0].d[t])}`).join(", ")),__eq__:e=>e[1]instanceof fe&&ge(e[1].cls,Rl)?si(fs(e[0].d),fs(e[1].d)):ie});Ze("types",e=>{Object.assign(e,{SimpleNamespace:Rl,FunctionType:m.function,LambdaType:m.function,BuiltinFunctionType:m.builtin_function_or_method,MethodType:m.method,GeneratorType:m.generator,CoroutineType:m.coroutine,ModuleType:m.module,NoneType:m.NoneType,GenericAlias:m.GenericAlias,UnionType:m.UnionType,EllipsisType:m.ellipsis,NotImplementedType:m.NotImplementedType,MappingProxyType:m.mappingproxy,CodeType:Ro("code")})});function hi(e,t){const n=new Ee(e,()=>{throw c("TypeError",`Cannot instantiate typing.${e}`)});return n.getitem=t||(r=>new ft(n,r instanceof x?r.items:[r])),n.repr=()=>"typing."+e,n}Ze("typing",e=>{const t={List:m.list,Dict:m.dict,Set:m.set,FrozenSet:m.frozenset,Tuple:m.tuple,Type:m.type,Text:m.str};Object.assign(e,t);const n=mn("_collections",b.line).attrs,r=$l();Object.assign(e,{Deque:n.deque,DefaultDict:n.defaultdict,OrderedDict:n.OrderedDict,Counter:null,ChainMap:null});for(const f of["Iterable","Iterator","Generator","Sequence","MutableSequence","Mapping","MutableMapping","Set","MutableSet","Callable","Hashable","Sized","Container","Collection","Reversible","Awaitable","Coroutine","AsyncIterable","AsyncIterator","AsyncGenerator","KeysView","ItemsView","ValuesView","MappingView"])e[f]=r[f];e.AbstractSet=r.Set;const s=st("Any","typing",{});s.subhook=()=>!0,e.Any=s,e.Optional=hi("Optional",f=>new Mt([f,null])),e.Union=hi("Union",f=>new Mt(f instanceof x?f.items:[f]));for(const f of["Literal","Final","ClassVar","Annotated","Concatenate","Required","NotRequired","ReadOnly","Unpack","TypeGuard","TypeIs"])e[f]=hi(f);for(const f of["NoReturn","Never","Self","LiteralString","TypeAlias"])e[f]=hi(f);e.TYPE_CHECKING=!1,e.AnyStr=hi("AnyStr"),$(e,"cast",Y("cast(typ, val)",f=>f[1])),$(e,"overload",f=>f[0]),$(e,"final",f=>f[0]),$(e,"override",f=>f[0]),$(e,"no_type_check",f=>f[0]),$(e,"runtime_checkable",f=>f[0]),$(e,"assert_never",f=>{throw c("AssertionError",`Expected code to be unreachable, but got: ${Z(f[0])}`)}),$(e,"assert_type",f=>f[0]),$(e,"reveal_type",f=>(b.errOut.push(`Runtime type is ${at(Ne(f[0]).name)}
`),f[0])),$(e,"get_type_hints",Y("get_type_hints(obj, globalns=, localns=, include_extras=)",f=>f[0]instanceof K?xu(f[0]):new M)),$(e,"get_origin",f=>f[0]instanceof ft?f[0].origin:null),$(e,"get_args",f=>new x(f[0]instanceof ft||f[0]instanceof Mt?f[0].args:[]));const i=st("TypeVar","typing",{__init__:(f,_)=>(f[0].d.__name__=f[1],f[0].d.__constraints__=new x(f.slice(2)),f[0].d.__bound__=_&&_.bound!==void 0?_.bound:null,null),__repr__:f=>(f[0].d.__infer_variance__===!0?"":"~")+ue(f[0].d.__name__)});e.TypeAliasType=Fl,e.TypeVar=i,e.ParamSpec=i,e.TypeVarTuple=i,$(e,"NewType",Y("NewType(name, tp)",f=>{const _=Me(f[0],"name"),d=f[1],h=new Ee(_,E=>E[0]);return h.d=new ne,h.d.__supertype__=d,h}));const o=st("Generic","typing",{});o.onSubclass=f=>{f.generic=!0},o.d.__class_getitem__=new We(de("__class_getitem__",f=>{const _=new ft(f[0],f[1]instanceof x?f[1].items:[f[1]]);return _.mroEntry=f[0],_})),e.Generic=o;const a=st("Protocol","typing",{});a.onSubclass=f=>{f.generic=!0},a.d.__class_getitem__=o.d.__class_getitem__,e.Protocol=a;const l=new K("NamedTuple",[m.tuple]);l.mro=Ht(l),l.layout="tuple",l.user=!0,l.module="typing",l.onSubclass=f=>{const _=f.ann||[],d=_.map(p=>p.name),h=[];for(const p of d)if(f.d[p]!==void 0&&!(f.d[p]instanceof bt))h.push(f.d[p]);else if(h.length)throw c("TypeError",`Non-default namedtuple field ${p} cannot follow default field${h.length>1?"s":""} ${d.slice(0,d.indexOf(p)).filter(g=>f.d[g]!==void 0).join(", ")}`);const E=Io(f.name,d,h,f.module,!1);for(const p in E.d)(f.d[p]===void 0||d.includes(p))&&(f.d[p]=E.d[p]);f.bases=[m.tuple],f.mro=Ht(f),f.slots=new Set},e.NamedTuple=l,l.fast=(f,_)=>{const d=Me(f[0],"typename"),h=f.length>1?ee(f[1]).map(E=>ue(ee(E)[0])):_?Object.keys(_):[];return Io(d,h,[],b.globals.__name__||"__main__",!1)};const u=new K("TypedDict",[m.dict]);u.mro=Ht(u),u.layout="dict",u.user=!0,u.module="typing",u.onSubclass=f=>{f.fast=(_,d)=>{const h=new M;return Mr(h,_,d||H,f.name),h},f.bases=[m.dict],f.mro=Ht(f)},u.fast=f=>{const _=new K(Me(f[0],"typename"),[m.dict]);return _.mro=Ht(_),_.layout="dict",_.user=!0,u.onSubclass(_),_},e.TypedDict=u}),et.collections=String.raw`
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
`,et.statistics=String.raw`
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
import _numtext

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
            return _numtext.layout(p, self._sign, 'NaN' if self._special == 'n' else 'Infinity', '', tail)
        n, e, rounding = self._int, self._exp + 2 * (t == '%'), getcontext().rounding
        if prec is not None and kind in 'f%':
            n, e = _round_int(n, -prec - e, rounding, self._sign), -prec
        elif prec is not None and n:
            figures = prec + 1 if kind == 'e' else max(prec, 1)
            drop = len(str(n)) - figures
            if drop > 0 or kind == 'e':
                n, e = _round_int(n, drop, rounding, self._sign), e + drop
                if len(str(n)) > figures: # like 9.99 rounded to 10.0
                    n, e = n // 10, e + 1
        if not n and e > 0 and kind in 'f%':
            e = 0
        digits = str(n)
        left = e + len(digits) # digits before the point
        if kind in 'f%' or (kind == 'g' and e <= 0 and left > -6):
            dot = left
        else:
            dot = 1 if kind == 'g' or n or prec is None else 1 - prec
        if kind == 'e' or left != dot:
            tail = f'{"e" if t in ("e", "g", "n") else "E"}{left - dot:+d}'
        digits += '0' * (dot - len(digits))
        whole, part = (digits[:dot], digits[dot:]) if dot > 0 else ('0', '0' * -dot + digits)
        return _numtext.layout(p, self._sign and (n or not p[3]), whole, part, tail)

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

    @property
    def real(self):
        return self

    @property
    def imag(self):
        return Decimal(0)

    def conjugate(self):
        return self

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
`;class Yc extends Error{}class Hc{constructor(){this.n=0}}const fm=2e4,Ss=e=>e.k==="Num"||e.k==="Str"||e.k==="Const"||e.k==="Imag"||e.k==="Bytes"||e.k==="Unary"&&e.op==="-"&&e.e.k==="Num"||(e.k==="List"||e.k==="Tuple"||e.k==="Set")&&!e.st&&e.items.length<12&&e.items.every(Ss)||e.k==="Dict"&&e.keys.length<12&&e.keys.every((t,n)=>t!==null&&Ss(t)&&Ss(e.vals[n]));function um(e){const t=new Set,n=(r,s)=>{if(!(r===null||typeof r!="object"||t.has(r))){if(Array.isArray(r)){for(const i of r)n(i,s);return}if(t.add(r),typeof r.k=="string"){if(r.dbg=1,s&&(r.nb=1),r.k==="Comp"){r.gens.forEach((i,o)=>{n(i.target,!0),n(i.iter,s||o>0),n(i.ifs,!0)}),n(r.elt,!0),r.value&&n(r.value,!0);return}if(r.k==="Lambda"){n(r.params,s),n(r.body,!0),n(r.lbody,!0);return}}for(const i in r)i!=="scope"&&n(r[i],s)}};n(e,!1)}function Gr(e,t,n){return As(e,{n:t,fp:n?new Set:null,open:[]})}function As(e,t){if(t.n<=0)return"…";const n=t.n,r=Array.isArray(e)||e instanceof x||e instanceof M;let s;if(r){if(t.open.includes(e))return Array.isArray(e)?"[...]":e instanceof M?"{...}":"(...)";t.open.push(e)}if(e==null)s="None";else if(typeof e=="string")if(e.length>t.n+8){const i=Z(e.slice(0,Math.max(4,t.n)));s=i.slice(0,-1)+"…"+i.slice(-1)}else s=Z(e);else if(typeof e!="object")s=Z(e),s.length>60&&typeof e=="bigint"&&(s=s.slice(0,24)+"…"+s.slice(-8));else if(Array.isArray(e))s=Bl("[","]",e,t);else if(e instanceof x)s=Bl("(",e.items.length===1?",)":")",e.items,t);else if(e instanceof U){const i=Di(e);s=i.length?(e.frozen?"frozenset(":"")+Bl("{","}",i,t)+(e.frozen?")":""):e.frozen?"frozenset()":"set()"}else if(e instanceof M){let i="{",o=!0;for(const[a,l]of e.m.values()){if(t.n<=0){i+=", …";break}i+=(o?"":", ")+As(a,t)+": "+As(l,t),t.n-=4,o=!1}s=i+"}"}else Ll(e)?s=`${e.cls.name}.${e.d._name_}`:e instanceof be?s=`${e.cls.name}(${As(e.v,t)})`:e instanceof fe?s=e.cls.user?t.fp?cm(e,t):`<${e.cls.name} object>`:_m(e):e instanceof ve?s=`<function ${e.name}>`:e instanceof K?s=`<class '${e.name}'>`:e instanceof Xe?s=`<module '${e.name}'>`:e instanceof Ee||e instanceof tn?s=`<built-in function ${e.name}>`:e instanceof it?s=`<bound method ${e.f&&e.f.name?e.f.name:""}>`:e instanceof Ae||e instanceof L||e instanceof $e||e instanceof O?(s=Z(e),s.length>t.n+8&&(s=s.slice(0,Math.max(8,t.n))+"…")):s=`<${Ne(e).name} object>`;return r&&t.open.pop(),t.n=n-s.length,s}const Ll=e=>e instanceof fe&&!!e.d&&e.d.__objclass__===e.cls&&typeof e.d._name_=="string";function Bl(e,t,n,r){let s=e;for(let i=0;i<n.length;i++){if(r.n<=0){s+=(i?", ":"")+"…";break}s+=(i?", ":"")+As(n[i],r),r.n-=2}return s+t}function cm(e,t){if(!e.d||t.fp.has(e))return`<${e.cls.name} object>`;t.fp.add(e);let n=`<${e.cls.name}`;for(const r in e.d){if(t.n<=0){n+=" …";break}n+=" "+r+"="+As(e.d[r],t),t.n-=r.length+2}return n+">"}let Oo=e=>e();function _m(e){try{return Oo(()=>Z(e))}catch{return`<${Ne(e).name} object>`}}const dm=e=>e===null||typeof e!="object"||Array.isArray(e)||e instanceof x||e instanceof M||e instanceof U||e instanceof Ae||e instanceof L||e instanceof O||e instanceof $e||e instanceof fe;function Jc(e,t,n=[]){const r=Ne(e).name,s=Gr(e,90);let i=null,o=0;if(Array.isArray(e)||e instanceof x){const l=Array.isArray(e)?e:e.items;o=l.length,i=l.slice(0,40).map((u,f)=>[String(f),u])}else if(e instanceof U){const l=Di(e);o=l.length,i=l.slice(0,40).map(u=>["",u])}else if(e instanceof M){o=e.m.size,i=[];for(const[l,u]of e.m.values()){if(i.length>=40)break;i.push([Gr(l,30),u])}}else e instanceof fe&&e.cls.user&&e.d&&(i=Object.keys(e.d).filter(l=>!Ll(e)||l[0]!=="_").slice(0,40).map(l=>[l,e.d[l]]),Ll(e)&&i.unshift(["name",e.d._name_],["value",e.d._value_]),o=-1);const a={t:r,r:s};return i&&o>=0&&(a.n=o),i&&i.length&&t.n>0&&!n.includes(e)&&(t.n-=i.length,n.push(e),a.c=i.map(([l,u])=>[l,Jc(u,t,n)]),n.pop()),a}function pm(e){if(e==null)return!1;switch(typeof e){case"boolean":return e;case"bigint":return e!==0n;case"number":return e!==0;case"string":return e.length>0}if(Array.isArray(e)&&!e.cls)return e.length>0;if(e instanceof x&&!e.cls)return e.items.length>0;if(e instanceof M&&!e.cls)return e.m.size>0}function mm(e,t,n={}){const r=yl(e);um(r);const s=Ff(String(e)),i=[0];for(let w=0;w<s.length;w++)s[w]===`
`&&i.push(w+1);const o=w=>{let S=0,A=i.length-1;for(;S<A;){const D=S+A+1>>1;i[D]<=w?S=D:A=D-1}return S+1},a=w=>w.replace(/\s*\n\s*/g," "),l=w=>a(s.slice(w.p,w.q)),u=(w,S=70)=>w.length>S?w.slice(0,S-1)+"…":w,f=n.maxSteps||fm,_=bc(t,{maxSteps:n.maxRunSteps||12e6,maxMs:n.maxMs||2500}),d=[],h=[];let E=0,p=1,g=null,y=0;const I=w=>{if(w.dbgB)return w.dbgB;let S=w.line||0;const A=new Set,D=R=>{if(!(R===null||typeof R!="object"||A.has(R))){if(A.add(R),Array.isArray(R)){R.forEach(D);return}typeof R.k=="string"&&(R.line>S&&(S=R.line),R.q!==void 0&&R.q>0&&(S=Math.max(S,o(R.q-1))));for(const Q in R)Q!=="scope"&&D(R[Q])}};return D(w),w.dbgB=S},C=w=>w&&w.length?[w[0].line,Math.max(...w.map(I))]:null;function B(w,S,A){const D=w.qualname.includes(".")&&!w.qualname.includes("<locals>")&&S.length&&S[0]instanceof fe,R=(D?S.slice(1):S).map(G=>Gr(G,24));if(A)for(const G in A)R.push(G+"="+Gr(A[G],24));const Q=w.P,V=[...Q.args.map(G=>G.name),...Q.vararg?[Q.vararg]:[],...Q.kwonly.map(G=>G.name),...Q.kwarg?[Q.kwarg]:[]];return{id:p++,f:w,env:null,t:u(`${D?w.qualname:w.name}(${R.join(", ")})`,64),a:w.node.line,b:I(w.node),ln:w.node.line,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!0,params:V}}const F={id:0,f:null,env:null,t:"",a:0,b:0,ln:0,box:null,bs:null,sk:null,skN:0,vc:new Map,vs:[],snap:null,fresh:!1};h.push(F);const Ce=w=>w===null||typeof w!="object";function Qt(w){const S=w===F?_.globals:w.env&&w.env.vars;if(!S)return w.vs;const A=[];let D=!0,R=0;for(const Q in S){if(w===F&&Q.startsWith("__")&&Q.endsWith("__"))continue;const V=S[Q];if(V===void 0)continue;let G=w.vc.get(Q);if(!G||G.v!==V||!Ce(V)){const vn=Ce(V)?null:Gr(V,3e3,!0);!G||(Ce(V)?G.v!==V:G.fp!==vn||Ne(G.v)!==Ne(V))?(G={v:V,fp:vn,view:Jc(V,{n:200})},w.vc.set(Q,G)):(G.v=V,G.fp=vn)}const Ve=w.vs[R];(!Ve||Ve[0]!==Q||Ve[1]!==G.view)&&(D=!1),A.push(Ve&&Ve[0]===Q&&Ve[1]===G.view?Ve:[Q,G.view]),R++}return D&&A.length===w.vs.length?w.vs:w.vs=A}function zt(w,S){const A=S?Qt(w):w.vs,D=w.snap;return D&&D.ln===w.ln&&D.box===w.bs&&D.sk===w.sk&&D.v===A?D:w.snap={id:w.id,t:w.t,a:w.a,b:w.b,ln:w.ln,box:w.bs,sk:w.sk,v:A}}function Be(w,S){if(d.length>=f)throw new Yc;g=null;const A=h.length-1,D=d[d.length-1],R=h.map((V,G)=>zt(V,G===0||G>=A-1||V.vs.some(Ve=>Ve[1].c||Ve[1].n!==void 0))),Q=D&&D.fr.length===R.length&&R.every((V,G)=>V===D.fr[G]);d.push({k:w,fr:Q?D.fr:R,o:_.outLen,i:_.lineIdx,m:S})}function _r(w,S,A,D){const R=[...w.reps.keys()].filter(V=>V.p>=S&&V.q<=A).sort((V,G)=>V.p-G.p);let Q=S;for(const V of R)V.p<Q||(V.p>Q&&D.push([a(s.slice(Q,V.p)),0]),D.push([w.reps.get(V),w.hot.has(V)?2:1]),Q=V.q);return Q<A&&D.push([a(s.slice(Q,A)),0]),D}function Mo(w){const S=w.root;if(w.reps.has(S))return[[w.reps.get(S),w.hot.has(S)?2:1]];if(!w.aug)return _r(w,S.p,S.q,[]);const A=_r(w,S.l.p,S.l.q,[]);return A.push([` ${w.aug} `,0]),_r(w,S.r.p,S.r.q,A)}const gi=(w,S)=>w.reps.has(S)?w.reps.get(S):S===w.root&&w.aug?Mo(w).map(A=>A[0]).join(""):_r(w,S.p,S.q,[]).map(A=>A[0]).join(""),Pl=(w,S)=>{w.bs={p:S.root.p,q:S.root.q,seg:Mo(S)}};function zl(w,S,A,D,R){const Q=A===S.root,V=w.cur;for(const Pe of S.reps.keys())if(Pe!==A&&Pe.p<=A.p&&A.q<=Pe.q)return;if(Q&&V.k==="Expr"&&D===null&&A.k==="Call"){const Pe=d.length?d[d.length-1].o:0,Hr=_.outLen>Pe?_.out.join("").slice(Pe):null;Be("e",[R?["eRetNone",R]:Hr!==null?["ePrint",u(Hr.replace(/\n$/,""),80)]:["eDone",u(gi(S,A))]]);return}if(!dm(D)||!Q&&A.k==="Name"&&D instanceof fe&&D.cls.user)return;const G=Gr(D,60),Ve=u(gi(S,A));if(G===l(A)||G===Ve)return;const vn=A.k==="Call"&&A.args.length===1&&!A.args[0].star?gi(S,A.args[0].e):"";if(A.k==="Name"&&!Q&&S.names&&d.length-1===S.namesAt){S.reps.set(A,G),S.hot.add(A),S.names.push(A.id),Pl(w,S);const Pe=d[d.length-1].m;Pe[0]=["eNames",S.names.slice()],d.pop(),Be("e",Pe);return}for(const Pe of[...S.reps.keys()])Pe.p>=A.p&&Pe.q<=A.q&&S.reps.delete(Pe);S.reps.set(A,G),S.hot=new Set([A]),Pl(w,S);let Yr;if(A.k==="Name")Yr=["eNames",[A.id]];else if(A.k==="Call"){const Pe=A.fn.k==="Name"?A.fn.id:"";R?Yr=["eRet",R,G]:Pe==="input"?Yr=["eInput",G]:(Pe==="int"||Pe==="float")&&/^['"]/.test(vn)?Yr=["eConv",Ve,G,Pe]:Yr=["eGives",Ve,G]}else Yr=["eIs",Ve,G];const bi=[Yr];if(Q){const Pe=S.dec;if(Pe){const Hr=pm(D);Hr!==void 0&&(bi[0]=[Pe.kind==="while"?"eWhile":"eIf",Ve,G,Hr,Pe.kind,Hr?"":Pe.next,Pe.round||0],w.sk=Hr?Pe.yes:Pe.no,w.skN=1,Pl(w,S))}else S.aug?bi[0]=["eAug",Ve,G,l(S.root.l)]:V.k==="Assign"?bi.push(["toVar",V.targets.map(l).join(" = ")]):V.k==="Return"&&bi.push(["retVal",G])}Be("e",bi),S.names=A.k==="Name"&&!Q?[A.id]:null,S.namesAt=d.length-1}function $s(w,S,A,D,R){w.cur=S,w.ln=S.line,w.sk&&(w.skN>0?w.skN--:w.sk=null),w.box=D&&!Ss(D)&&D.p!==void 0?{root:D,aug:"",reps:new Map,hot:new Set,dec:R||null,names:null,namesAt:-1,outAt:_.outLen}:null,w.bs=null;const Q=[A];w.fresh&&(w.fresh=!1,Q.unshift(["call",w.t,w.params])),Be("s",Q)}const yi={},hm=w=>w.k==="Name"||w.k==="Num"||w.k==="Str"||w.k==="Unary"&&w.e.k==="Num";function Zc(w,S){E++;try{if(w.k==="Name")return $r(w,S);if(w.k==="Attr"&&w.obj.k==="Name"){const A=$r(w.obj,S);return A instanceof fe&&A.cls.user&&A.d&&A.d[w.name]!==void 0&&!A.cls.ga?A.d[w.name]:yi}if(w.k==="Index"&&w.obj.k==="Name"&&w.idx.k!=="Slice"&&hm(w.idx)){const A=$r(w.obj,S);if((Array.isArray(A)||A instanceof M)&&!A.cls)return ke(A,wi(w.idx,S))}}catch(A){if(!Wt(A))throw A}finally{E--}return yi}const jl=w=>(w.k==="Tuple"||w.k==="List")&&!w.paren?w.items.map(jl).join(", "):l(w),gm=w=>w.k==="Call"&&w.fn.k==="Name"&&w.fn.id==="print";function ym(w,S,A){let D=null,R,Q=yi;switch(w.k){case"Expr":D=w.e,R=[gm(w.e)?"sPrint":"sExpr"];break;case"Assign":{D=w.value;const G=w.targets.map(jl).join(" = ");R=Ss(w.value)?["sAssignLit",G,l(w.value)]:["sAssign",G];break}case"AnnAssign":D=w.value,R=w.value?["sAssign",l(w.target)]:["sOther"];break;case"AugAssign":Q=Zc(w.target,S),D=Q!==yi&&w.target.p!==void 0?{k:"BinOp",op:w.op,l:w.target,r:w.value,p:w.target.p,q:w.value.q}:w.value,R=["sAug",l(w.target),w.op,l(w.value)];break;case"Return":D=w.value,R=w.value?["sReturn",u(l(w.value),50)]:["sReturnNone"];break;case"Def":R=["sDef",w.name];break;case"Class":R=["sClass",w.name];break;case"Import":R=["sImport",w.names.map(G=>G.name).join(", ")];break;case"ImportFrom":R=["sImport",w.mod];break;case"Break":R=["sBreak"];break;case"Continue":R=["sContinue"];break;case"Pass":R=["sPass"];break;case"Try":R=["sTry"];break;case"Raise":D=w.exc,R=["sRaise"];break;case"Assert":D=w.test,R=["sAssert"];break;case"Global":R=["sGlobal",w.names.join(", ")];break;case"Nonlocal":R=["sNonlocal",w.names.join(", ")];break;case"Match":D=w.subject,R=["sMatch"];break;default:R=["sOther"]}$s(A,w,R,D);const V=A.box;if(w.k==="AugAssign"&&V&&D!==w.value){V.aug=w.op,zl(A,V,w.target,Q);const G=Co(w,S);if(A.box===V){const Ve=Zc(w.target,S);Ve!==yi&&zl(A,V,V.root,Ve)}return G}return Co(w,S)}function Xc(w,S,A,D){Se(),b.line=w.line;const R=w.orelse,Q=R.length===1&&R[0].k==="If"&&R[0].line!==w.line&&/^\s*elif\b/.test(s.slice(i[R[0].line-1],i[R[0].line]||s.length)),V=C(w.body),G=R.length?[V?V[1]+1:w.line+1,Math.max(...R.map(I))]:null;return $s(A,w,[D==="elif"?"sElif":"sIf",u(l(w.test),60)],w.test,{kind:D,next:Q?"elif":R.length?"else":"",yes:G,no:V}),W(v(w.test,S))?pt(w.body,S):Q?Xc(R[0],S,A,"elif"):R.length?pt(R,S):0}function wm(w,S,A){const D=C(w.body);for(let R=1;Se(),b.line=w.line,$s(A,w,["sWhile",u(l(w.test),60),R],w.test,{kind:"while",next:"",yes:null,no:D,round:R}),!!W(v(w.test,S));R++){let Q=0;for(let V=0;V<w.body.length&&(Q=Ot(w.body[V],S))===0;V++);if(Q===Zn)return 0;if(Q===ot)return ot}return w.orelse.length?pt(w.orelse,S):0}function bm(w,S,A){Se(),b.line=w.line;const D=jl(w.target),R=new Hc;$s(A,w,["sFor0",u(l(w.iter),60)],w.iter);const Q=te(v(w.iter,S));let V=0;for(let G=Q();G!==T;G=Q()){V++,w.target.k==="Name"?_t(w.target,G,S):dt(w.target,G,S),$s(A,w,["sFor",D,Gr(G,40),V,R]);let Ve=0;for(let vn=0;vn<w.body.length&&(Ve=Ot(w.body[vn],S))===0;vn++);if(Ve===Zn)return 0;if(Ve===ot)return ot;Se()}return R.n=V,V||(A.sk=C(w.body),A.skN=2),$s(A,w,["sForEnd",V]),w.orelse.length?pt(w.orelse,S):0}function Em(w,S){let A=S.pyType||"Error",D=S.message||"";E++;try{A=Or(S).name,D=Ta(S)+Uf(S)}catch{}finally{E--}Be("x",[["raise",A,u(String(D),120)]])}const wi=v,Co=Ot,vo=Kt,Qc=Yt,xm=(w,S)=>{if(E||!w.dbg||w.nb)return wi(w,S);const A=h[h.length-1],D=A.box;if(!D||w.p===void 0||w.p<D.root.p||w.q>D.root.q)return wi(w,S);const R=y,Q=wi(w,S);if(A.box===D&&!Ss(w)){const V=g,G=w.k==="Call"&&V&&V.at>R&&V.v===Q&&(w.fn.k==="Name"?$r(w.fn,S)===V.f:w.fn.k!=="Attr"||w.fn.name===V.f.name)?V.f.name:"";zl(A,D,w,Q,G)}return Q},km=(w,S)=>{if(E||!w.dbg||!w.line)return Co(w,S);const A=h[h.length-1];A.f&&!A.env&&(A.env=S);try{return w.k==="If"?Xc(w,S,A,"if"):w.k==="While"?wm(w,S,A):w.k==="For"&&!w.isAsync?bm(w,S,A):ym(w,S,A)}catch(D){throw D instanceof le&&!D.dbgSeen&&(D.dbgSeen=!0,Em(A,D)),D}},Nm=(w,S,A)=>{const D=w.node;if(E||D.isGen||D.isAsync)return vo(w,S,A);if(!D.dbg||D.k==="Lambda"){E++;try{return vo(w,S,A)}finally{E--}}const R=B(w,S,A),Q=++y;h.push(R);let V=!1,G;try{return G=vo(w,S,A),V=!0,G}finally{h.pop(),V&&(g={f:w,v:G,at:Q})}},Im=(w,S,A)=>{E++;try{return Qc(w,S,A)}finally{E--}},Tm=b,Sm=Oo;b=_,Oo=w=>{E++;try{return w()}finally{E--}},v=xm,Ot=km,Kt=Nm,Yt=Im;let Kr="ok",dr=null;try{F.env=Ec(_),pt(r,F.env)}catch(w){w instanceof Yc?Kr="long":{status:Kr,error:dr}=xc(w,_)}finally{v=wi,Ot=Co,Kt=vo,Yt=Qc,b=Tm,Oo=Sm}h.length=1,F.box=null,F.bs=null,F.sk=null,dr&&dr.line&&(F.ln=dr.line);const Am=Kr==="ok"?["end"]:Kr==="long"?["cut",f]:Kr==="tle"?["tle"]:Kr==="ole"?["ole"]:["endErr",dr.type,u(String(dr.msg||""),120),dr.line||0];d.length=Math.min(d.length,f),_.steps=0;const $m=b;b=_;try{d.push({k:"end",fr:[zt(F,!0)],o:_.outLen,i:_.lineIdx,m:[Am]})}finally{b=$m}for(const w of d)for(const S of w.m)for(let A=1;A<S.length;A++)S[A]instanceof Hc&&(S[A]=S[A].n);return{status:Kr,error:dr,src:s,steps:d,stdout:_.out.join(""),lines:_.lines,ms:St()-_.t0}}return{compile:yl,execute:kc,run:Wp,debug:mm,tokenize:js,PyError:le,formatValue:sr,pyRepr:Z}})();typeof module<"u"&&module.exports&&(module.exports=PyMini),typeof WorkerGlobalScope<"u"&&(self.onmessage=le=>self.postMessage(PyMini.run(...le.data)));
