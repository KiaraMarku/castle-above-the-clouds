// Finds a walking route through gates, doors, halls and stairs on a pre-computed map of every place you can stand.
export const makeNav = (N, ar) => {
const X=ar(Int16Array,N.ix),Z=ar(Int16Array,N.iz),Y=ar(Float32Array,N.y),C=ar(Uint8Array,N.c),n=X.length,h=N.h,cells=new Map(),key=(a,b)=>a*1024+b;
for(let i=0;i<n;i++){const k=key(X[i],Z[i]);const c=cells.get(k);c?c.push(i):cells.set(k,[i])}
const px=i=>N.x0+X[i]*h,pz=i=>N.z0+Z[i]*h;
const at=(x,y,z,t=.5)=>{const c=cells.get(key(Math.round((x-N.x0)/h),Math.round((z-N.z0)/h)));if(!c)return-1;let b=-1,d=t;for(const i of c){const e=Math.abs(Y[i]-y);if(e<d){d=e;b=i}}return b};
const nearest=(x,y,z,R=8,wy=2.2)=>{const a=Math.round((x-N.x0)/h),b=Math.round((z-N.z0)/h);let best=-1,bd=1e9;for(let r=0;r<=R/h;r++){if(r*h>bd)break;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!=r)continue;const c=cells.get(key(a+i,b+j));if(c)for(const k of c){const d=Math.hypot(px(k)-x,pz(k)-z,(Y[k]-y)*wy);if(d<bd){bd=d;best=k}}}}return best};
const g=new Float32Array(n),from=new Int32Array(n),seen=new Int32Array(n);let run=0;
const route=(s,e)=>{if(s<0||e<0)return null;run++;const heap=[],H=new Float32Array(n),ex=px(e),ez=pz(e),ey=Y[e];
 const push=i=>{let k=heap.length;heap.push(i);while(k){const p=k-1>>1;if(H[heap[p]]<=H[i])break;heap[k]=heap[p];k=p}heap[k]=i},pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){let k=0;for(;;){let c=2*k+1;if(c>=heap.length)break;if(c+1<heap.length&&H[heap[c+1]]<H[heap[c]])c++;if(H[heap[c]]>=H[l])break;heap[k]=heap[c];k=c}heap[k]=l}return r};
 g[s]=0;from[s]=-1;seen[s]=run;push(s);const done=new Uint8Array(n);
 while(heap.length){const i=pop();if(i==e)break;if(done[i])continue;done[i]=1;for(let dx=-1;dx<2;dx++)for(let dz=-1;dz<2;dz++){if(!dx&&!dz)continue;const c=cells.get(key(X[i]+dx,Z[i]+dz));if(!c)continue;for(const j of c){const dy=Y[j]-Y[i];if(Math.abs(dy)>(dx&&dz?.5:.46))continue;const w=g[i]+Math.hypot(dx*h,dz*h,dy)*(1+(C[j]<150?(150-C[j])/75:0));if(seen[j]!=run||w<g[j]-1e-5){seen[j]=run;g[j]=w;from[j]=i;H[j]=w+Math.hypot(px(j)-ex,pz(j)-ez,Y[j]-ey);push(j)}}}}
 if(seen[e]!=run)return null;const p=[];for(let i=e;i>=0;i=from[i])p.push(i);p.reverse();
 const see=(a,b)=>{const d=Math.hypot(px(b)-px(a),pz(b)-pz(a)),m=Math.ceil(d/.12);if(d>7)return false;let y=Y[a];for(let k=1;k<=m;k++){const t=k/m,i=at(px(a)+(px(b)-px(a))*t,y,pz(a)+(pz(b)-pz(a))*t,.32);if(i<0||C[i]<82)return false;y=Y[i]}return Math.abs(y-Y[b])<.46};
 const o=[p[0]];let a=0;while(a<p.length-1){let b=a+1;for(let k=Math.min(p.length-1,a+34);k>a+1;k--)if(see(p[a],p[k])){b=k;break}o.push(p[b]);a=b}
 return o.map(i=>[px(i),Y[i],pz(i)])};
return{at,nearest,route,pos:i=>[px(i),Y[i],pz(i)],size:n}};
