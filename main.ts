import fs from'node:fs'
let D='#DIV/0!',V='#VALUE!',X='#REF!',N='#NAME?',A='#N/A',U='#NUM!',K='#CIRC!'
let NR=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/
let S,J,cells,memo,circ,adj
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
function tn(v){
if(typeof v=='number')return v
if(typeof v=='boolean')return v?1:0
if(v==null)return 0
if(Array.isArray(v))th(V)
let t=v.trim()
if(!NR.test(t))th(V)
let n=parseFloat(t)
return t.endsWith('%')?n/100:n
}
function tt(v){
if(typeof v=='string')return v
if(v==null)return''
if(typeof v=='boolean')return v?'TRUE':'FALSE'
if(Array.isArray(v))th(V)
return+v.toPrecision(15)+''
}
function tb(v){
if(typeof v=='boolean')return v
if(typeof v=='number')return v!=0
if(v==null)return false
if(Array.isArray(v))th(V)
let u=v.toUpperCase()
if(u=='TRUE')return true
if(u=='FALSE')return false
th(V)
}
function ti(v){return Math.trunc(tn(v))}
function ty(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cm(a,b){
a=a??(typeof b=='number'?0:typeof b=='string'?'':b&&false)
b=b??(typeof a=='number'?0:typeof a=='string'?'':a&&false)
if(a===null&&b===null)return 0
let x=ty(a),y=ty(b)
if(x!=y)return x<y?-1:1
if(x==0)return a<b?-1:a>b?1:0
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return a==b?0:a?1:-1
}
function th(c){throw{E:c}}
function fin(z){if(isFinite(z))return z;th(U)}
function ir(n){return Array.isArray(n)&&n[0]=='G'}
function cv(c,r){let k=r*26+c,v=cells.get(k);if(v!==undefined)return Array.isArray(v)?ec(k):v;return null}
function cvt(c,r){let v=cv(c,r);if(v?.E)throw v;return v}
function ec(k){
if(circ.has(k))return{E:K}
if(memo.has(k))return memo.get(k)
let v
try{v=ev(cells.get(k))}catch(e){v=e}
if(Array.isArray(v))v={E:V}
memo.set(k,v)
return v
}
function rg(n){let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cv(c,r));return o}
function it(a,g){
for(let x of a){
if(ir(x)){for(let v of rg(x)){let r=g(v,1);if(r!==undefined)return r}}
else{let r=g(ev(x),0);if(r!==undefined)return r}
}
}
function look(v,L,t){
let tv=ty(v),last=-1
for(let i=0;i<L.length;i++){
let c=L[i]
if(c==null||c?.E||ty(c)!=tv)continue
let k=cm(c,v)
if(t==0&&k==0)return i
if(t==1&&k>0)break
if(t==-1&&k<0)break
last=i
}
return t==0?-1:last
}
function ev(n){
if(!n||typeof n!='object')return n
let t=n[0]
if(t=='G')return n[1]==n[3]&&n[2]==n[4]?cvt(n[1],n[2]):rg(n)
if(t=='?')th(N)
if(t=='F')return fn(n[1],n[2])
if(t=='~'||t=='%'){let x=tn(ev(n[1]));return t=='~'?-x:x/100}
let a=ev(n[1]);if(Array.isArray(a))th(V)
let b=ev(n[2]);if(Array.isArray(b))th(V)
if(t=='&')return tt(a)+tt(b)
if(t=='='||t=='<>'||t=='<'||t=='>'||t=='<='||t=='>='){let k=cm(a,b);return t=='='?k==0:t=='<>'?k!=0:t=='<'?k<0:t=='>'?k>0:t=='<='?k<=0:k>=0}
let x=tn(a),y=tn(b)
if(t=='/'&&y==0)th(D)
if(t=='^'&&x==0){if(y==0)th(U);if(y<0)th(D)}
return fin(t=='+'?x+y:t=='-'?x-y:t=='*'?x*y:t=='/'?x/y:Math.pow(x,y))
}
function fn(f,a){
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){
if(!a.length)th(V)
let s=[]
let r=it(a,(v,k)=>{
if(v?.E)throw v
if(k){if(typeof v=='number')s.push(v)}
else s.push(tn(v))
})
if(r!==undefined)return r
if(f=='SUM'){let t=0;for(let n of s)t+=n;return fin(t)}
if(f=='AVERAGE'){if(!s.length)th(D);let t=0;for(let n of s)t+=n;if(!isFinite(t))th(U);return t/s.length}
if(f=='MIN')return s.length?Math.min(...s):0
return s.length?Math.max(...s):0
}
if(f=='COUNT'){
if(!a.length)th(V)
let n=0
it(a,(v,k)=>{
if(typeof v=='number')n++
else if(!k){if(typeof v=='boolean')n++;else if(typeof v=='string'&&NR.test(v.trim()))n++}
})
return n
}
if(f=='IF'){if(a.length<2||a.length>3)th(V);let b=tb(ev(a[0]));return b?ev(a[1]):a.length==3?ev(a[2]):false}
if(f=='VLOOKUP'||f=='MATCH'){
if(f=='VLOOKUP'){if(a.length<3||a.length>4)th(V)}else if(a.length<2||a.length>3)th(V)
let v=ev(a[0]);if(Array.isArray(v))th(V);if(v===null)th(A)
if(!ir(a[1]))th(V)
let b=a[1].slice(1),w=b[2]-b[0]+1
if(f=='VLOOKUP'){
let col=ti(ev(a[2])),ap=a.length==4?tb(ev(a[3])):true
if(col<1)th(V)
if(col>w)th(X)
let L=[];for(let r=b[1];r<=b[3];r++)L.push(cv(b[0],r))
let i2=look(v,L,ap?1:0)
if(i2<0)th(A)
return cvt(b[0]+col-1,b[1]+i2)
}
let t=a.length==3?ti(ev(a[2])):1;t=t>0?1:t<0?-1:0
let h=b[3]-b[1]+1
if(h>1&&w>1)th(A)
let i2=look(v,rg(a[1]),t)
if(i2<0)th(A)
return i2+1
}
if(f=='INDEX'){
if(a.length<2||a.length>3)th(V)
if(!ir(a[0]))th(V)
let b=a[0].slice(1),w=b[2]-b[0]+1,h=b[3]-b[1]+1
let row=ti(ev(a[1])),col
if(a.length==3)col=ti(ev(a[2]))
else if(h==1&&w>1){col=row;row=1}
else col=1
if(row<1||col<1)th(V)
if(row>h||col>w)th(X)
return cvt(b[0]+col-1,b[1]+row-1)
}
if(f=='CONCAT'){if(!a.length)th(V);let s='';let r=it(a,v=>{if(v?.E)throw v;s+=tt(v)});if(r!==undefined)return r;return s}
if(f=='LEFT'||f=='RIGHT'||f=='LEN'){if(a.length<1||a.length>2||f=='LEN'&&a.length!=1)th(V);let t=tt(ev(a[0]));if(f=='LEN')return t.length;let n=a.length==2?ti(ev(a[1])):1;if(n<0)th(V);return f=='LEFT'?t.slice(0,n):t.slice(-n||t.length)}
if(f=='DATE'){if(a.length!=3)th(V);let y=ti(ev(a[0])),m=ti(ev(a[1])),d=ti(ev(a[2]));if(y<1900||y>9999)th(U);let s=Date.UTC(y,m-1,d)/864e5+25569;if(!isFinite(s)||s<61||s>2958465)th(U);return s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){if(a.length!=1)th(V);let s=Math.floor(tn(ev(a[0])));if(s<61||s>2958465)th(U);let z=new Date((s-25569)*864e5);return f=='YEAR'?z.getUTCFullYear():f=='MONTH'?z.getUTCMonth()+1:z.getUTCDate()}
th(N)
}
function ws(){while(S[J]==' ')J++}
let OP=[['<=','>=','<>','=','<','>'],['&'],['+','-'],['*','/'],['^']]
function lv(f,o){let l=f();for(;;){ws();let t=S.slice(J,J+2);if(o.includes(t)){J+=2;l=[t,l,f()];continue}let c=S[J];if(o.includes(c)){J++;l=[c,l,f()];continue}break}return l}
function pp(l){return l==5?pT():lv(()=>pp(l+1),OP[l])}
function pC(){return pp(0)}
function pT(){let x=pR();for(;;){ws();if(S[J]=='%'){J++;x=['%',x]}else break}return x}
function rw(){let s=J;while(J<S.length&&/[A-Za-z0-9$]/.test(S[J]))J++;let w=S.slice(s,J);if(!w)return'';let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);if(!m)return w;let c=m[1].toUpperCase().charCodeAt(0)-65;return['G',c,+m[2]-1,c,+m[2]-1]}
function pR(){
ws()
let c=S[J]
if(c=='-'){J++;return['~',pR()]}
if(c=='+'){J++;return pR()}
if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(S.slice(J));if(m){J+=m[0].length;return m[1].replace(/""/g,'"')}return['?']}
if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(S.slice(J));J+=m[0].length;return parseFloat(m[0])}
if(c=='('){J++;let x=pC();ws();if(S[J]==')')J++;return x}
let m=rw()
if(!m)return['?']
if(Array.isArray(m)){ws();if(S[J]==':'){J++;ws();let m2=rw();if(Array.isArray(m2))return['G',Math.min(m[1],m2[1]),Math.min(m[2],m2[2]),Math.max(m[1],m2[1]),Math.max(m[2],m2[2])]}return m}
let u=m.toUpperCase()
if(u=='TRUE')return true
if(u=='FALSE')return false
ws()
if(S[J]=='('){J++;let a=[];ws();if(S[J]!=')'){for(;;){a.push(pC());ws();if(S[J]!=',')break;J++}}ws();if(S[J]==')')J++;return['F',u,a]}
return['?']
}
function cl(n,m){
if(!Array.isArray(n))return
if(n[0]=='G'){m.push(n);return}
for(let x of n)cl(x,m)
}
function fmt(v){return v==null?'0':v?.E?v.E:typeof v=='number'?v:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v)}
for(let id of fs.readdirSync(I).sort()){
let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')
cells=new Map();memo=new Map();circ=new Set();adj=new Map()
let ord=[]
for(let l of ls){
if(!l)continue
let t=l.indexOf('\t');if(t<0)continue
let rr=l.slice(0,t),ct=l.slice(t+1)
let c=rr.charCodeAt(0)-65,r=+rr.slice(1)-1,k=r*26+c
if(ct[0]=='='){S=ct.slice(1);J=0;cells.set(k,pC());ord.push([k,rr])}
else cells.set(k,ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?parseFloat(ct):ct)
}
for(let[k,ast]of cells){
if(!Array.isArray(ast))continue
let ms=[];cl(ast,ms)
let e=[]
for(let x of ms){
for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++){let g=r*26+c;if(Array.isArray(cells.get(g)))e.push(g)}
}
adj.set(k,e)
}
for(let u of adj.keys()){
let s=new Set([u]),q=[...adj.get(u)]
while(q.length){let x=q.pop();if(x===u){circ.add(u);break}if(!s.has(x)){s.add(x);q.push(...adj.get(x))}}
}
let s=''
for(let[k,rr]of ord)s+=rr+'\t'+fmt(ec(k))+'\n'
fs.mkdirSync(O+'/'+id,{recursive:true})
fs.writeFileSync(O+'/'+id+'/values.txt',s)
}
