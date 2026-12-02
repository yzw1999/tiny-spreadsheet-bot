import{mkdirSync as m,readdirSync as l,readFileSync as r,writeFileSync as w}from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F1=Math.floor,T1=Math.trunc;const ie=v=>!!v&&typeof v=='object',BL={},R={d:{e:'#DIV/0!'},v:{e:'#VALUE!'},r:{e:'#REF!'},n:{e:'#NUM!'},a:{e:'#N/A'},m:{e:'#NAME?'},c:{e:'#CIRC!'}},N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const num=v=>{if(v===BL)return 0;if(ie(v))return v;if(N(v))return v;if(B(v))return v?1:0;const s=v.replace(/^ +| +$/g,''),t=s.match(/^([+-]?)(\d*\.?\d+)([eE][+-]?\d+)?%?$/);if(!t)return R.v;let n=+(t[1]+t[2]+(t[3]||''));return t[0].endsWith('%')?n/100:n};
const txt=v=>{if(v===BL)return'';if(ie(v))return v;if(S(v))return v;if(B(v))return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))};
const boo=v=>{if(v===BL)return false;if(ie(v))return v;if(B(v))return v;if(N(v))return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:R.v};
const ISF=x=>x[0]=='g'||x[0]=='r';
const IDS=(x,o=[])=>{if(x[0]=='r')o.push(x[1]*32+x[2]);else if(x[0]=='g')for(let q=x[1];q<=x[3];q++)for(let c=x[2];c<=x[4];c++)o.push(q*32+c);else if(x[0]=='f')for(const y of x[2])IDS(y,o);else if(x[0]=='c'){IDS(x[2],o);IDS(x[3],o)}else if(x[0]=='u')IDS(x[2],o);return o};
const SH=x=>x[0]=='r'?{r1:x[1],c1:x[2],r2:x[1],c2:x[2],h:1,w:1}:{r1:x[1],c1:x[2],r2:x[3],c2:x[4],h:x[3]-x[1]+1,w:x[4]-x[2]+1};
const cmo=(o,a,b)=>{if(a===BL||b===BL){const t=N(a)||N(b)?0:S(a)||S(b)?'':false;if(a===BL)a=t;if(b===BL)b=t}let lt,gt,eq;if(typeof a!=typeof b){const q=(B(a)?2:S(a)?1:0)-(B(b)?2:S(b)?1:0);lt=q<0;gt=q>0;eq=false}else{if(S(a)){a=a.toLowerCase();b=b.toLowerCase()}lt=a<b;gt=a>b;eq=a==b}return o=='='?eq:o=='<'?lt:o=='>'?gt:o=='<='?lt||eq:o=='<>'?!eq:gt||eq};
const LK=(v,t,vs)=>{let b=-1;for(let i=0;i<vs.length;i++){const x=vs[i];if(x===BL||ie(x)||typeof x!=typeof v)continue;if(t==0){if(cmo('=',x,v))return i+1}else if(t==1){if(cmo('>',x,v))break;if(cmo('<=',x,v))b=i+1}else{if(cmo('<',x,v))break;if(cmo('>=',x,v))b=i+1}}return b<0?R.a:b};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const P=s=>{const t=[];let k;const g=/("(?:[^"]|"")*"|\d+(?:\.\d+)?|\$?[A-Z]\$?\d+(?![\w.($])|[A-Za-z_][A-Za-z0-9_]*|<>|<=|>=|[-+*/^&=<>%(),:])/g;while(k=g.exec(s))t.push(k[1]);let p=0;const op=v=>t[p]==v?(p++,1):0;
function ex(m){let a=at();for(;;){const o=t[p],q=PR[o];if(!q||q<m)return a;p++;a=['c',o,a,ex(q+1)]}}
function at(){let a=u();while(t[p]=='%'){p++;a=['u','%',a]}return a}
function u(){if(op('-'))return['u','-',u()];if(op('+'))return u();return pr()}
function rf(x){const q=x.replace(/\$/g,'');return[q.charCodeAt(0)-64,+q.slice(1)]}
function pr(){const x=t[p++];if(x[0]=='"')return['l',x.slice(1,-1).replace(/""/g,'"')];if(/^\d/.test(x))return['l',+x];if(x=='('){const a=ex(1);p++;return a}
if(/^\$?[A-Z]\$?\d+$/.test(x)){const[c0,r0]=rf(x);if(t[p]==':'&&/^\$?[A-Z]\$?\d+$/.test(t[p+1]||'')){p++;const[c1,r1]=rf(t[p++]);return['g',Math.min(r0,r1),Math.min(c0,c1),Math.max(r0,r1),Math.max(c0,c1)]}return['r',r0,c0]}
if(t[p]=='('){p++;if(op(')'))return['f',x.toUpperCase(),[]];const g=[ex(1)];while(op(','))g.push(ex(1));p++;return['f',x.toUpperCase(),g]}
const u2=x.toUpperCase();if(u2=='TRUE')return['l',true];if(u2=='FALSE')return['l',false];return['l',R.m]}
return ex(1)};
const FN=(nm,g,ev,cl)=>{const n=g.length,V1=x=>{const v=ev(x);return v===BL?R.a:v};
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){if(n<1)return R.v;let s=0,k=0,ls=[];for(const x of g){if(ISF(x))for(const id of IDS(x)){const v=cl(id);if(ie(v))return v;if(N(v)){s+=v;k++;ls.push(v)}}else{const v=V1(x);if(ie(v))return v;const q=num(v);if(ie(q))return q;s+=q;k++;ls.push(q)}}if(!isFinite(s))return R.n;if(nm=='SUM')return s;if(nm=='AVERAGE')return k?s/k:R.d;return ls.length?(nm=='MIN'?Math.min(...ls):Math.max(...ls)):0}
if(nm=='COUNT'){if(n<1)return R.v;let k=0;for(const x of g){if(ISF(x))for(const id of IDS(x))k+=N(cl(id));else{const v=V1(x);k+=N(v)||B(v)||(S(v)&&!ie(num(v)))}}return k}
if(nm=='IF'){if(n<2||n>3)return R.v;const c=boo(ev(g[0]));if(ie(c))return c;return c?ev(g[1]):n==3?ev(g[2]):false}
if(nm=='CONCAT'){let s='';for(const x of g){if(ISF(x))for(const id of IDS(x)){const v=cl(id);if(ie(v))return v;s+=txt(v)}else{const v=V1(x);if(ie(v))return v;s+=txt(v)}}return s}
if(nm=='LEFT'||nm=='RIGHT'){if(n<1||n>2)return R.v;const v=V1(g[0]);if(ie(v))return v;const s=txt(v);let k=1;if(n==2){const q=num(ev(g[1]));if(ie(q))return q;k=T1(q)}if(k<0)return R.v;return nm=='LEFT'?s.slice(0,k):k>=s.length?s:s.slice(s.length-k)}
if(nm=='LEN'){if(n!=1)return R.v;const v=V1(g[0]);return ie(v)?v:txt(v).length}
if(nm=='DATE'){if(n!=3)return R.v;const a=[];for(let i=0;i<3;i++){const q=num(ev(g[i]));if(ie(q))return q;a.push(T1(q))}if(a[0]<1900||a[0]>9999)return R.n;const s=F1(Date.UTC(a[0],a[1]-1,a[2])/864e5)+25569;return s<61||s>2958465?R.n:s}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(n!=1)return R.v;const q=num(ev(g[0]));if(ie(q))return q;const s=F1(q);if(s<61||s>2958465)return R.n;const D=new Date((s-25569)*864e5);return nm=='YEAR'?D.getUTCFullYear():nm=='MONTH'?D.getUTCMonth()+1:D.getUTCDate()}
if(nm=='VLOOKUP'){if(n<3||n>4)return R.v;const v=V1(g[0]);if(ie(v))return v;if(!ISF(g[1]))return R.v;const rg=SH(g[1]);const q=num(ev(g[2]));if(ie(q))return q;const co=T1(q);let ap=true;if(n==4){ap=boo(ev(g[3]));if(ie(ap))return ap}if(co<1)return R.v;if(co>rg.w)return R.r;const col=[];for(let i=rg.r1;i<=rg.r2;i++)col.push(cl(i*32+rg.c1));const p=LK(v,ap?1:0,col);return ie(p)?p:cl((rg.r1+p-1)*32+rg.c1+co-1)}
if(nm=='INDEX'){if(n<2||n>3)return R.v;if(!ISF(g[0]))return R.v;const rg=SH(g[0]);let q=num(ev(g[1]));if(ie(q))return q;let ro=T1(q),co;if(n==2){if(rg.h==1&&rg.w>1){co=ro;ro=1}else co=1}else{q=num(ev(g[2]));if(ie(q))return q;co=T1(q)}if(ro<1||co<1)return R.v;return ro>rg.h||co>rg.w?R.r:cl((rg.r1+ro-1)*32+rg.c1+co-1)}
if(nm=='MATCH'){if(n<2||n>3)return R.v;const v=V1(g[0]);if(ie(v))return v;if(!ISF(g[1]))return R.v;const rg=SH(g[1]);let t=1;if(n==3){const q=num(ev(g[2]));if(ie(q))return q;t=Math.sign(T1(q))}if(rg.h>1&&rg.w>1)return R.a;const vs=[];for(const id of IDS(g[1]))vs.push(cl(id));return LK(v,t,vs)}
return R.m};
const ANS=wb=>{const F=new Map(),V=new Map(),od=[];for(const line of wb.split('\n')){if(!line)continue;const i=line.indexOf('\t'),id=(+line.slice(1,i))*32+(line.charCodeAt(0)-64),s=line.slice(i+1);if(s[0]=='='){F.set(id,P(s.slice(1)));od.push(id)}else V.set(id,s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s)}
const adj=new Map(),circ=new Set();for(const[id,ast]of F)adj.set(id,IDS(ast).filter(x=>F.has(x)));for(const id of F.keys()){const st=adj.get(id).slice(),sn=new Set(st);let h=false;while(st.length){const x=st.pop();if(x==id){h=true;break}for(const y of adj.get(x))if(!sn.has(y)){sn.add(y);st.push(y)}}if(h)circ.add(id)}
const mem=new Map();
const cl=id=>F.has(id)?fe(id):V.get(id)??BL;
function fe(id){if(circ.has(id))return R.c;let q=mem.get(id);if(q===undefined){q=ev(F.get(id));mem.set(id,q)}return q}
function ev(x){switch(x[0]){case'l':return x[1];case'r':return cl(x[1]*32+x[2]);case'g':return R.v;case'u':{if(x[1]=='+')return ev(x[2]);const v=ev(x[2]);if(ie(v))return v;let n=num(v);if(ie(n))return n;return x[1]=='%'?n/100:(n=-n)===0?0:n}case'c':{const va=ev(x[2]);if(ie(va))return va;const o=x[1];if(o=='&'){const vb=ev(x[3]);if(ie(vb))return vb;return txt(va)+txt(vb)}if(/[=<>]/.test(o)){const vb=ev(x[3]);if(ie(vb))return vb;return cmo(o,va,vb)}const na=num(va);if(ie(na))return na;const vb=ev(x[3]);if(ie(vb))return vb;const nb=num(vb);if(ie(nb))return nb;if(o!='^')return o=='+'?na+nb:o=='-'?na-nb:o=='*'?na*nb:nb===0?R.d:na/nb;if(na===0){if(nb===0)return R.n;if(nb<0)return R.d}const q=Math.pow(na,nb);return isFinite(q)&&!isNaN(q)?q:R.n}case'f':return FN(x[1],x[2],ev,cl)}}
let out='';for(const id of od){const c=id%32,v=fe(id);const s=v===BL?'0':ie(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):String(v===0?0:v);out+=String.fromCharCode(64+c)+((id-c)/32)+'\t'+s+'\n'}return out};
for(const id of l(I)){m(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',ANS(r(I+'/'+id+'/workbook.txt','utf8')))}
