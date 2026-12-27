(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=.125,i=.56,m=e=>{let t=Math.floor(e/2)*2,n=e-t;return(t+(n<=1?n*2*i:2*i+(n-1)*2*.43999999999999995))*h},e=(e,t=1)=>[...e.replace(/[\s|]/g,``)].flatMap((e,n)=>e===`.`?[]:[{s:n,len:t,v:e===`x`?1:e===`o`?.62:.35}]),t=(e,t=1)=>e.flatMap((e,n)=>e.map(([e,r,i])=>({s:n*16+e,len:r,v:t,m:i}))),a=40,o=43,s=45,c=71,l=69,u=67,d=74,f=76,p=79,n=t([[[0,3,c],[3,3,c],[6,2,d],[8,3,f],[11,3,d],[14,2,c]],[[0,3,l],[3,3,l],[6,2,c],[8,6,l]],[[0,3,c],[3,3,c],[6,2,d],[8,3,f],[11,3,p],[14,2,f]],[[0,3,d],[3,3,c],[6,2,l],[8,8,u]]]);n.map(e=>({...e,m:{[c]:d,[d]:e.s>=48?p:78,[f]:p,[l]:72,[u]:c,[p]:83}[e.m]}));var r={tick:e(`x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.oo | x.o.x.o.x.o.x.o. | x.o.x.o.x.oox.oo`),bullet:e(`x...x...x...x..o | x...x...x...x... | x...x...x...x..o | x...x...x..ox.o.`),bus:e(`....x.......x... | ....x.......x..o | ....x.......x... | ....x..o....x...`,2),pothole:e(`x............... | x.....x.....x... | x............... | x.....x.....x.x.`,3),cow:e(`x..x..x...x.x... | x..x..x...x.x... | x..x..x...x.x... | x..x..x...x.x.xx`,2),truck:t([[[0,3,a],[3,3,a],[6,2,o],[8,3,s],[11,3,o],[14,2,a]],[[0,3,a],[3,3,a],[6,2,o],[8,3,47],[11,3,s],[14,2,38]],[[0,3,a],[3,3,a],[6,2,o],[8,3,s],[11,3,o],[14,2,a]],[[0,3,a],[3,3,a],[6,2,o],[8,3,47],[11,3,50],[14,2,47]]]),auto:e(`x-ox-ox-x-ox-ox- | x-ox-ox-x-ox-ox- | x-ox-ox-x-ox-ox- | x-ox-ox-x-oxooxx`).map(e=>({...e,m:e.s>=60?e.s<62?o:s:a})),taxi:t([[[14,1.4,u]],[[8,1.6,u],[11,1.4,u],[12,2.6,l]],[[14,1.4,u]],[[8,1.6,c],[11,1.4,c],[12,3,l]]]),scooter:n,whistle:e(`................ | ................ | ................ | x.x.x.o.x.x.....`,1)},g=[o,50,a,48],_=[[3,2,0,0,0,3],[-1,5,7,7,7,5],[0,2,2,0,0,0],[-1,3,2,0,1,0]],v=[40,45,50,55,59,64],y={kick:e(`x.....x.x.....x. | x.....x.x..x.... | x.....x.x.....x. | x.....x.x.x.....`),snare:e(`....x.......x... | ....x.......x... | ....x.......x... | ....x.......x.xx`),hat:e(`x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.o. | x.o.x.o.x.o.x.o. | x.o.x.o.x.o.o...`),dhol:e(`x.....x...x...x. | x.....x...x.x... | x.....x...x...x. | x.....x...x.x.x.`),stick:e(`..xo..xo.oxo..xo | ..xo..xo.oxoxoxo | ..xo..xo.oxo..xo | ..xo..xooxoxxoxo`),chug:e(`x..x..x.x..x..x. | x..x..x.x..x..x. | x..x..x.x..x..x. | x..x..x.x..x..x.`).map(e=>({...e,len:[3,3,2,3,3,2][[0,3,6,8,11,14].indexOf(e.s%16)]})),stab:e(`................ | ..........x.x... | ................ | ........x..x..x.`,2)},b={chaos:0,whistle:1,count:2,groove:3,join:4,full:24,rise:28,moo:31.25,sky:32,solo:40,all:48,last:56,green:60},x=[`bullet`,`bus`,`truck`,`cow`,`auto`,`pothole`,`taxi`,`scooter`],S={bullet:{plate:`KA 00 A 0440`,name:`Motorcycle`,part:`kick drum`},bus:{plate:`KA 00 E 0082`,name:`City bus`,part:`snare, by air brake`},truck:{plate:`KA 00 E 0041`,name:`Truck`,part:`bass`},cow:{plate:`KA 00 MOO 1`,name:`Cow`,part:`cowbell, obviously`},auto:{plate:`KA 00 G 0196`,name:`Auto`,part:`rhythm guitar`},pothole:{plate:`KA 00 D 0147`,name:`Pothole`,part:`floor tom`},taxi:{plate:`KA 00 A 0110`,name:`Taxi`,part:`horn section`},scooter:{plate:`KA 00 E 0330`,name:`Delivery`,part:`the hook`}},C=8,w=class{hits;at;constructor(e){this.hits=e,this.at=Float32Array.from(e,e=>m(e.s))}sum(e,t,n=1.2,r=0){if(e<r-.02)return 0;let i=(e%C+C)%C,a=0;for(let o=0;o<this.at.length;o++){let s=i-this.at[o];s<0&&(s+=C),s<n&&e-s>=r-.02&&(a+=t(s,this.hits[o],o))}return a}last(e,t=0){if(e<t-.02)return;let n=(e%C+C)%C,r=1e9,i=-1;for(let e=0;e<this.at.length;e++){let t=n-this.at[e];t<0&&(t+=C),t<r&&(r=t,i=e)}return e-r>=t-.02?[this.hits[i],r,i]:void 0}between(e,t,n){for(let r=Math.floor(e/C)*C;r<t;r+=C)for(let i=0;i<this.at.length;i++){let a=r+this.at[i];a>=e&&a<t&&n(a,this.hits[i])}}},T=(e,t=7,n=20)=>e<=0?0:Math.exp(-t*e)*Math.sin(n*e)*1.7,E=(e,t=8)=>e<0?0:Math.exp(-t*e),D=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),O=(e,t,n)=>e+(t-e)*n,k=(e,t,n)=>{let r=D((n-e)/(t-e));return r*r*(3-2*r)},A=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),j=Math.PI/180,ee=[`x`,`y`,`z`,`d`,`tilt`,`turn`,`fov`,`blur`,`focus`],M=(e,t,n,r=0,i=0)=>{let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=Math.hypot(a,o,s);return{x:t[0],y:t[1],z:t[2],d:c,tilt:Math.asin(-o/c)/j,turn:Math.atan2(s,a)/j,fov:n,blur:r,focus:i||c}},te=e=>e<.95?M([94.6,1.65,1],[118,2.9,.6],38,.005,7):M([94.6,1.65,.1],[118,2.9,.1],38,.005,7.6),N=(e,t,n,r,i,a,o,s,c=0)=>{let l=Math.tan(o*j/2),u=Math.max(i/l/s,a/l);return{x:e,y:0,z:t,d:u,tilt:n,turn:r,fov:o,blur:c,focus:u}},ne=e=>{let t=e.tilt*j,n=e.turn*j;return[e.x-Math.cos(t)*Math.cos(n)*e.d,e.y+Math.sin(t)*e.d,e.z-Math.cos(t)*Math.sin(n)*e.d]},re=(e,t,n)=>{let r={...e};for(let i of ee)r[i]=i===`d`||i===`focus`?Math.exp(O(Math.log(e[i]),Math.log(t[i]),n)):O(e[i],t[i],n);return r};function ie(e){let t=e.length,n=e.map(e=>e[0]),r=(t,n)=>n===`d`||n===`focus`?Math.log(e[t][1][n]):e[t][1][n],i=Object.fromEntries(ee.map(i=>{let a=Array.from({length:t-1},(e,t)=>(r(t+1,i)-r(t,i))/(n[t+1]-n[t]));return[i,e.map((e,r)=>r===0||r===t-1||a[r-1]*a[r]<=0?0:3*(n[r+1]-n[r-1])/((2*n[r+1]-n[r]-n[r-1])/a[r-1]+(n[r+1]+n[r]-2*n[r-1])/a[r]))]}));return a=>{if(a<=n[0])return e[0][1];if(a>=n[t-1])return e[t-1][1];let o=0;for(;n[o+1]<a;)o++;let s=n[o+1]-n[o],c=(a-n[o])/s,l=c*c,u=l*c,d={};for(let e of ee){let t=(2*u-3*l+1)*r(o,e)+(u-2*l+c)*s*i[e][o]+(3*l-2*u)*r(o+1,e)+(u-l)*s*i[e][o+1];d[e]=e===`d`||e===`focus`?Math.exp(t):t}return d}}var ae=class{px=0;py=0;shake=0;calm=!1;last=te(16/9);from=this.last;t0=-1e9;len=1;ease(e,t){this.from={...this.last},this.t0=e,this.len=Math.max(.001,t)}hurry(e,t){this.t0+this.len>e+t&&this.ease(e,t)}apply(e,t,n,r){let i=D((r-this.t0)/this.len),a=i*i*i*(i*(6*i-15)+10),o=a<1?re(this.from,t,a):{...t};this.last=o;let s=+!this.calm,c=D(1-Math.log10(Math.max(1,o.d/20))/1.4,.12,1),l=this.shake*s,u=o.turn+s*c*(.34*Math.sin(r*.47)+.15*Math.sin(r*1.13+1)+this.px*2.2)+l*Math.sin(r*61)*.8,d=Math.min(89.9,o.tilt+s*c*(.22*Math.sin(r*.61+2)+.1*Math.sin(r*1.37)-this.py*1.3)+l*Math.sin(r*53+1)*.6)*j,f=u*j,p=o.x-Math.cos(d)*Math.cos(f)*o.d,m=o.z-Math.cos(d)*Math.sin(f)*o.d,h=Math.max(.35,o.y+Math.sin(d)*o.d);e.position.set(p,h,m),e.up.set(0,1,0),e.lookAt(o.x,o.y,o.z);let g=o.d<60?Math.max(1,Math.min(1.62,(1.6/n)**.55)):1;return e.fov=2*Math.atan(Math.tan(o.fov*j/2)*g)/j,e.aspect=n,e.near=D(h*.06,.15,5),e.far=9e3,e.updateProjectionMatrix(),o}},oe=1e3,se=1001,ce=1002,P=1003,le=1004,ue=1005,de=1006,fe=1007,pe=1008,me=1009,he=1010,ge=1011,_e=1012,ve=1013,ye=1014,be=1015,xe=1016,Se=1017,Ce=1018,we=1020,Te=35902,Ee=35899,et=1021,tt=1022,nt=1023,rt=1026,it=1027,at=1028,ot=1029,st=1030,ct=1031,lt=1033,ut=33776,F=33777,dt=33778,ft=33779,pt=35840,I=35841,mt=35842,L=35843,R=36196,ht=37492,gt=37496,_t=37488,vt=37489,yt=37490,bt=37491,xt=37808,St=37809,Ct=37810,wt=37811,Tt=37812,Et=37813,en=37814,tn=37815,nn=37816,rn=37817,an=37818,on=37819,sn=37820,cn=37821,ln=36492,un=36494,dn=36495,fn=36283,pn=36284,mn=36285,hn=36286,gn=2300,_n=2301,vn=2302,yn=2303,bn=2400,xn=2401,Sn=2402,Cn=3200,wn=`srgb`,Tn=`srgb-linear`,En=`linear`,er=`srgb`,tr=7680,nr=35044,rr=35048,ir=`300 es`,ar=2e3;function or(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sr={};function cr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function lr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=lr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=lr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ur(...e){let t=e.join(` `);t in sr||(sr[t]=!0,z(...e))}var dr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mr=1234567,hr=Math.PI/180,gr=180/Math.PI;function _r(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pr[e&255]+pr[e>>8&255]+pr[e>>16&255]+pr[e>>24&255]+`-`+pr[t&255]+pr[t>>8&255]+`-`+pr[t>>16&15|64]+pr[t>>24&255]+`-`+pr[n&63|128]+pr[n>>8&255]+`-`+pr[n>>16&255]+pr[n>>24&255]+pr[r&255]+pr[r>>8&255]+pr[r>>16&255]+pr[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function vr(e,t){return(e%t+t)%t}function yr(e,t,n){return(1-n)*e+n*t}function br(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sr(e,t){if(t.constructor===Float32Array)return e;let n=xr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cr(e,t){if(t.constructor===Float32Array)return e;let n=xr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var wr={DEG2RAD:hr,RAD2DEG:gr,generateUUID:_r,clamp:V,euclideanModulo:vr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yr,damp:function(e,t,n,r){return yr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(mr=e);let t=mr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*hr},radToDeg:function(e){return e*gr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:br,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Cr,denormalize:Sr},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ei.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ei.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Er.copy(this).projectOnVector(e),this.sub(Er)}reflect(e){return this.sub(Er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Er=new U,ei=new Tr,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ur(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ti.makeScale(e,t)),this}rotate(e){return ur(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ti.makeRotation(-e)),this}translate(e,t){return ur(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ti=new W,ni=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ri=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ii(e.r),e.g=ii(e.g),e.b=ii(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?En:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Tn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:r,transfer:er,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),e}();function ii(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ai(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var oi,si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oi===void 0&&(oi=or(`canvas`)),oi.width=e.width,oi.height=e.height;let t=oi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=or(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ii(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ii(t[e]/255)*255):t[e]=ii(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ci=0,li=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ui(r[t].image)):e.push(ui(r[t]))}else e=ui(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ui(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var di=0,fi=new U,pi=class e extends fr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=de,o=pe,s=nt,c=me,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=_r(),this.name=``,this.source=new li(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fi).x}get height(){return this.source.getSize(fi).y}get depth(){return this.source.getSize(fi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case ce:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case ce:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null,pi.DEFAULT_MAPPING=300,pi.DEFAULT_ANISOTROPY=1;var K=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mi=class extends fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new K(0,0,e,t),this.scissorTest=!1,this.viewport=new K(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new li(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hi=class extends mi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gi=class extends pi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_i=class extends pi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),i=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bi,e,xi)}lookAt(e,t,n){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Si.crossVectors(n,wi),Si.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Si.crossVectors(n,wi)),Si.normalize(),Ci.crossVectors(wi,Si),r[0]=Si.x,r[4]=Ci.x,r[8]=wi.x,r[1]=Si.y,r[5]=Ci.y,r[9]=wi.y,r[2]=Si.z,r[6]=Ci.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(r[0],r[1],r[2]).length(),o=vi.set(r[4],r[5],r[6]).length(),s=vi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yi.copy(this);let c=1/a,l=1/o,u=1/s;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ar,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vi=new U,yi=new q,bi=new U(0,0,0),xi=new U(1,1,1),Si=new U,Ci=new U,wi=new U,Ti=new q,Ei=new Tr,ea=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ti.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ti,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ei.setFromEuler(this),this.setFromQuaternion(Ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ea.DEFAULT_ORDER=`XYZ`;var ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},na=0,ra=new U,ia=new Tr,aa=new q,oa=new U,sa=new U,ca=new U,la=new Tr,ua=new U(1,0,0),da=new U(0,1,0),fa=new U(0,0,1),pa={type:`added`},ma={type:`removed`},ha={type:`childadded`,child:null},ga={type:`childremoved`,child:null},_a=class e extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=_r(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ea,r=new Tr,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new W}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(ua,e)}rotateY(e){return this.rotateOnAxis(da,e)}rotateZ(e){return this.rotateOnAxis(fa,e)}translateOnAxis(e,t){return ra.copy(e).applyQuaternion(this.quaternion),this.position.add(ra.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ua,e)}translateY(e){return this.translateOnAxis(da,e)}translateZ(e){return this.translateOnAxis(fa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(sa,oa,this.up):aa.lookAt(oa,sa,this.up),this.quaternion.setFromRotationMatrix(aa),r&&(aa.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(aa),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,ca),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,la,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_a.DEFAULT_UP=new U(0,1,0),_a.DEFAULT_MATRIX_AUTO_UPDATE=!0,_a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var va=class extends _a{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ya={type:`move`},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new va,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new va,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new va,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ya)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new va;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=vr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=xa[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return G.workingToColorSpace(Ta.copy(this),e),Math.round(V(Ta.r*255,0,255))*65536+Math.round(V(Ta.g*255,0,255))*256+Math.round(V(Ta.b*255,0,255))}getHexString(e=wn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=wn){G.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca);let n=yr(Sa.h,Ca.h,t),r=yr(Sa.s,Ca.s,t),i=yr(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new J;J.NAMES=xa;var Ea=class extends _a{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},eo=new U,to=new U,no=new U,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=new U,lo=new U,uo=new K,fo=new K,po=new K,mo=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),eo.subVectors(e,t),r.cross(eo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){eo.subVectors(r,t),to.subVectors(n,t),no.subVectors(e,t);let a=eo.dot(eo),o=eo.dot(to),s=eo.dot(no),c=to.dot(to),l=to.dot(no),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ro)!==null&&ro.x>=0&&ro.y>=0&&ro.x+ro.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ro)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ro.x),s.addScaledVector(a,ro.y),s.addScaledVector(o,ro.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,n),po.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(uo,i.x),a.addScaledVector(fo,i.y),a.addScaledVector(po,i.z),a}static isFrontFacing(e,t,n,r){return eo.subVectors(n,t),to.subVectors(e,t),eo.cross(to).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return eo.subVectors(this.c,this.b),to.subVectors(this.a,this.b),eo.cross(to).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;io.subVectors(r,n),ao.subVectors(i,n),so.subVectors(e,n);let s=io.dot(so),c=ao.dot(so);if(s<=0&&c<=0)return t.copy(n);co.subVectors(e,r);let l=io.dot(co),u=ao.dot(co);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(io,a);lo.subVectors(e,i);let f=io.dot(lo),p=ao.dot(lo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ao,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(io,a).addScaledVector(ao,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ho=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_o.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_o.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_o.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_o):_o.fromBufferAttribute(r,t),_o.applyMatrix4(e.matrixWorld),this.expandByPoint(_o);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_o),_o.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),Eo.subVectors(this.max,To),yo.subVectors(e.a,To),bo.subVectors(e.b,To),xo.subVectors(e.c,To),So.subVectors(bo,yo),Co.subVectors(xo,bo),wo.subVectors(yo,xo);let t=[0,-So.z,So.y,0,-Co.z,Co.y,0,-wo.z,wo.y,So.z,0,-So.x,Co.z,0,-Co.x,wo.z,0,-wo.x,-So.y,So.x,0,-Co.y,Co.x,0,-wo.y,wo.x,0];return!ns(t,yo,bo,xo,Eo)||(t=[1,0,0,0,1,0,0,0,1],!ns(t,yo,bo,xo,Eo))?!1:(es.crossVectors(So,Co),t=[es.x,es.y,es.z],ns(t,yo,bo,xo,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_o).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_o).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(go[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),go[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),go[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),go[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),go[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),go[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),go[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),go[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(go)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},go=[new U,new U,new U,new U,new U,new U,new U,new U],_o=new U,vo=new ho,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new U,ts=new U;function ns(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ts.fromArray(e,a);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),s=t.dot(ts),c=n.dot(ts),l=r.dot(ts);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rs=new U,is=new H,as=0,os=class extends fr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:as++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=nr,this.updateRanges=[],this.gpuType=be,this.version=0,this._normalizationScale=e===void 0?void 0:xr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cr(e,this.array):Math.round(e*t)}},ss=class extends os{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cs=class extends os{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ls=class extends os{constructor(e,t,n){super(new Float32Array(e),t,n)}},us=new ho,ds=new U,fs=new U,ps=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?us.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ds,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(fs)),this.expandByPoint(ds.copy(e.center).sub(fs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ms=0,hs=new q,gs=new _a,_s=new U,vs=new ho,ys=new ho,bs=new U,xs=class e extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=_r(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cs:ss)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hs.makeRotationFromQuaternion(e),this.applyMatrix4(hs),this}rotateX(e){return hs.makeRotationX(e),this.applyMatrix4(hs),this}rotateY(e){return hs.makeRotationY(e),this.applyMatrix4(hs),this}rotateZ(e){return hs.makeRotationZ(e),this.applyMatrix4(hs),this}translate(e,t,n){return hs.makeTranslation(e,t,n),this.applyMatrix4(hs),this}scale(e,t,n){return hs.makeScale(e,t,n),this.applyMatrix4(hs),this}lookAt(e){return gs.lookAt(e),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ls(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vs.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(this.boundingBox.min,vs.min),this.boundingBox.expandByPoint(bs),bs.addVectors(this.boundingBox.max,vs.max),this.boundingBox.expandByPoint(bs)):(this.boundingBox.expandByPoint(vs.min),this.boundingBox.expandByPoint(vs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(vs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ys.setFromBufferAttribute(n),this.morphTargetsRelative?(bs.addVectors(vs.min,ys.min),vs.expandByPoint(bs),bs.addVectors(vs.max,ys.max),vs.expandByPoint(bs)):(vs.expandByPoint(ys.min),vs.expandByPoint(ys.max))}vs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bs.fromBufferAttribute(a,t),o&&(_s.fromBufferAttribute(e,t),bs.add(_s)),r=Math.max(r,n.distanceToSquared(bs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new os(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new os(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bs.fromBufferAttribute(e,t),bs.normalize(),e.setXYZ(t,bs.x,bs.y,bs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new os(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=nr,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_r()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ws=new U,Ts=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix4(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyNormalMatrix(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.transformDirection(e),this.setXYZ(t,ws.x,ws.y,ws.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){cr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new os(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cr(e,this.data.array):Math.round(e*t)}},Es=new U,ec=new U,tc=new W,nc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Es.subVectors(n,t).cross(ec.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tc.getNormalMatrix(e),r=this.coplanarPoint(Es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rc=0,ic=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=_r(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new nc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ac=new U,oc=new U,sc=new U,cc=new U,lc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ac)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ac.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ac.copy(this.origin).addScaledVector(this.direction,t),ac.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oc.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(oc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=cc.dot(this.direction),s=-cc.dot(sc),c=cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oc).addScaledVector(sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ac.subVectors(e.center,this.origin);let n=ac.dot(this.direction),r=ac.dot(ac)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ac)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,P=se*oe-ce*ae,le=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=ne*(P*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uc=class extends ic{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dc=new q,fc=new lc,pc=new ps,mc=new U,hc=new U,gc=new U,_c=new U,vc=new U,yc=new U,bc=new U,xc=new U,Sc=class extends _a{constructor(e=new xs,t=new uc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){yc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(vc.fromBufferAttribute(s,e),a?yc.addScaledVector(vc,r):yc.addScaledVector(vc.sub(t),r))}t.add(yc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),fc.copy(e.ray).recast(e.near),pc.containsPoint(fc.origin)===!1&&(fc.intersectSphere(pc,mc)===null||fc.origin.distanceToSquared(mc)>(e.far-e.near)**2)||(dc.copy(i).invert(),fc.copy(e.ray).applyMatrix4(dc),(n.boundingBox===null||fc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,hc),e.getVertexPosition(c,gc),e.getVertexPosition(l,_c);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xc.copy(s),xc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xc);return c<n.near||c>n.far?null:{distance:c,point:xc.clone(),object:e}}(e,t,n,r,hc,gc,_c,bc);if(u){let e=new U;mo.getBarycoord(bc,hc,gc,_c,e),i&&(u.uv=mo.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=mo.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=mo.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};mo.getNormal(hc,gc,_c,t.normal),u.face=t,u.barycoord=e}return u}var wc=class extends pi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tc=class extends os{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ec=new ps,el=new H(.5,.5),tl=new U,nl=class{constructor(e=new nc,t=new nc,n=new nc,r=new nc,i=new nc,a=new nc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ar,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ec)}intersectsSprite(e){return Ec.center.set(0,0,0),Ec.radius=.7071067811865476+el.distanceTo(e.center),Ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rl=new q,il=class e{constructor(){this.coordinateSystem=ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nl),n[e].setFromProjectionMatrix(rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},al=class extends ic{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new U,sl=new U,cl=new q,ll=new lc,ul=new ps,dl=new U,fl=new U,pl=class extends _a{constructor(e=new xs,t=new al){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ol.fromBufferAttribute(t,e-1),sl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ol.distanceTo(sl);e.setAttribute(`lineDistance`,new ls(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ul.radius+=i,e.ray.intersectsSphere(ul)===!1)return;cl.copy(r).invert(),ll.copy(e.ray).applyMatrix4(cl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ml(this,e,ll,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ml(this,e,ll,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ml(this,e,ll,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ml(this,e,ll,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ol.fromBufferAttribute(s,i),sl.fromBufferAttribute(s,a),n.distanceSqToSegment(ol,sl,dl,fl)>r)return;dl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dl);if(!(c<t.near||c>t.far))return{distance:c,point:fl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hl=new U,gl=new U,_l=class extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hl.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hl.distanceTo(gl);e.setAttribute(`lineDistance`,new ls(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vl=class extends pi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends pi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bl=class extends pi{constructor(e,t,n=ye,r,i,a,o=P,s=P,c,l=rt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new li(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xl=class extends bl{constructor(e,t=ye,n=301,r,i,a=P,o=P,s,c=rt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cl=class e extends xs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ls(c,3)),this.setAttribute(`normal`,new ls(l,3)),this.setAttribute(`uv`,new ls(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wl=class e extends xs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ls(p,3)),this.setAttribute(`normal`,new ls(m,3)),this.setAttribute(`uv`,new ls(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Tl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(eu(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(eu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function El(e){let t={};for(let n=0;n<e.length;n++){let r=Tl(e[n]);for(let e in r)t[e]=r[e]}return t}function eu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var nu={clone:Tl,merge:El},ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,au=class extends ic{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ou=class extends au{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},su=class extends ic{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Cn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cu=class extends ic{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var du=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fu=class extends du{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bn,endingEnd:bn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xn:i=e,o=2*t-n;break;case Sn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xn:a=e,s=2*n-t;break;case Sn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hu=class extends du{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vu(n,t,g,y,r);i[p]=gu(x,o,_,b,m)}return i}};function gu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _u(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_u(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lu(t,this.TimeBufferType),this.values=lu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lu(e.times,Array),values:lu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uu(e.settings)&&(n.settings={inTangents:lu(e.settings.inTangents,Array),outTangents:lu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gn:t=this.InterpolantFactoryMethodDiscrete;break;case _n:t=this.InterpolantFactoryMethodLinear;break;case vn:t=this.InterpolantFactoryMethodSmooth;break;case yn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gn;case this.InterpolantFactoryMethodLinear:return _n;case this.InterpolantFactoryMethodSmooth:return vn;case this.InterpolantFactoryMethodBezier:return yn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uu(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uu(this.settings)&&(xu(this.settings.inTangents,e),xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yu.prototype.ValueTypeName=``,yu.prototype.TimeBufferType=Float32Array,yu.prototype.ValueBufferType=Float32Array,yu.prototype.DefaultInterpolation=_n;var Su=class extends yu{constructor(e,t,n){super(e,t,n)}};Su.prototype.ValueTypeName=`bool`,Su.prototype.ValueBufferType=Array,Su.prototype.DefaultInterpolation=gn,Su.prototype.InterpolantFactoryMethodLinear=void 0,Su.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}};Cu.prototype.ValueTypeName=`color`;var wu=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}};wu.prototype.ValueTypeName=`number`;var Tu=class extends du{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Eu=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}};Eu.prototype.ValueTypeName=`quaternion`,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends yu{constructor(e,t,n){super(e,t,n)}};ed.prototype.ValueTypeName=`string`,ed.prototype.ValueBufferType=Array,ed.prototype.DefaultInterpolation=gn,ed.prototype.InterpolantFactoryMethodLinear=void 0,ed.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends yu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`vector`;var nd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var id=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ad=class{constructor(e){this.manager=e===void 0?id:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ad.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var od=new WeakMap,sd=class extends ad{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=od.get(a);e===void 0&&(e=[],od.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=or(`img`);function s(){l(),t&&t(this);let n=od.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}od.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nd.remove(`image:${e}`);let n=od.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}od.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cd=class extends ad{constructor(e){super(e)}load(e,t,n,r){let i=new pi,a=new sd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ld=new U,ud=new Tr,dd=new U,fd=class extends _a{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ld,ud,dd),dd.x===1&&dd.y===1&&dd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ld,ud,dd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ld,ud,dd),dd.x===1&&dd.y===1&&dd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ld,ud,dd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pd=new U,md=new H,hd=new H,gd=class extends fd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pd.x,pd.y).multiplyScalar(-e/pd.z),pd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pd.x,pd.y).multiplyScalar(-e/pd.z)}getViewSize(e,t){return this.getViewBounds(e,md,hd),t.subVectors(hd,md)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_d=class extends fd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends xs{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},yd=-90,bd=1,xd=class extends _a{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gd(yd,bd,e,t);r.layers=this.layers,this.add(r);let i=new gd(yd,bd,e,t);i.layers=this.layers,this.add(i);let a=new gd(yd,bd,e,t);a.layers=this.layers,this.add(a);let o=new gd(yd,bd,e,t);o.layers=this.layers,this.add(o);let s=new gd(yd,bd,e,t);s.layers=this.layers,this.add(s);let c=new gd(yd,bd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sd=class extends gd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cd=RegExp(`[\\[\\]\\.:\\/]`,`g`),wd=`[^\\[\\]\\.:\\/]`,Td=`((?:WC+[\\/:])*)`.replace(`WC`,wd),Ed=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wd),ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wd),tf=RegExp(`^`+Td+`([^\\[\\]:\\/]+)?`+Ed+ef+`$`),nf=[`material`,`materials`,`bones`,`map`],rf=class{constructor(e,t,n){let r=n||af.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},af=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cd,``)}static parseTrackName(e){let t=tf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};af.Composite=rf,af.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},af.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},af.prototype.GetterByBindingType=[af.prototype._getValue_direct,af.prototype._getValue_array,af.prototype._getValue_arrayElement,af.prototype._getValue_toArray],af.prototype.SetterByBindingTypeAndVersioning=[[af.prototype._setValue_direct,af.prototype._setValue_direct_setNeedsUpdate,af.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[af.prototype._setValue_array,af.prototype._setValue_array_setNeedsUpdate,af.prototype._setValue_array_setMatrixWorldNeedsUpdate],[af.prototype._setValue_arrayElement,af.prototype._setValue_arrayElement_setNeedsUpdate,af.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[af.prototype._setValue_fromArray,af.prototype._setValue_fromArray_setNeedsUpdate,af.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var of=class extends Ss{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function sf(e,t,n,r){let i=function(e){switch(e){case me:case he:return{byteLength:1,components:1};case _e:case ge:case xe:return{byteLength:2,components:1};case Se:case Ce:return{byteLength:2,components:4};case ye:case ve:case be:return{byteLength:4,components:1};case Te:case Ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case et:return e*t;case at:case ot:return e*t/i.components*i.byteLength;case st:case ct:return e*t*2/i.components*i.byteLength;case tt:return e*t*3/i.components*i.byteLength;case nt:case lt:return e*t*4/i.components*i.byteLength;case ut:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case L:return Math.max(e,16)*Math.max(t,8)/4;case pt:case mt:return Math.max(e,8)*Math.max(t,8)/2;case R:case ht:case _t:case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case yt:case bt:case xt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case St:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ct:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ln:case un:case dn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fn:case pn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mn:case hn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function cf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lf(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},uf={basic:{uniforms:El([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:El([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:El([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:El([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:El([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:El([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:El([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:El([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:El([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:El([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:El([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:El([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:El([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};uf.physical={uniforms:El([uf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var df={r:0,b:0,g:0},ff=new q,pf=new W;pf.set(-1,0,0,0,1,0,0,0,1);function mf(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(df,tu(e)),n.buffers.color.setClear(df.r,df.g,df.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Sc(new Cl(1,1,1),new au({name:`BackgroundCubeMaterial`,uniforms:Tl(uf.backgroundCube.uniforms),vertexShader:uf.backgroundCube.vertexShader,fragmentShader:uf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ff.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pf),l.material.toneMapped=G.getTransfer(i.colorSpace)!==er,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Sc(new wl(2,2),new au({name:`BackgroundMaterial`,uniforms:Tl(uf.background.uniforms),vertexShader:uf.background.vertexShader,fragmentShader:uf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==er,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function hf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _f(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nc,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yf=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Cl(5,5,5),i=new au({name:`CubemapFromEquirect`,uniforms:Tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Sc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=de),new xd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bf=256,xf=3,Sf=20,Cf=256,wf=16,Tf=3,Ef=new U,ep=new J,tp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xd(1,10,null),this._boxMesh=new Sc(new Cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ef}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ep));let h=new xd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,br(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=np(e,!1,!1),n=Math.log2(e)-xf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=rp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tf)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function np(e,t,n){return new yf(e,{minFilter:pe,generateMipmaps:t,type:xe,colorSpace:Tn,depthBuffer:n})}function rp(e,t,n){return new au({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ip(){return rp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ap(){return rp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function op(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ur(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?cs:ss)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function up(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function dp(e,t,n){let r=new WeakMap,i=new K;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gi(h,p,m,u);g.type=be,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mp(e,t,n,r,i,a){let o=new hi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xs;u.setAttribute(`position`,new ls([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ls([0,2,0,0,2,0],2));let d=new ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Sc(u,d),p=new _d(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hi(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}),c=new hi(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bl(t,n),a===!0&&(l.format=it,l.type=we)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hp=new pi,gp=new bl(1,1),_p=new xl(1),vp=new gi,yp=new _i,bp=new vl,xp=[],Sp=[],Cp=new Float32Array(16),wp=new Float32Array(9),Tp=new Float32Array(4);function Ep(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xp[i];if(a===void 0&&(a=new Float32Array(i),xp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function em(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nm(e,t){let n=Sp[t];n===void 0&&(n=new Int32Array(t),Sp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2fv(this.addr,t),tm(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(em(n,t))return;e.uniform3fv(this.addr,t),tm(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4fv(this.addr,t),tm(n,t)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Tp.set(r),e.uniformMatrix2fv(this.addr,!1,Tp),tm(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;wp.set(r),e.uniformMatrix3fv(this.addr,!1,wp),tm(n,r)}}function lm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Cp.set(r),e.uniformMatrix4fv(this.addr,!1,Cp),tm(n,r)}}function um(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2iv(this.addr,t),tm(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3iv(this.addr,t),tm(n,t)}}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4iv(this.addr,t),tm(n,t)}}function mm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2uiv(this.addr,t),tm(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3uiv(this.addr,t),tm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4uiv(this.addr,t),tm(n,t)}}function vm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vm(gp):hp,n.setTexture2D(t||a,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yp,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vm(_p):bp,n.setTextureCube(t||a,i)}function Sm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vp,i)}function Cm(e,t){e.uniform1fv(this.addr,t)}function wm(e,t){let n=Ep(t,this.size,2);e.uniform2fv(this.addr,n)}function Tm(e,t){let n=Ep(t,this.size,3);e.uniform3fv(this.addr,n)}function Em(e,t){let n=Ep(t,this.size,4);e.uniform4fv(this.addr,n)}function eh(e,t){let n=Ep(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function th(e,t){let n=Ep(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nh(e,t){let n=Ep(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rh(e,t){e.uniform1iv(this.addr,t)}function ih(e,t){e.uniform2iv(this.addr,t)}function ah(e,t){e.uniform3iv(this.addr,t)}function oh(e,t){e.uniform4iv(this.addr,t)}function sh(e,t){e.uniform1uiv(this.addr,t)}function ch(e,t){e.uniform2uiv(this.addr,t)}function lh(e,t){e.uniform3uiv(this.addr,t)}function uh(e,t){e.uniform4uiv(this.addr,t)}function dh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i),o;em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vm(gp):hp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yp,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=nm(n,i),o;em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vm(_p):bp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vp,a[e])}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rm;case 35664:return im;case 35665:return am;case 35666:return om;case 35674:return sm;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return hm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Sm}}(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Cm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return dh;case 35679:case 36299:case 36307:return fh;case 35680:case 36300:case 36308:case 36293:return ph;case 36289:case 36303:case 36311:case 36292:return mh}}(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function yh(e,t){e.seq.push(t),e.map[t.id]=t}function bh(e,t,n){let r=e.name,i=r.length;for(vh.lastIndex=0;;){let a=vh.exec(r),o=vh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yh(n,l===void 0?new hh(s,e,t):new gh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _h(s),yh(n,e)),n=e}}}var xh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ch=37297,wh=0,Th=new W;function Eh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var eg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tg=new U;function ng(e){return e!==``}function rg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ig(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function og(e){return e.replace(ag,sg)}function sg(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return og(n)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(e){return e.replace(cg,ug)}function ug(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pg={302:`ENVMAP_MODE_REFRACTION`},mg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ng).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ng).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ng).join(`
`)).length>0&&(g+=`
`)):(h=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ng).join(`
`),g=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=eg[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(Th,G.workingColorSpace,e);let t=`mat3( ${Th.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case En:return[t,`LinearTransferOETF`];case er:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(tg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tg.x.toFixed(4)}, ${tg.y.toFixed(4)}, ${tg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ng).join(`
`)),o=og(o),o=rg(o,n),o=ig(o,n),s=og(s),s=rg(s,n),s=ig(s,n),o=lg(o),s=lg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sh(i,i.VERTEX_SHADER,v),x=Sh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Eh(i,b,`vertex`),n=Eh(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ch)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gg=0,_g=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vg(e),t.set(e,n)),n}},vg=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function yg(e,t,n,r,i,a){let o=new ta,s=new _g,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=uf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=uf[t];n=nu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function bg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xg),r.length>1&&r.sort(t||Sg),i.length>1&&i.sort(t||Sg)}}}function wg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Cg,e.set(t,[i])):n>=r.length?(i=new Cg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new J};break;case`SpotLight`:n={position:new U,direction:new U,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var Eg=0;function e_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t_(e){let t=new Tg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Eg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n_(e){let t=new t_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n_(e),t.set(n,[a])):r>=i.length?(a=new n_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],s_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],c_=new q,l_=new U,u_=new U;function d_(e,t,n){let r=new nl,i=new H,a=new H,o=new K,s=new su,c=new cu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new au({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:i_,fragmentShader:a_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new xs;m.setAttribute(`position`,new os(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Sc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hi(i.x,i.y,{format:st,type:xe,minFilter:de,magFilter:de,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new bl(i.x,i.y,be),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=rt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new yf(i.x),d.map.depthTexture=new xl(i.x,ye)):(d.map=new hi(i.x,i.y),d.map.depthTexture=new bl(i.x,i.y,ye)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=rt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l_.setFromMatrixPosition(l.matrixWorld),e.position.copy(l_),u_.copy(e.position),u_.add(o_[t]),e.up.copy(s_[t]),e.lookAt(u_),e.updateMatrixWorld(),n.makeTranslation(-l_.x,-l_.y,-l_.z),c_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hi(i.x,i.y,{format:st,type:xe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f_(e,t){let n=new function(){let t=!1,n=new K,r=null,i=new K(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new K().fromArray(N),ie=new K().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):or(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?En:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===it,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let N={[oe]:e.REPEAT,[se]:e.CLAMP_TO_EDGE,[ce]:e.MIRRORED_REPEAT},ne={[P]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[ue]:e.NEAREST_MIPMAP_LINEAR,[de]:e.LINEAR,[fe]:e.LINEAR_MIPMAP_NEAREST,[pe]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Ce(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===it,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=sf(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=sf(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=we(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m_(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,__=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new au({vertexShader:h_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sc(new wl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v_=class extends fr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new __,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new gd;T.viewport=new K;let E=new gd;E.viewport=new K;let D=[T,E],O=new Sd,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ba,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?it:rt,a=_.stencil?we:ye);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hi(d.textureWidth,d.textureHeight,{format:nt,type:me,depthTexture:new bl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hi(f.framebufferWidth,f.framebufferHeight,{format:nt,type:me,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,ne=new cf;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new gd,o.layers.enable(n),o.viewport=new K,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Sl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},y_=new q,b_=new W;b_.set(-1,0,0,0,1,0,0,0,1);function x_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w_=null,T_=class{constructor(e={}){let{canvas:t=function(){let e=or(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=me}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([lt,ct,ot]),g=new Set([me,ye,_e,we,Se,Ce]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=wn;let j=0,ee=0,M=null,te=-1,N=null,ne=new K,re=new K,ie=null,ae=new J(0),oe=0,ce=t.width,P=t.height,le=1,ue=null,fe=null,he=new K(0,0,ce,P),ge=new K(0,0,ce,P),ve=!1,be=new nl,Te=new il,Ee=!1,et=!1,tt=new q,nt=new U,rt=new K,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ut(){return M===null?le:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,R,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){ft=new sp(F),ft.init(),nn=new m_(F,ft),pt=new _f(F,ft,e,nn),I=new f_(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),mt=new up(F),L=new bg,R=new p_(F,ft,I,L,pt,nn,mt),ht=new op(T),gt=new lf(F),rn=new hf(F,gt),_t=new cp(F,gt,mt,rn),vt=new fp(F,_t,gt,rn,mt),Et=new dp(F,pt,R),Ct=new vf(L),yt=new yg(T,ht,ft,pt,rn,Ct),bt=new x_(T,L),xt=new wg,St=new r_(ft),Tt=new mf(T,ht,I,vt,p,s),wt=new d_(T,vt,pt),an=new S_(F,mt,pt,I),en=new gf(F,ft,mt),tn=new lp(F,ft,mt),mt.programs=yt.programs,T.capabilities=pt,T.extensions=ft,T.properties=L,T.renderLists=xt,T.shadowMap=wt,T.state=I,T.info=mt}m!==1009&&(w=new mp(m,t.width,t.height,o,r,i));let sn=new v_(T,F);function cn(e){e.preventDefault(),cr(`WebGLRenderer: Context Lost.`),E=!0}function ln(){cr(`WebGLRenderer: Context Restored.`),E=!1;let e=mt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),mt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),L.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ee===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(ce,P,!1))},this.getSize=function(e){return e.set(ce,P)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,P=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,P*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,P=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),I.viewport(ne.copy(he).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),I.scissor(re.copy(ge).multiplyScalar(ut()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){I.setScissorTest(ve=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),Tt.dispose(),xt.dispose(),St.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(Ee===!0&&(et===!0||e!==N)){let t=e===N&&r.id===te;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,nt.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(w_===null&&(w_=new wc(C_,16,16,st,xe),w_.name=`DFG_LUT`,w_.minFilter=de,w_.magFilter=de,w_.wrapS=se,w_.wrapT=se,w_.generateMipmaps=!1,w_.needsUpdate=!0),w_)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,le,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}xh.upload(F,Tn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xh.upload(F,Tn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),et=this.localClippingEnabled,(Ee=Ct.init(this.clippingPlanes,et))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new cf;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,rt.z,s,t)}}else a.visible&&b.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ne.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hi(1,1,{generateMipmaps:!0,type:e?xe:me,minFilter:pe,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),at&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=it);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=St.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):be.setFromProjectionMatrix(tt,ar,t.reversedDepth),et=this.localClippingEnabled,Ee=Ct.init(this.clippingPlanes,et),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,fe),(at=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),Ee===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),at&&Tt.render(e),vn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(ne),I.scissor(re),I.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(he).multiplyScalar(le).floor(),re.copy(ge).multiplyScalar(le).floor(),ie=ve;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ne),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{let e=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nn.convert(l),nn.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:L.get(M).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},E_=e=>({value:e}),Z={uTime:E_(0),uBeat:E_(0),uEye:E_(new U),uDusk:E_(1),uLamp:E_(1),uTown:E_(1),uFog:E_(.0011),uMist:E_(0),uStill:E_(null),uStillAt:E_(new K(0,0,1,1)),uGlow:E_(null),uGlowAt:E_(new K(0,0,1,1)),uClose:E_(null),uCloseAt:E_(new K(0,0,1,1)),uBeamAt:E_([new U,new U]),uBeamTo:E_([new U(1,0,0),new U(1,0,0)]),uBeam:E_([new J(0,0,0),new J(0,0,0)]),uUpside:E_(0)},e1=`
  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ return n2(p) * .5 + n2(p * 2.03 + 7.) * .27 + n2(p * 4.1 + 3.) * .15 + n2(p * 8.3) * .08; }`,t1=`
  uniform float uTime, uBeat, uDusk, uLamp, uTown, uFog, uMist, uUpside; uniform vec3 uEye, uBeamAt[2], uBeamTo[2], uBeam[2]; uniform sampler2D uStill, uGlow, uClose; uniform vec4 uStillAt, uGlowAt, uCloseAt;
  vec3 skyAt(vec3 d){
    float y = max(d.y, 0.), a = .5 + .5 * d.x / max(length(d.xz), 1e-3), a2 = a * a;
    vec3 zen = mix(vec3(.0030, .0046, .0150), vec3(.030, .042, .165), uDusk);
    vec3 band = mix(mix(vec3(.0085, .0085, .0250), vec3(.105, .075, .27), uDusk), mix(vec3(.026, .012, .034), vec3(.62, .150, .34), uDusk), a2);
    vec3 low = mix(mix(vec3(.021, .017, .034), vec3(.20, .125, .33), uDusk), mix(vec3(.098, .040, .046), vec3(1.75, .52, .165), uDusk), a2 * a);
    vec3 c = mix(mix(zen, band, exp(-y * 2.1)), low, exp(-y * 7.)); return c * (d.y < 0. ? mix(1., .16, smoothstep(0., .22, -d.y)) : 1.); }
  vec3 skyOn(vec3 n){
    vec3 up = skyAt(normalize(vec3(n.x * .55, .72 + .4 * n.y, n.z * .55))), side = skyAt(normalize(vec3(n.x, .16, n.z) + vec3(1e-3, 0., 0.)));
    return mix(side * .62, up * 1.5 + side * .2, .5 + .5 * n.y) * (1. + .7 * uDusk) + vec3(.115, .085, .125) * uDusk + vec3(.034, .024, .022) * uLamp + vec3(.013, .021, .056) * (1. - uDusk) * (.4 + .9 * max(n.y, 0.)); }
  vec3 mist(vec2 p){ vec2 b = (p - uGlowAt.xy) / uGlowAt.zw, e = abs(b - .5) * 2.; return uMist > 0. ? (textureLod(uGlow, b, 3.).rgb * .55 + textureLod(uGlow, b, 5.).rgb * .45) * uMist * smoothstep(1., .92, max(e.x, e.y)) : vec3(0.); }
  vec3 still(vec2 p){ vec2 a = (p - uStillAt.xy) / uStillAt.zw; return all(lessThan(abs(a - .5), vec2(.5))) ? textureLod(uStill, a, 0.).rgb * uLamp : vec3(0.); }
  vec4 pool(vec2 p){
    vec4 g = vec4(0.); vec2 b = (p - uGlowAt.xy) / uGlowAt.zw, c = (p - uCloseAt.xy) / uCloseAt.zw;
    vec2 e = abs(c - .5) * 2.; float k = 1. - smoothstep(.86, .98, max(e.x, e.y));
    if (k < 1. && all(lessThan(abs(b - .5), vec2(.5)))) g += textureLod(uGlow, b, 0.) * (1. - k);
    if (k > 0.) g += textureLod(uClose, c, 0.) * k; return g; }
  vec3 ray(int i, vec3 p, vec3 n){ vec3 l = p - uBeamAt[i]; float d = length(l); l /= d; return uBeam[i] * smoothstep(.80, .985, dot(l, uBeamTo[i])) * max(-dot(n, l), 0.) / (1. + d * d * .035); }
  vec3 beam(vec3 p, vec3 n){ return ray(0, p, n) + (uBeam[1].r > 0. ? ray(1, p, n) : vec3(0.)); }
  /** @param shut 0..1, how much of the surroundings can be seen from here */
  vec3 lit(vec3 alb, float rough, float metal, float shut, vec3 face, vec3 p){
    vec3 v = normalize(uEye - p); float into = min(dot(face, v), 0.); vec3 n = normalize(face - v * into * 1.02); float nv = clamp(dot(n, v), .03, 1.), graze = 1. - nv, graze2 = graze * graze;
    vec4 g = pool(p.xz + n.xz * 1.15); vec3 post = still(p.xz + n.xz * .5); float hug = exp(-max(p.y, 0.) * .9), dark = 1. - min(g.a, .9) * hug * (1. - .55 * max(n.y, 0.));
    // light from the road reaches a face from the side it looks towards, and gives up a few metres above the ground
    vec3 road = (g.rgb + post * .4) * exp(-max(p.y - .25, 0.) * 1.15) * (.55 + .3 * n.y) + post * (1. - smoothstep(6.6, 8.6, p.y)) * max(.34 + .62 * n.y, .06); g.rgb += post;
    vec3 one = ray(0, p, n), two = uBeam[1].r > 0. ? ray(1, p, n) : vec3(0.), on = (skyOn(n) * dark + road + one + two) * shut;
    vec3 f0 = mix(vec3(.04), alb, metal), F = f0 + (max(vec3(1. - rough), f0) - f0) * (graze2 * graze2 * graze), r = reflect(-v, n);
    float open = mix(smoothstep(-.12, .34, r.y), .8, rough * .6), gloss = (1. - rough) * (1. - rough); vec3 env = mix(skyOn(r), skyAt(r) * open, gloss) + g.rgb * exp(-max(p.y - .3, 0.) * 1.1) * (1. - smoothstep(-.3, .5, r.y)) * .5;
    vec3 ha = normalize(v - normalize(p - uBeamAt[0])), hb = normalize(v - normalize(p - uBeamAt[1])); float hard = mix(12., 220., gloss); vec3 glint = (one * pow(max(dot(n, ha), 0.), hard) + two * pow(max(dot(n, hb), 0.), hard)) * mix(.4, 9., gloss);
    return alb * (1. - metal) * on + F * (env * mix(shut, 1., .3) + glint) + mist(p.xz); }
  vec3 air(vec3 c, vec3 p){ vec3 d = p - uEye; float l = length(d); vec3 k = skyAt(normalize(vec3(d.x, max(d.y, 0.) * .35 + l * .015, d.z))); float thick = uFog * exp(-max(min(p.y, uEye.y), 0.) * .006); return mix(c, k * .82, 1. - exp(-l * thick)); }`,n1=`precision highp float; precision highp int; precision highp sampler2D;
`,r1=`uniform mat4 projectionMatrix, viewMatrix, modelMatrix;
`;function i1(e,t,n,r={},i={}){return new ou({name:e,glslVersion:ir,uniforms:{...Z,...r},vertexShader:n1+r1+t,fragmentShader:`${n1}out vec4 o;
${e1}${t1}
${n}`,...i})}var a1=`vec2 turn(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
`,o1=`in vec3 position; out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,s1=`precision highp float; precision highp sampler2D; in vec2 v; out vec4 o;
`,c1=`uniform sampler2D tDepth; uniform vec2 uClip;
  float dist(vec2 p){ float z = textureLod(tDepth, p, 0.).r * 2. - 1.; return 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)); }`,l1=`
  // one broken pixel would spread through every blur after it
  vec3 clean(vec3 c){ return min(max(c, vec3(0.)), vec3(80.)); }
  uniform float uFocus, uBlur, uMaxR, uH;
  // signed radius in half-size pixels: below zero is in front of the focus
  float coc(float d){ return clamp(uBlur * uH * (1. - uFocus / d), -uMaxR, uMaxR); }`,Q=e=>({value:e}),u1=class{u;mat;constructor(e,t,n={},r={}){this.u=t,this.mat=new ou({glslVersion:ir,vertexShader:o1,fragmentShader:s1+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,...r})}},d1={uSeen:Q(null),uClip:Q(new H(.1,100)),uSize:Q(new H(1,1)),uFocus:Q(8),uBlur:Q(0),uMaxR:Q(40)},f1=class{canvas;quality;renderer;width=1;height=1;specks=new Ea;quad=new Sc(new xs);flat=new Ea;eye=new _d(-1,1,1,-1,0,1);movers=new Ea;past=[];empty=!0;then=0;main;half;near;near2;blurred;comp;ldr;mips=[];streaks=[];prevVP=new q;vp=new q;ivp=new q;fresh=!0;pre=new u1(`${c1}${l1} uniform sampler2D tColor; uniform vec2 uPx;
    void main(){ vec4 a = vec4(0.); float nearest = 1e9, w = 0.;
      for (int i = 0; i < 4; i++){ vec2 p = v + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 c = clean(textureLod(tColor, p, 0.).rgb); float d = dist(p), r = coc(d);
        float k = (abs(r) + .05) / (1. + max(c.r, max(c.g, c.b)) * .25); a.rgb += min(c, vec3(60.)) * k; w += k; if (d < nearest) { nearest = d; a.a = r; } }
      o = vec4(a.rgb / w, a.a); }`,{tColor:Q(null),tDepth:Q(null),uClip:Q(new H),uPx:Q(new H),uFocus:Q(1),uBlur:Q(0),uMaxR:Q(20),uH:Q(1)});grow=new u1(`uniform sampler2D t; uniform vec2 uPx; uniform int uMode;
    void main(){ float m = 0.;
      if (uMode == 0) { for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) m = max(m, -textureLod(t, v + (vec2(x, y) - 1.5) * uPx, 0.).a); }
      else if (uMode == 1) { for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { float s = textureLod(t, v + vec2(x, y) * uPx, 0.).r; if (length(vec2(x, y)) * 4. <= s + 4.) m = max(m, s); } }
      else { for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m += textureLod(t, v + vec2(x, y) * uPx, 0.).r / 9.; }
      o = vec4(m, 0., 0., 1.); }`,{t:Q(null),uPx:Q(new H),uMode:Q(0)});gather;compose=new u1(`${c1}${l1} uniform sampler2D tColor, tBlur, tNear; uniform mat4 uIvp, uPrev; uniform float uShutter, uTime;
    vec3 look(vec2 p){ float d = dist(p), r = max(abs(coc(d)), textureLod(tNear, p, 0.).r); vec3 s = clean(textureLod(tColor, p, 0.).rgb); float k = smoothstep(.35, 1.1, r); return k > 0. ? mix(s, textureLod(tBlur, p, 0.).rgb, k) : s; }
    void main(){ vec2 p = v; float z = textureLod(tDepth, p, 0.).r; vec4 w = uIvp * vec4(p * 2. - 1., z * 2. - 1., 1.); w /= w.w; vec4 q = uPrev * w; vec2 was = q.xy / q.w * .5 + .5;
      vec2 vel = (p - was) * uShutter; float l = length(vel); if (l > .05) vel *= .05 / l; if (l * uH < 1. || q.w <= 0.) { o = vec4(look(p), 1.); return; }
      vec3 a = vec3(0.); float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453); for (int i = 0; i < 10; i++) a += look(p + vel * ((float(i) + j) / 10. - .5)); o = vec4(a / 10., 1.); }`,{tColor:Q(null),tDepth:Q(null),tBlur:Q(null),tNear:Q(null),uClip:Q(new H),uFocus:Q(1),uBlur:Q(0),uMaxR:Q(20),uH:Q(1),uIvp:Q(this.ivp),uPrev:Q(this.prevVP),uShutter:Q(.5),uTime:Q(0)});down=new u1(`uniform sampler2D t; uniform vec2 uPx; uniform float uFirst;
    vec3 s(float x, float y){ vec3 c = textureLod(t, v + vec2(x, y) * uPx, 0.).rgb; return uFirst > 0. ? c / (1. + max(c.r, max(c.g, c.b)) * .12) : c; }
    void main(){ vec3 c = s(0., 0.) * .125 + (s(-2., -2.) + s(2., -2.) + s(-2., 2.) + s(2., 2.)) * .03125 + (s(-2., 0.) + s(2., 0.) + s(0., -2.) + s(0., 2.)) * .0625 + (s(-1., -1.) + s(1., -1.) + s(-1., 1.) + s(1., 1.)) * .125;
      if (uFirst > 0.) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(.7, 2.6, m) * .92 + .08 * smoothstep(0., .8, m); } o = vec4(min(c, vec3(40.)), 1.); }`,{t:Q(null),uPx:Q(new H),uFirst:Q(0)});up=new u1(`uniform sampler2D t; uniform vec2 uPx; uniform float uK;
    void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(t, v + vec2(x, y) * uPx, 0.).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.; o = vec4(c * uK, 1.); }`,{t:Q(null),uPx:Q(new H),uK:Q(1)},{},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,transparent:!0});smear=new u1(`uniform sampler2D t; uniform float uPx, uFirst;
    void main(){ vec3 c = vec3(0.); for (int i = -4; i <= 4; i++) c += textureLod(t, v + vec2(float(i) * uPx, 0.), 0.).rgb * exp(-abs(float(i)) * .34); c *= .19; if (uFirst > 0.) c = max(c - .55, 0.); o = vec4(c, 1.); }`,{t:Q(null),uPx:Q(0),uFirst:Q(0)});wane=new u1(`uniform sampler2D t; uniform mat4 uIvp, uPrev; uniform float uKeep;
    void main(){ vec4 a = uIvp * vec4(v * 2. - 1., -1., 1.), b = uIvp * vec4(v * 2. - 1., 1., 1.); vec3 p = a.xyz / a.w, d = b.xyz / b.w - p; float k = (.8 - p.y) / d.y; vec4 w = uPrev * vec4(p + d * k, 1.); vec2 was = w.xy / w.w * .5 + .5;
      o = vec4(k > 0. && w.w > 0. && all(lessThan(abs(was - .5), vec2(.5))) ? max(textureLod(t, was, 0.).rgb * uKeep - .0015, 0.) : vec3(0.), 1.); }`,{t:Q(null),uIvp:Q(this.ivp),uPrev:Q(this.prevVP),uKeep:Q(0)});lay=new u1(`uniform sampler2D t; uniform float uK; void main(){ o = vec4(textureLod(t, v, 0.).rgb * uK, 1.); }`,{t:Q(null),uK:Q(1)},{},{blending:5,blendEquation:100,blendSrc:201,blendDst:201,transparent:!0});finish=new u1(`uniform sampler2D t, tBloom, tStreak; uniform float uBloom, uStreak, uExposure, uVignette, uGrain, uBlack, uSplit, uTime, uAspect, uRich, uDusk;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    vec3 film(vec3 x){ x *= .8; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec2 c = v - .5; float r2 = dot(c * vec2(uAspect, 1.), c * vec2(uAspect, 1.)); vec2 e = c * r2 * uSplit * .012; vec3 a = vec3(textureLod(t, v - e, 0.).r, textureLod(t, v, 0.).g, textureLod(t, v + e, 0.).b);
      a += textureLod(tBloom, v, 0.).rgb * uBloom + textureLod(tStreak, v, 0.).rgb * uStreak; a *= uExposure; a *= mix(1., 1. / (1. + r2 * 1.5) / (1. + r2 * .8), uVignette);
      a = uBlack >= 0. ? a * (1. - uBlack) : a * (1. - 14. * uBlack) + vec3(14., 12., 10.) * uBlack * uBlack * -uBlack;
      // very bright reds and ambers lose a little of their colour, as they do on film, instead of turning into flat patches
      float m = max(a.r, max(a.g, a.b)); a = mix(a, vec3(m), .13 * smoothstep(1.5, 16., m)); a = film(a); a = pow(a, vec3(1. / 2.2)); a = mix(a, a * a * (3. - 2. * a), .22);
      float l = dot(a, vec3(.3, .6, .1)); a = max(mix(vec3(l), a, uRich), 0.); a += vec3(.016, .006, .034) * (1. - l) * (1. - l) * (1. - max(uBlack, 0.));
      float n = hash(gl_FragCoord.xy + fract(uTime) * 311.) + hash(gl_FragCoord.xy * .71 + fract(uTime * 1.7) * 173.) - 1.; a += n * uGrain * (.35 + .65 * sqrt(l)) * (1. - l * .6); o = vec4(a, dot(a, vec3(.299, .587, .114))); }`,{t:Q(null),tBloom:Q(null),tStreak:Q(null),uBloom:Q(0),uStreak:Q(0),uExposure:Q(1),uVignette:Q(0),uGrain:Q(0),uBlack:Q(0),uSplit:Q(0),uTime:Q(0),uAspect:Q(1),uRich:Q(1),uDusk:Z.uDusk});smooth=new u1(`uniform sampler2D t; uniform vec2 uPx; uniform float uSoft;
    void main(){ vec4 m = textureLod(t, v, 0.); float n = textureLod(t, v + vec2(0., -1.) * uPx, 0.).a, s = textureLod(t, v + vec2(0., 1.) * uPx, 0.).a, e = textureLod(t, v + vec2(1., 0.) * uPx, 0.).a, w = textureLod(t, v + vec2(-1., 0.) * uPx, 0.).a;
      float lo = min(m.a, min(min(n, s), min(e, w))), hi = max(m.a, max(max(n, s), max(e, w))), range = hi - lo; if (range < max(.06, hi * .14)) { o = vec4(m.rgb, 1.); return; }
      float nw = textureLod(t, v + vec2(-1., -1.) * uPx, 0.).a, ne = textureLod(t, v + vec2(1., -1.) * uPx, 0.).a, sw = textureLod(t, v + vec2(-1., 1.) * uPx, 0.).a, se = textureLod(t, v + vec2(1., 1.) * uPx, 0.).a;
      vec2 d = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se)); float k = max((nw + ne + sw + se) * .03125, .0078); d = clamp(d / (min(abs(d.x), abs(d.y)) + k), -8., 8.) * uPx;
      vec3 a = .5 * (textureLod(t, v + d * (1. / 3. - .5), 0.).rgb + textureLod(t, v + d * (2. / 3. - .5), 0.).rgb), b = a * .5 + .25 * (textureLod(t, v - d * .5, 0.).rgb + textureLod(t, v + d * .5, 0.).rgb);
      float l = dot(b, vec3(.299, .587, .114)); o = vec4(mix(m.rgb, l < lo || l > hi ? a : b, uSoft), 1.); }`,{t:Q(null),uPx:Q(new H),uSoft:Q(1)});constructor(e,t){this.canvas=e,this.quality=t;let n=this.renderer=new T_({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1,alpha:!1});n.toneMapping=0,n.info.autoReset=!1,n.setPixelRatio(1),n.outputColorSpace=Tn,this.gather=new u1(`uniform sampler2D t, tNear; uniform vec2 uPx;
      void main(){ vec4 m = textureLod(t, v, 0.); float mine = abs(m.a), front = textureLod(tNear, v, 0.).r, R = max(mine, front); if (R < .4) { o = vec4(m.rgb, 1.); return; }
        float gap = R * 1.77 / sqrt(float(N)), lod = max(0., log2(gap) - .35); vec3 a = m.rgb; float w = 1.;
        for (int i = 0; i < N; i++) { float f = (float(i) + .5) / float(N), r = sqrt(f) * R, g = float(i) * 2.39996323; vec2 q = v + vec2(cos(g) * .92, sin(g)) * r * uPx; vec4 s = textureLod(t, q, lod);
          float k = s.a < 0. ? -s.a : (s.a > m.a ? min(s.a, max(mine, -m.a) * 1.6 + .5) : s.a), b = smoothstep(r - gap * .7 - .5, r + gap * .7 + .5, k) * mix(.72, 1.18, f); a += s.rgb * b; w += b; }
        o = vec4(a / w, 1.); }`,{t:Q(null),tNear:Q(null),uPx:Q(new H)},{N:t===`high`?80:t===`medium`?48:26}),this.quad.geometry.setAttribute(`position`,new ls([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad.frustumCulled=!1,this.flat.add(this.quad)}resize(e,t){if(e=Math.max(8,Math.round(e)),t=Math.max(8,Math.round(t)),e===this.width&&t===this.height&&this.main)return;this.width=e,this.height=t,this.renderer.setSize(e,t,!1);for(let e of[this.main,this.half,this.near,this.near2,this.blurred,this.comp,this.ldr,...this.mips,...this.streaks,...this.past])e?.dispose();let n=(e,t,n={})=>new hi(Math.max(1,e|0),Math.max(1,t|0),{type:xe,depthBuffer:!1,minFilter:de,magFilter:de,...n}),r=new bl(e,t,ye);r.minFilter=r.magFilter=P,this.main=n(e,t,{depthBuffer:!0,samples:this.quality===`low`?0:4,depthTexture:r}),this.half=n(e/2,t/2,{generateMipmaps:!0,minFilter:pe}),this.near=n(e/8,t/8),this.near2=n(e/8,t/8),this.blurred=n(e/2,t/2),this.comp=n(e,t),this.ldr=n(e,t,{type:me}),this.mips=[];for(let r=1,i=e/2,a=t/2;r<8&&a>4;r++,i/=2,a/=2)this.mips.push(n(i,a));this.streaks=[n(e/8,t/8),n(e/8,t/8)];{let r=this.quality===`high`?1:2;this.past=[n(e/r,t/r),n(e/r,t/r)]}this.empty=this.fresh=!0}run(e,t,n=!1){this.quad.material=e.mat,this.renderer.setRenderTarget(t),this.renderer.autoClear=n,this.renderer.render(this.flat,this.eye),this.renderer.autoClear=!0}prepare(e,t){let n=this.renderer,r=e=>{let t=new Ea;for(let n of e)t.add(new Sc(this.quad.geometry,n.mat));return t},i=this.quality===`low`;n.setRenderTarget(this.main);let a=[...e,this.specks,this.movers,r([this.pre,this.grow,this.gather,this.compose,this.down,this.up,this.smear,this.wane,this.lay,...i?[]:[this.finish]])].map(e=>n.compileAsync(e,t));return n.setRenderTarget(null),a.push(n.compileAsync(r([i?this.finish:this.smooth]),this.eye)),Promise.all(a)}cut(){this.fresh=!0}render(e,t,n,r){let i=this.renderer,{width:a,height:o}=this,s=[t.near,t.far];t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.ivp.copy(this.vp).invert(),this.fresh&&(this.prevVP.copy(this.vp),this.fresh=!1,this.empty=!0);let c=Math.min(.1,Math.max(.001,r-this.then));this.then=r,i.setRenderTarget(this.main),i.render(e,t);let l=Math.min(o*.05,44),u=o/2,d=n.blur>3e-4;for(let e of[this.pre,this.compose])e.u.uClip.value.set(...s),e.u.uFocus.value=n.focus,e.u.uBlur.value=d?n.blur:0,e.u.uMaxR.value=l,e.u.uH.value=u,e.u.tColor.value=this.main.texture,e.u.tDepth.value=this.main.depthTexture;if(d){this.pre.u.uPx.value.set(1/a,1/o),this.run(this.pre,this.half);let e=this.grow.u;e.t.value=this.half.texture,e.uMode.value=0,e.uPx.value.set(2/a,2/o),this.run(this.grow,this.near),e.uPx.value.set(8/a,8/o),e.t.value=this.near.texture,e.uMode.value=1,this.run(this.grow,this.near2),e.t.value=this.near2.texture,e.uMode.value=2,this.run(this.grow,this.near),this.gather.u.t.value=this.half.texture,this.gather.u.tNear.value=this.near.texture,this.gather.u.uPx.value.set(2/a,2/o),this.run(this.gather,this.blurred)}else i.setRenderTarget(this.near),i.clearColor();let f=this.compose.u;if(f.tBlur.value=this.blurred.texture,f.tNear.value=this.near.texture,f.uShutter.value=n.shutter,f.uTime.value=r%7,this.run(this.compose,this.comp),d1.uSeen.value=this.main.depthTexture,d1.uClip.value.set(...s),d1.uSize.value.set(a,o),d1.uFocus.value=n.focus,d1.uBlur.value=d?n.blur*o:0,d1.uMaxR.value=l*2,this.specks.children.some(e=>e.visible)&&(i.setRenderTarget(this.comp),i.autoClear=!1,i.render(this.specks,t),i.autoClear=!0),n.trail>0){let[e,r]=this.past;this.wane.u.t.value=e.texture,this.wane.u.uKeep.value=this.empty?0:Math.exp(-c/n.linger),this.run(this.wane,r),this.empty=!1,d1.uSize.value.set(r.width,r.height);for(let e of this.movers.children)e.material.uniforms.uStep.value=c;i.setRenderTarget(r),i.autoClear=!1,i.render(this.movers,t),i.autoClear=!0,d1.uSize.value.set(a,o),this.lay.u.t.value=r.texture,this.lay.u.uK.value=n.trail,this.run(this.lay,this.comp),this.past=[r,e]}else this.empty=!0;let p=this.comp;this.mips.forEach((e,t)=>{this.down.u.t.value=p.texture,this.down.u.uPx.value.set(1/p.width,1/p.height),this.down.u.uFirst.value=+!t,this.run(this.down,e),p=e});let[m,h]=this.streaks;this.smear.u.t.value=this.mips[2].texture,this.smear.u.uFirst.value=1,this.smear.u.uPx.value=8/a,this.run(this.smear,m),this.smear.u.uFirst.value=0,this.smear.u.t.value=m.texture,this.smear.u.uPx.value=32/a,this.run(this.smear,h),this.smear.u.t.value=h.texture,this.smear.u.uPx.value=120/a,this.run(this.smear,m);for(let e=this.mips.length-1;e>0;e--){let t=this.mips[e];this.up.u.t.value=t.texture,this.up.u.uPx.value.set(1/t.width,1/t.height),this.up.u.uK.value=.9,this.run(this.up,this.mips[e-1])}let g=this.finish.u;g.t.value=this.comp.texture,g.tBloom.value=this.mips[0].texture,g.tStreak.value=m.texture,g.uBloom.value=n.bloom*.2,g.uStreak.value=n.streak,g.uExposure.value=n.exposure,g.uVignette.value=n.vignette,g.uGrain.value=n.grain,g.uBlack.value=n.black,g.uSplit.value=n.split,g.uTime.value=r%13,g.uAspect.value=a/o,g.uRich.value=n.rich,this.quality===`low`?this.run(this.finish,null):(this.run(this.finish,this.ldr),this.smooth.u.t.value=this.ldr.texture,this.smooth.u.uPx.value.set(1/a,1/o),this.smooth.u.uSoft.value=n.soft,this.run(this.smooth,null)),this.prevVP.copy(this.vp)}},p1={street:{tick:.16,bullet:.62,bus:.34,truck:.4,cow:.2,auto:.34,pothole:.34,taxi:.22,scooter:.24,whistle:.06},town:{drums:.52,dhol:.3,bass:.42,guitars:.3,brass:.2,lead:.24,above:.15,scooter:.15,tick:.06,cow:.09}},m1=[`truck`,`bus`,`auto`,`taxi`,`hatch`,`suv`,`scooter`,`bike`],h1=Array.from({length:25},(e,t)=>40+t*2),g1=[`tick`,`bullet`,`bus`,`truck`,`cow`,`auto`,`pothole`,`taxi`,`scooter`,`whistle`,`drums`,`dhol`,`bass`,`guitars`,`brass`,`lead`,`above`],_1=[`idle`,`night`,`putt`],v1=[...m1.map(e=>`toot-${e}`),`chaos`,`tweet`,`hall`,`idle`,`tap`,...g1.slice(0,10),`climb`,`moo`,`thunk`,`boom`,...g1.slice(10),...h1.map(e=>`note-${e}`),`chord`,`drive`,`night`,`crank`,`putt`,`printer`],y1=[{n:`paint`,c:`#ffffff`,r:.3,k:1},{n:`paint2`,c:`#ffffff`,r:.34,k:2},{n:`trim`,c:`#17181a`,r:.55},{n:`tyre`,c:`#121213`,r:.88},{n:`chrome`,c:`#dde1e6`,r:.14,m:1},{n:`steel`,c:`#8b9096`,r:.4,m:.9},{n:`glass`,c:`#0b0f15`,r:.05,k:3},{n:`head`,c:`#f6f3ea`,r:.18,k:4},{n:`tail`,c:`#a50c0c`,r:.22,k:5},{n:`left`,c:`#d9700c`,r:.25,k:6},{n:`right`,c:`#d9700c`,r:.25,k:7},{n:`inside`,c:`#e9e2d0`,r:.7,k:8},{n:`plate`,c:`#efece2`,r:.5},{n:`plateY`,c:`#f3b80a`,r:.5},{n:`skin`,c:`#7d4e33`,r:.6,k:9},{n:`cloth`,c:`#ffffff`,r:.9,k:10},{n:`cloth2`,c:`#ffffff`,r:.92,k:11},{n:`helmet`,c:`#ffffff`,r:.2,k:12},{n:`wood`,c:`#7c5432`,r:.78},{n:`yellow`,c:`#f4b400`,r:.46},{n:`green`,c:`#0b6e3c`,r:.32},{n:`khaki`,c:`#a88c5c`,r:.88},{n:`white`,c:`#eeebe2`,r:.45},{n:`red`,c:`#b4101a`,r:.35},{n:`seat`,c:`#3b1c17`,r:.6},{n:`hair`,c:`#14100e`,r:.7},{n:`concrete`,c:`#8d8a84`,r:.9},{n:`dark`,c:`#26272b`,r:.8},{n:`decal`,c:`#ffffff`,r:.5,k:13},{n:`lit`,c:`#fff4e0`,r:.8,k:14},{n:`horn`,c:`#d8cbb2`,r:.5},{n:`hide`,c:`#cfc3b2`,r:.85,k:15},{n:`orange`,c:`#e5731a`,r:.45},{n:`blue`,c:`#1c5fae`,r:.34},{n:`pink`,c:`#e0608c`,r:.8},{n:`brass`,c:`#c89338`,r:.24,m:1},{n:`maple`,c:`#d9b274`,r:.42},{n:`jatoba`,c:`#4a2317`,r:.5},{n:`candy`,c:`#a8060f`,r:.16,m:.35},{n:`pearl`,c:`#efece2`,r:.35},{n:`teal`,c:`#0aa89b`,r:.42}],b1=Object.fromEntries(y1.map((e,t)=>[e.n,t])),x1=Array.from({length:48},()=>new K),S1=Array.from({length:48},()=>new K);y1.forEach((e,t)=>{let n=new J(e.c);x1[t].set(n.r,n.g,n.b,e.r),S1[t].set(e.m??0,e.k??0,0,0)});var C1={uMatA:{value:x1},uMatB:{value:S1},uAtlas:{value:null}},w1=class{p=[];n=[];a=[];i=[];t=[];quad(e,t,n=1,r=0,i=[[0,0],[1,0],[1,1],[0,1]]){let[a,o,,s]=e,c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],l=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(u[0],u[1],u[2])||1,f=this.p.length/3;return e.forEach((e,a)=>{this.p.push(e[0],e[1],e[2]),this.n.push(u[0]/d*127,u[1]/d*127,u[2]/d*127),this.a.push(b1[t],Math.round((typeof n==`number`?n:n[a])*255),r,0),this.t.push(...i[a])}),this.i.push(f,f+1,f+2,f,f+2,f+3),this}box(e,t,n,r,i,a,o,s={}){let c=s.front??0,l=s.back??0,u=s.side??0,d=s.open??1,f=s.foot??.5,p=s.tag??0,m=[f,f,d,d],h=[[e,n,i],[t,n,i],[t,n,a],[e,n,a]],g=[[e+l,r,i+u],[t-c,r,i+u],[t-c,r,a-u],[e+l,r,a-u]];return this.quad([h[3],h[2],g[2],g[3]],o,m,p),this.quad([h[1],h[0],g[0],g[1]],o,m,p),this.quad([h[2],h[1],g[1],g[2]],s.ends??o,m,p),this.quad([h[0],h[3],g[3],g[0]],s.ends??o,m,p),this.quad([g[3],g[2],g[1],g[0]],s.top??o,d,p),s.bottom&&this.quad([h[0],h[1],h[2],h[3]],o,f*.5,p),this}turned(e,t,n,r,i=10,a=1,o=0){for(let s=0;s+1<e.length;s++){let[c,l]=e[s],[u,d]=e[s+1],f=this.p.length/3,p=d-l,m=u-c,h=Math.hypot(p,m)||1;for(let g=0;g<=i;g++){let _=g/i*Math.PI*2,v=Math.cos(_),y=Math.sin(_);for(let[f,_,b]of[[c,l,s],[u,d,s+1]])this.p.push(t+f*v,_,n+f*y),this.n.push(v*p/h*127,-m/h*127,y*p/h*127),this.a.push(b1[r],Math.round((typeof a==`number`?a:a[b])*255),o,0),this.t.push(g/i,b/e.length);if(g<i){let e=f+g*2;this.i.push(e,e+1,e+3,e,e+3,e+2)}}}return this}shape(){return{pos:new Float32Array(this.p),nor:Int8Array.from(this.n,Math.round),att:new Uint8Array(this.a),uv:new Float32Array(this.t),idx:new Uint32Array(this.i)}}};function T1(e,t=!1){let n=t?new vd:new xs,r=e.att.length/4;return n.setAttribute(`position`,new os(e.pos,e.pos.length/r)),n.setAttribute(`unit`,new Tc(new Float32Array(1).fill(e.unit??1),1,!1,1e6)),n.boundingSphere=new ps(new U,1e5),n.setAttribute(`normal`,new os(e.nor,e.nor.length/r,!0)),n.setAttribute(`att`,new os(e.att,4)),e.uv&&n.setAttribute(`uv`,new os(e.uv,2,e.uv instanceof Uint16Array)),n.setIndex(new os(e.idx,1)),n}var E1={vert:`uniform vec4 uMatA[48], uMatB[48]; flat out vec4 vA, vB; out float vOpen; out vec3 vP, vN; out vec2 vU;`,frag:`flat in vec4 vA, vB; in float vOpen; in vec3 vP, vN; in vec2 vU; uniform sampler2D uAtlas;
    vec3 hue(float h){ float a = h * 6.2832; return clamp(.5 + .75 * vec3(cos(a), cos(a - 2.094), cos(a + 2.094)), 0., 1.); }
    vec3 art_ = vec3(0.); // what is painted here; read in main, because Direct3D will not have a discard any deeper than that
    vec3 shade(vec3 C, float seed, vec4 D){
      vec3 alb = vA.rgb, glow = vec3(0.); float rough = vA.a, metal = vB.x; int k = int(vB.y + .5); vec3 n = normalize(vN); float shut = vOpen * vOpen * .35 + vOpen * .65; vec3 dye = hue(h11(seed * (k == 10 ? 37. : 13.)));
      if (k == 1) alb = C; else if (k == 2) alb = mix(C, vec3(.86, .84, .78), .82);
      else if (k == 4) glow = vec3(1., .86, .64) * D.y * 14.; else if (k == 5) glow = vec3(1., .026, .012) * (D.x * 5.5 + D.y * 1.2 + .10);
      else if (k == 6) glow = vec3(1., .36, .02) * D.z * 14.; else if (k == 7) glow = vec3(1., .36, .02) * D.w * 14.; else if (k == 8) glow = alb * vec3(1., .82, .56) * .9 * uLamp;
      else if (k == 9) alb *= mix(vec3(.55, .5, .48), vec3(1.45, 1.4, 1.3), h11(seed * 91.)); else if (k == 10) alb = mix(dye, vec3(.8), .35 + .5 * h11(seed * 71.)) * (.25 + .6 * h11(seed * 53.)); else if (k == 11) alb = mix(vec3(.05, .07, .14), vec3(.32, .29, .25), h11(seed * 17.));
      else if (k == 12) alb = h11(seed * 29.) < .5 ? vec3(.04) : mix(dye, vec3(.75), .42) * mix(.25, .8, h11(seed * 43.)); else if (k == 13) alb = art_ * art_; else if (k == 14) glow = alb * 5. * uLamp;
      return lit(alb, rough, metal, shut, n, vP) + glow; }`},e0=(e,t={},n={})=>i1(`solid`,`in vec3 position; in vec3 normal; in vec4 att; in vec2 uv; in float unit; ${E1.vert} ${a1} ${e.head}
   void main(){ int m = int(att.x + .5); vA = uMatA[m]; vB = uMatB[m]; vOpen = att.y / 255.; vU = uv; vec3 p = position * unit, n = normal; ${e.place} vP = p; vN = n; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,`${E1.frag} ${e.takes??``} void main(){ if (uUpside > .5 && vP.y < 0.) discard; vec2 ux = dFdx(vU), uy = dFdy(vU); if (abs(vB.y - 13.) < .5) { vec4 t = textureGrad(uAtlas, vU, ux, uy); if (t.a < .5) discard; art_ = t.rgb; } ${e.cut?`if (${e.cut}) discard;`:``} vec3 c = shade(${e.color??`vec3(.5)`}, ${e.seed??`0.`}, ${e.lamps??`vec4(0.)`})${e.glow?` + ${e.glow}`:``}; o = vec4(air(c, vP), 1.); }`,{...C1,...t},n),t0=class{d;bin;constructor(e,t){this.d=e,this.bin=t}rows(e){let t=this.d.blobs[e];return{n:t.n,k:t.k,a:new Int16Array(this.bin,t.at,t.n*t.k)}}spacing(e){let{bridge:t,nut:n,nutX:r}=this.d;return t+(n-t)*Math.min(1.12,Math.max(-.2,e/r))}string(e,t){let{nutX:n,posts:r}=this.d;if(t<=n)return(e-2.5)*this.spacing(t);let i=(e-2.5)*this.spacing(n),[a,o]=r[e],s=Math.min(1,(t-n)/(a-n));return i+(o-i)*s}neckHalf(e){let t=this.d.scale;return(42+15*(648-e/t)/(648-181.84))*t/2}};async function n0(e){let t=async t=>{let n=await fetch(e+t);if(!n.ok)throw Error(`${t}: ${n.status}`);return n},[n,r]=await Promise.all([t(`plan.json`).then(e=>e.json()),t(`plan.bin`).then(e=>e.arrayBuffer())]);return new t0(n,r)}function r0(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var i0=[`auto`,`hatch`,`sedan`,`suv`,`bus`,`truck`,`scooter`,`bike`],a0={auto:[-1.4,.665,.515,.06],hatch:[-1.79,.71,.617,.085],sedan:[-2.045,.665,.557,.07],suv:[-2.07,.885,.72,.08],bus:[-5.14,1.02,1.06,.085],truck:[-3.87,.845,.93,.075],scooter:[-.87,.7,0,.06],bike:[-.985,.735,0,.052]},o0={auto:[1.37,.755,0,.085],hatch:[1.77,.625,.51,.09],sedan:[1.975,.715,.565,.118],suv:[2.04,.82,.6,.115],bus:[5.14,.74,.92,.11],truck:[3.8,1,.9,.12],scooter:[.625,.975,0,.07],bike:[.63,.955,0,.095]},s0={auto:[[`#0a6a3a`,8],[`#131514`,2]],hatch:[[`#e8e6e0`,7],[`#a9adb1`,4],[`#a5121b`,3],[`#1d4f8f`,2],[`#5a5e63`,3],[`#c9a227`,1],[`#74201f`,1],[`#1b1c1f`,2]],sedan:[[`#eceae4`,9],[`#b4b7ba`,3],[`#23262b`,3],[`#6b1a22`,1],[`#8b7e6a`,1]],suv:[[`#e9e7e1`,6],[`#191b1e`,3],[`#5d6268`,3],[`#7a1c1c`,1],[`#33503a`,1],[`#8a4a1f`,1]],bus:[[`#1f62b0`,5],[`#b3202a`,3],[`#2f7d4f`,2]],truck:[[`#d8681c`,4],[`#a83a1e`,2],[`#1d5a97`,2],[`#caa12a`,2],[`#2c6b50`,1]],scooter:[[`#1d3f78`,2],[`#8b1420`,3],[`#d8d6d0`,3],[`#2b2d31`,3],[`#1f8a86`,1],[`#c27a16`,1],[`#6e6f74`,2]],bike:[[`#111214`,5],[`#7c0f16`,3],[`#1b3c74`,1],[`#4a5a3a`,1],[`#8a8d92`,1]]},c0=`if (att.z < .5) { float a = iB.x, b = iB.y; p.y += iB.w; p.xy = vec2(p.x * cos(a) - (p.y - .4) * sin(a), .4 + p.x * sin(a) + (p.y - .4) * cos(a)); p.yz = vec2(.3 + (p.y - .3) * cos(b) - p.z * sin(b), (p.y - .3) * sin(b) + p.z * cos(b)); n.xy = turn(n.xy, a); n.yz = turn(n.yz, b); }
  p.xz = turn(p.xz, iA.w) + iA.xz; p.y += iA.y; n.xz = turn(n.xz, iA.w); if (uBye > .5 && m == 28 && vU.x < .5 && vU.y < .2083) vU.x += .5;`,l0=class{n;type;white;lane;turnNo;home;rows;len;wide;group=new va;lamps;spill;trails;mat;u={uBye:{value:0}};all;sets=[];cut=[230,34];constructor(e,t={},n=1){let r=e.rows(`jam`),i=r0(7),a=[],o=new Set(Object.values(e.d.named));for(let e=0;e<r.n;e++)(n>=1||o.has(e)||(r.a[e*7]<6?i()<n+.25:i()<n))&&a.push(e);let s=this.n=a.length;this.type=new Uint8Array(s),this.white=new Uint8Array(s),this.lane=new Uint8Array(s),this.turnNo=new Int16Array(s),this.home=new Float32Array(s*3),this.rows=new Float32Array(s*16),this.len=new Float32Array(s),this.wide=new Float32Array(s);let c=(e,t)=>{let n=t*e.reduce((e,t)=>e+t[1],0);for(let[t,r]of e)if((n-=r)<=0)return t;return e[0][0]},l=new J,u=r0(99);a.forEach((t,n)=>{let i=r.a,a=t*7,o=i0[i[a]];this.type[n]=i[a],this.home.set([i[a+1]/150,i[a+2]/150,i[a+3]/1e4],n*3),this.white[n]=i[a+4],this.lane[n]=i[a+5],this.turnNo[n]=i[a+6],[this.len[n],this.wide[n]]=e.d.size[o],l.set(c(s0[o],u())).multiplyScalar(.82+.3*u()),this.rows.set([this.home[n*3],0,this.home[n*3+1],this.home[n*3+2],0,0,u()*100,0,l.r,l.g,l.b,u(),1,0,0,0],n*16)});for(let[t,n]of Object.entries(e.d.named)){let e=a.indexOf(n);e>=0&&(this.named.set(t,e),this.stars.add(e))}{let e=this.named.get(`pothole`),t=[111.2,-6.5],n=this.home;if(e!==void 0){let r=-1;for(let i=0;i<s;i++)i!==e&&Math.hypot(n[i*3]-t[0],n[i*3+1]-t[1])<1.6&&(r=i);r>=0&&(n[r*3]=n[e*3],n[r*3+1]=n[e*3+1],n[r*3+2]=0),n.set([t[0],t[1],0],e*3);for(let t of[e,r])t>=0&&(this.rows[t*16]=n[t*3],this.rows[t*16+2]=n[t*3+1],this.rows[t*16+3]=n[t*3+2]);l.set(`#3f9fe0`),this.rows.set([l.r,l.g,l.b],e*16+8)}}this.mat=e0({head:`uniform float uBye; in vec4 iA, iB, iC, iD; flat out vec3 vC; flat out float vSeed; flat out vec4 vD;`,place:`${c0} vC = iC.rgb; vSeed = iB.z; vD = max(iD, 0.);`,takes:`flat in vec3 vC; flat in float vSeed; flat in vec4 vD;`,color:`vC`,seed:`vSeed`,lamps:`vD`},this.u);let d=Array(8).fill(0);for(let e of this.type)d[e]++;i0.forEach((e,n)=>{let r=t[e]??[];[r[0],r[1],r[2]??function(e){let t=new w1,n=(e,n,r,i,a,o,s)=>{let c=e/2,l=n/2;t.box(-c,c,.24,r,-l,l,`paint`,{front:.1,back:.06,side:.05,foot:.35}).box(a,o,r,i,-l+.06,l-.06,`glass`,{front:s,back:.32,side:.16,top:`paint`,foot:.9})},r=()=>{let n=a0[e],r=o0[e];for(let e of n[2]?[-1,1]:[0])t.box(n[0]-.03,n[0]+.1,n[1]-.09,n[1]+.09,e*n[2]-.14,e*n[2]+.14,`tail`,{open:1,foot:1});for(let e of r[2]?[-1,1]:[0])t.box(r[0]-.1,r[0]+.03,r[1]-.09,r[1]+.09,e*r[2]-.15,e*r[2]+.15,`head`,{open:1,foot:1})};if(e===`auto`)t.box(-1.34,.7,.22,.82,-.66,.66,`paint`,{back:.06,foot:.35}).box(.7,1.36,.3,.9,-.42,.42,`paint`,{front:.22,side:.1}).box(-1.26,.72,.82,1.36,-.6,.6,`dark`,{back:.1,side:.02,foot:.8}).box(-1.24,.86,1.36,1.72,-.64,.64,`yellow`,{front:.2,back:.2,side:.14});else if(e===`hatch`)n(3.56,1.6,.86,1.46,-1.74,.92,.62);else if(e===`sedan`)n(4.1,1.68,.86,1.44,-1.5,1.06,.68);else if(e===`suv`)n(4.26,1.76,1.04,1.8,-2.1,1,.42);else if(e===`bus`)t.box(-5.1,5.1,.34,1.3,-1.24,1.24,`paint`,{foot:.4}).box(-5.08,5.08,1.3,2.35,-1.21,1.21,`glass`,{foot:.95}).box(-5.1,5.1,2.35,3,-1.24,1.24,`paint2`,{side:.16,front:.1,back:.1}).box(-3.6,-1.2,3,3.18,-.7,.7,`concrete`,{side:.1});else if(e===`truck`)t.box(1.9,3.78,.5,2.5,-1.16,1.16,`paint`,{front:.12,side:.08,foot:.4}).box(2.1,3.82,1.42,2.1,-1,1,`glass`).box(-3.8,1.72,.92,2.2,-1.2,1.2,`paint`,{foot:.5,top:`dark`}).box(-3.8,1.72,2.2,2.28,-1.2,-1.06,`wood`).box(-3.8,1.72,2.2,2.28,1.06,1.2,`wood`).box(-3.4,1.3,2.05,2.62,-1,1,`wood`,{side:.1,open:.9}).box(-3.7,1.9,.5,.92,-.9,.9,`dark`);else{let n=e===`bike`?.13:.2;t.box(-.86,.55,.42,.8,-n,n,`paint`,{front:.2,back:.1,foot:.6}).box(-.9,-.36,.04,.58,-.07,.07,`tyre`).box(.42,.94,.04,.58,-.07,.07,`tyre`).box(.42,.58,.6,1.02,-.24,.24,`trim`,{side:.1}).box(-.42,-.02,.78,1.32,-.21,.21,`cloth`,{front:.08,side:.05,foot:.8}).box(-.3,.3,.62,.86,-.2,.2,`cloth2`,{foot:.7}).box(-.3,0,1.32,1.62,-.13,.13,`helmet`,{front:.05,back:.05,side:.04})}return r(),t.shape()}(e)].forEach((e,t)=>{if(!e||!d[n])return;let r=T1(e,!0),i=new of(new Float32Array((t===0?Math.min(d[n],160):d[n])*16),16,1);i.setUsage(rr),[`iA`,`iB`,`iC`,`iD`].forEach((e,t)=>r.setAttribute(e,new Ts(i,4,t*4)));let a=new Sc(r,this.mat);a.frustumCulled=!1,this.group.add(a),this.sets.push({kind:n,level:t,mesh:a,buf:i,geo:r,n:0})})});for(let e of this.sets){let t=this.sets.find(t=>t.kind===e.kind&&t.level===e.level+1)??this.sets.find(t=>t.kind===e.kind&&t.level===2);if(!t||t===e)continue;let n=e.plain=new vd;n.index=t.geo.index;for(let r of Object.keys(t.geo.attributes))n.setAttribute(r,(/^i[A-D]$/.test(r)?e.geo:t.geo).getAttribute(r));n.boundingSphere=e.geo.boundingSphere}this.all=new of(this.rows,16,1),this.all.setUsage(rr);let f=e=>({value:i0.map(t=>new K(...e[t]))}),p={value:i0.map(t=>new H(...e.d.size[t]))},m=new Tc(Float32Array.from(this.type),1),h=e=>{let t=new vd,n=[],r=[],i=[];for(let t=0;t<e;t++)n.push(-1,-1,1,-1,1,1,-1,1),r.push(t,t,t,t),i.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3);return t.setAttribute(`position`,new ls(n,2)),t.setAttribute(`which`,new ls(r,1)),t.setIndex(i),[`iA`,`iB`,`iC`,`iD`].forEach((e,n)=>t.setAttribute(e,new Ts(this.all,4,n*4))),t.setAttribute(`iType`,m),t.instanceCount=s,t.boundingSphere=new ps,t};this.lamps=new Sc(h(4),i1(`vehicle lamps`,`in vec2 position; in float which; in vec4 iA, iB, iC, iD; in float iType; uniform vec4 uTail[8], uNose[8]; uniform vec3 uEye; ${a1} ${d0}
      void main(){ int t = int(iType + .5); bool nose = which > 1.5; vec4 q = nose ? uNose[t] : uTail[t]; float s = mod(which, 2.) < .5 ? -1. : 1.; vec3 p = vec3(q.x + (nose ? .02 : -.02), q.y + iA.y + iB.w, q.z * s); p.xz = turn(p.xz, iA.w) + iA.xz; vec2 f = turn(vec2(nose ? 1. : -1., 0.), iA.w);
        vec3 to = normalize(uEye - p); float face = max(dot(to.xz, f) + .12, .34 * smoothstep(.62, .97, to.y)), on = nose ? iD.y : iD.x + .06; if (q.z == 0. && s > 0.) on = 0.; float seen = smoothstep(0., .5, face); lamp(p, q.w, (nose ? vec3(1., .83, .6) * 34. : vec3(1., .026, .014) * 11.) * on * seen, position, nose ? 1. : .8); }`,f0,{...d1,uTail:f(a0),uNose:f(o0)},u0)),this.lamps.frustumCulled=!1,this.spill=new Sc(h(3),i1(`vehicle spill`,`in vec2 position; in float which; in vec4 iA, iB, iC, iD; in float iType; uniform vec2 uDim[8]; uniform vec4 uRect; out vec2 vQ; out vec4 vK; flat out int vW; flat out vec2 vH; ${a1}
      void main(){ int t = int(iType + .5); vec2 h = uDim[t] * .5, c, e; vW = int(which + .5); float two = t > 5 ? .5 : 1.; if (vW == 0) { c = vec2(-h.x - .75, 0.); e = vec2(2.3, h.y + 1.3); vK = vec4(1.35, .036, .016, 0.) * iD.x * two; } else if (vW == 1) { c = vec2(h.x + 2.9, 0.); e = vec2(4.3, h.y + 1.2); vK = vec4(1.0, .84, .62, 0.) * iD.y * 1.15 * two; } else { c = vec2(0.); e = h + .5; vK = vec4(0., 0., 0., 1.); }
        vQ = position * (vW == 2 ? e : vec2(1.)); vH = h; vec2 p = turn(c + position * e, iA.w) + iA.xz; gl_Position = vec4((p - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,`in vec2 vQ; in vec4 vK; flat in int vW; flat in vec2 vH; void main(){ if (vW == 2) { vec2 d = abs(vQ) - vH + .14; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); o = vK * smoothstep(.36, -.12, r); } else { float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vK * r * r; } }`,{uDim:p,uRect:{value:new K}},{blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201,transparent:!0,depthTest:!1,depthWrite:!1,side:2})),this.spill.frustumCulled=!1,this.trails=new Sc(h(2),i1(`trails`,`in vec2 position; in float which; in vec4 iA, iD; in float iType; uniform vec4 uTail[8], uNose[8]; uniform vec2 uSize; uniform float uStep; out vec3 vC; out vec2 vQ; out float vZ; ${a1}
      void main(){ gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vZ = 1.; float speed = -iD.z; if (speed < .4 || iA.y < -50.) return; bool nose = which > .5; vec4 q = nose ? uNose[int(iType + .5)] : uTail[int(iType + .5)]; vec2 f = turn(vec2(1., 0.), iA.w); vec3 b = vec3(iA.x + f.x * q.x, q.y, iA.z + f.y * q.x), a = b; a.xz -= f * speed * uStep;
        vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.); if (A.w < 1. || B.w < 1.) return; vec2 m = .5 * uSize, p = A.xy / A.w * m, e = B.xy / B.w * m, d = e - p; float l = length(d); d = l > .01 ? d / l : vec2(1., 0.); float w = max(.24 * projectionMatrix[1][1] * m.y / B.w, .9) + .6; vec2 c = mix(p, e, position.x * .5 + .5) + (d * position.x + vec2(-d.y, d.x) * position.y) * w;
        vC = (nose ? vec3(1., .74, .42) * 1.5 * iD.y : vec3(1., .035, .018) * 2.6 * iD.x) * smoothstep(.4, 5., speed); vQ = position * vec2(l * .5 + w, w) / w; vQ.x = max(abs(vQ.x) - l * .5 / w, 0.); vZ = B.w; gl_Position = vec4(c / m * B.w, 0., B.w); }`,`in vec3 vC; in vec2 vQ; in float vZ; uniform sampler2D uSeen; uniform vec2 uClip, uSize; void main(){ float r = 1. - dot(vQ, vQ), z = textureLod(uSeen, gl_FragCoord.xy / uSize, 0.).r * 2. - 1.; if (r <= 0. || 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)) < vZ - 2.5) discard; o = vec4(vC * r, 1.); }`,{uTail:f(a0),uNose:f(o0),uStep:{value:1/60},...d1},{blending:5,blendEquation:104,blendSrc:201,blendDst:201,transparent:!0,depthTest:!1,depthWrite:!1,side:2})),this.trails.frustumCulled=!1}named=new Map;stars=new Set;planes=Array.from({length:6},()=>new nc);frustum=new nl(...this.planes);m=new q;coarse(e){for(let t of this.sets)t.plain&&(t.mesh.geometry=e?t.plain:t.geo)}update(e,t){let n=this.rows,r=e.position,i=t*.5/Math.tan(e.fov*Math.PI/360),a=this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes;for(let e of this.sets)e.n=0;let o=i0.map((e,t)=>[0,1,2].map(e=>this.sets.find(n=>n.kind===t&&n.level===e)));for(let e=0;e<this.n;e++){let t=e*16,s=n[t],c=n[t+1]+1,l=n[t+2],u=this.len[e]*.6+1;if(c<-50)continue;let d=!1;for(let e=0;e<6;e++){let t=a[e];if(t.normal.x*s+t.normal.y*c+t.normal.z*l+t.constant<-u){d=!0;break}}if(d&&Math.hypot(s-r.x,l-r.z)>4)continue;let f=Math.hypot(s-r.x,c-r.y,l-r.z),p=i*1.6/Math.max(f-u,.4),m=p>this.cut[0]||f<46&&this.stars.has(e)?0:p>this.cut[1]?1:2,h=o[this.type[e]],g=h[m]??h[m+1]??h[2];g.level===0&&g.n>=g.buf.count&&(g=h[1]??h[2]),g.buf.array.set(n.subarray(t,t+16),g.n++*16)}for(let e of this.sets)e.geo.instanceCount=e.n,e.plain&&(e.plain.instanceCount=e.n),e.mesh.visible=e.n>0,e.n&&(e.buf.clearUpdateRanges(),e.buf.addUpdateRange(0,e.n*16),e.buf.needsUpdate=!0);this.all.needsUpdate=!0}},u0={blending:5,blendSrc:201,blendDst:201,transparent:!0,depthTest:!1,depthWrite:!1},d0=`uniform sampler2D uSeen; uniform vec2 uClip, uSize; uniform float uFocus, uBlur, uMaxR, uUpside, uFog; out vec2 vQ; out vec3 vC; out vec2 vR;
  float away(vec2 p){ float z = textureLod(uSeen, p, 0.).r * 2. - 1.; return 2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)); }
  void lamp(vec3 p, float radius, vec3 c, vec2 corner, float halo){
    vec4 q = projectionMatrix * viewMatrix * vec4(p, 1.); float z = q.w; gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vR = vec2(1.); if (z < .05 || max(c.r, max(c.g, c.b)) < .004) return;
    float px = uSize.y * projectionMatrix[1][1] * .5 / z, own = radius * px, blur = min(abs(uBlur * (1. - uFocus / z)), uMaxR), r = max(sqrt(own * own + blur * blur), 1.05), wide = max(r * 1.15, own * 7. * halo + r); vec2 at = q.xy / q.w * .5 + .5, s = max(own, 1.) / uSize;
    float free = 1.; if (uUpside < .5) { free = 0.; for (int i = 0; i < 5; i++) { vec2 k = i == 0 ? vec2(0.) : vec2(i < 3 ? 1. : -1., i % 2 == 0 ? .8 : -.8); free += away(at + k * s) > z - .12 - z * .002 ? .2 : 0.; } } if (free <= 0.) return;
    // a lamp smaller than a pixel still looks brighter than it should, to the eye as to the lens
    float tiny = min(own / 1.05, 1.); vC = c * free * (own * own) / (r * r) * pow(max(tiny, 1e-3), -.75) * exp(-z * uFog * .8); vR = vec2(r / wide, r); vQ = corner; q.xy += corner * wide / uSize * 2. * q.w; q.z = min(q.z, q.w); gl_Position = q; }`,f0=`in vec2 vQ; in vec3 vC; in vec2 vR; void main(){ float d = length(vQ); if (d > 1.) discard; float e = d / vR.x, soft = min(.9, 1.4 / vR.y); float disc = smoothstep(1. + soft * .5, 1. - soft, e) * mix(1., .78 + .3 * e * e, smoothstep(3., 9., vR.y)); float h = 1. - d; o = vec4(vC * (disc + h * h * h * .045 / (.6 + .4 * vR.y)), 1.); }`,p0=`vec4 w_ = modelMatrix * vec4(p, 1.); p = w_.xyz; n = normalize(mat3(modelMatrix) * n);`,m0=class{near;group=new va;u={uC:{value:new J(1,1,1)},uSeed:{value:.5},uD:{value:new K}};levels;constructor(e,t=26,n=0){this.near=t;let r=e0({head:``,place:p0,takes:`uniform vec3 uC; uniform float uSeed; uniform vec4 uD;`,color:`uC`,seed:`uSeed`,lamps:`uD`},this.u,{side:n});this.levels=e.map(e=>new Sc(T1(e),r));for(let e of this.levels)e.frustumCulled=!1;this.group.add(...this.levels),this.pick(0)}pick(e){let t=e>this.near?this.levels.length-1:0;this.levels.forEach((e,n)=>e.visible=n===t)}},h0=new q,g0=new q;function _0(e,t,n){let r=e.rows,i=t*16,a=r[i+4],o=r[i+5];return n.makeTranslation(r[i],r[i+1],r[i+2]).multiply(g0.makeRotationY(-r[i+3])),n.multiply(h0.makeTranslation(0,.3,0)).multiply(g0.makeRotationX(o)).multiply(h0.makeTranslation(0,.1,0)).multiply(g0.makeRotationZ(a)).multiply(h0.makeTranslation(0,r[i+7]-.4,0)),n}var v0=class{root=new va;props=[];arms=[1,-1].map(e=>{let t=new va,n=new va,r=new va;return t.position.set(.004,1.385,.195*e),r.position.x=.26,n.add(r),t.add(n),{side:e,shoulder:t,upper:n,elbow:r,up:.1,out:.12,bend:.15,turn:0}});body=new va;baton;whistle;lean=0;twist=0;bob=0;constructor(e){let t=(t,n)=>{let r=new m0(e.get(t),22);return this.props.push(r),n.add(r.group),r.group};t(`cop`,this.body);for(let e of this.arms){t(`upper`,e.upper);let n=t(`fore`,e.elbow);e.side<0&&(n.rotation.x=Math.PI),this.body.add(e.shoulder)}this.baton=t(`baton`,this.arms[0].elbow),this.baton.position.set(.275,.01,-.01),this.baton.rotation.z=.25,this.root.add(this.body);{let e=new m0([new w1().turned([[0,-.013],[.019,-.013],[.0215,-.009],[.0215,.009],[.019,.013],[0,.013]],0,0,`chrome`,16).box(-.056,-.004,-.0085,.0085,.006,.0205,`chrome`,{bottom:!0}).box(-.004,.01,-.0088,.0088,.015,.0225,`dark`,{bottom:!0}).shape()],1e9);this.whistle=e.group,this.whistle.rotation.x=-Math.PI/2,this.whistle.position.set(.186,1.598,0),this.whistle.visible=!1,this.body.add(this.whistle)}}update(e){this.body.rotation.set(0,this.twist,-this.lean),this.body.position.y=this.bob;let t=e.distanceTo(this.root.position);for(let e of this.props)e.pick(t);for(let e of this.arms)e.shoulder.rotation.set(-e.out*e.side,0,0,`XYZ`),e.upper.rotation.set(0,e.turn*e.side,-Math.PI/2+e.up,`YZX`),e.elbow.rotation.set(0,0,e.bend);this.root.updateMatrixWorld(!0)}},y0={0:`1110111`,1:`0010010`,2:`1011101`,3:`1011011`,4:`0111010`,5:`1101011`,6:`1101111`,7:`1010010`,8:`1111111`,9:`1111011`,"-":`0001000`},b0=`in vec2 vU; in vec3 vP; uniform vec3 uTint; uniform float uOn, uKind; uniform sampler2D uFace; uniform vec2 uGrid;
  void main(){ vec2 q = vU * uGrid, id = floor(q), c = fract(q) - .5; vec2 fw = fwidth(q); float far_ = clamp(max(fw.x, fw.y) * 1.4 - .15, 0., 1.), d = length(c), lamp = mix(smoothstep(.40, .28, d) * 1.75, .62, far_), core = exp(-d * d * 26.) * (1. - far_); vec2 m = (id + .5) / uGrid; float on, edge = 1.;
    if (uKind < .5) { float r = length(m - .5) * 2.; edge = step(r, .97); on = uOn * edge * (.86 + .14 * h21(id)); if (length(vU - .5) > .5) discard; } else on = textureLod(uFace, m, 0.).r * uOn;
    vec3 base = vec3(.012, .012, .014) + .03 * uTint * edge * lamp; vec3 v = normalize(uEye - vP); o = vec4(air(base * (skyOn(-vec3(1., 0., 0.)) + .25) * 2. + (uTint * lamp + vec3(1.) * core * .5) * on, vP), 1.); }`,x0=class{group=new va;case_;red;amber;green;board;face;pen;said=``;dead={value:null};constructor(e){this.case_=new m0(e.get(`signal`),60),this.group.add(this.case_.group);let t=document.createElement(`canvas`);t.width=44,t.height=24,this.pen=t.getContext(`2d`,{willReadFrequently:!0}),this.face=new yl(t),this.face.magFilter=this.face.minFilter=P,this.face.generateMipmaps=!1,this.face.flipY=!1;let n=(e,t,n,r,i,a)=>{let o=new wl(t,n);o.rotateY(-Math.PI/2);let s=o.getAttribute(`uv`);for(let e=0;e<4;e++)s.setY(e,1-s.getY(e));let c={uTint:{value:new U(...r)},uOn:{value:0},uKind:{value:i},uGrid:{value:new H(...a)},uFace:i?{value:this.face}:this.dead},l=new Sc(o,i1(`leds`,`in vec3 position; in vec2 uv; out vec2 vU; out vec3 vP; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,b0,c));return l.position.set(-.955,e,0),l.frustumCulled=!1,this.group.add(l),c};this.red=n(.56,.45,.45,[9,.22,.1],0,[17,17]),this.amber=n(0,.45,.45,[8,2.6,.12],0,[17,17]),this.green=n(-.56,.45,.45,[.25,6.5,1.9],0,[17,17]),this.board=n(-1.27,1.1,.6,[9,.24,.1],1,[44,24]),this.board.uOn.value=1}say(e){if(e===this.said)return;this.said=e;let t=this.pen;t.fillStyle=`#000`,t.fillRect(0,0,44,24),t.fillStyle=`#fff`;let n=e.length,r=Math.round((44-n*10-(n-1)*4)/2);[...e].forEach((e,n)=>{let i=y0[e];if(!i)return;let a=r+n*14;[[1,0,8,3],[0,1,3,9],[7,1,3,9],[1,9,8,2],[0,10,3,9],[7,10,3,9],[1,17,8,3]].forEach((e,n)=>i[n]===`1`&&t.fillRect(a+e[0],2+e[1],e[2],e[3]))}),this.face.needsUpdate=!0}},S0=class{root=new va;head=new va;a;b;nod=0;shake=0;constructor(e){this.a=new m0(e.get(`cow`),24),this.b=new m0(e.get(`cowhead`),24),this.head.position.set(.9,1.24,0),this.head.add(this.b.group),this.root.add(this.a.group,this.head)}update(e){let t=e.distanceTo(this.root.position);this.a.pick(t),this.b.pick(t),this.head.rotation.set(this.shake*.8,this.shake*.5,-.12-this.nod,`YZX`),this.root.updateMatrixWorld(!0)}},C0=[0,.62,1.18,1.62,1.78,1.93,2.07,2.2,2.32,2.43],w0=Object.fromEntries(Object.entries({...r,kick:y.kick,snare:y.snare,hat:y.hat,dhol:y.dhol,stick:y.stick,chug:y.chug,stab:y.stab}).map(([e,t])=>[e,new w(t)])),T0=[`bullet`,`bus`,`truck`,`auto`,`pothole`,`taxi`,`scooter`],E0=[.1,.07,.06,.055,.035,.035,.05,.05],ev=[.05,.025,.02,.02,.008,.01,.05,.05],tv=320,nv=5,rv=class{t;since={bullet:1/0,bus:1/0,truck:1/0,auto:1/0,cow:1/0,taxi:1/0,scooter:1/0,pothole:1/0};panic=0;sync=0;hop=0;spread=1e4;guitar=0;power=[1,1];beat=0;mask;ink=0;hit={bullet:0,bus:0,truck:0,auto:0,cow:0,taxi:0,scooter:0,pothole:0};poked=new Map;far;from;luck;rate;wave=new Float32Array(tv);wave2=new Float32Array(tv);light=new Float32Array(tv);wheel=0;nose=0;constructor(e,t){this.t=e;let n=r0(313),r=e.n;this.far=new Float32Array(r),this.from=new Float32Array(r),this.luck=new Float32Array(r),this.rate=new Float32Array(r);for(let i=0;i<r;i++){let r=e.home[i*3],a=e.home[i*3+1];this.far[i]=Math.hypot(r-106,a-1),this.from[i]=Math.hypot(r-t.d.bridge,a),this.luck[i]=n(),this.rate[i]=1.35+n()*.5}}poke(e,t){this.poked.set(e,t)}update(e,t,n){let{rows:r,n:i}=this.t,a=e>=0;for(let t=0;t<tv;t++){let n=e-t/tv*nv;this.wave[t]=a&&this.hop>0&&n>0?w0.kick.sum(n,(e,t)=>t.v*T(e,7,19),.8):0,this.wave2[t]=a&&this.hop>0&&n>0?w0.snare.sum(n,(e,t)=>t.v*T(e,8,22),.8):0,this.light[t]=a&&this.beat>0&&n>0?w0.kick.sum(n,(e,t)=>t.v*E(e,7),.7):0}let o=a&&this.sync>0?w0.tick.last(e):void 0,s=o?o[0].v===1:!1,c=o?E(o[1],7)*1.3:0,l=this.guitar;for(let e=0;e<i;e++){let n=e*16,i=this.far[e],a=this.luck[e],o=this.t.type[e],u=this.t.white[e],d=u&&l>.5?this.power[1]:this.power[0],f=0,p=0,m=0,h=1,g=0;if(i<46){let e=t*(13+a*7)*6.28;f=Math.sin(e)*.0035,m=Math.sin(e*.5+a*9)*.0022}if(this.hop>0&&i<this.spread){let e=Math.min(319,i/85/nv*tv|0),t=(a<.62?this.wave[e]:this.wave2[e])*this.hop*D((this.spread-i)/14);f+=t*E0[o]*(.7+.6*a),p=t*ev[o]*(a<.3?-1:1),m+=t*ev[o]*.7*(a*2-1)}if(this.panic>0&&i<150){let n=Math.floor(t*4.4+a*7),r=Math.sin(e*12.9898+n*78.233)*43758.5453;if(r-Math.floor(r)<this.panic*.62){let e=(t*4.4+a*7)%1/4.4;g=1.1*this.panic,f+=T(e,9,30)*E0[o]*.6}}let _=n+14,v=n+15;if(this.sync<.5){let n=+(a<.42&&Math.sin((t*this.rate[e]+a*5)*6.28)>0);r[_]=a<.2?n:0,r[v]=a>=.2?n:0}else{let e=a<.8&&i<190?c*d:0;r[_]=s?e:0,r[v]=s?0:e}if(l>0){let t=this.beat?this.light[Math.min(319,this.from[e]/170/nv*tv|0)]*this.beat:0,n=u?0:.72+.62*t;if(h=O(h,n,l),g=O(g,u?.72+.5*t:0,l),this.ink>0&&this.mask){let t=this.mask[e];h=O(h,t*1.5,this.ink),g=O(g,u?t*.9:0,this.ink),u&&(h*=1-this.ink)}}r[n+7]=f,r[n+4]=p,r[n+5]=m,r[n+12]=h*d,r[n+13]=g*d}for(let t of T0)this.play(t,e,n);this.hit.cow=w0.cow.sum(e,(e,t)=>t.v*E(e,9),.6,this.since.cow);for(let[e,n]of this.poked){let i=t-n;i>1.2?this.poked.delete(e):(r[e*16+7]+=T(i,6,22)*.16,r[e*16+5]+=T(i,6,17)*.05,r[e*16+13]=Math.max(r[e*16+13],E(i,6)*1.2*this.power[0]))}}play(e,t,n){let r=this.t.named.get(e);if(r===void 0)return;let i=this.t.rows,a=r*16,o=this.since[e],s=w0[e],c=0,l=0,u=0,d=this.hit[e]=s.sum(t,(e,t)=>t.v*E(e,8),.7,o),f=s.sum(t,(e,t)=>t.v*T(e,7.5,21),.9,o);if(e===`bullet`)c=.045*f,l=.06*f,u=.025*s.sum(t,(e,t,n)=>(n%2?1:-1)*T(e,6,14),.9,o);else if(e===`bus`){let e=s.sum(t,(e,t)=>t.v*(e<.06?e/.06:Math.exp(-(e-.06)*4.2)),1.4,o);c=-.17*e,u=-.03*e,l=-.012*e}else if(e===`truck`)c=.085*f,l=.03*s.sum(t,(e,t)=>((t.m??40)-38)/6*T(e,6,16),.9,o),u=.012*f;else if(e===`auto`)c=.065*f,u=.055*s.sum(t,(e,t,n)=>t.v*(n%2?1:-1)*T(e,9,26),.6,o);else if(e===`taxi`)c=.17*Math.max(0,f),l=.05*f;else if(e===`pothole`){let e=s.sum(t,(e,t)=>t.v*Math.exp(-e*5.5)*Math.cos(e*17),1.1,o),n=t>=o?.32:1;l=-.075*(n+1.15*e)*.8,c=-.045*(n+e),u=.045*(n+e)*.8}else{let e=s.last(t,o),r=e&&e[1]<.5?D((e[0].m-63)/16):0;this.wheel=A(this.wheel,r,r>this.wheel?26:9,n),this.nose=A(this.nose,f,30,n),l=.62*this.wheel+.05*this.nose,c=Math.sin(l)*.6+.02*Math.max(0,f),u=.05*Math.sin(t*6.283)*this.wheel}(e===`pothole`||t>=o)&&(i[a+7]=i[a+7]*.3+c,i[a+4]=l,i[a+5]=u),t>=o&&this.guitar<.5&&(i[a+12]=(.55+1.5*d)*this.power[0],e===`taxi`&&(i[a+13]=d*1.5*this.power[0]),e===`bullet`||e===`scooter`)&&(i[a+13]=(.25+.9*d)*this.power[0])}draw(e){let t=this.mask??=new Float32Array(this.t.n);for(let n=0;n<t.length;n++)t[n]=e(this.t.home[n*3],this.t.home[n*3+1])}reset(){for(let e of Object.keys(this.since))this.since[e]=1/0;this.panic=this.sync=this.hop=this.guitar=this.beat=this.ink=0,this.power=[1,1],this.spread=1e4,this.poked.clear()}},iv=17.2,av=20.599999999999998,ov=19,sv=1.4,cv=6.3,lv=[[19,74,[43,50]],[16,71,[]],[14,69,[48]],[12,67,[]],[9,64,[40,47]],[7,62,[]],[4,59,[50]],[2,57,[]],[0,55,[43,59,62,67]]],uv=12,dv=e=>Math.exp(-(((e-183.5)/11)**2)),fv=class{city;e=-1;ride={x:101.4,z:1.75,yaw:0,v:0};kind;lane;start;pace;curve;len;dist=[0];aspect=0;way;luck;constructor(e){this.city=e;let t=e.traffic,n=t.n,r=r0(1201),i=e.plan,a=t.named.get(`auto`);this.kind=new Uint8Array(n),this.lane=new Uint8Array(n),this.start=new Float32Array(n),this.pace=new Float32Array(n),this.curve=new Float32Array(n*13*2),this.len=new Float32Array(n),this.luck=Float32Array.from({length:n},()=>r());let o=[];for(let e=0;e<n;e++){let n=t.home[e*3],r=t.home[e*3+1];e===a?this.kind[e]=2:n>95.4&&n<121&&Math.abs(r)<17.5?(this.lane[e]=D(Math.round(r/5.21+2.5),0,5),this.start[e]=.62+(118-n)*.072+this.luck[e]*.22,this.pace[e]=[3.6,3.9,3.8,3.6,2.5,2.3,5.6,5.4][t.type[e]],this.kind[e]=0):(this.kind[e]=1,o.push(e))}for(let[e,[n,r]]of Object.entries({scooter:[.3,6.4],pothole:[1.15,3.4],truck:[1,2.3],bus:[.95,2.4],bullet:[1.5,4.6],taxi:[2.15,3.8]})){let i=t.named.get(e);i!==void 0&&(this.kind[i]=0,this.start[i]=n,this.pace[i]=r,this.lane[i]={scooter:2,pothole:1,truck:2,bus:4,bullet:3,taxi:3}[e])}for(let e of o){let n=t.home[e*3],r=t.home[e*3+1],i=n>84&&Math.abs(r)>17;this.len[e]=i?n-78+Math.abs(r)+24:Math.hypot(100-n,r*.9)}o.sort((e,t)=>this.len[e]-this.len[t]);let s=[0,0,0,0,0,0],c=[2.7,2.35,2.9,3,2.5,2.8],l=2496/n;for(let e of o){let n=t.home[e*3],r=t.home[e*3+1],a=0,o=1e9;for(let e=0;e<6;e++){let t=s[e]+Math.abs((e-2.5)*5.4-D(r*.4,-14,14))*.8;t<o&&(o=t,a=e)}let u=s[a]++;this.lane[e]=a,this.start[e]=c[a],c[a]+=(.42*Math.exp(-u/9)+.0205)*l;let d=i.string(a,100),f=n>84&&Math.abs(r)>17?[n,r,O(n,74,.92),+r,66,d*2.2,100,d]:[n,r,n+(100-n)*.34,O(r,d,.12),n+(100-n)*.62,d+(r-d)*.1,100,d],p=0,m=n,h=r;for(let t=0;t<=uv;t++){let n=t/uv,r=1-n,i=r*r*r,a=3*r*r*n,o=3*r*n*n,s=n*n*n,c=i*f[0]+a*f[2]+o*f[4]+s*f[6],l=i*f[1]+a*f[3]+o*f[5]+s*f[7];p+=Math.hypot(c-m,l-h),this.curve[(e*13+t)*2]=m=c,this.curve[(e*13+t)*2+1]=h=l}this.len[e]=Math.max(.5,p)}for(let e=1;e<700;e++)this.dist.push(this.dist[e-1]+this.speed(e*.05)*.05)}speed(e){return e<0?0:9+56*k(4,10,e)}far(e){let t=D(e/.05,0,698),n=t|0;return O(this.dist[n],this.dist[n+1],t-n)}side(e,t){return this.city.plan.string(e,t)+(e===3?2.75*k(92,98.5,t)*(1-k(114,126,t))+.5*k(116,124,t):e===2?-.5*k(116,124,t):0)}alone(e){return O(1.75+3.45*k(102,109.2,e),this.city.plan.string(3,e)+.85,k(113.6,124,e))-2.7*dv(e)+(e>350?k(358,404,e)*7:0)}reach(e){let t=(e-101.4)/ov+sv;for(let n=0;n<8;n++)t=(e-101.4)/ov+sv*(1-Math.exp(-t/sv));return t}along(e){if(e<=0)return 101.4;let t=this.nut;if(e<t)return 101.4+ov*(e-sv*(1-Math.exp(-e/sv)));let n=Math.min(cv,e-t);return 356.4+ov*n-ov*n*n/(2*cv)}nut=this.reach(356.4);get done(){return av+this.nut+cv}get parting(){return av+this.nut+.2}get beam(){return this.e>18.8?this.ride.x+1.4:-1e3}notes(){let{frets:e,nutX:t}=this.city.plan.d;return lv.map(([n,r,i])=>({at:av+this.reach(n?e[n-1]:t),x:n?e[n-1]:t,fret:n,midi:r,low:i}))}stills(){return[[4.2,8.3],[11,14],[16.3,16.7],...[...this.city.signs.at.map(e=>e-22),341].map(e=>[av+this.reach(e),av+this.reach(e)]),[this.done-2.6,this.done],[this.done+9,this.done+16]]}update(e,t){if(this.e=e,e<0)return;let n=this.city.traffic,r=n.rows,i=n.n,a=k(4.8,7,e);for(let o=0;o<i;o++){let i=o*16,s=n.home[o*3],c=n.home[o*3+1],l=n.home[o*3+2],u=this.kind[o],d=this.lane[o];if(u===2)continue;let f=s,p=c,m=l,h=0;if(u===0){let a=e-this.start[o];if(a>0){let l=24+40*k(4,10,e),u=this.pace[o],g=l/u,_=a<g?.5*u*a*a:.5*u*g*g+l*(a-g);h=Math.min(l,u*a),f=s+_;let v=d===3&&s<113,y=this.side(d,f),b=v?k(0,5.5,_):k(0,26,_),x=y;n.named.get(`scooter`)===o&&(x=O(-1,O(-1.9,y,k(118,150,f)),k(105,111,f))),p=O(c,x,b);let S=p-r[i+2];t>.001&&h>1&&(m=D(Math.atan2(S,Math.max(.05,h*t)),-.5,.5)*.8);let C=E(a,1.6)*D(a*4);r[i+4]+=.045*C}}else{let t=this.far(e)-this.far(this.start[o])+this.len[o];if(t>0){let n=t*t/(t+7);h=this.speed(e)*Math.min(1,t/8);let r=this.len[o],i=o*13;if(n<r){let e=n/r*uv,t=Math.min(11,e|0),a=e-t,o=(i+t)*2;f=O(this.curve[o],this.curve[o+2],a),p=O(this.curve[o+1],this.curve[o+3],a),m=l+(Math.atan2(this.curve[o+3]-this.curve[o+1],this.curve[o+2]-this.curve[o])-l)*k(0,6,n),f>92&&(p+=this.side(d,f)-this.city.plan.string(d,f))}else f=100+n-r,p=this.side(d,f),m=0}}let g=f>452;r[i+0]=f,r[i+1]=g?-100:0,r[i+2]=p,r[i+3]=m;let _=D(h/2.5);r[i+13]=O(O(.12,0,a),O(.85,.16,a),_),r[i+12]=O(1,O(.42,1.15,a),_),r[i+14]=-h,r[i+15]=0,_>0&&(r[i+7]*=1-_*.7,r[i+5]*=1-_*.6)}let o=n.named.get(`auto`)*16,s=e-iv,c=e-av,l=0;for(let e of C0)l+=T(s-e,9,34);let u=s>C0[3],d=this.along(c),f=this.alone(d),p=this.ride.x;this.ride.v=t>.001?(d-p)/t:this.ride.v;let m=c>0?Math.atan2(this.alone(d+.4)-this.alone(d-.1),.5):0;this.ride={x:d,z:f,yaw:m,v:this.ride.v},r[o+0]=d,r[o+2]=f,r[o+3]=m,r[o+7]=.012*l+(u?.006*Math.sin(e*74):0),r[o+5]=.03*l+(u?.007*Math.sin(e*61):0),r[o+4]=c>0?.035*E(c,1.3)*D(c*5)-(c>this.nut?.02*k(this.nut,this.nut+1,c)*(1-k(this.nut+cv-.3,this.nut+cv,c)):0):0;let h=s<0?0:s<C0[3]?.35*E(s%.6,5):1;r[o+13]=c>this.nut+cv+1?.5:h,r[o+12]=c<0?e<4?1:.3:c>this.nut?1:.35}restore(){let e=this.city.traffic;this.e=-1,this.ride={x:101.4,z:1.75,yaw:0,v:0};for(let t=0;t<e.n;t++){let n=t*16;e.rows[n+0]=e.home[t*3],e.rows[n+1]=0,e.rows[n+2]=e.home[t*3+1],e.rows[n+3]=e.home[t*3+2]}}foot=.36;frame(e){if(e===this.aspect)return;this.aspect=e;let t=e<.95,n=[[0,te(e)],[3.6,t?M([94.8,1.75,.9],[118,2.7,.6],39,.0045,13):M([94.8,1.75,.05],[118,2.7,.1],39,.0045,13)],[6.3,M([98,21,5],[128,0,0],46,.002)]];this.way=ie([...n,...t?[[8.2,N(62,0,50,8,92,130,46,e)],[10.8,N(150,4,74,0,112,262,46,e)],[14,N(184,6,88,0,128,296,46,e)]]:[[8.3,N(70,2,46,-40,170,84,46,e)],[10.6,N(130,6,62,-78,246,112,46,e)],[14,N(180,10,86,-90,300,134,46,e)]],[16.7,M([95.7,1.55,5],[101.9,1.18,1.75],38,.012)],[20.799999999999997,M([95.9,1.45,4.4],[101.9,1.15,1.75],36,.012)]])}pose(e){if(e<20.599999999999998)return this.way(e);let t=e-av,n=this.along(t),r=this.alone(n),i=this.aspect<.95,a=this.aspect,o=k(0,2.2,t),s=k(1,9,t),c=(i?1.1:2.9-.5*s)*(1-.92*dv(n-6)),l=M([n-7.4-s,2.1+.6*s,r+c],[n+9,3+.3*s,r+c*.9+(i?1.55:0)],i?50:44,.0065,7.6+1.2*s),u=o<1?pv(this.way(av),l,o):l,d=this.nut,f=k(d+.2,d+5.9,t);if(t<d-.8)return u;let p=i?N(424,15,56,-90,23,34,44,a,.002):N(411,14.5,58,-90,64,31,42,a,.0022),m=f<1?function(e,t,n,r,i,a){let o=e=>{let[t,r,i]=e.map((e,t)=>e-n[t]),a=Math.hypot(t,r,i);return[Math.log(a),Math.asin(r/a),Math.atan2(i,t)]},s=o(ne(e)),c=o(ne(t)),[l,u,d]=s.map((e,t)=>O(e,c[t],r)),f=Math.exp(l),p=[`x`,`y`,`z`].map((r,o)=>O(O(e[r],n[o],i),t[r],a));return M([n[0]+f*Math.cos(u)*Math.cos(d),n[1]+f*Math.sin(u),n[2]+f*Math.cos(u)*Math.sin(d)],p,O(e.fov,t.fov,r),O(e.blur,t.blur,r),Math.exp(O(Math.log(e.focus),Math.log(t.focus),r)))}(u,p,[n,1,r],f,k(d-.8,d+1.6,t),k(d+2.2,d+5.9,t)):p,h=k(this.done+3.5,this.done+15,e);if(h<=0)return m;let g=489/Math.max(.3,.88-this.foot);return pv(m,i?N(468-.41*g,34,89.9,0,154,g/2,46,a):N(186,12,89.9,-90,306,137,46,a),h)}};function pv(e,t,n){let r={...e},i=t.turn-e.turn;for(;i>180;)i-=360;for(;i<-180;)i+=360;for(let i of[`x`,`y`,`z`,`tilt`,`fov`,`blur`])r[i]=O(e[i],t[i],n);for(let i of[`d`,`focus`])r[i]=Math.exp(O(Math.log(e[i]),Math.log(t[i]),n));return r.turn=e.turn+i*n,r}var mv=22,hv=52,gv=86,_v=e=>{let t=[];for(let n=hv;n<=gv;n++)e.includes((n-40+120)%12)&&t.push(n);return t},vv=_v([0,3,5,7,10]),yv=_v([0,2,3,5,7,8,10]),bv=[{up:1,scale:yv,steps:[0,1,2,3,1,2,3,4,2,3,4,5]},{up:1,scale:vv,steps:[0,1,2,1,2,3,2,3,4]},{up:1,scale:vv,steps:[0,2,1,3,2,4,3,5]},{up:-1,scale:vv,steps:[0,-1,-2,-1,-2,-3,-2,-3,-4]},{up:-1,scale:yv,steps:[0,-1,-2,-3,-1,-2,-3,-4,-2,-3,-4,-5]},{up:-1,scale:yv,steps:[0,1,0,-1,-2,-1,-2,-3]},{up:0,scale:vv,steps:[0,2,1,0,2,1,0,2,1,0,-1,0]},{up:0,scale:vv,steps:[0,3,0,2,0,1,0,-1]},{up:0,scale:yv,steps:[0,1,0,1,2,1,0,-1,0]}],xv=(e,t)=>e.reduce((n,r,i)=>Math.abs(r-t)<Math.abs(e[n]-t)?i:n,0),Sv=e=>{let t=[0,3,5,7,10];for(let n of[0,1,-1,2,-2])if(t.includes((e+n-40+120)%12))return e+n;return e},Cv=class{rand;lick=bv[0];step=99;base=0;last=64;hand=12;turn=0;constructor(e=Math.random){this.rand=e}next(e,t,n,r){if(n||this.step>=this.lick.steps.length){let r=n?e:this.last,i=e-r,a=Math.abs(i)<4?0:Math.sign(i),o=bv.filter(e=>e.up===a),s=o[(this.turn+++Math.floor(this.rand()*2))%o.length];this.lick=s,this.step=0,this.base=xv(s.scale,n?this.chordTone(e,t):r+(a||(this.rand()<.5?1:-1)))}let i=this.lick.scale,a=Math.max(0,Math.min(i.length-1,this.base+this.lick.steps[this.step++])),o=i[a];return r&&(n||this.step===this.lick.steps.length)&&(o=this.chordTone(o,t)),o===this.last&&!n&&(o=i[Math.max(0,Math.min(i.length-1,a+(this.lick.up||1)))]),this.last=o,this.place(o)}chordTone(e,t){let n=g[t%g.length],r=n===40?3:4,i=yv.filter(e=>[0,7,r].includes((e-n+120)%12));return i[xv(i,e)]}place(e){let t={midi:e,string:5,fret:Math.max(0,e-64)},n=1e9;return v.forEach((r,i)=>{let a=e-r;if(a<1||a>mv)return;let o=Math.abs(a-this.hand)+(a<5?2:0)+(i<2?1.5:0);o<n&&(n=o,t={midi:e,string:i,fret:a})}),this.hand+=(t.fret-this.hand)*.35,t}},wv=[`ZXCVBNM`,`ASDFGHJKL`,`QWERTYUIOP`,`1234567890`];function Tv(e){let t=e.replace(/^(Key|Digit)/,``);for(let e=0;e<4;e++){let n=wv[e].indexOf(t);if(t.length===1&&n>=0)return 55+e*6+n*1.3}return 64+(e.length*7+e.charCodeAt(e.length-1))%14}var Ev=[`E`,`A`,`D`,`G`,`B`,`E`],ey=class{city;sound;open=!1;heat=0;last=-99;count=0;bands=new Float32Array(8);onNote;ray=new U;was;queue=[];slot=0;press_=-9;held=new Set;ghosts=0;solo=new Cv;constructor(e,t){this.city=e,this.sound=t}ground(e,t){let n=this.city.camera,r=n.position,i=this.ray.set(e,t,.5).unproject(n).sub(r);if(i.y>-1e-4)return;let a=-r.y/i.y;return{x:r.x+i.x*a,z:r.z+i.z*a,d:a*i.length()}}fretAt(e){let{frets:t,board:n,nutX:r}=this.city.plan.d;if(e<n||e>r)return 0;let i=1;for(;i<22&&t[i-1]>e;)i++;return i}fretX(e){let{frets:t,nutX:n}=this.city.plan.d;return e<1?60:(t[e-1]+(e>1?t[e-2]:n))/2}address(e,t){return t?`${(e=>e+(e%100>10&&e%100<14?`th`:[`th`,`st`,`nd`,`rd`][e%10]??`th`))(t)} Cross, ${Ev[e]} Main`:`${Ev[e]} Main`}touch(e,t,n,r,i=0){let a=Math.floor(Math.max(0,r)/2)%4,o=this.fretAt(t),s=_[a][e],c=Sv(v[e]+(o||Math.max(0,s)));this.sound.pick(e,c,n,i?this.sound.now+i:0,!1,D((t-130)/300,-.6,.6)),this.show(e,t,n,c,this.address(e,o),!0),this.last=r,this.count++,this.heat=Math.min(11,this.heat+.16*n)}show(e,t,n,r,i,a){let o=this.city.strings,s=this.city.plan.string(e,t),c=D(Math.floor((r-40)/6),0,7);o.pluck(e,t,.55+.75*n),this.bands[c]=Math.max(this.bands[c],.5+.5*n),this.onNote?.(i,t,s,n,a)}move(e,t,n,r){let i=this.ground(e,t),a=this.was,o=performance.now();if(this.was=i&&{x:i.x,z:i.z,at:o},!i||!a||!this.open)return;let{plan:s}=this.city,c=Math.hypot(i.x-a.x,i.z-a.z)/Math.max(4,o-a.at),l=[];for(let e=0;e<6;e++){let t=a.z-s.string(e,a.x),n=i.z-s.string(e,i.x);if(t*n>=0)continue;let r=t/(t-n),o=a.x+(i.x-a.x)*r;o>-4&&o<s.d.posts[e][0]&&l.push([r,e])}l.sort((e,t)=>e[0]-t[0]).forEach(([e,t],o)=>this.touch(t,a.x+(i.x-a.x)*e,D((r?.5:.3)+c*.5,.25,1),n,o*.011))}press(e,t,n){let r=this.ground(e,t);if(!r||!this.open)return!1;let{plan:i}=this.city;if(r.x<-14||r.x>i.d.nutX)return!1;let a=-1,o=i.spacing(r.x)*.75;for(let e=0;e<6;e++){let t=Math.abs(r.z-i.string(e,r.x));t<o&&(o=t,a=e)}return a<0?!1:(this.touch(a,r.x,.95,n),!0)}forget(){this.was=void 0}down=!0;strum(e,t){let n=this.fretX(D(Math.round((e-58)/2),0,14)),r=this.down=!this.down;for(let e=0;e<6;e++)this.touch(r?5-e:e,n,.62,t,e*.013)}note(e,t,n,r){let i=this.sound,a=h/2,o=n+i.lag;if(this.slot*a-o>1&&(this.slot=0),this.slot=Math.max(Math.ceil((o+.008)/a),this.slot+1),this.slot*a-o>.34){this.slot--;return}let s=this.slot*a,c=this.solo.next(e,Math.floor(s/2)%4,o-this.press_>.45,this.slot%8==0);i.sing(c.midi,i.when(s),1e9,t),this.queue.push({at:s,f:c,force:t,own:r}),r&&(this.heat=Math.min(11,this.heat+.14*D((o-this.press_)/.2,.25,1)),this.last=n,this.count++),this.press_=o}key(e,t,n,r){this.open&&(this.held.add(e),this.note(t,n,r,!0))}lift(e,t){if(!this.held.delete(e)||this.held.size)return;let n=this.sound;n.choke(Math.max(n.now+.02,n.when(this.slot*h/2+.1)))}ghost(e){let t=e+this.sound.lag+.06,n=Math.floor(t/h);n!==this.ghosts&&(this.ghosts=n,t-this.press_<.1||([6,7,14,15,23,29,30,31].includes(n%32)?this.sound.choke(this.sound.now):this.note(70+11*Math.sin(n*.19),.72,e,!1)))}rewind(){this.slot=this.ghosts=0,this.press_=-9,this.queue.length=0,this.last=-99}hush(){this.held.clear(),this.queue.length=0,this.sound.choke(this.sound.now)}update(e,t){for(;this.queue.length&&this.queue[0].at<=e;){let{f:e,force:t,own:n}=this.queue.shift();this.show(e.string,this.fretX(e.fret),t,e.midi,this.address(e.string,e.fret),n)}for(let e=0;e<8;e++)this.bands[e]*=E(t,5);this.heat=Math.max(0,this.heat-t*(e-this.last>.8?.8:.12))}reset(){this.hush(),this.heat=0,this.last=-99,this.count=this.slot=this.ghosts=0,this.press_=-9,this.open=!1,this.was=void 0}},ty=[b.solo*2,b.all*2],$=e=>e*2,ny=$(b.moo),ry=$(b.sky),iy=$(b.green),ay=110.8,oy=114,sy=116.6,cy={bullet:[2.2,.22,.1],bus:[.1,.55,2],truck:[2,.75,.08],auto:[1.7,1.25,.08],cow:[1.5,1.35,1.1],taxi:[1.9,1.7,1],scooter:[2,.16,.95],pothole:[.75,.25,2.1]},ly=[1.9,1.42,.72],uy={truck:[`BAAAAM`,`BHOM BHOM`],bus:[`POOONK`,`PAAAAM`],auto:[`PIP PIP`,`KRRRK`],suv:[`PAAAN`,`POM POM`],sedan:[`PEEEP`,`PON PON`],hatch:[`PEEP`,`PEEM PEEM`],scooter:[`TEET`,`MEEP`],bike:[`PEEN`,`PIP PIP`]},dy={truck:`truck`,bus:`bus`,auto:`auto`,suv:`suv`,sedan:`taxi`,hatch:`hatch`,scooter:`scooter`,bike:`bike`},fy=new w(n),py=new U,my=[[48,0,250,-84,1],[48,0,60,118,1.1],[48,3,330,88,.9],[48,12,170,96,.9],[49,0,390,-70,1],[49,6,-40,-104,1],[49,12,260,78,.8],[50,0,200,-98,1.1],[50,6,350,112,1],[50,12,110,-92,.8],[51,0,300,-112,1],[51,6,30,120,1.1],[51,12,420,66,.8],[52,0,230,110,1.2],[52,0,330,-86,1.2],[52,6,-70,96,1],[52,12,150,-100,.9],[53,0,400,-104,1],[53,6,300,92,1],[53,10,70,-112,1],[53,12,190,104,.9],[54,0,260,-96,1.2],[54,0,120,112,1.2],[54,3,360,84,1.1],[54,6,20,-106,1],[54,12,420,-76,1.1]].map(([e,t,n,r,i],a)=>[e*2+m(t),n,46+a*17%30,r,31*i,a*.381966%1,a%5==3,a%3==1]),hy=class{city;sound;page;mode=`idle`;t=-1;now=0;rig=new ae;jam;play;leave;lens={focus:8,blur:.008,bloom:.5,streak:.06,exposure:1,vignette:.45,grain:.03,black:0,split:.3,shutter:.4,rich:1.08,soft:1,trail:0,linger:1};aspect=16/9;get calm(){return this.rig.calm}set calm(e){this.rig.calm=e}over;cues=[];heardTo=0;seenTo=0;nextIn=$(b.join);leapt=!1;longer=0;way;flash=0;near=0;shapeSaid=``;stage=0;look_={x:112,z:1,k:0};bands=new Float32Array(8);point=0;constructor(e,t,n){this.city=e,this.sound=t,this.page=n,this.jam=new rv(e.traffic,e.plan),this.play=new ey(e,t),this.leave=new fv(e),this.frame(16/9),this.score(),this.play.onNote=(t,r,i,a,o)=>{let s=this.project(r,0,i);s&&o&&n.note(t,s.x,s.y,o),e.houses.u.uPulse.value.set(r,i,0,.5+a*.6),this.ring=this.now,this.spark(r,i,a,o)}}ring=-9;get inn(){return x.filter(e=>this.jam.since[e]<=this.t)}score(){let e=this.sound,t=(e,t)=>this.cues.push({at:e,go:t,heard:!0}),n=(e,t)=>this.cues.push({at:e,go:t,heard:!1}),r=this.page,i=(t,n,r)=>{for(let[i,a]of Object.entries(t))e.open(i,a,n,r)},a=p1.town,o=p1.street;t($(b.whistle),t=>{e.hush(.012,t),e.shot(`tweet`,{k:.62,at:t,echo:.5}),e.open(`idle`,.05,t,.02)}),n($(b.whistle),()=>{r.say(`One man has had enough.`,``,2.6),this.later(.1,()=>{let e=this.project(114.4,2.1,-.1);e&&r.peep(`TWEEEEEET`,e.x,e.y,this.aspect<.95?1.2:1.5,!0)}),this.rig.ease(this.now,this.calm?.001:.42),this.stage=1});for(let n=0;n<4;n++)t($(b.count)+n*.5,t=>e.shot(`tap`,{k:n===3?.8:.66,at:t,echo:.35}));t($(b.groove),e=>i({tick:o.tick*2.6},e)),t($(b.join)+6,e=>i({tick:o.tick},e,1.5)),n($(b.count)+1.2,()=>this.rig.ease(this.now,this.calm?.001:2.4)),n($(b.groove),()=>{this.stage=2,r.act(`join`),r.say(`Tap anyone. They all play something.`,``,0)}),n($(b.full),()=>{this.rig.ease(this.now,1.6),this.stage=3,r.act(`full`),r.say(`Now that’s a jam.`,``,3.2)}),t(ny-7,t=>e.shot(`climb`,{k:.62,at:t})),n($(b.rise)+1.2,()=>r.say(`Hold on.`,``,3)),t(ny,t=>{e.close(t,.006),e.open(`idle`,0,t,.01),e.shot(`thunk`,{k:.5,at:t,echo:.3})}),n(ny,()=>{this.stage=4,r.act(`dark`),r.say(`Power cut.`,``,1.3)}),t(ny+.18,t=>e.shot(`moo`,{k:.5,at:t,echo:.5,pan:.1})),t(ry,t=>{e.shot(`boom`,{k:.75,at:t}),i({drums:a.drums,dhol:a.dhol,bass:a.bass,guitars:a.guitars,lead:a.lead,tick:a.tick},t)}),n(ry,()=>{this.stage=5,r.act(`sky`),r.say(``,``,0)}),n(ry+4,()=>r.say(`You were inside it all along.`,``,4.2)),n(ry+2,()=>{this.play.open=!0}),t($(36),t=>{e.shot(`boom`,{k:.4,at:t}),i({brass:a.brass,above:a.above,cow:a.cow},t)}),n($(36)+.6,()=>r.say(this.touch?`Drag across the strings.`:`The strings work. Drag across them.`,``,5.5)),t($(b.solo),t=>{e.shot(`boom`,{k:.4,at:t}),i({lead:0,above:0,brass:.1,cow:0,guitars:.21,drums:.46},t)}),n($(b.solo),()=>{r.act(`solo`),this.longer?r.say(`The signal likes this.`,`Eight more bars.`,0):r.say(`Your solo.`,this.touch?`Tap the neck, fast. Any fret is the right one.`:`Mash the keyboard. Any key is the right one.`,0)}),t($(b.all),t=>{e.shot(`boom`,{k:.55,at:t}),e.choke(t),i(Object.fromEntries(Object.entries(a).map(([e,t])=>[e,t*1.24])),t)}),n($(b.all),()=>{r.act(`all`),r.hush(),this.play.hush()}),n(ay,()=>{r.act(`last`)}),t($(56),e=>i({lead:0,above:0,scooter:0},e,.05)),n(113.6,()=>{this.play.open=!1,this.play.hush()}),t($(57),e=>i({brass:0,cow:0,guitars:.2},e)),t($(58),t=>{i({drums:0,dhol:0,bass:0,guitars:0,bullet:.5,tick:.16,truck:0},t,.02),e.shot(`climb`,{k:.5,at:t,from:3})}),n($(58),()=>{r.act(`three`)}),t(iy,t=>{e.close(t,.004),e.open(`idle`,0,t,.01),e.hush(.012,t)});let s=e=>iy+e;t(s(.24),t=>e.shot(`toot-scooter`,{k:.2,at:t,echo:.5,pan:-.2})),t(s(.5),t=>{e.shot(`boom`,{k:.8,at:t}),e.shot(`chord`,{k:.8,at:t}),e.shot(`drive`,{k:.85,at:t})}),n(s(.5),()=>{r.hush(),this.flash=1,this.breeze=9}),t(s(8),t=>e.open(`night`,.4,t,2.5)),n(s(9.6),()=>r.say(`${(this.city.traffic.n-1).toLocaleString(`en-IN`)} vehicles leave.`,``,3.4)),n(s(iv-.3),()=>r.say(`One does not.`,``,2.6)),t(s(iv),t=>e.shot(`crank`,{k:.6,at:t,echo:.3})),t(s(iv+3.3),t=>e.open(`putt`,.3,t,.5)),n(s(av),()=>{r.act(`ride`)}),this.leave.notes().forEach((i,a)=>{t(s(i.at),t=>{i.low.forEach((n,r)=>e.pick(r,n,.62,t+r*.014,!0,-.15)),e.pick(5,i.midi,.95,t+i.low.length*.014,!0,.1)}),n(s(i.at),()=>{this.city.strings.pluck(3,i.x,1.25),i.low.forEach((e,t)=>this.city.strings.pluck([0,1,4,5][t],i.x,.8)),r.act(`note${a}`)})}),t(s(this.leave.notes().at(-1).at+1.5),t=>e.open(`putt`,.1,t,1.6)),t(s(this.leave.done-.2),t=>e.open(`putt`,0,t,.25)),this.cues.sort((e,t)=>e.at-t.at)}touch=!1;blind=!1;honk(){if(this.sound.unlock(),this.mode===`idle`){this.begin();return}let e=this.city.traffic.named.get(`truck`);this.toot(e,.5)}begin(){let e=this.sound;this.mode=`song`,this.t=0,this.heardTo=this.seenTo=0,this.rig.hurry(this.now,.75),e.begin(.03),e.shot(`toot-truck`,{k:.75,at:e.when(0),echo:.3}),e.shot(`chaos`,{k:1.25,at:e.when(0)+.16}),e.open(`idle`,.16,e.when(0),.3),this.stage=0,this.page.mode(`song`),this.page.act(`chaos`),this.page.say(`Everyone honks.`,``,1.9),this.onChaos?.(this.now);let t=[],n=[];for(let e=0;e<30;e++)this.later(.06+e*.056,()=>{e%6!=0&&t.length||(t=this.inSight(),n=this.inSight(24,!1));let r=e>1&&n.length>0&&e*.7549%1<D(1-t.length/14,0,.55),i=r?n:t;this.word(i[Math.floor(e*.618034%1*i.length)],e<3?1.25:1,r)});this.city.birds.fright(this.now+.05),this.breeze=13}onChaos;waiting=[];later(e,t){this.waiting.push({at:this.now+e,go:t})}project(e,t,n){return py.set(e,t,n).project(this.city.camera),py.z>1||py.z<-1?void 0:{x:py.x,y:py.y}}inSight(e=60,t=!0){let n=this.city.traffic,r=this.city.camera.position,i=[];for(let a=0;a<n.n;a++){let o=a*16,s=Math.hypot(n.rows[o]-r.x,n.rows[o+2]-r.z);if(n.rows[o+1]<-50||s>e||s<3)continue;let c=this.project(n.rows[o],1.6,n.rows[o+2]);t===(!!c&&Math.abs(c.x)<.9&&Math.abs(c.y)<.9)&&i.push([s,a])}return i.sort((e,t)=>e[0]-t[0]).map(e=>e[1])}word(e,t=1,n=!1){if(e===void 0)return;let r=this.city.traffic,i=i0[r.type[e]],a=e*16,o=i===`truck`||i===`bus`?3.3:2.1,s=n?{x:r.rows[a+2]<this.city.camera.position.z?-.95:.95,y:O(-.42,.34,e*.381966%1)}:this.project(r.rows[a],o,r.rows[a+2]);if(!s||Math.abs(s.x)>.96||s.y>.95||s.y<-.9)return;let c=Math.hypot(r.rows[a]-this.city.camera.position.x,r.rows[a+2]-this.city.camera.position.z),l=uy[i];c<95&&this.page.peep(l[Math.random()*l.length|0],s.x,s.y,t*D(17/c,.5,1.35))}toot(e,t=.42){let n=this.city.traffic,r=this.sound,i=i0[n.type[e]],a=this.project(n.rows[e*16],1,n.rows[e*16+2]),o=this.t>=$(b.count)&&this.t<iy?r.next():0;r.shot(`toot-${dy[i]}`,{k:t,at:o,echo:.3,pan:D((a?.x??0)*.8,-.8,.8),rate:[1,1,1.122,.891,1.335][Math.random()*5|0]}),this.jam.poke(e,this.now+Math.max(0,o-r.now)),this.word(e)}lean(e){if(e===`cow`){let e=this.sound;e.shot(`moo`,{k:.32,at:this.t>=$(b.count)&&this.t<iy?e.next(4):0,echo:.4,rate:1.06});let t=this.project(111.4,1.9,2.2);t&&this.page.peep(`MOOO`,t.x,t.y,1.1),this.mooed=this.now}else this.toot(this.city.traffic.named.get(e))}whistle(){let e=this.sound;e.shot(`tweet`,{k:.3,at:this.t>=$(b.count)&&this.t<iy?e.next(2):0,echo:.4,rate:1.12});let t=this.project(114.4,2.1,.2);t&&this.page.peep(`TWEET`,t.x,t.y,1)}get inStreet(){return this.stage<4||this.stage>=7||this.t>sy&&this.away<5||this.away>16.2&&this.mode!==`end`}arrive(e,t){this.rig.last={...e},t?this.rig.ease(this.now,this.calm?.001:t):this.rig.ease(this.now,1e9)}invite(e,t=!0){if(this.mode!==`song`||this.jam.since[e]<1/0||this.t<$(b.count)||this.t>$(b.full)-.3)return!1;let n=$(Math.max(b.join,Math.ceil((this.t+.14)/2)));return this.jam.since[e]=n,this.sound.open(e,p1.street[e],this.sound.when(n)-.008,.004),this.page.crew(e,`next`),this.nextIn=Math.max(n+$(t||this.count8()%2?3:2),$(b.join)),!0}count8(){return x.filter(e=>this.jam.since[e]<1/0).length}jump(e){this.t+=e,this.sound.skipped+=e,this.heardTo=this.seenTo=this.t,this.play.rewind();for(let t of x)this.jam.since[t]<1/0&&(this.jam.since[t]=Math.max(0,Math.min(this.jam.since[t],this.jam.since[t]+e)))}ahead(){if(this.mode!==`leave`)return;let e=this.sound;this.jump(iy+this.leave.done-.25-this.t),e.open(`putt`,0,0,.2),e.open(`night`,.4,0,1),this.page.hush(),this.rig.ease(this.now,this.calm?.001:1.6)}tick(e){this.now+=e;let t=this.sound;for(let e=this.waiting.length-1;e>=0;e--)this.waiting[e].at<=this.now&&this.waiting.splice(e,1)[0].go();if(this.mode===`idle`&&!this.blind&&(this.bored-=e)<0){this.bored=1.7+Math.random()*2.6;let e=this.inSight(46),t=e[Math.floor(Math.random()*e.length)];t!==void 0&&(this.jam.poke(t,this.now),this.word(t,.8))}if(this.mode!==`idle`){this.t+=e;let n=t.heard;if(n!==void 0){let t=n-this.t;this.t+=Math.abs(t)>.2?t:t*(1-Math.exp(-e*7))}this.run()}this.jam.update(this.t,this.now,e),this.away>=0&&this.leave.update(this.away,e),this.people(e),this.light(e),this.airs(e);let n=this.look(e);this.rig.apply(this.city.camera,n,this.aspect,this.now),this.glass(e),this.play.update(this.t,e),this.blind||this.city.draw(this.lens,this.now)}get away(){return this.mode===`leave`||this.mode===`end`?this.t-iy:-1}run(){let e=this.t,t=e+.16+this.sound.lag;for(let n of this.cues)(n.heard?n.at>this.heardTo&&n.at<=t:n.at>this.seenTo&&n.at<=e)&&n.go(this.sound.when(n.at));if(this.heardTo=Math.max(this.heardTo,t),this.seenTo=Math.max(this.seenTo,e),e<$(b.full)-.5&&e>=this.nextIn-1.2){let e=x.find(e=>this.jam.since[e]===1/0);e&&this.invite(e,!1)}for(let t of x)if(this.jam.since[t]<=e&&!this.told.has(t)){this.told.add(t),this.page.crew(t,`in`);let[e,n]=this.where(t);this.look_={x:e,z:n,k:1},this.point=this.now,this.page.say(S[t].name+`.`,S[t].part,2.2)}let n=Math.max(...x.map(e=>this.jam.since[e]));if(!this.leapt&&n<1/0&&e<$(b.full)-4.1){let t=Math.floor(e/2),r=b.full+t%4;e>=n+$(2)&&e%2<.1&&t%4<3&&(this.leapt=!0,this.jump($(r-t)),this.cues.find(e=>e.at===$(b.full)&&!e.heard)?.go(0))}if(e>=$(b.all)-.55&&e<$(b.all)-.3&&this.longer<3&&e-this.play.last<3&&this.play.heat>2.2)this.longer++,this.jump(-$(8));else{if(e>$(b.solo)+2.2&&e<$(b.all)-.4&&e-this.play.last>3.4&&this.play.ghost(e),e>=iy&&this.mode===`song`&&(this.mode=`leave`,this.page.mode(`leave`),this.page.act(`green`),this.onGreen?.()),this.mode===`leave`&&e>=iy+this.leave.done&&(this.mode=`end`,this.play.open=!0,this.page.mode(`end`),this.page.act(`end`)),e>ry+m(8)&&e<$(56)){let t=this.strung;e>t&&e-t<.5&&(e>$(b.solo)&&e<$(b.all)||fy.between(t,e,(e,t)=>{let n=t.m-12,r=n>=64?5:n>=59?4:3,i=[40,45,50,55,59,64][r];this.city.strings.pluck(r,this.play.fretX(n-i+(n-i<1?5:0)),.9*t.v)}),w0.chug.between(t,e,(e,t)=>{let n=[0,2,0,1][Math.floor(e/2)%4];this.city.strings.pluck(n,46+14*(t.s%3),.5)}))}this.strung=e}}beam=0;gap=[-8,2.4];strung=0;mooed=-9;told=new Set;onGreen;where(e){if(e===`cow`)return[111.4,2.6];let t=this.city.traffic,n=t.named.get(e)*16;return[t.rows[n],t.rows[n+2]]}people(e){let{cop:t,cow:n,spots:r,traffic:i}=this.city,a=this.t,o=this.now,[s,c]=t.arms,l=this.mode===`song`,u=(t,n,r,i,a,o)=>{t.up=A(t.up,n,o,e),t.out=A(t.out,r,o,e),t.bend=A(t.bend,i,o,e),t.turn=A(t.turn,a,o,e)};if(this.away>=0)this.wave(this.away,u,e);else if(!l||a<$(b.whistle)-.25)u(c,1.62,.08,.12,0,6),u(s,.35,.16,.5,0,6),t.lean=A(t.lean,l?-.06:0,5,e),t.twist=A(t.twist,.1*Math.sin(o*.4),3,e),t.bob=0;else if(a<$(b.count)-.3){let n=D((a-$(1))*9)*D(($(1)+.95-a)*5);u(s,1.16,.02,1.92,.68,18),u(c,1.98+.03*Math.sin(o*40)*n,.62,.22,-.62,16),t.lean=A(t.lean,.05-.1*n,14,e),t.twist=A(t.twist,.02*Math.sin(o*40)*n,30,e)}else if(a<$(b.groove)){let n=E(a<$(2)?9:(a-$(2))/.5%1*.5,9);u(s,1.75-.55*n,.05,.55-.3*n,0,30),u(c,1.75+.1*n,.3,.75,0,12),t.lean=A(t.lean,.02,8,e),t.bob=-.02*n}else{let n=a/.5,r=Math.floor(n)%4,i=n%1,o=1-(1-Math.min(1,i*1.25))**3,l=[[1.02,0,.22],[1.42,.62,.55],[1.42,-.62,.3],[2.35,0,.5]],d=l[(r+3)%4],f=l[r],p=a<$(b.join)?.7:1,m=1.45+(O(d[0],f[0],o)-1.45)*p,h=O(d[1],f[1],o)*p;if(u(s,m,.06,O(d[2],f[2],o),h,40),this.now-this.point<1.3){let n=Math.atan2(this.look_.z-.2,114.6-this.look_.x);u(c,1.5,.1,.05,-n,12),t.twist=A(t.twist,n*.5,9,e)}else u(c,1.35+.35*(m-1.45),.22,.75,h*.6,14),t.twist=A(t.twist,.16*Math.sin(n*Math.PI/2),9,e);t.bob=-.05*E(i*.5,8),t.lean=A(t.lean,.05*Math.sin(n*Math.PI/4),5,e)}t.whistle.visible=l&&a>$(1)-.3&&a<$(2)-.35,t.baton.visible=a>$(2)-.35;let d=w0.cow.sum(a,(e,t,n)=>t.v*(n%2?1:-1)*T(e,8,24),.8,this.jam.since.cow),f=this.now-this.mooed,p=f<1.3?k(0,.2,f)*(1-k(.9,1.3,f)):a>ny&&a<ry?k(ny+.15,ny+.4,a)*(1-k(ny+1.1,ny+1.45,a)):0;n.shake=.24*d,n.nod=A(n.nod,p?-.34*p:.05*Math.sin(o*.8)+(this.jam.since.cow<=a?.07*Math.sin(a*6.283):0),9,e);{let e=this.away,t=this.city.signs;if(t.group.visible=e>14.4&&this.city.camera.position.y<60,t.group.visible&&t.update(this.leave.ride.x,k(iv+2,av,e)),e>19.999999999999996){this.sound.pace(`putt`,.82+.62*D(this.leave.ride.v/19));let e=this.project(this.leave.ride.x,1,this.leave.ride.z);e&&this.sound.place(`putt`,D(e.x*.7,-.7,.7))}}{let t=this.city.camera.position,n=this.beam=A(this.beam,l&&this.stage===1&&a<$(2)+1.4?1:0,9,e),[r,i]=Z.uBeamAt.value,[o,s]=Z.uBeamTo.value,[c,u]=Z.uBeam.value;if(r.set(t.x-1,2.6,t.z-1.1),o.set(114.6,1.6,.2).sub(r).normalize(),c.setRGB(3.4*n,2.8*n,2.1*n),u.setRGB(0,0,0),a>oy){let e=this.away,n=k(115.39999999999999,sy,a)*(1-k(4.4,6,e)),l=k(iv+1.6,iv+3,e)*(1-k(this.leave.done,this.leave.done+1,e)),d=this.leave.ride;e>9?(r.set(d.x+1.3,.8,d.z),o.set(1,.07,0).normalize()):(r.set(t.x-.4,1,t.z),o.set(1,.035,0).normalize());let f=e>9?2.6*l:2*n;c.setRGB(f,.86*f,.64*f);let p=1.5*k(iv-1.7,iv-.4,e)*(1-k(this.leave.parting+1.3,this.leave.parting+4.3,e));e<this.leave.parting&&(this.gap=[t.x+.4-d.x,t.z-d.z]),i.set(d.x+this.gap[0],1.05,d.z+this.gap[1]),s.set(d.x-.6,1.1,d.z).sub(i).normalize(),u.setRGB(p,.84*p,.6*p)}}let m=0,h=a<ny?1:a>$(58)&&a<iy?.8:0;for(let e of[...T0,`cow`]){let[t,n]=this.where(e),a=this.jam.hit[e]*h,s=(this.over===e?.22+.08*Math.sin(o*7):0)+(this.mode===`song`&&this.stage===2&&this.jam.since[e]===1/0?.05+.05*Math.max(0,Math.sin(o*2.6+m)):0),c=e===`auto`?1.1*k(this.leave.parting+1.2,this.leave.parting+4,this.away):0,l=Math.max(a*.85,s,c),u=c?ly:cy[e],d=e===`cow`?-1:i.named.get(e),f=d<0?1.1:i.len[d]/2,p=d<0?.5:i.wide[d]/2;e===`cow`?r.set(m,t,n,p,f,0,u[0]*l,u[1]*l,u[2]*l):r.set(m,t,n,f,p,i.rows[d*16+3],u[0]*l,u[1]*l,u[2]*l),m++}for(let e of x){let[t,n]=this.where(e),r=this.project(t,1,n);r&&this.sound.place(e,D(r.x*.75,-.8,.8))}}wave(e,t,n){let{cop:r}=this.city,[i,a]=r.arms,o=this.leave.ride,s=Math.sin(e*8.2),c=k(12.5,14,e),l=o.x>101.6?Math.atan2(o.z-.2,114.6-o.x):0;e<.5?(t(i,1,.1,.5,0,10),t(a,1.2,.1,.4,0,10)):e<13?(t(i,1.45+.12*s,.55,.75+.55*s,-.75+.45*s,16),t(a,1.52,.75,.12+.1*s,.5,10)):o.x>104&&o.x<150?(t(i,1.62,.62,2.3,.1,9),t(a,.06,.08,.1,0,7)):(t(i,.1,.1,.16,0,4),t(a,.1,.1,.16,0,4)),r.twist=A(r.twist,e<13?.16*Math.sin(e*4.1):D(l,-1.9,1.9),5,n),r.lean=A(r.lean,.05*(1-c),5,n),r.bob=e<13&&e>.5?-.02*Math.abs(s):0}aired=-1;steam=0;breeze=0;strums=[];lastShell=-9;bored=3;spark(e,t,n,r){let{city:i,now:a}=this,o=(this.t>ty[0]&&this.t<ty[1]?9:6)+5*n;if(i.sparks.fire(e,2.4,t,a,r?o:o*.8,(e*.0091+t*.031+4)%1,!r,!0),this.mode===`end`&&r&&(this.strums=this.strums.filter(e=>a-e<.4),this.strums.push(a),this.strums.length>4&&a-this.lastShell>.55)){this.lastShell=a,this.strums.length=0;let e=this.rig.last,t=e=>Math.sin(a*e*91.7),n=e.d*.3;i.sky.fire(e.x+t(1)*n*Math.min(1.6,this.aspect),Math.min(46,e.d*.16),e.z+t(1.7)*n,a,D(e.d*.085,7,34),a*.37%1,!1,t(3)>0)}}airs(e){let{city:t,now:n}=this,{puffs:r,petals:i}=t,a=t.traffic,o=this.t,s=this.aired,c=this.away,l=o>s&&o-s<.5,u=e=>a.named.get(e)*16;if(this.aired=o,t.train.update(this.mode===`idle`?n:o),l&&o>my[0][0]-1&&o<ay)for(let[e,r,i,a,c,l,u,d]of my)e>s&&e<=o&&t.sky.fire(r,i,a,n-(o-e),c,l,u,d);if(this.breeze=A(this.breeze,0,.9,e),i.u.uGust.value+=this.breeze*e,i.u.uMany.value=A(i.u.uMany.value,this.mode===`idle`?.4:c>17.2?.75:this.stage<2?.9:.6,.7,e),t.camera.position.y>40)return;if((this.steam-=e)<0){this.steam=.3;let e=-(t.plan.neckHalf(128)+2.7);r.blow(127.5,1.5,e,n,[.1,.5,.12],.15,.34,2.3,.3),r.blow(128.1,1.45,e+.1,n,[.05,.4,.1],.12,.28,2,.3)}if(!l)return;let d=(e,t,i,a,o,s,c)=>r.blow(e,t,i,n,a,o,s,c);if(this.mode===`song`&&o<ny){let{rows:e}=a,t=u(`bus`),n=u(`bullet`),r=u(`truck`),i=u(`pothole`);w0.pothole.between(s,o,(t,n)=>{if(t>=this.jam.since.pothole)for(let[t,r]of[[.6,1.5],[-.7,1.1],[.1,2]])d(e[i]+1.1,.16,e[i+2]+.95,[t,2.6*n.v,r],.15,.6,.75)}),w0.bus.between(s,o,(n,r)=>{if(!(n<this.jam.since.bus))for(let n of[-2.7,2.9])d(e[t]+n,.32,e[t+2]-1.32,[-.5,.15,-3.4*r.v],.42,.62,1.1)}),w0.bullet.between(s,o,(t,r)=>{t>=this.jam.since.bullet&&d(e[n]-1,.34,e[n+2]-.2,[-2.2*r.v,.2,-.2],.15,.55,.9)}),w0.truck.between(s,o,t=>{t>=this.jam.since.truck&&d(e[r]-2.4,.42,e[r+2]+1.28,[-.6,.1,1.5],.2,.4,1.1)})}if(c>=0){let t=a.rows,n=this.leave.ride;for(let t of C0)17.2+t>c-e&&17.2+t<=c&&(d(n.x-1.5,.36,n.z+.35,[-1.7,.3,.5],.3,.85,1.9),d(n.x-1.5,.36,n.z+.35,[-2.3,.5,.9],.22,.7,1.5));if(c>17.2+C0[9]&&c<22.799999999999997&&Math.floor(c*9)!==Math.floor((c-e)*9)&&d(n.x-1.5,.36,n.z+.35,[-1.4,.2,.4],.2,.5,1.3),c>.55&&c<3.6&&Math.floor(c*11)!==Math.floor((c-e)*11))for(let e of[`truck`,`bus`,`bullet`,`pothole`]){let n=u(e),r=a.len[n/16]/2;t[n]<150&&d(t[n]-r,.4,t[n+2]+(e===`bus`?-.8:.7),[-1.2,.15,0],e===`truck`||e===`bus`?.38:.18,.5,1.5)}}}light(e){let{city:t,jam:n}=this,r=this.t,i=t.lamps.u.uBeats.value,a=(e,t=1.5)=>r<e?0:1+t*E(r-e,5),o=e=>ry+m(e),s=this.mode===`song`;Z.uBeat.value=Math.max(0,r)*2;let c=t.signal;if(this.mode===`idle`||r<ny){Z.uDusk.value=r<0?1:1-.3*k($(6),$(28),r)-.66*k($(27),ny-.4,r),Z.uLamp.value=1,Z.uTown.value=1,n.guitar=0,n.power=[1,1],n.beat=0,n.panic=s?(this.calm?.12:1)*k(.1,.3,r)*(1-k($(1)-.06,$(1),r)):0,n.sync=s&&r>$(2)?1:0;let e=this.count8()/8;n.hop=r<$(b.join)?0:.3*e+.75*k($(23),$(27),r),n.spread=r<$(23)?16+34*e:60+420*k($(23),$(28),r),t.strings.u.uBase.value=.16,t.strings.u.uBody.value=0,i[1]=i[2]=i[6]=1,i[7]=0,i[3]=1,t.flows.u.uShow.value=1,c.red.uOn.value=1,c.board.uOn.value=1,this.count(120-Math.max(0,r))}else if(r<ry){let e=r-ny,a=this.calm||e<.05?0:e<.1?.5:e<.15?.08:e<.19?.28:0;Z.uLamp.value=a,Z.uTown.value=a,n.power=[a,0],n.guitar=+!a,n.beat=n.hop=n.sync=0,i[1]=i[2]=i[3]=i[6]=i[7]=0,t.flows.u.uShow.value=0,t.strings.u.uBase.value=0,t.strings.quiet(),Z.uDusk.value=.04*(1-k(0,.5,e)),c.red.uOn.value=a,c.board.uOn.value=a,this.page.count(0,!1)}else{let e=k(115,116,r);n.guitar=1-e,n.power=[O(Math.min(2.4,a(o(0),1.8)),1,e),O(Math.min(2.4,a(o(3),1.4)),1,e)],n.beat=k(o(16),o(24),r)*(this.calm?.35:1),n.hop=this.away>=0?0:.8*(1-e)+.35*e,n.spread=1e4,n.sync=this.away>=0?0:1,n.panic=0,Z.uDusk.value=0,Z.uLamp.value=Math.min(1.7,a(o(6),.7))*(r<o(6)?0:1);let s=w0.kick.sum(r,(e,t)=>t.v*E(e,6),.8),l=w0.hat.sum(r,(e,t)=>t.v*E(e,9),.5),u=fy.sum(r,(e,t)=>t.v*E(e,5),.8),d=k($(36),$(37),r);if(i[3]=r<o(6)?0:(.85+(this.calm?.15:.55)*l)*Math.min(1.6,a(o(6),.8)),t.strings.u.uBody.value=Math.max(1-.9*e,k(6,9,this.away)),t.strings.u.uBase.value=r<o(8)?0:(.62-.28*k(16,21,this.away))*Math.min(2.2,a(o(8),2)),i[1]=r<o(11)?0:(.72+.55*u*d+.3*(1-d))*Math.min(2,a(o(11),1.2)),i[2]=r<o(14)?0:.3+1.1*s,i[6]=r<o(12)?0:1,i[7]=k(o(14),o(20),r),Z.uTown.value=r<o(14)?0:Math.min(1.5,a(o(14),.8)),t.flows.u.uShow.value=r<o(14)?0:1,t.strings.u.uSwing.value=1.15*k(20,60,t.camera.position.y),r<o(14)+2.6&&r>o(14)?t.houses.u.uPulse.value.set(150,0,(r-o(14))*330,1.6):t.houses.u.uPulse.value.z=(this.now-this.ring)*190,r>o(8)&&!this.rung){this.rung=!0;for(let e=0;e<6;e++)t.strings.pluck(e,30,1.2,this.now+e*.03)}c.red.uOn.value=1,c.board.uOn.value=1,this.away<0&&this.count(iy-r),this.write(r)}let l=k($(36),$(38),r)*(1-k(oy,sy,r));t.houses.u.uParty.value=l,t.trees.u.uShine.value=r<0?.25:r>=ny&&r<ry?0:.25+.75*k($(28),$(31),r);let u=t.houses.u.uBands.value,d=this.play.bands,f=[[w0.kick,5],[w0.chug,6],[w0.dhol,6],[w0.snare,6],[w0.chug,9],[w0.stick,10],[fy,5],[w0.hat,10]];for(let t=0;t<8;t++){let[n,i]=f[t],a=l>0?n.sum(r,(e,t)=>t.v*E(e,i),.9):0;this.bands[t]=A(this.bands[t],D(.14+.72*a+d[t]*.8,0,.98),a>this.bands[t]?40:11,e),u[t]=this.bands[t]}this.away>=0&&(c.red.uOn.value=0,c.board.uOn.value=0,c.green.uOn.value=1,t.traffic.u.uBye.value=1)}rung=!1;saidN=-1;count(e){let t=Math.max(0,Math.ceil(e-.02));t!==this.saidN&&(this.saidN=t,this.city.signal.say(String(t).padStart(t<100?2:3,`0`)),this.page.count(t,this.stage>=3&&this.t<sy))}write(e){let t=k(ay,111.14999999999999,e)*(1-k(114.1,114.8,e));if(this.jam.ink=t,t<=0)return;let n=Math.ceil(iy-e-.02),r=`${n}/${this.aspect<.95}`;if(r===this.shapeSaid)return;this.shapeSaid=r;let i=y0[n%10],a=this.aspect<.95,o=a?26:25,s=a?33:50,c=a?11.5:14;this.jam.draw((e,t)=>{let n=a?t:e+47,r=a?-(e+48):t,l=Math.abs(n),u=Math.abs(r);if(l>o||u>s)return .02;let d=l>o-c?n<0?r<0?1:4:r<0?2:5:-1,f=u>s-c?r<0?0:6:u<c/2?3:-1;return d>=0&&i[d]===`1`||f>=0&&i[f]===`1`?1:.02})}frame(e){this.aspect=e;let t=e<.95,n=e,r=(e=1,r=89.9,i=0)=>t?N(188,8,r,i,128*e,296*e,46,n):N(186,12,r,-90+i,306*e,137*e,46,n),i=e=>$(e),a=[[i(24),M([94.4,9.4,1.2],[111,.9,1],47,.0055)],[i(26),M([95,16,9],[113,0,1],46,.005)],[i(28),M([97,27,17],[116,0,0],44,.004)],[i(29.6),M([107,47,22],[125,0,0],42,.002)],[ny,M([143,86,12],[150,0,0],42,0)],[ny+.7,M([147,96,10],[153,0,0],42,0)]];if(t)for(let[,e]of a)e.turn*=.35,e.d*=1.12;let o=t?[[ry,r(.9)],[ry+1.6,r(1)],[i(36)-.6,r(1.03)],[i(38),N(150,0,56,-14,74,190,46,n)],[i(40)+.5,N(96,0,40,0,34,110,48,n)],[i(44),N(130,0,44,6,36,110,48,n)],[i(48)-.6,N(110,0,48,0,40,130,48,n)],[i(50),r(.96,78,10)],[i(54)-1,r(1)],[oy,r(1)]]:[[ry,r(.86)],[ry+1.6,r(1)],[i(36)-.6,r(1.03)],[i(37.4),N(150,-4,40,-62,178,76,44,n,.004)],[i(40)-.4,N(150,-4,34,-112,168,76,44,n,.004)],[i(41),N(150,0,60,-90,104,48,42,n)],[i(43.6),N(158,0,56,-90,98,46,42,n)],[i(44.8),N(156,0,25,0,62,34,46,n,.003)],[i(47.2),N(178,0,23,0,58,32,46,n,.003)],[i(48)+1.2,N(120,0,38,-52,190,84,46,n)],[i(51),N(170,0,58,-90,250,112,46,n)],[i(53.6),r(1)],[oy,r(.98)]];o.push([sy,te(n)]),this.leave.frame(e);let s=ie(a),c=ie(o);this.way=e=>e<ny+.66?s(e):c(e)}still(e){this.stills??=[[0,$(24)],[53.5,$(28)],[59,62],[ry,ry+1.6],[72.6,76],[80,84],[88,91],[96,97.2],[101.5,102],[106.5,107.2],[115.39999999999999,sy],...this.leave.stills().map(([e,t])=>[iy+e,iy+t])];let t=this.stills[0];for(let n of this.stills)n[0]<=e&&(t=n);return t!==this.held&&(this.held&&(this.blink=this.now,this.city.pipe.cut()),this.held=t),t[1]}stills;held;blink=-9;look(e){let t=this.t,n=te(this.aspect),r=this.calm&&(this.stage>2||this.away>=0)?this.still(t):t,i;if(this.rig.shake=this.jam.panic*.5+.35*this.flash,this.away>=0)i=this.leave.pose(r-iy);else if(this.stage===0)i=n;else if(this.stage===1)i=M([108.5+.5*k($(1),$(2)+1,t),1.72,.34],[114.6,1.98,.2],25,.011);else if(this.stage===2){let t=this.count8()/8;this.near=A(this.near,t,.55,e);let n=this.near,r=re(M([93.2,3.6,.4],[112,2,.7],44,.0055),M([94.2,8.8,1.1],[111,1,1],47,.0055),n),a=(this.now-this.point)/2.6;if(i=r,a<1&&!this.calm){let e=Math.sin(Math.PI*D(a))**1.5*.8,[t,n]=[this.look_.x,this.look_.z],o={...r,x:t+.5,y:1.2,z:n,d:Math.hypot(t-90,5)*.82,tilt:r.tilt+2,turn:r.turn*.3+Math.atan2(n-.8,t-90)/(Math.PI/180)*.7,fov:33};o.focus=o.d,i=re(r,o,e)}}else i=this.stage<7?this.way(r):n;return this.onLook?.(i,t)??i}onLook;glass(e){let t=this.lens,n=this.rig.last,r=this.city.camera.position.y,i=k(18,110,r),a=this.t;t.focus=n.focus,t.blur=n.blur,t.soft=1-k(40,120,r),t.bloom=O(.5,.85,i),t.streak=O(.06,.1,i),t.exposure=O(1,1.18,i),t.vignette=O(.45,.3,i),t.grain=.03,t.split=O(.3,.15,i),t.shutter=this.calm?0:O(.4,.25,i),t.rich=O(1.08,1.12,i),t.trail=this.away>0?k(5.2,7.4,this.away)*(1-k(14.6,15.8,this.away)):0,t.linger=1.5,this.flash=A(this.flash,0,5,e),t.black=Math.max(a>ny&&a<ry?k(ny+.42,ny+.62,a):0,1-k(0,.4,this.now-this.blink)),a>=ry&&a<ry+.3&&!this.dropped&&(this.dropped=!0,this.city.pipe.cut())}dropped=!1;reset(){this.mode=`idle`,this.t=-1,this.heardTo=this.seenTo=0,this.nextIn=$(b.join),this.leapt=this.rung=this.dropped=!1,this.held=void 0,this.longer=0,this.near=0,this.stage=0,this.saidN=-1,this.shapeSaid=``,this.told.clear(),this.waiting.length=0,this.point=-9,this.leave.restore(),this.city.traffic.u.uBye.value=0,this.jam.reset(),this.play.reset();for(let e of[`putt`,`night`,`idle`])this.sound.open(e,0,0,.3);this.sound.stop(),this.sound.hush(),this.city.strings.quiet(),this.city.sky.reset(),this.city.sparks.reset(),this.city.birds.back(),this.aired=-1,this.bored=4,this.city.signal.green.uOn.value=0;for(let e of x)this.page.crew(e,`wait`);this.page.mode(`idle`),this.page.act(`idle`),this.rig.ease(this.now,1.2)}},gy=8,_y=class{on=!0;begun=0;skipped=0;bank=new Map;waiting=new Map;lost=!1;ctx;master;wet;bus;near;haze;bend;wobble;loops=new Map;want=new Map;pans=new Map;held=[];lead;constructor(e=48e3,t=2){let n=0;for(let r=0;r<t;r++){let t=new Worker(new URL(new URL(`worker-BNvCg1_5.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r=()=>{n<v1.length?t.postMessage({name:v1[n++],rate:e}):t.terminate()};t.onmessage=e=>{let{name:t,ch:n}=e.data,i=new AudioBuffer({numberOfChannels:n.length,length:n[0].length,sampleRate:e.data.rate});n.forEach((e,t)=>i.copyToChannel(e,t)),this.bank.set(t,i),this.waiting.get(t)?.forEach(e=>e()),this.waiting.delete(t),this.hang(),r()},t.onerror=()=>{this.lost=!0;for(let e of this.waiting.values())e.forEach(e=>e());this.waiting.clear()},r()}}has(e){return this.bank.has(e)}ready(e){return this.has(e)||this.lost?Promise.resolve():new Promise(t=>{let n=this.waiting.get(e)??[];n.push(t),this.waiting.set(e,n)})}get running(){return this.ctx?.state===`running`}get now(){return this.ctx?.currentTime??0}get lag(){return this.ctx?this.ctx.baseLatency+(this.ctx.outputLatency||0):0}get heard(){return this.running&&this.begun?this.now-this.lag-this.begun+this.skipped:void 0}when(e){return this.begun+e-this.skipped}next(e=1,t=.035){let n=this.now-this.begun+this.skipped;if(!this.begun||n<0)return this.now;let r=n%gy,i=Math.max(0,(Math.floor(r/h/e)-1)*e);for(;m(i)<r-t;)i+=e;return Math.max(this.now,this.when(n-r+m(i)))}unlock(){this.ctx||this.build(),this.ctx.state!==`running`&&this.ctx.resume()}mute(e){this.on=!e,this.ctx&&this.master.gain.setTargetAtTime(e?0:.8,this.now,.04)}rest(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}build(){let e=this.ctx=new AudioContext({latencyHint:`interactive`}),t=t=>{let n=e.createGain();return n.gain.value=t,n},n=(t,n,r=.7,i=0)=>{let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,a.gain.value=i,a},r=(...e)=>{e.reduce((e,t)=>(e.connect(t),t))};this.master=t(this.on?.8:0);let i=e.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=12,i.attack.value=.003,i.release.value=.16;let a=t(.56),o=e.createWaveShaper(),s=new Float32Array(2049);for(let e=0;e<2049;e++){let t=e/1024-1,n=Math.abs(t);s[e]=Math.sign(t)*(n<.6?n:.6+.36*Math.tanh((n-.6)/.36))}o.curve=s,r(this.master,i,a,o,e.destination),this.wet=t(1),this.ready(`hall`).then(()=>{let n=this.bank.get(`hall`);if(!n)return;let i=e.createConvolver();i.buffer=n,r(this.wet,i,t(.55),this.master)}),this.bus={street:t(1),town:t(1),air:t(1),fx:t(1),tail:t(1),crunch:t(1),solo:t(1),clean:t(1)};let{street:c,town:l,air:u,fx:d,crunch:f,solo:p,clean:m}=this.bus;this.near=n(`lowpass`,2e4,.5),r(c,this.near,this.master),r(this.near,t(.16),this.wet),this.haze=n(`lowpass`,2e4,.5),r(l,this.haze,this.master),r(this.haze,t(.05),this.wet),u.connect(this.master),d.connect(this.master),this.bus.tail.connect(this.wet),r(m,n(`highpass`,90),n(`peaking`,2600,.8,3),this.master),r(m,t(.7),this.wet);let g=(e,t)=>{let n=new Float32Array(1025);for(let r=0;r<1025;r++)n[r]=Math.tanh((r/512-1)*e+t)-Math.tanh(t);return n},_=(t,n)=>{let r=e.createWaveShaper();return r.curve=g(t,n),r.oversample=`4x`,r};{let e=t(.36);r(f,n(`highpass`,120),n(`peaking`,700,.7,3),_(3.4,.16),n(`highpass`,90),n(`peaking`,2400,.9,4),n(`peaking`,430,.9,-3),n(`lowpass`,5200,.8),e,this.master),r(e,t(.4),this.wet)}{let i=t(.205);r(p,n(`highpass`,150),n(`peaking`,850,.7,6),_(9,.22),n(`lowpass`,6500),_(3.2,-.1),n(`highpass`,110),n(`peaking`,1500,.8,3),n(`peaking`,420,.9,-2),n(`lowpass`,4600,.8),n(`lowpass`,7e3),i,this.master);let a=e.createDelay(1),o=t(.34),s=n(`lowpass`,2600);a.delayTime.value=h*6,r(i,a,s,t(.3),this.master),r(s,o,a),r(i,t(.5),this.wet)}this.bend=e.createConstantSource(),this.bend.offset.value=0,this.bend.start(),this.wobble=e.createOscillator(),this.wobble.frequency.value=5.7,this.wobble.start(),this.hang()}voice(e,t,n,r=0,i=1){let a=this.ctx,o=this.bank.get(e);if(!a||!o)return;let s=a.createBufferSource(),c=a.createGain(),l=a.createStereoPanner();return s.buffer=o,s.playbackRate.value=i,c.gain.value=n,l.pan.value=r,s.connect(c).connect(l).connect(t),{src:s,gain:c,pan:l}}hang(){if(this.ctx)for(let e of[...g1,..._1]){let t=_1.includes(e);if(this.loops.has(e)||!this.has(e)||!t&&!this.begun)continue;let n=e in p1.town&&!(e in p1.street),r=this.voice(e,t?this.bus.air:n?this.bus.town:this.bus.street,0,this.pans.get(e)??0),i=Math.max(this.now+.03,t?0:this.begun);r.src.loop=!0,t||(r.src.loopEnd=gy),r.src.start(i,t?0:(i-this.begun)%gy);let a=this.want.get(e)??0;a&&r.gain.gain.setTargetAtTime(a,i,.02),this.loops.set(e,r)}}begin(e=.06){this.stop(),this.skipped=0,this.ctx&&(this.begun=this.now+e,this.hang())}open(e,t,n=0,r=.004){this.want.set(e,t);let i=this.loops.get(e)?.gain.gain;if(!i)return;let a=Math.max(this.now,n);i.cancelScheduledValues(a),i.setTargetAtTime(t,a,r)}pace(e,t){this.loops.get(e)?.src.playbackRate.setTargetAtTime(t,this.now,.08)}place(e,t){Math.abs((this.pans.get(e)??9)-t)<.03||(this.pans.set(e,t),this.loops.get(e)?.pan.pan.setTargetAtTime(t,this.now,.06))}distance(e,t){if(!this.ctx)return;let n=e=>2e4*.02**Math.min(1,Math.max(0,e));this.near.frequency.setTargetAtTime(n(e),this.now,.08),this.haze.frequency.setTargetAtTime(n(t),this.now,.08)}duck(e){this.ctx&&this.bus.town.gain.setTargetAtTime(1-e,this.now,.15)}close(e=0,t=.004){for(let n of g1)this.open(n,0,e,t)}stop(){for(let[e,t]of this.loops)_1.includes(e)||(t.gain.gain.cancelScheduledValues(this.now),t.gain.gain.setTargetAtTime(0,this.now,.02),t.src.stop(this.now+.2),this.loops.delete(e));for(let e of g1)this.want.delete(e);this.begun=0}shot(e,{k:t=1,at:n=0,pan:r=0,rate:i=1,echo:a=0,loop:o=!1,from:s=0}={}){let c=this.ctx&&this.voice(e,this.bus.fx,t,r,i);if(c){if(a){let e=this.ctx.createGain();e.gain.value=a,c.pan.connect(e).connect(this.bus.tail)}return c.src.loop=o,c.src.start(Math.max(this.now,n),s),c}}fade(e,t,n){if(!e)return;let r=Math.max(this.now,t);e.gain.gain.cancelScheduledValues(r),e.gain.gain.setTargetAtTime(0,r,n),e.src.stop(r+n*7)}hush(e=.02,t=0){if(!this.ctx)return;let n=Math.max(this.now,t);for(let[t,r]of[[`fx`,this.master],[`tail`,this.wet]]){let i=this.bus[t];i.gain.setTargetAtTime(0,n,e),setTimeout(()=>i.disconnect(),1e3*(n-this.now+e*9)),(this.bus[t]=this.ctx.createGain()).connect(r)}this.held.forEach(t=>t&&this.fade(t,n,e)),this.held=[],this.choke(n)}note(e,t,n,r=0){let i=h1.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t),a=this.ctx&&this.voice(`note-${i}`,t,n,r,2**((e-i)/12));return a&&this.tie(a,this.bend),a}tie(e,t,n=!0){e.src.detune&&(n?t.connect(e.src.detune):t.disconnect(e.src.detune))}pick(e,t,n=1,r=0,i=!1,a=0){if(!this.ctx)return;let o=this.note(t,i?this.bus.clean:this.bus.crunch,0,a);if(!o)return;let s=Math.max(this.now,r);o.gain.gain.setValueAtTime(0,s),o.gain.gain.linearRampToValueAtTime(n*(i?.5:.42),s+.003),o.src.start(s);let c=this.held[e];c&&this.fade(c,s,i?.05:.01),o.src.onended=()=>this.tie(o,this.bend,!1),this.held[e]=o}sing(e,t,n,r=1){if(!this.ctx)return;let i=this.note(e,this.bus.solo,0);if(!i)return;let a=Math.max(this.now,t),o=i.gain.gain;o.setValueAtTime(0,a),o.linearRampToValueAtTime(.5+.4*r,a+.004),i.src.start(a);let s=this.ctx.createGain();s.gain.value=0,s.gain.setValueAtTime(0,a+.28),s.gain.linearRampToValueAtTime(34,a+.7),this.wobble.connect(s),this.tie(i,s),this.lead&&this.lead.until>a&&this.fade(this.lead,a,.006),i.src.onended=()=>{this.tie(i,this.bend,!1),s.disconnect(),this.wobble.disconnect(s)},this.lead={...i,until:1e9},n<1e8&&this.choke(n)}choke(e){let t=this.lead;!t||t.until<e||(t.until=Math.max(e,this.now),this.fade(t,t.until,.05))}lean(e){this.ctx&&this.bend.offset.setTargetAtTime(e*100,this.now,.025)}},vy=e=>document.getElementById(e),yy=[`#ffd21f`,`#fff3dc`,`#ff7fb0`,`#6fe3c0`,`#ff8a3c`,`#9fd4ff`];function by(e,t,n=`#ff2c18`){e.clearRect(0,0,44,24),e.fillStyle=`#2a0b0a`;for(let t=0;t<24;t++)for(let n=0;n<44;n++)(n+t)%2==0&&e.fillRect(n,t,1,1);e.fillStyle=n;let r=Math.round((44-t.length*10-(t.length-1)*4)/2);[...t].forEach((t,n)=>{let i=y0[t];if(!i)return;let a=r+n*14;[[1,0,8,3],[0,1,3,9],[7,1,3,9],[1,9,8,2],[0,10,3,9],[7,10,3,9],[1,17,8,3]].forEach((t,n)=>i[n]===`1`&&e.fillRect(a+t[0],2+t[1],t[2],t[3]))})}var xy=class{onAsk;onHover;onMode;onAct;plates={};root=document.documentElement;say_=vy(`say`);timer=0;pool=[];turn=0;where=Object.assign(document.createElement(`span`),{id:`where`});away=0;hits={};led=vy(`count`).getContext(`2d`);n=-1;constructor(){let e=vy(`band`);for(let t of x){let{plate:n,name:r,part:i}=S[t],a=this.plates[t]=document.createElement(`button`);a.type=`button`,a.className=`plate wait`,a.dataset.m=t,a.append(...[[`no`,n],[`name`,r],[`part`,i]].map(([e,t])=>Object.assign(document.createElement(`span`),{className:e,textContent:t}))),a.addEventListener(`click`,()=>this.onAsk?.(t));for(let[e,n]of[[`pointerenter`,1],[`focus`,1],[`pointerleave`,0],[`blur`,0]])a.addEventListener(e,()=>this.onHover?.(n?t:void 0));e.append(a),this.crew(t,`wait`)}let t=vy(`air`);for(let e=0;e<34;e++){let e=document.createElement(`span`);e.className=`peep`,e.addEventListener(`animationend`,()=>e.classList.remove(`go`)),t.append(e),this.pool.push(e)}t.append(this.where)}say(e,t=``,n=0){clearTimeout(this.timer);let r=this.say_;e?(r.classList.remove(`on`),r.offsetWidth,r.children[0].textContent=e,r.children[1].textContent=t,r.classList.add(`on`),n&&(this.timer=window.setTimeout(()=>this.hush(),n*1e3))):this.hush()}hush(){clearTimeout(this.timer),this.say_.classList.remove(`on`)}crew(e,t){let n=this.plates[e];for(let e of[`wait`,`next`,`in`])n.classList.toggle(e,e===t);let{name:r,part:i}=S[e];n.setAttribute(`aria-label`,t===`wait`?`${r}, ${i}. Ask them to play`:t===`next`?`${r}, ${i}. Coming in on the next bar`:`${r}, ${i}. Playing`),t!==`in`&&(this.hits[e]=0,n.style.setProperty(`--hit`,`0`))}beat(e){if(this.root.classList.contains(`crew`))for(let t of x){let n=this.plates[t].classList.contains(`in`)?Math.min(1,e[t]):0;Math.abs(n-(this.hits[t]??0))<.02||(this.hits[t]=n,this.plates[t].style.setProperty(`--hit`,n.toFixed(2)))}}count(e,t){vy(`count`).classList.toggle(`on`,t),e!==this.n&&(this.n=e,by(this.led,String(e).padStart(e<100?2:3,`0`)))}get left(){return this.n<0?120:this.n}mode(e){this.root.dataset.mode=e,e===`idle`&&(this.hush(),this.root.classList.remove(`crew`,`there`)),this.onMode?.(e)}act(e){this.root.dataset.act=e,this.root.classList.toggle(`crew`,e===`join`),this.onAct?.(e)}recent=[];peep(e,t,n,r,i=!1){let a=this.pool[this.turn++%this.pool.length],o=this.turn;a.classList.remove(`go`),a.offsetWidth,a.textContent=e;let s=performance.now(),c=Math.min(33.6,Math.max(17.6,innerWidth*.019))*r,l=e.length*c*.7,u=c*1.1,d=l/2+8,f=Math.min(innerWidth-d,Math.max(d,(t*.5+.5)*innerWidth-(i?l/2:0))),p=Math.max(innerHeight*.12,(.5-n*.5)*innerHeight);this.recent=this.recent.filter(e=>s-e.at<720);let m=e=>!this.recent.some(t=>Math.abs(t.x-f)<(t.w+l)/2&&Math.abs(t.y-e)<(t.h+u)/2);for(let e of[0,-1,1,-2,2,-3,3])if(m(p+e*u)){p+=e*u;break}this.recent.push({x:f,y:p,w:l,h:u,at:s}),a.style.cssText=`--x:${f.toFixed(0)}px;--y:${p.toFixed(0)}px;--k:${r.toFixed(2)};--r:${o*37%23-11}deg;color:${yy[o*5%yy.length]}`,a.classList.add(`go`)}note(e,t,n){let r=this.where;r.textContent=e;let i=Math.min(innerWidth-90,Math.max(90,(t*.5+.5)*innerWidth)),a=Math.max(70,(.5-n*.5)*innerHeight-34);r.style.transform=`translate(-50%, -100%) translate(${i.toFixed(0)}px, ${a.toFixed(0)}px)`,r.classList.add(`on`),clearTimeout(this.away),this.away=window.setTimeout(()=>r.classList.remove(`on`),700)}},Sy=class{g;box=vy(`load`);canvas=this.box.querySelector(`canvas`);to=0;k=0;raf=0;order=[];constructor(){this.g=this.canvas.getContext(`2d`);for(let e=0;e<17;e++)for(let t=0;t<17;t++){let n=Math.hypot(t-8,e-8)/8.5;n<.97&&this.order.push({x:t,y:e,at:n*.86+(t*7+e*13)*41%17/17*.14})}let e=()=>{this.k+=(this.to-this.k)*.12,this.draw(),this.raf=requestAnimationFrame(e)};e()}got(e){this.to=Math.max(this.to,e)}draw(){let e=this.g;e.clearRect(0,0,340,340);for(let t of this.order){let n=Math.min(1,Math.max(0,(this.k*1.03-t.at)*9)),r=t.x*20+10,i=t.y*20+10;e.fillStyle=n>.02?`rgb(${60+195*n|0},${14+34*n|0},${16+14*n|0})`:`#24101a`,e.beginPath(),e.arc(r,i,6.6+n*.9,0,7),e.fill(),n>.5&&(e.fillStyle=`rgba(255,${120+60*n|0},${96+40*n|0},${n*.8})`,e.beginPath(),e.arc(r,i,2.7,0,7),e.fill())}}async done(e,t,n,r){this.to=1;let i=e/this.canvas.getBoundingClientRect().width;r||(await new Promise(e=>setTimeout(e,260)),await this.canvas.animate([{transform:`none`},{transform:`translate(${t}px, ${n}px) scale(${i})`}],{duration:420,easing:`cubic-bezier(.5, 0, .2, 1)`,fill:`forwards`}).finished),this.box.classList.add(`going`),setTimeout(()=>{cancelAnimationFrame(this.raf),this.box.remove()},1e3)}},Cy={auto:1.75,hatch:1.5,sedan:1.5,suv:1.85,bus:3.15,truck:2.95,scooter:1.7,bike:1.65},wy=new U;function Ty(e,t,n,r=0,i=130){let a=e.camera,o=a.position,s=wy.set(t,n,.5).unproject(a).sub(o).normalize(),c=e.traffic,l,u=(e,t,n,i,a,c,l)=>{let u=Math.cos(i),d=Math.sin(i),f=o.x-e,p=o.z-n,m=Math.hypot(f,o.y-t,p)*r,h=[f*u+p*d,o.y-t-c/2,-f*d+p*u],g=[s.x*u+s.z*d,s.y,-s.x*d+s.z*u],_=[a/2+m,c/2+m,l/2+m],v=0,y=1e9;for(let e=0;e<3;e++){let t=Math.abs(g[e])<1e-6?1e-6:g[e],n=(-_[e]-h[e])/t,r=(_[e]-h[e])/t;v=Math.max(v,Math.min(n,r)),y=Math.min(y,Math.max(n,r))}return v<=y?v:void 0},d=(e,t)=>{e!==void 0&&e>.3&&(!l||e<l.d)&&(l={...t,d:e})};for(let e=0;e<c.n;e++){let t=e*16,n=c.rows[t],r=c.rows[t+2];c.rows[t+1]<-50||Math.abs(n-o.x)>i||Math.abs(r-o.z)>i||d(u(n,0,r,c.rows[t+3],c.len[e],Cy[i0[c.type[e]]],c.wide[e]),{i:e})}if(d(u(111.4,0,2.6,Math.PI/2,2.5,1.75,.8),{member:`cow`}),d(u(114.6,.46,.2,0,.6,1.95,.8),{what:`cop`}),d(u(119.2,4.5,1.25,0,.5,2.7,1.1),{what:`signal`}),l?.i!==void 0)for(let[e,t]of c.named)t===l.i&&(l.member=e);return l}var Ey=(e,t=[-1,-1,1,-1,1,1,-1,1])=>{let n=new vd;return n.setAttribute(`position`,new ls(t,2)),n.setIndex([0,1,2,0,2,3]),n.boundingSphere=new ps,n.instanceCount=e,n},e2=e=>({value:Array.from({length:e},()=>new K(0,0,0,-1e3))}),t2=class{shells;mesh;spill;next=0;u;constructor(e=14,t=170,n=1,r=88){this.shells=e,this.u={uAt:e2(e),uHow:e2(e)};let i=e*t,a=r0(r),o=Ey(i),s=new Float32Array(i*4),c=Math.sqrt(n),l=e=>e.toFixed(4);for(let e=0;e<i;e++){let n=a()*2-1,r=a()*6.2832,i=Math.sqrt(1-n*n),o=a()<.22?.45+.2*a():.84+.16*a();s.set([i*Math.cos(r)*o,n*o,i*Math.sin(r)*o,(e/t|0)+a()*.98],e*4)}o.setAttribute(`iA`,new Tc(s,4));let u=`vec3 tint(float h){ return clamp(.5 + .75 * vec3(cos(h * 6.2832), cos(h * 6.2832 - 2.094), cos(h * 6.2832 + 2.094)), .02, 1.); }`,d=`uniform vec4 uAt[${e}], uHow[${e}];`;this.mesh=new Sc(o,i1(`fireworks`,`in vec2 position; in vec4 iA; ${d} uniform float uTime, uFog, uUpside; uniform sampler2D uSeen; uniform vec2 uClip, uSize; out vec2 vQ; out vec3 vC; flat out float vL; ${u}
      // thrown hard, stopped by the air, and then it only falls
      vec3 way(vec4 how, float t){ float far = how.y * (1. - exp(-t * ${l(3.6/c)})); return vec3(iA.x * far, iA.y * far * (how.z > .5 ? .10 : 1.) - ${l(2.6)} * t * t * how.y / 34., iA.z * far); }
      void main(){ int s = int(iA.w); float q = fract(iA.w), t = uTime - uAt[s].w, life = (1.3 + 1.2 * q) * ${l(n)}; vec4 how = uHow[s]; gl_Position = vec4(0., 0., 2., 1.); vC = vec3(0.); vQ = vec2(0.); vL = 0.; if (t < 0. || t > life || uUpside > .5) return;
        mat4 M = projectionMatrix * viewMatrix; vec4 A = M * vec4(uAt[s].xyz + way(how, t), 1.), B = M * vec4(uAt[s].xyz + way(how, max(t - ${l(.2*c)}, 0.)), 1.); if (A.w < 1. || B.w < 1.) return; vec2 at = A.xy / A.w * .5 + .5; float z = textureLod(uSeen, at, 0.).r * 2. - 1.; if (2. * uClip.x * uClip.y / (uClip.y + uClip.x - z * (uClip.y - uClip.x)) < A.w * .995 - .5) return;
        vec2 m = .5 * uSize, a = A.xy / A.w * m, b = B.xy / B.w * m, d = a - b; float l = length(d), own = how.y * .0062 * projectionMatrix[1][1] * m.y / A.w, w = max(own, .8), wide = w * 5.; d = l > .01 ? d / l : vec2(1., 0.); vec2 c = mix(b, a, position.x * .5 + .5) + (d * position.x + vec2(-d.y, d.x) * position.y) * wide; vL = l * .5 / w; vQ = vec2(position.x * (l * .5 + wide), position.y * wide) / w;
        vec3 k = mix(tint(how.x), vec3(1., .74, .40), how.w > .5 ? step(.5, q) : .08); k = mix(vec3(1.), k, smoothstep(0., ${l(.26*n)}, t)); float left = 1. - t / life, tw = left < .5 ? .45 + .55 * sin(t * 53. + q * 90.) : 1.; vC = k * 15. * pow(left, 1.6) * tw * (.5 + .9 * q) * min(own / .8, 1.) * exp(-A.w * uFog * .8); gl_Position = vec4(c / m * A.w, 0., A.w); }`,`in vec2 vQ; in vec3 vC; flat in float vL; void main(){ float u = clamp((vQ.x + vL) / (2. * vL + .01), 0., 1.), d = length(vec2(max(abs(vQ.x) - vL, 0.), vQ.y)), h = max(1. - d / 5., 0.); o = vec4(vC * u * u * (smoothstep(1.15, .35, d) + h * h * h * .10), 1.); }`,{...d1,...this.u},{...u0,side:2})),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let f=Ey(e),p=new Float32Array(e).map((e,t)=>t);f.setAttribute(`iS`,new Tc(p,1)),this.spill=new Sc(f,i1(`fireworks on the town`,`in vec2 position; in float iS; ${d} uniform float uTime; uniform vec4 uRect; out vec2 vQ; out vec3 vC; ${u} void main(){ vec4 a = uAt[int(iS + .5)], b = uHow[int(iS + .5)]; float t = uTime - a.w; vQ = position; vC = t < 0. || t > 2. ? vec3(0.) : mix(vec3(1.), tint(b.x), smoothstep(0., .2, t)) * exp(-t * 3.) * 1.5; gl_Position = vC.r + vC.g + vC.b < .004 ? vec4(2.) : vec4((a.xz + position * b.y * 1.9 - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,`in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r, 0.); }`,{...this.u,uRect:{value:new K}},{blending:5,blendSrc:201,blendDst:201,transparent:!0,depthTest:!1,depthWrite:!1,side:2})),this.spill.frustumCulled=!1,this.life=2.6*n}life;until=-1;fire(e,t,n,r,i=34,a=0,o=!1,s=!1){let c=this.next++%this.shells;this.u.uAt.value[c].set(e,t,n,r),this.u.uHow.value[c].set(a,i,+!!o,+!!s),this.until=Math.max(this.until,r+this.life)}update(e){this.mesh.visible=this.spill.visible=e<this.until}reset(){for(let e of this.u.uAt.value)e.w=-1e3;this.until=-1}},n2=class{mesh;u={uMany:{value:1},uGust:{value:0}};constructor(e=420){let t=r0(61),n=Ey(e),r=new Float32Array(e*4);for(let n=0;n<e;n++)r.set([t(),t(),t(),t()],n*4);n.setAttribute(`iA`,new Tc(r,4)),this.mesh=new Sc(n,i1(`petals`,`in vec2 position; in vec4 iA; uniform float uTime, uMany, uGust; uniform vec3 uEye; out vec2 vQ; out vec3 vP; flat out vec3 vN; flat out float vS; ${a1}
      void main(){ vec3 box = vec3(46., 9., 34.), at = vec3(uEye.x + 19., 0., uEye.z); float s = iA.w, fall = .42 + .5 * s; vec3 p = iA.xyz * box + vec3(uTime * (.5 + .4 * s) + 1.1 * uGust * s, -uTime * fall, uTime * (.22 * s - .1)) + vec3(sin(uTime * 1.3 + s * 40.), 0., cos(uTime * 1.1 + s * 31.)) * .5; p = mod(p - at + box * .5 * vec3(1., 0., 1.), box) + at - box * .5 * vec3(1., 0., 1.); p.y = max(p.y - .3, .03);
        float lie = step(p.y, .05), a = uTime * (2. + 3. * s) * (1. - lie) + s * 50.; vec2 c = position * vec2(.055, .04) * (.7 + .7 * fract(s * 7.)); vec3 u = vec3(cos(a), sin(a) * .8 * (1. - lie), sin(a * .7) * (1. - lie * .5)), w = normalize(cross(u, vec3(.3, 1., .2 + s))); u = normalize(u); vN = lie > .5 ? vec3(0., 1., 0.) : normalize(cross(w, u)); if (lie > .5) { u = vec3(cos(s * 40.), 0., sin(s * 40.)); w = vec3(-u.z, 0., u.x); } vP = p + u * c.x + w * c.y; vQ = position; vS = s; float close = distance(p, uEye); gl_Position = fract(s * 13.7) > uMany || close < 3. ? vec4(0., 0., 2., 1.) : projectionMatrix * viewMatrix * vec4(vP, 1.); }`,`in vec2 vQ; in vec3 vP; flat in vec3 vN; flat in float vS; void main(){ if (uUpside > .5 && vP.y < 0.) discard; if (dot(vQ, vQ) > .9 || (vQ.x > .62 && abs(vQ.y) < .2)) discard; vec3 c = mix(vec3(.95, .20, .42), vec3(1., .52, .68), fract(vS * 9.)); o = vec4(air(lit(c, .7, 0., 1., vN, vP) + c * .16 * (uDusk + uLamp * .3), vP), 1.); }`,this.u,{side:2})),this.mesh.frustumCulled=!1}},r2=class{mesh;u={uOff:{value:1e9}};constructor(e,t=46){let n=r0(17),r=new vd,i=new Float32Array(t*4),a=new Float32Array(t*4),o=e.neckHalf(121)+.9,s=[0,.02,.16,0,0,.035,-.16,0,0,.02,0,0,.05,0,.03,0,-.1,0,.03,0,.02,0,.3,1,-.12,0,.22,1,-.1,0,.56,2,.05,0,-.03,0,-.1,0,-.03,0,.02,0,-.3,1,-.12,0,-.22,1,-.1,0,-.56,2],c=[],l=[];for(let e=0;e<s.length;e+=4)c.push(s[e],s[e+1],s[e+2]),l.push(s[e+3]);let u=c.length/3,d=[[.21,0,0],[.13,.055,.02],[-.02,.07,.01],[-.17,.035,0],[-.34,.045,-.01]];for(let[e,t,n]of d)for(let r=0;r<6;r++){let i=r/6*6.2832;c.push(e,n+Math.cos(i)*t*(e<-.3?.15:1),Math.sin(i)*t),l.push(0)}let f=[3,4,5,4,6,5,5,6,7,8,10,9,9,10,11,10,12,11];for(let e=0;e+1<d.length;e++)for(let t=0;t<6;t++){let n=u+e*6+t,r=u+e*6+(t+1)%6;f.push(n,r,n+6,r,r+6,n+6)}r.setAttribute(`position`,new ls(c,3)),r.setAttribute(`wing`,new ls(l,1)),r.setIndex(f);for(let e=0;e<t;e++){let t=n()<.72,r=t?121:124+n()*27,s=t?(n()*2-1)*(o-1):(n()<.5?-1:1)*(o+3+n()*.5);i.set([r,t?8.44:8.86,s,n()],e*4),a.set([(n()-.5)*1.6,1.4+n()*2.2,(n()-.5)*1.8,n()],e*4)}r.setAttribute(`iA`,new Tc(i,4)),r.setAttribute(`iB`,new Tc(a,4)),r.instanceCount=t,r.boundingSphere=new ps,this.mesh=new Sc(r,i1(`birds`,`in vec3 position; in float wing; in vec4 iA, iB; uniform float uTime, uOff; out vec3 vP; ${a1}
      void main(){ float t = max(uTime - uOff - iB.w * .5 - abs(iA.z) * .012, 0.), go = smoothstep(0., .25, t); vec3 v = vec3(-4.2 + iB.x * 3.2, iB.y * 1.35, iB.z * 5.5 + sign(iA.z) * 1.6), d = v * (t + .45 * (exp(-t * 2.2) - 1.)) + vec3(sin(t * 1.7 + iA.w * 9.), .25 * sin(t * 2.3 + iA.w * 4.), cos(t * 1.3 + iA.w * 7.)) * .5 * go * min(t, 2.);
        float flap = sin((uTime + iA.w * 3.) * (17. + 5. * iB.w)) * go, yaw = mix(iA.w * 1.2 + (iA.w > .5 ? 2.6 : -.4), atan(v.z, v.x), go); vec3 p = position; if (wing > .5) { float s = sign(p.z); if (go < .01) p = vec3(p.x * .8 - .10, .05 - abs(p.z) * .10, s * .06); else { p.z *= 1. - .16 * abs(flap); p.y += abs(p.z) * flap * (wing > 1.5 ? 1.35 : .95); } } else if (go < .5) { float c = .30 * sin(uTime * .9 + iA.w * 60.) * step(.12, p.x); p.y += c * .06; } p.xy = turn(p.xy, .30 * go + (go < .5 ? .5 : 0.)); p.xz = turn(p.xz, yaw); vP = iA.xyz + d + p * (1.05 + .3 * iA.w); gl_Position = t > 9. ? vec4(0., 0., 2., 1.) : projectionMatrix * viewMatrix * vec4(vP, 1.); }`,`in vec3 vP; void main(){ if (uUpside > .5 && vP.y < 0.) discard; o = vec4(air(vec3(.012, .010, .018) + skyOn(vec3(0., 1., 0.)) * .02, vP), 1.); }`,this.u,{side:2})),this.mesh.frustumCulled=!1}fright(e){this.u.uOff.value>e&&(this.u.uOff.value=e)}back(){this.u.uOff.value=1e9}},i2=class{n;mesh;a;b;c;k=0;until=-1;constructor(e=90){this.n=e;let t=Ey(e),n=(t,n=0)=>{let r=new Tc(new Float32Array(e*t).fill(n),t);return r.setUsage(rr),r};this.a=n(4,-1e3),this.b=n(4),this.c=n(4),t.setAttribute(`iA`,this.a),t.setAttribute(`iB`,this.b),t.setAttribute(`iC`,this.c),this.mesh=new Sc(t,i1(`puffs`,`in vec2 position; in vec4 iA, iB, iC; uniform float uTime; out vec2 vQ; out vec3 vP; out float vK; flat out float vS;
      void main(){ float t = uTime - iA.w, u = t / iC.y; gl_Position = vec4(0., 0., 2., 1.); vQ = position; vK = 0.; vP = vec3(0.); vS = iC.w; if (t < 0. || u > 1.) return; vec3 p = iA.xyz + iB.xyz * (1. - exp(-t * 2.6)) / 2.6 + vec3(.25 * t, iC.z * t, 0.); float r = iB.w * (.35 + 1.9 * sqrt(u)); vec4 q = viewMatrix * vec4(p, 1.); q.xy += position * r; vK = (1. - u) * (1. - u) * smoothstep(0., .08, u) * iC.x; vP = p; gl_Position = projectionMatrix * q; }`,`in vec2 vQ; in vec3 vP; in float vK; flat in float vS; void main(){ if (uUpside > .5 && vP.y < 0.) discard; float n = fbm(vQ * 1.9 + vS * 40. + vec2(0., -uTime * .5)), d = length(vQ) + (n - .5) * 1.15, r = max(1. - d * 1.25, 0.); if (r <= 0. || dot(vQ, vQ) > 1.) discard; float a = vK * (1. - exp(-r * 2.6)) * (.35 + .9 * n) * smoothstep(1., .8, length(vQ)); vec3 g = pool(vP.xz).rgb * .5 + still(vP.xz) * .6; g = mix(vec3(dot(g, vec3(.4, .5, .1))), g, .55); vec3 c = vec3(.74, .72, .76) * (skyOn(normalize(vec3(vQ.x, vQ.y + .5, -.5))) * (.6 + .8 * n) + g); o = vec4(air(c, vP) * a, a); }`,{},{blending:5,blendSrc:201,blendDst:205,transparent:!0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.visible=!1}blow(e,t,n,r,i,a=.3,o=.5,s=1.6,c=.35){let l=this.k++%this.n;this.a.setXYZW(l,e,t,n,r),this.b.setXYZW(l,i[0],i[1],i[2],a),this.c.setXYZW(l,o,s,c,Math.random()),this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0,this.until=Math.max(this.until,r+s)}update(e){this.mesh.visible=e<this.until}},a2={size:[2048,2304],tailgate:[0,0,1024,480],board:[0,480,1024,160],side:[0,640,1024,256],visor:[0,896,1024,128],bye:[1024,0,1024,480],stripes:[0,1024,512,64],flap:[512,1024,128,192],busroute:[1024,480,512,96],busside:[1536,480,512,96],autoback:[1024,576,512,128],autoside:[1536,576,512,128],plate0:[1024,704,256,64],plate1:[1280,704,256,64],plate2:[1536,704,256,64],plate3:[1792,704,256,64],plate4:[1024,768,256,64],plate5:[1280,768,256,64],plate6:[1536,768,256,64],plate7:[1792,768,256,64],taxi:[1024,832,256,64],learner:[1280,832,64,64],police:[1344,832,192,64],barricade:[1024,896,512,192],nohorn:[1536,832,192,192],horn:[1728,832,192,192],busstop:[1920,832,128,192],gantry:[0,1088,512,256],chai:[640,1024,384,192],bill0:[512,1216,512,256],bill1:[0,1344,512,256],bill2:[512,1472,512,256],bill3:[0,1600,512,256],canopy:[512,1728,512,128],station:[0,1856,1024,96],metro:[0,1952,1024,96],shop0:[1024,1088,512,120],shop1:[1536,1088,512,120],shop2:[1024,1208,512,120],shop3:[1536,1208,512,120],shop4:[1024,1328,512,120],shop5:[1536,1328,512,120],shop6:[1024,1448,512,120],shop7:[1536,1448,512,120],shop8:[1024,1568,512,120],shop9:[1536,1568,512,120],shop10:[1024,1688,512,120],shop11:[1536,1688,512,120],shop12:[1024,1808,512,120],shop13:[1536,1808,512,120],shop14:[1024,1928,512,120],shop15:[1536,1928,512,120],bag:[0,2048,256,256],bagside:[256,2048,256,256],poster0:[512,2048,256,256],poster1:[768,2048,256,256],poster2:[1024,2048,256,256],poster3:[1280,2048,256,256],cowplate:[1536,2048,256,64],sticker:[1792,2048,256,64],train:[1536,2112,512,96],train2:[1536,2208,512,96]},o2=new J,s2=a2.size;function c2(e,t=[0,0,1,1]){let[n,r,i,a]=a2[e],[o,s,c,l]=t;return[(n+1+(i-2)*o)/s2[0],(r+1+(a-2)*s)/s2[1],(i-2)*c/s2[0],(a-2)*l/s2[1]]}var l2=class{rows={box:[],can:[],ball:[]};M=new q;stack=[];at=new q;turn=0;within(e,t,n,r,i){this.stack.push(this.at.clone());let a=this.turn;return this.at.multiply(this.M.makeTranslation(e,t,n)).multiply(this.M.makeRotationY(-r)),this.turn+=r,i(),this.at=this.stack.pop(),this.turn=a,this}put(e,t,n,r,i){let a=new U(...t).applyMatrix4(this.at),o=i.color?typeof i.color==`string`?o2.set(i.color).toArray():i.color:[1,1,1],s=i.art?c2(i.art,i.part):[i.taper??1,0,0,0];return this.rows[e].push(a.x,a.y,a.z,this.turn+(i.yaw??0),n[0],n[1],n[2],i.pitch??0,b1[i.art?`decal`:r],i.open??1,i.seed??this.rows[e].length*.0137%1,i.roll??0,s[0],s[1],s[2],s[3],o[0],o[1],o[2],0),this}box(e,t,n,r,i,a,o,s={}){return this.put(`box`,[e,t,n],[r,i,a],o,s)}can(e,t,n,r,i,a,o={}){return this.put(`can`,o.pitch||o.roll?[e,t,n]:[e,t+i/2,n],[r*2,i,r*2],a,o)}ball(e,t,n,r,i,a={}){let o=a.squash??[1,1,1];return this.put(`ball`,[e,t,n],[r*2*o[0],r*2*o[1],r*2*o[2]],i,a)}beam(e,t,n,r,i={}){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(a[0],a[2]);return this.box((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,Math.hypot(o,a[1]),n,n,r,{...i,yaw:Math.atan2(a[2],a[0]),pitch:Math.atan2(a[1],o)})}get count(){return(this.rows.box.length+this.rows.can.length+this.rows.ball.length)/20}build(){let e=new w1;e.quad([[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],`paint`,1,0,[[0,1],[1,1],[1,0],[0,0]]).quad([[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],`paint`,1,0,[[0,1],[1,1],[1,0],[0,0]]).quad([[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],`paint`).quad([[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],`paint`).quad([[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],`paint`).quad([[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]],`paint`);let t=new w1().turned([[.5,-.5],[.5,.5]],0,0,`paint`,14).turned([[.5,.5],[0,.5]],0,0,`paint`,14),n=new w1;n.turned(Array.from({length:8},(e,t)=>{let n=Math.PI*t/7;return[.5*Math.sin(n),-.5*Math.cos(n)]}),0,0,`paint`,12);let r=new va,i=e0({head:`in vec4 iA, iB, iC, iD, iE; flat out vec3 vC; flat out float vSeed;`,takes:`flat in vec3 vC; flat in float vSeed;`,color:`vC`,seed:`vSeed`,place:`m = int(iC.x + .5); if (m == ${b1.decal}) { vU = iD.xy + uv * iD.zw; if (normal.x > -.5) m = ${b1.dark}; } else if (iD.x != 1.) p.xz *= mix(1., iD.x, position.y + .5); vA = uMatA[m]; vB = uMatB[m]; vOpen = iC.y * mix(.72, 1., position.y + .5); vC = iE.rgb; vSeed = iC.z;
      p *= iB.xyz; n /= iB.xyz; float a = iB.w, b = iC.w; p.yz = turn(p.yz, b); n.yz = turn(n.yz, b); p.xy = turn(p.xy, a); n.xy = turn(n.xy, a); p.xz = turn(p.xz, iA.w) + iA.xz; p.y += iA.y; n.xz = turn(n.xz, iA.w); n = normalize(n);`});for(let[a,o]of[[`box`,e],[`can`,t],[`ball`,n]]){let e=this.rows[a];if(!e.length)continue;let t=T1(o.shape(),!0),n=new of(new Float32Array(e),20,1);[`iA`,`iB`,`iC`,`iD`,`iE`].forEach((e,r)=>t.setAttribute(e,new Ts(n,4,r*4))),t.instanceCount=e.length/20;let s=new Sc(t,i);s.frustumCulled=!1,r.add(s)}return r}},u2=128,d2=class{mesh;u={uDrive:{value:0},uShow:{value:1}};constructor(e,t=1){let n=e.rows(`flow`),r=r0(77),i=[];for(let e=0;e<n.n;e++){let t=n.a[e*4+2];(i[t]??={p:[],big:!!n.a[e*4+3]}).p.push([n.a[e*4]/20,n.a[e*4+1]/20])}let a=new Float32Array(i.length*u2*4),o=[],s=[];i.forEach(({p:e,big:n},i)=>{let c=[0];for(let t=1;t<e.length;t++)c.push(c[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let l=c[c.length-1],u=0;for(let t=0;t<u2;t++){let n=l*t/127;for(;u<e.length-2&&c[u+1]<n;)u++;let r=(n-c[u])/(c[u+1]-c[u]||1);a.set([e[u][0]+(e[u+1][0]-e[u][0])*r,e[u][1]+(e[u+1][1]-e[u][1])*r,0,0],(i*u2+t)*4)}for(let e of[1,-1]){let a=e*(n?8+r()*6:5+r()*3);for(let e=r()*30;e<l;e+=((n?11:70)+r()*r()*(n?60:160))/t)o.push(i,e,a,n?1.7+(r()<.5?0:2.6):1.6),s.push(l,.75+.5*r())}});let c=new wc(a,u2,i.length,nt,be);c.needsUpdate=!0;let l=new vd,u=[],d=[];for(let e of[0,1])u.push(-1,-1,1,-1,1,1,-1,1),d.push(e,e,e,e);l.setAttribute(`position`,new ls(u,2)),l.setAttribute(`which`,new ls(d,1)),l.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),l.setAttribute(`iA`,new Tc(new Float32Array(o),4)),l.setAttribute(`iB`,new Tc(new Float32Array(s),2)),l.instanceCount=o.length/4,l.boundingSphere=new ps,this.mesh=new Sc(l,i1(`flows`,`in vec2 position; in float which; in vec4 iA; in vec2 iB; uniform sampler2D uWays; uniform float uDrive, uShow; uniform vec3 uEye; ${d0}
      void main(){ float L = iB.x, s = mod(iA.y + uDrive * iA.z, L), way = sign(iA.z), q = s / L * 127.; int i = int(min(floor(q), 126.)), k = int(iA.x + .5); vec2 a = texelFetch(uWays, ivec2(i, k), 0).xy, b = texelFetch(uWays, ivec2(i + 1, k), 0).xy, d = normalize(b - a + 1e-5) * way, p = mix(a, b, q - float(i)) + vec2(d.y, -d.x) * iA.w + d * (which < .5 ? 1.8 : -1.8);
        vec3 at = vec3(p.x, .8, p.y), to = normalize(uEye - at); float face = dot(to.xz, d) * (which < .5 ? 1. : -1.), seen = max(smoothstep(-.1, .5, face), .6 * smoothstep(.3, .9, to.y)) * smoothstep(0., 12., min(s, L - s)); lamp(at, which < .5 ? .34 : .30, (which < .5 ? vec3(1., .84, .62) * 9. : vec3(1., .03, .014) * 7.) * seen * iB.y * uShow, position, .6); }`,f0,{...d1,uWays:{value:c},...this.u},u0)),this.mesh.frustumCulled=!1}},f2=(e,t=!0)=>new cd().loadAsync(e).then(e=>(e.flipY=!1,e.colorSpace=``,e.generateMipmaps=t,e.minFilter=t?pe:de,e.magFilter=de,e.anisotropy=8,e)),p2=class e{mesh;u;constructor(e,t,n,r){let i=e.d;this.u={uNear:{value:t},uNearAt:{value:new K(...i.near)},uFar:{value:n},uFarAt:{value:new K(...i.far)},uLetters:{value:r},uMirror:{value:null},uMirrorM:{value:new q},uWet:{value:1},uFret:{value:i.frets},uNeck:{value:new K(i.stop,i.nutX,i.bridge,i.nut)},uScale:{value:i.scale},uLake:{value:new K(...i.lake)},uHole:{value:new K(0,0,0,0)}};let a=new wl(14e3,14e3);a.rotateX(-Math.PI/2),a.translate(300,0,0),this.mesh=new Sc(a,i1(`ground`,`in vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,m2,this.u)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}static async load(t,n){let r=document.createElement(`canvas`);r.width=768,r.height=256;let i=r.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,768,256),i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.font=`800 212px 'Baloo Tamma 2 Variable', sans-serif`,[...`EADGBE`].forEach((e,t)=>{i.save(),i.translate(64+t*128,206),i.scale(.92,1),i.fillText(e,0,0),i.restore()});let a=new yl(r);a.flipY=!1,a.anisotropy=8,a.colorSpace=``;let[o,s]=await Promise.all([f2(n+`near.webp`,!1),f2(n+`far.webp`)]);return new e(t,o,s,a)}},m2=`in vec3 vP; uniform sampler2D uNear, uFar, uLetters, uMirror; uniform vec4 uNearAt, uFarAt, uNeck, uLake, uHole; uniform mat4 uMirrorM; uniform float uWet, uScale, uFret[22];
  float gap(float x){ return uNeck.z + (uNeck.w - uNeck.z) * clamp(x / uNeck.y, -.2, 1.12); }
  float band(float d, float half_, float f){ return smoothstep(half_ + f, half_ - f, abs(d)) * min(1., half_ * 2. / f); }
  void main(){
    vec2 w = vP.xz; if (uUpside > .5) discard; vec2 dx = dFdx(w), dy = dFdy(w); float fw = max(length(dx), length(dy)) * .75, d = length(vP - uEye), close = 1. - smoothstep(.004, .05, fw);
    vec2 a = (w - uNearAt.xy) / uNearAt.zw; bool inn = all(lessThan(abs(a - .5), vec2(.499))); vec3 nm = inn ? textureLod(uNear, a, 0.).rgb : vec3(1., 1., 0.); float edge = (nm.r * 255. - 128.) * .1; vec3 fm = texture(uFar, (w - uFarAt.xy) / uFarAt.zw).rgb; if (any(greaterThan(abs((w - uFarAt.xy) / uFarAt.zw - .5), vec2(.499)))) fm = vec3(step(.62, n2(w * .02)) * .4, n2(w * .013) * .3, 0.);
    float road = smoothstep(.05 + fw, -.05 - fw, edge), foot = (1. - road) * smoothstep(4.9 + fw, 4.7 - fw, edge), rest = 1. - road - foot, big = fbm(w * .17), mid = fbm(w * 1.3 + 9.);
    // tar: patched, worn by wheels, dark where it is wet
    vec3 tar = vec3(.050, .049, .054) * (.62 + .7 * mid); tar *= mix(1., .72, smoothstep(.45, .7, n2(w * vec2(.05, .4) + 3.))); float grit = h21(floor(w * 90.)); tar *= mix(1., .7 + .6 * grit, close); float patch_ = smoothstep(.72, .74, n2(floor(w * vec2(.22, .34)) * 7.3)); tar *= 1. - .3 * patch_;
    vec2 tile = abs(fract(w / .6) - .5); vec3 slab = vec3(.21, .19, .175) * (.75 + .4 * h21(floor(w / .6))) * (1. - .45 * close * smoothstep(.46, .49, max(tile.x, tile.y))) * (.6 + .6 * big);
    vec3 dirt = mix(vec3(.052, .046, .044), vec3(.034, .034, .038), fm.r) * (.7 + .6 * big); vec3 alb = tar * road + slab * foot + dirt * rest; float wet = road + foot * .35;
    // paint
    float s = gap(w.x), hw = (42. + 15. * (648. - w.x / uScale) / 466.16) * uScale * .5, on = road * step(uNeck.x - .6, w.x) * step(w.x, uNeck.y + 2.) * step(abs(w.y), hw + 1.), white = 0., gold = 0., wear = .55 + .45 * smoothstep(.25, .6, fbm(w * 2.7));
    if (on > 0.) {
      float x0 = w.x - uNeck.x, q = w.y / s, lane = abs(fract(q) - .5) * s; // 0 halfway between two strings
      white = max(white, band(x0 - .25, .22, fw)); if (x0 > .9 && x0 < 4.6) white = max(white, band(x0 - 2.75, 1.7, fw) * band((abs(fract(w.y / 1.1) - .5) - .0) * 1.1, .27, fw));
      if (x0 > 6. && abs(q) < 2.6) white = max(white, band(lane, .07, fw) * smoothstep(.1, 0., abs(fract(w.x / 9.) - .3) - .17)); white = max(white, band(abs(w.y) - hw + .8, .08, fw) * step(6., x0));
      float ly = (w.x - (uNeck.x + 10.1)) / 5.4, li = floor(q + 3.), lx = (q + 3. - li - .5) * s / 2.1 + .5; if (ly > 0. && ly < 1. && lx > 0. && lx < 1. && li >= 0. && li < 6.) white = max(white, textureGrad(uLetters, vec2((li + lx) / 6., 1. - ly), vec2(dx.y / 2.1 / 6., -dx.x / 5.4), vec2(dy.y / 2.1 / 6., -dy.x / 5.4)).r);
      for (int i = 0; i < 18; i++) { float f = w.x - uFret[i]; if (abs(f) < 1.) { float b = band(f, .38, fw), k = step(.5, fract(w.y / 1.3)); gold = max(gold, b * k); white = max(white, b * (1. - k) * .9); } }
    }
    alb = mix(alb, vec3(.62, .60, .56), white * wear * .92); alb = mix(alb, vec3(.66, .40, .035), gold * wear);
    // water lies in the low places
    float pud = road * smoothstep(.50, .60, fbm(w * .21 + 40.) + .10 * n2(w * 1.7)); wet *= mix(.52, 1., pud); float lake = fm.b; if (lake > .01) { alb = mix(alb, vec3(.006, .010, .016), lake); wet = mix(wet, 1., lake); }
    alb *= mix(1., .55, pud); if (uHole.z > 0.) { float h = length((w - uHole.xy) * vec2(1., 1.25)) + .16 * n2(w * 5.); float in_ = smoothstep(uHole.z, uHole.z - .12, h); alb = mix(alb, vec3(.018, .014, .012), in_); wet = mix(wet, .9, in_); alb = mix(alb, vec3(.10, .085, .07), smoothstep(uHole.z + .16, uHole.z, h) * (1. - in_)); }
    vec3 n = vec3(0., 1., 0.), v = (uEye - vP) / d; vec4 g = pool(w); g.rgb += still(w); float dark = 1. - .93 * min(g.a, 1.), shut = 1. - .62 * nm.b * (1. - road);
    // light in a wet street does not only lie there: it smears towards you, so lit tar looks far brighter than dry tar would
    vec3 c = alb * (skyOn(n) * dark * shut + g.rgb * dark * 1.35 + beam(vP, n) * dark) + g.rgb * dark * road * vec3(.040); c += fm.g * mix(fm.g, 1., .3) * vec3(1., .47, .15) * .24 * (.55 + .7 * mid) * uLamp * uTown * (1. - road) * (1. - foot);
    float fr = .028 + .85 * pow(1. - max(v.y, 0.), 4.5); vec3 r = reflect(-v, n), back = skyAt(r) * .5;
    if (uWet > 0.) { vec4 m = uMirrorM * vec4(vP, 1.); vec2 uv = m.xy / m.w, j = (vec2(n2(w * 7.), n2(w * 7. + 31.)) - .5) * mix(.020, .004, pud) * vec2(.6, 1.6); float len = mix(.085, .010, pud) * (.4 + .9 * mid) * min(1., 14. / d + .25), lod = mix(2.6, .4, pud); vec3 sum = vec3(0.); float tw = 0., jit = h21(gl_FragCoord.xy) - .5;
      for (int i = 0; i < 9; i++) { float k = (float(i) - 4. + jit) / 4., q = 1. - .72 * k * k; sum += min(textureLod(uMirror, uv + j + vec2(0., k * len), lod).rgb, vec3(14.)) * q; tw += q; } back = mix(back, sum / tw, uWet * step(0., uv.x) * step(uv.x, 1.)); }
    c += back * fr * wet * mix(1., .75, white) * (1. - .5 * min(g.a, 1.) * (1. - uWet)); o = vec4(air(c + mist(w), vP), 1.); }`,h2=class{ground;share;target=new hi(4,4,{type:xe,generateMipmaps:!0,minFilter:pe});cam=new gd;bias=new q().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);view=new U;look=new U;up=new U;constructor(e,t=.5){this.ground=e,this.share=t,e.u.uMirror.value=this.target.texture}resize(e,t){this.target.setSize(Math.max(4,e*this.share|0),Math.max(4,t*this.share|0))}render(e,t,n,r,i){let a=this.cam;r.updateMatrixWorld(),this.view.setFromMatrixPosition(r.matrixWorld),this.look.set(0,0,-1).transformDirection(r.matrixWorld).add(this.view),this.up.set(0,1,0).transformDirection(r.matrixWorld),a.position.set(this.view.x,-this.view.y,this.view.z),a.up.set(-this.up.x,this.up.y,-this.up.z),a.lookAt(this.look.x,-this.look.y,this.look.z),a.near=r.near,a.far=r.far,a.fov=r.fov,a.updateMatrixWorld(),a.projectionMatrix.copy(r.projectionMatrix),a.projectionMatrixInverse.copy(r.projectionMatrixInverse),this.ground.u.uMirrorM.value.copy(this.bias).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),Z.uUpside.value=1,this.ground.mesh.visible=!1;let o=i.clone();i.set(this.target.width,this.target.height),e.setRenderTarget(this.target),e.render(t,a),e.autoClear=!1,e.render(n,a),e.autoClear=!0,i.copy(o),this.ground.mesh.visible=!0,Z.uUpside.value=0}},g2=class{p=[];c=[];n=[];k=[];i=[];face(e,t,n){let r=this.p.length/3;for(let[r,i]of e)this.c.push(...r),this.p.push(...i),this.n.push(...t),this.k.push(n);this.i.push(r,r+1,r+2,r,r+2,r+3)}box(e,t,n,r=`xXzZY`){let i=(n,r,i)=>[[n?t[0][0]:e[0][0],r?t[0][1]:e[0][1],i?t[0][2]:e[0][2]],[n?t[1][0]:e[1][0],r?t[1][1]:e[1][1],i?t[1][2]:e[1][2]]];r.includes(`Z`)&&this.face([i(0,0,1),i(1,0,1),i(1,1,1),i(0,1,1)],[0,0,1],n.side),r.includes(`z`)&&this.face([i(1,0,0),i(0,0,0),i(0,1,0),i(1,1,0)],[0,0,-1],n.side),r.includes(`X`)&&this.face([i(1,0,1),i(1,0,0),i(1,1,0),i(1,1,1)],[1,0,0],n.side),r.includes(`x`)&&this.face([i(0,0,0),i(0,0,1),i(0,1,1),i(0,1,0)],[-1,0,0],n.side),r.includes(`Y`)&&this.face([i(0,1,1),i(1,1,1),i(1,1,0),i(0,1,0)],[0,1,0],n.top)}},_2=3.2,v2=class{group=new va;u={uParty:{value:0},uBands:{value:new Float32Array(8)},uPulse:{value:new K(0,0,-1e3,0)}};constructor(e,t=1e9){let n=e.rows(`houses`),r=[],i=[];for(let e=0;e<n.n;e++){let a=e*7,o=n.a[a]/20,s=n.a[a+1]/20,c=Math.hypot((o-170)/1.5,s),l=[o,s,n.a[a+2]/1e4,e*.61803%1,n.a[a+4]/200,n.a[a+5]*_2+.5,n.a[a+3]/200,n.a[a+6]];c>t||(c<300?r:i).push(...l)}let a=new g2;a.box([[-1,0,-1],[0,0,0]],[[1,1,1],[0,0,0]],{side:0,top:1}),a.box([[-1,1,-1],[-.08,-.12,-.08]],[[1,1,-1],[.08,.85,.22]],{side:2,top:2}),a.box([[-1,1,1],[-.08,-.12,-.22]],[[1,1,1],[.08,.85,.08]],{side:2,top:2}),a.box([[-1,1,-1],[-.08,-.12,.22]],[[-1,1,1],[.22,.85,-.22]],{side:2,top:2},`xXY`),a.box([[1,1,-1],[-.22,-.12,.22]],[[1,1,1],[.08,.85,-.22]],{side:2,top:2},`xXY`),a.box([[-1,1,-1],[.5,0,.6]],[[-1,1,-1],[3.3,2.4,3]],{side:2,top:3});for(let e=0;e<9;e++){let t=e/9*6.2832,n=(e+1)/9*6.2832,r=(e,t)=>[[-1,1,-1],[1.7+.72*Math.cos(e),t,1.8+.72*Math.sin(e)]];a.face([r(n,2.4),r(t,2.4),r(t,3.75),r(n,3.75)],[Math.cos((t+n)/2),.15,Math.sin((t+n)/2)],4),a.face([[[-1,1,-1],[1.7,3.95,1.8]],r(n,3.75),r(t,3.75),[[-1,1,-1],[1.7,3.95,1.8]]],[0,1,0],4)}let o=new g2;o.box([[-1,0,-1],[0,0,0]],[[1,1,1],[0,.8,0]],{side:0,top:1});let s=i1(`houses`,y2,b2,this.u);for(let[e,t]of[[a,r],[o,i]]){if(!t.length)continue;let n=new vd;n.setAttribute(`position`,new ls(e.p,3)),n.setAttribute(`end`,new ls(e.c,3)),n.setAttribute(`normal`,new ls(e.n,3)),n.setAttribute(`kind`,new ls(e.k,1)),n.setIndex(e.i);let r=new of(new Float32Array(t),8,1);n.setAttribute(`iA`,new Ts(r,4,0)),n.setAttribute(`iB`,new Ts(r,4,4)),n.instanceCount=t.length/8;let i=new Sc(n,s);i.frustumCulled=!1,this.group.add(i)}}},y2=`in vec3 position, end, normal; in float kind; in vec4 iA, iB; uniform vec3 uEye; uniform float uBands[8]; out vec3 vP, vL, vV; flat out vec3 vN, vF; flat out vec4 vS; flat out float vK, vBar; ${a1}
  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  void main(){ vec3 half_ = vec3(iB.x, iB.y, iB.z), p = end * half_ + position, e = uEye - vec3(iA.x, 0., iA.y); e.xz = turn(e.xz, -iA.z); vL = p; vV = p - e; vF = normal; vS = vec4(iA.w, iB); vK = kind; vBar = uBands[int(h11(iA.w * 531.) * 7.99)];
    p.xz = turn(p.xz, iA.z) + iA.xy; vec3 n = normal; n.xz = turn(n.xz, iA.z); vN = n; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,b2=`in vec3 vP, vL, vV; flat in vec3 vN, vF; flat in vec4 vS; flat in float vK, vBar; uniform float uParty; uniform vec4 uPulse;
  vec3 hue3(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  vec3 wall(float s){ float h = h11(s * 97.); return h < .16 ? vec3(.62, .52, .34) : h < .3 ? vec3(.60, .40, .34) : h < .42 ? vec3(.40, .52, .46) : h < .55 ? vec3(.62, .59, .53) : h < .66 ? vec3(.36, .44, .56) : h < .76 ? vec3(.58, .32, .22) : h < .88 ? vec3(.50, .47, .45) : vec3(.48, .38, .52); }
  vec3 bulb(float r){ return r < .5 ? vec3(1., .60, .26) : r < .78 ? vec3(.72, .92, 1.) : r < .9 ? vec3(1., .82, .55) : vec3(.55, 1., .72); }
  /** What is behind a pane: a box of a room with a lamp in it. p is where you look in (from the middle of the floor), d which way, z going inwards. */
  vec3 room(vec2 p, vec3 d, float half_, float deep, float s, bool shop){
    vec3 k = vec3(((d.x > 0. ? half_ : -half_) - p.x) / d.x, ((d.y > 0. ? 2.9 : .04) - p.y) / d.y, deep / d.z); float t = min(min(k.x, k.y), k.z); vec3 h = vec3(p, 0.) + d * t, paint = mix(vec3(.72, .68, .60), hue3(h11(s * 3.1)), .28), c = paint * .8;
    if (t == k.z) { if (shop) { vec2 g = vec2(h.x / .16, h.y / .40), id = floor(g), f = fract(g); float q = h21(id + s * 57.); c = mix(paint * .30, mix(hue3(q), vec3(1.), .25) * (.35 + .65 * h21(id + 3.)), step(.10, f.x) * step(f.y, .30 + .55 * h21(id + 9.)) * step(f.y, .88)); } else { vec2 q = h.xy - vec2((h11(s * 9.) - .5) * half_, 1.75); c = max(abs(q.x) * .8, abs(q.y)) < .30 ? hue3(h11(s * 21.)) * .5 + .1 : paint * .8; } }
    else if (t == k.y) c = d.y > 0. ? vec3(.8) + 7. * step(abs(h.x), min(.55, half_ * .6)) * step(abs(h.z - deep * .45), .09) : vec3(.20, .15, .12);
    vec3 l = h - vec3(0., 2.7, deep * .45); c *= .22 + 1.35 / (1. + dot(l, l) * .75);
    float a = (shop ? .95 : 1.5) / d.z; vec2 q = p + d.xy * a - vec2((h11(s * 41.) - .5) * half_ * 1.3, 0.); if (a < t && h11(s * 77.) < (shop ? .8 : .35)) { float body = max(abs(q.x) - .20 + .07 * smoothstep(.9, 1.45, q.y), q.y - 1.38), head = length((q - vec2(0., 1.56)) * vec2(1.15, 1.)) - .125; if (min(body, head) < 0.) c = head < body ? vec3(.10, .055, .035) : mix(hue3(h11(s * 13.)), vec3(.7), .35) * .30; }
    if (shop) { a = .42 / d.z; q = p + d.xy * a; if (a < t && q.y < .92 && abs(q.x) < half_ * .72) c = mix(hue3(h11(s * 61.)), vec3(.6), .4) * (q.y > .86 ? .9 : .22 + .10 * step(.5, fract(q.x * 2.))); } return c; }
  void main(){ float lamp_ = uLamp * uTown, s = vS.x, hi = vS.z; int k = int(vK + .5); vec3 n = normalize(vN), alb = wall(s), glow = vec3(0.); float rough = .85, shut = .55 + .45 * smoothstep(0., 7., vP.y), fw = length(fwidth(vL)); bool tower = hi > 28.;
    if (k == 1) alb = mix(vec3(.17, .16, .155), h11(s * 31.) < .3 ? vec3(.26, .10, .065) : h11(s * 31.) < .42 ? vec3(.10, .16, .20) : vec3(.23, .22, .20), .8) * (.7 + .5 * fbm(vL.xz * .6 + s * 50.));
    if (k == 1 || k == 3) { // a bulb by the stairs, washing lines, now and then a party
      vec2 q = vL.xz + vec2(vS.y, vS.w); float who = h11(s * 131.), d = length((q - vec2(3.9, 2.6)) * vec2(1., .8)); vec3 tint = who < .36 ? vec3(1., .54, .20) : who < .44 ? vec3(.62, .86, 1.) : who < .49 ? hue3(h11(s * 7.7)) : vec3(0.); glow += tint * lamp_ * (.32 * exp(-d * d * .11) + .05 * exp(-d * .22)); if (who > .5 && who < .545) { vec2 g = fract(q / 1.4) - .5; glow += hue3(h21(floor(q / 1.4) + s)) * smoothstep(.34, .0, length(g)) * lamp_ * (.35 + .65 * step(.4, h21(floor(q / 1.4) + floor(uBeat)))) * .9; } }
    if (k == 2) alb *= .82; else if (k == 3) alb = vec3(.18, .17, .16); else if (k == 4) alb = h11(s * 11.) < .7 ? vec3(.016) : vec3(.10, .17, .30);
    else if (k == 0 && vL.y < hi - .3) {
      float u = vF.z != 0. ? vL.x * vF.z : -vL.z * vF.x, wide = vF.z != 0. ? vS.y : vS.w, side = vF.z != 0. ? (vF.z > 0. ? 1. : 2.) : (vF.x > 0. ? 3. : 4.), fl = floor(vL.y / 3.2), y = vL.y - fl * 3.2; float count = max(1., floor(wide * 2. / 2.7)), cell = wide * 2. / count, c = floor((u + wide) / cell), x = (u + wide) - (c + .5) * cell; float r = h21(vec2(c + side * 31., fl + s * 191.)), r2 = h21(vec2(c + side * 17. + 5., fl * 3. + s * 77.)), id = r * 7.3 + r2 * 3.1;
      vec3 d = vec3(vF.z != 0. ? vV.x * vF.z : -vV.z * vF.x, vV.y, -dot(vV, vF)); d.z = max(d.z, 1e-3); d.xy += 1e-4; float blur = smoothstep(.06, .30, fw);
      bool shop = fl < .5 && vF.x < 0.;                      // the front looks at the street
      float win = shop ? smoothstep(cell * .5 - .12 + fw, cell * .5 - .12 - fw, abs(x)) * smoothstep(-fw, fw, 2.35 - y) : tower ? smoothstep(cell * .5 - .16 + fw, cell * .5 - .16 - fw, abs(x)) * smoothstep(1.15 + fw, 1.15 - fw, abs(y - 1.7)) : smoothstep(.62 + fw, .62 - fw, abs(x)) * smoothstep(.68 + fw, .68 - fw, abs(y - 1.75));
      float ledge = smoothstep(.10 + fw, .10 - fw, abs(y - 2.72)); alb = mix(alb, alb * .55, ledge * .7); alb *= .82 + .3 * fbm(vec2(u, vL.y) * .5 + s * 40.); alb *= mix(1., .72, smoothstep(.0, .9, fbm(vec2(u * 2.2, vL.y * .22) + s * 9.)));
      glow += alb * vec3(1., .50, .19) * lamp_ * .10 * exp(-vL.y * .28);                      // the street, from below
      float on = step(shop ? .30 : tower ? .62 : .60, r), power = (.45 + .75 * h11(r * 57.)) * (shop ? 1.15 : tower ? .55 : .85); vec3 lamp = shop && r2 > .8 ? mix(hue3(r2 * 9.), vec3(1.), .3) : bulb(shop ? r2 * .92 : r2), in_ = lamp * .52;
      if (blur < 1.) { vec3 a = room(vec2(x, y), d, cell * .5 - .05, shop ? 2.6 : 3.4, id, shop); if (!shop && r2 * 7.7 - floor(r2 * 7.7) < .42) a = vec3(.42 + .13 * sin(x * 34. + 2. * sin(x * 9.))); in_ = mix(lamp * a, in_, blur); }
      if (!shop && !tower) { float bar = min(abs(x), abs(y - 1.95)); win *= mix(smoothstep(.022, .022 + fw, bar), 1., blur); }
      glow += in_ * on * win * power * lamp_; alb = mix(alb, vec3(.03, .035, .045), win); rough = mix(rough, .15, win);
      if (shop) { // shut for the day: a painted roller shutter. Above every one a board with something written on it
        float ribs = .72 + .28 * sin(y * 46.) * (1. - blur); if (on < .5) { alb = mix(alb, mix(hue3(r2 * 5.), vec3(.5), .55) * .42 * ribs, win); rough = mix(rough, .6, win); glow += win * vec3(1., .7, .4) * .09 * exp(-pow(y - 2.3, 2.) * 1.4 - x * x * .5) * lamp_; }
        float sy = (y - 2.45) / .70, board = step(0., sy) * step(sy, 1.), hu = h21(vec2(c, s * 61.)); vec2 g = vec2((x + cell * .5) / .062, sy * 9.); float inked = step(3., g.x) * step((cell * .5 + x) / cell, .93) * step(1.5, g.y) * step(g.y, 7.5) * step(1., mod(floor(g.x), 5.)) * step(.42, h21(floor(vec2(g.x, g.y)) + hu * 90.)); inked = mix(inked, .32, blur); vec3 ground_ = mix(hue3(hu), vec3(.9), .1) * .42, ink = hu * 7. - floor(hu * 7.) < .5 ? vec3(1., .93, .75) : vec3(1., .85, .2); alb = mix(alb, mix(ground_, ink * .8, inked), board); glow += mix(ground_ * .55, ink * .9, inked) * board * lamp_ * step(.38, r2); }
      // when the town joins in: a ring runs outwards through the windows, they wink on the beat, and the towers show what they hear
      float ripple = uPulse.w * exp(-pow((distance(vP.xz, uPulse.xy) - uPulse.z) / 16., 2.)); glow += lamp * win * (ripple * 2. + uParty * .7 * step(.55, h21(vec2(c * 3. + side, fl + floor(uBeat) * 7. + s * 90.))) * (tower ? 0. : 1.));
      if (tower) { float g_ = floor(fl / 3.), f = (g_ * 3. + 1.) * 3.2 / hi, bar = step(.5, mod(fl, 3.)), up = smoothstep(-.015, .015, vBar - f); vec3 eq = f < .52 ? vec3(.10, .95, .42) : f < .78 ? vec3(1., .60, .08) : vec3(1., .10, .05); glow = mix(glow, (eq * .85 + .10) * win * bar * (.03 + .95 * up) * (.8 + .4 * h11(r * 31.)), uParty); }
    }
    vec3 c = lit(alb, rough, 0., shut, n, vP) + glow; o = vec4(air(c, vP), 1.); }`,x2={blending:5,blendSrc:201,blendDst:201,transparent:!0,depthTest:!1,depthWrite:!1,side:2},S2=()=>{let e=new vd;return e.setAttribute(`position`,new ls([-1,-1,1,-1,1,1,-1,1],2)),e.setIndex([0,1,2,0,2,3]),e.boundingSphere=new ps,e},C2=class{mesh;spill;u={uBeats:{value:new Float32Array(8).fill(1)}};constructor(e){let t=new Float32Array(e.length*4),n=new Float32Array(e.length*4),r=new Float32Array(e.length*2);e.forEach((e,i)=>{t.set([e.x,e.y,e.z,e.r],i*4),n.set([...e.color,e.beat??0],i*4),r.set([e.reach??0,e.spill??.05],i*2)});let i=S2();i.setAttribute(`iA`,new Tc(t,4)),i.setAttribute(`iB`,new Tc(n,4)),i.setAttribute(`iC`,new Tc(r,2)),i.instanceCount=e.length,this.mesh=new Sc(i,i1(`lamps`,`in vec2 position; in vec4 iA, iB; uniform float uLamp, uBeat, uBeats[8]; ${d0} void main(){ int b = int(iB.w + .001); float on = b == 0 ? uLamp : uBeats[b]; if (b == 6) { float q = (fract(fract(iB.w) * 3. - uBeat * .5) - .5) * 6.; on *= .32 + 3.4 * exp(-q * q) * uBeats[7]; } lamp(iA.xyz, iA.w, iB.rgb * on, position, 1.); }`,f0,{...d1,...this.u},u0)),this.mesh.frustumCulled=!1,this.spill=new Sc(i,i1(`lamp spill`,`in vec2 position; in vec4 iA, iB; in vec2 iC; uniform vec4 uRect; out vec2 vQ; out vec3 vC; void main(){ vQ = position; vC = iB.rgb * iC.y; gl_Position = iC.x == 0. ? vec4(2.) : vec4((iA.xz + position * iC.x - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,`in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r * r, 0.); }`,{uRect:{value:new K}},x2)),this.spill.frustumCulled=!1}},w2=class{many;mesh;a;b;constructor(e=16){this.many=e;let t=S2();this.a=new Tc(new Float32Array(e*4),4),this.b=new Tc(new Float32Array(e*4),4);for(let e of[this.a,this.b])e.setUsage(rr);t.setAttribute(`iA`,this.a),t.setAttribute(`iB`,this.b),t.instanceCount=e,this.mesh=new Sc(t,i1(`spots`,`in vec2 position; in vec4 iA, iB; uniform vec4 uRect; out vec2 vQ; flat out vec3 vC; flat out vec2 vH; ${a1} void main(){ vH = iA.zw; vec2 e = iA.zw + 1.7; vQ = position * e; vC = iB.rgb; vec2 p = turn(position * e, iB.w) + iA.xy; gl_Position = dot(vC, vC) == 0. ? vec4(2.) : vec4((p - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,`in vec2 vQ; flat in vec3 vC; flat in vec2 vH; void main(){ vec2 d = abs(vQ) - vH + .3; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); r = clamp(1. - max(r, 0.) / 2., 0., 1.); o = vec4(vC * r * r, 0.); }`,{uRect:{value:new K}},x2)),this.mesh.frustumCulled=!1}set(e,t,n,r,i,a,o,s,c){this.a.setXYZW(e,t,n,r,i),this.b.setXYZW(e,o,s,c,a),this.a.needsUpdate=this.b.needsUpdate=!0}},T2=class{plan;mesh;spill;SPEED=210;slot=new Int8Array(6);u={uPluck:{value:Array.from({length:24},()=>new K(0,-100,0,0))},uBase:{value:0},uBody:{value:1},uSwing:{value:0}};constructor(e){this.plan=e;let t=[],{nutX:n,posts:r,board:i}=e.d;for(let a=0;a<6;a++)for(let o=3;o<r[a][0];o+=o<i+20?1.6:1.45)t.push(o,e.string(a,o),a,+(o>n));let a=S2();a.setAttribute(`iA`,new Tc(new Float32Array(t),4)),a.instanceCount=t.length/4;let o=`uniform vec4 uPluck[24]; uniform float uBase, uBody, uSwing; vec3 power(vec4 a){ int s = int(a.z + .5); float hot = 0.; for (int k = 0; k < 4; k++) { vec4 q = uPluck[s * 4 + k]; float t = uTime - q.y; if (t < 0. || t > 4.) continue; float d = abs(a.x - q.x), e = (d - t * 210.) / (7. + t * 5.); hot += q.z * (exp(-e * e) * exp(-t * .75) * 1.5 + exp(-d * d / 90.) * exp(-t * 5.) * 2.2 + .10 * exp(-t * 1.5) * step(d, t * 210.)); }
      vec3 calm = mix(vec3(.62, .86, 1.), vec3(1., .80, .52), a.z / 7.); return calm * uBase * (a.x < 116. ? uBody : 1.) * (.75 + .25 * sin(uTime * 2. + a.x * .21 + a.z)) + mix(vec3(.55, .9, 1.), vec3(1.), min(hot, 1.)) * hot * 7.; }
      // a string that has been plucked swings between the bridge and the finger, in halves and thirds as well as whole
      float swing(vec4 a){ int s = int(a.z + .5); float w = 0.; for (int k = 0; k < 4; k++) { vec4 q = uPluck[s * 4 + k]; float t = uTime - q.y; if (t < 0. || t > 3.) continue; float L = (q.x < 95. ? 356. : q.x) - 3., u = (a.x - 3.) / L; if (u > 1.) continue; w += q.z * exp(-t * 2.3) * (sin(3.14159 * u) * sin(t * 41.) + .55 * sin(6.28318 * u) * sin(t * 67. + .5) + .35 * sin(9.42478 * u) * sin(t * 96. + 1.)); } return clamp(w, -1.6, 1.6) * uSwing; }`;this.mesh=new Sc(a,i1(`strings`,`in vec2 position; in vec4 iA; uniform float uTime; ${d0} ${o} void main(){ vec3 c = power(iA); lamp(vec3(iA.x, .05, iA.y + swing(iA)), .085, c * 26., position, .9); }`,f0,{...d1,...this.u},u0)),this.mesh.frustumCulled=!1,this.spill=new Sc(a,i1(`string spill`,`in vec2 position; in vec4 iA; uniform float uTime; uniform vec4 uRect; out vec2 vQ; out vec3 vC; ${o} void main(){ vQ = position; vC = power(iA) * .16; gl_Position = vec4((iA.xy + vec2(0., swing(iA)) + position * 3.4 - uRect.xy) / uRect.zw * 2. - 1., 0., 1.); }`,`in vec2 vQ; in vec3 vC; void main(){ float r = 1. - dot(vQ, vQ); if (r <= 0.) discard; o = vec4(vC * r * r, 0.); }`,{...this.u,uRect:{value:new K}},x2)),this.spill.frustumCulled=!1}pluck(e,t,n=1,r=Z.uTime.value){let i=this.slot[e]=(this.slot[e]+1)%4;this.u.uPluck.value[e*4+i].set(t,r,n,0)}quiet(){for(let e of this.u.uPluck.value)e.set(0,-100,0,0)}},E2=class{still;wide;close;scene=new Ea;cam=new fd;fixed=new Ea;stale=!0;constructor(e,t,n,r=1){let i=(e,t)=>new hi(e,t,{type:xe,depthBuffer:!1,minFilter:de,magFilter:de}),[a,o,s,c]=e.d.near;this.still=i(1024,416),this.wide=i(2048*r|0,832*r|0),this.wide.texture.generateMipmaps=!0,this.wide.texture.minFilter=pe,this.close=i(640,640),this.scene.add(...t),this.fixed.add(...n),Z.uStill.value=this.still.texture,Z.uGlow.value=this.wide.texture,Z.uClose.value=this.close.texture,Z.uStillAt.value.set(a,o,s,c),Z.uGlowAt.value.set(a,o,s,c),Z.uCloseAt.value.set(0,0,44,44)}draw(e,t,n,r){for(let e of t.children)e.material.uniforms.uRect.value.copy(r);e.setRenderTarget(n),e.setClearColor(0,0),e.clear(),e.render(t,this.cam)}update(e,t){let n=e.autoClear;e.autoClear=!1,this.stale&&=(this.draw(e,this.fixed,this.still,Z.uStillAt.value),!1),this.draw(e,this.scene,this.wide,Z.uGlowAt.value);let r=t.position,i=new U(0,0,-1).transformDirection(t.matrixWorld);Z.uCloseAt.value.set(r.x+i.x*18.48-22,r.z+i.z*18.48-22,44,44),r.y>22?Z.uCloseAt.value.set(1e5,1e5,44,44):this.draw(e,this.scene,this.close,Z.uCloseAt.value),e.autoClear=n}};async function e4(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=new Uint8Array(await t.arrayBuffer());n[0]===31&&n[1]===139&&(n=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()));let r=new DataView(n.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r,o=(e,t,r,i,o,s=t*r)=>{let c=a+e,l=c+s;for(let e=0;e<r;e++)for(let r=0,a=0;r<t;r++){let s=e*t+r;a=a+(n[c+s]|n[l+s]<<8)&65535,o[r*i+e]=a}},s=e=>{let t=e.n,r=new Int16Array(t*4),i=new Int8Array(t*4),s=new Uint8Array(t*4),c=t>65535?new Uint32Array(e.t*3):new Uint16Array(e.t*3),l;o(e.p,t,3,4,r);for(let e=0;e<t;e++)r[e*4+3]=1;for(let r=0;r<3;r++)for(let o=0,s=0,c=a+e.nor+r*t;o<t;o++)s=s+n[c+o]&255,i[o*4+r]=s;for(let r=0,i=0,o=a+e.att;r<t;r++)s[r*4]=n[o+r],i=i+n[o+t+r]&255,s[r*4+1]=i,s[r*4+2]=n[o+2*t+r];for(let t=0,r=0,i=a+e.i,o=i+e.t*3;t<e.t*3;t++)r+=(n[i+t]|n[o+t]<<8)<<16>>16,c[t]=r;return e.uv!==void 0&&(l=new Uint16Array(t*2),o(e.uv,t,2,2,l)),{pos:r,nor:i,att:s,uv:l,idx:c,unit:e.unit,meta:e.meta??{}}};return new Map(Object.entries(i).map(([e,t])=>[e,t.map(s)]))}var t4=[20,12,5.4],n4=[15,14.4,13],r4=[9,12,15],i4=[22,10.4,3];function a4(e,t,n,r,i,a,o,s=0,c=`400 64px Shrikhand`){let l=document.createElement(`canvas`);l.width=640,l.height=96;let u=l.getContext(`2d`,{willReadFrequently:!0});u.font=c,u.textBaseline=`alphabetic`,u.fillStyle=`#fff`;let d=u.measureText(e);u.fillText(e,8,72);let f=d.actualBoundingBoxAscent,p=u.getImageData(0,0,640,96).data,m=r/f,h=i/m,g=d.width,_=0;for(let e=72-f;e<=74;e+=h)for(let r=4;r<g+14;r+=h){if(p[((e|0)*640+(r|0))*4+3]<128)continue;let c=(r-8-g/2)*m,l=(e-72+f/2)*m;a.push({x:t+c*Math.cos(s)-l*Math.sin(s),y:1.2,z:n+c*Math.sin(s)+l*Math.cos(s),r:i*.24,color:o,reach:_++%3?0:3.2,spill:.035,beat:1})}}var o4=1536,s4=384,c4=`'Baloo Tamma 2 Variable', sans-serif`,l4=12.4,u4=l4*s4/o4,d4=(e,t,n,r)=>{e.save(),e.translate(t,n),e.rotate(-.62),e.scale(r,r),e.beginPath(),e.moveTo(-6,-8),e.bezierCurveTo(-26,-34,-40,-16,-34,4),e.bezierCurveTo(-52,22,-44,58,0,58),e.bezierCurveTo(44,58,52,22,34,4),e.bezierCurveTo(38,-16,26,-34,6,-8),e.closePath(),e.fill(),e.fillRect(-5,-122,10,118),e.beginPath(),e.moveTo(-6,-120),e.lineTo(-13,-156),e.lineTo(3,-168),e.lineTo(9,-120),e.fill(),e.restore()},f4=[{x:157.4,back:`#0b5a3a`,ink:`#ffffff`,draw:(e,t)=>{t(`ವಿವೇಕ್ ಪಟೇಲ್`,76,112,84,600),t(`Vivek Patel`,72,262,172,800),t(`Bengaluru`,76,344,66,600),e.lineWidth=26,e.lineCap=`butt`,e.beginPath(),e.moveTo(1360,316),e.lineTo(1360,130),e.stroke(),e.beginPath(),e.moveTo(1290,156),e.lineTo(1360,60),e.lineTo(1430,156),e.closePath(),e.fill()}},{x:209.6,back:`#0a4fa3`,ink:`#ffffff`,draw:(e,t)=>{t(`Software`,72,202,176,800),t(`that factories use every day`,78,312,88,600),e.beginPath(),e.moveTo(1180,300),e.lineTo(1180,176),e.lineTo(1258,126),e.lineTo(1258,176),e.lineTo(1336,126),e.lineTo(1336,176),e.lineTo(1376,176),e.lineTo(1386,70),e.lineTo(1430,70),e.lineTo(1440,300),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`,e.globalCompositeOperation=`source-over`,e.fillStyle=`#0a4fa3`;for(let t=0;t<3;t++)e.fillRect(1206+t*62,214,36,40)}},{x:264.6,back:`#f3b700`,ink:`#14100a`,draw:(e,t)=>{t(`AI being tested`,72,202,168,800),t(`until it breaks. Expect delays`,78,312,86,600),e.save(),e.translate(1376,190),e.rotate(Math.PI/4),e.lineWidth=16,e.strokeRect(-76,-76,152,152),e.restore(),e.fillRect(1366,122,20,84),e.beginPath(),e.arc(1376,240,13,0,7),e.fill()}},{x:315.2,back:`#6a3b1c`,ink:`#ffffff`,draw:(e,t)=>{t(`One red guitar`,72,202,172,800),t(`directly in front of you`,78,312,88,600),d4(e,1330,246,1.18)}}],p4=class{group=new va;u={uFaces:{value:null},uAnswer:{value:new Float32Array(4)}};at=f4.map(e=>e.x);constructor(e){let t=document.createElement(`canvas`);t.width=o4,t.height=s4*f4.length;let n=t.getContext(`2d`);f4.forEach((e,t)=>{n.save(),n.translate(0,t*s4),n.fillStyle=e.back,n.fillRect(0,0,o4,s4),n.strokeStyle=e.ink,n.lineWidth=12,n.beginPath(),n.roundRect(20,20,1496,344,40),n.stroke(),n.fillStyle=e.ink,n.textBaseline=`alphabetic`,e.draw(n,(e,t,r,i,a=700)=>(n.font=`${a} ${i}px ${c4}`,n.fillText(e,t,r),n.measureText(e).width)),n.restore()});let r=new yl(t);r.flipY=!1,r.anisotropy=8,r.colorSpace=``,this.u.uFaces.value=r;let i=new l2,a=[],o=[],s=[],c=[];f4.forEach((t,n)=>{let r=t.x,l=e.neckHalf(r)+1,u=Math.min(7.5,l-l4/2-.6);i.can(r+.5,0,l,.23,8.8,`steel`).box(r+.5,.4,l,1.1,.8,1.1,`concrete`);for(let e of[8.05,5.55])i.box(r+.34,e,(u-l4/2+l)/2+.1,.17,.17,l-u+l4/2,`steel`);for(let e=0;e<9;e++){let t=u-l4/2+e*l4/9,n=t+l4/9;i.beam([r+.34,e%2?8.05:5.55,t],[r+.34,e%2?5.55:8.05,n],.08,`steel`)}i.box(r+.12,6.75,u,.1,3.16,12.46,`dark`);let d=a.length/3;a.push(r+.04,6.75-u4/2,u-l4/2,r+.04,6.75-u4/2,u+l4/2,r+.04,8.3,u+l4/2,r+.04,8.3,u-l4/2);let f=n/f4.length,p=(n+1)/f4.length;o.push(0,p,1,p,1,f,0,f),s.push(n,n,n,n),c.push(d,d+1,d+2,d,d+2,d+3)});let l=new xs;l.setAttribute(`position`,new ls(a,3)),l.setAttribute(`uv`,new ls(o,2)),l.setAttribute(`who`,new ls(s,1)),l.setIndex(c);let u=new Sc(l,i1(`signs`,`in vec3 position; in vec2 uv; in float who; out vec2 vU; out vec3 vP; out float vK; uniform float uAnswer[4]; void main(){ vU = uv; vP = position; vK = uAnswer[int(who + .5)]; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,`in vec2 vU; in vec3 vP; in float vK; uniform sampler2D uFaces; void main(){ if (uUpside > .5 && vP.y < 0.) discard; vec3 c = texture(uFaces, vU).rgb; c *= c; o = vec4(air(lit(c * .8, .5, 0., 1., vec3(-1., 0., 0.), vP) + c * (.10 + 1.25 * vK), vP), 1.); }`,this.u,{side:2}));u.frustumCulled=!1,this.group.add(i.build(),u),this.group.visible=!1,this.group.updateMatrixWorld(!0)}update(e,t){this.at.forEach((n,r)=>{let i=n-e;this.u.uAnswer.value[r]=t*(i<-2?0:Math.min(1,Math.max(0,(74-i)/44))*Math.min(1,(i+2)/7))})}},m4=[`#d8343f`,`#f2b705`,`#1f7a8c`,`#e07a5f`,`#ede6da`,`#6a4c93`,`#2a9d5c`,`#f28fb0`,`#27476e`,`#f07b1d`],h4=[`#c9b48a`,`#c08a72`,`#8fa896`,`#cfc6b6`,`#8a98b0`,`#b8775a`,`#b6aea4`,`#a08cab`];function g4(e,t,n,r=1){let i=e.d,a=r0(11),o=e=>e[a()*e.length|0],s=[],c=(e,t,n,r=10)=>{let i=e;for(let a=1;a<=r;a++){let o=a/r,c=[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o-n*4*o*(1-o),e[2]+(t[2]-e[2])*o];s.push(...i,...c),i=c}},l=t=>e.neckHalf(t);{let n=e.rows(`edge`);for(let e=0;e+2<n.n;e+=2){let r=n.a[e*2]/40,a=n.a[e*2+1]/40,o=n.a[e*2+4]/40,s=n.a[e*2+5]/40;t.box((r+o)/2,.08,(a+s)/2,Math.hypot(o-r,s-a)+.02,.2,.34,(e>>1)%2?`white`:r>i.stop-20&&r<175?`trim`:`white`,{yaw:Math.atan2(s-a,o-r)})}}{let n=e.rows(`lamps`);for(let e=0;e<n.n;e++){let r=n.a[e*3]/20,i=n.a[e*3+1]/20,a=n.a[e*3+2]/1e4;t.within(r,0,i,a,()=>t.can(0,0,0,.15,.5,`dark`).can(0,.5,0,.085,7.1,`steel`,{taper:.6}).beam([0,7.5,0],[1.7,7.72,0],.07,`steel`).box(1.75,7.68,0,.66,.1,.24,`steel`).box(1.75,7.62,0,.5,.03,.18,`lit`))}}i.frets.forEach((e,i)=>{if(e<116&&i>17)return;let a=l(e)+.8,o=Math.max(12,Math.round(a*2/(r>.7?.72:1.1)));for(let n of[-1,1])t.can(e,0,a*n,.07,8.6,`steel`,{taper:.7}).ball(e,8.700000000000001,a*n,.14,`brass`);c([e,8.4,-a],[e,8.4,a],1.5,16);let s=[[15,9.4,4.4],[15,9.4,4.4],[16,5.2,3.2],[15,9.4,4.4],[8,11,7]];for(let t=0;t<=o;t++){let r=t/o;n.push({x:e,y:8.4-6*r*(1-r)-.1,z:-a+2*a*r,r:.088,color:e<200?s[t%5]:s[0],reach:t%3?0:4.6,spill:.034,beat:3})}});{let n=l(121)+.9;for(let e of[-1,1])t.can(121,0,n*e,.24,8.5,`steel`).box(121,.5,n*e,.9,1,.9,`concrete`);for(let e of[7.45,8.3])t.box(121,e,0,.16,.16,n*2,`steel`);for(let e=0;e<18;e++){let r=-n+e*n/9,i=r+n/9;t.beam([121,e%2?7.45:8.3,r],[121,e%2?8.3:7.45,i],.09,`steel`)}for(let n=0;n<6;n++){let r=e.string(n,121);t.box(120.78,6.75,r,.1,2.35,1.62,`dark`,{art:`gantry`,part:[n/6+.004,0,1/6-.008,.5]}).box(120.9,7.7,r,.08,1.3,.1,`steel`)}t.box(120.76,9.3,-n*.52,.1,1.72,6.9,`dark`,{art:`gantry`,part:[0,.505,1,.49]}).box(120.9,8.8,-n*.52-2,.1,1.4,.1,`steel`).box(120.9,8.8,-n*.52+2,.1,1.4,.1,`steel`),t.box(118.98,6.35,.28,.05,.86,.86,`dark`,{art:`nohorn`}).box(119.05,7.2,.28,.05,.9,.05,`steel`).box(119.4,7.55,.28,.8,.06,.06,`steel`).box(119.9,7.5,1.25,2.2,.1,.1,`steel`)}{let r=e.rows(`houses`),s=-1;for(let e=0;e<Math.min(r.n,500);e++){let c=e*7,u=r.a[c]/20,d=r.a[c+1]/20,f=r.a[c+2]/1e4,p=r.a[c+3]/100,m=r.a[c+4]/100,h=r.a[c+5],g=Math.abs(d)-(u<i.board?60:l(u));if(u<74||u>352||Math.abs(d)>62||g>24)continue;let _=u<215,v=h4[(e*.61803%1*31|0)%8];t.within(u,0,d,f,()=>{let e=-m/2,r=Math.max(1,Math.floor(p/2.7)),i=p/r;t.box(e-.75,.14,0,1.5,.28,p-.1,`concrete`);for(let c=0;c<r;){let l=c+1<r&&a()<.72?2:1,m=-p/2+(c+l/2)*i,h=a()*16|0;h===s&&(h=(h+5)%16),s=h;let g=i*l-.24;t.box(e-.32,2.98,m,.22,Math.min(1.12,g/4.3),g,`dark`,{art:`shop`+h}),a()<.45&&t.box(e-.78,2.36,m,1.25,.05,g,`paint`,{color:o(m4),pitch:.34}),_&&a()<.8&&n.push({..._4(u,d,f,e-.55,m),y:3.62,r:.09,color:[14,11,7.4],reach:5.5,spill:.11}),_&&a()<.5&&t.box(e-.55,.62,m+g*.25,.5,.7,.7,`wood`).box(e-.55,1.05,m+g*.25,.42,.22,.62,`paint`,{color:o(m4)}),c+=l}for(let n=1;n<h;n++)for(let s=0;s<r;s++){let r=-p/2+(s+.5)*i,c=n*3.2,l=a();if(t.box(e-.28,c+2.62,r,.56,.08,1.6,`paint`,{color:v}),l<.34){if(t.box(e-.5,c+.02,r,1,.14,i-.3,`paint`,{color:v}),l<.2){t.box(e-.97,c+1,r,.05,.06,i-.3,`steel`);let n=_?9:5;for(let a=0;a<n;a++)t.box(e-.97,c+.55,r-(i-.4)/2+a*(i-.4)/(n-1),.035,.9,.035,`steel`)}else t.box(e-.97,c+.52,r,.08,.92,i-.3,`paint`,{color:o(h4)});if(_&&a()<.6){let n=2+(a()*4|0);for(let i=0;i<n;i++)t.box(e-.86,c+1.72-a()*.1,r-.8+i*.42,.03,.55+a()*.35,.34,`paint`,{color:o(m4)});t.box(e-.86,c+2.05,r,.02,.02,i-.5,`dark`)}_&&a()<.5&&t.can(e-.7,c+.1,r+i*.34,.16,.32,`red`).ball(e-.7,c+.62,r+i*.34,.28,`green`)}else l<.5&&t.box(e-.22,c+.62,r+.1,.36,.56,.8,`white`).can(e-.41,c+.62,r+.02,.2,.03,`dark`,{pitch:Math.PI/2})}if(_&&a()<.5&&t.box(e-.1,h*1.6,p/2-.25,.1,h*3.2,.1,`dark`),a()<.16&&h<5){let r=h*3.2+3.7,i=Math.min(9,p-.6);t.box(e+.8,r,0,.22,i/2,i,`dark`,{art:`bill`+(a()*4|0)});for(let n of[-.36,.36])t.can(e+1.1,h*3.2,i*n,.09,3.4,`steel`);for(let t of[-.3,0,.3])n.push({..._4(u,d,f,e+.1,i*t),y:r+i/4+.3,r:.1,color:[15,13,10],reach:0})}})}}for(let e of[-1,1]){let n;for(let r=124;r<350;r+=27){let i=e*(l(r)+3.9),o=[];t.can(r,0,i,.16,9.4,`concrete`,{taper:.7}).box(r,8.7,i,.12,.12,2,`steel`).box(r,7.9,i,.12,.12,1.4,`steel`),(r/27|0)%3==1&&t.box(r+.5,6.3,i,.8,1,.7,`steel`).can(r+.5,6.8,i-.2,.07,.4,`wood`).can(r+.5,6.8,i+.2,.07,.4,`wood`);for(let[e,t]of[[8.82,-.9],[8.82,-.3],[8.82,.3],[8.82,.9],[8.02,-.6],[8.02,.6],[7.2,0],[6.9,.1]])o.push([r,e,i+t]);n&&o.forEach((e,t)=>c(n[t],e,.5+t*.37%.6)),n=o;for(let t=0;t<3;t++)c([r,8,i],[r+(a()-.5)*16,4.5+a()*3.5,i+e*4.4],.3+a()*.5,6)}}{let e=-(l(128)+2.7);t.within(128,0,e,0,()=>{t.box(0,.55,0,2.6,1,1.1,`blue`).box(0,1.08,0,2.8,.07,1.3,`steel`).box(0,2.42,.1,3.2,.08,2,`yellow`,{roll:.12});for(let[e,n]of[[-1.3,-.6],[1.3,-.6],[-1.3,.8],[1.3,.8]])t.box(e,1.6,n,.05,1.7,.05,`steel`);t.box(0,2.05,.98,.06,.62,2.6,`dark`,{art:`chai`,yaw:-Math.PI/2}).box(-1.62,1.75,.1,.05,.72,1.44,`dark`,{art:`chai`}).can(-.5,1.12,0,.21,.34,`steel`).can(.1,1.12,.1,.17,.28,`brass`);for(let e=0;e<6;e++)t.can(.55+e%3*.14,1.12,-.1+(e/3|0)*.16,.045,.1,`lit`)}),n.push({x:128,y:2.2,z:e+.4,r:.11,color:[22,15,8],reach:6,spill:.16})}{let e=l(139)+3;t.within(139,0,e,0,()=>{t.box(0,2.62,0,6.4,.14,1.9,`blue`).box(0,.48,.35,4.6,.09,.5,`steel`);for(let e of[-3,0,3])t.box(e,1.3,.75,.09,2.6,.09,`steel`);t.box(-3.06,1.35,.1,.12,1,1.5,`dark`,{art:`bill2`}).can(-3.9,0,-.7,.05,3,`steel`).box(-3.92,2.75,-.7,.05,.9,.6,`dark`,{art:`busstop`})}),n.push({x:139,y:2.5,z:e,r:.1,color:[13,14,15],reach:5,spill:.12})}for(let[e,n,r]of[[118.6,-1,.1],[119.2,-1,-.2],[118.7,1,.15]]){let i=n*(l(118)-(r>.1?.9:r<0?3.1:1));t.within(e,0,i,r,()=>{t.box(-.03,.98,0,.05,.66,1.76,`dark`,{art:`barricade`}).box(0,.56,0,.05,.05,1.8,`yellow`).box(0,1.34,0,.05,.05,1.8,`yellow`);for(let e of[-.86,.86])t.box(0,.7,e,.06,1.34,.06,`yellow`).box(0,.06,e,.8,.07,.07,`trim`)})}{let e=-(l(130)+3.3);for(let n of[-1,1])t.can(130.45,0,e+n*1.5,.09,6.6,`steel`);t.box(130.2,5,e,.16,3.7,3.7,`dark`,{art:`poster0`});for(let t of[-1,1])n.push({x:129.29999999999998,y:7.1,z:e+t,r:.09,color:[15,12,7],reach:0});t.beam([130.39999999999998,6.8,e-1],[129.29999999999998,7.15,e-1],.05,`steel`).beam([130.39999999999998,6.8,e+1],[129.29999999999998,7.15,e+1],.05,`steel`)}return s}var _4=(e,t,n,r,i)=>({x:e+r*Math.cos(n)-i*Math.sin(n),z:t+r*Math.sin(n)+i*Math.cos(n)});function v4(e,t){let n=r0(5),r=[],i=[],a=[],o=[],s=[[0,4.35,0,1.55],[0,5.35,.1,1.05],...Array.from({length:7},(e,t)=>{let n=t/7*6.2832+.3,r=1.45+.35*(t*7%3)/2;return[r*Math.cos(n),3.85+.5*(t*5%4)/3,r*Math.sin(n),1.02+.2*(t*3%4)/3]})],c=[],l=(e,t,n,o,s,l=0,u=[0,0])=>(r.push(...e),c.push(...u),i.push(...t.map(e=>Math.round(Math.max(-1,Math.min(1,e))*127))),a.push(n,Math.round(Math.max(0,Math.min(1,o))*255),l,Math.round(s*255)),r.length/3-1);for(let[r,i,a,c]of s){let s=c*(e?.86:1.06),u=[];for(let o=0;o<=t;o++){let c=Math.PI*o/t,d=[];for(let o=0;o<=t*2;o++){let u=Math.PI*o/t,f=[Math.sin(c)*Math.cos(u),-Math.cos(c),Math.sin(c)*Math.sin(u)],p=s*(1+.1*Math.sin(f[0]*9+f[1]*7+r*5)*Math.sin(f[2]*8+i*3));d.push(l([r+f[0]*p,i+f[1]*p,a+f[2]*p],f,b1.paint,(e?.22:.3)+.5*Math.max(0,f[1]*.6+(i-3.6)*.22+.2),.35+.3*n()))}u.push(d)}for(let e=0;e<t;e++)for(let n=0;n<t*2;n++){let t=u[e][n],r=u[e][n+1],i=u[e+1][n+1],a=u[e+1][n];o.push(t,a,r,r,a,i)}}for(let t=0,r=0;t<e&&r<e*8;r++){let e=s[n()*s.length|0],r=n()*2-1,i=n()*6.2832,a=Math.sqrt(1-r*r),c=[a*Math.cos(i),r,a*Math.sin(i)],u=e[3]*(.96+n()*.22),d=[e[0]+c[0]*u,e[1]+c[1]*u,e[2]+c[2]*u];if(s.some(t=>t!==e&&Math.hypot(d[0]-t[0],d[1]-t[1],d[2]-t[2])<t[3]*.92))continue;t++;let f=new U(...c).add(new U(n()-.5,n()-.5,n()-.5).multiplyScalar(1.5)).normalize(),p=new U(n()-.5,n()-.5,n()-.5).cross(f).normalize(),m=f.clone().cross(p),h=.1+n()*.09,g=[c[0]*.8+f.x*.3,c[1]*.8+f.y*.3+.15,c[2]*.8+f.z*.3],_=Math.hypot(g[0],g[1],g[2]),v=.42+.5*Math.max(0,c[1]*.5+(d[1]-3.3)*.24),y=n(),b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>l([d[0]+(p.x*e+m.x*t)*h,d[1]+(p.y*e+m.y*t)*h,d[2]+(p.z*e+m.z*t)*h],g.map(e=>e/_),b1.paint,v,y,1,[e,t]));o.push(b[0],b[1],b[2],b[0],b[2],b[3])}let u=(t,n,i,a)=>{let s=new U(n[0]-t[0],n[1]-t[1],n[2]-t[2]).normalize(),c=new U(1,0,.3).cross(s).normalize(),u=s.clone().cross(c),d=e?8:5,f=r.length/3;for(let e=0;e<=d;e++){let r=e/d*6.2832,s=[c.x*Math.cos(r)+u.x*Math.sin(r),c.y*Math.cos(r)+u.y*Math.sin(r),c.z*Math.cos(r)+u.z*Math.sin(r)];if(l(t.map((e,t)=>e+s[t]*i),s,b1.wood,.75,.3,2),l(n.map((e,t)=>e+s[t]*a),s,b1.wood,.4,.3,2),e<d){let t=f+e*2;o.push(t,t+1,t+2,t+2,t+1,t+3)}}};return u([0,0,0],[.08,2.5,.04],.2,.14),e&&(u([.06,1.9,0],[1.1,3.4,.5],.1,.05),u([.06,2.1,0],[-1,3.5,-.6],.1,.05),u([.08,2.3,0],[.1,3.6,-1],.09,.05)),{pos:new Float32Array(r),nor:Int8Array.from(i),att:new Uint8Array(a),uv:new Float32Array(c),idx:new Uint32Array(o)}}var y4=class{reach;group=new va;near;far;meshes=[];rows;u={uSway:{value:0},uShine:{value:0}};constructor(e,t,n=75,r=2600){this.reach=n;let i=e.rows(`trees`),a=r0(3),o=new J,s=[];for(let n=0;n<i.n;n++){let r=i.a[n*4]/20,c=i.a[n*4+1]/20,l=i.a[n*4+2]/1e3,u=!i.a[n*4+3],d=n<9;if(!(!d&&e.d.stop-34<r&&r<e.d.stop+8&&Math.abs(c)<24)&&(o.set(u?[`#ff5f9e`,`#ff7fb2`,`#f0488a`][n%3]:[`#3f7d35`,`#2f6b38`,`#5a8a34`][n%3]),s.push(r,d?.5:0,c,a()*6.28,(d?1.16:l*1.12)*(u?1:1.12),a(),0,0,o.r,o.g,o.b,u?d?2:1:0),d)){t.can(r,0,c,1.75,.62,`concrete`).can(r,.5,c,1.5,.16,`wood`);for(let e=0;e<16;e++){let n=e/16*6.2832;t.box(r+Math.cos(n)*1.76,.3,c+Math.sin(n)*1.76,.06,.42,.7,e%2?`yellow`:`trim`,{yaw:n})}}}this.rows=new Float32Array(s),this.near=new of(new Float32Array(1080),12,1),this.far=new of(new Float32Array(s.length),12,1);let c=e0({head:`in vec4 iA, iB, iC; flat out vec3 vC; flat out vec3 vT; uniform float uTime, uSway;`,takes:`flat in vec3 vC; flat in vec3 vT; uniform float uShine;`,color:`vC`,cut:`vT.x > .5 && vT.x < 1.5 && (vT.y > .5 ? dot(vU, vU) > pow(.62 + .36 * cos(5. * atan(vU.y, vU.x + 1e-4)), 2.) : abs(vU.y) > .55 * (1. - vU.x * vU.x))`,glow:`vC * vC * uShine * step(1.5, vT.y) * step(vT.x, 1.5) * (.25 + 1.5 * exp(-max(vP.y - 3., 0.) * .55))`,place:`vT = vec3(att.z, iC.a, 0.); p *= iB.x; if (att.z < 1.5) { p.xz += (sin(uTime * 1.1 + iA.x + p.y) * .035 + sin(uTime * 3.7 + p.x * 3. + p.z * 5.) * .012 * att.z) * (1. + uSway * 5.) * vec2(1., .6); } vC = iC.rgb * (.55 + .9 * att.w / 255.); p.xz = turn(p.xz, iA.w) + iA.xz; p.y += iA.y; n.xz = turn(n.xz, iA.w);`},this.u,{side:2});for(let[e,t]of[[v4(r,5),this.near],[v4(0,5),this.far]]){let n=T1(e,!0);[`iA`,`iB`,`iC`].forEach((e,r)=>n.setAttribute(e,new Ts(t,4,r*4)));let r=new Sc(n,c);r.frustumCulled=!1,this.meshes.push(r),this.group.add(r)}let[l,u]=this.meshes.map(e=>e.geometry),d=this.plain;this.full=l,d.index=u.index;for(let e of Object.keys(u.attributes))d.setAttribute(e,(/^i[A-D]$/.test(e)?l:u).getAttribute(e));d.boundingSphere=u.boundingSphere}full;plain=new vd;coarse(e){this.plain.instanceCount=this.full.instanceCount,this.meshes[0].geometry=e?this.plain:this.full}frustum=new nl;m=new q;update(e){let t=e.position,n=this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)).planes,r=[n[0],n[1],n[5]],i=0,a=0,o=this.rows,s=this.near.array,c=this.far.array;for(let e=0;e<o.length;e+=12){if(r.some(t=>t.normal.x*o[e]+t.normal.z*o[e+2]+t.constant<-9))continue;let n=Math.hypot(o[e]-t.x,t.y-4,o[e+2]-t.z),l=o.subarray(e,e+12);n<this.reach&&i<90?s.set(l,i++*12):c.set(l,a++*12)}this.near.needsUpdate=this.far.needsUpdate=!0;for(let[e,t]of[[this.meshes[0],i],[this.meshes[1],a]])e.geometry.instanceCount=t,e.visible=t>0}},b4=class{group=new va;set=[];constructor(e,t,n=90){let r=r0(21);for(let[i,a]of[[`man`,.6],[`sari`,.4]]){let o=Math.round(n*a),s=new Float32Array(o*8),c=new Float32Array(o*2);for(let t=0;t<o;t++){let n=r()<.5?-1:1,i=108+r()*r()*240,a=r()<.42,o=n*(e.neckHalf(i)+1.1+r()*2.6);s.set([i,o,a?r()*6.28:r()<.5?0:Math.PI,r()*100,.93+r()*.14,+!a,r()*6.28,0],t*8),c[t*2]=a?0:1.05+r()*.5,c[t*2+1]=n}let l=new of(s,8,1),u=T1(t.get(i)[1],!0);u.setAttribute(`iA`,new Ts(l,4,0)),u.setAttribute(`iB`,new Ts(l,4,4)),u.instanceCount=o;let d=new Sc(u,e0({head:`in vec4 iA, iB; flat out float vSeed; uniform float uTime;`,takes:`flat in float vSeed;`,seed:`vSeed`,place:`float w = sin(uTime * 6.6 + iB.z) * iB.y, t = att.z; if (t > 1.5) { float a = (t < 3.5 ? .52 : -.42) * w * (mod(t, 2.) < .5 ? 1. : -1.), h = t < 3.5 ? .82 : 1.33; p.y -= h; p.xy = turn(p.xy, a); p.y += h; n.xy = turn(n.xy, a); } p.y += abs(cos(uTime * 6.6 + iB.z)) * .035 * iB.y; p *= iB.x; p.xz = turn(p.xz, iA.z) + iA.xy; n.xz = turn(n.xz, iA.z); vSeed = iA.w;`}));d.frustumCulled=!1,this.group.add(d),this.set.push({buf:l,rows:s,go:c})}}update(e){for(let t of this.set){for(let n=0;n<t.go.length/2;n++){let r=t.go[n*2];if(!r)continue;let i=n*8,a=t.rows[i+2]?-1:1;t.rows[i]+=a*r*e,t.rows[i]>350?t.rows[i+2]=Math.PI:t.rows[i]<106&&(t.rows[i+2]=0)}t.buf.needsUpdate=!0}}},x4=4,S4=17.4,C4=18,w4=1.42,T4=9.98,E4=26,e3=16,t3=class{x;group=new va;lamps;at={value:[new K(0,-1e3,0,0),new K(0,-1e3,0,0)]};constructor(e){this.x=e;let t=e0({head:`uniform vec4 uAt[2];`,place:`vec4 w_ = uAt[gl_InstanceID]; p = vec3(w_.x - p.z * w_.w, p.y + w_.y, w_.z + p.x * w_.w); n = vec3(-n.z * w_.w, n.y, n.x * w_.w);`,glow:`art_ * art_ * smoothstep(.06, .13, art_.r - art_.b) * step(.8, art_.r) * 2.6 * uLamp * step(abs(vB.y - 13.), .5)`},{uAt:this.at},{side:2}),n=T1(function(){let e=new w1;for(let t=0;t<x4;t++){let n=(t-x4/2)*C4+.3,r=n+S4,i=3.41,[a,o,s,c]=c2(`train`),l=e=>{let t=e?a+s:a,n=e?a:a+s;return[[t,o+c],[n,o+c],[n,o],[t,o]]};e.quad([[n,.55,w4],[r,.55,w4],[r,i,w4],[n,i,w4]],`decal`,1,0,l(!1)).quad([[r,.55,-1.42],[n,.55,-1.42],[n,i,-1.42],[r,i,-1.42]],`decal`,1,0,l(!1)),e.box(n,r,i,3.8,-1.42,w4,`white`,{side:.42,front:.1,back:.1}).box(n+1.2,r-1.2,3.7,4.12,-.8,.8,`steel`,{side:.12}).box(n+.5,r-.5,0,.55,-1.42+.1,1.3199999999999998,`dark`,{ends:`dark`}),e.box(r,r+.6,.7,3,-.9,.9,`trim`,{ends:`trim`})}for(let t of[-1,1]){let n=t*(x4/2*C4-(t>0?.3:-.3)),[r,i,a,o]=c2(`train2`,[.12,0,.76,1]),s=(r,i,a,o,s)=>e.quad(t>0?[[n+o,r,w4],[n+o,r,-1.42],[n+o,i,-1.42],[n+o,i,w4]]:[[n-o,r,-1.42],[n-o,r,w4],[n-o,i,w4],[n-o,i,-1.42]],a,1,0,s);s(.55,3.42,`white`,.02),s(1.75,3.15,`glass`,.06),s(.75,1.45,`decal`,.06,[[r,i+o],[r+a,i+o],[r+a,i],[r,i]])}return e}().shape(),!0);n.instanceCount=2;let r=new Sc(n,t);r.frustumCulled=!1,this.group.add(r);let i=[],a=[];for(let e=0;e<x4;e++)for(let t=0;t<6;t++)for(let n of[-1,1])i.push((e-x4/2)*C4+2+t*2.9,2.35,n*1.47,.17),a.push(17,11.5,6);for(let e of[-1,1])i.push(36.1,1.1,e*.93,.15),a.push(34,32,27),i.push(-36.1,1.1,e*.93,.12),a.push(16,.5,.25);let o=new vd,s=i.length/4;o.setAttribute(`position`,new ls([-1,-1,1,-1,1,1,-1,1],2)),o.setIndex([0,1,2,0,2,3]),o.setAttribute(`iA`,new Tc(new Float32Array([...i,...i]),4)),o.setAttribute(`iC`,new Tc(new Float32Array([...a,...a]),3)),o.instanceCount=s*2,o.boundingSphere=new ps,this.lamps=new Sc(o,i1(`train lamps`,`in vec2 position; in vec4 iA; in vec3 iC; uniform vec4 uAt[2]; uniform float uLamp; ${d0} void main(){ vec4 w = uAt[gl_InstanceID / ${s}]; lamp(vec3(w.x - iA.z * w.w, w.y + iA.y, w.z + iA.x * w.w), iA.w, iC * uLamp, position, .8); }`,f0,{...d1,uAt:this.at},u0)),this.lamps.frustumCulled=!1}update(e){let t=t=>(((e-t+e3/2)%e3+e3)%e3-e3/2)*E4,[n,r]=this.at.value;n.set(this.x-1.78,T4,t(10.4),1),r.set(this.x+1.78,T4,-t(2.6),-1)}},n3=new q().makeTranslation(-1.455,.84,0).multiply(new q().makeRotationZ(-.035)),r3=new U,i3=new q().makeTranslation(-5.185,1.69,0),a3=()=>{let[e,t,n,r]=c2(`sticker`);return new w1().quad([[0,-.165,-.66],[0,-.165,.66],[0,.165,.66],[0,.165,-.66]],`decal`,1,0,[[e,t+r],[e+n,t+r],[e+n,t],[e,t]]).shape()},o3=class{quality;scene=new Ea;camera=new gd(38,1,.15,6e3);pipe;plan;ground;mirror;traffic;houses;models;strings;lamps;pools;cop;cow;signal;trees;walkers;flows;guitar;podium;dog;sticker;signs;train;birds;petals;puffs;sky;sparks;spots=new w2;then=0;constructor(e,t){this.quality=t,this.pipe=new f1(e,t);for(let e of[this.scene,this.pipe.specks,this.pipe.movers])e.matrixWorldAutoUpdate=!1}async load(e){let[t,n]=await Promise.all([n0(e+`city/`),e4(e+`city/models.bin`),new cd().loadAsync(e+`city/atlas.webp`).then(e=>{e.flipY=!1,e.colorSpace=``,e.anisotropy=8,C1.uAtlas.value=e})]);this.plan=t,this.models=n,this.ground=await p2.load(t,e+`city/`),this.mirror=new h2(this.ground,this.quality===`high`?.5:.34),this.traffic=new l0(t,Object.fromEntries(i0.filter(e=>n.has(e)).map(e=>[e,n.get(e)])),this.quality===`low`?.6:1),this.houses=new v2(t,this.quality===`low`?420:1e9),this.strings=new T2(t);let r=[],i=t.rows(`lamps`),a=[26,12.2,3.6];for(let e=0;e<i.n;e++){let n=i.a[e*3]/20,o=i.a[e*3+1]/20,s=i.a[e*3+2]/1e4,c=n>t.d.stop+40&&n<t.d.nutX,l=n>t.d.nutX;r.push({x:n+Math.cos(s)*1.7,y:7.6,z:o+Math.sin(s)*1.7,r:.2,color:l?[24,17,9.5]:a,reach:c?13:l?15:8,spill:c?.034:l?.05:.03})}let o=new l2,s=this.quality===`low`;{let e=t,n=o,i=r,a=e.d,s=(e,t,n,r,a,o=0,s=.05,c=0)=>i.push({x:e,y:t,z:n,r,color:a,reach:o,spill:s,beat:c});{let[t,r,i,o]=a.station,c=(t+r)/2,l=(i+o)/2,u=o-i;n.box(c,.5,l,r-t,1,u,`concrete`).box(c-3.6,3.4,l,r-t-7.6,5.8,u-2,`pearl`,{open:.8}).box(c-3.6,6.5,l,r-t-6.4,.5,u,`steel`);for(let t=0;t<6;t++){let r=e.string(t,3),i=17-t%2*1.4-(t>2?.8:0),a=-5.6;n.can(a,6.6,r,2.42,i,`steel`,{pitch:Math.PI/2}).box(a,9.02,r,i-.8,.12,.5,`lit`,{open:.5}).box(1.4,1.6,r,3.4,1.4,.5,`steel`).can(2.9,1,r,.42,2,`brass`);for(let e of[-1,1])s(a+e*(i/2-.4),7.4,r,.22,n4,6,.05);s(3,3.3,r,.16,r4,4,.05);for(let e=-2;e<=2;e++)s(a+e*3.1,9.2,r,.1,r4)}n.box(r-6.2,5.6,l+0,.3,1.9,20,`dark`,{art:`station`,yaw:Math.PI});for(let e=i+2;e<o;e+=5.6)s(t+.5,6.9,e,.15,i4,7,.04)}for(let[t,r,i,o]of a.pickups){let a=(t+r)/2,c=(i+o)/2,l=r-t,u=l>14,d=u?2.4:l/2,f=o-i;if(n.box(a,6.3,c,l,.55,f-d*2,`pearl`),u){n.box(a,6.3,i+d/2,l-d*2,.55,d,`pearl`).box(a,6.3,o-d/2,l-d*2,.55,d,`pearl`);for(let e of[t+d,r-d])for(let t of[i+d,o-d])n.can(e,6.0249999999999995,t,d,.55,`pearl`);n.box(a,6.6,c,.35,.1,f-3,`dark`)}else for(let e of[i+d,o-d])n.can(a,6.0249999999999995,e,d,.55,`pearl`);for(let t of u?[a-l/4,a+l/4]:[a])for(let r=0;r<6;r++){let i=e.string(r,a);n.can(t,6.57,i,1.62,.16,`dark`).can(t,6.6,i,1.3,.22,`steel`).can(t,6.6,i,.86,.3,`lit`),s(t,7.1499999999999995,i,.66,u?[5,7,9]:[9,6.6,3.6])}for(let e of[t+1.2,r-1.2])for(let t=i+d;t<=o-d+.1;t+=(f-2*d)/4)n.can(e,0,t,.26,6.3,`concrete`);for(let e=i+1;e<o;e+=3.2)for(let n of[t,r])e>i+d*.7&&e<o-d*.7&&s(n,6.2,e,.1,n4,4,.035)}a.knobs.forEach(([e,t,r],i)=>n.within(e,0,t,0,()=>{n.can(0,0,0,r-.1,.34,`white`).can(0,.1,0,r-.55,.34,`green`,{open:.7}).can(0,.3,0,r*.62,1.5,`pearl`,{taper:.94}).can(0,1.7,0,r*.47,1.3,`pearl`,{taper:.9}).can(0,2.95,0,r*.4,.12,`steel`);let a=i?2.2:.9;n.box(Math.cos(a)*1.5,3.12,Math.sin(a)*1.5,2.5,.1,.36,`lit`,{yaw:a});for(let e=0;e<26;e++){let t=e/26*Math.PI*2;n.box(Math.cos(t)*(r-.04),.19,Math.sin(t)*(r-.04),.16,.4,1.62,e%2?`yellow`:`trim`,{yaw:t})}for(let n=0;n<11;n++){let a=2.4+n*.42;s(e+Math.cos(a)*r*.8,.9,t+Math.sin(a)*r*.8,.17,n===7-i*3?[22,3,2]:n4,3.4,.1)}s(e,3.6,t,.3,t4,11,.05)}));{let[e,t,r]=a.switch;n.within(e,0,t,r,()=>{n.box(0,.2,0,15,.4,2.6,`trim`).box(0,.42,0,13,.08,.8,`dark`);for(let e=-2;e<=2;e++)n.can(e*2.9,.4,0,.4,.12,`lit`);n.can(-2.9,.4,0,.62,4.2,`steel`,{taper:.5}).ball(-2.9,5.2,0,1.15,`pearl`,{squash:[1,1.25,1]})});let i=Math.cos(r),o=Math.sin(r);for(let n=-2;n<=2;n++)s(e+i*n*2.9,.8,t+o*n*2.9,.24,n===-1?[18,14,8]:[2.4,2,1.4],2.6,.1);s(e-i*2.9,6.6,t-o*2.9,.26,n4,5,.05)}{let t=e.rows(`arm`),r=[];for(let e=0;e<t.n;e++){let n=e/(t.n-1),i=Math.min(1,n*3.2);r.push([t.a[e*2]/100,1.4+8.4*i*i*(3-2*i),t.a[e*2+1]/100])}for(let e=0;e+1<r.length;e++){let t=r[e],i=r[e+1],a=Math.atan2(i[2]-t[2],i[0]-t[0]),o=Math.hypot(i[0]-t[0],i[2]-t[2]),c=Math.atan2(i[1]-t[1],o),l=[(t[0]+i[0])/2,(t[1]+i[1])/2,(t[2]+i[2])/2];n.box(l[0],l[1]-.35,l[2],o+.25,.7,4.4,`concrete`,{yaw:a,pitch:c});for(let t of[-1,1]){let r=-Math.sin(a)*2.1*t,i=Math.cos(a)*2.1*t;n.box(l[0]+r,l[1]+.35,l[2]+i,o+.2,.7,.2,`white`,{yaw:a,pitch:c}),e%3==0&&s(l[0]+r,l[1]+.95,l[2]+i,.15,n4,3.4,.03)}e%6==3&&n.can(l[0],0,l[2],.55,l[1]-.6,`concrete`)}let i=r[r.length-1],a=r[r.length-2],o=Math.atan2(i[2]-a[2],i[0]-a[0]);n.within(i[0],i[1],i[2],o,()=>{n.ball(3.4,.4,0,3,`pearl`,{squash:[1.45,.8,1]}).can(3.4,-9.6,0,.8,9,`concrete`);for(let e=0;e<9;e++)n.beam([-.2,-.1-e%2*.4,-1.9+e*.47],[1+e%3*.3,-.1-e%2*.4,-1.9+e*.47],.05,`steel`)}),s(i[0]+Math.cos(o)*3.4,i[1]+3.1,i[2]+Math.sin(o)*3.4,.34,[24,2.4,1.4],7,.05);let c=r[Math.round(r.length*.62)];n.box(c[0],13.4,c[2]+3.4,.3,4.4,8.8,`dark`,{art:`bill3`,yaw:-Math.PI/2}).can(c[0]-3,0,c[2]+3.6,.2,11.4,`steel`).can(c[0]+3,0,c[2]+3.6,.2,11.4,`steel`)}{let t=a.metro,r=e.neckHalf(a.nutX)+1.6;for(let e=-170;e<=170;e+=10)n.box(t,9.3,e,7.6,1.1,10.05,`concrete`).box(t-3.7,10.2,e,.22,.9,10.05,`concrete`).box(t+3.7,10.2,e,.22,.9,10.05,`concrete`),Math.abs(e)>r+2&&e%20==0&&n.can(t,0,e,1,9,`concrete`,{taper:1.3}),Math.abs(e)>14&&s(t+3.7,10.9,e,.13,n4,4,.03);n.box(t-3.95,9.9,0,.5,2.3,r*2,`pearl`).box(t+3.95,9.9,0,.5,2.3,r*2,`pearl`).box(t,15.4,0,8.6,.4,r*2,`pearl`,{open:1});for(let e=0;e<=8;e++){let i=-r+e*r/4;for(let e of[-1,1])n.box(t+e*3.95,13,i,.22,4.8,.22,`steel`)}n.box(t-4.25,10,0,.1,1.5,15,`dark`,{art:`metro`});for(let e=0;e<=14;e++){let n=-r+e*r/7;s(t-4.4,15.2,n,.18,n4,7,.055),s(t+4.4,15.2,n,.18,n4,7,.055)}for(let r=0;r<6;r++)n.can(t,15.5,e.string(r,a.nutX),.5,.3,`dark`)}{let t=e.rows(`cable`),r=e=>[t.a[e*2]/40,t.a[e*2+1]/40];for(let e=0;e+2<t.n;e+=2){let[i,a]=r(e),[o,c]=r(e+2),l=Math.atan2(c-a,o-i),u=Math.hypot(o-i,c-a),d=6.4*Math.min(1,e/14);n.box((i+o)/2,d,(a+c)/2,u+.4,.7,3.4,`trim`,{yaw:l}),e%8==4&&d>3&&n.can(i,0,a,.5,d,`concrete`);for(let n of[-1,1])s((i+o)/2-Math.sin(l)*1.6*n,d+.8,(a+c)/2+Math.cos(l)*1.6*n,.11,e%4?t4:i4,3,.03,6+e/t.n*.98)}let[i,o]=a.jack;n.can(i,0,o,4.4,1.2,`steel`).can(i,1.1,o,3.1,.5,`dark`).can(i,1.2,o,1.5,.7,`brass`);for(let e=0;e<10;e++)s(i+Math.cos(e*.628)*3.8,1.7,o+Math.sin(e*.628)*3.8,.14,n4,3,.05)}{let[e,t,r,i]=a.amp;n.box(e,7.5,t,i,15,r,`dark`).box(e,15.2,t,i+.8,.5,r+.8,`trim`).box(e,6.9,t+r/2+.15,i-3,15*.72,.3,`khaki`,{open:.8}).box(e,13.8,t+r/2+.2,i-2,1.7,.3,`brass`);for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=e+r*6.8,o=t+i*9.6;n.can(a,15.4,o,6,.3,`trim`).can(a,15.5,o,5.4,.3,`dark`).can(a,15.6,o,2,.7,`steel`);for(let e=0;e<20;e++)s(a+Math.cos(e*.314)*5.7,16,o+Math.sin(e*.314)*5.7,.15,[24,7,2],0,0,2)}n.box(e,17.6,t+r/2-.6,.35,3.6,15.4,`dark`,{art:`shop4`,yaw:-Math.PI/2});for(let n=0;n<7;n++)s(e-9+n*3,13.8,t+r/2+.6,.3,n===6?[22,2.4,1.2]:t4,0,0);for(let n of[-1,1])for(let a of[-1,1])s(e+n*i/2,16.2,t+a*r/2,.25,[20,2,1.2])}a.posts.forEach(([e,t],r)=>{let[i,o]=a.buttons[r],c=Math.atan2(o-t,i-e),l=Math.hypot(i-e,o-t);n.can(e,0,t,2.6,1.2,`steel`).can(e,1.2,t,1.6,5.4,`steel`,{taper:.85}).can(e,6.6,t,1.9,.5,`chrome`).can(e,7.1,t,.7,.2,`dark`);for(let n=0;n<12;n++)s(e+Math.cos(n*.5236)*2.7,1.4,t+Math.sin(n*.5236)*2.7,.13,n4,3.4,.08);s(e,8,t,.2,r4,0),n.box((e+i)/2,1.4,(t+o)/2,l,1.6,1.6,`steel`,{yaw:c}).ball(i,2,o,3.3,`pearl`,{yaw:c,squash:[1.25,.75,.85]});for(let e of[-1,1])s(i+Math.cos(c+1.57)*3*e,3.6,o+Math.sin(c+1.57)*3*e,.18,n4,5,.06)}),a.straps.forEach(([e,t])=>{n.can(e,0,t,2,1.4,`steel`).can(e,1.4,t,1.1,1.6,`chrome`);for(let n=0;n<8;n++)s(e+Math.cos(n*.785)*2.2,1.6,t+Math.sin(n*.785)*2.2,.12,n4,2.6,.06)})}let c=g4(t,o,r,s?.6:1);a4(`VIVEK`,424,14.5,6.4,.62,r,[17,11,5]),function(e,t){let n=e.rows(`posts`);for(let e=0;e<n.n;e++)t.push({x:n.a[e*3]/20,y:7.4,z:n.a[e*3+1]/20,r:.26,color:n.a[e*3+2]?[15,17,19]:[22,10.6,3.2],reach:0,beat:5});let r=e.rows(`houses`);for(let e=0;e<r.n;e++){let n=e*7;r.a[n+5]<9||t.push({x:r.a[n]/20,y:r.a[n+5]*3.2+2.2,z:r.a[n+1]/20,r:.5,color:[18,.8,.4],reach:0,beat:4})}}(t,r),this.flows=new d2(t,s?.5:1),this.trees=new y4(t,o,s?40:75,s?900:2600),this.walkers=new b4(t,n,s?40:90),console.info(o.count,`bits`,r.length,`lamps`),this.lamps=new C2(r),this.birds=new r2(t,s?24:46),this.petals=new n2(s?160:420),this.puffs=new i2,this.sky=new t2(14,s?70:190),this.sparks=new t2(26,s?18:40,.45,5),this.pools=new E2(t,[this.traffic.spill,this.strings.spill,this.spots.mesh,this.sky.spill,this.sparks.spill],[this.lamps.spill],this.quality===`high`?1:.5),this.cop=new v0(n),this.cop.root.position.set(114.6,.46,.2),this.cop.root.rotation.y=Math.PI,this.podium=new m0(n.get(`podium`),40),this.podium.group.position.set(114.6,0,.2),this.podium.group.updateMatrixWorld(!0),this.cow=new S0(n),this.cow.root.position.set(111.4,0,2.6),this.cow.root.rotation.y=Math.PI/2,this.signal=new x0(n),this.signal.group.position.set(119.2,6.1,1.25),this.signal.group.updateMatrixWorld(!0),this.guitar=new m0(n.get(`guitar`),30),this.guitar.group.matrixAutoUpdate=!1,this.sticker=new m0([a3()],1e9,2),this.sticker.group.matrixAutoUpdate=!1,this.ground.u.uHole.value.set(112.3,-5.72,.66,0),this.dog=new m0(n.get(`dog`).map(e=>({...e,att:e.att.map((e,t)=>t%4==0&&e===b1.hide?b1.maple:e)})),24);{let e=t.rows(`trees`),n=[...Array(9).keys()].reduce((t,n)=>e.a[n*4]<e.a[t*4]?n:t);this.dog.group.position.set(e.a[n*4]/20-1,.66,e.a[n*4+1]/20+.62)}this.dog.group.rotation.y=-1.3,this.dog.group.updateMatrixWorld(!0),this.scene.add(function(){let e=new xs;e.setAttribute(`position`,new ls([-1,-1,0,3,-1,0,-1,3,0],3));let t={value:new q},n=new Sc(e,i1(`sky`,`in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 p = uInv * vec4(position.xy, 1., 1.); vD = p.xyz / p.w; gl_Position = vec4(position.xy, .9999999, 1.); }`,`in vec3 vD; void main(){ vec3 d = normalize(vD); if (uUpside > .5) d.y = abs(d.y); vec3 c = skyAt(d); float y = max(d.y, 0.);
      if (d.y > 0.) { vec2 q = d.xz / (y + .11); float t = uTime * .004; float a = fbm(q * vec2(.55, 1.5) + vec2(t, 3.)), b = fbm(q * vec2(1.3, 3.2) + vec2(t * 1.6, 9.) + a * 1.4), k = smoothstep(.47, .78, a * .62 + b * .46) * smoothstep(.0, .10, y) * (1. - .55 * smoothstep(.35, .9, y)), s = .5 + .5 * d.x / max(length(d.xz), 1e-3);
        vec3 lit_ = mix(mix(vec3(.020, .015, .026), vec3(.30, .16, .36), uDusk), mix(vec3(.060, .024, .030), vec3(2.1, .55, .30), uDusk), s * s * s) * (1. - .45 * smoothstep(0., .7, y)); c = mix(c, lit_, k * mix(.62, .82, uDusk));
        vec2 st = d.xz / (y + .35) * 95.; vec2 id = floor(st); float h = h21(id), r = length(fract(st) - .5 - (vec2(h21(id + 3.), h21(id + 7.)) - .5) * .6); c += step(.965, h) * smoothstep(.16, .0, r) * (.35 + .65 * h21(id + 11.)) * (.7 + .3 * sin(uTime * (1. + 3. * h) + h * 60.)) * smoothstep(.55, .0, uDusk) * smoothstep(.08, .4, y) * (1. - k) * .8; }
      o = vec4(c, 1.); }`,{uInv:t},{depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=9;let r=new q;return n.onBeforeRender=(e,n,i)=>{r.copy(i.matrixWorldInverse).setPosition(0,0,0),t.value.multiplyMatrices(i.projectionMatrix,r).invert()},n}(),this.ground.mesh,this.houses.group,this.traffic.group,o.build(),function(e){let t=new xs;t.setAttribute(`position`,new ls(e,3));let n=new _l(t,i1(`wires`,`in vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,`in vec3 vP; void main(){ o = vec4(air(vec3(.010, .008, .012), vP), 1.); }`));return n.frustumCulled=!1,n}(c),this.trees.group,this.walkers.group,this.cop.root,this.podium.group,this.cow.root,this.signal.group,this.guitar.group,this.sticker.group,this.dog.group,(this.signs=new p4(t)).group,(this.train=new t3(t.d.metro)).group,this.birds.mesh,this.petals.mesh,this.puffs.mesh),this.pipe.movers.add(this.traffic.trails),this.pipe.specks.add(this.lamps.mesh,this.traffic.lamps,this.strings.mesh,this.flows.mesh,this.train.lamps,this.sky.mesh,this.sparks.mesh)}resize(e,t){this.pipe.resize(e,t),this.mirror.resize(this.pipe.width,this.pipe.height)}draw(e,t){let{camera:n,pipe:r}=this,i=r.renderer,a=Math.min(.1,Math.max(0,t-this.then));this.then=t,n.updateMatrixWorld(),this.walkers.update(a),this.trees.update(n),this.sky.update(t),this.sparks.update(t),this.puffs.update(t),this.petals.mesh.visible=this.birds.mesh.visible=n.position.y<40,i.info.reset(),Z.uTime.value=t;let o=wr.smoothstep(n.position.y,24,170);Z.uMist.value=.15*o,Z.uFog.value=.0011-8e-4*o,this.flows.u.uDrive.value=t,this.flows.mesh.visible=n.position.y>14;let s=this.lamps.u.uBeats.value;s[4]=Z.uTown.value*(.15+.85*Math.max(0,Math.sin(t*2.6))**2),s[5]=Z.uLamp.value*Z.uTown.value,Z.uEye.value.copy(n.position),this.cop.update(n.position),this.cow.update(n.position);let c=this.traffic.named.get(`auto`);_0(this.traffic,c,this.guitar.group.matrix).multiply(n3),this.guitar.group.updateMatrixWorld(!0);let l=this.traffic.named.get(`bus`);_0(this.traffic,l,this.sticker.group.matrix).multiply(i3),this.sticker.group.updateMatrixWorld(!0),this.sticker.group.visible=this.dog.group.visible=n.position.y<40,this.dog.pick(n.position.distanceTo(this.dog.group.position)),this.guitar.pick(n.position.distanceTo(r3.setFromMatrixPosition(this.guitar.group.matrix))),this.traffic.update(n,r.height),this.pools.update(i,n);let u=1-wr.smoothstep(n.position.y,18,34);if(this.ground.u.uWet.value=u,u>0){let e=this.houses.group.children[1];this.traffic.coarse(!0),this.trees.coarse(!0),e&&(e.visible=!1),this.mirror.render(i,this.scene,r.specks,n,d1.uSize.value),this.traffic.coarse(!1),this.trees.coarse(!1),e&&(e.visible=!0)}r.render(this.scene,n,e,t)}},s3=document.documentElement,c3=e=>document.getElementById(e),l3=new URLSearchParams(location.search),u3=()=>new Promise(e=>requestAnimationFrame(e)),d3=()=>performance.now()/1e3,f3={high:37e5,medium:15e5,low:7e5};(async function(){let e=function(){let e=l3.get(`quality`);if(e===`high`||e===`medium`||e===`low`)return e;let t=document.createElement(`canvas`).getContext(`webgl2`),n=t?.getExtension(`WEBGL_debug_renderer_info`),r=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):``;return t?.getExtension(`WEBGL_lose_context`)?.loseContext(),!t||/swiftshader|llvmpipe|basic render/i.test(r)?`none`:matchMedia(`(pointer: coarse)`).matches?(navigator.deviceMemory??8)>=6?`medium`:`low`:/intel/i.test(r)&&!/arc/i.test(r)?`medium`:`high`}();if(e===`none`){s3.className=`plain`;return}let t=new Sy,n=c3(`stage`),r=new _y(48e3,(navigator.hardwareConcurrency??4)>4?3:2),i=new o3(n,e),a=.04,o=setInterval(()=>t.got(a+=(.9-a)*.035),90);await Promise.all([document.fonts.load(`800 40px 'Baloo Tamma 2 Variable'`),document.fonts.load(`600 40px 'Baloo Tamma 2 Variable'`,`ವಿವೇಕ್`),document.fonts.load(`400 40px Shrikhand`)]),await i.load(`./`);let s=new xy,c=new hy(i,r,s),l=matchMedia(`(pointer: coarse)`).matches;c.touch=l,c.calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;let u=1,d=()=>{let t=n.clientWidth||innerWidth,r=n.clientHeight||innerHeight,a=Math.min(Math.min(devicePixelRatio||1,2),Math.sqrt(f3[e]/(t*r)))*u;i.resize(t*a,r*a),Math.abs(c.aspect-t/r)>.001&&c.frame(t/r),s3.style.setProperty(`--tall`,`${c3(`band`).offsetHeight}px`),c.leave.foot=(c3(`bye`).offsetHeight+24)/r},f=c3(`sound`),p=()=>{f.setAttribute(`aria-pressed`,String(r.on)),f.title=r.on?`Sound is on`:`Sound is off`},m=()=>{r.on&&c.mode!==`idle`&&r.unlock()};for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,m,{capture:!0,passive:!0});f.addEventListener(`click`,()=>{r.mute(r.on),r.on&&c.mode!==`idle`&&r.unlock(),p()}),p();let h=document.querySelector(`link[rel=icon]`),g=h.href,_=document.title,v=()=>{document.title=document.hidden&&c.mode===`song`?`Still red | ${_}`:_};document.addEventListener(`visibilitychange`,()=>{r.rest(document.hidden),v()});let y=()=>document.activeElement?.blur(),b=()=>{y(),c.honk()},S=()=>c.mode===`song`&&c.t>ty[0]&&c.t<ty[1],C=()=>c.play.open,w={x:0,y:0,on:!1,down:!1},T=new Set,E=e=>[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];c3(`horn`).addEventListener(`click`,b),s.onAsk=e=>{c.invite(e)||c.lean(e)},s.onHover=e=>{c.over=e};let D=(e,t,n)=>{let r=Ty(i,e,t,n);return r?(r.what===`cop`?c.whistle():r.what===`signal`?s.say(`It has made up its mind.`,``,2):r.member?c.invite(r.member)||c.lean(r.member):c.toot(r.i),!0):!1};n.addEventListener(`pointerdown`,e=>{if(e.button)return;let[t,r]=E(e);if(w.x=t,w.y=r,c.mode===`idle`)b();else if(C()){w.down=!0,T.add(e.pointerId);try{n.setPointerCapture(e.pointerId)}catch{}c.play.forget(),S()&&l?c.play.key(`p${e.pointerId}`,73-13*r,.9,c.t):c.play.press(t,r,c.t)}else D(t,r,e.pointerType===`mouse`?.004:.02)||c.honk()}),addEventListener(`pointermove`,e=>{let[t,r]=E(e);if(w.x=t,w.y=r,w.on=e.pointerType===`mouse`,C()&&e.target===n&&(w.on||T.has(e.pointerId)))for(let t of e.getCoalescedEvents?.()??[e])c.play.move(...E(t),c.t,w.down)},{passive:!0});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{let t=e.pointerId;T.delete(t),w.down=T.size>0,c.play.forget(),c.play.lift(`p${t}`,c.t)});document.addEventListener(`pointerleave`,()=>{w.on=!1}),n.addEventListener(`contextmenu`,e=>{C()&&e.preventDefault()});let O=0;addEventListener(`wheel`,e=>{if((O+=Math.max(0,e.deltaY))>120&&c.mode===`song`){O=-260;let e=x.find(e=>c.jam.since[e]===1/0);e&&c.invite(e)}},{passive:!0}),addEventListener(`keydown`,e=>{if(c3(`fine`).open||e.ctrlKey||e.metaKey||e.altKey||e.key===`Tab`||e.key===`Escape`||/^F\d+$/.test(e.key))return;let t=document.activeElement?.closest(`button, a`),n=[`Enter`,` `].includes(e.key);if(t&&n)return;if(S()){e.preventDefault(),e.repeat||c.play.key(e.code||e.key,Tv(e.code||e.key),.65+Math.random()*.35,c.t);return}if(e.repeat){n&&e.preventDefault();return}if(C()){(e.key.length===1||n)&&(e.preventDefault(),c.play.strum(Tv(e.code||e.key),c.t));return}if(n||e.key===`ArrowDown`){e.preventDefault(),b();return}let r=`12345678`.indexOf(e.key);r>=0&&s.onAsk?.(x[r])}),addEventListener(`keyup`,e=>c.play.lift(e.code||e.key,c.t)),addEventListener(`blur`,()=>c.play.hush()),addEventListener(`click`,e=>{e.detail&&e.target.closest?.(`button`)&&y()},!0);let k=c3(`fine`);c3(`jump`).addEventListener(`click`,()=>{c.mode===`leave`?(y(),c.ahead()):(c3(`left`).textContent=String(s.left),k.showModal(),k.scrollTop=0,r.on&&(r.unlock(),r.shot(`printer`,{k:.5})))}),k.addEventListener(`click`,e=>{e.target===k&&k.close()}),c3(`again`).addEventListener(`click`,()=>{y(),c.reset()}),s.onMode=e=>{let t=e===`leave`||e===`end`?g.replace(`favicon`,`favicon-green`):g;h.href!==t&&(h.href=t),c3(`jump`).textContent=e===`leave`?`Skip the ride`:`Jump the signal`},s.onAct=e=>{document.querySelector(`.shade`).classList.toggle(`off`,[`dark`,`sky`,`all`,`last`].includes(e)),e===`join`&&s3.style.setProperty(`--tall`,`${c3(`band`).offsetHeight}px`),e===`end`&&(s.say(`The road is yours.`,``,2.9),setTimeout(()=>{c.mode===`end`&&s3.classList.add(`there`)},3400))},d(),c.tick(1e-4),await i.pipe.prepare([i.scene],i.camera),clearInterval(o);let A=c.lens,j=M([186,420,12.1],[186,0,12],46),ee=M([150,2.4,6],[170,3,4],44);i.signs.group.visible=!0;for(let[e,n]of[j,ee,te(c.aspect)].entries()){c.rig.apply(i.camera,n,c.aspect,0),A.trail=+!e,A.blur=e?.006:0;for(let t=0;t<2;t++)i.draw(A,e+t*.02);t.got(a=Math.max(a,.9)+.02),await u3()}i.signs.group.visible=!1,A.trail=0,await Promise.race([Promise.all([`chaos`,`toot-truck`,`tweet`,`hall`,`idle`].map(e=>r.ready(e))),(e=>new Promise(t=>setTimeout(t,e)))(6e3)]);let N=M([116.42,6.66,1.25],[118.245,6.66,1.25],38);c.arrive(N,0),c.tick(1e-4),s3.className=`live`,s.mode(`idle`),d(),c.tick(1e-4),by(c3(`count`).getContext(`2d`),`120`);{let e=c.project(118.245,6.885,1.25),r=c.project(118.245,6.435,1.25),i=n.clientHeight;await t.done(Math.abs(e.y-r.y)/2*i,(e.x+r.x)/4*innerWidth,-(e.y+r.y)/4*i,c.calm)}c.arrive(N,3.4),addEventListener(`resize`,d);let ne=0,re=0,ie=0,ae=.8,oe=!1,se=e=>{if(oe||e>1.5||document.hidden||(ne+=Math.min(e,.3),++re<50&&(re<6||ne<1.6)))return;let t=ne/re;ne=re=0,ie&&t>ie*.94?(oe=!0,u=Math.min(1,u/ae),d()):t>1/47&&u>.42?(ie=t,ae=Math.min(.8,Math.max(.55,Math.sqrt(.017/t))),u*=ae,d()):ie=0},ce={show:c,city:i,sound:r,hud:s,quality:e,hold:!1,get share(){return u}};Object.assign(window,{site:ce});let P=d3(),le=0,ue=``,de=()=>{let e=d3(),t=e-P;if(P=e,requestAnimationFrame(de),ce.hold)return;se(t);let r=Math.min(t,.1),a=1-Math.exp(-r*4),o=c.rig;if(o.px+=((w.on?w.x:0)-o.px)*a,o.py+=((w.on?w.y:0)-o.py)*a,w.on&&!l&&(le+=r)>.06){le=0;let e=c.inStreet?Ty(i,w.x,w.y,.004):void 0,t=C()?`crosshair`:e||c.mode===`idle`?`pointer`:`default`;t!==ue&&(n.style.cursor=ue=t),document.querySelector(`.plate:hover, .plate:focus-visible`)||(c.over=e?.member)}c.tick(r),s.beat(c.jam.hit)};requestAnimationFrame(de),n.addEventListener(`webglcontextlost`,()=>{s3.className=`plain`})})().catch(e=>{console.error(e),s3.className=`plain`});