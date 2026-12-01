import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let G;
function P(s){let t=[],m,i=0,k;G=[];while(m=T.exec(s)){k=1;while(!m[k])k++;let v=m[k];t.push(k<3?[5,k==1?+v:v.slice(1,-1).replaceAll('""','"')]:k==3?[1,v.replaceAll('$','')]:k==4?[2,v.toUpperCase()]:v);}
const o=v=>t[i]==v,B=(n,x)=>()=>{let a=n();while(typeof t[i]=='string'&&x.includes(t[i])){let q=t[i++];a=[4,q,a,n()];}return a;};
const R=()=>{let q=t[i++];if(q[0]==5)return q;if(q[0]==1){let z=q[1].split(':'),A=C(z[0]);if(z.length==1){G.push([7,A[0],A[1],A[0],A[1]]);return[6,A[0],A[1]];}let D=C(z[1]),n=[7,Math.min(A[0],D[0]),Math.min(A[1],D[1]),Math.max(A[0],D[0]),Math.max(A[1],D[1])];G.push(n);return n;}
if(q[0]==2){if(o('(')){i++;let A=[];if(!o(')')){A.push(Q());while(o(',')){i++;A.push(Q());}}i++;return[8,q[1],A];}if(q[1]=='TRUE'||q[1]=='FALSE')return[5,q[1]=='TRUE'];return[9,q[1]];}
if(q=='('){let a=Q();i++;return a;}throw 0;};
const U=()=>(o('-')||o('+'))?[10,t[i++],U()]:R(),Pc=()=>{let a=U();while(o('%')){i++;a=[11,a];}return a;};
const Q=B(B(B(B(B(Pc,'^'),'*/'),'+-'),'&'),'<><=>=');
return Q();}
function W(text){let at=new Map(),ord=[];for(let l of text.split('\n')){if(!l)continue;let w=l.split('\t'),[c,r]=C(w[0]),s=w[1],x={c,r};
if(s[0]=='='){x.a=P(s.slice(1));x.g=G;x.m=1;ord.push(w[0]);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at.set(r*32+c,x);}
let fs=[...at.values()].filter(x=>x.m),dp=new Map();
for(let f of fs){let o=new Set();for(let q of f.g)for(let y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);dp.set(f,[...o]);}
let ci=new Set();
const cy=(f,o=f,S=new Set([f]))=>{for(let w of dp.get(f)){if(w==o)return 1;if(!S.has(w)){S.add(w);if(cy(w,o,S))return 1;}}return 0;};
for(let f of fs)if(cy(f))ci.add(f);
const fi=x=>isFinite(x)?x:E[5];
const cl=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.m)return x.v;if(ci.has(x))return E[6];if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0;}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;let m=NT.exec(v);return m===null?E[1]:m[2]=='%'?+m[1]/100:+m[1];};
const nT=n=>n===0?'0':''+Number(n.toPrecision(15));
const t2=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nT(v);
const b2=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E[1];};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const od=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);
let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rO=n=>n[0]==7?n:n[0]==6?[7,n[1],n[2],n[1],n[2]]:null;
const cO=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cl(c,r));return o;};
const ns=a=>{let o=[];for(let x of a){let q=rO(x);if(q){for(let v of cO(q)){if(e(v))return v;if(typeof v=='number')o.push(v);}}else{let v=n2(ev(x));if(e(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>e(v)?v:Math.trunc(v),cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cn(a,1,2))return E[1];let t=t2(ev(a[0]));if(e(t))return t;let n=a.length==2?wh(n2(ev(a[1]))):1;if(e(n))return n;if(n<0)return E[1];return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(!cn(a,1,1))return E[1];let n=n2(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E[5];let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ag=(a,k)=>{let x=ns(a);if(e(x))return x;let s=0;for(let y of x)s+=y;if(k<2)return k?x.length?fi(s/x.length):E[0]:fi(s);return x.reduce((m,y)=>k==2?Math.min(m,y):Math.max(m,y),x.length?x[0]:0);};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),COUNT:a=>{let n=0;for(let x of a){let q=rO(x);if(q){for(let v of cO(q))n+=typeof v=='number';continue;}let v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!e(n2(v)));}return n;},
IF:a=>{if(!cn(a,2,3))return E[1];let c=b2(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!cn(a,3,4))return E[1];let v=ev(a[0]);if(e(v))return v;if(v===null)return E[4];let q=rO(a[1]);if(!q)return E[1];let c=wh(n2(ev(a[2])));if(e(c))return c;let p=a.length==4?b2(ev(a[3])):true;if(e(p))return p;if(c<1)return E[1];if(c>q[3]-q[1]+1)return E[2];let k=lk(v,cO([7,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E[4]:cl(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!cn(a,2,3))return E[1];let q=rO(a[0]);if(!q)return E[1];let r=wh(n2(ev(a[1])));if(e(r))return r;let c=1;if(a.length==3){c=wh(n2(ev(a[2])));if(e(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E[1];if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E[2];return cl(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!cn(a,2,3))return E[1];let v=ev(a[0]);if(e(v))return v;if(v===null)return E[4];let q=rO(a[1]);if(!q)return E[1];let t=1;if(a.length==3){t=wh(n2(ev(a[2])));if(e(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return E[4];let k=lk(v,cO(q),t);return k<0?E[4]:k+1;},
CONCAT:a=>{let s='';for(let x of a){let q=rO(x);for(let v of q?cO(q):[ev(x)]){let t=t2(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>{if(!cn(a,1,1))return E[1];let t=t2(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(!cn(a,3,3))return E[1];let p=a.map(x=>wh(n2(ev(x))));for(let v of p)if(e(v))return v;let[y,m,d]=p;if(y<1900||y>9999)return E[5];let s=Date.UTC(y+400,m-1,d)/864e5-120528;return s<61||s>2958465?E[5]:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op=='&'){let s=t2(a);if(e(s))return s;let t=t2(b);return e(t)?t:s+t;}
if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;let o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
let x=n2(a);if(e(x))return x;let y=n2(b);if(e(y))return y;if(op=='/'&&y==0)return E[0];if(op=='^'&&x==0)return y==0?E[5]:y<0?E[0]:0;let p=op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?x/y:x**y;return p!=p?E[5]:fi(p);}
function ev(n){let k=n[0];if(k==5)return n[1];if(k==6)return cl(n[1],n[2]);if(k==7)return E[1];if(k==9)return E[3];if(k==8){let f=F[n[1]];return f?f(n[2]):E[3];}if(k==4)return bn(n[1],ev(n[2]),ev(n[3]));if(k==11){let x=n2(ev(n[1]));return e(x)?x:x/100;}let v=ev(n[2]),x;return n[1]=='+'?v:e(x=n2(v))?x:x==0?0:-x;}
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v==0?0:v);
return ord.map(f=>{let[c,r]=C(f);return f+'\t'+fm(cl(c,r))+'\n';}).join('');}
for(let id of fs.readdirSync(I)){let o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
