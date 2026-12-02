import{mkdirSync as m,readFileSync as r,readdirSync as l,writeFileSync as w}from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';const E=x=>({e:x}),ie=v=>!!v&&typeof v=='object',BL={},R={d:E('#DIV/0!'),v:E('#VALUE!'),r:E('#REF!'),n:E('#NUM!'),a:E('#N/A'),m:E('#NAME?'),c:E('#CIRC!')};
function dfc(y,m,d){if(m<3)y--;const e=Math.floor(y/400),f=y-e*400;return e*146097+f*365+Math.floor(f/4)-Math.floor(f/100)+Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1-719468}
function cfd(z){z+=719468;const e=Math.floor(z/146097),f=z-e*146097,yo=Math.floor((f-Math.floor(f/1460)+Math.floor(f/36524)-Math.floor(f/146096))/365),y=yo+e*400,dy=f-(365*yo+Math.floor(yo/4)-Math.floor(yo/100)),mp=Math.floor((5*dy+2)/153),d2=dy-Math.floor((153*mp+2)/5)+1,m2=mp<10?mp+3:mp-9;return[y+(m2<3?1:0),m2,d2]}
function num(v){if(ie(v))return v;if(v===BL)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;const s=v.replace(/^ +| +$/g,''),t=s.match(/^([+-]?)(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/);if(!t)return R.v;let n=+(t[1]+t[2]+(t[4]||''));return t[0].endsWith('%')?n/100:n}
function txt(v){if(ie(v))return v;if(v===BL)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))}
function boo(v){if(ie(v))return v;if(v===BL)return false;if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:R.v}
const ISF=x=>x[0]=='g'||x[0]=='r';
function IDS(x,o){if(x[0]=='r')o.push(x[1]*32+x[2]);else if(x[0]=='g')for(let q=x[1];q<=x[3];q++)for(let c=x[2];c<=x[4];c++)o.push(q*32+c);else if(x[0]=='f'){for(const y of x[2])IDS(y,o)}else if(x[0]=='c'){IDS(x[2],o);IDS(x[3],o)}else if(x[0]=='u')IDS(x[2],o);else if(x[0]=='p')IDS(x[1],o);return o}
function SH(x){if(x[0]=='r')return{r1:x[1],c1:x[2],r2:x[1],c2:x[2],h:1,w:1};return{r1:x[1],c1:x[2],r2:x[3],c2:x[4],h:x[3]-x[1]+1,w:x[4]-x[2]+1}}
function LK(v,t,vs){let b=-1;for(let i=0;i<vs.length;i++){const x=vs[i];if(x===BL||ie(x)||typeof x!=typeof v)continue;if(t==0){if(cmo('=',x,v))return i+1}else if(t==1){if(cmo('>',x,v))break;if(cmo('<=',x,v))b=i+1}else{if(cmo('<',x,v))break;if(cmo('>=',x,v))b=i+1}}return b<0?R.a:b+1}
function cmo(o,a,b){if(a===BL||b===BL){if(a===BL&&b===BL){a=false;b=false}else if(a===BL)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const Q={number:0,string:1,boolean:2};let lt,gt,eq;if(typeof a!=typeof b){const q=Q[typeof a]-Q[typeof b];lt=q<0;gt=q>0;eq=false}else if(typeof a=='number'){lt=a<b;gt=a>b;eq=a==b}else if(typeof a=='string'){const x=a.toLowerCase(),y=b.toLowerCase();lt=x<y;gt=x>y;eq=x==y}else{lt=!a&&!!b;gt=!!a&&!b;eq=a==b}return o=='='?eq:o=='<>'?!eq:o=='<'?lt:o=='>'?gt:o=='<='?lt||eq:gt||eq}
function P(s){const t=[];let k;const g=/("(?:[^"]|"")*"|\d+(?:\.\d+)?|\$?[A-Z]\$?\d+(?![\w.($])|[A-Za-z_][A-Za-z0-9_]*|<>|<=|>=|[-+*/^&=<>%(),])/g;while(k=g.exec(s))t.push(k[1]);let p=0;const op=v=>t[p]==v?(p++,1):0;
function cn(){let a=cc();for(;;){const o=t[p];if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){p++;a=['c',o,a,cc()]}else return a}}
function cc(){let a=ad();while(t[p]=='&'){p++;a=['c','&',a,ad()]}return a}
function ad(){let a=mu();while(t[p]=='+'||t[p]=='-'){const o=t[p++];a=['c',o,a,mu()]}return a}
function mu(){let a=pw();while(t[p]=='*'||t[p]=='/'){const o=t[p++];a=['c',o,a,pw()]}return a}
function pw(){let a=pc();while(t[p]=='^'){p++;a=['c','^',a,pc()]}return a}
function pc(){let a=sg();while(t[p]=='%'){p++;a=['p',a]}return a}
function sg(){if(op('-'))return['u','-',sg()];if(op('+'))return['u','+',sg()];return pr()}
function rf(x){const q=x.replace(/\$/g,'');return[q.charCodeAt(0)-64,+q.slice(1)]}
function pr(){const x=t[p++];if(x[0]=='"')return['l',x.slice(1,-1).replace(/""/g,'"')];if(x>='0'&&x<='9')return['l',+x];
if(/^\$?[A-Z]\$?\d+$/.test(x)){const[c0,r0]=rf(x);if(t[p]==':'&&/^\$?[A-Z]\$?\d+$/.test(t[p+1]||'')){p++;const[c1,r1]=rf(t[p++]);return['g',Math.min(r0,r1),Math.min(c0,c1),Math.max(r0,r1),Math.max(c0,c1)]}return['r',r0,c0]}
if(t[p]=='('){p++;if(op(')'))return['f',x.toUpperCase(),[]];const g=[cn()];while(op(','))g.push(cn());p++;return['f',x.toUpperCase(),g]}
const u=x.toUpperCase();if(u=='TRUE')return['l',true];if(u=='FALSE')return['l',false];return['l',R.m]}
return cn()}
function FN(nm,g,ev,cl){
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){if(g.length<1)return R.v;let s=0,k=0,ls=[];for(const x of g){if(ISF(x)){for(const id of IDS(x,[])){const v=cl(id);if(ie(v))return v;if(typeof v=='number'){s+=v;k++;ls.push(v)}}}else{const v=ev(x);if(ie(v))return v;const q=num(v);if(ie(q))return q;s+=q;k++;ls.push(q)}}if(!isFinite(s))return R.n;if(nm=='SUM')return s;if(nm=='AVERAGE')return k?s/k:R.d;if(nm=='MIN')return ls.length?Math.min(...ls):0;return ls.length?Math.max(...ls):0}
if(nm=='COUNT'){if(g.length<1)return R.v;let k=0;for(const x of g){if(ISF(x)){for(const id of IDS(x,[])){if(typeof cl(id)=='number')k++}}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')k++;else if(typeof v=='string'&&!ie(num(v)))k++}}return k}
if(nm=='IF'){if(g.length<2||g.length>3)return R.v;const c=boo(ev(g[0]));if(ie(c))return c;return c?ev(g[1]):g.length==3?ev(g[2]):false}
if(nm=='CONCAT'){let s='';for(const x of g){if(ISF(x)){for(const id of IDS(x,[])){const v=cl(id);if(ie(v))return v;s+=txt(v)}}else{const v=ev(x);if(ie(v))return v;s+=txt(v)}}return s}
if(nm=='LEFT'||nm=='RIGHT'){if(g.length<1||g.length>2)return R.v;const v=ev(g[0]);if(ie(v))return v;const s=txt(v);let k=1;if(g.length==2){k=num(ev(g[1]));if(ie(k))return k;k=Math.trunc(k)}if(k<0)return R.v;return nm=='LEFT'?s.slice(0,k):k>=s.length?s:s.slice(s.length-k)}
if(nm=='LEN'){if(g.length!=1)return R.v;const v=ev(g[0]);if(ie(v))return v;return txt(v).length}
if(nm=='DATE'){if(g.length!=3)return R.v;const a=[];for(let i=0;i<3;i++){const q=num(ev(g[i]));if(ie(q))return q;a.push(Math.trunc(q))}const[y,m,d]=a;if(y<1900||y>9999)return R.n;const mo=m-1,yy=y+Math.floor(mo/12),mm=((mo%12)+12)%12+1,s=dfc(yy,mm,1)+d-1+25569;return s<61||s>2958465?R.n:s}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(g.length!=1)return R.v;const q=num(ev(g[0]));if(ie(q))return q;const s=Math.floor(q);if(s<61||s>2958465)return R.n;const dt=cfd(s-25569);return nm=='YEAR'?dt[0]:nm=='MONTH'?dt[1]:dt[2]}
if(nm=='VLOOKUP'){if(g.length<3||g.length>4)return R.v;const v=ev(g[0]);if(ie(v))return v;if(v===BL)return R.a;if(!ISF(g[1]))return R.v;const rg=SH(g[1]);let co=num(ev(g[2]));if(ie(co))return co;co=Math.trunc(co);let ap=true;if(g.length==4){ap=boo(ev(g[3]));if(ie(ap))return ap}if(co<1)return R.v;if(co>rg.w)return R.r;const col=[];for(let q=rg.r1;q<=rg.r2;q++)col.push(cl(q*32+rg.c1));const p=LK(v,ap?1:0,col);if(ie(p))return p;return cl((rg.r1+p-1)*32+rg.c1+co-1)}
if(nm=='INDEX'){if(g.length<2||g.length>3)return R.v;if(!ISF(g[0]))return R.v;const rg=SH(g[0]);let ro=num(ev(g[1]));if(ie(ro))return ro;ro=Math.trunc(ro);let co;if(g.length==2){if(rg.h==1&&rg.w>1){co=ro;ro=1}else co=1}else{co=num(ev(g[2]));if(ie(co))return co;co=Math.trunc(co)}if(ro<1||co<1)return R.v;if(ro>rg.h||co>rg.w)return R.r;return cl((rg.r1+ro-1)*32+rg.c1+co-1)}
if(nm=='MATCH'){if(g.length<2||g.length>3)return R.v;const v=ev(g[0]);if(ie(v))return v;if(v===BL)return R.a;if(!ISF(g[1]))return R.v;const rg=SH(g[1]);let t=1;if(g.length==3){const q=num(ev(g[2]));if(ie(q))return q;t=Math.sign(Math.trunc(q))}if(rg.h>1&&rg.w>1)return R.a;const vs=[];for(const id of IDS(g[1],[]))vs.push(cl(id));return LK(v,t,vs)}
return R.m}
function ANS(wb){const F=new Map(),V=new Map(),od=[];
for(const line of wb.split('\n')){if(!line)continue;const i=line.indexOf('\t'),id=(+line.slice(1,i))*32+(line.charCodeAt(0)-64),s=line.slice(i+1);if(s[0]=='='){F.set(id,P(s.slice(1)));od.push(id)}else V.set(id,s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s)}
const adj=new Map(),circ=new Set();for(const[id,ast]of F)adj.set(id,IDS(ast,[]).filter(x=>F.has(x)));
for(const id of F.keys()){const st=adj.get(id).slice(),sn=new Set(st);let hit=false;while(st.length){const x=st.pop();if(x==id){hit=true;break}for(const y of adj.get(x))if(!sn.has(y)){sn.add(y);st.push(y)}}if(hit)circ.add(id)}
const mem=new Map();
function cl(id){if(F.has(id))return fe(id);const v=V.get(id);return v===undefined?BL:v}
function fe(id){if(circ.has(id))return R.c;let q=mem.get(id);if(q===undefined){q=ev(F.get(id));mem.set(id,q)}return q}
function ev(x){switch(x[0]){case'l':return x[1];case'r':return cl(x[1]*32+x[2]);case'g':return R.v;
case'p':{const n=num(ev(x[1]));return ie(n)?n:n/100}
case'u':{const v=ev(x[2]);if(x[1]=='+'||ie(v))return v;const n=num(v);if(ie(n))return n;return(n=-n)===0?0:n}
case'c':{const va=ev(x[2]);if(ie(va))return va;const o=x[1];
if(o=='&'){const vb=ev(x[3]);if(ie(vb))return vb;return txt(va)+txt(vb)}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const vb=ev(x[3]);if(ie(vb))return vb;return cmo(o,va,vb)}
let na=num(va);if(ie(na))return na;const vb=ev(x[3]);if(ie(vb))return vb;const nb=num(vb);if(ie(nb))return nb;
if(o=='+')return na+nb;if(o=='-')return na-nb;if(o=='*')return na*nb;if(o=='/')return nb===0?R.d:na/nb;
if(na===0){if(nb===0)return R.n;if(nb<0)return R.d}const q=Math.pow(na,nb);return isNaN(q)||!isFinite(q)?R.n:q}
case'f':return FN(x[1],x[2],ev,cl)}}
let out='';for(const id of od){const c=id%32,q=(id-c)/32,v=fe(id);const s=v===BL?'0':ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v===0?0:v);out+=String.fromCharCode(64+c)+q+'\t'+s+'\n'}return out}
for(const id of l(I)){m(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',ANS(r(I+'/'+id+'/workbook.txt','utf8')))}
