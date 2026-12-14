(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,N=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,Fe=2400,Ie=2401,L=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,R(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(ct(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(rt=e);let t=rt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*it}function xt(e){return e*at}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var kt={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:st,euclideanModulo:ct,mapLinear:lt,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Ot,denormalize:Dt},At=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mt.copy(this).projectOnVector(e),this.sub(Mt)}reflect(e){return this.sub(Mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mt=new B,Nt=new jt,Pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ft.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ft.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ft=new Pt,It=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=qe(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new B,Yt=class r extends tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=ot(),this.name=``,this.source=new Gt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nn.setFromMatrixColumn(e,0).length(),i=1/nn.setFromMatrixColumn(e,1).length(),a=1/nn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(an,e,on)}lookAt(e,t,n){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),sn.crossVectors(n,ln),sn.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),sn.crossVectors(n,ln)),sn.normalize(),cn.crossVectors(ln,sn),r[0]=sn.x,r[4]=cn.x,r[8]=ln.x,r[1]=sn.y,r[5]=cn.y,r[9]=ln.y,r[2]=sn.z,r[6]=cn.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nn.set(r[0],r[1],r[2]).length(),o=nn.set(r[4],r[5],r[6]).length(),s=nn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rn.copy(this);let c=1/a,l=1/o,u=1/s;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nn=new B,rn=new tn,an=new B(0,0,0),on=new B(1,1,1),sn=new B,cn=new B,ln=new B,un=new tn,dn=new jt,fn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return un.makeRotationFromQuaternion(e),this.setFromRotationMatrix(un,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dn.setFromEuler(this),this.setFromQuaternion(dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER=`XYZ`;var pn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mn=0,hn=new B,gn=new jt,_n=new tn,vn=new B,yn=new B,bn=new B,xn=new jt,Sn=new B(1,0,0),Cn=new B(0,1,0),wn=new B(0,0,1),Tn={type:`added`},En={type:`removed`},Dn={type:`childadded`,child:null},On={type:`childremoved`,child:null},kn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mn++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new fn,r=new jt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tn},normalMatrix:{value:new Pt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(Sn,e)}rotateY(e){return this.rotateOnAxis(Cn,e)}rotateZ(e){return this.rotateOnAxis(wn,e)}translateOnAxis(e,t){return hn.copy(e).applyQuaternion(this.quaternion),this.position.add(hn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sn,e)}translateY(e){return this.translateOnAxis(Cn,e)}translateZ(e){return this.translateOnAxis(wn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vn.copy(e):vn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(yn,vn,this.up):_n.lookAt(vn,yn,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),gn.setFromRotationMatrix(_n),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,e,bn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,xn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kn.DEFAULT_UP=new B(0,1,0),kn.DEFAULT_MATRIX_AUTO_UPDATE=!0,kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends kn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},jn={type:`move`},Mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Pn={h:0,s:0,l:0},Fn={h:0,s:0,l:0};function In(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=In(i,r,e+1/3),this.g=In(i,r,e),this.b=In(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=Nn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return zt.workingToColorSpace(Ln.copy(this),e),Math.round(st(Ln.r*255,0,255))*65536+Math.round(st(Ln.g*255,0,255))*256+Math.round(st(Ln.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,i=Ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Re){zt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Fn);let n=dt(Pn.h,Fn.h,t),r=dt(Pn.s,Fn.s,t),i=dt(Pn.l,Fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new V;V.NAMES=Nn;var Rn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zn=class extends kn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new B,Xn=new Xt,Zn=new Xt,Qn=new Xt,$n=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bn.subVectors(r,t),Vn.subVectors(n,t),Hn.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(Vn),s=Bn.dot(Hn),c=Vn.dot(Vn),l=Vn.dot(Hn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)!==null&&Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Un)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Un.x),s.addScaledVector(a,Un.y),s.addScaledVector(o,Un.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xn.setScalar(0),Zn.setScalar(0),Qn.setScalar(0),Xn.fromBufferAttribute(e,t),Zn.fromBufferAttribute(e,n),Qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xn,i.x),a.addScaledVector(Zn,i.y),a.addScaledVector(Qn,i.z),a}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),Vn.subVectors(e,t),Bn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wn.subVectors(r,n),Gn.subVectors(i,n),qn.subVectors(e,n);let s=Wn.dot(qn),c=Gn.dot(qn);if(s<=0&&c<=0)return t.copy(n);Jn.subVectors(e,r);let l=Wn.dot(Jn),u=Gn.dot(Jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wn,a);Yn.subVectors(e,i);let f=Wn.dot(Yn),p=Gn.dot(Yn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wn,a).addScaledVector(Gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},er=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nr):nr.fromBufferAttribute(r,t),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),dr.subVectors(this.max,ur),ir.subVectors(e.a,ur),ar.subVectors(e.b,ur),or.subVectors(e.c,ur),sr.subVectors(ar,ir),cr.subVectors(or,ar),lr.subVectors(ir,or);let t=[0,-sr.z,sr.y,0,-cr.z,cr.y,0,-lr.z,lr.y,sr.z,0,-sr.x,cr.z,0,-cr.x,lr.z,0,-lr.x,-sr.y,sr.x,0,-cr.y,cr.x,0,-lr.y,lr.x,0];return!mr(t,ir,ar,or,dr)||(t=[1,0,0,0,1,0,0,0,1],!mr(t,ir,ar,or,dr))?!1:(fr.crossVectors(sr,cr),t=[fr.x,fr.y,fr.z],mr(t,ir,ar,or,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new B,new B,new B,new B,new B,new B,new B,new B],nr=new B,rr=new er,ir=new B,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new B,dr=new B,fr=new B,pr=new B;function mr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pr.fromArray(e,a);let o=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),s=t.dot(pr),c=n.dot(pr),l=r.dot(pr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hr=new B,gr=new At,_r=0,vr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_r++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.round(e*t)}},yr=class extends vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},br=class extends vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xr=class extends vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sr=new er,Cr=new B,wr=new B,Tr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=0,Dr=new tn,Or=new kn,kr=new B,Ar=new er,jr=new er,Mr=new B,Nr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?br:yr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Pt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dr.makeRotationFromQuaternion(e),this.applyMatrix4(Dr),this}rotateX(e){return Dr.makeRotationX(e),this.applyMatrix4(Dr),this}rotateY(e){return Dr.makeRotationY(e),this.applyMatrix4(Dr),this}rotateZ(e){return Dr.makeRotationZ(e),this.applyMatrix4(Dr),this}translate(e,t,n){return Dr.makeTranslation(e,t,n),this.applyMatrix4(Dr),this}scale(e,t,n){return Dr.makeScale(e,t,n),this.applyMatrix4(Dr),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ar.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(this.boundingBox.min,Ar.min),this.boundingBox.expandByPoint(Mr),Mr.addVectors(this.boundingBox.max,Ar.max),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(Ar.min),this.boundingBox.expandByPoint(Ar.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(Ar.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Mr.addVectors(Ar.min,jr.min),Ar.expandByPoint(Mr),Mr.addVectors(Ar.max,jr.max),Ar.expandByPoint(Mr)):(Ar.expandByPoint(jr.min),Ar.expandByPoint(jr.max))}Ar.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Mr.fromBufferAttribute(a,t),o&&(kr.fromBufferAttribute(e,t),Mr.add(kr)),r=Math.max(r,n.distanceToSquared(Mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new At,p=new At,m=new At,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mr.fromBufferAttribute(e,t),Mr.normalize(),e.setXYZ(t,Mr.x,Mr.y,Mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ir=new B,Lr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Et(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix4(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyNormalMatrix(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.transformDirection(e),this.setXYZ(t,Ir.x,Ir.y,Ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.round(e*t)}},Rr=new B,zr=new B,Br=new Pt,Vr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rr.subVectors(n,t).cross(zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Rr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Br.getNormalMatrix(e),r=this.coplanarPoint(Rr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hr=0,Ur=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new At().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends Ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,Kr=new B,qr=new B,Jr=new B,Yr=new At,Xr=new At,Zr=new tn,Qr=new B,$r=new B,ei=new B,ti=new At,ni=new At,ri=new At,ii=class extends kn{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type=`Sprite`,Gr===void 0){Gr=new Nr;let e=new Pr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute(`position`,new Lr(e,3,0,!1)),Gr.setAttribute(`uv`,new Lr(e,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new At(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),qr.setFromMatrixScale(this.matrixWorld),Zr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ai(Qr.set(-.5,-.5,0),Jr,a,qr,r,i),ai($r.set(.5,-.5,0),Jr,a,qr,r,i),ai(ei.set(.5,.5,0),Jr,a,qr,r,i),ti.set(0,0),ni.set(1,0),ri.set(1,1);let o=e.ray.intersectTriangle(Qr,$r,ei,!1,Kr);if(o===null&&(ai($r.set(-.5,.5,0),Jr,a,qr,r,i),ni.set(0,1),o=e.ray.intersectTriangle(Qr,ei,$r,!1,Kr),o===null))return;let s=e.ray.origin.distanceTo(Kr);s<e.near||s>e.far||t.push({distance:s,point:Kr.clone(),uv:$n.getInterpolation(Kr,Qr,$r,ei,ti,ni,ri,new At),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ai(e,t,n,r,i,a){Yr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Xr.copy(Yr):(Xr.x=a*Yr.x-i*Yr.y,Xr.y=i*Yr.x+a*Yr.y),e.copy(t),e.x+=Xr.x,e.y+=Xr.y,e.applyMatrix4(Zr)}var oi=new B,si=new B,ci=new B,li=new B,ui=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){si.copy(e).add(t).multiplyScalar(.5),ci.copy(t).sub(e).normalize(),li.copy(this.origin).sub(si);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ci),o=li.dot(this.direction),s=-li.dot(ci),c=li.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(si).addScaledVector(ci,d),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=O-M*A,ae=k-N*A,oe=ee-M*te,se=j-N*te,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=new tn,pi=new ui,mi=new Tr,hi=new B,gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=class extends kn{constructor(e=new Nr,t=new di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yi.fromBufferAttribute(s,e),a?bi.addScaledVector(yi,r):bi.addScaledVector(yi.sub(t),r))}t.add(bi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mi.copy(n.boundingSphere),mi.applyMatrix4(i),pi.copy(e.ray).recast(e.near),mi.containsPoint(pi.origin)===!1&&(pi.intersectSphere(mi,hi)===null||pi.origin.distanceToSquared(hi)>(e.far-e.near)**2)||(fi.copy(i).invert(),pi.copy(e.ray).applyMatrix4(fi),(n.boundingBox===null||pi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Si.copy(s),Si.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Si);return l<n.near||l>n.far?null:{distance:l,point:Si.clone(),object:e}}function Ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gi),e.getVertexPosition(c,_i),e.getVertexPosition(l,vi);let u=wi(e,t,n,r,gi,_i,vi,xi);if(u){let e=new B;$n.getBarycoord(xi,gi,_i,vi,e),i&&(u.uv=$n.getInterpolatedAttribute(i,s,c,l,e,new At)),a&&(u.uv1=$n.getInterpolatedAttribute(a,s,c,l,e,new At)),o&&(u.normal=$n.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};$n.getNormal(gi,_i,vi,t.normal),u.face=t,u.barycoord=e}return u}var Ei=class extends Yt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=class extends vr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oi=new tn,ki=new tn,Ai=[],ji=new er,Mi=new tn,Ni=new Ci,Pi=new Tr,Fi=class extends Ci{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),ji.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(ji)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),Pi.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(Pi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pi.copy(this.boundingSphere),Pi.applyMatrix4(n),e.ray.intersectsSphere(Pi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Oi),ki.multiplyMatrices(n,Oi),Ni.matrixWorld=ki,Ni.raycast(e,Ai);for(let e=0,n=Ai.length;e<n;e++){let n=Ai[e];n.instanceId=i,n.object=this,t.push(n)}Ai.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ii=new Tr,Li=new At(.5,.5),Ri=new B,zi=class{constructor(e=new Vr,t=new Vr,n=new Vr,r=new Vr,i=new Vr,a=new Vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476+Li.distanceTo(e.center),Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ri.x=r.normal.x>0?e.max.x:e.min.x,Ri.y=r.normal.y>0?e.max.y:e.min.y,Ri.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ri)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bi=new tn,Vi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Bi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new zi),n[e].setFromProjectionMatrix(Bi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Hi=class extends Ur{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ui=new B,Wi=new B,Gi=new tn,Ki=new ui,qi=new Tr,Ji=new B,Yi=new B,Xi=class extends kn{constructor(e=new Nr,t=new Hi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ui.fromBufferAttribute(t,e-1),Wi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ui.distanceTo(Wi);e.setAttribute(`lineDistance`,new xr(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qi.copy(n.boundingSphere),qi.applyMatrix4(r),qi.radius+=i,e.ray.intersectsSphere(qi)===!1)return;Gi.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Gi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Zi(this,e,Ki,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Zi(this,e,Ki,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Zi(this,e,Ki,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Zi(this,e,Ki,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Zi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ui.fromBufferAttribute(s,i),Wi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ui,Wi,Ji,Yi)>r)return;Ji.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ji);if(!(c<t.near||c>t.far))return{distance:c,point:Yi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Qi=new B,$i=new B,ea=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Qi.fromBufferAttribute(t,e),$i.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Qi.distanceTo($i);e.setAttribute(`lineDistance`,new xr(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ta=class extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na=new tn,ra=new ui,ia=new Tr,aa=new B,oa=class extends kn{constructor(e=new Nr,t=new ta){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=i,e.ray.intersectsSphere(ia)===!1)return;na.copy(r).invert(),ra.copy(e.ray).applyMatrix4(na);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);aa.fromBufferAttribute(l,n),sa(aa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)aa.fromBufferAttribute(l,a),sa(aa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sa(e,t,n,r,i,a,o){let s=ra.distanceSqToPoint(e);if(s<n){let n=new B;ra.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Yt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends ua{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pa=class e extends Nr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ma=class e extends Nr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new At;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xr(a,3)),this.setAttribute(`normal`,new xr(o,3)),this.setAttribute(`uv`,new xr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ha=class e extends Nr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new xr(u,3)),this.setAttribute(`normal`,new xr(d,3)),this.setAttribute(`uv`,new xr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new At,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=new B,_a=new B,va=new B,ya=new $n,ba=class extends Nr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(it*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=ya;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),ya.getNormal(va),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=ya[c[e]],o=ya[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(va.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:va.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ga.fromBufferAttribute(a,t),_a.fromBufferAttribute(a,n),d.push(ga.x,ga.y,ga.z),d.push(_a.x,_a.y,_a.z)}this.setAttribute(`position`,new xr(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},xa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new At:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new tn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(st(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(st(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ca=new B,wa=new B,Ta=new Sa,Ea=new Sa,Da=new Sa,Oa=class extends xa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(wa.subVectors(r[0],r[1]).add(r[0]),c=wa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ca.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ca),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ta.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Da.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ta.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Da.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ta.calc(s),Ea.calc(s),Da.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ka=class e extends Nr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Aa=class e extends Nr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new At;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new xr(s,3)),this.setAttribute(`normal`,new xr(c,3)),this.setAttribute(`uv`,new xr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ja=class e extends Nr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xr(p,3)),this.setAttribute(`normal`,new xr(m,3)),this.setAttribute(`uv`,new xr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ma=class e extends Nr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xr(c,3)),this.setAttribute(`normal`,new xr(l,3)),this.setAttribute(`uv`,new xr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Na(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Fa(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Fa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Pa(e){let t={};for(let n=0;n<e.length;n++){let r=Na(e[n]);for(let e in r)t[e]=r[e]}return t}function Fa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ia(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function La(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var Ra={clone:Na,merge:Pa},za=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ba=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Va=class extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=za,this.fragmentShader=Ba,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Ia(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new At().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Va{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ua=class extends Ur{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new V(0xffffff),this.specular=new V(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function qa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ja=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ya=class extends Ja{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Xa=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Za=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Ja{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=to(n,t,g,y,r);i[p]=$a(x,o,_,b,m)}return i}};function $a(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function to(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=$a(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var no=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),qa(e.settings)&&(n.settings={inTangents:Ka(e.settings.inTangents,Array),outTangents:Ka(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qa(this.settings)&&(ro(this.settings.inTangents,e),ro(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qa(this.settings)&&(io(this.settings.inTangents,e),io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ro(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}no.prototype.ValueTypeName=``,no.prototype.TimeBufferType=Float32Array,no.prototype.ValueBufferType=Float32Array,no.prototype.DefaultInterpolation=Ne;var ao=class extends no{constructor(e,t,n){super(e,t,n)}};ao.prototype.ValueTypeName=`bool`,ao.prototype.ValueBufferType=Array,ao.prototype.DefaultInterpolation=Me,ao.prototype.InterpolantFactoryMethodLinear=void 0,ao.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};oo.prototype.ValueTypeName=`color`;var so=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName=`number`;var co=class extends Ja{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},lo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName=`quaternion`,lo.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends no{constructor(e,t,n){super(e,t,n)}};uo.prototype.ValueTypeName=`string`,uo.prototype.ValueBufferType=Array,uo.prototype.DefaultInterpolation=Me,uo.prototype.InterpolantFactoryMethodLinear=void 0,uo.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends no{constructor(e,t,n,r){super(e,t,n,r)}};fo.prototype.ValueTypeName=`vector`;var po=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mo=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ho=new tn,go=new B,_o=new B,vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;go.setFromMatrixPosition(e.matrixWorld),t.position.copy(go),_o.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_o),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yo=new B,bo=new jt,xo=new B,So=class extends kn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yo,bo,xo),xo.x===1&&xo.y===1&&xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,bo,xo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yo,bo,xo),xo.x===1&&xo.y===1&&xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,bo,xo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Co=new B,wo=new At,To=new At,Eo=class extends So{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Co.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Co.x,Co.y).multiplyScalar(-e/Co.z),Co.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Co.x,Co.y).multiplyScalar(-e/Co.z)}getViewSize(e,t){return this.getViewBounds(e,wo,To),t.subVectors(To,wo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Do=class extends So{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oo=class extends vo{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Oo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ao=-90,jo=1,Mo=class extends kn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Eo(Ao,jo,e,t);r.layers=this.layers,this.add(r);let i=new Eo(Ao,jo,e,t);i.layers=this.layers,this.add(i);let a=new Eo(Ao,jo,e,t);a.layers=this.layers,this.add(a);let o=new Eo(Ao,jo,e,t);o.layers=this.layers,this.add(o);let s=new Eo(Ao,jo,e,t);s.layers=this.layers,this.add(s);let c=new Eo(Ao,jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},No=class extends Eo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Po=`\\[\\]\\.:\\/`,Fo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Io=`[^\\[\\]\\.:\\/]`,Lo=`[^`+Po.replace(`\\.`,``)+`]`,Ro=`((?:WC+[\\/:])*)`.replace(`WC`,Io),zo=`(WCOD+)?`.replace(`WCOD`,Lo),Bo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Io),Vo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Io),Ho=RegExp(`^`+Ro+zo+Bo+Vo+`$`),Uo=[`material`,`materials`,`bones`,`map`],Wo=class{constructor(e,t,n){let r=n||Go.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Go=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fo,``)}static parseTrackName(e){let t=Ho.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Uo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Go.Composite=Wo,Go.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Go.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Go.prototype.GetterByBindingType=[Go.prototype._getValue_direct,Go.prototype._getValue_array,Go.prototype._getValue_arrayElement,Go.prototype._getValue_toArray],Go.prototype.SetterByBindingTypeAndVersioning=[[Go.prototype._setValue_direct,Go.prototype._setValue_direct_setNeedsUpdate,Go.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_array,Go.prototype._setValue_array_setNeedsUpdate,Go.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_arrayElement,Go.prototype._setValue_arrayElement_setNeedsUpdate,Go.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Go.prototype._setValue_fromArray,Go.prototype._setValue_fromArray_setNeedsUpdate,Go.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ko=new tn,qo=class{constructor(e,t,n=0,r=1/0){this.ray=new ui(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ko.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ko),this}intersectObject(e,t=!0,n=[]){return Yo(e,this,n,t),n.sort(Jo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Yo(e[r],this,n,t);return n.sort(Jo),n}};function Jo(e,t){return e.distance-t.distance}function Yo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Yo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Xo(e,t,n,r){let i=Zo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Qo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function $o(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var es={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},H={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},ts={basic:{uniforms:Pa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:es.meshbasic_vert,fragmentShader:es.meshbasic_frag},lambert:{uniforms:Pa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:es.meshlambert_vert,fragmentShader:es.meshlambert_frag},phong:{uniforms:Pa([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:es.meshphong_vert,fragmentShader:es.meshphong_frag},standard:{uniforms:Pa([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:es.meshphysical_vert,fragmentShader:es.meshphysical_frag},toon:{uniforms:Pa([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new V(0)}}]),vertexShader:es.meshtoon_vert,fragmentShader:es.meshtoon_frag},matcap:{uniforms:Pa([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:es.meshmatcap_vert,fragmentShader:es.meshmatcap_frag},points:{uniforms:Pa([H.points,H.fog]),vertexShader:es.points_vert,fragmentShader:es.points_frag},dashed:{uniforms:Pa([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:es.linedashed_vert,fragmentShader:es.linedashed_frag},depth:{uniforms:Pa([H.common,H.displacementmap]),vertexShader:es.depth_vert,fragmentShader:es.depth_frag},normal:{uniforms:Pa([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:es.meshnormal_vert,fragmentShader:es.meshnormal_frag},sprite:{uniforms:Pa([H.sprite,H.fog]),vertexShader:es.sprite_vert,fragmentShader:es.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:es.background_vert,fragmentShader:es.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:es.backgroundCube_vert,fragmentShader:es.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:es.cube_vert,fragmentShader:es.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:es.equirect_vert,fragmentShader:es.equirect_frag},distance:{uniforms:Pa([H.common,H.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:es.distance_vert,fragmentShader:es.distance_frag},shadow:{uniforms:Pa([H.lights,H.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:es.shadow_vert,fragmentShader:es.shadow_frag}};ts.physical={uniforms:Pa([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:es.meshphysical_vert,fragmentShader:es.meshphysical_frag};var ns={r:0,b:0,g:0},rs=new tn,is=new Pt;is.set(-1,0,0,0,1,0,0,0,1);function as(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ci(new pa(1,1,1),new Va({name:`BackgroundCubeMaterial`,uniforms:Na(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(is),l.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ci(new ka(2,2),new Va({name:`BackgroundMaterial`,uniforms:Na(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ns,La(e)),n.buffers.color.setClear(ns.r,ns.g,ns.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function os(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ss(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ls(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Vr,s=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var us=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ca(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pa(5,5,5),i=new Va({name:`CubemapFromEquirect`,uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ci(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Mo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ds=256,fs=3,ps=20,ms=256,hs=16,gs=3,_s=new B,vs=new V,ys=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new Ci(new pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_s}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vs));let h=new Mo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Es(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ts(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ds,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ds:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bs(e,!1,!1),n=Math.log2(e)-fs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Es()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ts()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ss(),this._integrationMaterial=Cs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ws());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bs(e,t,n){return new us(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ze,depthBuffer:n})}function xs(e,t,n){return new Va({name:e,uniforms:t,vertexShader:es.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ss(){return xs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ms}u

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
	`)}function Cs(){return xs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hs}},`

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
	`)}function ws(){return xs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ps}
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
	`)}function Ts(){return xs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Es(){return xs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ds(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new us(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Os(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ks(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?br:yr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function As(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function js(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ms(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new $t(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new At(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ns(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ps={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fs(e,t,n,r,i,a){let o=new Qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Nr;u.setAttribute(`position`,new xr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xr([0,2,0,0,2,0],2));let d=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ci(u,d),p=new Do(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ua(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ps[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Is=new Yt,Ls=new ua(1,1),Rs=new da(1),zs=new $t,Bs=new en,Vs=new ca,Hs=[],Us=[],Ws=new Float32Array(16),Gs=new Float32Array(9),Ks=new Float32Array(4);function qs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hs[i];if(a===void 0&&(a=new Float32Array(i),Hs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Js(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ys(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xs(e,t){let n=Us[t];n===void 0&&(n=new Int32Array(t),Us[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2fv(this.addr,t),Ys(n,t)}}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Js(n,t))return;e.uniform3fv(this.addr,t),Ys(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4fv(this.addr,t),Ys(n,t)}}function tc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Ks.set(r),e.uniformMatrix2fv(this.addr,!1,Ks),Ys(n,r)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Gs.set(r),e.uniformMatrix3fv(this.addr,!1,Gs),Ys(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Js(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ys(n,t)}else{if(Js(n,r))return;Ws.set(r),e.uniformMatrix4fv(this.addr,!1,Ws),Ys(n,r)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2iv(this.addr,t),Ys(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3iv(this.addr,t),Ys(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4iv(this.addr,t),Ys(n,t)}}function cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Js(n,t))return;e.uniform2uiv(this.addr,t),Ys(n,t)}}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Js(n,t))return;e.uniform3uiv(this.addr,t),Ys(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Js(n,t))return;e.uniform4uiv(this.addr,t),Ys(n,t)}}function fc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fc(Ls):Is,n.setTexture2D(t||a,i)}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bs,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fc(Rs):Vs,n.setTextureCube(t||a,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zs,i)}function _c(e){switch(e){case 5126:return Zs;case 35664:return Qs;case 35665:return $s;case 35666:return ec;case 35674:return tc;case 35675:return nc;case 35676:return rc;case 5124:case 35670:return ic;case 35667:case 35671:return ac;case 35668:case 35672:return oc;case 35669:case 35673:return sc;case 5125:return cc;case 36294:return lc;case 36295:return uc;case 36296:return dc;case 35678:case 36198:case 36298:case 36306:case 35682:return pc;case 35679:case 36299:case 36307:return mc;case 35680:case 36300:case 36308:case 36293:return hc;case 36289:case 36303:case 36311:case 36292:return gc}}function vc(e,t){e.uniform1fv(this.addr,t)}function yc(e,t){let n=qs(t,this.size,2);e.uniform2fv(this.addr,n)}function bc(e,t){let n=qs(t,this.size,3);e.uniform3fv(this.addr,n)}function xc(e,t){let n=qs(t,this.size,4);e.uniform4fv(this.addr,n)}function Sc(e,t){let n=qs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cc(e,t){let n=qs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wc(e,t){let n=qs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tc(e,t){e.uniform1iv(this.addr,t)}function Ec(e,t){e.uniform2iv(this.addr,t)}function Dc(e,t){e.uniform3iv(this.addr,t)}function Oc(e,t){e.uniform4iv(this.addr,t)}function kc(e,t){e.uniform1uiv(this.addr,t)}function Ac(e,t){e.uniform2uiv(this.addr,t)}function jc(e,t){e.uniform3uiv(this.addr,t)}function Mc(e,t){e.uniform4uiv(this.addr,t)}function Nc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fc(Ls):Is;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bs,a[e])}function Fc(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fc(Rs):Vs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ic(e,t,n){let r=this.cache,i=t.length,a=Xs(n,i);Js(r,a)||(e.uniform1iv(this.addr,a),Ys(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zs,a[e])}function Lc(e){switch(e){case 5126:return vc;case 35664:return yc;case 35665:return bc;case 35666:return xc;case 35674:return Sc;case 35675:return Cc;case 35676:return wc;case 5124:case 35670:return Tc;case 35667:case 35671:return Ec;case 35668:case 35672:return Dc;case 35669:case 35673:return Oc;case 5125:return kc;case 36294:return Ac;case 36295:return jc;case 36296:return Mc;case 35678:case 36198:case 36298:case 36306:case 35682:return Nc;case 35679:case 36299:case 36307:return Pc;case 35680:case 36300:case 36308:case 36293:return Fc;case 36289:case 36303:case 36311:case 36292:return Ic}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_c(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lc(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Hc(e,t){e.seq.push(t),e.map[t.id]=t}function Uc(e,t,n){let r=e.name,i=r.length;for(Vc.lastIndex=0;;){let a=Vc.exec(r),o=Vc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hc(n,l===void 0?new Rc(s,e,t):new zc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bc(s),Hc(n,e)),n=e}}}var Wc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Uc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Kc=37297,qc=0;function Jc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yc=new Pt;function Xc(e){zt._getMatrix(Yc,zt.workingColorSpace,e);let t=`mat3( ${Yc.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Jc(e.getShaderSource(t),r)}return i}function Qc(e,t){let n=Xc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $c={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function el(e,t){let n=$c[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var tl=new B;function nl(){return zt.getLuminanceCoefficients(tl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tl.x.toFixed(4)}, ${tl.y.toFixed(4)}, ${tl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function rl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ol).join(`
`)}function il(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function al(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ol(e){return e!==``}function sl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ll=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(e){return e.replace(ll,dl)}function dl(e,t){let n=es[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ul(n)}var fl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pl(e){return e.replace(fl,ml)}function ml(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var gl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _l(e){return gl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vl={302:`ENVMAP_MODE_REFRACTION`};function yl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bl[e.combine]||`ENVMAP_BLENDING_NONE`}function Sl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_l(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yl(n),d=xl(n),f=rl(n),p=il(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`),g.length>0&&(g+=`
`)):(h=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ol).join(`
`),g=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:es.tonemapping_pars_fragment,n.toneMapping===0?``:el(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,es.colorspace_pars_fragment,Qc(`linearToOutputTexel`,n.outputColorSpace),nl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ol).join(`
`)),o=ul(o),o=sl(o,n),o=cl(o,n),s=ul(s),s=sl(s,n),s=cl(s,n),o=pl(o),s=pl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gc(i,i.VERTEX_SHADER,v),x=Gc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zc(i,b,`vertex`),n=Zc(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Wc(i,m),w=al(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Kc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cl=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=Cl++,this.code=e,this.usedTimes=0}};function El(e){return e===1030||e===37490||e===36285}function Dl(e,t,n,r,i,a){let o=new pn,s=new wl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ts[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&El(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ts[t];n=Ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Sl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ol(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function kl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||kl),r.length>1&&r.sort(t||Al),i.length>1&&i.sort(t||Al)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ml(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new jl,e.set(t,[i])):n>=r.length?(i=new jl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Pl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fl=0;function Il(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ll(e){let t=new Nl,n=Pl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new tn,o=new tn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Il);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Rl(e){let t=new Ll(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Rl(e),t.set(n,[a])):r>=i.length?(a=new Rl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vl=`uniform sampler2D shadow_pass;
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
}`,Hl=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ul=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wl=new tn,Gl=new B,Kl=new B;function ql(e,t,n){let i=new zi,a=new At,s=new At,c=new Xt,l=new Wa,u=new Ga,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Bl,fragmentShader:Vl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Nr;y.setAttribute(`position`,new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ci(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Qt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ua(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new us(a.x),p.map.depthTexture=new da(a.x,m)):(p.map=new Qt(a.x,a.y),p.map.depthTexture=new ua(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Gl),Kl.copy(e.position),Kl.add(Hl[t]),e.up.copy(Ul[t]),e.lookAt(Kl),e.updateMatrixWorld(),n.makeTranslation(-Gl.x,-Gl.y,-Gl.z),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Wl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Jl(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Xt().fromArray(re),oe=new Xt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:ze}}function Yl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new At,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:zt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Oe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),N(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=zt.getPrimaries(zt.workingColorSpace),n=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ke(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Xo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Xo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ae(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ae(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=zt.getPrimaries(zt.workingColorSpace),o=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ke(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);he(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ae(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&De(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(De(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Xl(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ql=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Va({vertexShader:Zl,fragmentShader:Ql,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ci(new ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new $l,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new At,k=null,A=null,ee=new Eo;ee.viewport=new Xt;let j=new Eo;j.viewport=new Xt;let te=[ee,j],M=new No,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ua(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Eo,o.layers.enable(n),o.viewport=new Xt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let F=new Qo;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},tu=new tn,nu=new Pt;nu.set(-1,0,0,0,1,0,0,0,1);function ru(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,La(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function iu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ou=null;function su(){return ou===null&&(ou=new Ei(au,16,16,k,g),ou.name=`DFG_LUT`,ou.minFilter=o,ou.magFilter=o,ou.wrapS=t,ou.wrapT=t,ou.generateMipmaps=!1,ou.needsUpdate=!0),ou}var cu=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Xt,fe=new Xt,pe=null,me=new V(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Xt(0,0,ge,_e),Se=new Xt(0,0,ge,_e),Ce=!1,we=new zi,Te=new Vi,Ee=!1,De=!1,Oe=new tn,ke=new B,Ae=new Xt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),z(`WebGLRenderer: `+e.message),e}function ct(){Fe=new Os(I),Fe.init(),at=new Xl(I,Fe),Ie=new cs(I,Fe,e,at),L=new Jl(I,Fe),Ie.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new js(I),ze=new Ol,Be=new Yl(I,Fe,L,ze,Ie,at,Le),Ve=new Ds(P),He=new $o(I),ot=new os(I,He),Ue=new ks(I,He,Le,ot),Ge=new Ns(I,Ue,He,ot,Le),nt=new Ms(I,Ie,Be),Qe=new ls(ze),Ke=new Dl(P,Ve,Fe,Ie,ot,Qe),qe=new ru(P,ze),Ye=new Ml,Ze=new zl(Fe),tt=new as(P,Ve,L,Ge,x,s),et=new ql(P,Ge,Ie),st=new iu(I,Le,Ie,L),rt=new ss(I,Fe,Le),it=new As(I,Fe,Le),Le.programs=Ke.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=ze,P.renderLists=Ye,P.shadowMap=et,P.state=L,P.info=Le}S!==1009&&(N=new Fs(S,t.width,t.height,o,r,i));let lt=new eu(P,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){lt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),ze.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ke.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function dt(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Le.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),Le.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),ze.remove(e)}function ht(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Ze.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Ee=Qe.init(this.clippingPlanes,De),Ee===!0&&Qe.setGlobalState(this.clippingPlanes,t),re!==null&&et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),j=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Qo;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=N!==null&&(F===null||n)&&N.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),j=Ze.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=Qe.init(this.clippingPlanes,De),k=Ye.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,P.sortObjects)}St(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ye,be),Me=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Me&&tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if(et.render(i,e,t),Ee===!0&&Qe.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Me&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(k,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Me&&tt.render(e),Ct(k,e,t)}F!==null&&ce===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ot.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,re!==null&&re.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(0xffffff,.5),P.clear(),Me&&tt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=je);let r=ze.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=je),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ze.get(r),y=j.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,Be),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=su()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Wc.upload(I,At(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wc.upload(I,At(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ze.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Ft(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $e(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},lu={А:`01110 10001 10001 11111 10001 10001 10001`,Б:`11111 10000 10000 11110 10001 10001 11110`,В:`11110 10001 10001 11110 10001 10001 11110`,Г:`1111 1000 1000 1000 1000 1000 1000`,Ґ:`0001 1111 1000 1000 1000 1000 1000`,Д:`00110 01010 01010 01010 01010 11111 10001`,Е:`1111 1000 1000 1110 1000 1000 1111`,Є:`0111 1000 1000 1110 1000 1000 0111`,Ж:`10101 10101 01110 00100 01110 10101 10101`,З:`11110 00001 00001 01110 00001 00001 11110`,И:`10001 10001 10011 10101 11001 10001 10001`,І:`111 010 010 010 010 010 111`,Ї:`101 000 111 010 010 010 111`,Й:`01110 00000 10001 10011 10101 11001 10001`,К:`10001 10010 10100 11000 10100 10010 10001`,Л:`00111 01001 01001 01001 01001 01001 10001`,М:`10001 11011 10101 10101 10001 10001 10001`,Н:`10001 10001 10001 11111 10001 10001 10001`,О:`01110 10001 10001 10001 10001 10001 01110`,П:`11111 10001 10001 10001 10001 10001 10001`,Р:`11110 10001 10001 11110 10000 10000 10000`,С:`01110 10001 10000 10000 10000 10001 01110`,Т:`11111 00100 00100 00100 00100 00100 00100`,У:`10001 10001 10001 01111 00001 00001 01110`,Ф:`00100 01110 10101 10101 10101 01110 00100`,Х:`10001 10001 01010 00100 01010 10001 10001`,Ц:`10010 10010 10010 10010 10010 11111 00001`,Ч:`10001 10001 10001 01111 00001 00001 00001`,Ш:`10101 10101 10101 10101 10101 10101 11111`,Щ:`101010 101010 101010 101010 101010 111111 000001`,Ь:`1000 1000 1000 1110 1001 1001 1110`,Ю:`100110 101001 101001 111001 101001 101001 100110`,Я:`01111 10001 10001 01111 00101 01001 10001`,0:`01110 10001 10011 10101 11001 10001 01110`,1:`010 110 010 010 010 010 111`,2:`01110 10001 00001 00110 01000 10000 11111`,3:`11110 00001 00001 01110 00001 00001 11110`,4:`00010 00110 01010 10010 11111 00010 00010`,5:`11111 10000 11110 00001 00001 10001 01110`,6:`01110 10000 10000 11110 10001 10001 01110`,7:`11111 00001 00010 00100 00100 00100 00100`,8:`01110 10001 10001 01110 10001 10001 01110`,9:`01110 10001 10001 01111 00001 00001 01110`,$:`00100 01111 10100 01110 00101 11110 00100`,"+":`00000 00100 00100 11111 00100 00100 00000`,"-":`000 000 000 111 000 000 000`,"/":`00001 00001 00010 00100 01000 10000 10000`,"!":`1 1 1 1 1 0 1`,"?":`01110 10001 00001 00110 00100 00000 00100`,".":`0 0 0 0 0 0 1`,",":`00 00 00 00 00 01 10`,":":`0 1 0 0 0 1 0`,"'":`1 1 0 0 0 0 0`," ":`000 000 000 000 000 000 000`},uu=e=>[...e.toUpperCase()].filter(e=>!lu[e]&&e!==`
`);function du(e,t=3,n=`#fff`,r=`#111`){let i=String(e).toUpperCase().split(`
`),a=e=>[...e].reduce((e,t)=>e+(lu[t]??lu[`?`]).split(` `)[0].length+1,-1),o=Math.max(...i.map(a),1),s=i.length*10-3,c=``;i.forEach((e,t)=>{let n=(o-a(e))/2;for(let r of e){let e=(lu[r]??lu[`?`]).split(` `);e.forEach((e,r)=>{for(let i=0;i<e.length;i++)if(e[i]===`1`){let a=1;for(;e[i+a]===`1`;)a++;c+=`M${n+i} ${t*10+r}h${a}v1h-${a}z`,i+=a}}),n+=e[0].length+1}});let l=`stroke="${r}" stroke-width="1.9" stroke-linejoin="miter"`;return`<svg class="px" width="${(o+2)*t}" height="${(s+2)*t}" viewBox="-1 -1 ${o+2} ${s+2}" role="img" aria-label="${String(e).replace(/["<&]/g,``)}"><path d="${c}" fill="${r}" ${l}/><path d="${c}" fill="${n}" shape-rendering="crispEdges"/></svg>`}var fu=null,pu={on:!new URLSearchParams(location.search).has(`mute`)&&localStorage.getItem(`pl_mute`)!==`1`,set(e){this.on=e,localStorage.setItem(`pl_mute`,e?`0`:`1`)},tone(e,t,n=`square`,r=.06,i=0){if(this.on)try{fu??=new AudioContext;let a=fu.createOscillator(),o=fu.createGain(),s=fu.currentTime;a.type=n,a.frequency.setValueAtTime(e,s),i&&a.frequency.exponentialRampToValueAtTime(Math.max(30,e+i),s+t),o.gain.setValueAtTime(r,s),o.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(o).connect(fu.destination),a.start(s),a.stop(s+t)}catch{}},hit(e=!0){this.tone((e?200:110)+Math.random()*50,.07,`triangle`,e?.09:.05,-60)},slash(){this.tone(700,.13,`sawtooth`,.025,-520)},hurt(){this.tone(170,.25,`sawtooth`,.06,-90)},circle(){this.tone(520,.5,`sine`,.06,300)},groan(){this.tone(95,.6,`sawtooth`,.05,-40)},zhit(){this.tone(260,.1,`square`,.04,-150)},eat(){[260,320,280].forEach((e,t)=>setTimeout(()=>this.tone(e,.07,`triangle`,.07),t*90))},thud(){this.tone(150+Math.random()*40,.05,`triangle`,.03,-50)},done(){[523,659,784].forEach((e,t)=>setTimeout(()=>this.tone(e,.16,`triangle`,.06),t*120))},pop(){this.tone(420,.12,`triangle`,.07,-200)},coin(){this.tone(880,.08,`square`,.04),setTimeout(()=>this.tone(1320,.12,`square`,.04),70)},place(){this.tone(140,.2,`triangle`,.09,60)}};function mu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Nr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=hu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=hu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function hu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function gu(e,t,n,r){let i=e/2,a=t/2,o=i-r,s=a-r,c=[],l=[[-i,0,-a],[i,0,-a],[i,0,a],[-i,0,a]],u=[[-o,n,-s],[o,n,-s],[o,n,s],[-o,n,s]],d=(...e)=>e.forEach(e=>c.push(...e));d(u[0],u[2],u[1],u[0],u[3],u[2]);for(let e=0;e<4;e++){let t=(e+1)%4;d(l[e],u[e],u[t],l[e],u[t],l[t])}let f=new Nr;return f.setAttribute(`position`,new xr(c,3)),f.computeVertexNormals(),f}var _u=(e,t)=>{let n=new V(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new vr(i,3)),e},vu=e=>{let t=e.index?e.toNonIndexed():e;return t.deleteAttribute(`uv`),t},yu={top:[0,1,0],bottom:[0,-1,0],right:[1,0,0],left:[-1,0,0],front:[0,0,1],back:[0,0,-1]},bu=new B(0,1,0);function xu(e,t,n,{cell:r=.5,faces:i=Object.keys(yu),skip:a}={}){let o=[];for(let s of i){let i=new B(...yu[s]),c=Math.abs(i.y)>.5,l=c?e:Math.abs(i.x)>.5?n:e,u=c?n:t,d=c||Math.abs(i.z)>.5?new B(1,0,0):new B(0,0,1),f=c?new B(0,0,1):bu,p=Math.abs(i.x)*e/2+Math.abs(i.y)*t/2+Math.abs(i.z)*n/2,m=Math.max(1,Math.round(l/r)),h=Math.max(1,Math.round(u/r));for(let e=0;e<m;e++)for(let t=0;t<h;t++){let n=i.clone().multiplyScalar(p).addScaledVector(d,((e+.5)/m-.5)*l).addScaledVector(f,((t+.5)/h-.5)*u);a?.(n.x,n.y,n.z)||o.push({p:n,n:i,odd:(e+t)%2,cell:Math.min(l/m,u/h)})}}return o}function Su(e,t){let n=new jt().setFromUnitVectors(bu,e.n);return e.n.y<-.5&&n.setFromAxisAngle(new B(1,0,0),Math.PI),t===`diamond`&&n.multiply(new jt().setFromAxisAngle(bu,(e.odd?1:-1)*Math.PI/4)),new tn().compose(e.p,n,new B(e.cell,e.cell,e.cell))}var Cu={stud:gu(.56,.56,.1,.075),diamond:gu(1.12,.2,.09,.07)};function wu(e,t,n,r,i={}){let{style:a=`stud`,studColor:o}=i,s=[_u(vu(new pa(e,t,n)),r)],c=o??new V(r).lerp(new V(0xffffff),.06);for(let r of xu(e,t,n,i))s.push(_u(Cu[a].clone().applyMatrix4(Su(r,a)),c));return mu(s)}var U=(e,t,n,r)=>_u(vu(new pa(e,t,n)),r),W=(e,t,n,r,i=0,a=0,o=0)=>e.applyMatrix4(new tn().compose(new B(t,n,r),new jt().setFromEuler(new fn(i,a,o)),new B(1,1,1))),Tu=mu,Eu=(e={})=>new Ua({vertexColors:!0,shininess:55,specular:3815994,...e}),Du=0xa8592a,Ou=[[0xb4bac4,9278624,0xdfe5ee,4173370],[0xe6edf8,9414344,0xffffff,3107544],[0xffc21a,0xe09000,0xfff0a0,0xc8342c],[5236469,2274520,0xd8ffff,9059040]],ku,Au,ju,Mu,Nu=(e,t=0)=>([ku,Au,ju,Mu]=Ou[t],Iu[e].geo()),Pu=e=>[W(U(.13,e,.13,Du),0,e/2,0),W(U(.16,.22,.16,Mu),0,.13,0),W(U(.16,.05,.16,Au),0,.32,0)],Fu=(e,t,n,r=ku)=>wu(e,t,n,r,{cell:.13}),Iu=[{id:`shovel`,name:`ЛОПАТА`,geo:()=>Tu([...Pu(1.02),W(Fu(.2,.14,.2,Au),0,1.02,0),W(Fu(.46,.46,.13),0,1.3,0),W(U(.46,.08,.09,ju),0,1.56,0)])},{id:`pick`,name:`КИРКА`,geo:()=>Tu([...Pu(1.15),W(Fu(.3,.28,.28,Au),0,1.16,0),W(Fu(.4,.2,.2),.3,1.14,0,0,0,-.28),W(Fu(.34,.15,.15),.6,.99,0,0,0,-.62),W(U(.12,.1,.1,ju),.76,.86,0,0,0,-.75),W(Fu(.4,.2,.2),-.3,1.14,0,0,0,.28),W(Fu(.34,.15,.15),-.6,.99,0,0,0,.62),W(U(.12,.1,.1,ju),-.76,.86,0,0,0,.75)])},{id:`axe`,name:`СОКИРА`,geo:()=>Tu([...Pu(1.15),W(Fu(.28,.3,.24,Au),0,1.06,0),W(Fu(.26,.4,.18),.25,1.05,0),W(Fu(.14,.58,.15),.44,1.02,0),W(U(.06,.66,.08,ju),.54,1.02,0)])},{id:`sword`,name:`МЕЧ`,geo:()=>Tu([W(U(.12,.36,.12,Du),0,.2,0),W(U(.15,.06,.15,Mu),0,.12,0),W(U(.15,.06,.15,Mu),0,.24,0),W(Fu(.2,.12,.2,Au),0,0,0),W(Fu(.52,.13,.22,Au),0,.42,0),W(Fu(.26,.8,.09),0,.88,0),W(U(.05,.8,.05,ju),.15,.88,0),W(U(.05,.8,.05,ju),-.15,.88,0),W(U(.235,.235,.07,ju),0,1.28,0,0,0,Math.PI/4)])}],Lu=[{dpr:2,look:42,lod:66,shade:1},{dpr:1,look:32,lod:44,shade:2},{dpr:.8,look:24,lod:32,shade:3},{dpr:.65,look:16,lod:24,shade:4},{dpr:.5,look:10,lod:16,shade:0}];function Ru(e,t=0){let n=0,r=0,i=0,a=20,o=!1,s={level:t},c=t=>{s.level=t,n=r=i=0,e(Lu[t])};return s.frame=e=>{if(n+=e,r++,n<1.5)return;let t=r/n;n=r=0,s.fps=t,t<42&&s.level<Lu.length-1?(o&&(a=Math.min(600,a*3)),o=!1,c(Math.min(Lu.length-1,s.level+(t<15?2:1)))):t>56&&s.level>0?(i+=1.5,i>=a&&(o=!0,c(s.level-1))):(i=0,t>56&&(o=!1))},s.rest=()=>{n=r=0},s}function zu(e){let t=window.__out=[],n=(e,n,r=``)=>t.push(`${n?`PASS`:`FAIL`} ${e}${n?``:` → `+r}`),r=t=>{for(let n=0;n<t;n+=.02)e.step(.02)},i=e.S,a=()=>{i.hp=100,i.food=100},o=[...e.grid.pieces].filter(e=>e.kind===`grass`);n(`на старті 9 плиток 3×3`,o.length===9&&o.every(e=>e.n===3&&e.cells.length===9)),n(`три інструменти й меч`,e.TOOLS.map(e=>e.id).join()===`shovel,pick,axe,sword`),r(1),n(`гравець стоїть на платформі`,e.pl.ground&&Math.abs(e.pl.pos.y)<.01,e.pl.pos.y);let s=()=>{e.pl.pos.set(0,0,2.2),e.pl.v.set(0,0,0),e.look.yaw=0,e.look.pitch=-.6},c=()=>{e.items.forEach(t=>e.sell(t,null)),r(.4)},l=(t,n)=>{a(),c(),s(),e.nextBlock(t),e.select(e.TOOLS.findIndex(e=>e.id===n)),r(.5),e.press(!0);let i=0;for(;e.block.kind&&i<9;)e.step(.02),i+=.02;return e.press(!1),i};for(let t in e.KINDS)for(let r of e.TOOLS){let i=l(t,r.id),a=e.KINDS[t].tool===r.id;n(`${e.KINDS[t].name}: ${r.name} — ${a?`швидко`:`повільно, але ламає`}`,a?i<1.2:i>3&&i<6,i.toFixed(2))}let u=new Set,d=!0;{let t={},r=6e3;for(let n=0;n<r;n++)e.nextBlock(),t[e.block.kind]=(t[e.block.kind]||0)+1;let i=e.KINDS;n(`руди трапляються рідко, алмаз найрідше й найдорожчий — 120$`,Object.keys(i).filter(e=>i[e].ore).every(e=>Math.abs(t[e]/r-i[e].ore)<.01)&&t.coal>t.gold&&t.gold>t.diamond&&i.diamond.price===120&&Object.values(i).every(e=>e.price<=120),JSON.stringify(t))}for(let t=0;t<30;t++){a(),c(),e.nextBlock(`sand`),e.select(0),s(),r(.5),e.press(!0);for(let t=0;t<600&&e.block.kind;t++)e.step(.02);e.press(!1),u.add(e.items.filter(e=>!e.sold).length),r(1),e.items.some(t=>Math.abs(t.pos.x)>e.HALF||Math.abs(t.pos.z)>e.HALF||t.pos.y<0)&&(d=!1)}n(`розлітається на 1, 2 або 3 кубики`,[...u].sort().join()===`1,2,3`,[...u].join()),n(`кубики не падають із платформи`,d),r(4),n(`з’являється новий блок`,!!e.block.kind),n(`кубики влягаються`,e.items.every(e=>e.still));let f=Object.keys(e.PLATS);n(`плитки від дешевих до дорогих`,f.every((t,n)=>!n||e.PLATS[t].price>e.PLATS[f[n-1]].price)),n(`є плитки 3×3 і 1×1`,e.platPrice(`dirt`,3)===50&&e.platPrice(`dirt`,1)===6);{e.win,i.money=5e3,e.openWin(`plats`);let t=e=>document.querySelector(`#win [data-q="${e}"]`),r=(e,n)=>t(e).querySelector(`[data-d="${n}"]`).click(),a=e=>t(e).querySelector(`.buy`).click(),o=i.inv[`p1:stone`]??0;r(`p1:stone`,10),r(`p1:stone`,1),r(`p1:stone`,1),r(`p1:stone`,-1),a(`p1:stone`),n(`купуєш стільки, скільки вибрав`,(i.inv[`p1:stone`]??0)-o===12&&i.money===4856,i.inv[`p1:stone`]+` `+i.money);for(let e=0;e<12;e++)r(`p3:oak`,10);n(`вибір від 1 до 99`,t(`p3:oak`).querySelector(`.buy`).dataset.b===`p3:oak:99`);let s=i.money;a(`p3:oak`),n(`на 99 грошей не стало — нічого не списано`,i.money===s&&!i.inv[`p3:oak`]),e.closeWin?.(!1),delete i.inv[`p1:stone`],i.bar=i.bar.map(e=>e===`p1:stone`?null:e)}i.money=30,n(`без грошей не купиш`,!e.buy(`p3:dirt:1`)&&i.money===30),i.money=5e3,e.buy(`p3:oak:1`),e.buy(`p1:dirt:10`),n(`куплене лежить в інвентарі`,i.inv[`p3:oak`]===1&&i.inv[`p1:dirt`]===10&&i.money===4810,i.money),a(),e.pl.pos.set(0,0,4),e.pl.v.set(0,0,0),e.look.yaw=Math.PI,e.look.pitch=-.5,i.hold=`p3:oak`,e.select(e.ITEM),e.step(.02),n(`плитка 3×3 стає до краю`,e.spot?.join()===`0,-1,6`,e.spot),e.place(),n(`плитку поставлено й списано`,!i.inv[`p3:oak`]&&e.grid.get(1,-1,7)?.kind===`oak`),e.pl.pos.set(0,0,6),r(.5),n(`по новій плитці можна ходити`,e.pl.ground&&Math.abs(e.pl.pos.y)<.01),i.hold=`p1:dirt`;let p=0;for(let t=0;t<6;t++)e.select(e.ITEM),e.look.yaw=Math.PI,e.look.pitch=-.709,e.step(.02),e.place()&&p++,e.pl.pos.z+=1,e.pl.pos.x=0,r(.1);n(`міст із плиток 1×1`,p===6&&e.grid.get(0,-1,13)?.kind===`dirt`&&e.pl.pos.y>-1,p+` `+e.pl.pos.y),e.pl.pos.set(1.4,0,6),e.look.yaw=Math.PI/2,e.look.pitch=-.9,e.step(.02);let m=e.spot;e.place(),n(`можна ставити й угору`,m?.[1]===0&&e.grid.get(...m)?.kind===`dirt`,m);let h=e.grid.get(...m);e.pickUp(h),n(`рукою можна забрати назад`,!e.grid.get(...m)&&i.inv[`p1:dirt`]===4,i.inv[`p1:dirt`]),n(`стартову плитку не забрати`,o.every(e=>e.base));{let t=i.money;e.buy(`stand`),n(`лавка їжі коштує 750$`,t-i.money===750,t-i.money)}e.pl.pos.set(0,0,4),e.look.yaw=Math.PI,e.look.pitch=-.7,i.hold=`stand`,e.select(e.ITEM),e.step(.02),e.place();let g=[...e.grid.pieces].find(e=>e.kind===`stand`);n(`лавочка їжі стоїть`,!!g&&!i.inv.stand),e.buy(`food:bread`),i.food=30,n(`хліб насичує`,e.eat()&&Math.round(i.food)===75,i.food),g&&e.grid.remove(g),i.money=1e3,n(`дорожче насіння — ситніший плід`,Object.keys(e.SEEDS).every(t=>e.FOOD[t].food===e.SEEDS[t].price)),e.buy(`bed`),e.buy(`seed:corn`),e.pl.pos.set(0,0,2.5),e.look.yaw=-Math.PI/2,e.look.pitch=-.5,i.hold=`bed`,e.select(e.ITEM),e.step(.02),e.place();let _=[...e.grid.pieces].find(e=>e.kind===`bed`);n(`грядка 3×3 стоїть`,_?.cells.length===9&&!i.inv.bed),e.pl.pos.set(3,.8,3),e.pl.v.set(0,0,0),r(.6),n(`грядка заввишки пів блока, на ній можна стояти`,Math.abs(e.pl.pos.y-.5)<.01&&e.pl.ground,e.pl.pos.y),e.use(_),n(`насіння посаджено`,_.seed===`corn`&&!i.inv[`seed:corn`]),a(),r(30),n(`ще росте`,!e.ripe(_)),a(),r(31),n(`доспіло за хвилину`,e.ripe(_)),c(),e.select(1),i.magnet=60,i.magOn=!0,e.use(_);let v=e.items.filter(e=>e.kind===`food:corn`);n(`розлітається 6 плодів`,v.length===6&&!_.seed),r(4),n(`плоди лежать на плитках, магніт їх не продає`,v.every(e=>e.still&&!e.sold&&e.pos.y>.1),v.map(e=>e.pos.y.toFixed(2)+e.still)),v.forEach(t=>e.sell(t,null)),n(`плоди в інвентарі`,i.inv[`food:corn`]===6),i.food=30,e.eat(`corn`),n(`кукурудза дає 40 ситості`,Math.round(i.food)===70,i.food);{e.openWin(`inv`);let t=document.getElementById(`win`).innerHTML;e.closeWin(),n(`врожай можна лише з’їсти, продати — ні`,t.includes(`eat:corn`)&&!t.includes(`ПРОДАТИ`)&&!/sell:|crop:/.test(t),t.length)}i.magnet=0,i.magOn=!1,r(.5),e.pickUp(_),e.give(`bed`,-1);{let t=e=>dispatchEvent(new KeyboardEvent(e?`keydown`:`keyup`,{code:`KeyS`})),i=n=>{let i=[-2,-1,0,1,2].flatMap(t=>[n,n+1,n+2].map(n=>e.grid.add(`stone`,1,t,n,3)));e.grid.update(),a(),e.pl.pos.set(0,0,2),e.pl.v.set(0,0,0),e.look.yaw=0,t(1),r(.45),t(0);let o=e.pl.pos.z;for(let t of i)e.grid.remove(t);return e.grid.update(),o};e.menu(!1);let o=i(1),s=i(2);e.menu(!0),n(`блок — 1 метр, гравець — 2 блоки: у дірку на 1 не пролазить, на 2 — проходить`,e.U===1&&e.LU===2&&e.eye===1.8&&o<2.2&&s>3.2,[o,s]);let c=e.mobs.spawn(0,0,3,1,void 0,0);c.m.updateMatrixWorld(!0);let l=c.body.geometry;l.computeBoundingBox(),n(`зомбі теж 2 блоки заввишки`,l.boundingBox.max.y>1.7&&l.boundingBox.max.y<2.05,l.boundingBox.max.y),e.mobs.remove(c)}a(),c(),s(),e.select(1);for(let t=0;t<3;t++){e.nextBlock(`stone`),r(.5),e.press(!0);for(let t=0;t<600&&e.block.kind;t++)e.step(.02);e.press(!1)}r(1);let y=i.money,b=e.items.length;e.buy(`magnet`),r(4),n(`магніт сам продає кубики`,i.money>=y-100+b*12&&!e.items.length,`${i.money-y} ${e.items.length}`),n(`магніт на 1 хвилину`,i.magnet>54&&i.magnet<57,i.magnet),e.toggleMagnet();let x=i.magnet;r(2),n(`магніт можна зупинити`,i.magnet===x),e.toggleMagnet(),a(),r(30),a(),r(30),n(`магніт закінчується`,i.magnet===0&&!i.magOn),a(),e.pl.pos.set(0,-1,14.2),e.pl.v.set(0,0,0),i.food=40,r(3),n(`випав: −10 здоров'я`,Math.round(i.hp)===90,i.hp),n(`з’явився на найближчому блоці`,Math.abs(e.pl.pos.z-13)<.1&&Math.abs(e.pl.pos.x)<.1&&e.pl.ground,[e.pl.pos.x,e.pl.pos.z]),i.food=0,i.hp=100,r(4),n(`голод забирає здоров’я`,i.hp<100);for(let t of[`x`,`z`])for(let t of[-1,1])e.pl.pos.set(0,0,4),e.pl.v.set(0,0,0);e.openWin(`plats`),n(`магазин плиток відкривається`,document.querySelectorAll(`#win .card`).length===f.length),e.openWin(`general`),n(`магазин речей: 12 столів поки замкнені`,document.querySelectorAll(`#win .card`).length===16&&document.querySelectorAll(`#win .card.lock`).length===12),e.openWin(`inv`),n(`інвентар відкривається`,document.querySelectorAll(`#win .card`).length===Object.keys(i.inv).length),e.closeWin();{let t=e.DAY,o=e.mobs,s=(e,n)=>{i.time=(e-1+n)*t},c=()=>{e.pl.pos.set(0,0,3),e.pl.v.set(0,0,0)};o.on=!0,i.hp=100,i.magnet=0,e.select(3);let l=!0;for(let t=1;t<12;t++)(e.waveSize(t+1)-e.waveSize(t)!==1||e.waveCircles(t+1)<e.waveCircles(t))&&(l=!1);n(`зомбі додається поступово`,l&&e.waveSize(1)===2&&e.waveCircles(1)===1),c(),s(1,.2),r(1),n(`у перший день кіл нема`,!i.circles.length),s(1,.8),r(1),n(`першої ночі зомбі нема`,!o.list.length&&o.dark()>.9),c(),s(2,.1),r(1),n(`на другий день біле коло там, де стоїш`,i.circles.length===1&&i.circles[0].x===0&&i.circles[0].z===3,JSON.stringify(i.circles)),s(2,.8),a(),r(3),n(`того ж дня зомбі ще нема`,!o.list.length),a(),s(3,.3),r(2),n(`удень зомбі нема`,!o.list.length),e.pl.pos.set(0,0,13),a(),s(3,.71);for(let t=0;t<300&&(o.list.length!==2||i.circles.length);t++)a(),e.step(.02);n(`наступної ночі вилазять 2 зомбі, коло зникає`,o.list.length===2&&!i.circles.length,o.list.length+` `+i.circles.length);let u=o.list[0];u.pos.z,a();for(let t=0;t<300&&u.pos.z<10.5;t++)a(),e.step(.02);n(`зомбі йдуть мостом до гравця`,u.pos.z>10&&u.pos.y>-.1,u.pos.z),a();for(let t=0;t<500&&i.hp>95;t++)e.step(.02);n(`зомбі б’ють`,i.hp<=93&&i.hp>60,i.hp),o.clear(),c(),o.spawn(0,0,1.6,1,void 0,0),e.look.yaw=0,e.look.pitch=-.2,e.pl.pos.z=3.8,e.step(.02);let d=0;for(let t=0;t<400&&o.list.length;t++){a();let t=o.list[0];e.look.yaw=Math.atan2(e.pl.pos.x-t.pos.x,e.pl.pos.z-t.pos.z),e.look.pitch=-.25,e.step(.02),e.mob&&!t.dead&&e.strike()&&d++}n(`меч убиває за 3 удари`,!o.list.length&&d===3,d);{o.clear(),o.on=!1,a(),c(),e.pl.pos.set(0,0,5.5),e.pl.v.set(0,0,0),e.look.yaw=Math.PI,e.look.pitch=-.2,e.select(3);let t=(e,t)=>o.spawn(e,0,t,1,void 0,0),i=[[0,7.6],[1.5,7.2],[-1.5,7.2],[0,3.4],[.4,12]].map(([e,n])=>{let r=t(Math.round(e/2),Math.round(n/2));return r.pos.set(e,0,n),r});e.step(.02);let s=i.map(e=>e.hp),l=e.strike();r(.5);let u=i.map((e,t)=>Math.round(s[t]-e.hp));n(`один замах ранить усіх, кого зачепило лезо`,l&&u[0]===34&&u[1]===34&&u[2]===34,u.join()),n(`того, хто ззаду чи далеко, меч не дістає`,u[3]===0&&u[4]===0,u.join()),o.clear();let d=t(1,4),f=[[1,0,3],[1,1,3]].map(t=>e.grid.add(`stone`,1,...t));e.grid.update(),d.pos.set(1,0,4.3),e.pl.pos.set(1,0,2),e.step(.02),e.press(!0),r(.5),e.press(!1),n(`крізь стіну меч не б’є`,d.hp===d.max,d.hp);for(let t of f)e.grid.remove(t);e.grid.update(),o.clear(),e.look.yaw=0,o.on=!0,c()}let f=e.grid.add(`stone`,1,2,0,3);e.grid.update(),e.pl.pos.set(2,1,3),e.pl.v.set(0,0,0),a();let p=o.spawn(-2,0,3.5,1,void 0,0),m=0;for(let t=0;t<400;t++)a(),e.step(.02),m=Math.max(m,p.pos.y);n(`зомбі видирається на плитку`,m>.9,m),e.grid.remove(f),o.clear(),c(),s(4,.1),a(),r(1);let h=i.circles[0],g=[...e.grid.pieces].find(e=>e.cells.some(e=>e[0]===h?.x&&e[1]===-1&&e[2]===h?.z));n(`друга хвиля: 2 кола, 3 зомбі`,i.todo+i.circles.length===2&&i.left+i.circles.reduce((e,t)=>e+t.n,0)===3,JSON.stringify([i.todo,i.circles])),n(`плитку з колом не забрати`,!e.pickUp(g)),o.on=!1,o.clear(),a()}{let t=e.ISLES,o=e.mobs,s=e.alt,u=t=>e.land.get(t.ax,t.ay,t.az),d=t=>{e.pl.pos.set((t.ax+1)*e.LU,t.ay*e.LU,(t.az+3)*e.LU),e.pl.v.set(0,0,0)};o.clear(),o.on=!0,i.time=e.DAY*4.2,i.marked=99,i.todo=0;let f=e=>t.filter(t=>t.tier===e).length;n(`островів: 4 малі, 4 середні, 4 кутові`,f(1)===4&&f(2)===4&&f(3)===4),n(`малі стоять на лінії до кутових`,t.filter(e=>e.tier===1).every(e=>Math.round(Math.abs(e.x))===Math.round(Math.abs(e.z))&&t.some(t=>t.tier===3&&t.sx===e.sx&&t.sz===e.sz))),n(`кожен рівень має креслення всіх 4 інструментів`,[1,2,3].every(e=>new Set(t.filter(t=>t.tier===e).map(e=>e.tool)).size===4)),n(`на кожному острові вівтар і місце стати`,t.every(t=>u(t)?.isle===t&&e.land.get(t.ax+1,t.ay-1,t.az+3)&&!e.land.solid(t.ax+1,t.ay,t.az+3))),n(`острови не злиплися`,t.every(e=>t.every(t=>e===t||Math.hypot(e.x-t.x,e.z-t.z)>e.r+t.r+5))),i.money=99999,n(`без креслення стіл не купиш`,!e.buy(`t_candy`));let p=t.find(e=>e.tier===1&&e.tool===`sword`);d(p),r(.5),n(`на острові можна стояти`,e.pl.ground&&Math.abs(e.pl.pos.y)<.01,e.pl.pos.y),e.use(u(p));let m=[],h=0;a();for(let t=0;t<4e3&&s.cur&&(a(),d(p),e.step(.02),s.cur);t++){let e=o.list.filter(e=>!e.dead&&e.up<=0);s.cur.wave!==h&&(h=s.cur.wave,m[h]=0);for(let t of e)m[h]++,t.hp=1,o.hit(t,!0)}n(`малий острів: 5 хвиль, щоразу більше зомбі`,m.join()===`,2,3,4,5,6`,m.join()),n(`після п’ятої хвилі з’являється креслення`,i.altars[p.id]===`taken`&&!s.cur);{let t=e.items.filter(e=>e.gift&&!e.sold).map(e=>e.kind),o=t.filter(e=>e===`ingot`).length;n(`з вівтаря вилетіли ліки, 1–2 злитки і 2 креслення`,t.some(t=>e.HEAL[t])&&o>=1&&o<=2&&t.includes(`bp:1:sword`)&&t.includes(`bw:1:sword`)&&t.length===3+o,t.join());let s=i.inv[`cube:ingot`]||0;a(),r(2.5);for(let t of e.items.filter(e=>e.gift))n(`${t.kind} лежить на острові`,t.pos.y>p.ay*2&&t.pos.y<p.ay*2+3&&Math.hypot(t.pos.x-p.ax*2,t.pos.z-p.az*2)<14,JSON.stringify(t.pos));let c=()=>e.items.filter(e=>e.gift&&!e.sold),l=c().length,u=i.money;for(let t of c())e.pl.pos.set(t.pos.x,t.pos.y-.3,t.pos.z),a(),e.step(.02);r(.4),n(`просто підійшов — нічого не підібралося`,c().length===l&&!i.inv[`bw:1:sword`],c().length),e.select(3);for(let t of c()){let n=(t.pos.z>p.az*2?2:-2)*(Math.abs(t.pos.x-p.ax*2)>3?-1:1);e.pl.pos.set(t.pos.x,p.ay*2,t.pos.z+n),e.pl.v.set(0,0,0),e.look.yaw=n>0?0:Math.PI;for(let n=0;n<3;n++)e.look.pitch=Math.atan2(t.pos.y-e.camera.position.y,2),a(),e.step(.02);e.act(),e.press(!1),r(.3)}n(`клацнув — речі в інвентарі, злитки продано`,!c().length&&i.inv[`bp:1:sword`]===1&&i.inv[`bw:1:sword`]===1&&i.money===u+o*100&&(i.inv[`cube:ingot`]||0)===s,c().map(e=>e.kind).join()+i.money),d(p)}e.use(u(p)),n(`залізне креслення в інвентарі`,i.inv[`bp:1:sword`]===1&&i.altars[p.id]===`taken`),n(`вдруге не дає`,!e.use(u(p))&&i.inv[`bp:1:sword`]===1),n(`креслення відкриває стіл свого острова`,e.buy(`t_candy`)&&i.inv.t_candy===1&&!e.buy(`t_mush`)),n(`меч зробити можна, кирку — ні`,!e.buy(`craft:pick:1`)&&e.buy(`craft:sword:1`)&&i.lv.sword===1),i.hold=`t_candy`,e.pl.pos.set(0,0,3.2),e.pl.v.set(0,0,0),e.look.yaw=Math.PI,e.look.pitch=-.6,e.select(e.ITEM),e.step(.02),e.place();let g=[...e.grid.pieces].find(e=>e.kind===`t_candy`);n(`стіл стоїть`,!!g&&!i.inv.t_candy),g&&(e.use(g),n(`стіл відкривається: інструмент і 5 речей`,e.win===`table`&&document.querySelectorAll(`#win .card`).length===e.TABLES.t_candy.items.length+1),e.closeWin(),e.pickUp(g));for(let s of[2,3]){let l=t.find(e=>e.tier===s);d(l),r(.3),a(),e.use(u(l)),r(3);let f=o.list.find(e=>e.boss);if(n(`${s===2?`середній: міні-бос`:`кутовий: одразу бос`}`,f?.boss===s&&o.list.filter(e=>!e.dead&&!e.home).length===1,o.list.length),!f)continue;let p=!1;i.hp=100;for(let t=0;t<900&&!p;t++)a(),f.slam&&(p=!0),e.step(.02);n(`бос б’є по землі з попередженням`,p),s===3&&(f.hp=f.max*.6,a(),r(1),n(`бос кличе зомбі`,o.list.filter(e=>!e.home).length===4,o.list.length)),a(),f.hp=1,o.hit(f,!0),a(),r(.1),c(),n(`переміг — є креслення`,i.inv[`bw:${s}:sword`]===1&&i.altars[l.id]===`taken`&&i.inv[`bp:${l.tier}:${l.tool}`]===1),e.last.clear(),a(),r(2),n(`решта зомбі зникає`,!o.list.some(e=>!e.home)),e.use(u(l))}{let l=t.find(e=>e.tier===2);d(l),a(),r(.1);let f=i.inv[`cube:ingot`]||0;n(`вівтар відпочиває 5 хвилин`,s.state(l.id)===`rest`&&!e.use(u(l))),i.time+=301,n(`через 5 хвилин вівтар знову діє`,s.state(l.id)===`new`&&e.use(u(l))),a(),r(3);let p=o.list.find(e=>e.boss);p.hp=1,o.hit(p,!0),a(),r(.1);let m=e.items.filter(e=>e.gift&&!e.sold).map(e=>e.kind).join();c(),n(`удруге дає лише один злиток`,m===`ingot`&&(i.inv[`cube:ingot`]||0)===f&&i.inv[`bp:2:${l.tool}`]===1),a(),r(2)}let _=1e9,v=(t,n,a,c,l)=>{delete i.rest[t.id],o.clear(),s.cur&&s.stop();let d=[(t.ax+n)*2,t.ay*2,(t.az+a)*2],f=(t=0,n=0)=>{e.pl.pos.set(d[0]+t,d[1],d[2]+n),e.pl.v.set(0,0,0),i.hp=_,i.food=100};f(),r(.1),e.use(u(t));for(let t=0;t<130;t++)f(),e.step(.02);let p=o.list.find(e=>e.boss);l||p.pos.set(t.ax*2,p.pos.y,t.az*2),p.hp=1,o.hit(p,!0);let m=0,h=0,g=null,v=0;for(;h++<500;){let t=e.last.show??g;if(g=t,t?.lock&&!c&&!v){let e=e=>Math.min(...Array.from({length:41},(r,i)=>{let o=t.curve.getPointAt(i/40);return Math.hypot(o.x-d[0]-(a?e:0),o.z-d[2]-(n?e:0))}));v=e(7)>e(-7)?7:-7}f(a?v:0,n?v:0);let r=i.hp;if(e.step(.02),m=Math.max(m,r-i.hp),t&&!e.last.show||t?.rest&&t.g)break}return{hurt:m,s:g,w:h}};for(let l of[`desert`,`ice`]){let u=t.find(e=>e.id===l),d=e.doors.list.filter(e=>e.i===u),f=d[0];o.clear(),i.homes={},e.pl.pos.set(u.x*e.LU,60,u.z*e.LU),e.pl.v.set(0,0,0);for(let t=0;t<300;t++)a(),e.step(.02);n(`${l}: крізь отвір падаєш у залу`,e.doors.inside(f)&&e.pl.pos.y<3.1,e.pl.pos.y),n(`${l}: усі 4 двері зачинилися ще до бою`,d.length===4&&d.every(t=>t.p&&t.cells.every(t=>e.land.solid(...t)))&&s.state(l)===`new`);let p=[],m=!0;for(let[t,n]of[[0,6],[6,0],[0,-5],[-6,0]]){let i=v(u,t,n);i.hurt>5e3&&(m=!1);let a=[Math.sign(t),Math.sign(n)].join();[i.s.dx,i.s.dz].map(e=>Math.round(e)||0).join()===a&&!i.s.g.p&&d.filter(e=>e.p).length===3?p.push(a):p.push(`!`+[a,Math.round(i.s.dx),Math.round(i.s.dz),d.filter(e=>e.p).length]),r(.1),c(),e.last.clear()}n(`${l}: бос вибиває ті двері, до яких ти ближче, решта стоїть`,p.length===4&&!p.some(e=>e[0]===`!`),p.join(` `)),n(`${l}: відскочив зі смуги — живий`,m);let h=v(u,0,6,!0);n(`${l}: не відскочив — збив з ніг, але живий`,h.hurt===999999985&&!e.dead,h.hurt),e.last.clear(),e.pl.pos.set(u.x*2,0,5),r(.3),n(`${l}: вийшов — усі двері відчинено`,d.every(t=>!t.p&&t.cells.every(t=>!e.land.get(...t)))),a(),delete i.altars[l],delete i.rest[l],c(),delete i.inv[`bp:3:${u.tool}`],delete i.inv[`bw:3:sword`],e.pl.pos.set(0,0,3),r(.2),o.clear(),i.homes={}}{let l=t.find(e=>e.id===`volcano`),f=-l.sx,p=(e,t)=>dispatchEvent(new KeyboardEvent(t?`keydown`:`keyup`,{code:e})),m=()=>e.pl.pos.y/2,h=t=>{e.pl.pos.set((l.ax+Math.cos(t)*9)*2,l.ay*2,(l.az+Math.sin(t)*9)*2),e.pl.v.set(0,0,0),e.look.yaw=Math.atan2(-Math.cos(t),-Math.sin(t));let n=-9;p(`KeyW`,1),p(`Space`,1);for(let t=0;t<200;t++)a(),e.step(.02),e.pl.ground&&(n=Math.max(n,m()));return p(`KeyW`,0),p(`Space`,0),n};e.menu(!1);let g={...i.inv},y=i.altars.volcano;o.clear(),delete i.altars.volcano,r(.1);let b=f>0?0:Math.PI,x=[];for(let e=0;e<8;e++)x.push(h(b+e*Math.PI/4));n(`з ями вулкана самому не вилізти`,x.every(e=>e<-5.9),x);let S=[];for(let[t,n]of[[7,0],[0,7],[-7,0],[0,-7]]){let r=v(l,t,n);for(let t=0;t<150;t++)i.hp=_,i.food=100,e.step(.02);c(),r.hurt<5e3&&e.last.stone?.o&&!e.last.show?S.push(h(Math.atan2(n,t))):S.push([r.hurt,!!e.last.stone,!!e.last.show])}n(`голем стає драбиною з кожного боку, і нею вилазиш`,S.length===4&&S.every(e=>e>=-3.1),JSON.stringify(S));{let t=v(l,7,0,!0);{for(let t=0;t<160;t++)e.step(.02);let t=e.last.stone?.o,r=e.last.stone?.p,i=0;if(t)for(let e of r.shape)e[4]>1&&i++;n(`тіло голема тверде за формою`,i>100,i)}n(`голем теж збиває з ніг, але не вбиває`,t.hurt===999999985&&!e.dead,t.hurt);for(let t=0;t<150;t++)i.hp=_,e.step(.02);c(),a()}Object.assign(i.inv,g);for(let e of[`bp:3:${l.tool}`,`bw:3:sword`])g[e]||delete i.inv[e];e.buildWorld(),r(.1),e.last.clear(),r(.1),n(`після перезавантаження драбина на місці`,!!e.last.stone?.p&&e.land.pieces.has(e.last.stone.p)),delete i.rest.volcano,d(l),r(.1),e.use(u(l)),r(.1),n(`новий бій — драбина розсипалася`,!e.last.stone),s.stop(),y?i.altars.volcano=y:delete i.altars.volcano,o.clear(),e.pl.pos.set(0,0,3),r(.2),e.menu(!0)}n(`підлога в пірамідах рівна`,e.isles.list.filter(e=>e.gate).every(e=>e.ground.every(([t,n])=>!e.gate.hall(t,n)||!e.high(t,n)))),n(`острови рельєфні, до кожного пагорба можна вистрибати`,e.isles.list.every(e=>e.ground.map(([t,n])=>e.high(t,n)).some(t=>t>=[0,1,4,5][e.isle.tier])&&e.ground.every(([t,n])=>{let r=e.high(t,n);return!r||[[1,0],[-1,0],[0,1],[0,-1]].every(([i,a])=>r-e.high(t+i,n+a)<=1||!e.ground.some(e=>e[0]===t+i&&e[1]===n+a))}))),n(`золоте й алмазне креслення`,Object.keys(i.inv).filter(e=>/^bp:[23]:/.test(e)).length===2);let y=t.find(e=>e.id!==`candy`&&e.tier===1);d(y),a(),e.use(u(y)),r(2.5),e.pl.pos.set(0,0,3),e.pl.v.set(0,0,0),r(.1),window.__left=[o.list.length,o.list.filter(e=>!e.home).length,!!s.cur,i.altars[y.id]??null],n(`пішов з острова — бій спочатку`,!s.cur&&!o.list.some(e=>!e.home)&&!i.altars[y.id],window.__left),o.on=!1,i.lv.pick=3;let b=l(`stone`,`pick`);n(`алмазна кирка втричі швидша`,b<.5,b)}{let t=e.DECOR,o=e.TABLES,s=Object.keys(t),l=()=>{e.pl.pos.set(0,0,3),e.pl.v.set(0,0,0),a()},u=()=>{for(let t of[...e.grid.pieces])t.base||e.grid.remove(t)};e.mobs.clear(),e.mobs.on=!1,i.circles=[],i.todo=0,u(),c(),i.money=1e6,i.hold=null,e.select(1),n(`столів 12, по одному на острів`,Object.keys(o).length===12&&new Set(Object.values(o).map(e=>e.id)).size===12),n(`у кожного стола є сходинки й прикраси`,Object.values(o).every(e=>e.items.length>=4&&e.items.some(e=>/СХОДИНКИ/.test(t[e].name))));let d=s.filter(e=>t[e].tree);n(`насіння 13 дерев — за лісовим столом`,d.length===13&&d.every(e=>t[e].table===`t_forest`));let f=new Set(e.isles.trees.map(e=>e.isle.id));n(`на кожному острові свої дерева`,f.size===12,f.size);let p=new Set(e.isles.trees.map(t=>e.woods.name({tree:t})));n(`і для кожного є насіння`,[...p].every(e=>d.some(n=>t[n].name===e)),[...p]),n(`без креслення не змайструєш`,!e.buy(`make:d_crystal0:1`)==!i.inv[`bp:1:axe`]),i.inv[`bp:2:axe`]=1,e.buy(`make:d_forest0:5`),n(`сходинки змайстровано`,i.inv.d_forest0===5),l(),e.look.yaw=Math.PI,e.look.pitch=-.6,i.hold=`d_forest0`,e.select(e.ITEM),e.pl.pos.set(0,0,1.5),e.step(.02);let m=e.spot;e.place();let h=[...e.grid.pieces].find(e=>e.kind===`d_forest0`);n(`сходинки стоять, підйом від гравця`,!!h&&h.r===2,JSON.stringify([m,h?.r]));let g=(t,n,r)=>{let i=n*Math.PI/2,a=-Math.sin(i),o=-Math.cos(i);e.pl.pos.set(t.x-a*1.15,0,t.z-o*1.15),e.pl.v.set(0,0,0);let s=0;for(let t=0;t<60;t++)e.pl.v.x=a*4,e.pl.v.z=o*4,e.step(.02),s=Math.max(s,e.pl.pos.y);return s};u();let _=!0,v=[];for(let t of[0,1,2,3]){let n=g(e.putDecor(`d_mush0`,2,0,2,t),t);v.push(n.toFixed(2)),Math.abs(n-1)>.02&&(_=!1),u()}n(`сходинками заходиш нагору без стрибка, з будь-якого боку світу`,_,v);{e.putDecor(`d_mush0`,2,0,2,0);let t=e.mobs.spawn(2,0,3.5,1,void 0,0);e.mobs.on=!0,e.grid.add(`stone`,1,2,0,1),e.grid.update(),e.pl.pos.set(2,1,1),e.pl.v.set(0,0,0);let r=0;for(let n=0;n<300;n++)a(),e.step(.02),r=Math.max(r,t.pos.y);n(`зомбі теж ходять сходинками`,r>.9,r),e.mobs.clear();for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(t||n)&&(e.grid.get(2+t,0,2+n)||e.putDecor(`d_ice2`,2+t,0,2+n,0));u(),e.pl.pos.set(2,0,2);for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(t||n)&&e.putDecor(`d_ice2`,2+t,0,2+n,0);let i=e.mobs.spawn(-2,0,3,1,void 0,0),o=99;for(let t=0;t<500;t++)a(),e.step(.02),o=Math.min(o,Math.hypot(i.pos.x-e.pl.pos.x,i.pos.z-e.pl.pos.z));n(`за колонами від зомбі не сховаєшся`,o<1.6,o),e.mobs.clear(),e.mobs.on=!1,u()}{let t=[];for(let n of Object.keys(o)){let r=e.grid.add(n,1,0,0,2,{mesh:null});e.pl.pos.set(0,0,4),e.pl.v.set(0,0,0),e.look.yaw=0,e.look.pitch=-.55,e.select(1),e.step(.02),t.push(document.querySelector(`#hint svg`)?.getAttribute(`aria-label`)),e.grid.remove(r)}n(`підказка біля стола — його назва`,t.every((e,t)=>e?.includes(Object.values(o)[t].name)&&!uu(e).length),t)}let y=[];for(let n of s){let r=e.putDecor(n,2,0,2,1,999);(!r.mesh.children.length||t[n].shape.length&&e.rise(r,2,2,.65)<.1)&&y.push(n),e.pickUp(r),i.inv[n]||y.push(n+`!`)}n(`усі ${s.length} речей ставляться й забираються`,!y.length,y);let b=(t,n,r=1)=>{let i=e.pl.pos;e.look.yaw=Math.atan2(i.x-t,i.z-n),e.look.pitch=Math.atan2(r-i.y-e.eye,Math.hypot(t-i.x,n-i.z))},x=(t,n,r)=>{e.select(e.TOOLS.findIndex(e=>e.id===n)),t.tree?b(t.x*2,t.z*2):b(t.x,t.z,.4),e.step(.02),e.press(!0);let i=0,o=t.tree?e.land:e.grid;for(;i<r&&o.pieces.has(t);)a(),e.step(.02),i+=.02;return e.press(!1),i};i.lv.axe=0;let S=d.find(e=>t[e].name===`САКУРА`);e.pl.pos.set(2,0,3.8),e.pl.v.set(0,0,0);let C=e.putDecor(S,2,0,2,0),w=C.mesh.scale.x;x(C,`axe`,2),n(`маленьке деревце ще росте, його не зрубати`,w<.2&&e.grid.pieces.has(C));for(let e=0;e<3;e++)a(),r(30);n(`дерево виросло`,C.t>=e.GROWTREE&&C.mesh.scale.x===.75,C.t),e.pl.pos.set(2,0,3.8),x(C,`pick`,3),n(`киркою дерева не зрубаєш`,e.grid.pieces.has(C)),c();let T=x(C,`axe`,5);n(`сокирою дерево зрубано`,!e.grid.pieces.has(C)&&T<2.2,T),r(1);let E=e.items.filter(e=>e.kind===`wood`&&!e.sold).length;n(`з дерева випадають кубики дерева`,E>=3&&E<=5,E),c();for(let t of[`forest`,`volcano`]){let o=e.isles.trees.find(n=>n.isle.id===t&&[[0,2],[2,0],[0,-2],[-2,0]].some(([t,r])=>e.land.get(n.isle.x+n.a+t,-1,n.isle.z+n.c+r)&&!e.land.get(n.isle.x+n.a+t,0,n.isle.z+n.c+r)&&!e.land.get(n.isle.x+n.a+t/2,0,n.isle.z+n.c+r/2))),s=o.isle.x+o.a,l=o.isle.z+o.c,u=[[0,2],[2,0],[0,-2],[-2,0]].find(([t,n])=>e.land.get(s+t,-1,l+n)&&!e.land.get(s+t,0,l+n)&&!e.land.get(s+t/2,0,l+n/2)),d=e.land.get(s,0,l);e.pl.pos.set((s+u[0])*2,0,(l+u[1])*2),e.pl.v.set(0,0,0),r(.1),x(d,`axe`,4),n(`${e.woods.name(d)} на острові зрубано`,!e.land.get(s,0,l)&&i.cut[o.id]>0),r(1);let f=e.items.filter(e=>!e.sold);a(),r(3),n(`кубики лежать на острові`,f.length>=3&&f.every(e=>e.pos.y>.2&&Math.hypot(e.pos.x-s*2,e.pos.z-l*2)<12),f.map(e=>e.pos.x.toFixed()+`,`+e.pos.y.toFixed(1))),e.pl.pos.set(0,0,3),i.time+=181,a(),r(1.2),n(`за добу виросло знову`,e.land.get(s,0,l)?.tree===o&&o.k===1&&!i.cut[o.id]),c()}u(),r(.5)}{let t=e.loot,o=e.ISLES,s=e.mobs;s.clear(),i.circles=[],c(),i.money=1e3,i.hold=null,e.select(1);let l=t=>e.land.get(t.x,t.y,t.z);n(`скринь: 10 на кутових островах, 5 на середніх, 0 на малих`,o.every(e=>t.list.filter(t=>t.isle===e).length===[0,0,5,10][e.tier]),o.map(e=>t.list.filter(t=>t.isle===e).length)),n(`малі повторюють біом великих`,o.filter(e=>e.tier===1).every(e=>o.find(t=>t.tier===3&&t.sx===e.sx&&t.sz===e.sz).biome===e.biome)),n(`великі: зима, тайга, пустиня, лава; середні: кемп, сакура, савана, тайга`,[3,2].map(e=>o.filter(t=>t.tier===e).map(e=>e.biome).sort().join()).join(`|`)===`desert,ice,lava,taiga|camp,sakura,savanna,taiga`);let u=(t,n,r)=>{let i=e.land.get(t/2-.25,r-1,n/2-.25);if(!i||i.kind===`house`||i.kind===`chest`)return!1;for(let i of[-.35,0,.35])for(let a of[-.35,0,.35]){let o=e.land.get((t+i)/2-.25,r,(n+a)/2-.25);if(o&&(!e.DECOR[o.kind]||e.rise(o,t,n,.35)>r*2+.5))return!1}return!0},d=[],f=[];for(let r of o){let i=[r.x*4-r.sx*(r.r-2|0)*(r.sx&&r.sz?0:4),r.z*4-r.sz*(r.r-2|0)*4],a=r.id===`volcano`?[...i,[0,1,2,3].find(e=>u(i[0]/2,i[1]/2,e))]:[r.ax*4+2,r.az*4+12,r.ay],o=new Set([a.join()]),s=[a];for(let[e,t,n]of s)for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])for(let c of Math.abs(i+a)>1?[n+1]:[n+1,n,n-1,n-2,n-3]){let n=e+i+`,`+(t+a)+`,`+c;c<r.ay||c>42||o.has(n)||!u((e+i)/2,(t+a)/2,c)||(o.add(n),s.push([e+i,t+a,c]))}if(r.id===`volcano`){for(let t=0;t<s.length;t++){let[n,i,a]=s[t];if(!(a<4))for(let[t,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]]){let l=Math.hypot(t,c);if(!u((n+t*2/l)/2,(i+c*2/l)/2,a))for(let d=3;d<=9.5;d+=.5){let f=Math.round(n+t/l*d),p=Math.round(i+c/l*d);if(e.land.solid(f/4-.25,a,p/4-.25))break;let m=[a,a-1,a-2].find(e=>u(f/2,p/2,e));if(m==null)continue;let h=f+`,`+p+`,`+m;if(o.has(h))continue;o.add(h),s.push([f,p,m]);let g=[[f,p,m]];for(let[e,t,n]of g)for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])for(let c of Math.abs(i+a)>1?[n+1]:[n+1,n,n-1,n-2]){let n=e+i+`,`+(t+a)+`,`+c;c<r.ay||c>42||o.has(n)||!u((e+i)/2,(t+a)/2,c)||(o.add(n),s.push([e+i,t+a,c]),g.push([e+i,t+a,c]))}break}}}window.__vol=s.reduce((e,t)=>Math.max(e,t[2]),-9),n(`на вершину вулкана можна дістатися, але лише зі стрибками через провалля`,window.__vol===40,window.__vol)}for(let e of t.list)e.isle===r&&!o.has([(e.x+[0,1,0,-1][e.r])*4,(e.z+[1,0,-1,0][e.r])*4,e.y].join())&&d.push(e.id+`@`+[e.x-r.x,e.y,e.z-r.z]);for(let t of e.town.list)if(t.isle===r)for(let[e,n,i]of t.spots)o.has([e*4,n*4,i].join())||f.push(t.id+`@`+[e-r.x,n-r.z]);(r.id===`volcano`?!o.has([r.ax*4+2,r.az*4+12,r.ay].join()):![0,1,2,3].some(e=>o.has([...i,e].join())))&&f.push(r.id+`: від краю`)}n(`від вівтаря можна дійти до кожної скрині`,!d.length,d.join(` `)),n(`у кожну будівлю можна зайти, до спавнера можна дійти`,!f.length,f.join(` `)),n(`скриня стоїть на місці`,t.list.every(e=>l(e)?.chest===e));{let o=e.town,c=e=>o.list.filter(t=>t.isle.id===e),l=e=>t.list.find(t=>t.isle===e.isle&&Math.abs(t.x-e.x)*2<=e.hw&&Math.abs(t.z-e.z)*2<=e.hd),u=e=>t.list.filter(t=>t.isle.id===e);n(`у піраміді, під нею та на вулкані є скрині`,u(`desert`).filter(e=>Math.max(Math.abs(e.x-e.isle.x),Math.abs(e.z-e.isle.z))<24).length===2&&u(`ice`).filter(e=>Math.abs(e.x-e.isle.x)+Math.abs(e.z-e.isle.z)<28).length===2&&u(`volcano`).filter(e=>e.y>=8).length===8&&Math.max(...u(`volcano`).map(e=>e.y))===40),n(`ведмеді: 8 узимку, 9 у кемпі`,c(`ice`).filter(e=>e.look.bear).length===8&&c(`forest`).filter(e=>e.look.bear).length===9),n(`у будинку міста 2 зомбі`,c(`desert`).slice(1).every(e=>e.spots.length===2)&&c(`desert`).length>=12,c(`desert`).length);let d=c(`desert`).find(t=>l(t)&&t.spots.length===2&&e.land.solid(t.x,2,t.z)),f=[[0,1],[1,0],[0,-1],[-1,0]][l(d).r],p=f[0]?d.hw:d.hd,m=t=>{e.pl.pos.set(d.x*2+f[0]*(p+t),0,d.z*2+f[1]*(p+t)),e.pl.v.set(0,0,0)},h=s.on;s.on=!0,o.clear(),s.clear(),a(),m(3.4),r(1);let g=o.alive(d);n(`зомбі сплять у будинку`,g.length===2&&g.every(e=>e.idle),g.length);let _=g.map(e=>e.pos.clone());r(1),n(`сплячі не рухаються`,g.every((e,t)=>e.pos.distanceTo(_[t])<.01)),m(1.2),a(),r(.3),n(`на порозі прокидаються`,g.every(e=>!e.idle)),m(4);let v=!1,y=!1;for(let t=0;t<900&&!v;t++){a(),e.step(.02);for(let t of g){let n=e.land.get(t.pos.x/2-.25,0,t.pos.z/2-.25);n?.kind===`house`&&e.rise(n,t.pos.x,t.pos.z)>.6&&(y=!0)}g.some(t=>Math.hypot(t.pos.x-e.pl.pos.x,t.pos.z-e.pl.pos.z)<2)&&(v=!0)}n(`виходять до тебе через двері`,v&&!y,g.map(e=>[(e.pos.x-d.x*2).toFixed(1),(e.pos.z-d.z*2).toFixed(1)].join())+` `+y);for(let e of g)e.hp=1,s.hit(e,!0);r(2),a(),n(`убиті не повертаються одразу`,o.left(d)===0),o.clear(),r(1),n(`будинок лишився порожнім`,o.alive(d).length===0);let b=c(`ice`).find(e=>e.look.bear),[x,S,C]=b.spots[0],w=b.isle,T=Math.hypot(x-w.x,S-w.z),E=[(w.x-x)/T,(w.z-S)/T];i.homes={},o.clear(),s.clear(),a();let D=t=>{e.pl.pos.set(x*2+E[0]*t,C*2+4,S*2+E[1]*t),e.pl.v.set(0,0,0)};D(8.5),r(1);let O=o.alive(b)[0];n(`ведмідь спить біля скрині`,!!O?.bear&&O.idle),D(4);let k=0;for(let t=0;t<400&&!k;t++)e.step(.02),i.hp<100&&(k=100-i.hp);n(`ведмідь прокидається й б’є`,k>5,k),i.homes={},o.clear(),s.clear(),e.items.filter(e=>!e.sold).forEach(t=>e.sell(t,null)),a(),s.on=h}n(`алмазні скрині лише на кутових`,t.list.filter(e=>e.kind===`diamond`).length===12&&t.list.every(e=>e.kind!==`diamond`||e.isle.tier===3)),n(`злиток коштує 100$`,e.KINDS.ingot.price===100&&!Object.keys(e.KINDS).includes(`ingot`));let p={};for(let o of[`wood`,`gold`,`diamond`]){let s=t.list.find(e=>e.kind===o),c=t.loot(s),u=e=>c.filter(e).length,d=e.pl.pos.set((s.x+[0,1,0,-1][s.r])*2,s.y*2,(s.z+[1,0,-1,0][s.r])*2);e.pl.v.set(0,0,0),p[o]=[u(e=>e===`ingot`),c.filter(e=>e.startsWith(`seed:`)).reduce((t,n)=>t+e.SEEDS[n.slice(5)].price,0),u(t=>e.HEAL[t])===1],e.look.yaw=Math.atan2(d.x-s.x*2,d.z-s.z*2),e.look.pitch=-.6,a(),e.step(.02);let f=e.usable?.chest===s,m={...i.inv},h=i.money;e.use(l(s)),r(4.5),a();let g=e.items.filter(e=>!e.sold),_=g.filter(e=>e.kind===`ingot`).length;n(`${e.CHEST[o].name}: злитки, насіння й ліки вилетіли й лежать`,f&&_>=p[o][0]-1&&_>0&&g.some(e=>e.kind.startsWith(`seed:`))&&g.some(t=>e.HEAL[t.kind])&&g.every(e=>e.pos.y>.2&&e.pos.y<s.y*2+2.6),g.map(e=>e.kind+e.pos.y.toFixed(1))+f),g.forEach(t=>e.sell(t,null)),n(`злитки продалися по 100$, решта в інвентарі`,i.money===h+_*100&&g.filter(e=>e.kind!==`ingot`).every(e=>(i.inv[e.kind]||0)>(m[e.kind]||0))),r(.4),n(`вдруге скриня порожня`,!e.use(l(s))&&t.open(s))}n(`крутіша скриня — більше злитків, краще насіння, є ліки`,p.wood[0]<p.gold[0]&&p.gold[0]<p.diamond[0]&&p.wood[1]<p.gold[1]&&p.gold[1]<p.diamond[1]&&Object.values(p).every(e=>e[2]),JSON.stringify(p)),e.pl.pos.set(0,0,3),i.time+=541,a(),r(.1),n(`за три дні скрині знову повні`,!Object.keys(i.chests).length);{s.on=!0,c();let t=0;for(let n=0;n<20;n++){for(let e=0;e<10;e++)s.hit(s.spawn(-4+e*.8,0,3.5,1,1,0),!0);a(),r(.6),t+=e.items.filter(e=>e.kind===`ingot`&&!e.sold).length,c()}s.on=!1,n(`злиток падає не з кожного зомбі`,t>24&&t<80,t)}i.money=5e3,delete i.inv.bandage,delete i.inv.medkit,n(`бандаж і аптечка є в магазині`,e.buy(`heal+:bandage`)&&e.buy(`heal+:medkit`)&&i.money===2250&&i.inv.bandage===1&&i.inv.medkit===1),i.food=10,i.hp=100,n(`здоровому ліки не потрібні`,!e.heal(`bandage`)),i.hp=20,e.heal(`bandage`),n(`бандаж: +30`,i.hp===50&&!i.inv.bandage,i.hp),i.hold=`medkit`,e.select(e.ITEM),i.hp=5,e.act(),n(`аптечка з руки: +80`,i.hp===85&&!i.inv.medkit,i.hp),e.select(1),c(),a(),n(`назви скринь читаються`,!uu([...Object.values(e.CHEST),...Object.values(e.HEAL),e.KINDS.ingot].map(e=>e.name).join(``)).length)}{let t=e=>dispatchEvent(new KeyboardEvent(`keydown`,{code:e,cancelable:!0})),r=()=>document.querySelectorAll(`#hotbar .slot`).length;i.inv={},i.bar=[null,null,null,null],i.hold=null,e.select(1),n(`слотів 9`,r()===9,r()),e.menu(!1),t(`KeyE`),n(`E відкриває інвентар`,e.win===`inv`,e.win),t(`KeyE`),n(`і закриває`,!e.win);for(let t of[`p1:dirt`,`bed`,`stand`,`medkit`,`p3:oak`])e.give(t);n(`речі самі лягають у слоти 6–9`,i.bar.join()===`p1:dirt,bed,stand,medkit`,i.bar.join()),t(`Digit7`),n(`цифра 7 бере другу річ`,i.hold===`bed`&&i.tool===e.ITEM&&e.slotNow()===6,i.hold),e.toBar(`p3:oak`,0),e.pick(5),n(`річ можна покласти у вибраний слот`,i.hold===`p3:oak`&&i.bar[0]===`p3:oak`,i.bar.join()),e.give(`p3:oak`,-1),n(`скінчилася — слот порожній`,i.bar[0]===null&&i.tool===1&&r()===9,i.bar.join()),dispatchEvent(new WheelEvent(`wheel`,{deltaY:-1})),dispatchEvent(new WheelEvent(`wheel`,{deltaY:-1})),n(`коліщатко минає порожні слоти`,e.slotNow()===8,e.slotNow()),e.menu(!0),e.select(1)}e.hurt(500),n(`загинув — усе спочатку`,e.dead&&i.money===0&&!Object.keys(i.inv).length&&[...e.grid.pieces].every(e=>e.base)&&!e.lvOf(3)&&!Object.keys(i.altars).length&&!i.circles.length&&!i.wave&&i.hp===100,e.grid.pieces.size);{let e=[],t=Ru(t=>e.push(t.dpr)),r=(e,n)=>{t.rest();for(let r=0;r<e*n;r++)t.frame(1/e)};r(60,60),n(`плавно — якість повна`,t.level===0),r(30,2),n(`важко — картинка простішає`,t.level===1),r(5,2),n(`дуже важко — одразу на два щаблі`,t.level===3),r(58,80),n(`знову легко — якість вертається`,t.level===0,t.level);for(let e=0;e<400;e++)r(t.level?60:35,1.6);n(`не стрибає туди-сюди`,e.length<20,e.length)}n(`у назвах нема незнайомих літер`,!uu([...Object.values(e.DECOR),...Object.values(e.TABLES)].map(e=>e.name+(e.of??``)).join(``)).length),n(`шрифт має всі літери`,!uu(`АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ0123456789$+/!:'-`).length);let S=document.getElementById(`test`);S.textContent=t.join(`
`),S.classList.remove(`hidden`)}function Bu(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vu(t){let n=1024,r=document.createElement(`canvas`);r.width=n,r.height=512;let i=r.getContext(`2d`),a=i.createImageData(n,512),o=Bu(11),s=Array.from({length:4096},o),c=e=>e*e*(3-2*e),l=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=c(e-r),o=c(t-i),l=(e,t)=>s[(e%n+n)%n+(t%64+64)%64*64];return(l(r,i)*(1-a)+l(r+1,i)*a)*(1-o)+(l(r,i+1)*(1-a)+l(r+1,i+1)*a)*o},u=[40,160,240],d=[95,210,250],f=[226,249,255];for(let e=0;e<512;e++){let t=1-e/512*2,r=Math.min(1,Math.max(0,t)*1.5),i=Math.max(0,1-Math.abs(t)*5);for(let o=0;o<n;o++){let s=0,c=.5,p=8;for(let t=0;t<4;t++)s+=c*l(o/n*p,e/512*p*1.5+t*9,p),p*=2,c*=.5;let m=Math.min(1,Math.max(0,(s-.47)*6.5))*Math.min(1,Math.max(0,t+.12)*5)*(1-r*.45),h=(e*n+o)*4;for(let e=0;e<3;e++){let n=t>0?d[e]+(u[e]-d[e])*r:d[e]+(f[e]-d[e])*Math.min(1,-t*1.6);n+=(f[e]-n)*i*.75,a.data[h+e]=n+(255-n)*m*.95}a.data[h+3]=255}}i.putImageData(a,0,0);let p=new la(r);p.colorSpace=Re,p.wrapS=e;let m=new Ci(new ja(400,48,24),new di({map:p,side:1,fog:!1,depthWrite:!1}));return m.renderOrder=-1,t.add(m),m}var Hu={dirt:{name:`БРУД`,price:6,top:7293490,side:6110505,stud:8082490,style:`stud`},boards:{name:`СТАРІ ДОШКИ`,price:8,top:8219221,side:6969671,stud:9140322,style:`diamond`},stone:{name:`КАМІНЬ`,price:12,top:9147038,side:8028557,stud:0xa0a7b3,style:`stud`},oak:{name:`ДУБ`,price:16,top:0x9c5b2e,side:9063974,stud:0xb87340,style:`diamond`},sand:{name:`ПІСОК`,price:20,top:0xf0cf5a,side:0xe0bb48,stud:0xffe080,style:`stud`},birch:{name:`БЕРЕЗА`,price:26,top:0xead9a0,side:0xdcc98c,stud:0xfaedbf,style:`diamond`},grass:{name:`ТРАВА`,price:35,top:5234714,top2:3983128,side:0x9a5a34,stud:6285612,stud2:5100074,lip:!0,style:`stud`},granite:{name:`ГРАНІТ`,price:45,top:0xc0563e,side:0xa84832,stud:0xd87058,style:`stud`},cherry:{name:`ВИШНЯ`,price:60,top:0xf9a8d4,side:0xec8fc2,stud:0xffcbe8,style:`diamond`},marble:{name:`МАРМУР`,price:80,top:0xf7f7fb,top2:0xe3e5ee,side:0xe6e8f0,stud:0xffffff,stud2:0xf0f1f7,style:`stud`},ice:{name:`ЛІД`,price:110,top:9430783,top2:7657722,side:6736112,stud:0xc9f5ff,style:`diamond`},amethyst:{name:`АМЕТИСТ`,price:160,top:0x9a4df0,top2:8796381,side:7285696,stud:0xc795ff,style:`diamond`},gold:{name:`ЗОЛОТО`,price:250,top:0xffc21a,top2:0xffb300,side:0xe89a00,stud:0xffe36b,style:`stud`},rainbow:{name:`ВЕСЕЛКА`,price:400,rainbow:!0,top:0xff0000,side:0xff0000,stud:0xffffff,style:`stud`}},Uu=(e,t)=>t===3?Math.round(Hu[e].price*.8)*10:Hu[e].price,Wu={apple:{name:`ЯБЛУКО`,price:30,food:20},bread:{name:`ХЛІБ`,price:60,food:45},pie:{name:`ПИРІГ`,price:120,food:100}},Gu={carrot:{name:`МОРКВА`,of:`МОРКВИ`,price:10},tomato:{name:`ПОМІДОР`,of:`ПОМІДОРА`,price:20},corn:{name:`КУКУРУДЗА`,of:`КУКУРУДЗИ`,price:40},pumpkin:{name:`ГАРБУЗ`,of:`ГАРБУЗА`,price:80}};for(let e in Gu)Wu[e]={name:Gu[e].name,food:Gu[e].price,grown:!0};var Ku={bandage:{name:`БАНДАЖ`,price:750,hp:30},medkit:{name:`АПТЕЧКА`,price:2e3,hp:80}},qu=[0,200,700,2e3],Ju=[1,.7,.48,.3],Yu=[34,52,80,120],Xu={shovel:[``,`ЗАЛІЗНА`,`ЗОЛОТА`,`АЛМАЗНА`],pick:[``,`ЗАЛІЗНА`,`ЗОЛОТА`,`АЛМАЗНА`],axe:[``,`ЗАЛІЗНА`,`ЗОЛОТА`,`АЛМАЗНА`],sword:[``,`ЗАЛІЗНИЙ`,`ЗОЛОТИЙ`,`АЛМАЗНИЙ`]},Zu=2,Qu=(e,t,n)=>e+`,`+t+`,`+n,$u=new V,ed=[[`right`,1,0],[`left`,-1,0],[`front`,0,1],[`back`,0,-1]],td=.5,nd=.52,rd=1.36,id=[0xff4a4a,0xff9a2a,0xffe02a,4972618,3520767,0xa05aff],ad={};for(let e of[`stud`,`diamond`])ad[e]=xu(Zu,Zu,Zu,{faces:[`top`,`right`,`left`,`front`,`back`]}).map(t=>({m:Su(t,e),p:t.p,f:t.n.y>.5?`top`:t.n.x>.5?`right`:t.n.x<-.5?`left`:t.n.z>.5?`front`:`back`}));var od=new Ua({vertexColors:!0,shininess:55,specular:3815994}),sd=new Ua({shininess:55,specular:3815994}),cd=(e,t,n,r)=>{let i=(e-1)/2,a=[];for(let e=-i;e<=i;e++)for(let o=-i;o<=i;o++)a.push([t+e,n,r+o]);return a};function ld(e,t){let n=[],r=[],i=[],a={stud:[],diamond:[]},o=(e,t,a,o,s,c)=>{$u.set(c);for(let c of[e,t,a,e,a,o])n.push(...c),r.push(...s),i.push($u.r,$u.g,$u.b)},s=(e,t,n,r,i,a)=>o([e,i,r],[t,i,r],[t,i,n],[e,i,n],[0,1,0],a),c=(e,t,n,r,i,a,c)=>{let l=e-n/2,u=e+n/2,d=t-r/2,f=t+r/2;s(l,u,d,f,i+a,c),o([l,i,f],[u,i,f],[u,i+a,f],[l,i+a,f],[0,0,1],c),o([u,i,d],[l,i,d],[l,i+a,d],[u,i+a,d],[0,0,-1],c),o([u,i,f],[u,i,d],[u,i+a,d],[u,i+a,f],[1,0,0],c),o([l,i,d],[l,i,f],[l,i+a,f],[l,i+a,d],[-1,0,0],c)},l=(e,n,r)=>{let i=t(e,n,r);return i&&Hu[i.kind]};for(let[n,r,i]of e){let e=t(n,r,i),u=Hu[e?.kind];if(!u)continue;let d=e.n===3?Math.round(e.x/3)+Math.round(e.z/3)&1:n+i&1,f=id[((n+i*2+r)%6+6)%6],p=u.rainbow?f:d?u.top2??u.top:u.top,m=u.rainbow?f:u.side,h=u.rainbow?$u.set(f).lerp(new V(0xffffff),.3).getHex():d?u.stud2??u.stud:u.stud,g=n*Zu,_=i*Zu,v=r*Zu,y=v+Zu,b=!l(n,r+1,i),x=!t(n,r+1,i),S={},C=[];for(let[e,t,a]of ed)S[e]=!l(n+t,r,i+a);if(b){s(g-1,g+1,_-1,_+1,y,p);for(let[a,o,c]of ed)!S[a]&&t(n+o,r,i+c)!==e&&s(g+(o>0?.97:-1),g+(o<0?-.97:1),_+(c>0?.97:-1),_+(c<0?-.97:1),y+.004,$u.set(p).multiplyScalar(.55).getHex());if(e.n===3&&x){S.right&&C.push([td,0,nd,rd]),S.left&&C.push([-.5,0,nd,rd]),S.front&&C.push([0,td,rd,nd]),S.back&&C.push([0,-.5,rd,nd]);for(let[e,t,n,r,i]of C.map(e=>[0,...e]))c(g+t,_+n,r+.1,i+.1,y,.02,$u.set(p).multiplyScalar(.4).getHex()),c(g+t,_+n,r,i,y,.08,0xfafaf2)}}for(let[e,t,n]of ed)if(S[e]){let e=t?[g+t,0,_+t]:[g-n,0,_+n],r=t?[g+t,0,_-t]:[g+n,0,_+n],i=(i,a,s)=>o([e[0],i,e[2]],[r[0],i,r[2]],[r[0],a,r[2]],[e[0],a,e[2]],[t,0,n],s);u.lip?(i(y-.5,y,p),i(v,y-.5,m)):i(v,y,m)}l(n,r-1,i)||o([g-1,v,_-1],[g+1,v,_-1],[g+1,v,_+1],[g-1,v,_+1],[0,-1,0],m);for(let e of ad[u.style])(e.f===`top`?!b:!S[e.f])||e.f===`top`&&C.some(([t,n,r,i])=>Math.abs(e.p.x-t)<r/2+.12&&Math.abs(e.p.z-n)<i/2+.12)||a[u.style].push([e.m,g,v+1,_,e.f!==`top`&&u.lip&&e.p.y<.5?0xac6a42:e.f===`top`||u.lip||u.rainbow?h:$u.set(h).multiplyScalar(.93).getHex()])}let u=new An,d=new Nr;d.setAttribute(`position`,new xr(n,3)),d.setAttribute(`normal`,new xr(r,3)),d.setAttribute(`color`,new xr(i,3));let f=new Ci(d,od);f.castShadow=f.receiveShadow=!0,u.add(f),u.studs=[];let p=new tn;return u.near=()=>{for(let e in a)if(a[e].length){let t=new Fi(Cu[e],sd,a[e].length);a[e].forEach(([e,n,r,i,a],o)=>{p.copy(e),p.elements[12]+=n,p.elements[13]+=r,p.elements[14]+=i,t.setMatrixAt(o,p),t.setColorAt(o,$u.set(a))}),t.receiveShadow=!0,t.computeBoundingSphere(),u.add(t),u.studs.push(t)}},u.away=()=>{u.studs.forEach(e=>{u.remove(e),e.dispose()}),u.studs=[]},u.free=()=>{d.dispose(),u.studs.forEach(e=>e.dispose())},u}var ud=new er,dd=new ui,fd=new B;function pd(e,t,n,r){return ud.min.set(n[0]-.5,+n[1],n[2]-.5),ud.max.set(+n[0]+.5,+n[1]+r,+n[2]+.5),!!dd.set(e,t).intersectBox(ud,fd)}var md=(e,t)=>(e+5e4)*100001+t+5e4,hd=class{constructor(e,t=null,n=1,r=0){this.s=n,this.off=r,this.land=t,t&&(t.over=this),this.scene=new An,this.scene.scale.setScalar(n/Zu),this.scene.position.set(r,0,r),e.add(this.scene),this.occ=new Map,this.cols=new Map,this.pieces=new Set,this.chunks=new Map,this.dirty=new Set,this.extra=()=>!1,this.thin=null}get=(e,t,n)=>this.occ.get(Qu(e,t,n))??this.land?.get(e>>1,t>>1,n>>1);own=(e,t,n)=>this.occ.get(Qu(e,t,n));col(e,t){let n=this.cols.get(md(e,t)),r=this.land?.col(e>>1,t>>1);return r?.length?[...n??[],...r.map(e=>e*2+1)]:n}solid(e,t,n){return this.occ.has(Qu(e,t,n))||this.extra(e,t,n)||!!this.land?.get(e>>1,t>>1,n>>1)}mark(e,t){for(let[n,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])this.dirty.add(Math.floor((e+n)/18)+`,`+Math.floor((t+r)/18))}add(e,t,n,r,i,a={}){let o={kind:e,n:t,x:n,y:r,z:i,...a};o.cells=a.cells??cd(t,n,r,i),this.pieces.add(o);for(let e of o.cells){this.occ.set(Qu(...e),o);let t=md(e[0],e[2]),n=this.cols.get(t);n?n.push(e[1]):this.cols.set(t,[e[1]]),this.mark(e[0],e[2])}return o}remove(e){this.pieces.delete(e);for(let t of e.cells){this.occ.delete(Qu(...t));let e=md(t[0],t[2]),n=this.cols.get(e),r=n?n.indexOf(t[1]):-1;r>=0&&n.splice(r,1),this.mark(t[0],t[2])}e.mesh?.removeFromParent()}clear(){for(let e of[...this.pieces])this.remove(e)}fits(e,t,n,r,i,a=1){for(let e=1;e<a;e++)if(this.solid(t,n+e,r))return!1;let o=cd(e,t,n,r);if(o.some(e=>this.solid(...e)||e[0]===0&&e[2]===0&&e[1]>=0&&e[1]<3))return!1;if(i)return o.every(([e,t,n])=>Hu[this.get(e,t-1,n)?.kind]);let s=(e,t,n)=>Hu[this.get(e,t,n)?.kind];return o.some(([e,t,n])=>s(e+1,t,n)||s(e-1,t,n)||s(e,t,n+1)||s(e,t,n-1)||s(e,t-1,n)||s(e,t+1,n))}update(){if(!this.dirty.size)return;let e=new Map;for(let t of this.dirty)e.set(t,[]);for(let[t,n]of e){let[e,r]=t.split(`,`).map(Number);for(let t=e*18;t<(e+1)*18;t++)for(let e=r*18;e<(r+1)*18;e++)for(let r of this.cols.get(md(t,e))??[])Hu[this.own(t,r,e)?.kind]&&n.push([t,r,e])}for(let[t,n]of e){let e=this.chunks.get(t);if(e&&(this.scene.remove(e),e.free(),this.chunks.delete(t)),n.length){let e=ld(n,this.own),[r,i]=t.split(`,`).map(Number);e.cx=(r+.5)*18*this.s+this.off,e.cz=(i+.5)*18*this.s+this.off,this.scene.add(e),this.chunks.set(t,e)}}this.dirty.clear()}lod(e,t=66){for(let n of this.chunks.values()){let r=Math.hypot(n.cx-e.x,n.cz-e.z)>t;!r&&!n.studs.length?n.near():r&&n.studs.length&&n.away()}}cast(e,t,n){let r=[Math.floor(+e.x+.5),Math.floor(+e.y),Math.floor(+e.z+.5)],i=[t.x,t.y,t.z],a=[+e.x+.5,+e.y,+e.z+.5],o=i.map(Math.sign),s=i.map(e=>e?1/Math.abs(e):1/0),c=i.map((e,t)=>e?(e>0?r[t]+1-a[t]:a[t]-r[t])*1/Math.abs(e):1/0),l=0,u=[0,0,0];for(;l<=n;){let i=this.get(...r);if(i){let a=i.kind===`bed`,o=a?null:this.thin?.(i,e,t);if(o!=null){if(o<n&&o<=Math.min(...c)+.06)return{cell:r,n:u,t:o,piece:i}}else if(!a)return{cell:r,n:u,t:l,piece:i};if(i.kind!==`house`&&pd(e,t,r,(i.seed?1.9:1.02)/2))return{cell:r,n:u,t:Math.max(l,fd.distanceTo(e)),piece:i}}let a=c[0]<c[1]?c[0]<c[2]?0:2:c[1]<c[2]?1:2;l=c[a],r[a]+=o[a],c[a]+=s[a],u=[0,0,0],u[a]=-o[a]}return null}nearest(e){let t=null,n=1/0,r=[...this.occ.keys()].map(e=>e.split(`,`).map(Number));for(let e of this.land?.occ.keys()??[]){let[t,n,i]=e.split(`,`).map(Number);r.push([t*2,n*2+1,i*2])}for(let[i,a,o]of r){if(this.solid(i,a+1,o)||this.solid(i,a+2,o)||i===0&&o===0||!Hu[this.get(i,a,o).kind])continue;let r=Math.hypot(+i-e.x,+o-e.z)+Math.abs((a+1)*1-e.y)*.3;r<n&&(n=r,t=[i,a,o])}return t}},gd=class extends hd{constructor(e){super(e,null,2,.5),this.over=null;let t=this.get;this.get=this.own=(e,n,r)=>t(Math.round(e),n,Math.round(r))}col(e,t){return super.col(Math.round(e),Math.round(t))}solid(e,t,n){if(e=Math.round(e),n=Math.round(n),this.occ.has(Qu(e,t,n)))return!0;if(this.over){for(let r=0;r<2;r++)for(let i=0;i<2;i++)for(let a=0;a<2;a++)if(this.over.own(e*2+r,t*2+i,n*2+a))return!0}return!1}add(e,t,n,r,i,a={}){let o=(a.cells??[[n,r,i]]).map(([e,t,n])=>[Math.round(e),t,Math.round(n)]);return super.add(e,t,n,r,i,{...a,cells:o,land:!0})}};function _d({b:e,block:t,rect:n=()=>{},mark:r=()=>{}}){let i={dia:1};return{mushTree:()=>{r(`mushTree`),t(0,0),e(0,0,0,1,4.6,1,0xf6ead6),e(0,1.6,0,1.3,.3,1.3,0xe6d3b4),e(1.1,2.6,0,1.4,.45,.45,0xf6ead6),e(1.9,2.8,0,1.7,.6,1.7,0xe8862a),e(-1,3.2,.2,1.2,.4,.4,0xf6ead6),e(-1.7,3.4,.2,1.5,.55,1.5,0xb85ad8),e(0,4.4,0,4.4,1,4.4,0xe0342a),e(0,5.4,0,2.8,.8,2.8,0xe0342a);for(let[t,n,r,i]of[[-1.2,2.22,.8,.12],[.9,2.22,.8,.12],[2.22,.4,.12,.8],[-2.22,-.5,.12,.8],[.2,-2.22,.8,.12]])e(t,4.6,n,r,.6,i,0xffffff,{plain:1})},acacia:()=>{r(`acacia`),t(0,0),e(0,0,0,.8,2.6,.8,9067060,i),e(.7,2.3,0,.55,2,.55,9067060,{rz:-.55}),e(-.7,2.3,.1,.5,1.8,.5,9067060,{rz:.6}),e(1.3,4,0,3.4,.7,3.2,0x9ab83a),e(-1.5,3.7,.2,2.8,.65,2.6,0xb0cc4a),e(.2,4.6,-.1,2.8,.5,2.4,0xb0cc4a)},candyTree:()=>{r(`candyTree`),t(0,0);for(let t=0;t<6;t++)e(0,t*.62,0,.75,.62,.75,t%2?0xffffff:0xff3a5a);e(0,3.6,0,4,1.4,3.8,0xff9ccf),e(.2,5,0,2.9,1.1,2.7,0xffc4e4),e(0,6.1,0,1.4,.7,1.4,0xff9ccf);for(let[t,n,r,i]of[[-1.2,4,1.95,6281471],[.6,4.4,1.95,0xffe24a],[1.3,3.8,1.95,8257370],[2.05,4.2,.4,0xff3a5a],[-2.05,4.1,-.6,0xffe24a],[.3,5.5,1.4,0xff3a5a],[-.5,4.2,-1.95,6281471]])e(t,n,r,.45,.45,.45,i,{plain:1})},crystalTree:()=>{r(`crystalTree`),t(0,0),e(0,0,0,.9,3.6,.9,3678319,i),e(.9,2.3,0,1.4,.4,.4,3678319,{rz:.35}),e(-.9,2.7,.1,1.3,.4,.4,3678319,{rz:-.35});for(let[t,n,r,i,a,o,s]of[[0,3.3,0,3.4,1.5,0,0xc06aff],[1.2,3,.2,2.5,1,-.45,0x9a4df0],[-1.2,3.2,0,2.4,1,.45,6281471],[.2,3.2,1,2,.9,.1,0xff6ad0],[-.1,3.2,-1,2.1,.9,-.1,0x9a4df0],[1.9,2.5,0,1.2,.6,-.8,6281471],[-1.8,2.9,.1,1.2,.6,.8,0xff6ad0]])e(t,n,r,a,i,a,s,{rz:o,dia:1})},lavaTree:()=>{r(`lavaTree`),t(0,0),e(0,0,0,.9,4,.9,2891046,i);for(let[t,n,r,i]of[[.1,.4,.47,1.1],[-.2,1.9,.47,1.2],[.2,2.6,-.47,1],[-.1,.7,-.47,1]])e(t,n,r,.16,i,.06,0xff7a1a,{plain:1});e(1,2.5,0,1.7,.45,.45,2891046,{rz:.4}),e(-1,3.1,.1,1.7,.45,.45,2891046,{rz:-.4});for(let[t,n,r,i,a]of[[0,4,0,2.4,0xff5a14],[.2,5,0,1.5,0xffa62a],[1.8,3,0,1.5,0xff7a1a],[-1.8,3.6,.1,1.6,0xff5a14],[-1.7,4.4,.1,.9,0xffc01a],[1.8,3.8,0,.8,0xffc01a]])e(t,n,r,i,i*.45,i,a)},D:i,tree:(n,a,o,s=1)=>{r(`tree`),t(0,0),e(0,0,0,1.1,4.2*s,1.1,n,i),e(.9*s,2.7*s,0,1.6*s,.7,.7,n),e(0,3.9*s,0,5*s,1.5*s,4.6*s,a),e(.5*s,5.4*s,0,3.4*s,1.4*s,3.2*s,o),e(2.2*s,3.2*s,.4,2.2*s,1.1*s,2*s,o),e(-1.9*s,3.4*s,-.8,1.7*s,+s,1.8*s,a)},pine:(n,a,o,s=1)=>{r(`pine`),t(0,0),e(0,0,0,.9,3*s,.9,n,i);for(let t=0;t<4;t++){let n=(4.6-t*1.05)*s;e(0,(2.2+t*1.5)*s,0,n,1.1*s,n,t%2?a:o),e(0,(3.2+t*1.5)*s,0,n*.6,.5*s,n*.6,t%2?o:a)}e(0,8.2*s,0,.8*s,+s,.8*s,a)},mush:(n,r=1)=>{t(0,0),e(0,0,0,1.1*r,3*r,1.1*r,0xf6ead6),e(0,2.8*r,0,3.8*r,.9*r,3.8*r,n),e(0,3.7*r,0,2.6*r,.7*r,2.6*r,n);for(let[t,n]of[[-1.1,1.92],[.9,1.92],[-.2,-1.92]])e(t*r,3*r,n*r,.7*r,.5*r,.12,0xffffff,{plain:1});for(let[t,n]of[[-.6,.4],[.6,-.5]])e(t*r,4.4*r,n*r,.7*r,.14,.7*r,0xffffff,{plain:1})},palm:()=>{r(`palm`),t(0,0);let n=0;for(let t=0;t<5;t++)e(n,t*1.05,0,.75,1.1,.75,t%2?0xb57a3e:0xa56b32),n+=.16;for(let t=0;t<6;t++){let r=t/6*6.283;e(n+Math.cos(r)*1.4,4.9,-Math.sin(r)*1.4,2.6,.22,.8,t%2?4179002:3124782,{ry:r,plain:1}),e(n+Math.cos(r)*2.8,4.45,-Math.sin(r)*2.8,1,.22,.7,3120686,{ry:r,plain:1})}for(let t of[-.4,.4])e(n+t,4.5,.3,.5,.5,.5,7292194,{plain:1})},cactus:()=>{t(0,0),e(0,0,0,1.1,4,1.1,4173370),e(1.05,1.5,0,1.1,.7,.7,4173370),e(1.35,2.1,0,.7,1.3,.7,5555786),e(-1,2,0,1,.7,.7,4173370),e(-1.25,2.6,0,.7,1,.7,5555786),e(0,4,0,.5,.35,.5,0xff5aa8,{plain:1})},grave:()=>{t(0,0,1),e(0,0,0,1.6,.3,1.2,4870238),e(0,.3,-.1,1.2,1.5,.45,0x9aa3b2),e(0,1.8,-.1,.8,.3,.45,0x9aa3b2),e(0,.8,.15,.16,.8,.06,4080464,{plain:1}),e(0,1.15,.15,.55,.16,.06,4080464,{plain:1})},dead:n=>{r(`dead`),t(0,0),e(0,0,0,.8,4.6,.8,n,i),e(.9,2.4,0,1.6,.45,.45,n,{rz:.35}),e(-.9,3.2,.1,1.6,.45,.45,n,{rz:-.4}),e(1.6,2.7,0,.4,1.3,.4,n),e(-1.6,3.5,.1,.4,1.2,.4,n),e(.15,4.4,0,.4,1.2,.4,n,{rz:-.2})},pumpkin:(n=1,r=!0)=>{if(t(0,0,1),e(0,0,0,1.9*n,1.5*n,1.4*n,0xff8a12),e(0,.05,0,1.4*n,1.4*n,1.9*n,0xf57a06),e(0,1.45*n,0,.35,.5,.35,3840534,{plain:1}),r){for(let t of[-.35,.35])e(t*n,.85*n,.96*n,.32*n,.3*n,.06,0xffe24a,{glow:1});e(0,.4*n,.96*n,.9*n,.2*n,.06,0xffe24a,{glow:1})}},crystal:(n,r=1)=>{t(0,0);for(let[t,i,a,o,s]of[[0,0,4.4,1.1,.06],[.75,.3,2.8,.75,-.3],[-.7,.2,2.4,.7,.35],[.1,-.7,2,.6,.1]])e(t*r,-.1,i*r,o*r,a*r,o*r,n,{rz:s,dia:1}),e((t-Math.sin(s)*a*.5)*r,(a-.1)*r,i*r,o*.55*r,.45*r,o*.55*r,0xffffff,{rz:s,glow:1})},lolly:n=>{t(0,0),e(0,0,0,.5,3.4,.5,0xffffff);for(let[t,r,i,a]of[[2.6,1.6,3.6,n],[1.6,2.6,3.1,n]])e(0,i,0,t,r,.8,a);e(0,3.7,0,1.5,1.4,.92,0xffffff),e(0,4,0,.8,.8,1.02,n)},cane:()=>{t(0,0);for(let t=0;t<6;t++)e(0,t*.7,0,.8,.7,.8,t%2?0xffffff:0xff3a5a);e(.75,3.9,0,2.2,.75,.8,0xff3a5a),e(1.5,3.2,0,.75,.75,.8,0xffffff)},pool:(t,n)=>{e(0,.05,0,3.4,.1,2.6,t,n?{glow:1}:{plain:1}),e(.4,.05,1.3,2.2,.1,1.2,t,n?{glow:1}:{plain:1})},castle:()=>{t(0,0,1),e(0,0,0,1.9,.9,1.9,0xf0cd7a);for(let t of[-.7,.7])for(let n of[-.7,.7])e(t,.9,n,.55,.8,.55,0xf7dc95);e(0,.9,0,.8,1.1,.8,0xf7dc95),e(0,2,0,.08,.8,.08,9061666,{plain:1}),e(.3,2.45,0,.55,.35,.05,0xff3a3a,{plain:1})},umbrella:()=>{t(0,0),e(0,0,0,.2,3.2,.2,0xffffff,{plain:1});for(let t=-2;t<=2;t++)e(t*.75,3.1+(2-Math.abs(t))*.22,0,.77,.25,3.2,t%2?0xffffff:0xff4a3a)},hut:(t,r,a)=>{n(-1,1,-1,1,2),e(0,0,0,5.4,3.6,4.8,t,i),e(0,0,2.45,1.3,2.3,.2,5910298,{plain:1});for(let t of[-1.7,1.7])e(t,1.4,2.45,.9,.9,.16,0xffe27a,{glow:1});for(let t=0;t<4;t++)e(0,3.5+t*.8,0,6.8-t*1.7,.85,5.6,t%2?r:a);e(1.6,4.6,-1.2,.8,2.4,.8,0x9aa3ae)}}}var vd=[0,2,5,8];function yd({isle:e,ground:t,parts:n,solid:r,used:i,trees:a,chests:o,houses:s,pit:c,gate:l,n:u}){let d=(e,t)=>e*1e3+t,f=new Map(t.map(([e,t])=>[d(e,t),0])),p=new Map,m=e=>{let t=e;for(;p.has(t)&&p.get(t)!==t;)t=p.get(t);for(;p.get(e)!==t&&e!==t;){let n=p.get(e);p.set(e,t),e=n}return t},h=`дім`,g=(e,t)=>{e=m(e),t=m(t),e!==t&&(e===h&&([e,t]=[t,e]),p.set(e,t),p.has(t)||p.set(t,t))},_=(e,t,n)=>{f.has(d(e,t))&&g(d(e,t),n)};for(let e of n){let t=e.m.elements;if(t[13]-e.h/2>1.2)continue;let n=(Math.abs(t[0])*e.w+Math.abs(t[8])*e.d)/2-.1,r=(Math.abs(t[2])*e.w+Math.abs(t[10])*e.d)/2-.1,i=e.x0||e.z0?d(e.x0,e.z0):h;for(let e=Math.round((t[12]-n)/2);e<=Math.round((t[12]+n)/2);e++)for(let n=Math.round((t[14]-r)/2);n<=Math.round((t[14]+r)/2);n++)_(e,n,i)}for(let e of s){let t=Math.floor(e.hw/2),n=Math.floor(e.hd/2);for(let r=-t;r<=t;r++)for(let t=-n;t<=n;t++)_(e.x+r,e.z+t,d(e.x,e.z));for(let[t,n]of e.zombies)_(t,n,d(e.x,e.z))}for(let[e,t,n]of r.values())if(t===0)for(let[t,i]of[[1,0],[0,1]])r.has([e+t,0,n+i].join())&&_(e+t,n+i,d(e,n));for(let[e,t,n]of i){let r=Math.max(0,n-1),i=Math.ceil(r),a=Math.round(e),o=Math.round(t);for(let n=-i;n<=i;n++)for(let s=-i;s<=i;s++)Math.hypot(a+n-e,o+s-t)<=r&&_(a+n,o+s,d(a,o))}let v=e.ax-e.x,y=e.az-e.z,b=[0,5,6,9][e.tier];for(let[n,r]of t)(Math.hypot(n-v,r-y)<=b||c&&Math.hypot(n-c.x,r-c.z)<c.r+3||l&&(e.biome===`ice`?Math.abs(n)+Math.abs(r)<31:Math.max(Math.abs(n),Math.abs(r))<26))&&g(d(n,r),h);let x=vd[e.tier],S=[0,4.5,9,13][e.tier],C=u*2.7,w=(e,t)=>Math.sin(e/S+C)*Math.cos(t/S-C*1.3)+.55*Math.sin((e+t*.6)/S*1.7+C*2)+.3*Math.cos((e*.5-t)/S*2.6-C),T=new Map;for(let[n,r]of t){let t=Math.max(0,Math.min((e.r-Math.hypot(n,r))/2,(w(n,r)*.5+.62)*x)),i=m(d(n,r)),a=T.get(i)??T.set(i,[0,0]).get(i);a[0]+=t,a[1]++,f.set(d(n,r),t)}let E=new Map([...T].map(([e,[t,n]])=>[e,e===m(h)?0:Math.round(t/n)])),D=t.map(([e,t])=>m(d(e,t)));t.forEach(([e,t],n)=>f.set(d(e,t),E.get(D[n])));let O=new Map(t.map(([e,t],n)=>[d(e,t),D[n]])),k=[];for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)(e||t)&&e*e+t*t<=5&&k.push(e*1e3+t);for(let e=!0,n=0;e&&n<60;n++){e=!1;for(let n=0;n<t.length;n++){let r=D[n],i=E.get(r);if(!i)continue;let a=d(...t[n]);for(let e of k){let t=O.get(a+e);t!==void 0&&E.get(t)+1<i&&(i=E.get(t)+1)}i<E.get(r)&&(E.set(r,i),e=!0)}}let A=(e,t)=>{let n=O.get(d(Math.round(e),Math.round(t)));return n===void 0?0:E.get(n)};for(let e of n){let t=A(e.x0,e.z0);t&&(e.m.elements[13]+=t*2)}let ee=[...r.values()].map(([e,t,n])=>[e,t+A(e,n),n]);r.clear();for(let e of ee)r.set(e.join(),e);for(let e of a)e.y=A(e.a,e.c);for(let e of o)e.y+=A(e.a,e.c);for(let e of s)e.y=A(e.x,e.z),e.cells&&=e.cells.map(([t,n,r])=>[t,n+e.y,r]),e.zombies=e.zombies.map(([e,t])=>[e,t,A(e,t)]);let j=[];for(let[e,n]of t)for(let t=0,r=A(e,n);t<r;t++)j.push([e,t,n]);return{hills:j,at:A}}var bd={glow:1},G={plain:1},xd={dia:1},Sd=(e,t,n)=>[[e,t],[t,-e],[-e,-t],[-t,e]][(n%4+4)%4],Cd=(e,t)=>t?t>0?2:0:e>0?3:1;function wd(e,t,n,r){return t===3&&e===`lava`?[-n*22,-r*22,-6]:t===3&&e===`desert`?Sd(0,-5,Cd(n,r)):t===3&&e===`ice`?Sd(0,-4,Cd(n,r)):t===3&&e===`taiga`?Sd(0,-13,Cd(n,r)):[0,0]}function Td(e){if(e.tier!==3||e.biome!==`lava`)return null;let[t,n]=wd(`lava`,3,e.sx,e.sz);return{x:t,z:n,r:22,deep:6,depth:(e,r)=>{let i=Math.atan2(r-n,e-t),a=Math.hypot(e-t,r-n)+Math.sin(i*4)*.35;return a<15?6:a<17.6?3:a<19.9?2:+(a<22)}}}var Ed=`wood`,Dd=`gold`,Od=`diamond`;function kd(e,{b:t,at:n,R:r,k:i,solid:a,used:o,plant:s,chests:c,houses:l,pit:u}){let{sx:d,sz:f,tier:p}=e,m=Cd(d,f),h=(e,t)=>Sd(e,t,m),g=e=>e[r()*e.length|0],_=(e,t,n,r,i={})=>{c.push({kind:e,a:t,c:n,r:(r%4+4)%4,back:0,y:0,...i})},v=(e,t,n,r,i,a={})=>l.push({x:e,z:t,hw:n,hd:r,zombies:i,cells:null,...a});function y(e,r,i,o,s){n(e,r,i*Math.PI/2);let c=new Map,l=(e,t,n)=>o.has(e+`,`+t+`,`+n);for(let t of o){let[n,o,s]=t.split(`,`).map(Number),[u,d]=Sd(n,s,i);l(n+1,o,s)&&l(n-1,o,s)&&l(n,o,s+1)&&l(n,o,s-1)&&l(n,o+1,s)&&(o===0||l(n,o-1,s))||(a.set([e+u,o,r+d].join(),[e+u,o,r+d]),c.has(o)||c.set(o,new Set),c.get(o).add(n+`,`+s))}for(let[e,n]of c)for(let r of[...n].map(e=>e.split(`,`).map(Number)).sort((e,t)=>e[1]-t[1]||e[0]-t[0])){let[i,a]=r;if(!n.has(i+`,`+a))continue;let o=1,c=1;for(;o<5&&n.has(i+o+`,`+a);)o++;e:for(;c<5;){for(let e=0;e<o;e++)if(!n.has(i+e+`,`+(a+c)))break e;c++}for(let e=0;e<o;e++)for(let t=0;t<c;t++)n.delete(i+e+`,`+(a+t));let[u,d]=s(e,i,a),f=(e,t)=>{for(let n=0;n<e;n++)if(!l(...t(n)))return!0;return!1},p=[(e=>{for(let t=0;t<o;t++)for(let n=0;n<c;n++)if(!l(...e(t,n)))return!0;return!1})((t,n)=>[i+t,e+1,a+n])&&`top`,f(c,t=>[i-1,e,a+t])&&`left`,f(c,t=>[i+o,e,a+t])&&`right`,f(o,t=>[i+t,e,a+c])&&`front`,f(o,t=>[i+t,e,a-1])&&`back`].filter(Boolean);t(2*i+o-1,e*2,2*a+c-1,o*2,2,c*2,g(u),{...d,faces:p})}}let b=()=>{let e=new Set;return e.box=(t,n,r,i,a,o)=>{for(let s=t;s<=n;s++)for(let t=r;t<=i;t++)for(let n=a;n<=o;n++)e.add(s+`,`+t+`,`+n);return e},e.cut=(t,n,r,i,a,o)=>{for(let s=t;s<=n;s++)for(let t=r;t<=i;t++)for(let n=a;n<=o;n++)e.delete(s+`,`+t+`,`+n);return e},e};function x(e,t,r,i,s,c,{roof:u=!0,ch:d=[],zs:f=[],look:p,tall:m=2,k:h=1}={}){let g=(n,i)=>{let[a,o]=Sd(n,i,r);return[e+a,t+o]},v=[],y=new Set,b=(i-1)/2,x=(s-1)/2;for(let[e,t,n,i=0]of d){let[a,o]=g(e,t);y.add(a+`,`+o),_(n,a,o,r+i,{back:.35})}for(let e=-b;e<=b;e++)for(let t=-x;t<=x;t++){let[n,r]=g(e,t);u&&a.set([n,m,r].join(),[n,m,r]);for(let e=+!!y.has(n+`,`+r);e<m;e++)v.push([n,e,r])}l.push({x:e,z:t,r,hw:r%2?s:i,hd:r%2?i:s,shape:c,cells:v,zombies:f.map(([e,t])=>g(e,t)),look:p}),o.push([e,t,Math.hypot(i,s)/2+1]);let[S,C]=g(0,x+1.5);o.push([S,C,2]),n(e,t,r*Math.PI/2,h)}let S=(e,t,n,r=.9)=>{let i=e-.05,a=t-.05,o=.3;return[[-i,i,-a,-a+o,n],[-i,-i+o,-a,a,n],[i-o,i,-a,a,n],[-i,-r,a-o,a,n],[r,i,a-o,a,n]]},C=(e,t,n)=>o.every(([r,i,a])=>Math.hypot(r-e,i-t)>=n+a),w=(e,t)=>[0,1].some(n=>a.has([e,n,t].join()));function T(e,t,i,a,c){let l=0;e=Math.round(e*[1,1,1.6,1.5][p]);for(let u=0;u<7e3&&l<e;u++){let e=r()*6.283,u=i+r()*(a-i),d=Math.round(Math.cos(e)*u),f=Math.round(Math.sin(e)*u);if(w(d,f)||!C(d,f,c))continue;o.push([d,f,c]);let m=t[l%t.length];m.tree?s(m.tree,d,f,m.make,O()):(n(d,f,0),n.turn(d,f,Math.atan2(-d,-f),p===1?1.1:1.25),m()),l++}}let E=(e,t)=>({tree:e,make:t}),D=e.r-2,O=()=>p===1?1.1+r()*.25:1.25+r()*.65,k=p===2?1.32:1,A=(e,t)=>h(Math.round(e*k),Math.round(t*k)),ee=(e,t)=>{for(let[n,r,...i]of e){let[e,a]=h(n,r);Math.hypot(e,a)>D||w(e,a)||(t(e,a,...i),o.push([e,a,1.4]))}},j=(e,t,n,r,i)=>{let a=Math.ceil(Math.hypot(n-e,r-t));for(let s=0;s<=a;s++)o.push([...h(e+(n-e)*s/(a||1),t+(r-t)*s/(a||1)),i])},te=(e,t,n,r)=>{for(let i=t;i<=n;i++)o.push([...Sd(0,i,m+e),r])},M=(r,i,a,o,s)=>{n(0,0,m*Math.PI/2);for(let n=i,c=0;n<a;n+=2,c++)for(let i=-o;i<=o;i+=2)Math.hypot(r+i,n)<e.r-1&&t((r+i)*2,.02,n*2+1,3.96,.07,3.92,s[(c+(i+o)/2)%s.length],G);j(r,i,r,a,o+1.4)};function N(e,t,n,r,i){let a=Math.abs(e)>Math.abs(t)?e>0?3:1:t>0?2:0,[c,l]=Sd(0,1,a),[u,d]=Sd(1,0,a);s(r.tree,e,t,r.make,1.5),_(n,e+c,t+l,a),o.push([e+c,t+l,2.6]),v(e+c+u,t+l+d,1,1,[[e+c*2+u,t+l*2+d]],{look:i,wake:5})}let P=E(`ЯЛИНКА`,()=>i.pine(6109728,2058810,2850632,.95+r()*.45)),ne=E(`ЗИМОВА ЯЛИНКА`,()=>i.pine(6967360,0xffffff,0xd3e6f7,.85+r()*.35)),re=E(`ДУБ`,()=>i.tree(8013092,3120691,4636732,.9+r()*.35)),ie=E(`КЛЕН`,()=>i.tree(7290912,0xe8742a,0xf7a02e,.85)),ae=E(`САКУРА`,()=>i.tree(5910330,0xf58ad0,0xffb3e4,.95+r()*.3)),oe=E(`АКАЦІЯ`,()=>i.acacia()),se=E(`ПАЛЬМА`,()=>i.palm()),ce=E(`СУХЕ ДЕРЕВО`,()=>i.dead(9071176)),F=E(`ЛАВОВЕ ДЕРЕВО`,()=>i.lavaTree()),le=e=>()=>{i.block(0,0,1),e()},ue=le(()=>{t(0,0,0,1.6,1.3,1.6,0xffffff),t(0,1.3,0,1.2,1,1.2,0xf1f7ff),t(0,2.3,0,.85,.8,.85,0xffffff),t(0,2.65,.6,.14,.14,.5,0xff8a1a,G);for(let e of[-.2,.2])t(e,2.82,.44,.12,.12,.05,2238e3,G);t(0,3.1,0,1,.1,1,2830140,G),t(0,3.2,0,.65,.55,.65,2830140,G),t(0,2.2,0,1,.2,1,0xe8382c,G);for(let e of[-1,1])t(e,1.7,0,1,.12,.12,7292194,{plain:1,rz:e*.5})}),de=(e,n)=>le(()=>{t(0,0,0,2,1.1,1.7,e),t(.2,1.1,-.1,1.2,.5,1,n),t(-.9,0,.7,.8,.6,.8,n)}),fe=(e,n,r)=>le(()=>{t(0,0,0,1.6,.35,1.6,n);for(let n=0;n<r;n++)t(n%2*.05,.35+n*.9,0,1.05,.88,1.05,e);r>3?t(0,.35+r*.9,0,1.5,.35,1.5,n):t(1.2,0,.9,1.5,.9,.95,e,{ry:.5})}),pe=le(()=>{for(let[e,n]of[[-.62,0],[0,0],[.62,0],[-.31,.55],[.31,.55],[0,1.1]]){t(e,n,0,.56,.54,2.6,9066032);for(let r of[-1.32,1.32])t(e,n+.1,r,.36,.34,.05,0xe8c08a,G)}}),me=le(()=>{t(0,0,0,1,.8,1,8014376,xd),t(0,.8,0,.9,.06,.9,0xe8c08a,G),t(.2,.86,.1,.1,.9,.1,0x9a6a3a,{plain:1,rz:-.5}),t(.65,1.5,.1,.5,.3,.12,0xb4bac4,{plain:1,rz:-.5})}),he=e=>()=>{t(0,0,0,4.4,.16,3.4,e,G),t(.3,.16,.1,2.8,.14,2,e,G)},ge=(e,n,r)=>{t(e,n,r,.18,.9,.18,5912608,G),t(e,n+.9,r,.34,.36,.34,0xff8a1a,bd),t(e,n+1.2,r,.2,.28,.2,0xffe27a,bd)},_e=[0xe9bd76,0xdfae64,0xf0c987];function ve(e,n,i,a,o,s,c){let l=a>3,u=s===`ok`?6:s===`half`?5:3,d=[],f=a-.15,p=o-.15,m=.4,h=(e,t,n,i,a)=>{let o=a?t-e:i-n,c=Math.max(1,Math.round(o/1.1)),l=u;for(let f=0;f<c;f++){let p=o/c;l=s===`ok`?u:Math.max(.5,Math.min(u+.4,l+(r()-.56)*1.7)),(f===0||f===c-1)&&(l=Math.max(l,u*.85)),d.push(a?[e+f*p,e+(f+1)*p,n,i,l]:[e,t,n+f*p,n+(f+1)*p,l])}};h(-f,f,-p,-p+m,1),h(-f,-f+m,-p+m,p,0),h(f-m,f,-p+m,p,0),h(-f,-1.4,p-m,p,1),h(1.4,f,p-m,p,1);let _=-(o-1)/2;x(e,n,i,a,o,d,{roof:s===`ok`,tall:3,ch:c?[[+!!l,_,c]]:[],zs:[[-1,o>3?0:_],[1,+(o>3)]]});let v=g(_e);t(0,0,0,a*2-.4,.07,o*2-.4,0xc99a58,G);let y=0;for(let[e,n,r,i,a]of d)t((e+n)/2,0,(r+i)/2,n-e,a,i-r,y++%3?v:g(_e),y%2?{}:G);if(s===`ok`){t(0,6,0,a*2+.4,.5,o*2+.4,0xcf9c55);for(let e of[-1,1])for(let n of[-1,1])t(e*(a-.2),6.5,n*(o-.2),.8,.7,.8,0xe9bd76,G);t(0,3.6,o-.35,2.8,2.4,.4,v,G);for(let e=-a+1.2;e<a-.5;e+=1.6)t(e,5.4,o+.3,.2,.2,.9,8014376,G);if(l){for(let e of[-1,1])t(e*a*.55,2.6,o-.1,1,1.5,.16,4862752,G);t(-1,6.5,-.6,a*.95,3.4,o*1.05,g(_e)),t(-1,9.9,-.6,a*.95+.4,.35,o*1.05+.4,0xcf9c55,G),t(-1,7.3,-.6+o*.525,.9,1.1,.1,4862752,G)}}else{for(let e=0;e<5;e++)t((r()-.5)*(a*2+2),0,o+.8+r()*1.4,.5+r()*.5,.35+r()*.3,.5+r()*.4,g(_e),{plain:1,ry:r()*3});t(-f+.9,0,-p+.9,1.5,.4,1.3,0xf4c878,G),s===`half`&&(t(.6,u-.4,0,a*2-.3,.22,.25,8014376,{plain:1,rz:.06}),t(.2,u-.5,-1.2,a*2-.3,.22,.25,8014376,{plain:1,rz:-.05}))}}function ye(e,r){let[a,s]=h(e,r);n(a,s,m*Math.PI/2),i.rect(-1,1,-1,1,4);let c=0xe8c48a,l=0xd8ac6c;t(0,0,0,5.8,1.6,5.8,l),t(0,1.6,-1.6,4.6,6.4,1.8,l),t(0,1.6,.2,4,2.4,3,c);for(let e of[-1,1])t(e*1.05,1.6,2.1,1.4,3,1.2,c),t(e*1.05,1.6,2.7,1.4,.7,1.4,l),t(e*2,4.6,.4,.9,3,1,c),t(e*1.6,4.1,1.5,.8,.7,2,c),t(e*1.25,7.6,0,.7,2.4,1.4,3107544);t(0,4,-.2,3,3.6,1.8,c),t(0,7.6,0,1.9,2,1.8,c),t(0,9.4,0,2.7,.8,2.2,0xffc21a),t(0,10.2,.9,.4,.9,.4,0xffd21f);for(let e of[-.45,.45])t(e,8.5,.92,.45,.25,.06,1844272,G);t(0,6.6,.95,.5,1.1,.4,3107544),o.push([a,s,3.4])}function be(){let e=b();for(let t=0;t<20;t++)e.box(-24+t,24-t,t,t,-24+t,24-t);e.cut(-11,11,0,6,-11,11).cut(-2,2,0,3,12,24).cut(-2,2,0,3,-24,-12).cut(12,24,0,3,-2,2).cut(-24,-12,0,3,-2,2).cut(-2,2,7,20,-2,2);for(let t of[-1,1])e.cut(Math.min(t*12,t*13),Math.max(t*12,t*13),0,1,-6,-6),e.cut(t>0?14:-17,t>0?17:-14,0,2,-8,-4);y(0,0,m,e,e=>[e===19?[0xffd21f,0xf7c62a]:e%2?[0xe2b268,0xdaa85c]:[0xefc683,0xe9bd76]]),n(0,0,m*Math.PI/2);for(let e of[-9,9])for(let n of[-9,9])t(e,40,n,1.6,1.6,1.6,0xe8a838),ge(e,41.6,n);for(let e of[-7.4,7.4])t(e,0,50.4,3.2,10.4,3.2,0xf7dca4),t(e,10.4,50.4,3.8,.9,3.8,0xe8a838,G),ge(e,11.3,50.4);t(0,8.2,49.6,13,2,1.4,0xe8a838),t(0,8.6,50.4,3.6,1.3,.16,3107544,G),t(0,8.9,50.5,1,.7,.16,0xffd21f,bd),t(0,.03,0,45.8,.06,45.8,0xd9a85e,G),t(0,.06,0,7,.05,7,0xfff0c4,G);for(let e of[-1,1]){for(let n of[-18,9,18]){t(e*22.94,2,n,.1,8,6,0xf7dca4,G);for(let[r,i,a]of[[-1.8,3,3107544],[.4,4.2,0xd8452c],[1.8,2.8,2792042],[-.6,6.4,0xe8a838],[1.6,7.2,3107544],[-1.8,5,0xd8452c],[.6,8.4,2792042]])t(e*22.84,i,n+r,.1,1.2,.9,a,G);ge(e*22.6,4,n+4.4)}for(let n of[-9,-4,4,9]){let[r,i]=h(e*8,n);for(let e=0;e<7;e++)a.set([r,e,i].join(),[r,e,i]);t(e*16,0,n*2,2,.9,2,0xe8a838);for(let r=0;r<6;r++)t(e*16,.9+r*1.95,n*2,1.5,1.9,1.5,r%2?0xe9bd76:0xf7dca4);t(e*16,12.6,n*2,2,1.4,2,3107544)}t(e*20,0,-20.6,4,2.2,3,0xffd21f),t(e*20.6,0,-17.4,2.4,1.3,2.2,0xffc21a),t(e*12,0,-21.4,1.4,1,1.4,0xfff0a0)}for(let e=0;e<4;e++){n(0,0,(m+e)*Math.PI/2),t(0,8.6,22.2,3.6,3.6,1.6,0xffd21f);for(let e of[-1,1])t(e*2.5,8.4,22.2,1.3,4.4,1.4,3107544,G),t(e*.8,10.6,21.36,.8,.4,.1,1844272,G);if(t(0,9.3,21.36,1.3,.3,.1,0xb5763c,G),t(0,.03,36,9.8,.06,26,0xd9a85e,G),e){te(e,24,29,3);for(let e of[-6.4,6.4])t(e,0,49.6,2.4,8.6,2.2,0xf7dca4),ge(e,8.6,49.6);t(0,8.2,49.5,11,1.5,1.4,0xe8a838)}}n(0,0,m*Math.PI/2);let[c,l]=h(17,-6);_(Od,c,l,m+3),[c,l]=h(-17,-6),_(Od,c,l,m+1),v(0,0,22,22,[[-7,4],[7,4],[-5,9],[5,9]].map(([e,t])=>h(e,t)));for(let e=-24;e<=24;e+=4)for(let t=-24;t<=24;t+=4)o.push([e,t,4.5]);M(0,25,60,4,[0xe8c890,0xdcb878,0xf0d4a0]),n(...h(0,55),m*Math.PI/2);for(let e of[-1,1]){for(let[n,r]of[[5,5],[6,5],[7,5],[8,4],[9,3],[10,3],[11,2],[12,3],[13,1]])i.block(e*n,0,r),t(e*n*2,0,0,2,r*2,2,g(_e)),o.push([...h(e*n,55),1.3]);ge(e*12,10,0)}t(0,9,0,19,1.8,2,0xe0b068),t(0,10.8,0,7,1.8,1.6,0xe8a838),t(0,11,.85,1.8,1.3,.1,3107544,G);for(let e of[-1,1])ye(e*8,28);ee([33,37,41,45,49].flatMap(e=>[[-6,e],[6,e]]),(e,t)=>{n(e,t,0,1.4),fe(0xf7dca4,0xe0b878,1+((e*7+t*3)%4+4)%4)()});for(let[e,t,n,r,i,a,o]of[[-12,34,7,7,1,`ok`,Dd],[12,34,7,7,3,`half`,Ed],[-12,43,7,7,1,`half`,Ed],[12,43,7,5,3,`ok`,null],[-22,33,5,7,1,`ok`,null],[22,33,7,5,0,`ok`,Ed],[-22,43,7,5,2,`low`,null],[22,43,5,5,2,`half`,null],[-31,24,7,5,1,`half`,null],[-31,14,7,7,1,`ok`,Ed],[-31,4,5,5,1,`low`,null],[-31,-6,7,5,1,`ok`,null],[-31,-16,7,7,1,`half`,Od],[-42,20,5,5,1,`ok`,null],[-42,10,7,5,1,`low`,null],[-42,0,7,7,1,`ok`,Dd],[-42,-11,5,5,1,`half`,null],[-53,4,5,5,1,`half`,null],[-53,-6,5,5,1,`ok`,null],[32,21,7,5,3,`ok`,null],[43,20,5,5,3,`half`,null],[31,-14,7,7,3,`ok`,Dd],[42,-14,7,5,3,`low`,null],[32,-25,5,5,3,`half`,null],[52,-8,5,5,3,`ok`,null],[-22,-33,7,5,2,`ok`,null],[-33,-28,5,5,1,`low`,null]])ve(...h(e,t),((m+i)%4+4)%4,n,r,a,o);n(...h(38,3),m*Math.PI/2),t(0,.02,0,36,.06,38,0xdcb878,G),t(0,.04,0,28,.06,30,0xe8c890,G),[[31,9,0xd8452c],[38,11,3116528],[45,9,0xe8a838],[31,-4,2792042],[38,-5,9063904],[45,-4,0xd8452c]].forEach(([e,r,a],o)=>{n(...h(e,r),m*Math.PI/2,1.5),i.block(0,0),i.block(1,0),t(1,0,0,3.6,1,1.3,0xa8703c);for(let e of[-.8,2.8])for(let n of[-.9,.9])t(e,0,n,.2,3,.2,8014376,G);for(let e=0;e<5;e++)t(-.7+e*.85,2.9,0,.85,.22,2.8,e%2?0xfff6e0:a,G);for(let e=0;e<3;e++)t(e*1.1-.1,1,0,.8,.45,.8,[0xe8862a,0x9a3a4a,6991418,0xffd21f][(o+e)%4],G)}),n(...h(38,3),m*Math.PI/2,1.6),i.rect(-1,1,-1,1,1);for(let[e,n,r,i]of[[0,1.5,3.8,.7],[0,-1.5,3.8,.7],[1.5,0,.7,2.4],[-1.5,0,.7,2.4]])t(e,0,n,r,1.1,i,0xe9bd76);t(0,.5,0,2.6,.2,2.6,4179176,G),t(0,0,0,.8,2.6,.8,0xf7dca4),t(0,2.6,0,1.4,.4,1.4,0xffd21f),j(30,3,46,3,9),n(...h(4,-42),m*Math.PI/2);for(let[e,n]of[[32,18],[24,24]])t(0,.02,0,e,.06,n,0xe0ac5c,G);for(let[e,n]of[[27,12],[19,18],[23,15]])t(0,.05,0,e,.07,n,4179176,G);for(let[e,n]of[[-7,2],[5,-3],[8,3]])t(e,.13,n,1.6,.06,1.4,3844170,G),t(e,.19,n,.6,.4,.6,0xff9ad8,G);return o.push([...h(4,-42),8]),ee([[-6,-42],[-5,-46],[-3,-50],[3,-52],[9,-51],[13,-46],[14,-41],[11,-35],[5,-33],[-2,-34],[-6,-37]],(e,t)=>s(se.tree,e,t,se.make,1.6+r()*.6)),T(50,[se,ce,()=>i.cactus(),he(0xffd68a),de(0xd9a860,0xefc683),()=>{t(0,.05,0,.9,.5,.7,0xf6ead6),t(.1,.15,.36,.2,.2,.05,3811866,G),t(-.2,.15,.36,.2,.2,.05,3811866,G)},()=>i.cactus(),se],27,D,2),{gate:{F:m,z:12,w:2,h:4,top:7,colors:[0xe0b068,3107544],style:`stud`,hall:(e,t)=>Math.max(Math.abs(e),Math.abs(t))<11.6||Math.abs(e)<18&&t<-3.4&&t>-8.6}}}function xe(){let e=b(),r=(e,t)=>Math.abs(e)+Math.abs(t);for(let t=0;t<15;t++)for(let n=-28;n<=28;n++)for(let i=-28;i<=28;i++)r(n,i)<=28-t*1.4+((n*3+i*5+t)%4==0?.6:0)&&e.add([n,t,i].join());for(let t=-15;t<=15;t++)for(let n=-15;n<=15;n++)r(t,n)<=15&&e.cut(t,t,0,5,n,n);e.cut(-2,2,0,3,12,29).cut(-2,2,0,3,-29,-12).cut(12,29,0,3,-2,2).cut(-29,-12,0,3,-2,2).cut(-2,2,6,15,-2,2);for(let t of[-1,1])e.cut(t*20-1,t*20+1,0,1,3,4);y(0,0,m,e,e=>e%2?[[0xf6fbff,0xe6f1fb]]:[[0x9fdcf4,9162992,0xb4e6f8],xd]),n(0,0,m*Math.PI/2);for(let[e,n,r,i,a,o]of[[12,0,18,3.4,-.2,0],[-12,0,18,3.4,.2,0],[0,-12,21,3.8,0,-.18],[8,7.4,11,2.6,-.22,.2],[-8,7.4,11,2.6,.22,.2],[7.4,-7.4,14,2.8,-.2,-.2],[-7.4,-7.4,14,2.8,.2,-.2]])t(e,27.5,n,i,r,i,8377589,{dia:1,rz:a,rx:o});for(let[e,n,r,i]of[[16,44,14,-.2],[-16,44,13,.2],[11,54,10,-.15],[-11,54,11,.15],[52,11,11,-.2],[52,-11,10,-.2],[-52,11,10,.2],[-52,-11,12,.2],[24,-40,13,-.2],[-24,-40,14,.2],[11,-56,12,-.1]])t(e,-.2,n,3.2,r,3.2,8379647,{dia:1,rz:i}),t(e+2.2,-.2,n+1,2,r*.55,2,0xb4ecff,{dia:1,rz:i*2});t(0,.03,14,24,.06,46,0xd4f1fc,G),t(0,.05,0,7,.06,7,0xffffff,G);for(let e of[-1,1])for(let[n,r,i]of[[18,-9,9],[19.5,8,7],[10,-18,10],[13,15,8]])t(e*n,0,r,2.2,i,2.2,n>16?0xb4ecff:8379647,{dia:1,rz:e*.12});for(let e=0;e<4;e++){n(0,0,(m+e)*Math.PI/2),t(0,8.2,56.4,13,1.4,1.8,0xffffff);for(let e of[-4.8,-2.8,-.4,2,4.4])t(e,6.6-e%1,56.6,.6,1.9,.6,0xb4ecff,G);e&&(t(0,.03,45,9.8,.06,30,0xd4f1fc,G),te(e,28,34,3))}n(0,0,m*Math.PI/2);let[a,s]=h(20,4);_(Od,a,s,m+2),[a,s]=h(-20,4),_(Od,a,s,m+2);for(let e=0;e<=28;e+=3)for(let[t,n]of[[e,28-e],[-e,28-e],[e,e-28],[-e,e-28],[e*.55,(28-e)*.55],[-e*.55,(28-e)*.55],[e*.55,(e-28)*.55],[-e*.55,(e-28)*.55]])o.push([t,n,5]);o.push([0,0,9]);for(let e of[-1,1])j(e*28,0,e*35,0,3);M(0,29,60,4,[0xcfe6f5,0xe0f0fa,0xc4dff0]),ee([31,36,41,46,51,56].flatMap(e=>[[-6,e],[6,e]]),(e,r)=>{n(e,r,0,1.6),i.block(0,0),t(0,0,0,1.1,.5,1.1,0xc9dcee),t(0,.5,0,.5,2.2,.5,0x9fdcf4,xd),t(0,2.7,0,.9,.9,.9,0xffe9a0,bd),t(0,3.6,0,1.3,.35,1.3,0xffffff)});let[c,l]=h(36,30);n(c,l,0);for(let[e,n]of[[40,22],[28,34],[35,29]])t(0,.03,0,e,.07,n,9428213,G);t(13,.05,6,3,.08,3,3112880,G);for(let e=0;e<9;e++)t(-13+e*3.2,.06,-8+e*5%15,4,.06,.2,0xffffff,{plain:1,ry:e});o.push([c,l,9]),n(c,l,m*Math.PI/2),i.rect(-1,1,-4,4,2);for(let e=-4;e<=4;e++){let n=6.4-Math.max(0,Math.abs(e)-1.5)*1.3;t(0,0,e*2,n-1.2,1.5,2,6109728),t(0,1.5,e*2,n,1.5,2,e%2?8014376:9066032);for(let r of[-1,1])t(r*(n/2-.15),3,e*2,.3,1,2,6964264)}t(0,3,-7,3.6,2.2,3.4,9066032),t(0,5.2,-7,4,.3,3.8,0xffffff,G),t(0,2.6,10.6,.5,.5,4,6964264,{rx:-.3});for(let[e,n]of[[-2,13],[4,11]])t(0,3,e,.7,n,.7,6964264),t(0,n-1,e,7,.4,.4,6964264,G),t(.2,n-6,e+.1,6,5,.16,0xdfe9f2,G),t(-1.8,n-6.4,e+.12,1.4,1.6,.18,9428213,G);let u=[Dd,Ed,Dd,Od,Ed,Dd,Ed,Dd],d={bear:1,hat:`polar`,skin:0xf4f8ff,ink:2764864};[[-18,38],[17,46],[46,9],[42,-16],[18,-42],[-17,-43],[-42,-17],[-46,11]].forEach(([e,t],n)=>N(...h(e,t),u[n],ne,d));let[f,p]=h(-34,28);n(f,p,0),t(0,.03,0,9,.07,9,0xc9dcee,G);for(let e=0;e<8;e++){let n=e/8*6.283;t(Math.cos(n)*2,0,Math.sin(n)*2,.9,.6,.9,0x9fb0c4,{plain:1,ry:n})}for(let[e,n,r]of[[-.5,1.6,0xff8a1a],[.4,2.2,0xffb03a],[0,1.2,0xffe27a]])t(e,.1,e*.6,.8,n,.8,r,bd);o.push([f,p,3]);for(let[e,r,a]of[[-42,29,1.5],[-34,37,1.7],[-27,24,1.4],[-37,20,1.5],[-22,-30,1.5],[33,-30,1.8],[40,-27,1.4]]){let[s,c]=h(e,r);n(s,c,Math.round(Math.atan2(f-s,p-c)/1.5708)*1.5708,a);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)i.block(e,t,e||t?1:2);for(let[e,n]of[[5,0],[4.4,1],[3.2,2],[1.6,3]])t(0,n,0,e,1.05,e,n%2?0xe6f1fb:0xffffff);t(0,0,2.7,1.7,1.5,.6,0xcfe6f5),t(0,0,3.02,1,1.1,.06,3493994,G),o.push([s,c,3.8])}return T(80,[ne,ne,he(0xffffff),de(0xc9dcee,0xffffff),ne,ue,ne,()=>{for(let[e,n,r]of[[0,3.4,1],[.7,2,.7],[-.6,1.5,.6]])t(e,-.1,e*.4,r,n,r,8379647,{dia:1,rz:-e*.2})},ne],30,D,2.1),{gate:{F:m,z:14,w:2,h:4,top:6,colors:[0x9fdcf4,0xffffff],style:`diamond`,hall:(e,t)=>Math.max(Math.abs(e),Math.abs(t))<13.2}}}function Se(){let e=d*22,a=f*22,s=new Map,c=b(),l=(t,n)=>s.get(t+`,`+n)??-u.depth(t+e,n+a),p=[27,23.4,20.3,17.6,15.3,13.3,11.5,9.8,8.2,6.6],m=Math.atan2(-f,-d)+.75,h=Math.PI*2,g=(e,t)=>p[t]+(Math.sin(e*3+t*.35)*.9+Math.sin(e*7-t*.5)*.45)*(1-t*.06),E=(e,t)=>Math.abs(((e-t)%h+h*1.5)%h-Math.PI),O=e=>m+e*2.75;for(let t=-30;t<=30;t++)for(let n=-30;n<=30;n++){let r=Math.hypot(t,n),i=Math.atan2(n,t),o=9;for(;o>=0&&r>g(i,o);)o--;if(o<0||Math.hypot(t+e,n+a)>D+.6)continue;let c=4*(o+1);if(r<4)c=36;else if(o>0&&o<9)for(let e of[1.45,-1.4])E(i,O(o)+e)*r<(o<4?.8:1.15)&&(c=4*o);s.set(t+`,`+n,c)}let k=[[1,0],[-1,0],[0,1],[0,-1]];for(let[e,t]of[...s]){let[n,i]=e.split(`,`).map(Number);if(t%4||t>36||Math.hypot(n,i)<5||!k.some(([e,r])=>l(n+e,i+r)<t-3)||k.filter(([e,r])=>l(n+e,i+r)===t).length<3)continue;let a=r();a<.35&&s.set(e,t-(a<.12?2:1))}let A=[];for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++)Math.max(Math.abs(e),Math.abs(t))>1&&Math.hypot(Math.max(0,Math.abs(e)-1),Math.max(0,Math.abs(t)-1))<=2&&A.push([e,t]);let ee=t=>{let n=new Int16Array(4900).fill(-9),r=(e,t)=>(e+35)*70+t+35,i=new Uint8Array(4900),o=[],s=A.map(([e,t])=>[e,t,Array.from({length:11},(n,r)=>[Math.round(e*(r+1)/12),Math.round(t*(r+1)/12)])]);for(let t=-31;t<=31;t++)for(let i=-31;i<=31;i++)Math.hypot(t,i)>=4&&Math.hypot(t+e,i+a)<D&&(n[r(t,i)]=l(t,i));for(let e of t)n[r(...e.split(`,`).map(Number))]=99;let c=(e,t)=>{let a=r(e,t);!i[a]&&n[a]>=0&&n[a]<99&&(i[a]=1,o.push([e,t]))};for(let e=-29;e<=29;e++)for(let t=-29;t<=29;t++)n[r(e,t)]===0&&c(e,t);for(let[e,t]of o){let a=n[r(e,t)];for(let[i,o]of k)n[r(e+i,t+o)]<=a+1&&c(e+i,t+o);if(a&&Math.hypot(e,t)<28)for(let[o,l,u]of s){let s=n[r(e+o,t+l)];s>a||s<a-2||i[r(e+o,t+l)]||u.every(([i,o])=>n[r(e+i,t+o)]<=a)&&c(e+o,t+l)}}return{list:o,has:e=>!!i[r(...e.split(`,`).map(Number))]}},te=(e,t)=>{let n=4*e,r=[];for(let e=-30;e<=30;e++)for(let i=-30;i<=30;i++)if(l(e,i)===n&&Math.hypot(e,i)>4.5&&k.some(([t,r])=>l(e+t,i+r)===n+4))for(let[a,o]of k)l(e+a,i+o)===n&&l(e+a*2,i+o*2)===n&&l(e+a*3,i+o*3)===n&&t.has(e+a*3+`,`+(i+o*3))&&r.push([e,i,a,o,Math.atan2(i,e)]);return r},M=m,N=(e,t)=>[2,1,0].forEach((n,r)=>s.set(e[0]+e[2]*n+`,`+(e[1]+e[3]*n),t+1+r));for(let e=0,t=ee(new Set);e<10;e++){let n=e?M+2.75:m,r=te(e,t).sort((e,t)=>E(e[4],n)-E(t[4],n)),i=null,a=-1;for(let t of r.filter((e,t)=>t%3==0).slice(0,14)){let n=[2,1,0].map(e=>t[0]+t[2]*e+`,`+(t[1]+t[3]*e));n.forEach((t,n)=>s.set(t,4*e+1+n));let r=ee(new Set),o=e===9?r.list.some(([e,t])=>l(e,t)===40)?9:-2:Math.max(-2,...te(e+1,r).map(e=>E(e[4],t[4])));if(n.forEach(t=>s.set(t,4*e)),o>a&&(a=o,i=t),o>1.9)break}if(!i)break;N(i,4*e),M=i[4],t=ee(new Set)}for(let[e,t]of s){let[n,r]=e.split(`,`).map(Number);t>0&&c.box(n,n,0,t-1,r,r)}y(e,a,0,c,e=>[e>36?[7024678,8009772,5909028]:e>29?[5909028,4859952,4468794,3482670]:e%4==3?[4863554,4468794,5257798,3811120]:[3811120,4468794,3022375,3482670,2628130]]),n(e,a,0),t(0,72.05,0,14,.6,10,0xffc01a,bd),t(0,72.04,0,10,.6,14,0xffc01a,bd),t(0,72.6,0,8,.3,8,0xfff0a0,bd);let P=(n,r,i,o=0)=>{let s=Math.hypot(n,r),c=new Set,u=[];for(let e=3.6;e<i;e+=.2){let t=Math.round(n/s*e)+o,i=Math.round(r/s*e)-o,a=u.at(-1);a&&a[0]===t&&a[1]===i||(a&&a[0]!==t&&a[1]!==i&&u.push([a[0],i]),u.push([t,i]))}let d=null;for(let[n,r]of u){let i=n+`,`+r;if(c.has(i)||Math.hypot(n+e,r+a)>D)continue;c.add(i);let o=l(n,r);if(d){let e=l(...d),i=n-d[0],a=r-d[1];e>o&&t(d[0]*2+i*1.04,o*2,d[1]*2+a*1.04,i?.12:1.9,(e-o)*2+.1,i?1.9:.12,0xff5a14,bd)}t(n*2,o*2,r*2,1.96,.1,1.96,(n+r)%2?0xff7a1a:0xff9a2a,bd),d=[n,r]}return d};n(e,a,0),P(-d,-f,50.4),P(-d,-f,50,1),P(-d,-f,50,-1);for(let[e,n]of[[d*.5,-f],[-d,f*.5]]){let r=P(e,n,31);if(r)for(let[e,n]of[[13,9],[9,13]])t(r[0]*2,.02,r[1]*2,e,.1,n,0xff7a1a,bd)}let ne=new Set,re=[Od,Od,Od,Dd,Dd,Dd,Ed,Ed],ie=[40,36,32,28,24,16,12,8],ae=[],oe=ee(ne);ie.forEach((t,n)=>{let i=oe.list.filter(([e,n])=>l(e,n)===t).map(e=>[e,r()]).sort((e,t)=>e[1]-t[1]).map(e=>e[0]);for(let[r,o]of i){if([[r,o],...k.flatMap(([e,t])=>[[r+e,o+t],[r+2*e,o+2*t]])].some(([e,t])=>l(e,t)%4==3))continue;let i=[0,1,2,3].find(e=>{let[n,i]=Sd(0,1,e);return l(r+n,o+i)===t&&(t===40||l(r-n,o-i)>t)});if(i==null)continue;let[s,c]=Sd(0,1,i),u=r+`,`+o;ne.add(u);let d=ee(ne);if(![[r+s,o+c],...ae].every(e=>d.has(e.join()))||!d.list.some(([e,t])=>l(e,t)===40))ne.delete(u);else{ae.push([r+s,o+c]),_(re[n],r+e,o+a,i,{y:t});break}}}),o.push([e,a,30],[u.x,u.z,23.5]),j(0,0,0,0,5),n(u.x,u.z,0,1,-6);for(let e=0;e<12;e++){let n=e/12*6.283+.2;for(let r=0;r<5;r++)t(Math.cos(n+r*.12*(e%2?1:-1))*(10.6+r*2.5),.02,Math.sin(n+r*.12*(e%2?1:-1))*(10.6+r*2.5),2.8,.08,.4,r%2?0xff9a2a:0xff5a14,{glow:1,ry:-n-r*.2})}for(let r=0;r<18;r++){let s=(r+.5)/18*6.283,c=Math.round(u.x+Math.cos(s)*23.4),l=Math.round(u.z+Math.sin(s)*23.4);if(!(Math.hypot(c,l)>D||w(c,l)||Math.hypot(c-e,l-a)<29)){if(n(c,l,0,1.7),i.block(0,0),r%2)t(0,0,0,1.4,.5,1.4,2891046),t(0,.5,0,.8,2,.8,4468794),t(0,2.5,0,1.7,.6,1.7,2891046),t(0,3.1,0,1.1,.9,1.1,0xff8a1a,bd),t(0,4,0,.6,.7,.6,0xffe27a,bd);else for(let[e,n,r]of[[0,4.6,1.5],[.7,2.8,1],[-.6,2,.9]])t(e,-.1,e*.6,r,n,r,3482670,{rz:-e*.2,rx:.12});o.push([c,l,1.4])}}for(let[e,r]of[[-11,4],[9,-8],[6,11],[-8,-9]]){n(u.x+e,u.z+r,e,1.5,-6);for(let e=0;e<4;e++)for(let n of[-1,1])t(n*.7,0,e*.7,.2,1.4-e*.2,.2,0xe8d8c0,{plain:1,rz:n*.3});t(0,0,-1.2,1.1,.9,1,0xf0e4d0);for(let e of[-.26,.26])t(e,.4,-1.72,.26,.26,.06,2891046,G)}for(let[e,t]of[[1,Dd],[-1,Ed]]){let r=e>0?d*24:-d*37,i=e>0?-f*37:f*24,a=Cd(r,i);_(t,r,i,a);let[s,c]=Sd(1,0,a),[l,u]=Sd(0,1,a);for(let e of[-1,1])n(r+s*e*3,i+c*e*3,0,1.4),fe(4468794,2891046,e>0?4:2)(),n(r+s*e*3-l*3,i+c*e*3-u*3,0,1.4),fe(4468794,2891046,e>0?2:4)();v(r,i,3,3,[[r+s+l,i+c+u],[r-s+l,i-c+u]],{wake:3}),o.push([r,i,5.4])}for(let[e,t]of[[d*8,-f*49],[-d*49,f*8],[d*45,-f*21],[-d*21,f*45],[d*34,-f*30],[-d*30,f*34]])Math.hypot(e,t)<D&&C(e,t,1.5)&&(v(e,t,1,1,[[e-1,t],[e+1,t]],{wake:5}),o.push([e,t,1.8]));for(let[e,n]of[[d*13,-f*42],[d*35,-f*40],[d*25,-f*48],[-d*42,f*13],[-d*40,f*35],[-d*48,f*25]]){if(!C(e,n,3.4))continue;let r=Cd(e,n),i=S(5,5,6,1.4);x(e,n,r,5,5,i,{tall:3,zs:[[-1,0],[1,0]]}),t(0,0,0,9.6,.08,9.6,3482670,G);for(let[e,n,r,a,o]of i)t((e+n)/2,0,(r+a)/2,n-e+.2,o,a-r+.2,4468794);t(0,3.8,4.8,3,2.2,.5,4468794);for(let e of[-1,1])t(e*4.86,2.4,0,.16,1.6,2,0xff8a1a,bd);for(let e=0;e<4;e++)t(0,6+e*1.1,0,11.4-e*2.9,1.15,11.4-e*2.9,e%2?2891046:5909028);t(2.6,8,-2,1.6,4,1.6,2891046),t(2.6,12,-2,1,.5,1,0xff7a1a,bd)}T(80,[F,de(2891046,4468794),F,()=>{i.pool(0xff7a1a,!0)},F,le(()=>{for(let[e,n,r]of[[0,4,1.3],[.8,2.4,.9],[-.7,1.7,.8]])t(e,0,e*.5,r,n,r,3482670,{rz:-e*.15})}),de(3482670,0xff7a1a)],8,D,2)}function Ce(){let e=b(),r=(t,n,r,i,a=4)=>e.box(t,n,0,a-1,r,i);for(let e of[-1,1]){r(-21,21,e*21,e*21),r(e*21,e*21,-21,21),r(e*10,e*10,-21,21);for(let t of[-12,-4])r(e>0?10:-21,e>0?21:-10,t,t)}r(-21,21,5,5),r(-10,10,-4,-4,6),r(-10,10,-21,-21,6);for(let e of[-1,1])r(e*10,e*10,-21,-4,6);e.box(-10,10,6,6,-21,-4),e.box(-10,10,4,4,-3,5);for(let t of[-1,1])e.box(t>0?11:-21,t>0?21:-11,4,4,-21,21);for(let t of[-1,1])for(let n of[-1,1]){let[r,i]=t>0?[19,24]:[-24,-19],[a,o]=n>0?[19,24]:[-24,-19];e.box(r,i,0,9,a,o),e.cut(t>0?19:-20,t>0?20:-19,0,3,n>0?19:-20,n>0?20:-19)}for(let t of[-1,1])e.box(t>0?4:-7,t>0?7:-4,0,8,20,23);e.cut(-2,2,0,2,20,22),e.cut(-3,3,3,3,21,21).box(-3,3,3,4,21,22),e.cut(-2,2,0,2,5,5),e.cut(-2,2,0,2,-4,-4);for(let t of[-1,1]){for(let n of[-12,-4])e.cut(t>0?14:-16,t>0?16:-14,0,2,n,n);e.cut(t*10,t*10,0,2,0,2),e.cut(t*10,t*10,0,2,12,14)}y(0,0,m,e,e=>[e>5?[8226712,8884642]:e%2?[9410986,0x98a2b3]:[8753056,9279400]]),n(0,0,m*Math.PI/2);let s=(e,n,r,i,a=2381386)=>{for(let o=0;o<6;o++)t(e,n+o*1.7,r,i*(1-o*.165),1.75,i*(1-o*.165),o%2?a:3107418);t(e,n+10.2,r,.3,4,.3,0xd9b04a,G),t(e+1.3,n+12.4,r,2.4,1.6,.16,0xd8352c,G)};for(let e of[-43,43])for(let n of[-43,43]){s(e,20,n,14);for(let r of[11,15])for(let i of[-2.4,2.4])t(e+i,r,n+Math.sign(n)*6.04,1.2,2.2,.14,0xffd86a,bd),t(e+Math.sign(e)*6.04,r,n+i,.14,2.2,1.2,0xffd86a,bd)}for(let e of[-11,11])s(e,18,43,9.6),t(e,8,47.08,2.4,6.4,.14,0xd8352c,G),t(e,10.4,47.18,1.2,1.2,.14,0xffd21f,G),ge(e-Math.sign(e)*5,3,47.2);for(let e of[-1,1]){for(let n=0;n<5;n++)t(e*32,10+n*1.5,0,20-n*3.8,1.55,72,n%2?2381386:3107418);for(let n of[-24,-8,8,24])t(e*39.5,10,n,4,4,4.4,9410986),t(e*41.55,11,n,.14,2,1.6,0xffd86a,bd),t(e*39.6,14,n,5,.9,5.4,2381386,G);for(let n=-32;n<=32;n+=8)t(e*43.06,4,n,.14,2.6,1.4,0xffd86a,bd)}t(0,14,-26,26,6,22,9410986),t(0,20,-26,18,8,16,8753056),s(0,28,-26,20);for(let e of[-9,-3,3,9])t(e,15.6,-14.94,1.6,3,.16,0xffd86a,bd);for(let e of[-5,0,5])t(e,22,-17.94,1.6,3.4,.16,0xffd86a,bd);for(let e=-36;e<=36;e+=3.6)(Math.abs(e)>17||e===0)&&t(e,10,42.6,1.8,1.5,1.4,8226712,G),Math.abs(e)>20&&t(e,10,-42.6,1.8,1.5,1.4,8226712,G),Math.abs(e)<20&&(t(e,14,-42.6,1.8,1.5,1.4,8226712,G),t(e,10,10.8,1.8,1.5,1.2,8226712,G));for(let e=-4.4;e<=4.4;e+=1.1)t(e,4.7,45.2,.22,1.5,.22,3817808,G);t(0,.03,-5,80,.06,74,0x9a8268,G),t(0,.04,26,38,.06,29.6,0x9aa48c,G),t(0,.05,6,6,.07,72,0xb02a2a,G);for(let e of[-3,3])t(e,.06,6,.36,.08,72,0xffd21f,G);for(let e of[-1,1]){for(let t of[14,24,36])ge(e*18.7,3.4,t);for(let r of[16,22])n(...h(e*5,r-5),m*Math.PI/2,1.2),t(0,0,0,.3,2.6,.3,8014376,G),t(0,1.5,0,1.8,.3,.3,8014376,G),t(0,.9,0,.9,1.1,.5,0xd8b06a,G),t(0,2.5,0,.6,.6,.6,0xe8c88a,G);n(0,0,m*Math.PI/2)}n(...h(-7,8),m*Math.PI/2,1.4),i.block(0,0,1);for(let e of[-1,1])t(e*.75,0,0,.35,1,1.85,0x9aa3b2),t(0,0,e*.75,1.2,1,.35,9410986),t(e*.8,1,0,.2,1.8,.2,8014376,G);t(0,.3,0,1.2,.1,1.2,4176096,G),t(0,2.8,0,2.4,.3,1.9,2381386),t(0,3.1,0,1.4,.3,1.2,3107418),n(0,0,m*Math.PI/2),t(0,0,-39,9,.8,3.4,5913226),t(0,.8,-39.6,4.4,1.7,2.4,0xffc21a),t(0,2.5,-40.4,4.4,6.4,.9,0xffc21a),t(0,2.8,-39.9,3.2,5,.3,0xb02a2a,G);for(let e of[-1.9,1.9])t(e,2.5,-39.4,.7,1.5,2.2,0xffd86a,G);for(let e of[-1,1]){for(let n of[-38,-30,-22,-14])ge(e*18.6,4,n),n>-38&&(t(e*18.92,4.4,n-4,.12,6,2.8,0xd8352c,G),t(e*18.82,6.6,n-4,.12,1.4,1.4,0xffd21f,G));for(let t of[-4,7])ge(e*18.6,3.4,t);for(let n of[-12,-35]){let[r,i]=h(e*8,n/2);a.set([r,0,i].join(),[r,0,i]),a.set([r,1,i].join(),[r,1,i]),t(e*16,0,n,1.9,.6,1.9,6253176),t(e*16,.6,n,1.1,2.4,.9,0x98a2b3),t(e*16,3,n,.9,.9,.9,8884642),t(e*16,.6,n+.9,.3,3.6,.2,0xdfe5ee,G)}}for(let e of[-1,1])for(let[r,i,a]of[[-20,-13,Od],[-11,-5,Dd],[-3,4,Ed],[6,20,e>0?Dd:Ed]]){let o=Math.round((r+i)/2)+(r===6?-3:0),s=h(e*20,o);_(a,...s,m+(e>0?3:1));let[c,l]=h(e*15.5,(r+i)/2),u=i-r+1;v(c,l,m%2?u:10,m%2?10:u,[h(e*17,o-2),h(e*14,o+1)],{wake:1.2}),n(0,0,m*Math.PI/2),t(e*30,.05,r+i,10,.07,u*1.1,r<-4?5913226:8014376,G),ge(e*41.3,3.6,o*2+4),ge(e*41.3,3.6,o*2-4);for(let n of[0,1.7])t(e*23,0,i*2-1-n,1.5,1.7,1.5,n?9066032:8014376);if(r===6)for(let n of[22,27,32,37])t(e*39,0,n,4.4,.9,2.4,9066032,G),t(e*39,.9,n,3.4,.4,2.2,0xb02a2a,G),t(e*40.4,.9,n,1,.6,1.8,0xffffff,G);if(r===-11)for(let n of[-20,-16])t(e*28,0,n,5,1.4,1.6,9066032),t(e*28,1.4,n,.6,.5,.6,0xffd86a,bd)}for(let e of[-8,8])_(e<0?Od:Dd,...h(e,-20),m);let c=h(0,.5);v(...c,10,8,[h(-6,1),h(6,1),h(-5,3),h(5,3)],{wake:1.2}),c=h(0,13),v(...c,10,14,[h(-5,18),h(5,18),h(-6,9),h(6,9)],{wake:1.2});for(let e=-21;e<=21;e+=3)for(let t=-21;t<=21;t+=3)o.push([e,t,3]);for(let e of[-22,22])for(let t of[-22,22])o.push([e,t,4]);j(-5,22,5,22,2.6),M(0,23,61,4,[9081762,0x98a2b3,8226712]);let l=b();for(let e of[-1,1]){l.box(-40,40,0,4,e*40,e*40).box(e*40,e*40,0,4,-40,40);for(let t of[-1,1])l.box(e>0?37:-41,e>0?41:-37,0,8,t>0?37:-41,t>0?41:-37),l.box(e>0?4:-6,e>0?6:-4,0,7,t>0?39:-41,t>0?41:-39).box(t>0?39:-41,t>0?41:-39,0,7,e>0?4:-6,e>0?6:-4);l.cut(-3,3,0,3,e*40,e*40).cut(e*40,e*40,0,3,-3,3)}y(0,0,m,l,e=>[e>4?[8226712,8884642]:e%2?[9410986,0x98a2b3]:[8753056,9279400]]),n(0,0,m*Math.PI/2);for(let e of[-1,1])for(let n of[-1,1])s(e*78,18,n*78,11.6),s(e*10,16,n*80,7.6),s(n*80,16,e*10,7.6),t(e*10,8,n*83.1,2,5,.14,0xd8352c,G),t(n*83.1,8,e*10,.14,5,2,0xd8352c,G);for(let e=-70;e<=70;e+=4)if(Math.abs(e)>14)for(let n of[-1,1])t(e,10,n*80.4,2,1.5,1,8226712,G),t(n*80.4,10,e,1,1.5,2,8226712,G);for(let e=-40;e<=40;e+=3)for(let t of[-1,1])o.push([e,t*40,2.4],[t*40,e,2.4]);for(let e of[-1,1])for(let t of[-1,1])o.push([e*39,t*39,4.5]);j(-58,0,-23,0,3),j(23,0,58,0,3),j(0,-58,0,-23,3),n(0,0,m*Math.PI/2);for(let e of[-1,1])t(e*78,.03,0,64,.06,7,9075290,G);t(0,.03,-78,7,.06,64,9075290,G);let u=(e,n,r,i,a,o)=>{let[s,c]=h(e,n),l=S(i,a,5.6,1.4);x(s,c,((m+r)%4+4)%4,i,a,l,{tall:3,zs:[[-1,0],[1,0]]}),t(0,0,0,i*2-.4,.08,a*2-.4,9071176,G);for(let[e,n,r,i,a]of l)t((e+n)/2,0,(r+i)/2,n-e,a,i-r,0xe8dcc4);for(let e of[-1,1])for(let n of[-1,1])t(e*(i-.1),0,n*(a-.1),.7,5.6,.7,6964264,G);t(0,3.6,a-.2,3.1,2,.34,0xe8dcc4);for(let e of[-1,1])t(e*i*.62,2.2,a-.05,1.6,1.5,.16,0xffd86a,bd),t(e*(i-.1),2.2,0,.5,1.5,1.8,0xffd86a,bd);for(let e=0;e<5;e++)t(0,5.6+e*1.1,0,i*2+2,1.15,(a*2+2)*(1-e*.2),e%2?o:[,].fill(o)[0]+657930);t(i*.5,7,-a*.4,1.6,5.4,1.6,9081762)};[[-12,31,1,7,5,9058858],[12,31,3,7,5,2381386],[-24,32,2,7,5,2381386],[24,32,2,7,5,9058858],[-32,18,1,7,5,3824266],[32,18,3,7,5,3824266],[-32,-14,1,7,5,9058858],[32,-14,3,7,5,2381386],[-18,-32,0,7,5,2381386],[18,-32,0,7,5,9058858]].forEach(e=>u(...e));{let[e,r]=h(32,-26);n(e,r,m*Math.PI/2,1.5);for(let e of[-2,2])for(let n of[-1,1])i.block(e,n),t(e*1.33,0,n*1.33,.5,3.4,.5,6964264,xd);for(let e=0;e<3;e++)t(0,3.4+e*.6,0,7.4-e*1.4,.62,5-e*1.4,e%2?9066032:8014376);for(let e of[-1.6,0,1.6])t(e,0,-.8,1.3,1,1.2,0xe8c84a);o.push([e,r,4])}{let[e,r]=h(-32,-26);n(e,r,m*Math.PI/2,1.4);for(let[e,n]of[[-2,0],[2,0],[0,2]])i.block(e,n),t(e*1.43,0,n*1.43,.3,2.6,.3,8014376,G),t(e*1.43,1.5,n*1.43,1.8,.3,.3,8014376,G),t(e*1.43,.9,n*1.43,.9,1.1,.5,0xd8b06a,G),t(e*1.43,2.5,n*1.43,.6,.6,.6,0xe8c88a,G);t(0,.02,0,9,.05,8,0xb5946a,G),o.push([e,r,4])}ee([[-6,27],[6,27],[-6,36],[6,36],[-7,46],[7,46],[-7,52],[7,52]],(e,r)=>{n(e,r,0,1.3),i.block(0,0),t(0,0,0,1.4,.5,1.4,8226712),t(0,.5,0,.7,2.6,.7,0x98a2b3),t(0,3.1,0,1.1,.8,1.1,9109440,bd),t(0,3.9,0,1.4,.3,1.4,6253176)}),T(90,[P,P,de(8226712,6261322),P,me,P,P,pe],24,D+.6,2)}let we={bear:1,hat:`bear`,skin:9066032,ink:2758672};function Te(){t(0,.03,0,24,.06,24,0x9a7a48,G);for(let e=0;e<14;e++){let n=e/14*6.283;t(Math.cos(n)*3.2,0,Math.sin(n)*3.2,1.1,.7,1.1,e%2?9081762:0xa5aebb,{plain:1,ry:n})}for(let e of[.5,1.5,2.6,3.6,4.7,5.7])t(Math.cos(e)*2,.1,Math.sin(e)*2,.7,1.8,.7,e%1>.55?0xffb03a:0xff8a1a,bd);for(let[e,r,i]of[[4,2,0],[-4,2,0],[4,-2,0],[-4,-2,0],[2,-4,1],[-2,-4,1]])n(e,r,i*Math.PI/2,1.2),t(0,0,0,.9,.75,3,9066032);o.push([0,0,6.4]),M(0,6,31,1,[0x9a7a48,0xa8885a]);let e=[0xff7a2a,3116528,0xffc21a,0xe8382c,9063904,2792042,0xff5aa8],r=[Dd,Ed,Ed],a=5/3;[[-10,6,1],[10,6,3],[-11,-4,1],[11,-4,3],[-5,-11,0],[4,-18,0],[-9,15,1]].forEach(([n,i,o],s)=>{let[c,l]=A(n,i);x(c,l,((m+o)%4+4)%4,5,5,[[-2.95,-1.75,-2.9,2.9,2.2],[1.75,2.95,-2.9,2.9,2.2],[-2.9,2.9,-2.95,-2.6,3.4]].map(e=>e.map(e=>e*a)),{roof:!1,tall:3,k:a,ch:s<3?[[0,-1,r[s]]]:[],zs:[[s%2?1:-1,3]],look:we});for(let n=0;n<5;n++)for(let r of[-1,1])t(r*(2.6-n*.58),n*.78,0,.72,.86,5.6-n*.04,e[s],n%2?G:{});t(0,3.7,0,.5,.35,5.9,0xffffff,G);for(let n=0;n<4;n++)t(0,n*.85,-2.75,5-n*1.2,.86,.2,e[s],G);t(0,0,0,3.6,.06,5,0xc9b088,G),t(-1,.06,1,.9,.2,2,4881112,G),t(-1,.2,.2,.8,.18,.4,0xffffff,G)});{let[e,n]=A(-17,-9),r=b();[[4,3],[4,3],[3,2],[2,1]].forEach(([e,t],n)=>r.box(-e,e,n,n,-t,t)),r.cut(-1,1,0,1,0,3);for(let e of[-4,4])for(let t of[-3,3])r.cut(e,e,0,1,t,t);y(e,n,(m+1)%4,r,e=>[e>2?[7313994,8367706]:[9081762,0x9aa3ae]]),t(0,.04,2,5.8,.06,7.8,4864560,G);for(let[e,n,r]of[[2.4,.5,0],[1.4,.4,1.6]])t(r,0,1,e,n,1.6,0xe8c84a,G);o.push([e,n,5.4])}let[s,c]=A(12,-15);n(s,c,m*Math.PI/2,1.5);for(let e of[-1,1])for(let n of[-1,1])i.block(e,n),t(e*1.35,0,n*1.35,.45,6,.45,8014376,xd),t(e*1.35,6.4,n*1.35,.3,2,.3,8014376,G);t(0,6,0,4,.4,4,0xa8703c);for(let e of[-1,1])t(e*1.85,6.9,0,.2,.25,3.8,9066032,G),t(0,6.9,e*1.85,3.8,.25,.2,9066032,G);for(let e=0;e<3;e++)t(0,8.4+e*.7,0,4.8-e*1.5,.72,4.8-e*1.5,3111482);for(let e=0;e<8;e++)t(0,.5+e*.7,1.6,1,.16,.16,0x9a6a3a,G);for(let e of[-.55,.55])t(e,0,1.6,.14,6.2,.14,0x9a6a3a,G);o.push([s,c,3]),[s,c]=A(13,13),n(s,c,m*Math.PI/2),t(0,.02,0,15,.05,10,0xc9b078,G);for(let[e,n]of[[13,7],[9,9]])t(0,.04,0,e,.08,n,4169696,G);for(let e=0;e<4;e++)t(-6+e*1.5,.3,0,1.4,.2,2,e%2?0xa8703c:0x9a6238,G);for(let e of[-6.4,-1])for(let n of[-.9,.9])t(e,0,n,.3,1.2,.3,8014376,G);t(2.6,.1,1.6,3.4,.3,1.5,9058858,G);for(let e of[.9,2.3])t(2.6,.3,e,3.6,.6,.2,0xb04a34,G);t(2.6,.6,1.6,.4,.15,1.4,0xe8c08a,G),o.push([s,c,4.6]);for(let[e,t]of[[[-18,10],Ed],[[16,-10],Dd]])N(...A(...e),t,e[0]<0?re:ie,we);T(8,[pe,me,de(9081762,7313994),me],7,17,1.7),T(64,[re,P,ie,P,re,P],9,D+.6,1.35)}function Ee(){let[e,r]=A(0,-13),a=11/7,s=S(7,7,5.2,1);x(e,r,m,11,11,s.map(e=>e.map(e=>e*a)),{tall:4,k:a,ch:[[0,-4,Dd],[-4,-3,Ed,1],[4,-3,Dd,3]],zs:[[-3,1],[3,1],[-2,3],[2,3]]}),o.push([e,r,8.4]),t(0,0,0,13.6,.08,13.6,0xb5793c,G);for(let[e,n,r,i,a]of s)t((e+n)/2,0,(r+i)/2,n-e,a,i-r,0xfdf1dc);t(0,3.2,6.8,2.2,2,.34,0xfdf1dc,G);for(let e of[-6.8,-3.4,-1.2,1.2,3.4,6.8])t(e,0,6.85,.42,5.2,.5,0xd8352c,G);for(let e of[-6.8,6.8])for(let n of[-6.8,-3.4,0,3.4])t(e,0,n,.5,5.2,.42,0xd8352c,G);for(let e of[-2.3,2.3])t(e*1.95,1.3,6.9,1.6,1.5,.3,0xffd58a,bd);for(let e of[-6.9,6.9])for(let n of[-5,-1.7,1.7,5])t(e,1.3,n,.3,1.5,1.6,0xffd58a,bd);for(let e=0;e<4;e++){let n=13.6-e*2.7,r=5.2+e*3.4;t(0,r,0,n+3,.45,n+3,4147804),t(0,r+.45,0,n+1.2,.45,n+1.2,5661818);for(let e of[-1,1])for(let i of[-1,1])t(e*(n/2+1.5),r+.35,i*(n/2+1.5),.8,.5,.8,0xf2c230,G),t(e*(n/2+1.2),r-.8,i*(n/2+1.2),.5,.7,.5,0xff4a2a,bd);let i=n-2.7;if(e<3){t(0,r+.9,0,i,2.5,i,0xd8352c);for(let e of[0,1,2,3])t([0,1,0,-1][e]*(i/2+.03),r+1.4,[1,0,-1,0][e]*(i/2+.03),i*.6,1.1,.12,0xffd58a,{ry:e*Math.PI/2,glow:1})}else t(0,r+.9,0,2.6,.8,2.6,4147804),t(0,r+1.7,0,.6,3,.6,0xf2c230)}let[c,l]=A(0,17);n(c,l,m*Math.PI/2,1.5);for(let e of[-3,3])i.block(e,0),t(e*1.333,0,0,.9,6,.9,0xd8352c),t(e*1.333,0,0,1.4,.6,1.4,0x9aa3ae,G),t(e*.8,3.6,0,.7,.9,.7,0xff4a2a,bd);t(0,4.8,0,9.6,.6,.7,0xf2c230),t(0,6,0,12,.45,2.2,4147804),t(0,6.45,0,9.6,.45,1.4,5661818);for(let e of[-1,1])t(e*6,6.3,0,.8,.7,1.6,0xf2c230,G);j(-3,22,3,22,2),M(0,5,31,1,[0xc9c2b4,0xd8d0c0]),M(0,-11,-4,1,[0xc9c2b4,0xd8d0c0]),ee([7,11,15,19,26].flatMap(e=>[[-3,e],[3,e]]),(e,r)=>{n(e,r,0,1.3),i.block(0,0,1),t(0,0,0,1,.45,1,0x9aa3ae),t(0,.45,0,.45,1.1,.45,0x9aa3ae),t(0,1.55,0,.85,.7,.85,0xffe27a,bd),t(0,2.25,0,1.4,.3,1.4,8226450)}),[c,l]=A(13,4),n(c,l,m*Math.PI/2,1.6);for(let[e,n]of[[8,10],[9.6,7]])t(0,.02,0,e,.05,n,4176096,G);for(let[e,n]of[[-2.6,3],[2.8,-2.6],[2.2,3.4],[-3,-2.4]])t(e,.07,n,1,.06,1,3844170,G),t(e,.13,n,.4,.3,.4,0xff9ad8,G);for(let e=-3;e<=3;e++){let n=.5-Math.abs(e)*.15;t(e*1.4,Math.max(0,n-.16),0,1.45,.2,2,0xb5793c,G);for(let r of[-1,1])t(e*1.4,n,r,1.45,.75,.16,0xd8352c,G)}o.push([c,l,5.6]),[c,l]=A(-13,4);let u=S(9,5,5.2,1.5);x(c,l,(m+1)%4,9,5,u,{tall:3,ch:[[3,-1,Ed]],zs:[[-2,0],[2,1]]}),t(0,0,0,17.4,.08,9.4,0xb5793c,G);for(let[e,n,r,i,a]of u)t((e+n)/2,0,(r+i)/2,n-e,a,i-r,0xe8c88a,xd);t(0,3.8,4.75,3.2,1.4,.34,0xd8352c,G);for(let e=0;e<4;e++)t(0,5.2+e*.75,0,20.4-e*3,.8,12.6-e*3,e%2?5661818:4147804);for(let e of[-5.4,5.4])t(e,1.8,4.8,2.6,2,.36,0xffd58a,bd);t(-4,.08,-2,2.4,.8,1.6,9060138);for(let e of[-5.8,-2.2])t(e,.08,-2,.8,.3,.8,0xd8352c,G);[c,l]=A(12,14);{_(Ed,c,l,m+3),o.push([c,l,2.4]);let e=Sd(0,1,m+3),t=Sd(1,0,m+3);v(c,l,1,1,[[c+e[0]+t[0],l+e[1]+t[1]],[c+e[0]-t[0],l+e[1]-t[1]]],{wake:4})}{let[e,r]=A(-14,14);n(e,r,m*Math.PI/2),t(0,.02,0,15,.06,11,0xe8e0cc,G);for(let e=0;e<5;e++)t(0,.08,-4+e*2,14,.05,.3,0xcfc4a8,G);for(let[e,n,r]of[[-4,1,2.6],[3,-2,1.8],[4.6,2.4,1.2]])t(e,0,n,1.9,r,1.7,9081762),t(e,r,n,1,.3,.9,7313994,G);o.push([e,r,5])}{let[e,r]=A(15,-9);n(e,r,(m+3)*Math.PI/2,1.5),i.rect(-1,1,-1,1,2),t(0,0,0,5,.6,5,0x9aa3ae);for(let e of[-1.6,1.6])for(let n of[-1.6,1.6])t(e,.6,n,.5,2.8,.5,0xd8352c);t(0,.6,0,1.4,1.5,1.4,0xf2c230),t(0,2.1,0,.8,.9,.8,0xffe27a,bd);for(let e=0;e<3;e++)t(0,3.4+e*.7,0,6.2-e*1.7,.75,6.2-e*1.7,e%2?5661818:4147804);t(0,5.5,0,.4,1.2,.4,0xf2c230),o.push([e,r,4])}let d=le(()=>{for(let[e,n,r]of[[0,0,8],[.7,.5,6.6],[-.6,.4,7.2],[.2,-.7,6]]){for(let i=0;i<r;i+=1.3)t(e,i,n,.36,1.2,.36,i%2.6<1?6993978:5941296,G);t(e+.5,r-1,n,1.3,.16,.5,9097296,{plain:1,rz:.4}),t(e-.5,r-2,n,1.3,.16,.5,8045636,{plain:1,rz:-.4})}});ee([[-15,-6],[-17,-4],[-13,-8],[-16,-9],[-12,-11],[-14,-12],[-18,-7]],(e,t)=>{n(e,t,0,1.2),d()}),T(34,[ae,ae,de(0x9aa3ae,8038506),ae,ae],6,D+.4,1.9)}function De(){let[e,a]=A(0,-14),s=b();[[-6,6,-4,4],[-5,5,-4,3],[-5,3,-3,3],[-4,3,-3,1],[-3,2,-2,1]].forEach(([e,t,n,r],i)=>{for(let a=e;a<=t;a++)for(let o=n;o<=r;o++)(a!==e&&a!==t||o!==n&&o!==r)&&s.box(a,a,i,i,o,o)}),y(e,a,m,s,e=>[e%2?[0xb5703c,0xa86434]:[0xc9824a,0xbd7640]]),n(e,a,m*Math.PI/2),t(0,8.4,4.6,5,1.4,6,0xd08c52,{rx:-.2});for(let[e,n,r]of[[11,2,-5],[9,4,4],[-11,2,3],[-9,4,-6]])t(e,n,r,.2,1.9,.2,0xe8c84a,{plain:1,rz:.2}),t(e+.6,n,r+.3,.2,1.5,.2,0xd0a83a,{plain:1,rz:-.2});_(Dd,e+h(-1,-1)[0],a+h(-1,-1)[1],m,{y:5});for(let e of[-4,0,4])o.push([...A(e,-14),6]);let c=5/3,l=[0xffe27a,0xd8352c,0xffffff,4171984,6991418,0xff7a2a,0xffe27a];[[-12,-6,Dd,1],[12,-6,Ed,3],[-14,3,Ed,1],[14,3,null,3],[-11,12,null,1],[18,-12,null,3],[-18,10,null,1]].forEach(([e,n,r,i],a)=>{let[o,s]=A(e,n),u=[[-2.2,2.2,-2.9,-2.5,2.9],[-2.9,-2.5,-2.2,2.2,2.9],[2.5,2.9,-2.2,2.2,2.9],[-2.2,-.85,2.5,2.9,2.9],[.85,2.2,2.5,2.9,2.9],[-2.65,-2,-2.65,-2,2.9],[2,2.65,-2.65,-2,2.9],[-2.65,-2,2,2.65,2.9],[2,2.65,2,2.65,2.9]];x(o,s,((m+i)%4+4)%4,5,5,u.map(e=>e.map(e=>e*c)),{tall:3,k:c,ch:r?[[0,-1,r]]:[],zs:[[-1,0],[1,0]]}),t(0,0,0,5,.07,5,0xc99a5a,G);for(let[e,n,r,i,a]of u)t((e+n)/2,0,(r+i)/2,n-e,a,i-r,0xb5703c);t(0,2.3,2.7,1.8,.6,.4,0xb5703c,G);for(let e of[-1.6,0,1.6])t(e,1.7,-2.72,.7,.35,.44,l[a],G);for(let e=0;e<5;e++)t(0,3.6+e*.6,0,7-e*1.45,.65,7-e*1.45,e%2?0xd9b45a:0xc9a04a);t(0,2.9,0,5.4,.72,5.4,0xa86434,G),t(0,6.6,0,.35,.9,.35,9067060,G)});let[u,d]=A(11,13);n(u,d,m*Math.PI/2,1.5),t(0,.02,0,9,.06,6.6,0xa87a40,G);for(let[e,n]of[[7.4,5],[5,6]])t(0,.04,0,e,.07,n,4171984,G);for(let e of[-3.6,3.4])for(let n of[-1.4,.2,1.5])t(e,0,n,.12,1.5+n*.2,.12,9083450,G);o.push([u,d,4.6]),M(0,5,31,1,[0xc09040,0xcaa050]),ee([[-4,24],[4,24],[-4,16],[4,16]],(e,r)=>{n(e,r,0,1.4),i.block(0,0);for(let e=0;e<4;e++)t(0,e*1.1,0,1-e%2*.15,1.1,1-e%2*.15,[9067060,0xd8452c,0xe8c84a,9067060][e]);for(let e of[-1,1])t(e*.2,3.7,.5,.2,.24,.06,0xffffff,G),t(e*.8,4,0,.7,.3,.3,0xf2e4cf,{plain:1,rz:e*.4})}),N(...A(-5,14),Ed,oe,void 0);{let[e,r]=A(-17,-13);n(e,r,m*Math.PI/2,1.5),i.rect(-1,1,-1,1,4),t(0,0,0,4.6,1,4.6,9067064,xd),t(0,1,0,3.6,6,3.6,0x9a6a44,xd);for(let[e,n,r]of[[2.4,.6,4],[-2.4,-.4,4.4],[.4,2.4,3.6],[-.4,-2.6,4],[0,0,5]])t(e*.6,6,n*.6,1,1.6,1,9067064,{rz:-e*.15,rx:n*.15}),t(e,7.2,n,r,1,r,9091130),t(e,8.2,n,r*.6,.7,r*.6,0xa8d04a);o.push([e,r,5])}let f=()=>{for(let e=0;e<9;e++)t((r()-.5)*2.4,0,(r()-.5)*2.4,.12,.9+r()*.8,.12,e%2?0xe8c84a:0xd0a83a,{plain:1,rz:(r()-.5)*.4})},p=le(()=>{t(0,0,0,1.7,1.4,1.5,0xa85a2a),t(.1,1.4,0,1.1,1.3,1,0xb5652f),t(-.1,2.7,0,.6,1,.6,0xa85a2a)});T(38,[oe,oe,p,oe,de(0xb5703c,0xc9824a)],7,D+.4,2.1),T(40,[f],6,D,1)}function Oe(){let e=(e,n,r,i,a,o,s)=>{let[c,l]=A(e,n),u=S(r,i,5.4,1.5);x(c,l,((m+a)%4+4)%4,r,i,u,{tall:3,ch:o,zs:s}),t(0,0,0,r*2-.4,.08,i*2-.4,0xb5844a,G);for(let[e,n,r,i]of u)for(let a=0;a<6;a++)t((e+n)/2,a*.9,(r+i)/2,n-e+(a%2?.4:0),.88,i-r+(a%2?0:.4),a%2?8014376:9066032,G);t(0,3.8,i-.2,3.2,1.6,.34,8014376,G);for(let e of[-1,1])t(e*(r-.2),2,0,.5,1.5,2,0xffd86a,bd),t(e*r*.6,2,i-.2,1.6,1.4,.5,0xffd86a,bd);for(let e=0;e<6;e++)t(0,5.4+e*.9,0,(r*2+2)*(1-e*.165),.92,i*2+1.8,e%2?2842428:2314298);t(0,10.7,0,(r*2+2)*.15,.3,i*2+2,0xffffff,G),t(r*.5,6,-i*.4,1.6,5.6,1.6,9081762),t(-r*.5,.08,0,2,.9,3,0x9a6238)};e(0,-13,9,7,0,[[-3,-2,Dd],[3,-2,Dd]],[[-3,1],[3,1],[0,-1]]),e(-13,2,7,5,1,[[2,-1,Ed]],[[-2,0],[1,1]]),e(-11,12,5,5,1,[],[[-1,0],[1,0]]),e(-16,-8,7,5,1,[],[[-1,0],[1,0]]),e(15,-14,5,5,3,[],[[-1,0],[1,0]]);let[r,a]=A(13,1);n(r,a,m*Math.PI/2,1.4),t(0,.02,0,10,.06,9,0xb5946a,G);for(let e of[-3,3])for(let n of[-2,2])i.block(e,n),t(e*1.43,0,n*1.43,.6,4.4,.6,8014376,xd);for(let e=0;e<3;e++)t(0,4.4+e*.7,0,11-e*1.6,.72,8-e*2.2,e%2?2842428:2314298);for(let e=-2;e<=2;e++)i.block(e,0,1);t(0,0,0,7,.9,1.2,9066032),t(-.8,.9,0,4.6,.9,.9,0x9a6238),t(1.8,.7,0,.14,2,2,0xc9d0da,G),t(1.8,1.5,0,.3,.4,.4,3817808,G),o.push([r,a,5.2]);for(let[e,s,c]of[[11,8,3],[14,8,2],[8,8,2]]){[r,a]=A(e,s),n(r,a,m*Math.PI/2,1.3),i.block(0,0,1),i.block(0,1,1);for(let e=0;e<c;e++)for(let n=0;n<c-e;n++)t((n-(c-e-1)/2)*.95,e*.8,.7,.9,.8,4.2,(e+n)%2?9066032:0x9a6238);o.push([r,a,2.2])}M(0,5,31,1,[8020552,9073240]);for(let[e,t,n]of[[13,14,Ed],[18,-5,Ed]])N(...A(e,t),n,P,void 0);T(12,[me,de(8226712,6261322),pe,he(0xf1f7ff),me,de(9081762,0xffffff)],6,18,1.7),T(64,[P],7,D+.6,1.5)}function ke(r){let[a,s]=[d*6,0];n(a,s,0,1.55);let c=()=>{for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)Math.abs(e)+Math.abs(t)<4&&i.block(e,t)};if(o.push([0,0,4.8],[a,s,3.6],[-d*5,-f*5,2.4]),r===`lava`){c();for(let e=0;e<5;e++)t(0,e*1.1,0,5.8-e*.95,1.1,5.8-e*.95,e%2?3811120:3022375);t(0,5.5,0,1.4,.25,1.4,0xffc01a,bd);for(let[e,n]of[[0,4.4],[1,3.3],[2,2.2],[3,1.1],[4,0]])t(-d*.3,n,-f*(1+e*.475),.9,1.15,.2,e%2?0xff7a1a:0xff5a14,bd);T(13,[F,de(2891046,4468794),F,()=>i.pool(0xff7a1a,!0)],5,e.r-1,1.3)}else if(r===`desert`){c();for(let e=0;e<5;e++)t(0,e,0,5.9-e*1.2,1,5.9-e*1.2,e%2?0xe2b268:0xefc683);t(0,5,0,.6,.6,.6,0xffd21f,bd),T(13,[se,()=>i.cactus(),fe(0xf7dca4,0xe0b878,2),ce,()=>i.cactus()],5,e.r-1,1.3)}else if(r===`ice`){c();for(let e=0;e<4;e++)t(0,e*1.1,0,5.2-e*1.2,1.1,5.2-e*1.2,e%2?0xffffff:0x9fdcf4,{dia:!(e%2),ry:.785});t(0,4.4,0,.9,2.6,.9,8377589,{dia:1,rz:.1}),T(13,[ne,ue,ne,de(0xc9dcee,0xffffff),ne],5,e.r-1,1.3)}else{c();for(let e=0;e<4;e++)t(0,e*1.6,0,4.8,1.6,4.8,e%2?0x98a2b3:8753056);for(let e=0;e<4;e++)t(0,6.4+e,0,5.8-e*1.5,1.05,5.8-e*1.5,e%2?2381386:3107418);t(-d*2.42,3.6,0,.12,1.4,.8,0xffd86a,bd),t(0,3.6,-f*2.42,.8,1.4,.12,0xffd86a,bd),T(15,[P,P,me,P],5,e.r-1,1.2)}}return p===1?ke(e.biome):{desert:be,ice:xe,lava:Se,taiga:p===3?Ce:Oe,camp:Te,sakura:Ee,savanna:De}[e.biome]()}var Ad=(e,t,n,r,i,a=`stud`)=>({name:e,price:0,top:t,top2:n,side:r,stud:i,stud2:new V(i).lerp(new V(n),.35).getHex(),lip:!0,style:a}),jd={lava:[`ПОПІЛ`,4926005,4268845,2890274,6174531],ice:[`СНІГ`,0xf3f8ff,0xe2ecfb,0x9a86cf,0xffffff],desert:[`ПІСОК ПУСТЕЛІ`,0xf4c468,0xeab858,0xb5803c,0xffd888],taiga:[`ТАЙГОВИЙ МОХ`,4881734,4288830,5914672,6067287],camp:[`ЛІСОВА ТРАВА`,4638760,3847712,0xa0552f,6085690],sakura:[`САДОВА ТРАВА`,8376408,7389770,0x9a3f3a,9953392],savanna:[`СУХА ТРАВА`,0xd8b048,0xcaa23c,0x9a5a2c,0xe8c460]},Md={lava:[3481644,2365472],ice:[9403588,6968736],desert:[0xb5803c,9396268],taiga:[5914672,4272159],camp:[0xa0552f,7616543],sakura:[9060202,6237269],savanna:[0x9a5a2c,7619103]},Nd={lava:[3811120,0xff5a14],ice:[0xbfefff,6277360],desert:[0xffe9c4,0xe8a838],taiga:[9410986,4155994],camp:[0x9aa3ae,9066032],sakura:[0xd8452c,0xf2c230],savanna:[0xc9824a,0xe8c84a]},Pd={lava:0xff8a1a,ice:0x9cf0ff,desert:0xffd84a,taiga:9109440,camp:0xffb03a,sakura:0xffb3e4,savanna:0xffe24a},Fd=[0,11,32,62],Id=(e,t,n,r,i,a,o,s)=>{let c=[0,23,71,108][i],[l,u,d=0]=wd(t,i,n,r),f=n*c+.25,p=r*c+.25;return{id:e,biome:t,x:f,z:p,ax:f+l,az:p+u,ay:d,sx:n,sz:r,tier:i,tool:a,name:o,r:Fd[i],g:`g_`+e,under:Md[t],stone:Nd[t],glow:Pd[t],...s}},Ld=[Id(`crystal`,`lava`,-1,-1,1,`axe`,`МАЛА ЛАВА`,{pal:{under:[3678319,2364236],stone:[4861330,0xc795ff],glow:0xd9a0ff},look:{skin:5910584,shirt:9054746,pants:2890270,hat:`ember`,lava:1}}),Id(`beach`,`desert`,1,-1,1,`shovel`,`МАЛА ПУСТИНЯ`,{pal:{under:[0xd0a860,0xa8834a],stone:[0xfff0d0,3520744],glow:6285567},look:{skin:0xa8b86a,shirt:0xf4e8cc,pants:0xb5803c,hat:`straw`}}),Id(`candy`,`ice`,-1,1,1,`sword`,`МАЛА ЗИМА`,{pal:{under:[0xb06a3c,8144166],stone:[0xffffff,0xff5aa8],glow:0xff9ae0},look:{skin:0xb4dcec,shirt:0xd8352c,pants:9053216,hat:`candy`}}),Id(`mush`,`taiga`,1,1,1,`pick`,`МАЛА ТАЙГА`,{pal:{under:[8014390,6108712],stone:[0xf2e4cf,0xd8392c],glow:0xffe27a},look:{skin:6986330,shirt:4876874,pants:5914672,hat:`mush`}}),Id(`forest`,`camp`,-1,0,2,`axe`,`КЕМП У ЛІСІ`,{boss:`ВЕДМІДЬ-ВЕЛЕТЕНЬ`,monster:`grizzly`,look:{bear:1,hat:`bear`,skin:9066032,ink:2758672}}),Id(`cherry`,`sakura`,0,-1,2,`sword`,`ОСТРІВ САКУРИ`,{boss:`ЧЕРВОНИЙ ОНІ`,monster:`oni`,look:{skin:0x9ad07a,shirt:0xc83a2c,pants:3811120,hat:`samurai`}}),Id(`pump`,`savanna`,1,0,2,`shovel`,`САВАНА`,{boss:`НОСОРІГ-ТАРАН`,monster:`rhino`,pal:{under:[8012836,5779482],stone:[0xb5763c,0xff8a12],glow:0xffa62a},look:{skin:0xc99a4a,shirt:0x9a4a2a,pants:6961696,hat:`lion`}}),Id(`swamp`,`taiga`,0,1,2,`pick`,`ТАЙГА ЛІСОРУБІВ`,{boss:`ЛІСОВИК`,monster:`ent`,pal:{under:[4207391,2958357],stone:[6253136,8038458],glow:0xb8ff3a},look:{skin:8367706,shirt:0xb0302a,pants:3491178,hat:`leaf`}}),Id(`volcano`,`lava`,-1,-1,3,`pick`,`ВУЛКАН`,{boss:`ЛАВОВИЙ ГОЛЕМ`,monster:`golem`,look:{skin:4204588,shirt:2759200,pants:1839638,hat:`horns`,lava:1}}),Id(`desert`,`desert`,1,-1,3,`sword`,`ЗАКИНУТЕ МІСТО`,{boss:`СФІНКС`,monster:`sphinx`,look:{skin:0xe8d8b0,shirt:0xf4e8cc,pants:0xd8c498,hat:`pharaoh`}}),Id(`ice`,`ice`,-1,1,3,`shovel`,`КРИЖАНЕ ПОЛЕ`,{boss:`ЄТІ`,monster:`yeti`,look:{skin:0x9fdcf4,shirt:5214168,pants:3495322,hat:`ice`}}),Id(`grave`,`taiga`,1,1,3,`axe`,`ТАЙГОВИЙ ЗАМОК`,{boss:`ЗАМКОВИЙ ТРОЛЬ`,monster:`troll`,pal:{under:[4870238,3422534],stone:[9081762,4870238],glow:8257456},look:{skin:8366186,shirt:9081762,pants:4870238,hat:`knight`}})];for(let e of Ld)Object.defineProperty(Hu,e.g,{value:Ad(...jd[e.biome]),enumerable:!1});var Rd=e=>Ld.find(t=>t.id===e);function zd(e,t){let n=Bu(t*77+5),r=[],i=new Map,a=new tn,o=[],s=[],c=Td(e),l=[],u=Math.ceil(e.r);for(let n=-u;n<=u;n++)for(let r=-u;r<=u;r++)if(Math.hypot(n,r)<=e.r+Math.sin(Math.atan2(r,n)*5+t)*e.r*.025){let e=c?c.depth(n,r):0;if(e)for(let t=e,i=Math.max(e,...[[1,0],[-1,0],[0,1],[0,-1]].map(([e,t])=>c.depth(n+e,r+t)));t<=i;t++)s.push([n,-1-t,r]);else l.push([n,r])}let d=(e,t,n,i,o,s,c,l={})=>{let u=f.k;e*=u,t*=u,n*=u,i*=u,o*=u,s*=u,r.push({m:a.clone().multiply(new tn().compose(new B(e,t+o/2,n),new jt().setFromEuler(new fn(l.rx||0,l.ry||0,l.rz||0)),new B(1,1,1))),w:i,h:o,d:s,c,x0:f.x,z0:f.z,...l})},f=(e,t,n=0,r=1,i=0)=>{a.makeRotationY(n).setPosition(e*2,.02+i*2,t*2),f.k=r,f.y=i,f.x=e,f.z=t,f.c=Math.round(Math.cos(n)),f.s=Math.round(Math.sin(n))},p=(e,t,n=2)=>{let r=f.x+e*f.c+t*f.s,a=f.z-e*f.s+t*f.c;for(let e=f.y;e<f.y+n;e++)i.set(r+`,`+e+`,`+a,[r,e,a])},m=(e,t,n,r,i)=>{for(let a=e;a<=t;a++)for(let e=n;e<=r;e++)p(a,e,i)},h=``,g=_d({b:d,block:p,rect:m,mark:e=>{h=e}}),_=[],v=[],y=[],b={dia:1};g.block=p,g.rect=m,f.turn=(e,t,n,r=1)=>{f.k=r,a.makeRotationY(n).setPosition(e*2,.02,t*2)};let x=(t,n,a,s,c=1)=>{let l=Math.atan2(-n,-a);f(n,a,0),f.turn(n,a,l,c);let u=r.length;s();for(let e of[0,1])i.delete(n+`,`+e+`,`+a);for(let e=u;e<r.length;e++)r[e].tree=_.length;_.push({id:`${e.id}:${_.length}`,isle:e,name:t,type:h,a:n,c:a,p0:u,p1:r.length,k:1,tilt:0,ry:l,color:r[u+2].c}),o.push([n,a,1.2])},[S,C]=e.stone,w=e.ax-e.x,T=e.az-e.z,E=e.biome;o.push([w,T,[0,5,6,8][e.tier]]);let D=e.ay,O=[0,1.5,1.5,2][e.tier],k=[0,3,3,4][e.tier];f(w,T,0,O,D),d(0,.03,0,9.4,.07,9.4,S,{plain:1}),d(0,.05,0,8.6,.07,8.6,C,{plain:1}),d(0,.07,0,7.8,.07,7.8,S,{plain:1}),f(w,T,0,1,D),d(0,0,0,2.6,.24,2.6,S),d(0,.1,0,1.9,.4,1.9,C),d(0,.5,0,1.4,.7,1.4,S),d(0,1.2,0,1.98,.3,1.98,C);for(let t of[0,1,2,3])d([0,1,0,-1][t]*.72,.62,[1,0,-1,0][t]*.72,.5,.45,.08,e.glow,{ry:t*Math.PI/2,glow:1});if(e.tier!==2||E!==`camp`)for(let t of[-k,k])for(let n of[-k,k])f(w+t,T+n,0,O,D),p(0,0),d(0,.1,0,1.5,.4,1.5,C),d(0,.5,0,1,2.6,1,S),d(0,3.1,0,1.5,.35,1.5,C),E===`ice`?(d(0,3.4,0,.9,1.9,.9,8379647,b),d(0,5.3,0,.45,.4,.45,0xffffff,{glow:1})):E===`taiga`?(d(0,3.45,0,1.2,.5,1.2,6253176),d(0,3.95,0,.7,.7,.7,e.glow,{glow:1})):(d(0,3.45,0,1,.3,1,E===`desert`?0xffd21f:2891046),d(0,3.75,0,.75,.8,.75,e.glow,{glow:1}),d(0,4.55,0,.4,.5,.4,0xfff0b0,{glow:1}));f(0,0);let A=kd(e,{b:d,at:f,R:n,k:g,solid:i,used:o,plant:x,chests:y,houses:v,pit:c}),{hills:ee,at:j}=yd({isle:e,ground:l,parts:r,solid:i,used:o,trees:_,chests:y,houses:v,pit:c,gate:A?.gate,n:t}),te=[],M=(e,t,n,r,i,a)=>{i>.9&&te.push({m:new tn().setPosition(e,n+r/2,t),w:2,h:r,d:i,c:a})},N=-2,P=e.r*2*.93;for(let t=0;t<[0,5,9,13][e.tier];t++){let r=[0,1.6,2,2.6][e.tier]+t*[0,.5,.7,.9][e.tier],i=Math.ceil(P/2)*2,a=N;N-=r;for(let o=-i;o<i;o+=2){let i=Math.sqrt(Math.max(0,P*P-(o+1)**2))+n()*2,s=e.under[t%2],l=c&&a>-10-c.deep*2?(c.r+1)**2*4-(o+1-c.x*2)**2:-1;if(l<=0)M(o+1,0,N,r,i*2,s);else{let e=Math.sqrt(l),t=c.z*2-e,n=c.z*2+e;t>-i&&M(o+1,(t-i)/2,N,r,Math.min(t,i)+i,s),n<i&&M(o+1,(Math.max(n,-i)+i)/2,N,r,i-Math.max(n,-i),s)}}P*=[0,.72,.78,.81][e.tier]}if(c){let t=-2-c.deep*2,n=(c.r-4)*2;for(let r=0;r<4;r++){t-=3;for(let i=-Math.ceil(n/2)*2;i<n;i+=2)M(c.x*2+i+1,c.z*2,t,3,Math.sqrt(Math.max(0,n*n-(i+1)**2))*2,e.under[r%2]);n*=.8}}return{...A,ground:l,hills:ee,high:j,deep:s,parts:r,solid:[...i.values()],under:te,trees:_,chests:y,houses:v}}function Bd(e){let t=new pa(1,1,1),n=new Ua({shininess:55,specular:2763306}),r=new di,i=new V(0xffffff),a=new tn,o=new V,s=new B,c=new tn,l=new tn,u=[],d=(e,n)=>{let r=new Fi(t,n,e.length);return e.forEach((e,t)=>{r.setMatrixAt(t,a.copy(e.m).scale(s.set(e.w,e.h,e.d))),r.setColorAt(t,o.set(e.c))}),r.computeBoundingSphere(),r},f=new tn;return Ld.forEach((t,p)=>{let m=zd(t,p+1),h=new An;h.position.set(t.x*2,0,t.z*2),e.add(h);let g=e=>{let t=new Map;for(let n of m.parts)if(!n.glow){let r=n.tree==null?null:m.trees[n.tree],i=r?r.a*2:n.m.elements[12],a=r?r.c*2:n.m.elements[14],o=Math.round(i/e)+` `+Math.round(a/e);(t.get(o)??t.set(o,[]).get(o)).push(n)}return t};for(let e of g(48).values()){let t=d(e,n);e.forEach((e,n)=>{e.mesh=t,e.idx=n}),e.some(e=>e.tree!=null)&&(t.boundingSphere.radius+=12),t.receiveShadow=t.castShadow=!0,h.add(t)}m.under.length&&h.add(d(m.under,n));let _=m.parts.filter(e=>e.glow);_.length&&h.add(d(_,r));let v={isle:t,...m,g:h,treeStuds:m.trees.map(()=>[])};for(let e of m.trees)e.o=v;v.chunks=[...g(24)].map(([e,t])=>{let[n,r]=e.split(` `).map(Number);return{x:n*24+h.position.x,z:r*24+h.position.z,l:t.filter(e=>!e.plain),m:null}}).filter(e=>e.l.length),v.pose=e=>{let t=m.trees.indexOf(e);c.makeTranslation(e.a*2,e.y*2,e.c*2).multiply(l.makeRotationAxis(s.set(Math.cos(e.ry),0,-Math.sin(e.ry)),e.tilt)).multiply(l.makeScale(e.k,e.k,e.k)).multiply(l.makeTranslation(-e.a*2,-e.y*2,-e.c*2));for(let t=e.p0;t<e.p1;t++){let e=m.parts[t];e.mesh&&(e.mesh.setMatrixAt(e.idx,a.copy(c).multiply(e.m).scale(s.set(e.w,e.h,e.d))),e.mesh.instanceMatrix.needsUpdate=!0)}for(let[e,n,r]of v.treeStuds[t])e.setMatrixAt(n,a.copy(c).multiply(r)),e.instanceMatrix.needsUpdate=!0},v.build=e=>{let t={};for(let n of e.l){let e=n.dia?`diamond`:`stud`,r=Math.max(n.w,n.h,n.d),a=o.set(n.c).lerp(i,.09).getHex();for(let i of xu(n.w,n.h,n.d,{cell:r>15?1.6:r>6?1:r>1.9?.7:.5,faces:n.faces??[`top`,`left`,`right`,`front`,`back`]}))(t[e]||=[]).push([f.clone().multiplyMatrices(n.m,Su(i,e)),a,n.tree])}e.m=new An;let r=new Set;for(let i in t){let a=new Fi(Cu[i],n,t[i].length);t[i].forEach(([e,t,n],i)=>{a.setMatrixAt(i,e),a.setColorAt(i,o.set(t)),n!=null&&(v.treeStuds[n].push([a,i,e]),r.add(n))}),a.computeBoundingSphere(),r.size&&(a.boundingSphere.radius+=12),a.receiveShadow=!0,e.m.add(a)}h.add(e.m);for(let e of r){let t=m.trees[e];(t.k!==1||t.tilt)&&v.pose(t)}},u.push(v)}),{list:u,trees:u.flatMap(e=>e.trees),root(e,t){let n=t.isle;return e.add(`deco`,1,n.x+t.a,t.y,n.z+t.c,{base:!0,tree:t,cells:[[n.x+t.a,t.y,n.z+t.c],[n.x+t.a,t.y+1,n.z+t.c]]})},fill(e){for(let{isle:t,ground:n,hills:r,deep:i,solid:a,houses:o}of u){for(let n of o)n.cells&&e.add(`house`,3,t.x+n.x,n.y,t.z+n.z,{base:!0,r:n.r,shape:n.shape,cells:n.cells.map(([e,n,r])=>[t.x+e,n,t.z+r])});e.add(t.g,1,t.x,-1,t.z,{base:!0,cells:[...n.map(([e,n])=>[t.x+e,-1,t.z+n]),...[...r,...i].map(([e,n,r])=>[t.x+e,n,t.z+r])]});let s=new Set([...n.map(String),...i.map(([e,,t])=>e+`,`+t)]),c=a.filter(([e,,n])=>s.has([e,n].join())&&(e!==t.ax-t.x||n!==t.az-t.z));c.length&&e.add(`deco`,1,t.x,0,t.z,{base:!0,cells:c.map(([e,n,r])=>[t.x+e,n,t.z+r])}),e.add(`altar`,1,t.ax,t.ay,t.az,{base:!0,isle:t,cells:[[t.ax,t.ay,t.az],[t.ax,t.ay+1,t.az]]})}},look(e,t=42,n=!1){let r=null,i=1e9;for(let a of u)if(Math.hypot(a.g.position.x-e.x,a.g.position.z-e.z)>a.isle.r*2+t+40)for(let e of a.chunks)e.m&&(e.m.visible=!1);else for(let o of a.chunks){let s=Math.max(Math.abs(o.x-e.x),Math.abs(o.z-e.z))-12,c=s<t;o.m?o.m.visible=c:c&&(n?a.build(o):s<i&&(i=s,r=[a,o]))}r&&r[0].build(r[1])}}}var Vd=e=>e+1,Hd=[null,{name:`ЗАЛІЗНЕ`,color:`#e8eef8`},{name:`ЗОЛОТЕ`,color:`#ffd21f`},{name:`АЛМАЗНЕ`,color:`#5ff0ff`}],Ud={2:{hp:1400,dmg:13,sp:2.9,size:2,slamR:6,slam:15,every:6},3:{hp:3500,dmg:16,sp:2.8,size:2.7,slamR:8,slam:20,every:5}};function Wd({scene:e,S:t,grid:n,pl:r,mobs:i,ui:a,sound:o,chips:s,take:c,again:l}){let u={cur:null},d=new Map;Eu();for(let t of Ld){let n=new An,r=new Ci(U(.7,.7,.7,t.glow),new di({vertexColors:!0})),i=new Ci(U(.28,.28,.28,0xffffff),r.material);i.position.y=.9,n.add(r,i),n.position.set(t.ax*2,t.ay*2+2.5,t.az*2),e.add(n),d.set(t.id,{g:n})}let f=()=>i.list.filter(e=>e.altar&&!e.dead),p=e=>new B(e.ax*2,e.ay*2,e.az*2);function m(e){let t=[];for(let i=-7;i<=7;i++)for(let a=-7;a<=7;a++){let o=Math.hypot(i,a),s=e.ax+i,c=e.az+a;o>=2.5&&o<=[0,5,5,7][e.tier]&&n.get(s,e.ay-1,c)&&!n.solid(s,e.ay,c)&&!n.solid(s,e.ay+1,c)&&Math.hypot(s*2-r.pos.x,c*2-r.pos.z)>3&&t.push([s,c])}return t.length?t[Math.random()*t.length|0]:[e.ax+1,e.az]}let h=(e,t,n={})=>{let[r,a]=m(e);return i.spawn(r*2,e.ay*2,a*2,t,void 0,1.3,{look:e.look,altar:e.id,...n})};u.state=e=>u.cur?.id===e?`fight`:t.rest[e]>t.time?`rest`:`new`;for(let e of Ld)if(t.altars[e.id]===`won`){let n=`bp:${e.tier}:${e.tool}`;t.inv[n]=(t.inv[n]||0)+1,t.altars[e.id]=`taken`}u.hint=e=>({new:e.isle.boss?`ВИКЛИКАТИ: ${e.isle.boss}`:`ПОЧАТИ 5 ХВИЛЬ`,fight:`БИЙСЯ!`,rest:`ВІВТАР ОЖИВЕ ЧЕРЕЗ ${_(t.rest[e.isle.id]-t.time)}`})[u.state(e.isle.id)],u.use=e=>{let t=e.isle,n=u.state(t.id);return n===`fight`?!1:n===`rest`?(a.toast(u.hint(e)),!1):(u.cur&&u.stop(),u.cur={id:t.id,isle:t,wave:0,wait:1.2,todo:0,t:0,boss:null,called:0},o.circle(),s(p(t).add({x:0,y:2.6,z:0}),t.glow,24,5),a.toast(t.name,`#ffe27a`),!0)},u.stop=e=>{for(let e of i.list.filter(e=>e.altar))i.remove(e);u.cur=null,a.fight(null),e&&a.toast(e,`#ff6a5a`)};let g=e=>{let n=t.altars[e.id]!==`taken`;t.altars[e.id]=`taken`,t.rest[e.id]=t.time+300;for(let e of f())i.kill(e);u.cur=null,a.fight(null),o.done(),s(p(e.isle).add({x:0,y:3,z:0}),0xffe27a,40,7),a.toast(`ПЕРЕМОГА!`,`#7dff5a`),n?c(e.isle):l(e.isle)},_=e=>{let t=Math.max(0,Math.ceil(e));return`${t/60|0}:${String(t%60).padStart(2,`0`)}`};return u.step=e=>{let t=u.cur;if(!t)return;let n=t.isle;if(Math.hypot(r.pos.x-n.x*2,r.pos.z-n.z*2)>n.r*2+14)return u.stop(`ТИ ПІШОВ. БІЙ ПОЧНЕТЬСЯ СПОЧАТКУ`);if(n.boss){if(!t.boss){if((t.wait-=e)>0)return;t.boss=h(n,1,{...Ud[n.tier],boss:n.tier,monster:n.monster}),a.toast(n.tier===3?`БОС!`:`МІНІ-БОС!`,`#ff6a5a`);return}let r=t.boss,o=Math.max(0,r.hp/r.max);if(a.fight(n.boss,o),r.dead||!i.list.includes(r))return g(t);if(n.tier===3&&t.called<2&&o<[.66,.33][t.called]){t.called++;for(let e=0;e<3;e++)h(n,3);a.toast(`БОС КЛИЧЕ ЗОМБІ!`,`#ff6a5a`)}return}if(t.todo>0){(t.t-=e)<=0&&(t.t=.7,t.todo--,h(n,t.wave)),a.fight(`ХВИЛЯ ${t.wave}/5`,(t.todo+f().length)/Vd(t.wave));return}let o=f().length;if(t.wave&&a.fight(`ХВИЛЯ ${t.wave}/5`,o/Vd(t.wave)),!o){if(t.wave>=5)return g(t);(t.wait-=e)>0||(t.wave++,t.wait=2.2,t.todo=Vd(t.wave),t.t=0,a.toast(`ХВИЛЯ ${t.wave}`,`#ff6a5a`))}},u.look=e=>{for(let t of Ld){let{g:n}=d.get(t.id),i=u.state(t.id),a=Math.hypot(r.pos.x-n.position.x,r.pos.z-n.position.z)>190;if(n.visible=!a&&(i===`new`||i===`fight`),a)continue;let o=i===`fight`?4:1;n.rotation.y=e*o,n.position.y=t.ay*2+2.5+Math.sin(e*2*o)*.12}},u.isleOf=Rd,u}function Gd({scene:e,isles:t,grid:n,pl:r,alt:i,ui:a,sound:o}){let s=Eu(),c=t.list.filter(e=>e.gate).flatMap(t=>[0,1,2,3].map(n=>{let{isle:r,gate:i}=t,a=i.F+n,o=i.w*2+1,[c,l]=i.colors,[u,d]=Sd(0,i.z,a),f=new Ci(Tu([W(wu(o*2+.3,i.h*2+.2,1.5,c,{cell:.8,style:i.style}),0,i.h,0),W(U(o*2+.36,.5,1.6,l),0,1.2,0),W(U(o*2+.36,.5,1.6,l),0,i.h*2-1,0),W(wu(2.6,2.6,1.9,l,{cell:.7}),0,i.h,0,0,0,Math.PI/4)]),s);f.position.set((r.x+u)*2,i.h*2,(r.z+d)*2),f.rotation.y=a*Math.PI/2,f.visible=!1,f.castShadow=f.receiveShadow=!0,e.add(f);let p=[];for(let e=-i.w;e<=i.w;e++)for(let t=0;t<i.h;t++){let[n,o]=Sd(e,i.z,a);p.push([r.x+n,t,r.z+o])}return{i:r,d:i,F:a,side:n,m:f,cells:p,p:null,k:0}})),l={list:c};return l.inside=({i:e,d:t})=>{let[n,i]=Sd(r.pos.x/2-e.x,r.pos.z/2-e.z,-t.F),a=r.pos.y/2;return a<t.top&&a>-1&&t.hall(n,i)},l.open=e=>{e.p&&=(n.remove(e.p),null)},l.clear=()=>{for(let e of c)e.p=null,e.k=0,e.hold=!1,e.m.visible=!1},l.step=e=>{for(let t of c){let r=l.inside(t),s=i.state(t.i.id)!==`rest`&&r;t.hold&&!r&&!t.ram&&(t.hold=!1),s&&!t.p?(t.p=n.add(`deco`,1,t.cells[0][0],0,t.cells[0][2],{base:!0,gate:t,cells:t.cells}),t.side||(o.thud(),a.toast(`ДВЕРІ ЗАЧИНИЛИСЯ!`,`#ff6a5a`),a.toast(`ПЕРЕМОЖИ БОСА`,`#ffe27a`))):!s&&t.p&&!t.hold&&l.open(t);let c=+!!t.p;t.k+=Math.sign(c-t.k)*Math.min(Math.abs(c-t.k),e*(c?4:1)),t.m.visible=t.k>.01,t.m.position.y=(1-t.k)*t.d.h*2}},l}var Kd=globalThis.Telegram?.WebApp,qd=()=>!!(Kd&&typeof Kd.sendData==`function`&&Kd.platform&&Kd.platform!==`unknown`&&!Kd.initDataUnsafe?.query_id);function Jd(e,t,n=0){try{return Kd.sendData(JSON.stringify({game:e,score:Math.floor(t),extra:Math.floor(n)})),!0}catch{return!1}}var Yd=.72,Xd=5.2,Zd=.9,Qd=1.1,$d=2.7,ef=[[1,0],[0,1],[-1,0],[0,-1]];function tf({scene:e,isles:t,grid:n,pl:r,alt:i,mobs:a,doors:o,ui:s,sound:c,chips:l,S:u,onDead:d,slay:f}){let p={show:null,stone:null},m=[],h=Eu(),g=new Map,_=new B,v=t.list.find(e=>e.isle.id===`volcano`).isle,y=v.ay*2,b=e=>{let[t,n]=ef[e];return{x:t*-v.sx,z:n*-v.sz}},x=[],S=e=>{if(!x[e]){let t=b(e),r=8;for(;n.get(v.ax+t.x*r,v.ay,v.az+t.z*r)?.kind!==v.g&&r<30;)r++;x[e]=r}return x[e]},C=e=>e*e*(3-2*e),w=(e,t,n)=>e+(t-e)*n,T=e=>Math.max(0,Math.min(1,e)),E=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,D=(e,t,n)=>{let r=Math.sin(t*15);e.l.rotation.x=r*.8,e.r.rotation.x=-r*.8,e.bear?(e.arms.rotation.x=-r*.8,e.arm2.rotation.x=r*.8):(e.arms.rotation.x=-n+r*.25,e.arm2.rotation.x=-n-r*.25),e.body.rotation.z=r*.07},O=(e,t)=>{e.l.rotation.x=w(e.l.rotation.x,e.bear?1.3:.12,t),e.r.rotation.x=w(e.r.rotation.x,e.bear?1.45:-.1,t),e.arm2&&(e.arms.rotation.x=w(e.arms.rotation.x,e.bear?-1.35:-2.75,t),e.arm2.rotation.x=w(e.arm2.rotation.x,e.bear?-1.5:-2.5,t)),e.body.rotation.z=w(e.body.rotation.z,0,t)};function k(t,r,i){let[a,o]=t.d.colors;n.remove(t.p),t.p=null,t.k=0,t.m.visible=!1,c.thud(),c.tone(70,.7,`sawtooth`,.09,-40),s.toast(`БОС ВИБИВ ДВЕРІ!`,`#7dff5a`);for(let n=0;n<34;n++){let s=.7+Math.random()*1.3,c=n%4?a:o,l=`${c} ${s.toFixed(1)}`;g.has(l)||g.set(l,wu(s*1.3,s,s*.7,c,{cell:.6,style:t.d.style}));let u=new Ci(g.get(l),h);u.castShadow=!0;let d=(Math.random()-.5)*(t.d.w*2+.6)*2;u.position.set(t.m.position.x+i*d,.6+Math.random()*(t.d.h*2-1),t.m.position.z-r*d),e.add(u);let f=6+Math.random()*11,p=(Math.random()-.5)*7;m.push({m:u,s:s/2,v:new B(r*f+i*p,2+Math.random()*7,i*f-r*p),w:new B(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(11),t:5+Math.random()*2})}for(let e=-2;e<=2;e++)l(_.set(t.m.position.x+i*e*1.6,2.4,t.m.position.z-r*e*1.6),a,10,8)}let A=t=>{t.belt&&=(e.remove(t.belt),t.belt.geometry.dispose(),t.belt.material.dispose(),null);for(let e of o.list)e.i===t.i&&(e.ram=!1)};p.start=t=>{let n=i.cur?.isle;if(!n||t.altar!==n.id)return!1;let r=o.list.filter(e=>e.i===n&&e.p),u=n.id===`volcano`;if(!r.length&&!u)return!1;if(p.show){let t=p.show;A(t),t.g?.p&&k(t.g,t.dx,t.dz),e.remove(t.o.m),p.show=null}a.take(t),t.loot&&d(t),t.m.rotation.order=`YXZ`;for(let e of r)e.hold=e.ram=!0;return p.show={o:t,i:n,pit:u,shut:r,t:0,from:t.pos.clone(),yaw0:t.yaw,yaw:t.yaw,hit:!1,step:0,lock:0},c.groan(),l(_.copy(t.pos).setY(t.pos.y+4),t.skin,24,6),s.toast(`ВІН ЦІЛИТЬСЯ В ТЕБЕ!`,`#ff6a5a`),!0};function ee(t){let n=t.from,i=r.pos.clone().setY(n.y),a=i.x-n.x,o=i.z-n.z,l=Math.hypot(a,o)||1,u=-9,d=t.pit?ef.map((e,t)=>{let n=b(t),r=S(t)*2-1;return{n:t,dx:n.x,dz:n.z,end:new B(v.ax*2+n.x*r,y,v.az*2+n.z*r)}}):t.shut.map(e=>{let[n,r]=Sd(0,e.d.z,e.F),[i,a]=Sd(0,1,e.F);return{g:e,dx:i,dz:a,end:new B((t.i.x+n)*2,0,(t.i.z+r)*2)}});for(let e of d){let r=e.end.x-n.x,i=e.end.z-n.z,s=(r*a+i*o)/(Math.hypot(r,i)*l);s>u&&(u=s,Object.assign(t,e))}let f=t.pit?11:10,p=t.pit?-5.2:t.o.bear?.5:-2.6;t.p1=t.end.clone().add(_.set(-t.dx*f,0,-t.dz*f)),t.fin=t.end.clone().add(_.set(t.dx*p,0,t.dz*p));let m=(t.p1.x-i.x)*t.dx+(t.p1.z-i.z)*t.dz,h=Math.abs((t.p1.x-i.x)*t.dz-(t.p1.z-i.z)*t.dx),g=[n.clone()];l>2.5&&l<60&&(m>2||h>2)&&g.push(i),g.at(-1).distanceTo(t.p1)>2&&g.push(t.p1.clone()),g.length<2&&g.push(t.p1.clone().add(_.set(.01,0,0))),t.curve=new Oa(g,!1,`centripetal`),t.run=Math.max(.3,t.curve.getLength()/17),t.C=t.pit?.75:.6,t.out=Math.atan2(t.dx,t.dz);let x=t.curve.getTangentAt(0);t.ry=Math.atan2(x.x,x.z),t.lock=t.t,t.yaw1=t.yaw;let C=[],w=[],T=t.curve.getPointAt(1),E=[...Array.from({length:41},(e,n)=>t.curve.getPointAt(n/40)),t.end.clone()];E.forEach((e,t)=>{let n=E[Math.max(0,t-1)],r=E[Math.min(E.length-1,t+1)],i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a)||1;for(let t of[-1,1])C.push(e.x-a/o*t*$d,T.y+.37,e.z+i/o*t*$d);t&&w.push(t*2-2,t*2,t*2-1,t*2-1,t*2,t*2+1)});let D=new Nr;D.setAttribute(`position`,new xr(C,3)),D.setIndex(w),t.belt=new Ci(D,new di({color:0xff2a1a,transparent:!0,opacity:.5,depthWrite:!1,side:2})),t.belt.frustumCulled=!1,t.belt.renderOrder=1,e.add(t.belt),s.toast(`ТІКАЙ ЗІ СМУГИ!`,`#ffe27a`),c.circle()}let j=(e,t)=>{let n=e.o.pos,i=r.pos.x-n.x,a=r.pos.z-n.z,o=Math.max(0,Math.min(t,i*e.dx+a*e.dz)),s=Math.hypot(i-e.dx*o,a-e.dz*o);if(e.slain||s>2.7||r.pos.y>e.o.pos.y+5||r.pos.y<e.o.pos.y-2)return!1;e.slain=!0,l(_.copy(r.pos).setY(r.pos.y+1),0xff3a2a,26,7);let c=(i*e.dz-a*e.dx<0?-1:1)*24;return r.v.set(e.dz*c,7,-e.dx*c),r.ground=!1,f(),p.show!==e};function te(t){let n=p.show,i=n.o,a=i.m,o=i.pos;n.t+=t;let d=n.t;if(d<.9){let e=d/Zd;n.yaw=E(n.yaw,Math.atan2(r.pos.x-o.x,r.pos.z-o.z),1-Math.exp(-7*t)),D(i,d*.4,2.6*C(T(e*2))),a.rotation.set(-.2*Math.sin(e*Math.PI),n.yaw,Math.sin(d*22)*.06),a.position.copy(o);return}if(n.lock||ee(n),n.belt&&(n.belt.material.opacity=.38+Math.sin(n.t*16)*.2),d-=Zd,d<1.1){let e=d/Qd;n.yaw=E(n.yaw1,n.ry,C(T(e*2))),D(i,d*(.4+e),2.2-e),a.rotation.set(.3*C(e),n.yaw,Math.sin(d*30)*.04*e),a.position.copy(o),a.position.y-=.12*i.size*C(e);return}if(d-=Qd,d<n.run){let e=d/n.run,r=n.curve.getTangentAt(e);o.copy(n.curve.getPointAt(e)),n.yaw=E(n.yaw,e>.85?n.out:Math.atan2(r.x,r.z),1-Math.exp(-14*t)),D(i,d,1.2),a.rotation.set(.34,n.yaw,Math.sin(d*9)*.08),a.position.copy(o),a.position.y+=Math.abs(Math.sin(d*13))*.3,Math.floor(d*4.8)>n.step&&(n.step=Math.floor(d*4.8),c.thud(),l(_.copy(o).setY(o.y+.3),i.skin,5,4)),j(n,0);return}d-=n.run;let f=T(d/n.C),m=f*f;if(o.lerpVectors(n.p1,n.fin,1-(1-f)**1.6),n.yaw=E(n.yaw,n.out,T(f*4)),!n.rest&&j(n,i.bear?2.5:5*f))return;if(n.g){if(O(i,.18),a.rotation.set(i.bear?w(.28,0,f):w(.34,1.53,C(f)),n.yaw,0),a.position.copy(o),a.position.y+=i.bear?Math.sin(f*Math.PI)*1.4-m*.86*i.size:Math.sin(f*Math.PI)*1.2+m*.5*i.size,!n.hit&&f>.45&&(n.hit=!0,k(n.g,n.dx,n.dz),A(n)),f>=1&&!n.rest){n.rest=n.t,c.thud();for(let e=-2;e<=2;e++)l(_.copy(o).add({x:n.dx*e*1.6,y:.4,z:n.dz*e*1.6}),0xe8dcc0,8,5)}if(n.rest&&n.t>n.rest+4.5){for(let e=0;e<=4;e++)l(_.copy(o).add({x:n.dx*e*1.5,y:1.4,z:n.dz*e*1.5}),i.skin,22,6);c.pop(),e.remove(a),p.show=null}return}if(O(i,.14),a.rotation.set(w(.34,Yd,m),n.yaw,0),a.position.copy(o),a.position.y+=Math.sin(f*Math.PI)*1.6,f<1)return;if(!n.rest){n.rest=n.t,A(n),u.side=n.n,c.thud(),c.tone(60,.8,`sawtooth`,.09,-30);for(let e=-2;e<=2;e++)l(_.copy(n.end).add({x:n.dz*e*1.3,y:5.6,z:n.dx*e*1.3}),e%2?0xff7a1a:4468794,12,6);n.mat=h.clone(),N(i)}let g=T((n.t-n.rest)/1.6);M(i,n.mat,g),g>=1&&(O(i,1),p.stone={o:i,p:p.stone.p},p.show=null,s.toast(`ЗАСТРИБНИ НА НЬОГО`,`#ffe27a`),s.toast(`І ВИЛАЗЬ З ЯМИ!`,`#7dff5a`))}let M=(e,t,n)=>{t.color.setRGB(w(1,.62,n),w(1,.62,n),w(1,.68,n));for(let n of[e.body,e.arms,e.arm2,e.l,e.r])n.material=t;e.bar.forEach(e=>{e.visible=!1})};function N(e){let t=b(u.side),i=S(u.side),a=v.ax+t.x*(i-1),o=v.az+t.z*(i-1),s=a*2,c=o*2,l=.3,d=new Map,f=new Map,m=new B,h=new B,g=new B;O(e,1),e.m.rotation.set(Yd,Math.atan2(t.x,t.z),0),e.m.position.copy(e.pos),e.m.updateMatrixWorld(!0);for(let t of[e.body,e.arms,e.arm2,e.l,e.r]){let e=t.geometry,n=e.attributes.position,r=e.index,i=r?r.count:n.count,a=(e,i)=>e.fromBufferAttribute(n,r?r.getX(i):i).applyMatrix4(t.matrixWorld);for(let e=0;e<i;e+=3){a(m,e),a(h,e+1),a(g,e+2);let t=(h.z-g.z)*(m.x-g.x)+(g.x-h.x)*(m.z-g.z);if(Math.abs(t)<1e-6)continue;let n=Math.ceil((Math.min(m.x,h.x,g.x)-s)/l-.5),r=Math.floor((Math.max(m.x,h.x,g.x)-s)/l-.5),i=Math.ceil((Math.min(m.z,h.z,g.z)-c)/l-.5),o=Math.floor((Math.max(m.z,h.z,g.z)-c)/l-.5);for(let e=n;e<=r;e++)for(let n=i;n<=o;n++){let r=s+(e+.5)*l,i=c+(n+.5)*l,a=((h.z-g.z)*(r-g.x)+(g.x-h.x)*(i-g.z))/t,o=((g.z-m.z)*(r-g.x)+(m.x-g.x)*(i-g.z))/t;if(a<0||o<0||a+o>1)continue;let u=a*m.y+o*h.y+(1-a-o)*g.y-y,p=e*1e3+n,_=[Math.round(r/2-.25),Math.round(i/2-.25)].join();u>(d.get(p)?.h??.1)&&d.set(p,{a:e,c:n,h:u,cell:_}),u<(f.get(_)??99)&&f.set(_,u)}}}let _=[],x=new Map;for(let e of d.values())x.set(e.cell,Math.max(x.get(e.cell)??0,e.h));for(let e of[...d.values()].sort((e,t)=>e.a-t.a||e.c-t.c)){let t=Math.round(e.h*8)/8,n=_.at(-1);n&&n.a===e.a&&n.c===e.c-1&&n[4]===t?(n[3]+=l,n.c=e.c):_.push(Object.assign([e.a*l,(e.a+1)*l,e.c*l,(e.c+1)*l,t],{a:e.a,c:e.c}))}let C=[];for(let[e,t]of x){let[r,i]=e.split(`,`).map(Number);for(let a=Math.max(0,Math.floor(f.get(e)/2));a*2<t+.1;a++)n.get(r,v.ay+a,i)||C.push([r,v.ay+a,i])}let w=n.add(`house`,3,a,v.ay,o,{base:!0,r:0,shape:_,cells:C});p.stone={...p.stone,p:w};let T=(r.pos.x-s)*t.x+(r.pos.z-c)*t.z,E=t.x?`z`:`x`,D=t.x?c:s,k=r.pos[E]-D;T<1.3&&T>-7&&Math.abs(k)<2.6&&r.pos.y<y+6&&(r.pos[E]=D+(k<0?-1:1)*4.2)}function P(){let e=b(u.side??=0),t=a.spawn(v.ax*2,y,v.az*2,1,void 0,0,{look:v.look,monster:v.monster,size:2.7,boss:3});a.take(t);let n=S(u.side)*2-1-Xd;t.m.rotation.order=`YXZ`,t.pos.set(v.ax*2+e.x*n,y,v.az*2+e.z*n),O(t,1),t.m.rotation.set(Yd,Math.atan2(e.x,e.z),0),t.m.position.copy(t.pos),M(t,h.clone(),1),N(t),p.stone.o=t}let ne=t=>{let{o:r,p:i}=p.stone,a=b(u.side??0);if(i&&n.pieces.has(i)&&n.remove(i),t)for(let e=0;e<5;e++)l(_.copy(r.pos).add({x:a.x*e,y:1+e,z:a.z*e}),5917266,14,6);e.remove(r.m),p.stone=null};return p.clear=()=>{p.show&&=(A(p.show),e.remove(p.show.o.m),null),p.stone?.o&&ne(),p.stone=null;for(let t of m)e.remove(t.m);m.length=0},p.step=t=>{p.show&&te(t);let n=u.altars.volcano===`taken`&&i.state(`volcano`)!==`fight`;p.show||(p.stone&&!n?ne(!0):!p.stone&&n&&P());for(let n=m.length-1;n>=0;n--){let r=m[n],i=r.m.position;r.t-=t,r.v.y-=22*t,i.addScaledVector(r.v,t),r.m.rotation.x+=r.w.x*t,r.m.rotation.y+=r.w.y*t,r.m.rotation.z+=r.w.z*t,i.y<r.s*.8&&(i.y=r.s*.8,r.v.y<-3?r.v.y*=-.32:r.v.y=0,r.v.x*=.72,r.v.z*=.72,r.w.multiplyScalar(r.v.y?.6:0)),r.t<.6&&r.m.scale.setScalar(Math.max(.01,r.t/.6)),r.t<=0&&(e.remove(r.m),m.splice(n,1))}},p}var nf={sand:{name:`ПІСОК`,tool:`shovel`,price:6,color:0xf4d35e,stud:0xffe382,style:`stud`},stone:{name:`КАМІНЬ`,tool:`pick`,price:12,color:0x98a0b0,stud:0xb3bac8,style:`stud`},coal:{name:`ВУГІЛЛЯ`,tool:`pick`,price:25,color:2830136,stud:4870236,style:`stud`,ore:.04},iron:{name:`ЗАЛІЗО`,tool:`pick`,price:40,color:0xd99a72,stud:0xf2bd98,style:`stud`,ore:.03},gold:{name:`ЗОЛОТО`,tool:`pick`,price:70,color:0xffc21a,stud:0xffe36b,style:`stud`,ore:.02},diamond:{name:`АЛМАЗ`,tool:`pick`,price:120,color:3528432,stud:0xa5f6ff,style:`diamond`,ore:.01},wood:{name:`ДЕРЕВО`,tool:`axe`,price:9,color:0x9c5b2e,stud:0xbb7540,style:`diamond`}};Object.defineProperty(nf,"ingot",{enumerable:!1,value:{name:`ЗОЛОТИЙ ЗЛИТОК`,price:100,color:0xffc21a,stud:0xffe36b}});var rf=.9,af=4.5,of=Eu(),sf={},cf=e=>sf[e]??=wu(.62,.62,.62,nf[e].color,{style:nf[e].style,studColor:nf[e].stud,cell:.31}),lf=of,uf=Cu.stud,df=(e,t=1)=>{let n=Math.sin(e.x*12.9*t+e.y*78.2+e.z*37.7)*43758.5;return n-Math.floor(n)},ff=class{constructor(e){let t=new An;t.scale.setScalar(.5),e.add(t),this.group=new An,t.add(this.group),this.kind=null,this.hp=0,this.grow=0,this.wait=0,this.shake=0,this.order=[]}spawn(e){this.clear();let t=nf[e];this.kind=e,this.hp=1,this.grow=0,this.rest=0,this.body=new Ci(_u(new pa(2,2,2),t.ore?nf.stone.color:t.color),of),this.body.castShadow=this.body.receiveShadow=!0;let n=xu(2,2,2,{faces:[`top`,`left`,`right`,`front`,`back`]});for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}this.places=n,this.studs=new Fi(t.ore?_u(uf.clone(),0xffffff):_u(Cu[t.style].clone(),t.stud),of,n.length);let r=new V,i=new B;n.forEach((e,n)=>{let a=Su(e,t.ore?`stud`:t.style);if(t.ore){let o=df(e.p)<.36,s=.85+df(e.p,7)*.4;a.scale(o?i.set(1.25*s,2.6*s,1.25*s):i.set(.95,.75,.95)),this.studs.setColorAt(n,r.set(o?df(e.p,3)<.5?t.color:t.stud:nf.stone.stud))}this.studs.setMatrixAt(n,a)}),this.studs.castShadow=this.studs.receiveShadow=!0,this.group.add(this.body,this.studs),this.group.scale.setScalar(.01)}clear(){this.body&&=(this.group.remove(this.body,this.studs),this.body.geometry.dispose(),this.studs.geometry.dispose(),this.studs.dispose(),null),this.kind=null,this.hp=0}get ready(){return!!this.kind&&this.grow>=1}damage(e){let t=this.studs.count;return this.hp=Math.max(0,this.hp-e),this.rest=0,this.studs.count=Math.ceil(this.places.length*(.25+.75*this.hp)),this.places.slice(this.studs.count,t)}update(e){if(!this.kind)return;this.grow<1&&(this.grow=Math.min(1,this.grow+e*3.2)),this.rest+=e,this.hp<1&&this.rest>2.5&&(this.hp=Math.min(1,this.hp+e*.4),this.studs.count=Math.ceil(this.places.length*(.25+.75*this.hp))),this.shake=Math.max(0,this.shake-e*6);let t=this.grow,n=t<1?1+2.2*(t-1)**3+1.2*(t-1)**2:1,r=Math.max(.01,n)*(1-this.shake*.05);this.group.scale.setScalar(r),this.group.position.set(Math.sin(this.shake*40)*this.shake*.05,r*2/2,0)}},pf=Eu(),mf=e=>{let t=new Ci(Tu(e),pf);return t.castShadow=t.receiveShadow=!0,t},hf=(e,t,n,r,i,a=6,o=1.5)=>Array.from({length:a},(s,c)=>W(wu(e/a,.14,o,c%2?i:r,{cell:.36,faces:[`top`,`front`]}),(c+.5-a/2)*e/a,t,n,.32));function gf(){let e=[W(wu(5.7,1,1.1,0xa8592a,{style:`diamond`}),0,.5,.3),W(U(5.9,.12,1.35,0xd98a4a),0,1.06,.3),W(wu(5.7,2.9,.3,9061666,{style:`diamond`,faces:[`front`,`back`,`left`,`right`]}),0,1.45,-.8)];for(let t of[-2.75,2.75])e.push(W(wu(.24,2.9,.24,7288088,{cell:.24}),t,1.45,.85));e.push(...hf(6.1,3,.25,0xe8382c,0xfdf6ea,8,2.3));let t=[5234714,0xf9a8d4,9430783,0xffc21a,0x9a4df0];return t.forEach((t,n)=>e.push(W(wu(.62,.24,.62,t,{cell:.31}),-2+n,1.24+n%2*.24,.35,0,n*.3))),[0,2,4].forEach(n=>e.push(W(wu(.62,.24,.62,t[(n+2)%5],{cell:.31}),-2+Math.min(n,3),1.24,.35,0,.1))),mf(e)}function _f(){let e=[W(wu(5.7,1,1.1,6967248),0,.5,.3),W(U(5.9,.12,1.35,0xb9a6ff),0,1.06,.3),W(wu(5.7,2.9,.3,4994472,{faces:[`front`,`back`,`left`,`right`]}),0,1.45,-.8)];for(let t of[-2.75,2.75])e.push(W(wu(.24,2.9,.24,3482735,{cell:.24}),t,1.45,.85));return e.push(...hf(6.1,3,.25,3116528,0xfdf6ea,8,2.3)),e.push(...vf().map(e=>W(e.scale(.8,.8,.8),-1.4,1.12,.35)),W(wu(.5,.5,.5,0xe8382c,{cell:.25}),.3,1.37,.35,0,.4),W(wu(.8,.4,.5,0xd9924a,{cell:.25}),1.6,1.32,.35,0,-.3)),mf(e)}function vf(){let e=0xe8382c,t=0xf4f6fa,n=(e,t,n,r)=>wu(e,t,n,r,{cell:.15});return[W(n(.9,.28,.28,e),0,.16,0),W(n(.28,.5,.28,e),-.31,.5,0),W(n(.28,.5,.28,3116528),.31,.5,0),W(n(.28,.26,.28,t),-.31,.88,0),W(n(.28,.26,.28,t),.31,.88,0)]}var yf=()=>mf(vf()),bf={apple:()=>[W(wu(.6,.55,.6,0xe8281c,{cell:.3}),0,.28,0),W(U(.07,.2,.07,7288088),0,.66,0),W(U(.24,.06,.13,5226522),.14,.7,0,0,0,.3)],bread:()=>[W(wu(.95,.42,.5,0xd9924a,{cell:.25}),0,.21,0),W(U(.08,.06,.42,0xf6d9a0),-.22,.45,0,0,.4),W(U(.08,.06,.42,0xf6d9a0),.08,.45,0,0,.4)],pie:()=>[W(wu(.9,.26,.9,0xd9924a,{cell:.3}),0,.13,0),W(wu(.74,.18,.74,0xd02a5a,{cell:.25}),0,.34,0),W(U(.12,.08,.8,0xf2c078),-.18,.46,0),W(U(.12,.08,.8,0xf2c078),.18,.46,0),W(U(.8,.08,.12,0xf2c078),0,.47,0)]};Object.assign(bf,{carrot:()=>[W(wu(.4,.34,.4,0xff8a1a,{cell:.2,faces:[`front`,`back`,`left`,`right`]}),0,.5,0),W(U(.3,.22,.3,0xf57c0c),0,.24,0),W(U(.17,.16,.17,0xe86c04),0,.08,0),...[-.5,0,.5].map((e,t)=>W(U(.09,.32,.09,t%2?6285612:3979288),-e*.22,.8,0,t%2?.25:-.2,0,e))],tomato:()=>[W(wu(.64,.5,.64,0xf0301e,{cell:.32,faces:[`front`,`back`,`left`,`right`]}),0,.28,0),W(U(.5,.06,.5,0xf0301e),0,.55,0),W(U(.46,.05,.13,3979288),0,.6,0),W(U(.13,.05,.46,3979288),0,.6,0),W(U(.08,.14,.08,3118098),0,.68,0)],corn:()=>[W(wu(.36,.74,.36,0xffd21f,{cell:.12}),0,.47,0),W(U(.22,.12,.22,0xffe46a),0,.92,0),W(U(.1,.5,.36,5226522),-.24,.27,0,0,0,.16),W(U(.1,.5,.36,3979288),.24,.27,0,0,0,-.16),W(U(.36,.42,.08,4633880),0,.23,.23,.16)],pumpkin:()=>[W(wu(.5,.54,.84,0xff8a12,{cell:.27,faces:[`front`,`back`,`top`]}),0,.28,0),W(wu(.84,.48,.5,0xf57a06,{cell:.27,faces:[`left`,`right`,`top`]}),0,.26,0),W(U(.66,.5,.66,0xe86c04),0,.26,0),W(U(.12,.2,.12,3840534),0,.66,0,0,0,.2)]});var xf=e=>mf([W(wu(.9,1.15,.22,0xf6e7c4,{cell:.3,faces:[`left`,`right`]}),0,.58,0),W(U(.92,.2,.24,5226522),0,1.08,0),W(U(.92,.12,.24,5226522),0,.06,0),...bf[e]().map(e=>W(e.scale(.72,.72,.4),0,.22,.24))]),Sf=()=>mf([W(wu(.78,.15,.46,0xffb300,{cell:.2,faces:[`front`,`back`,`left`,`right`]}),0,.075,0),W(U(.7,.1,.38,0xffc21a),0,.2,0),W(wu(.6,.1,.3,0xffd83a,{cell:.2,faces:[`top`]}),0,.3,0),W(U(.34,.02,.08,0xfff3b0),0,.36,.16)]),Cf=()=>mf([W(wu(.56,.56,.5,0xfdf6ea,{cell:.28,faces:[`left`,`right`,`top`]}),0,.28,0),W(U(.6,.1,.52,0xe6d8c2),0,.16,0),W(U(.6,.1,.52,0xe6d8c2),0,.4,0),W(U(.1,.34,.02,0xe8281c),0,.28,.265),W(U(.34,.1,.02,0xe8281c),0,.28,.265),W(U(.46,.05,.3,0xfdf6ea),.42,.03,.06)]),wf=()=>mf([W(wu(.96,.6,.4,0xe8281c,{cell:.24,faces:[`left`,`right`,`top`,`back`]}),0,.3,0),W(U(.98,.05,.42,0xa81a12),0,.4,0),W(U(.46,.46,.02,0xffffff),0,.3,.205),W(U(.12,.36,.03,0xe8281c),0,.3,.215),W(U(.36,.12,.03,0xe8281c),0,.3,.215),W(U(.07,.16,.1,3817808),-.17,.7,0),W(U(.07,.16,.1,3817808),.17,.7,0),W(U(.41,.07,.1,3817808),0,.8,0)]),Tf={};function Ef(e,t,n=.66){return new Ci(Tf[e]??=(()=>{let e=t().geometry.clone();e.computeBoundingBox();let r=e.boundingBox,i=r.getSize(new B),a=n/Math.max(i.x,i.y,i.z);return e.translate(-(r.min.x+r.max.x)/2,-r.min.y,-(r.min.z+r.max.z)/2),e.scale(a,a,a),e.translate(0,-.31,0),e})(),pf)}var Df={};function Of(e){let t=new Ci(Df[e]??=(()=>{let t=Rf(e).geometry;return t.scale(.78,.78,.78),t.computeBoundingBox(),t.translate(0,-.31-t.boundingBox.min.y,0),t})(),pf);return t.castShadow=t.receiveShadow=!0,t}var kf=[[-1.75,-1.2],[0,-1.2],[1.75,-1.2],[-1.75,1.2],[0,1.2],[1.75,1.2]],Af=()=>mf([...[-2.8,2.8].map(e=>W(wu(5.9,.98,.32,0xa8592a,{style:`diamond`,cell:.5,faces:[`front`,`back`]}),0,.43,e)),...[-2.8,2.8].map(e=>W(wu(.32,.98,5.28,0x9a5026,{style:`diamond`,cell:.5,faces:[`left`,`right`]}),e,.43,0)),W(U(5.3,.7,5.3,4861468),0,.35,0),...[-1.2,1.2].map(e=>W(wu(5.2,.24,1.5,6504490,{cell:.5,faces:[`top`],studColor:7622714}),0,.8,e))]),jf=(e,t,n,r,i)=>Array.from({length:e},(a,o)=>W(U(n,t,.06,o%2?r:i).translate(0,t/2,0),0,0,0,.42,o/e*6.283)),Mf={carrot:()=>jf(5,.42,.09,6285612,3979288),tomato:()=>[W(U(.08,.7,.08,3118098),0,.35,0),...jf(5,.5,.14,5226522,3118098)],corn:()=>[W(U(.1,1.15,.1,3979288),0,.57,0),...jf(5,.75,.12,6285612,3979288)],pumpkin:()=>[...jf(6,.34,.2,3979288,3118098)]},Nf={carrot:[0,-.18,0,.5],tomato:[.08,.34,.12,.42],corn:[.1,.42,.05,.6],pumpkin:[0,0,.06,.52]},Pf={},Ff={},If=new tn;function Lf(e){let t=new An,n=new Fi(Pf[e]??=Tu(Mf[e]()),pf,6),r=new Fi(Ff[e]??=Rf(e).geometry.clone(),pf,6);n.castShadow=r.castShadow=!0,n.frustumCulled=r.frustumCulled=!1,t.add(n,r);let[i,a,o,s]=Nf[e];return t.grow=e=>{let t=.18+.82*Math.min(1,e*1.15),c=Math.max(.001,(e-.55)/.45);r.visible=e>.56,kf.forEach(([e,l],u)=>{n.setMatrixAt(u,If.makeRotationY(u*1.3).scale(new B(t,t,t).multiplyScalar(2)).setPosition(e,.92,l)),r.setMatrixAt(u,If.makeRotationY(u%2?.3:-.25).scale(new B(s*c,s*c,s*c).multiplyScalar(2)).setPosition(e+i*2,.92+a*2,l+o*2))}),n.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},t}var Rf=e=>mf(bf[e]());function zf(){let e=[W(wu(1.8,.95,.9,0xd98a4a,{style:`diamond`,cell:.45}),0,.48,.2),W(U(1.94,.1,1.05,0xf6d9a0),0,1,.2)];for(let t of[-.85,.85])for(let n of[-.75,.6])e.push(W(U(.12,2.1,.12,9061666),t,1.05,n));return e.push(...hf(2.05,2.2,0,5226522,0xfdf6ea,6,1.8),...bf.apple().map(e=>W(e.scale(.6,.6,.6),-.55,1.05,.25)),...bf.bread().map(e=>W(e.scale(.6,.6,.6),.05,1.05,.25)),...bf.pie().map(e=>W(e.scale(.5,.5,.5),.6,1.05,.25))),mf(e)}var Bf=()=>mf([W(wu(.26,.3,.16,0xffd39a,{cell:.13}),0,.85,0),...[-.1,-.03,.04,.11].map((e,t)=>W(U(.055,.2+(t===1||t===2?.05:0),.1,0xffd39a),e,1.08,0)),W(U(.07,.2,.1,0xffd39a),-.17,.9,0,0,0,.6),W(wu(.3,.6,.22,3116528,{cell:.15}),0,.42,0)]).geometry,Vf=[0,0xc8d4e6,0xffc21a,3528944],Hf=[0,6257584,0xb06a00,0xf6f9a];function Uf(e,t,n=!1){let r=Nu(Iu.findIndex(e=>e.id===t),e),i=n?1:.62;r.scale(.62*i,.62*i,.35),r.rotateZ(-.6);let a=n?0xf08a7a:6262e3,o=[W(U(1.12,1.3,.07,Hf[e]),0,.65,0),W(U(1,1.18,.09,n?0xa82a24:2774712),0,.65,0)];n||o.push(W(wu(.78,.13,.1,Vf[e],{cell:.13}),0,.5,.08),...[-.29,.29].map(e=>W(U(.11,.3,.08,0xa8592a),e,.29,.08)));for(let e of[-1,1])for(let t=-2;t<=2;t++)o.push(W(U(.02,1.18,.005,a),t*.2,.65,e*.048),W(U(1,.02,.005,a),0,.65+t*.23,e*.048));return o.push(W(wu(1.24,.16,.16,Vf[e],{cell:.16}),0,1.32,0),W(wu(1.24,.16,.16,Vf[e],{cell:.16}),0,-.02,0),n?W(r,-.26,.28,.07):W(r,-.17,.62,.07)),mf(o)}var Wf={glow:1},K={plain:1},Gf=(e,t)=>[[-e,e,-e,e,t]],Kf=[],qf=[0,1,2,3].map(e=>[-1,1,-1,1-e*.5,(e+1)*.5]),Jf=(e,t,n,r)=>({b:i})=>{for(let a=0;a<4;a++)i(0,a*.5,-a*.25,1.98,.5,1.98-a*.5,a%2?t:e,r?{dia:1}:{}),i(0,a*.5+.42,.965-a*.5,1.98,.1,.08,n,K)},Yf=(e,t,n,r,i,a=0xffe24a)=>{e(t,0,n,.09,r,.09,3118098,K),e(t+.12,r*.4,n,.22,.07,.12,3979288,K),e(t,r,n,.42,.14,.16,i,K),e(t,r,n,.16,.14,.42,i,K),e(t,r+.05,n,.17,.16,.17,a,K)},Xf=(e,t,n,r,i,a=0xff8a1a,o=0xffe27a)=>{e(t,n,r,.6*i,.5*i,.6*i,a,Wf),e(t,n+.45*i,r,.36*i,.4*i,.36*i,o,Wf),e(t+.22*i,n+.3*i,r,.2*i,.4*i,.2*i,a,Wf)},Zf=(e,t,n)=>{for(let[r,i,a]of[[-.6,-.4,1.7],[-.2,.3,2.1],[.25,-.5,2],[.6,.15,1.6],[.05,-.1,1.4],[-.55,.6,1.3]])e(r,0,i,.1,a,.1,t,K),e(r,a-.15,i,.2,.55,.2,n,K),e(r+.12,0,i,.06,a*.7,.18,t,{plain:1,rz:-.18})},Qf=(e,t,n,r,i,a,o)=>{e(t,n,r,i,i*.85,i,a),e(t,n-.005,r,i*.2,i*.87,i*1.04,o,K),e(t,n-.005,r,i*1.04,i*.87,i*.2,o,K),e(t-i*.16,n+i*.86,r,i*.3,i*.16,i*.14,o,{plain:1,rz:.4}),e(t+i*.16,n+i*.86,r,i*.3,i*.16,i*.14,o,{plain:1,rz:-.4})},q=(e,t,n,r,i={})=>({name:e,price:t,make:n,shape:r,...i}),$f=(e,t,n,r)=>q(e,n,r,Gf(.5,4),{tree:1,of:t}),ep={mush:[q(`ГРИБНІ СХОДИНКИ`,15,Jf(0xf2e4cf,0xd8392c,0xffffff),qf),q(`ВЕЛИКИЙ ГРИБ`,40,({k:e})=>e.mush(0xe0342a,.95),Gf(.55,2.7)),q(`ГРИБНА РОДИНА`,25,({b:e})=>{for(let[t,n,r,i]of[[-.35,-.3,1,0xb85ad8],[.5,.1,.75,0xe8862a],[-.2,.6,.55,0xe0342a]])e(t,0,n,.3*r,.9*r,.3*r,0xf6ead6,K),e(t,.8*r,n,+r,.35*r,+r,i),e(t,1.15*r,n,.6*r,.22*r,.6*r,i,K),e(t+.2*r,.9*r,n+.5*r,.18*r,.16*r,.04,0xffffff,K)},Gf(.6,1)),q(`ГРИБНИЙ СТІЛЕЦЬ`,20,({b:e})=>{e(0,0,0,.6,.6,.6,0xf6ead6),e(0,.6,0,1.3,.35,1.3,0xe0342a);for(let[t,n]of[[-.35,.2],[.35,-.3],[.2,.42]])e(t,.95,n,.24,.1,.24,0xffffff,K)},Gf(.65,.95)),q(`ГРИБ-ЛІХТАР`,30,({b:e})=>{e(0,0,0,.5,.2,.5,6459185),e(0,.2,0,.3,1.6,.3,0xf6ead6),e(0,1.5,0,.95,.3,.95,0xffe27a,Wf),e(0,1.78,0,1.3,.4,1.3,0xff9a2a),e(0,2.18,0,.75,.25,.75,0xff9a2a)},Gf(.3,2))],grave:[q(`КАМ'ЯНІ СХОДИНКИ`,15,Jf(9081762,6976644,0xc2cad6),qf),q(`КОВАНА ОГОРОЖА`,15,({b:e})=>{e(0,.25,0,2,.12,.12,2830396,K),e(0,1,0,2,.12,.12,2830396,K);for(let t=0;t<5;t++)e(-.8+t*.4,0,0,.1,1.3,.1,3817808,K),e(-.8+t*.4,1.3,0,.17,.17,.17,8257456,{plain:1,ry:.78})},[[-1,1,-.15,.15,1.2]]),q(`СТАРИЙ ЛІХТАР`,30,({b:e})=>{e(0,0,0,.6,.25,.6,3817808),e(0,.25,0,.2,2,.2,2830396,K),e(0,2.2,0,.6,.14,.6,2830396,K),e(0,2.34,0,.4,.5,.4,8257456,Wf);for(let t of[-.24,.24])for(let n of[-.24,.24])e(t,2.3,n,.08,.6,.08,2830396,K);e(0,2.86,0,.7,.16,.7,3817808),e(0,3.02,0,.3,.2,.3,2830396,K)},Gf(.3,2.9)),q(`СВІЧКИ`,20,({b:e})=>{e(0,0,0,1.4,.2,1.1,6976644);for(let[t,n,r]of[[-.42,-.15,.8],[.02,.15,.5],[.42,-.2,1.05],[.35,.3,.35]])e(t,.2,n,.26,r,.26,0xf6f0dc,K),e(t+.1,.2+r*.4,n+.1,.1,r*.45,.1,0xffffff,K),e(t,.2+r,n,.12,.24,.12,0xffb02a,Wf)},Gf(.6,1)),q(`КАМ'ЯНА АРКА`,60,({b:e})=>{for(let t of[-.8,.8])e(t,0,0,.38,3,.6,9081762),e(t,0,0,.5,.3,.8,4870238);e(0,3,0,2.2,.4,.75,6976644),e(0,3.4,0,1.3,.3,.6,9081762),e(0,2.75,.1,.3,.35,.3,8257456,Wf)},[[-1,-.62,-.3,.3,3],[.62,1,-.3,.3,3]])],pump:[q(`ОСІННІ СХОДИНКИ`,15,Jf(0xb5763c,0x9a5f2c,0xff8a12,1),qf),q(`ГАРБУЗ-ЛІХТАР`,30,({k:e})=>e.pumpkin(.8),Gf(.75,1.2)),q(`СНІП СІНА`,20,({b:e})=>{e(0,0,0,1.7,1.1,1.1,0xf0c040);for(let t of[-.5,.5])e(t,-.005,0,.14,1.13,1.14,0xb5452c,K);for(let[t,n]of[[-.2,.2],[.25,-.3],[.7,.1]])e(t,1.1,n,.4,.08,.08,0xffdc6a,{plain:1,ry:t*3})},[[-.85,.85,-.55,.55,1.1]]),q(`ОПУДАЛО`,40,({b:e})=>{e(0,0,0,.16,2.2,.16,9061666,K),e(0,1.45,0,2,.14,.14,9061666,K),e(0,.85,0,.75,.8,.42,4157400);for(let t of[-.6,.6])e(t,1.36,0,.5,.34,.36,4157400,K),e(t*1.6,1.38,0,.16,.28,.28,0xf0c040,K);e(0,.8,0,.8,.14,.46,0xf0c040,K),e(0,1.72,0,.62,.56,.56,0xff8a12);for(let t of[-.15,.15])e(t,2,.29,.13,.13,.04,1839632,K);e(0,1.82,.29,.34,.08,.04,1839632,K),e(0,2.28,0,1,.1,.95,0x9a5f2c,K),e(0,2.38,0,.5,.4,.5,0x9a5f2c),e(0,2.38,0,.54,.1,.54,0xc83a2c,K)},Gf(.3,2.6)),q(`ГІРКА ГАРБУЗІВ`,35,({b:e})=>{for(let[t,n,r,i,a]of[[-.48,0,-.35,.85,0xff8a12],[.48,0,-.3,.8,0xf57a06],[0,0,.5,.75,0xff9a2a],[0,.62,-.1,.65,0xff8a12]])e(t,n,r,i,i*.78,i*.72,a),e(t,n+.02,r,i*.72,i*.74,i,a,K),e(t,n+i*.76,r,.12,.2,.12,3840534,K)},Gf(.85,1.1))],beach:[q(`ПЛЯЖНІ СХОДИНКИ`,15,Jf(0xf6d9a0,6277360,0xffffff,1),qf),q(`ПАРАСОЛЯ`,35,({k:e})=>e.umbrella(),Gf(.15,3)),q(`ШЕЗЛОНГ`,30,({b:e})=>{for(let t of[-.5,.5])for(let n of[-.65,.7])e(t,0,n,.12,.45,.12,0xfff6e6,K);for(let t=0;t<4;t++)e(0,.45,.75-t*.36,1.2,.14,.34,t%2?0xffffff:3520744,K);for(let t=0;t<3;t++)e(0,.55+t*.27,-.62-t*.13,1.2,.32,.13,t%2?3520744:0xffffff,{plain:1,rx:-.42});e(0,1.05,-.72,.7,.24,.2,0xff6a4a,{plain:1,rx:-.42})},[[-.6,.6,-.5,.92,.6],[-.6,.6,-1,-.5,1.3]]),q(`ПІЩАНИЙ ЗАМОК`,35,({k:e})=>e.castle(),Gf(.95,1.6)),q(`МУШЛЯ`,25,({b:e})=>{for(let t=-3;t<=3;t++){let n=1.25-Math.abs(t)*.17;e(t*.2,.2,-.15,.22,n,.2,t%2?0xffc9b0:0xff9a7a,{plain:1,rz:-t*.16})}e(0,0,.1,1.3,.24,1,0xff9a7a),e(0,.24,.2,.36,.36,.36,0xffffff,Wf)},[[-.7,.7,-.4,.6,1]])],forest:[q(`ЛІСОВІ СХОДИНКИ`,25,Jf(0xa8592a,9061670,4638760,1),qf),q(`ПАРКАН`,15,({b:e})=>{for(let t of[.4,.95])e(0,t,-.06,2,.16,.1,0xb8733c,K);for(let t=0;t<4;t++)e(-.75+t*.5,0,.04,.34,1.2,.12,0xd98a4a,{cell:.34}),e(-.75+t*.5,1.2,.04,.2,.14,.12,0xd98a4a,K)},[[-1,1,-.15,.15,1.2]]),q(`КВІТИ`,15,({b:e})=>{e(0,0,0,1.7,.08,1.7,4638760,K);for(let[t,n,r,i]of[[-.55,-.5,.6,0xff5a5a],[.1,-.6,.75,0xffffff],[.6,-.25,.55,0xff8ad0],[-.6,.2,.5,8030975],[0,.05,.65,0xffc21a],[.55,.5,.45,0xff5a5a],[-.15,.65,.4,0xffffff]])Yf(e,t,n,r,i,i===0xffc21a?9061666:void 0)},Kf),q(`КУЩ З ЯГОДАМИ`,25,({b:e})=>{e(0,0,0,1.5,.9,1.3,3120691),e(.1,.9,-.05,1,.4,.9,4636732),e(-.5,.1,.45,.7,.6,.7,4636732);for(let[t,n,r]of[[.3,.5,.68],[.55,.25,.68],[-.45,.4,.83],[.1,1.3,.1],[.78,.6,.1],[-.25,1.05,.42]])e(t,n,r,.17,.17,.17,0xff2f4a,K)},Gf(.7,1.2)),$f(`ГРИБНЕ ДЕРЕВО`,`ГРИБНОГО
ДЕРЕВА`,30,({k:e})=>e.mushTree()),$f(`СУХЕ ДЕРЕВО`,`СУХОГО
ДЕРЕВА`,25,({k:e})=>e.dead(3947076)),$f(`КЛЕН`,`ОСІННЬОГО
КЛЕНА`,30,({k:e})=>e.tree(7290912,0xe8742a,0xf7a02e,.8)),$f(`ПАЛЬМА`,`ПАЛЬМИ`,30,({k:e})=>e.palm()),$f(`ДУБ`,`ДУБА`,25,({k:e})=>e.tree(8013092,3120691,4636732)),$f(`ЯЛИНКА`,`ЯЛИНКИ`,25,({k:e})=>e.pine(7290912,3116602,4171848,.9)),$f(`АКАЦІЯ`,`АКАЦІЇ`,40,({k:e})=>e.acacia()),$f(`ВЕРБА`,`БОЛОТНОЇ
ВЕРБИ`,40,({k:e})=>e.tree(4864546,5208618,6722618,.9)),$f(`ЦУКРОВЕ ДЕРЕВО`,`ЦУКРОВОГО
ДЕРЕВА`,45,({k:e})=>e.candyTree()),$f(`ЛАВОВЕ ДЕРЕВО`,`ЛАВОВОГО
ДЕРЕВА`,70,({k:e})=>e.lavaTree()),$f(`САКУРА`,`САКУРИ`,70,({k:e})=>e.tree(5910330,0xf58ad0,0xffb3e4)),$f(`ЗИМОВА ЯЛИНКА`,`ЗИМОВОЇ
ЯЛИНКИ`,70,({k:e})=>e.pine(7297684,0xffffff,0xd8ecff,.8)),$f(`КРИШТАЛЕВЕ ДЕРЕВО`,`КРИШТАЛЕВОГО
ДЕРЕВА`,70,({k:e})=>e.crystalTree())],desert:[q(`ХРАМОВІ СХОДИНКИ`,25,Jf(0xffe9c4,0xf0c070,0xe8a838),qf),q(`КАКТУС`,35,({k:e})=>e.cactus(),Gf(.5,3.9)),q(`КОЛОНА`,45,({b:e})=>{e(0,0,0,1.4,.35,1.4,0xe8a838),e(0,.35,0,.95,3,.95,0xfff3dc),e(0,1.7,0,1.05,.2,1.05,0xe8a838,K),e(0,3.35,0,1.4,.4,1.4,0xe8a838)},Gf(.6,3.75)),q(`ЗОЛОТИЙ ГЛЕК`,40,({b:e})=>{e(0,0,0,.6,.15,.6,0xb57a1a,K),e(0,.15,0,1,.75,1,0xffc21a),e(0,.45,0,1.04,.14,1.04,3520744,K),e(0,.9,0,.55,.3,.55,0xffc21a,K),e(0,1.2,0,.8,.14,.8,0xffe36b,K);for(let t of[-.5,.5])e(t*1.15,.72,0,.12,.45,.16,0xe89a00,K),e(t*.85,1.08,0,.4,.12,.16,0xe89a00,K)},Gf(.5,1.3)),q(`ЧАША З ВОГНЕМ`,50,({b:e})=>{e(0,0,0,.9,.25,.9,0xf0c070),e(0,.25,0,.4,.8,.4,0xfff3dc),e(0,1.05,0,1,.2,1,0xe8a838,K),e(0,1.25,0,1.3,.25,1.3,0xe8a838),Xf(e,0,1.5,0,1.3)},Gf(.6,1.6))],swamp:[q(`БОЛОТНІ СХОДИНКИ`,25,Jf(6969914,5599020,0x9acb2e,1),qf),q(`СТАВОК З ЛАТАТТЯМ`,40,({b:e})=>{e(0,0,0,1.9,.1,1.9,6253136,K),e(0,.02,0,1.6,.1,1.6,4176072,K);for(let[t,n,r]of[[-.4,-.3,.6],[.4,.3,.55],[-.35,.5,.4]])e(t,.12,n,r,.05,r,5220394,K);e(-.4,.17,-.3,.3,.12,.3,0xff8ad0,K),e(-.4,.29,-.3,.15,.12,.15,0xffffff,K);for(let[t,n]of[[-.85,.85],[.85,-.85],[.85,.75],[-.85,-.7]])e(t,0,n,.3,.25,.3,8226450,K)},Kf),q(`ОЧЕРЕТ`,20,({b:e})=>{e(0,0,0,1.6,.08,1.5,5336109,K),Zf(e,7313972,8013092)},Kf),q(`ЧАРІВНИЙ КАЗАН`,55,({b:e})=>{for(let[t,n]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])e(t,0,n,.18,.25,.18,2303791,K);e(0,.2,0,1.2,.8,1.2,3817808),e(0,1,0,1.35,.18,1.35,2830396,K),e(0,1.13,0,1.05,.08,1.05,0xb8ff3a,Wf);for(let[t,n,r,i]of[[-.25,.1,.22,1.2],[.25,-.2,.28,1.2],[.1,.3,.16,1.45],[-.1,-.15,.14,1.7]])e(t,i,n,r,r,r,0xd8ff8a,Wf);e(.35,1.1,-.35,.1,.9,.1,0xa8592a,{plain:1,rz:-.3})},Gf(.65,1.2)),q(`СВІТНІ ГРИБИ`,35,({b:e})=>{for(let[t,n,r]of[[-.35,-.2,1],[.4,.1,.75],[-.1,.55,.5]])e(t,0,n,.24*r,.9*r,.24*r,0xe6f2c8,K),e(t,.85*r,n,.9*r,.3*r,.9*r,0xb8ff3a,Wf),e(t,1.15*r,n,.5*r,.2*r,.5*r,0xdcff9a,Wf)},Gf(.5,1))],candy:[q(`СОЛОДКІ СХОДИНКИ`,25,Jf(0xb06a3c,0xff9ccf,0xffffff),qf),q(`ЛЬОДЯНИК`,40,({k:e})=>e.lolly(0xff5aa8),Gf(.3,3.4)),q(`ЦУКРОВА ТРОСТИНА`,40,({k:e})=>e.cane(),Gf(.4,3.9)),q(`ТОРТ`,45,({b:e})=>{e(0,0,0,1.7,.08,1.7,0xe8f6ff,K),e(0,.08,0,1.5,.55,1.5,0xb06a3c),e(0,.6,0,1.56,.14,1.56,0xffffff,K),e(0,.74,0,1,.42,1,0xff9ccf),e(0,1.14,0,1.06,.12,1.06,0xffffff,K);for(let[t,n,r]of[[-.3,.2,6281471],[.3,.2,0xff3a5a],[0,-.3,8257370]])e(t,1.26,n,.12,.4,.12,r,K),e(t,1.66,n,.1,.18,.1,0xffb02a,Wf);for(let t of[-.6,0,.6])e(t,.35,.76,.2,.3,.08,0xffffff,K)},Gf(.75,1.2)),q(`ПОНЧИК`,35,({b:e})=>{for(let t=0;t<8;t++){let n=t/8*6.283,r=Math.cos(n)*.72,i=.72+Math.sin(n)*.72;e(r,i,0,.62,.5,.5,0xe0a050,{plain:1,rz:n}),e(r,i+.04,.22,.5,.42,.16,0xff5aa8,{plain:1,rz:n}),e(r*.97,i+.2,.31,.16,.07,.06,[0xffffff,6281471,0xffe24a,8257370][t%4],{plain:1,rz:n*2})}},[[-1,1,-.3,.35,1.9]])],volcano:[q(`ЛАВОВІ СХОДИНКИ`,45,Jf(3811120,2891046,0xff7a1a),qf),q(`ЛАВОВИЙ ФОНТАН`,120,({b:e})=>{e(0,0,0,1.9,.45,1.9,2891046),e(0,.4,0,1.6,.1,1.6,0xff7a1a,Wf),e(0,.45,0,.6,.9,.6,3811120),e(0,1.35,0,1.2,.25,1.2,2891046),e(0,1.55,0,1,.1,1,0xff7a1a,Wf);for(let t of[0,1,2,3])e([0,1,0,-1][t]*.63,.45,[1,0,-1,0][t]*.63,.3,1.1,.1,0xff5a14,{glow:1,ry:t*Math.PI/2});e(0,1.6,0,.3,.5,.3,0xffc01a,Wf)},Gf(.95,1.6)),q(`ОБСИДІАН`,70,({b:e})=>{for(let[t,n,r,i,a]of[[0,0,2.6,.8,.08],[.5,.25,1.6,.55,-.3],[-.5,.15,1.4,.5,.3],[.1,-.5,1.2,.5,0]])e(t,-.05,n,i,r,i,2760506,{rz:a,dia:1}),e(t+i*.3-Math.sin(a)*r*.2,r*.3,n+i*.5,.08,r*.5,.05,0xff5a14,{rz:a,glow:1})},Gf(.6,2.4)),q(`ЛАВОВЕ ОЗЕРЦЕ`,80,({b:e})=>{e(0,0,0,1.96,.08,1.96,2891046,K),e(0,.02,0,1.5,.1,1.5,0xff7a1a,Wf),e(.2,.05,-.1,.8,.09,.6,0xffc01a,Wf);for(let[t,n,r]of[[-.8,-.8,.35],[.8,.75,.4],[.8,-.7,.3],[-.75,.8,.3],[0,.85,.28]])e(t,0,n,r,r*.7,r,3811120,K)},Kf),q(`ВОГНИЩЕ`,60,({b:e})=>{for(let t=0;t<6;t++){let n=t/6*6.283;e(Math.cos(n)*.72,0,Math.sin(n)*.72,.4,.3,.34,t%2?4930116:6179414,{plain:1,ry:-n})}for(let t of[.5,2.1])e(0,.12,0,1.1,.2,.2,9061666,{plain:1,ry:t});Xf(e,0,.3,0,1.15)},Gf(.6,.7))],cherry:[q(`ПАЛАЦОВІ СХОДИНКИ`,45,Jf(0xd8452c,0xb83524,0xf2c230,1),qf),q(`ЧЕРВОНА БРАМА`,150,({b:e})=>{for(let t of[-.78,.78])e(t,0,0,.45,.3,.45,2826279,K),e(t,.3,0,.32,2.7,.32,0xd8452c);e(0,2.35,0,2,.24,.26,0xd8452c,K),e(0,3,0,2.5,.28,.4,0xd8452c),e(0,3.28,0,2.8,.2,.55,2826279,K);for(let t of[-1.35,1.35])e(t,3.36,0,.35,.2,.55,2826279,{plain:1,rz:t>0?.35:-.35});e(0,2.55,.04,.4,.46,.3,0xf2c230,K)},[[-1,-.6,-.2,.2,3],[.6,1,-.2,.2,3]]),q(`КАМ'ЯНИЙ ЛІХТАРИК`,80,({b:e})=>{e(0,0,0,1,.3,1,0x9aa3ae),e(0,.3,0,.42,.85,.42,0x9aa3ae),e(0,1.15,0,.9,.16,.9,8226450,K),e(0,1.31,0,.6,.5,.6,0xffe27a,Wf);for(let t of[-.33,.33])for(let n of[-.33,.33])e(t,1.31,n,.12,.5,.12,8226450,K);e(0,1.8,0,1.25,.2,1.25,8226450),e(0,2,0,.75,.18,.75,0x9aa3ae,K),e(0,2.18,0,.2,.25,.2,8226450,K)},Gf(.5,2.1)),q(`САД КАМЕНІВ`,70,({b:e})=>{e(0,0,0,1.96,.1,1.96,9061670,K),e(0,.02,0,1.76,.1,1.76,0xf4ead0,K);for(let t=-3;t<=3;t++)e(0,.11,t*.24,1.7,.03,.07,0xd9ccaa,K);e(-.35,.1,-.2,.6,.45,.5,8226450),e(.35,.1,.35,.4,.28,.36,0x9aa3ae,K),e(-.15,.1,.2,.26,.18,.26,6252660,K),e(.5,.1,-.5,.42,.28,.42,6475582,K)},Kf),q(`БАМБУК`,60,({b:e})=>{for(let[t,n,r]of[[-.5,-.4,5],[.1,-.5,6],[.55,.05,4],[-.2,.3,5]]){for(let i=0;i<r;i++)e(t,i*.62,n,.2,.58,.2,i%2?8046650:6467628,K),e(t,i*.62+.56,n,.26,.07,.26,0xc8e87a,K);for(let i of[-1,1])e(t+i*.28,r*.62-.3-(i>0?.6:0),n+i*.08,.6,.07,.2,5226522,{plain:1,rz:i*.35})}},Gf(.55,3))],ice:[q(`КРИЖАНІ СХОДИНКИ`,45,Jf(0xbfefff,8377589,0xffffff,1),qf),q(`СНІГОВИК`,80,({b:e})=>{e(0,0,0,1.3,.9,1.2,0xffffff),e(0,.9,0,.95,.7,.9,0xf3f8ff),e(0,1.6,0,.7,.6,.66,0xffffff);for(let t of[-.16,.16])e(t,1.95,.33,.11,.11,.05,1843760,K);e(0,1.78,.45,.12,.12,.36,0xff8a1a,K);for(let t of[1.05,1.3])e(0,t,.46,.12,.12,.05,1843760,K);e(0,1.55,0,.8,.14,.76,0xe8382c,K),e(.25,1.15,.45,.2,.45,.09,0xe8382c,K),e(0,2.2,0,.9,.08,.9,2830396,K),e(0,2.28,0,.56,.45,.56,2830396,K),e(0,2.28,0,.6,.12,.6,0xe8382c,K);for(let t of[-1,1])e(t*.75,1.15,0,.75,.08,.08,9061666,{plain:1,rz:t*.5})},Gf(.6,2.2)),q(`КРИЖАНА КОЛОНА`,70,({b:e})=>{e(0,0,0,1.3,.35,1.3,0xffffff),e(0,.35,0,.9,2.8,.9,8377589,{dia:1}),e(0,3.15,0,1.3,.35,1.3,0xffffff);for(let[t,n]of[[-.45,.5],[-.1,.8],[.35,.4]])e(t,3.15-n,.55,.14,n,.14,0xdff6ff,K)},Gf(.55,3.5)),q(`КРИЖАНИЙ ЛІХТАР`,80,({b:e})=>{e(0,0,0,1,.3,1,0xffffff),e(0,.3,0,.75,1,.75,0x9cf0ff,Wf);for(let t of[-.4,.4])for(let n of[-.4,.4])e(t,.3,n,.22,1.15,.22,6277360,K),e(t,1.45,n,.14,.35,.14,0xffffff,K);e(0,1.3,0,.9,.2,.9,0xdff6ff),e(0,1.5,0,.4,.5,.4,8377589,{dia:1})},Gf(.5,1.7)),q(`ПОДАРУНКИ`,60,({b:e})=>{Qf(e,-.4,0,-.3,.95,0xe8382c,0xffe24a),Qf(e,.5,0,.1,.75,3116528,0xffffff),Qf(e,-.25,0,.6,.55,5226522,0xe8382c)},Gf(.8,.8))],crystal:[q(`КРИШТАЛЕВІ СХОДИНКИ`,45,Jf(8010464,5978792,0xd9a0ff,1),qf),q(`ФІОЛЕТОВИЙ КРИСТАЛ`,90,({k:e})=>e.crystal(0x9a4df0,.8),Gf(.6,3.4)),q(`БЛАКИТНИЙ КРИСТАЛ`,90,({k:e})=>e.crystal(6281471,.65),Gf(.55,2.8)),q(`КРИСТАЛ-ЛІХТАР`,80,({b:e})=>{e(0,0,0,.8,.25,.8,4861330),e(0,.25,0,.3,1.2,.3,3678319,K),e(0,1.45,0,.8,.18,.8,4861330,K),e(0,1.7,0,.5,.75,.5,0xe3a8ff,{glow:1,ry:.78});for(let t of[-1,1])e(t*.36,1.6,0,.12,.6,.12,0xc06aff,{plain:1,rz:t*.35})},Gf(.4,2.2)),q(`КРИШТАЛЕВИЙ ФОНТАН`,150,({b:e})=>{e(0,0,0,1.9,.5,1.9,4861330),e(0,.42,0,1.6,.12,1.6,6281471,Wf),e(0,.5,0,.55,1,.55,7753928),e(0,1.5,0,1.25,.25,1.25,4861330),e(0,1.7,0,1.05,.1,1.05,6281471,Wf),e(0,1.75,0,.45,1,.45,0xc06aff,{dia:1});for(let t of[0,1,2,3])e([0,1,0,-1][t]*.66,.5,[1,0,-1,0][t]*.66,.24,1.15,.08,0x9cecff,{glow:1,ry:t*Math.PI/2})},Gf(.95,1.75))]},tp={mush:`ГРИБНИЙ`,grave:`ЦВИНТАРНИЙ`,pump:`ГАРБУЗОВИЙ`,beach:`ПЛЯЖНИЙ`,forest:`ЛІСОВИЙ`,desert:`ПУСТЕЛЬНИЙ`,swamp:`БОЛОТНИЙ`,candy:`СОЛОДКИЙ`,volcano:`ВУЛКАНІЧНИЙ`,cherry:`ВИШНЕВИЙ`,ice:`ЗИМОВИЙ`,crystal:`КРИШТАЛЕВИЙ`},np={mush:1,grave:2,pump:1,beach:3,forest:8,desert:1,swamp:3,candy:1,volcano:1,cherry:1,ice:1,crystal:1},J={},rp={};for(let e of Ld){let t=`t_`+e.id,n=ep[e.id].map((n,r)=>{let i=`d_${e.id}${r}`;return n.table=t,n.h=n.shape.reduce((e,t)=>Math.max(e,t[4]),0),n.cells=Math.max(1,Math.ceil(n.h/2-.05)),n.soft=n.h<=1.4||n.shape===qf,J[i]=n,i});rp[t]={id:e.id,tier:e.tier,tool:e.tool,name:tp[e.id]+` СТІЛ`,price:[0,150,450,1200][e.tier],isle:{...e,...e.pal},items:n}}var ip=e=>e.name;Object.defineProperty(J,"house",{enumerable:!1,value:{name:`БУДИНОК`,shape:[],h:4,cells:2,soft:!0}});function ap(e,t,n,r=0){let i=e.shape??J[e.kind].shape,a=e.land?1:.5,o=e.land?2:1,s=(t-e.x*o)/a,c=(n-e.z*o)/a,l=-1e9;r/=a;let u=(e.r%4+4)%4;u===1?[s,c]=[-c,s]:u===2?[s,c]=[-s,-c]:u===3&&([s,c]=[c,-s]);for(let[e,t,n,a,o]of i)s>e-r&&s<t+r&&c>n-r&&c<a+r&&o>l&&(l=o);return l<0?l:e.y*o+l*a}var op=new tn;function sp(e){let t=[],n=(e,n,r,i,a,o,s,c={})=>t.push({m:new tn().compose(new B(e,n+a/2,r),new jt().setFromEuler(new fn(c.rx||0,c.ry||0,c.rz||0)),new B(1,1,1)),w:i,h:a,d:o,c:s,...c});return e({b:n,k:_d({b:n,block(){}})}),t}function cp(e,t){let n=[];for(let r of e){if(n.push(U(r.w,r.h,r.d,r.c).applyMatrix4(r.m)),!t||r.glow||r.plain)continue;let e=r.dia?`diamond`:`stud`,i=Math.max(r.w,r.h,r.d),a=new V(r.c).lerp(new V(0xffffff),.09);for(let t of xu(r.w,r.h,r.d,{cell:r.cell??(i>2.6?.7:.5),faces:[`top`,`left`,`right`,`front`,`back`]}))n.push(_u(Cu[e].clone().applyMatrix4(op.copy(r.m).multiply(Su(t,e))),a))}return n.length?Tu(n):null}var lp={},up=Eu(),dp=new di({vertexColors:!0}),fp=e=>lp[e]??=(()=>{let t=sp(J[e].make),n=t.filter(e=>!e.glow),r=t.filter(e=>e.glow);return{near:cp(n,!0),far:cp(n,!1),glow:cp(r,!1)}})();function pp(e){let t=fp(e),n=new An,r=new Ci(t.near,up);return r.castShadow=r.receiveShadow=!0,n.add(r),t.glow&&n.add(new Ci(t.glow,dp)),n.lod=(e,n)=>{r.geometry=e?t.far:t.near,r.castShadow=n},n}var mp=new di({color:0x9dff7a,transparent:!0,opacity:.45,depthWrite:!1}),hp=e=>{let t=fp(e),n=new An;return n.add(new Ci(t.far,mp)),t.glow&&n.add(new Ci(t.glow,mp)),n};function gp(e){let t=cp(sp(J[e].make),!1);return t.scale(.095,.095,.05),new Ci(Tu([W(U(.9,1.15,.2,0xf6e7c4),0,.58,0),W(U(.92,.2,.22,9061666),0,1.08,0),W(U(.92,.12,.22,5226522),0,.06,0),W(t,0,.14,.14)]),up)}var _p={};function vp(e){let t=new Ci(_p[e]??=(()=>{let{isle:t,items:n}=rp[e],[r,i]=t.stone,a=sp(({b:e})=>{e(0,.86,0,1.9,.3,1.55,r,{cell:.32}),e(0,.74,0,1.75,.13,1.4,i,K),e(0,.24,0,1.4,.16,1,i,K);for(let n of[-.75,.75])for(let r of[-.57,.57])e(n,0,r,.26,.76,.26,t.under[0],K),e(n,0,r,.34,.12,.34,i,K);e(0,.9,.785,1.5,.16,.03,t.glow,K),e(-.4,1.16,.28,.95,.03,.62,2774712,{plain:1,ry:.15});for(let t of[-.2,0,.2])e(-.4+t,1.185,.28,.02,.012,.5,0x9fc0ff,{plain:1,ry:.15});e(-.5,1.2,.34,.6,.09,.09,0xa8592a,{plain:1,ry:.6}),e(-.74,1.17,.5,.18,.18,.34,0xb4bac4,{plain:1,ry:.6}),e(.5,1.16,-.2,.85,.08,.85,t.under[1],K),e(.5,.3,0,.42,.34,.42,r,K),e(-.35,.4,0,.5,.12,.34,t.glow,K),e(-.35,.52,0,.42,.12,.3,0xe8382c,K)}),o=cp(sp(J[n[np[t.id]]].make),!1);o.computeBoundingBox();let s=o.boundingBox.getSize(new B),c=Math.min(.95/s.y,.95/Math.max(s.x,s.z));return o.scale(c,c,c),o.translate(.5,1.24,-.2),Tu([cp(a,!0),o])})(),up);return t.castShadow=t.receiveShadow=!0,t}var yp=.75;function bp({S:e,grid:t,land:n,isles:r,pl:i,sound:a,chips:o,addItem:s,onCut:c}){let l={falling:[]},u=new Map(r.trees.map(e=>[e.id,e])),d=new B,f=0,p=e=>[e.isle.x+e.a,e.isle.z+e.c];l.is=e=>!!e&&(!!e.tree||!!J[e.kind]?.tree),l.grown=e=>!!e.tree||e.t>=90,l.name=e=>e.tree?ip(e.tree):J[e.kind].name;let m=e=>.15+.85*Math.min(1,e.t/90),h=(e,t,n)=>{e.tree?(e.tree.tilt=t,e.tree.k=n,e.tree.o.pose(e.tree)):(e.mesh.rotation.order=`YXZ`,e.mesh.rotation.x=t,e.mesh.scale.setScalar(n*yp))};l.plant=e=>h(e,0,m(e)),l.hit=(r,i)=>{if(!l.grown(r)||(r.chop=(r.chop??1)-i,r.shake=1,a.hit(!0),r.chop>1e-4))return!1;let o=r.mesh;return r.mesh=null,(r.tree?n:t).remove(r),r.mesh=o,r.fall=1e-4,l.falling.push(r),r.tree&&(e.cut[r.tree.id]=e.time),a.pop(),c(r),!0};function g(e){let t=e.tree?2:1,n=e.x*t,r=e.z*t,i=e.y*t,c=e.tree?e.tree.ry:e.mesh.rotation.y,l=Math.sin(c),u=Math.cos(c),f=3+(Math.random()*3|0);a.thud();for(let t=0;t<f;t++){let a=.5+t*.35;o(d.set(n+l*a*2,i+.6,r+u*a*2),e.tree?.color??5226522,7,4),s(`wood`,new B(n+l*.3,i+1+t*.4,r+u*.3),new B(l*a+(Math.random()-.5)*2.4,3+Math.random()*2,u*a+(Math.random()-.5)*2.4),i)}e.tree?h(e,0,.001):e.mesh.removeFromParent()}return l.step=a=>{for(let e=l.falling.length-1;e>=0;e--){let t=l.falling[e];t.fall+=a/.85,t.fall>=1?(l.falling.splice(e,1),g(t)):h(t,1.5*t.fall*t.fall,1)}for(let e of[t.pieces,n.pieces])for(let t of e)t.shake>0&&(t.shake=Math.max(0,t.shake-a*5),h(t,Math.sin(t.shake*14)*t.shake*.05,t.tree?1:m(t))),J[t.kind]?.tree&&t.t<90&&(t.t=Math.min(90,t.t+a),l.plant(t));if(!((f-=a)>0)){f=1;for(let t in e.cut){let a=u.get(t);if(!a){delete e.cut[t];continue}if(l.falling.some(e=>e.tree===a))continue;let[o,s]=p(a),c=n.solid(o,a.y,s)||n.solid(o,a.y+1,s),d=(e.time-e.cut[t])/180,f=c?.001:.12+.88*Math.min(1,d);d>=1&&!c&&Math.hypot(i.pos.x-o*2,i.pos.z-s*2)>3&&(delete e.cut[t],f=1,r.root(n,a)),(Math.abs(f-a.k)>.004||a.tilt)&&(a.k=f,a.tilt=0,a.o.pose(a))}}},l.fill=()=>{for(let e of l.falling)e.tree||e.mesh.removeFromParent();l.falling.length=0,f=0;for(let t of r.trees)e.cut[t.id]??(r.root(n,t),(t.k!==1||t.tilt)&&(t.k=1,t.tilt=0,t.o.pose(t)))},l}var xp=(e,t)=>e+(Math.random()*(t-e+1)|0),Sp={wood:{name:`ДЕРЕВ'ЯНА СКРИНЯ`,ingots:[1,1],seeds:[[`carrot`,2],[`tomato`,1]],heal:()=>[`bandage`],c:[0xa8592a,9061666,9278624,0xdfe5ee],dia:1},gold:{name:`ЗОЛОТА СКРИНЯ`,ingots:[2,3],seeds:[[`tomato`,2],[`corn`,2]],heal:()=>[Math.random()<.5?`medkit`:`bandage`],c:[0xffc21a,0xe89a00,0xc8342c,0xfff0a0]},diamond:{name:`АЛМАЗНА СКРИНЯ`,ingots:[4,5],seeds:[[`corn`,2],[`pumpkin`,3]],tree:1,heal:()=>[`medkit`],c:[5236469,2274520,6959056,0xffffff]}};Object.defineProperty(J,"chest",{enumerable:!1,value:{name:`СКРИНЯ`,shape:[[-.82,.82,-.56,.56,1.15]],h:1.15,cells:1,soft:!0}});var Cp=Eu(),wp={};function Tp(e){return wp[e]??=(()=>{let{c:[t,n,r,i],dia:a}=Sp[e],o={cell:.34,style:a?`diamond`:`stud`},s=[W(wu(1.6,.16,1.06,n,{cell:.34}),0,.08,0)];for(let e of[-.46,.46])s.push(W(wu(1.56,.6,.12,t,o),0,.42,e));for(let e of[-.72,.72])s.push(W(wu(.12,.6,.82,t,o),e,.42,0));s.push(W(U(1.34,.06,.82,1840144),0,.19,0));for(let e of[-.5,.5])s.push(W(U(.16,.62,.05,r),e,.42,.54),W(U(.16,.62,.05,r),e,.42,-.54));for(let e of[-.76,.76])for(let t of[-.5,.5])s.push(W(U(.14,.64,.14,r),e,.42,t));let c=[W(wu(1.62,.2,1.1,t,o),0,.1,.55),W(wu(1.62,.16,.76,t,o),0,.27,.55),W(U(1.4,.04,.9,n),0,-.01,.55)];for(let e of[-.5,.5])c.push(W(U(.18,.24,1.16,r),e,.11,.55),W(U(.18,.05,.8,r),e,.37,.55));return c.push(W(U(.34,.36,.1,r),0,.02,1.13),W(U(.18,.18,.08,i),0,0,1.19)),e===`diamond`&&c.push(W(U(.3,.3,.3,i),0,.42,.55,0,.78,0)),[Tu(s),Tu(c)]})()}function Ep(e){let t=new An,[n,r]=Tp(e),i=new Ci(n,Cp),a=new Ci(r,Cp);return a.position.set(0,.72,-.55),i.castShadow=i.receiveShadow=a.castShadow=!0,t.add(i,a),t.lid=a,t}function Dp({scene:e,S:t,grid:n,isles:r,pl:i,sound:a,chips:o,ui:s,addItem:c,save:l}){let u={pour:[]},d=r.list.flatMap(e=>e.chests.map((t,n)=>({id:`${e.isle.id}:${n}`,isle:e.isle,kind:t.kind,x:e.isle.x+t.a,z:e.isle.z+t.c,r:t.r,back:t.back??0,y:t.y??0,trees:e.trees})));for(let t of d)t.mesh=Ep(t.kind),t.mesh.rotation.y=t.r*Math.PI/2,t.mesh.position.set(t.x*2-Math.sin(t.mesh.rotation.y)*t.back,.07+t.y*2,t.z*2-Math.cos(t.mesh.rotation.y)*t.back),e.add(t.mesh);return u.list=d,u.open=e=>t.chests[e.id]!=null,u.fill=()=>{u.pour.length=0;for(let e of d)n.add(`chest`,1,e.x,e.y,e.z,{base:!0,r:e.r,chest:e,shape:[[-.82,.82,-.56-e.back,.56-e.back,1.15]]})},u.loot=e=>{let t=Sp[e.kind],n=[...Array(xp(...t.ingots)).fill(`ingot`)];for(let[e,r]of t.seeds)for(let t=0;t<r;t++)n.push(`seed:`+e);if(t.tree){let t=ip(e.trees[0]),r=Object.keys(J).find(e=>J[e].tree&&J[e].name===t);r&&n.push(r)}return[...n,...t.heal()]},u.use=e=>{let n=e.chest;if(u.open(n)){let e=Math.max(1,Math.ceil((540-(t.time-t.chests[n.id]))/180));return s.toast(`ПОРОЖНЯ. ПРИЙДИ ЧЕРЕЗ ${e} ДН.`),!1}return t.chests[n.id]=t.time,u.pour.push({c:n,l:u.loot(n),t:.35,n:0}),a.done(),s.toast(Sp[n.kind].name+`!`,`#ffe27a`),l(),!0},u.hint=e=>u.open(e.chest)?`СКРИНЯ ПОРОЖНЯ`:`ВІДКРИТИ: ${Sp[e.chest.kind].name}`,u.step=e=>{for(let t=u.pour.length-1;t>=0;t--){let n=u.pour[t];if((n.t-=e)>0)continue;n.t=.13;let r=n.l.shift();if(!r){u.pour.splice(t,1),l();continue}let i=n.c.r*Math.PI/2+(n.n++*.618%1-.5)*2.4,s=2.6+Math.random()*1.2,d=Math.sin(i),f=Math.cos(i),p=n.c.x*2,m=n.c.z*2;c(r,new B(p+d*.2,n.c.y*2+1.6,m+f*.2),new B(d*s,4.6+Math.random(),f*s),n.c.y*2),a.pop(),o(new B(p,n.c.y*2+1.1,m),0xffd83a,3,3)}for(let n of d){u.open(n)&&t.time-t.chests[n.id]>540&&Math.hypot(n.x*2-i.pos.x,n.z*2-i.pos.z)>4&&delete t.chests[n.id];let r=u.open(n)?-1.9:0,a=n.mesh.lid;Math.abs(a.rotation.x-r)>.001&&(a.rotation.x+=(r-a.rotation.x)*Math.min(1,e*9)),n.mesh.visible=Math.hypot(n.x*2-i.pos.x,n.z*2-i.pos.z)<110}},u}function Op({S:e,isles:t,pl:n,mobs:r}){let i={list:t.list.flatMap(e=>e.houses.map((t,n)=>({id:`${e.isle.id}:${n}`,isle:e.isle,x:e.isle.x+t.x,z:e.isle.z+t.z,hw:t.hw,hd:t.hd,wake:t.wake??1.6,look:t.look??e.isle.look,spots:t.zombies.map(([t,n,r])=>[e.isle.x+t,e.isle.z+n,r])})))},a=0,o=new Map,s=e=>Math.max(Math.abs(n.pos.x-e.x*2)-e.hw,Math.abs(n.pos.z-e.z*2)-e.hd);return i.alive=e=>(o.get(e.id)??[]).filter(e=>r.list.includes(e)&&!e.dead),i.left=t=>t.spots.length-(e.homes[t.id]?.n??0),i.dead=t=>{if(!t.home)return;let n=e.homes[t.home.id]??={n:0,t:0};n.n++,n.t=e.time},i.step=t=>{for(let e of r.list)if(e.idle&&s(e.home)<e.home.wake)for(let t of i.alive(e.home))t.idle=!1;if(!((a-=t)>0)){a=.4;for(let t of i.list)if(t.spots.length){let n=s(t),a=o.get(t.id);if(e.homes[t.id]&&n>30&&e.time-e.homes[t.id].t>540&&delete e.homes[t.id],n<20&&!a)o.set(t.id,t.spots.slice(e.homes[t.id]?.n??0).map(([e,n,i],a)=>{let o=r.spawn(e*2,i*2,n*2,t.isle.tier===3?5:3,void 0,0,t.look.bear?{look:t.look,size:1.25,hp:t.isle.tier===3?210:150,dmg:t.isle.tier===3?17:13,sp:3.6}:{look:t.look});return o.home=t,o.idle=!0,o.yaw=o.want=a*2.4,o}));else if(a&&n>42){for(let e of i.alive(t))r.remove(e);o.delete(t.id)}}}},i.clear=()=>{for(let e of o.values())for(let t of e)r.list.includes(t)&&r.remove(t);o.clear(),a=0},i}function kp(){let e=new zn,t=new Eo(28,1,.1,60),n=new cu({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setSize(144,144,!1),e.add(new mo(0xffffff,0x99a8cc,2.4));let r=new ko(0xffffff,2);r.position.set(-2,4,4),e.add(r);let i=(r,i=.5,a=-.65,o=0,s=1)=>{let c=new An,l=new er().setFromObject(r),u=l.getCenter(new B),d=l.getSize(new B).length();r.position.sub(u),c.add(r),c.rotation.set(i,a,o),e.add(c),t.position.set(0,0,d*2.05/s),n.render(e,t),e.remove(c),c.remove(r);let f=document.createElement(`canvas`);return f.width=f.height=144,f.getContext(`2d`).drawImage(n.domElement,0,0),f};return{shot:i,plat:(e,t)=>{let n={kind:e,n:t,x:0,y:0,z:0},r=cd(t,0,0,0),a=new Set(r.map(String)),o=ld(r,(e,t,r)=>a.has([e,t,r].join())?n:void 0),s=i(o,.55,-.7,0,1.1);return o.free(),s},done:()=>{n.dispose(),n.forceContextLoss()}}}var Ap=e=>[-1,1].flatMap(e),Y=(e,t,n,r,i={})=>wu(e,t,n,r,{cell:.28,...i}),jp=(e,t,n,r,i,a,o,s=[])=>Tu([W(Y(e,t,e*1.05,r),0,-t/2+.1,0),W(Y(e*1.15,n,e*1.2,i),0,-t-n/2+.14,.03),W(Y(a,a*.85,a,o),0,-t-n-a*.2+.1,.06),...s]),Mp=(e,t,n,r,i,a=[])=>Tu([W(Y(e,t,e,n),0,-t/2+.06,0),W(Y(e*1.15,.2,r,i),0,-t+.02,(r-e)/2),...a]),Np=(e,t,n,r,i,a=r*.7)=>Ap(o=>[W(U(r,a,.05,i),o*e,t,n)]),Pp={golem:()=>{let e=3811890,t=4863552,n=0xff6a14,r=0xffc83a;return{skin:n,wide:.95,tall:2.5,shoulder:[1.08,1.82,0],hip:[.42,.78,0],body:Tu([W(Y(1.05,.5,.8,e),0,.95,0),W(Y(1.7,1,1.05,t),0,1.6,0),W(Y(1.2,.4,.8,e),0,2.15,-.12),W(Y(.62,.5,.55,e),0,2.2,.42),...Ap(r=>[W(Y(.7,.55,.8,e),r*.98,2.12,-.02,0,0,-r*.2),W(U(.3,.42,.3,t),+r,2.5,-.1,0,0,-r*.35),W(U(.12,.24,.12,n),r*1.08,2.76,-.1,0,0,-r*.35)]),...Np(.15,2.28,.7,.16,r),W(U(.4,.1,.05,n),0,2.06,.7),W(U(.5,.5,.06,n),0,1.62,.54),W(U(.28,.28,.08,r),0,1.62,.55),...[[-.5,1.9,.5,-.7],[.5,1.9,.5,.7],[-.5,1.35,.5,.6],[.5,1.35,.5,-.6]].map(([e,t,r,i])=>W(U(r,.09,.06,n),e,t,.54,0,0,i)),W(U(.12,.7,.06,n),.3,1.6,-.54,0,0,.4),W(U(.12,.6,.06,n),-.35,1.7,-.54,0,0,-.5),...[0,1,2].map(t=>W(U(.26,.4,.26,e),(t-1)*.36,2.45,-.4,-.4))]),hands:[0,1].map(()=>jp(.46,.6,.55,t,e,.74,t,[W(U(.5,.1,.52,n),0,-.52,.02),W(U(.5,.1,.05,r),0,-1.26,.45),W(U(.1,.4,.05,n),.1,-.85,.32)])),leg:Mp(.6,.78,e,.85,t,[W(U(.62,.09,.62,n),0,-.36,0)])}},yeti:()=>{let e=0xf2f8ff,t=0xd5e4f4,n=5935044,r=0xe8d8b0;return{skin:e,wide:.9,tall:2.5,shoulder:[.98,1.85,.05],hip:[.38,.72,0],body:Tu([W(Y(1.35,.7,1,t),0,.98,.02),W(Y(1.65,.95,1.1,e),0,1.62,0),W(Y(.95,.8,.2,n),0,1.5,.52),W(Y(.95,.7,.8,e),0,2.3,.2),W(Y(.66,.44,.12,n),0,2.26,.62),W(Y(.8,.16,.3,t),0,2.54,.56),...Np(.17,2.36,.69,.13,0xffe27a),W(U(.44,.16,.06,2043722),0,2.12,.69),...Ap(e=>[W(U(.08,.16,.06,0xffffff),e*.15,2.17,.72),W(U(.5,.16,.16,r),e*.62,2.46,.15),W(U(.15,.42,.15,r),e*.82,2.66,.15),W(U(.1,.2,.1,0xffffff),e*.78,2.92,.15),W(Y(.6,.42,.8,t),e*.9,2.05,0,0,0,-e*.25)]),...[-.5,-.17,.17,.5].map((n,r)=>W(U(.28,.34,.14,r%2?e:t),n,.68,.48))]),hands:[0,1].map(()=>jp(.46,.7,.6,e,t,.6,n,[W(U(.62,.22,.6,e),0,-1.12,.03),...[-.18,0,.18].map(e=>W(U(.09,.24,.09,0xe8f0fa),e,-1.7,.26))])),leg:Mp(.58,.72,e,.9,n,[W(U(.66,.2,.66,t),0,-.5,0)])}},troll:()=>{let e=7311202,t=8824952,n=9081762,r=6964264;return{skin:e,wide:.95,tall:2.5,shoulder:[.98,1.85,.08],hip:[.4,.74,0],body:Tu([W(Y(1.5,.95,1.25,t),0,1.15,.1),W(Y(1.55,.75,.95,e),0,1.8,-.05),W(Y(1.56,.2,1.3,5913124),0,.82,.1),W(U(.4,.3,.06,0xffc21a),0,.82,.77),W(Y(.8,.5,.08,0xb02a2a),0,.55,.66),W(Y(.8,.62,.72,e),0,2.28,.32),W(U(.3,.3,.26,t),0,2.2,.76),W(Y(.86,.16,.24,t),0,2.56,.58),...Np(.26,2.4,.69,.18,0xffd21f,.14),W(U(.58,.12,.08,2042394),0,2.02,.68),...Ap(t=>[W(U(.12,.3,.12,0xf6ead6),t*.22,2.06,.74),W(U(.34,.2,.1,e),t*.52,2.34,.2,0,0,t*.4),W(Y(.66,.34,.86,n),t*.95,2.14,0,0,0,-t*.22),W(U(.16,.3,.16,0xdfe5ee),t*1.06,2.4,0,0,0,-t*.22)]),W(Y(.66,.2,.6,n),0,2.64,.26),...[-.24,0,.24].map(e=>W(U(.13,.24,.13,0xffc21a),e,2.82,.4))]),hands:[jp(.42,.62,.55,e,t,.5,e,[W(U(.52,.3,.56,n),0,-.85,.03),W(Y(.2,.2,1.3,r),0,-1.32,.55),W(Y(.56,.56,.95,r),0,-1.32,1.4),...[[.32,0],[-.32,0],[0,.32],[0,-.32]].flatMap(([e,t])=>[1.15,1.6].map(n=>W(U(.16,.16,.16,0xdfe5ee),e,-1.32+t,n)))]),jp(.42,.62,.55,e,t,.56,e,[W(U(.52,.3,.56,n),0,-.85,.03)])],leg:Mp(.56,.74,e,.85,5913124,[W(U(.62,.3,.62,8018484),0,-.12,0)])}},sphinx:()=>{let e=0xe0b068,t=0xf0c987,n=0xffc21a,r=3107544;return{skin:e,quad:1,wide:1.05,tall:2.6,shoulder:[.48,1,.95],hip:[.46,1,-.95],body:Tu([W(Y(1.3,.95,2.5,e),0,1.4,0),W(Y(1.45,1.15,.9,t),0,1.55,.85),W(Y(1.4,1,.8,t),0,1.4,-.95),W(Y(1.2,.26,.7,n),0,2.16,.95),W(U(1.22,.1,.72,r),0,2.16,.95),W(Y(.72,.8,.66,t),0,2.6,1.15),W(Y(1,.24,.86,n),0,3.04,1.1),...Ap(e=>[...[0,1,2,3].map(t=>W(U(.26,.24,.72,t%2?n:r),e*.5,2.9-t*.23,1.06)),W(U(.18,.1,.05,1844272),e*.18,2.7,1.49),W(U(.08,.07,.06,8254719),e*.18,2.7,1.5),W(Y(.16,.7,1.3,n),e*.78,2,-.1,.25,0,-e*.25),W(Y(.12,.5,.9,r),e*.92,2.2,-.35,.35,0,-e*.35)]),W(U(.3,.07,.05,9067050),0,2.42,1.49),W(Y(.2,.5,.2,r),0,2.1,1.48),W(U(.12,.36,.14,n),0,3.2,1.46),W(U(.18,.18,.9,e),0,1.9,-1.6,.7),W(Y(.3,.34,.3,n),0,2.3,-1.95)]),hands:[0,1].map(()=>Mp(.5,1,e,.95,t,[W(U(.54,.16,.56,n),0,-.55,0)])),leg:Mp(.52,1,e,.85,t)}},rhino:()=>{let e=9407110,t=0xa8a29c,n=0xf2e4cf;return{skin:e,quad:1,wide:1.05,tall:2.1,shoulder:[.46,.85,.75],hip:[.48,.85,-.8],body:Tu([W(Y(1.5,1.15,2.1,e),0,1.35,-.1),W(Y(1.62,.95,.62,t),0,1.5,.6),W(Y(1.62,1,.62,t),0,1.45,-.85),W(Y(1.1,.5,.8,e),0,2.02,.35),W(Y(.95,.75,.6,e),0,1.45,1.15),W(Y(.8,.5,.8,t),0,1.15,1.65),W(Y(.62,.4,.3,e),0,1.1,2.05),W(U(.3,.44,.34,n),0,1.48,1.95,.2),W(U(.22,.4,.22,n),0,1.84,2.05,.35),W(U(.12,.34,.12,0xffffff),0,2.14,2.18,.45),W(U(.2,.36,.2,n),0,1.72,1.55,.15),...Np(.32,1.66,1.47,.22,0xffd21f,.2),...Ap(e=>[W(U(.3,.09,.1,5919824),e*.31,1.81,1.49,0,0,e*.35),W(U(.07,.12,.05,1840144),e*.3,1.65,1.51)]),...Ap(e=>[W(U(.05,.12,.16,0xff3a1a),e*.42,1.42,1.6),W(U(.2,.36,.12,t),e*.36,1.98,1.2,0,0,-e*.3),W(U(.07,.06,.05,5919824),e*.12,1.2,2.21)]),W(U(.56,.05,.05,5919824),0,.98,2.21),W(U(.14,.6,.14,e),0,1.5,-1.25,.3),W(U(.2,.2,.2,5917242),0,1.2,-1.36),...[[-.4,.3],[.4,.3],[0,-.3],[-.4,-.85],[.4,-.85]].map(([e,t])=>W(U(.28,.14,.28,0xd8452c),e,t>0?2.32:1.98,t))]),hands:[0,1].map(()=>Mp(.52,.85,e,.62,4867136)),leg:Mp(.54,.85,e,.62,4867136)}},oni:()=>{let e=0xd8352c,t=0xee5a48,n=0xffb02a,r=2759196,i=0xf6ead6;return{skin:e,wide:.85,tall:2.5,shoulder:[.92,1.9,.02],hip:[.36,.8,0],body:Tu([W(Y(1.1,.55,.8,e),0,1.2,0),W(Y(1.55,.85,.95,t),0,1.75,0),W(Y(1.16,.4,.88,n),0,.85,0),...[-.4,-.1,.2,.45].map((e,t)=>W(U(.1,.3,.06,r),e,.86+t%2*.05,.45,0,0,.3)),...Ap(t=>[W(U(.5,.06,.05,e),t*.36,1.5,.49),W(Y(.18,.5,.18,i),t*.28,2.92,.28,0,0,-t*.3),W(U(.1,.2,.1,n),t*.38,3.2,.28,0,0,-t*.3),W(U(.1,.22,.08,i),t*.2,2.2,.62),W(U(.24,.08,.06,r),t*.19,2.56,.58,0,0,t*.35),W(Y(.5,.3,.72,e),t*.86,2.14,0,0,0,-t*.2)]),W(Y(.78,.66,.66,e),0,2.42,.22),...Np(.18,2.44,.56,.14,0xffe27a),W(U(.46,.14,.06,r),0,2.2,.56),W(U(.18,.14,.14,t),0,2.34,.6),W(Y(.9,.3,.7,r),0,2.74,.08),W(Y(.92,.6,.2,r),0,2.45,-.18),...[0,1,2,3,4].map(e=>W(U(.16,.16,.16,0xf2c230),(e-2)*.26,1.94-Math.cos((e-2)*.7)*.2,.52))]),hands:[jp(.4,.62,.55,t,e,.46,e,[W(U(.52,.18,.54,0xf2c230),0,-.98,.03),W(Y(.18,.18,1,r),0,-1.32,.45),W(Y(.42,.42,1.3,4867664),0,-1.32,1.45),...[1,1.4,1.8].flatMap(e=>[[.24,0],[-.24,0],[0,.24],[0,-.24]].map(([t,n])=>W(U(.13,.13,.13,0xf2c230),t,-1.32+n,e)))]),jp(.4,.62,.55,t,e,.5,e,[W(U(.52,.18,.54,0xf2c230),0,-.98,.03)])],leg:Mp(.5,.8,e,.78,t,[W(U(.56,.14,.56,0xf2c230),0,-.6,0)])}},ent:()=>{let e=6965804,t=8346166,n=6265402,r=8042570,i={style:`diamond`};return{skin:n,wide:.9,tall:2.7,shoulder:[.92,1.95,0],hip:[.4,.75,0],body:Tu([W(Y(1.3,1.5,1.05,e,i),0,1.45,0),W(Y(1.5,.5,1.15,t,i),0,2.05,0),W(Y(1.1,.5,.9,t,i),0,2.5,0),...Np(.26,2.3,.6,.2,0xd8ff5a,.16),W(U(.2,.3,.2,e),0,2.12,.66),W(U(.5,.14,.06,2759696),0,1.86,.59),...Ap(t=>[W(Y(.42,.12,.2,n),t*.28,2.48,.58,0,0,t*.25),W(U(.22,.9,.22,e),t*.5,3.05,0,0,0,-t*.5),W(Y(.8,.5,.8,r),t*.85,3.4,0),W(Y(.62,.3,.9,n),t*.88,2.22,0,0,0,-t*.15)]),W(Y(1.25,.6,1.1,n),0,2.98,-.05),W(Y(.8,.5,.75,r),.1,3.5,0),...[[-.36,.5],[-.12,.8],[.12,.95],[.36,.6]].map(([e,t])=>W(U(.2,t,.16,e>0?r:n),e,1.74-t/2,.62)),W(U(.3,.12,.3,0xe0342a),-.7,1.35,.3),W(U(.12,.2,.12,0xf6ead6),-.7,1.22,.3),W(Y(.7,.3,.12,n),.25,1,.55)]),hands:[0,1].map(()=>Tu([W(Y(.42,.75,.44,e,i),0,-.28,0),W(Y(.54,.7,.56,t,i),0,-.92,.04),W(Y(.6,.2,.6,n),0,-.6,.02),...[[-.2,.16],[.2,.16],[0,-.18],[0,.26]].map(([t,n])=>W(U(.16,.46,.16,e),t,-1.42,n,n*.8,0,t))])),leg:Tu([W(Y(.6,.72,.6,e,i),0,-.3,0),...[[-.3,.1],[.3,.1],[0,.4],[0,-.3]].map(([e,n])=>W(Y(.28,.2,.4,t,i),e,-.64,n,0,e*3))])}},grizzly:()=>{let e=7291942,t=9067060,n=2758672;return{skin:t,quad:1,wide:1,tall:2.2,shoulder:[.46,.9,.8],hip:[.48,.9,-.8],body:Tu([W(Y(1.45,1.1,2,e),0,1.35,-.1),W(Y(1.5,.75,.95,t),0,1.95,.5),W(Y(1.4,1,.8,e),0,1.4,-.85),W(Y(.95,.85,.75,e),0,1.7,1.3),W(Y(.52,.4,.45,t),0,1.5,1.82),W(U(.22,.14,.08,n),0,1.66,2.07),W(U(.4,.14,.06,8002074),0,1.36,2.04),...Ap(e=>[W(U(.07,.14,.06,0xffffff),e*.14,1.38,2.06),W(Y(.28,.3,.16,t),e*.38,2.22,1.15),W(U(.14,.14,.05,0xf0a0a0),e*.38,2.2,1.25),W(U(.28,.08,.06,n),e*.3,2.09,1.7,0,0,e*.3)]),...Np(.32,1.95,1.69,.18,0xffb02a,.15),...[0,1,2].map(e=>W(U(.06,.5,.05,0xd89a7a),.748,1.6,.35+e*.2,.3)),...[0,1,2].map(e=>W(U(.05,.4,.06,0xd89a7a),-.3-e*.12,2.05,.99,0,0,.3)),W(Y(.3,.3,.26,t),0,1.7,-1.3)]),hands:[0,1].map(()=>Tu([W(Y(.52,.85,.56,e),0,-.36,0),W(Y(.6,.24,.76,n),0,-.77,.08),...[-.18,0,.18].map(e=>W(U(.1,.12,.26,0xf2e4cf),e,-.82,.54))])),leg:Mp(.56,.9,e,.75,n)}}},Fp=.7,Ip=.95,Lp=e=>Math.floor(e/180)+1,Rp=e=>e%180/180,zp=e=>Math.min(24,e+1),Bp=e=>Math.min(8,Math.ceil((e+1)/2)),Vp=e=>100+(e-1)*8,Hp=e=>Math.min(20,7+e),Up=e=>Math.min(3.8,2.2+e*.12),Wp=7127114,Gp=8837216,Kp=2794424,qp=4865960,Jp=1911320,Yp=new Map,Xp=(e,t=.18)=>new V(e).lerp(new V(0xffffff),t).getHex(),Zp={mush:e=>[W(e(.86,.26,.86,0xe0342a),0,1.92,.02),W(e(.56,.2,.56,0xe0342a),0,2.14,.02),...[[-.24,.44],[.22,.44]].map(([e,t])=>W(U(.16,.14,.03,0xffffff),e,1.93,t+.02))],top:e=>[W(U(.74,.07,.74,1842984),0,1.84,.02),W(e(.46,.42,.46,2501174),0,2.08,.02),W(U(.48,.09,.48,8257456),0,1.93,.02)],pump:e=>[W(e(.7,.62,.66,0xff8a12,{cell:.22}),0,1.6,.02),W(U(.12,.18,.12,3840534),0,1.98,.02),...[-.16,.16].map(e=>W(U(.15,.14,.03,3808264),e,1.68,.37)),W(U(.4,.1,.03,3808264),0,1.45,.37)],straw:e=>[W(U(.94,.07,.94,0xf2cf6a),0,1.85,.02),W(e(.5,.22,.5,0xf7dc85),0,1.97,.02),W(U(.52,.07,.52,0xff4a3a),0,1.91,.02)],leaf:e=>[W(e(.62,.2,.6,3845686),0,1.9,.02),...[-1,1].flatMap(e=>[W(U(.08,.42,.08,8013092),e*.26,2.1,0,0,0,-e*.4),W(U(.07,.24,.07,8013092),e*.42,2.18,0,0,0,-e*1.1)])],pharaoh:e=>[W(e(.6,.16,.58,0xffc21a),0,1.87,.02),...[-.31,.31].map(e=>W(U(.1,.62,.42,3107544),e,1.56,-.03)),...[-.31,.31].map(e=>W(U(.11,.1,.43,0xffc21a),e,1.56,-.03)),W(U(.1,.2,.1,0xffc21a),0,2,.26),W(U(.54,.05,.53,0xfff6e0),0,1.5,.02)],moss:e=>[W(e(.6,.14,.58,8038458),0,1.86,.02),W(U(.12,.34,.1,8038458),-.27,1.64,.2),W(U(.12,.24,.1,6722618),.27,1.7,.2),W(U(.07,.3,.07,0xf6ead6),.1,2.05,0),W(U(.22,.1,.22,0xe8862a),.1,2.22,0)],candy:e=>[W(e(.5,.14,.5,0xffffff),0,1.87,.02),...[0,1,2,3].map(e=>W(U(.3-e*.065,.15,.3-e*.065,e%2?0xffffff:0xff3a5a),0,2+e*.15,.02))],horns:()=>[...[-1,1].flatMap(e=>[W(U(.14,.22,.14,0xf2d9b0),e*.25,1.9,.05,0,0,-e*.5),W(U(.1,.26,.1,0xff8a1a),e*.37,2.08,.05,0,0,-e*.1)])],samurai:e=>[W(U(1,.08,1,0xd9a860),0,1.85,.02),W(e(.7,.14,.7,0xe8bd78),0,1.95,.02),W(U(.38,.14,.38,0xd9a860),0,2.08,.02),W(U(.54,.08,.02,0xffffff),0,1.74,.285),W(U(.1,.08,.03,0xe8281c),0,1.74,.29)],ice:()=>[W(U(.58,.12,.58,0xdff6ff),0,1.85,.02),...[[-.22,.3],[0,.46],[.22,.3]].map(([e,t])=>W(U(.13,t,.13,8381439),e,1.9+t/2,.16)),...[-.22,.22].map(e=>W(U(.13,.28,.13,8381439),e,2.04,-.16))],crystal:()=>[[0,.5,0],[-.2,.36,.4],[.2,.36,-.4]].map(([e,t,n])=>W(U(.17,t,.17,0xd9a0ff),e,1.82+t/2,0,0,0,n)).concat([-.36,.36].map(e=>W(U(.16,.36,.16,0xc06aff),e,1.36,-.05,0,0,-Math.sign(e)*.5))),knight:e=>[W(e(.62,.3,.6,0x9aa3b2,{cell:.22}),0,1.78,.02),W(U(.1,.46,.1,8226712),0,1.5,.3),...[-.3,.3].map(e=>W(U(.07,.4,.5,9081762),e,1.5,.02)),W(U(.1,.34,.5,0xd8352c),0,2.08,-.06)],lion:e=>[W(e(.86,.8,.3,0x9a5a24,{cell:.24}),0,1.58,-.1),W(U(.74,.2,.5,0xb5702c),0,1.9,0),...[-.28,.28].map(e=>W(U(.18,.18,.12,0xd9a04a),e,2.05,.1))],ember:()=>[[0,.34,0],[-.2,.24,.3],[.2,.26,-.3]].map(([e,t,n])=>W(U(.2,t,.2,0xff7a1a),e,1.82+t/2,0,0,0,n)).concat([W(U(.1,.18,.1,0xffe27a),0,2.22,0)])},Qp={pharaoh:-.25,leaf:-.22,moss:-.35,candy:-.35,horns:-.4,samurai:-.12,ice:-.32,crystal:-.4},$p=e=>[W(U(.66,.16,.66,e),0,2.3,.02),...[-.26,0,.26].flatMap(t=>[-.26,.3].map(n=>W(U(.12,.2,.12,e),t,2.46,n))),W(U(.14,.12,.04,0xff2a4a),0,2.3,.36)];function em(e,t=0){let n=(e?.hat??``)+t;if(Yp.has(n))return Yp.get(n);let r=(e,t,n,r,i={})=>wu(e,t,n,r,{cell:.2,...i});if(e?.bear){let i=e.skin,a=Xp(i,.16),o=e.ink,s={studColor:a},c={body:Tu([W(r(.92,.8,1.45,i,s),0,.98,-.1),W(r(.8,.3,.6,i,s),0,1.42,.2),W(r(.62,.58,.5,i,{...s,faces:[`top`,`left`,`right`,`back`]}),0,1.32,.82),W(U(.34,.26,.26,a),0,1.2,1.16),W(U(.16,.1,.06,o),0,1.29,1.3),...[-1,1].flatMap(e=>[W(U(.2,.2,.12,i),e*.24,1.68,.74),W(U(.1,.1,.04,0xf0a0a0),e*.24,1.68,.81),W(U(.1,.1,.04,o),e*.17,1.42,1.07)]),W(U(.2,.2,.16,a),0,1.2,-.88),...t?$p(0xffc21a).map(e=>W(e,0,-.5,.8)):[]]),arms:Tu([-.29,.29].flatMap(e=>[W(r(.3,.6,.34,i,s),e,-.28,0),W(U(.32,.12,.42,o),e,-.56,.05)])),leg:Tu([W(r(.3,.6,.36,i,s),0,-.28,0),W(U(.32,.12,.42,o),0,-.56,.04)])};return Yp.set(n,c),c}let i=e?.skin??Wp,a=e?Xp(e.skin):Gp,o=e?.shirt??Kp,s=e?.pants??qp,c=e?.lava?0xffc01a:0xff4a3a,l=e?.lava?0xff5a14:Jp,u={body:Tu([W(r(.62,.62,.34,o),0,.97,0),W(U(.2,.16,.02,e?.lava?0xff7a1a:i),.12,.8,.185),W(U(.64,.07,.36,Xp(s,.12)),0,.68,0),W(r(.52,.5,.5,i,{studColor:a,faces:[`top`,`left`,`right`,`back`],cell:.25}),0,1.55,.02),W(U(.13,.1,.03,l),-.13,1.6,.28),W(U(.13,.1,.03,l),.13,1.6,.28),W(U(.05,.05,.035,c),-.12,1.6,.29),W(U(.05,.05,.035,c),.12,1.6,.29),W(U(.28,.09,.03,l),0,1.4,.28),W(U(.05,.05,.035,0xf4f1dc),-.07,1.42,.285),W(U(.05,.05,.035,0xf4f1dc),.06,1.38,.285),...e?Zp[e.hat](r):[],...t?$p(t===3?6287615:0xffc21a).map(t=>W(t,0,Qp[e.hat]??0,0)):[]]),arms:Tu([-.41,.41].flatMap(e=>[W(r(.2,.22,.26,o),e,0,.06),W(r(.18,.18,.46,i,{studColor:a}),e,0,.4)])),leg:Tu([W(r(.28,.5,.3,s),0,-.27,0),W(U(.29,.16,.36,2829112),0,-.58,.03)])};return Yp.set(n,u),u}function tm({scene:e,S:t,grid:n,pl:r,hurt:i,ui:a,sound:o,chips:s,sky:c,hemi:l,sun:u,isOver:d,onDead:f=()=>{}}){let p=Eu(),m=Eu({emissive:0xc02010}),h=[],g=new Map,_={on:!0,list:h},v=new oa(new Nr,new ta({color:0xffffff,size:2.6,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));{let e=[];for(let t=0;t<420;t++){let t=Math.random()*6.283,n=.06+Math.random()*.94,r=Math.sqrt(1-n*n);e.push(Math.cos(t)*r*380,n*380,Math.sin(t)*r*380)}v.geometry.setAttribute(`position`,new xr(e,3)),v.frustumCulled=!1}let y=new An,b=(e,t,n,r,i,a)=>{let o=new Ci(new ka(e,t),new di({color:a,fog:!1,transparent:!0,depthWrite:!1}));o.position.set(n,r,i),y.add(o)};b(38,38,0,0,0,0xf4f2dc),b(9,9,-8,7,.5,0xd9d6bb),b(6,6,9,10,.5,0xd9d6bb),b(11,11,6,-8,.5,0xd9d6bb),y.position.set(-120,125,-310),y.lookAt(0,0,0),c.add(v,y);let x=e=>new V(e),S={s:x(0xffffff),f:x(0xd9f4ff),h:x(0xffffff),u:x(0xfff3d8)},C={s:x(1844824),f:x(2239580),h:x(9413887),u:x(0xa9bcff)};_.dark=()=>{let e=Rp(t.time),n=(t,n)=>kt.smoothstep(e,t,n);return e<.8?n(.61,Fp):1-n(Ip,1)};let w=``;_.look=()=>{let n=_.dark();c.material.color.lerpColors(S.s,C.s,n),e.fog.color.lerpColors(S.f,C.f,n),l.color.lerpColors(S.h,C.h,n),l.intensity=2.1-1.05*n,u.color.lerpColors(S.u,C.u,n),u.intensity=2.3-1.35*n,v.material.opacity=n,y.children.forEach(e=>{e.material.opacity=n}),y.visible=v.visible=n>.02;let r=`ДЕНЬ ${Lp(t.time)}${n>.5?` - НІЧ`:``}`;r!==w&&(w=r,a.clock(r,n>.5))};let T=!1,E=(e,t,r)=>{let i=n.get(e,t,r);if(!i||i.kind===`bed`)return!1;let a=J[i.kind];return!a||!(a.soft||T)},D=!1,O=(e,t,r)=>{let i=n.get(e,t,r)?.kind;return i===`deco`||i===`altar`||!!J[i]},k=(e,t,n,r=D)=>(e!==0||n!==0)&&!E(e,t,n)&&!E(e,t+1,n)&&E(e,t-1,n)&&(r||!O(e,t-1,n)),A=(e,t=0)=>{for(let[n,r]of t?[[0,0],[t,0],[-t,0],[0,t],[0,-t]]:[[0,0]]){let t=Math.round((e.x+n)/1),i=Math.round((e.z+r)/1);for(let n=Math.floor((e.y+.4)/1),r=0;r<9;r++,n--)if(k(t,n,i,!0))return[t,n,i]}return null},ee=(e,t,r,i=.1)=>{let a=n.get(Math.round(+e),Math.floor((t+.15)/1),Math.round(+r));return a?.kind===`house`&&ap(a,e,r,i)>t+.6},j=(e,t,n,r)=>{for(let i of[.2,.5,.8])if(ee((e[0]+t*i)*1,+r,(e[2]+n*i)*1,.2))return!0;return!1},te=new Map,M=null,N=0;function P(){T=!1,ne(),M&&h.some(e=>{if(e.dead||e.up||e.idle)return!1;let t=A(e.pos);return!t||!te.has(t.join())})&&(T=!0,ne())}function ne(){let e=A(r.pos,.3);if(!e)return;M=e,D=O(e[0],e[1]-1,e[2]),te=new Map([[e.join(),null]]);let t=[e],i=new Set,a=26e3;for(let e of h)if(!e.dead&&!e.up&&!e.idle){let t=A(e.pos);t&&i.add(t.join())}for(let e=0;e<t.length&&e<a;e++){let r=t[e];i.size&&i.delete(r.join())&&!i.size&&(a=e+500);for(let[e,i]of[[1,0],[-1,0],[0,1],[0,-1]])for(let a of n.col(r[0]+e,r[2]+i)??[]){let n=a+1;if(Math.abs(n-r[1])>10)continue;let o=r[0]+e,s=r[2]+i,c=o+`,`+n+`,`+s;if(te.has(c)||!k(o,n,s)||j(r,e,i,Math.max(n,r[1])))continue;let l=Math.max(n,r[1]),u=!0;for(let e=n;e<=l+1;e++)E(o,e,s)&&(u=!1);for(let e=r[1];e<=l+1;e++)E(r[0],e,r[2])&&(u=!1);u&&(te.set(c,r),t.push([o,n,s]))}}}let re=(e,t,n)=>{let r=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/.4),i=-(t.z-e.z),a=t.x-e.x,o=Math.hypot(i,a)||1;for(let s=0;s<=r;s++)for(let c of[-.35,.35]){let l=s/(r||1);if(ee(e.x+(t.x-e.x)*l+i/o*c,+n,e.z+(t.z-e.z)*l+a/o*c,.16)||!k(Math.round((e.x+(t.x-e.x)*l+i/o*c)/1),n,Math.round((e.z+(t.z-e.z)*l+a/o*c)/1)))return!1}return!0},ie=new ha(.48,.48,.03,40),ae=new Ma(.45,.04,8,40).rotateX(Math.PI/2);function oe(){let t=new An;return t.add(new Ci(ie,new di({color:0xffffff,transparent:!0,opacity:.72,depthWrite:!1})),new Ci(ae,new di({color:0xffffff}))),e.add(t),t}let se=t=>{let n=g.get(t);n&&(e.remove(n),n.children.forEach(e=>e.material.dispose()),g.delete(t))};_.circleAt=(e,n,r)=>t.circles.some(t=>t.x===e&&t.z===r&&t.y===n);function ce(e){let i=r.ground&&A(r.pos,.3);if(!i)return!1;let a=null,s=99;for(let e=-6;e<=6;e++)for(let t=-6;t<=6;t++){let r=Math.hypot(e,t);r<s&&k(i[0]+e,i[1],i[2]+t)&&!n.get(i[0]+e,i[1],i[2]+t)&&!_.circleAt(i[0]+e,i[1],i[2]+t)&&(s=r,a=[i[0]+e,i[1],i[2]+t])}return a?(t.circles.push({x:a[0],y:a[1],z:a[2],n:e,day:Lp(t.time),w:t.wave}),o.circle(),!0):!1}let F=0,le=0;function ue(e){let r=Lp(t.time),i=Rp(t.time);if(r%2==0&&t.marked!==r&&i>.05&&i<.66&&(t.marked=r,t.wave++,t.todo=Bp(t.wave),t.left=zp(t.wave),F=0,a.toast(`БІЛЕ КОЛО! ЗАВТРА ВНОЧІ`,`#ffffff`),a.toast(`ЗВІДСИ ВИЛІЗУТЬ ЗОМБІ`,`#ff6a5a`)),t.todo>0&&(F-=e)<=0){let e=Math.ceil(t.left/t.todo);ce(e)?(t.todo--,t.left-=e,F=9):F=.3}for(let o=t.circles.length-1;o>=0;o--){let s=t.circles[o],c=g.get(s);for(c||(c=oe(),g.set(s,c));E(s.x,s.y,s.z);)s.y++;let l=r>s.day&&(i>.7||r>s.day+1),u=n.get(s.x,s.y,s.z)?.kind===`bed`?.5:0;c.position.set(+s.x,+s.y+.08+u,+s.z);let d=1+Math.sin(t.time*(l?9:2.4))*(l?.07:.03);c.scale.set(d,1,d),l&&(le!==r&&(le=r,a.toast(`НІЧ! ЗОМБІ ЛІЗУТЬ!`,`#ff6a5a`)),s.t=(s.t??1+o*1.5)-e,s.t<=0&&h.filter(e=>!e.home).length<30&&(s.t=2.6,fe(+s.x,+s.y,+s.z,s.w),--s.n<=0&&(se(s),t.circles.splice(o,1))))}for(let e of g.keys())t.circles.includes(e)||se(e)}let de=[new Wr({color:1053983}),new Wr({color:0xff4a3a})];function fe(t,n,r,i,a,c=1.3,l={}){let u=l.hp??Vp(i),d=l.size??1;a??=u;let f=l.monster?Yp.get(l.monster)??Yp.set(l.monster,Pp[l.monster]()).get(l.monster):null,m=f?{body:f.body,arms:f.hands[0],leg:f.leg}:em(l.look,l.boss),g=new An,_=(e,...t)=>{let n=new Ci(e,p);return n.position.set(...t),n.castShadow=n.receiveShadow=!0,g.add(n),n},v={m:g,body:_(m.body,0,0,0),arms:_(m.arms,0,1.16,.06),l:_(m.leg,-.16,.68,0),r:_(m.leg,.16,.68,0),pos:new B(t,n,r),kx:0,kz:0,vy:0,hp:a,max:u,w:i,up:c,size:d,boss:l.boss??0,altar:l.altar??null,skin:l.look?.skin??Wp,dmg:l.dmg??Hp(i),sp:l.sp??Up(i),e:l,slamT:3,slam:0,reach:1.35+(d-1)*.7,red:0,cd:.6,wind:0,walk:Math.random()*6,dead:0,yaw:0};if(f){let[e,t,n]=f.shoulder,[r,i,a]=f.hip;v.big=f,v.skin=f.skin,v.bear=!!f.quad,v.reach=d*(f.wide+.55),v.arms.position.set(-e,t,n),v.arm2=_(f.hands[1],e,t,n),v.l.position.set(-r,i,a),v.r.position.set(r,i,a)}else l.look?.bear&&(v.bear=!0,v.arms.position.set(0,.62,.42),v.l.position.set(-.29,.62,-.6),v.r.position.set(.29,.62,-.6));return v.bar=de.map((e,t)=>{let n=new ii(e);return n.center.set(t?0:.5,.5),n.position.set(0,l.look?2.6:2.15,0),n.visible=!1,g.add(n),n}),g.scale.setScalar(d),e.add(g),h.push(v),c&&(s(new B(t,n+.2,r),0xffffff,12,3),o.groan()),v}_.spawn=fe;let pe=t=>{t.ring&&=(e.remove(t.ring),t.ring.children.forEach(e=>e.material.dispose()),null)},me=_.remove=t=>{pe(t),e.remove(t.m);let n=h.indexOf(t);n>=0&&h.splice(n,1)};_.take=e=>{pe(e);let t=h.indexOf(e);t>=0&&h.splice(t,1);for(let t of[e.body,e.arms,e.arm2,e.l,e.r])t&&(t.material=p)},_.clear=()=>{for(;h.length;)me(h[0]);for(let e of[...g.keys()])se(e);te=new Map,w=``,le=0},_.kill=e=>{e.dead||(e.hp=0,e.dead=.001,pe(e))},_.load=()=>{_.clear();for(let[e,n,r,i,a]of t.mobs)fe(e,n,r,a,i,0);t.mobs=[]},_.save=()=>h.filter(e=>!e.dead&&!e.altar&&!e.home).map(e=>[+e.pos.x.toFixed(2),+e.pos.y.toFixed(2),+e.pos.z.toFixed(2),Math.round(e.hp),e.w]),_.hit=(e,t,n=t?34:11)=>{if(!e||e.dead)return!1;if(e.idle)for(let t of h)t.home===e.home&&(t.idle=!1);e.hp-=n,e.red=.16,e.boss||(e.wind=0,e.cd=Math.max(e.cd,.5));let i=e.pos.x-r.pos.x,a=e.pos.z-r.pos.z,c=Math.hypot(i,a)||1,l=(t?7:3)*(e.boss?.12:1);return e.kx=i/c*l,e.kz=a/c*l,s(new B(e.pos.x,e.pos.y+1.2*e.size,e.pos.z),e.skin,t?8:3,3),o.zhit(),e.hp<=0&&(e.loot=!0,e.dead=.001,pe(e),o.pop()),!0};let he=new er,ge=new B;_.aim=(e,t)=>{let n=null,r=t;for(let t of h){if(t.dead||t.up>.6)continue;let i=(t.big?.wide??.5)*t.size;he.min.set(t.pos.x-i,t.pos.y,t.pos.z-i),he.max.set(t.pos.x+i,t.pos.y+(t.big?.tall??1.95)*t.size,t.pos.z+i);let a=he.containsPoint(e.origin)?0:e.intersectBox(he,ge)?ge.distanceTo(e.origin):99;a<r&&(r=a,n=t)}return n&&{o:n,t:r}};function _e(e,t,r){let i=Math.round(+e),a=Math.round(+r);for(let o=Math.floor((t+.3)/1),s=0;s<40;s++,o--){let t=n.get(i,o,a);if(t?.kind===`bed`)return+o+.5;if(J[t?.kind]?.soft&&t.kind!==`house`)return Math.max(+o,ap(t,e,r,.1));if(E(i,o-1,a)||!i&&!a&&n.solid(0,o-1,0))return+o}return-99}let ve=(e,t,r)=>{let i=Math.round(+e),a=Math.round(+r),o=Math.floor((t+.15)/1);return E(i,o,a)||E(i,o+1,a)||ee(e,t,r)||i===0&&a===0&&n.solid(0,o,0)},ye=(e,t)=>{for(let n=1;n<6;n++)if(ee(e.x+(t.x-e.x)*n/6,Math.max(e.y,t.y),e.z+(t.z-e.z)*n/6,.02))return!0;return!1},be=new ma(1,48).rotateX(-Math.PI/2);function xe(t){let n=new An;for(let[e,t]of[[.28,0],[.5,.02]]){let r=new Ci(be,new di({color:0xff2a1a,transparent:!0,opacity:e,depthWrite:!1}));r.position.y=t,n.add(r)}return n.scale.set(t,1,t),e.add(n),n}function Se(e,t){let a=e.pos,c=r.pos;e.red=Math.max(0,e.red-t);let l=e.red>0?m:p;for(let t of[e.body,e.arms,e.l,e.r])t.material=l;if(e.arm2&&(e.arm2.material=l),e.dead&&e.boss&&!e.asked&&(e.asked=!0,_.onBoss?.(e)))return;if(e.dead){e.dead+=t;let n=e.dead/(e.boss?1.3:.45);a.x+=e.kx*t*.5,a.z+=e.kz*t*.5,e.m.position.copy(a),e.m.rotation.x=-Math.min(1,n*1.4)*1.5,n>.6&&e.m.scale.setScalar(e.size*Math.max(.01,1-(n-.6)*2.5)),n>=1&&(e.loot&&f(e),s(a.clone().setY(a.y+.4),e.skin,e.boss?50:14,e.boss?8:4),me(e));return}if(e.up>0){e.up=Math.max(0,e.up-t),e.m.position.set(a.x,a.y-e.up*1.5*e.size,a.z),e.yaw=Math.atan2(c.x-a.x,c.z-a.z),e.m.rotation.y=e.yaw;return}if(e.idle&&e.bear){e.walk+=t,e.body.scale.y=1+Math.sin(e.walk*1.4)*.02,e.m.position.set(a.x,a.y-.42*e.size,a.z),e.m.rotation.y=e.yaw;return}if(e.idle){e.walk+=t,e.arms.rotation.x=.9+Math.sin(e.walk*1.6)*.06,e.body.rotation.z=Math.sin(e.walk*1.6)*.03,e.m.position.set(a.x,a.y+.07,a.z),e.m.rotation.y=e.yaw;return}let u=c.x-a.x,g=c.z-a.z,v=Math.hypot(u,g),y=c.y-a.y,b=!e.climb&&v<e.reach&&!ye(a,c)&&Math.abs(y)<1.2*e.size;if(e.cd-=t,e.boss){let n=e.e.slamR;if(e.slamT-=t,!e.slam&&!e.wind&&e.slamT<=0&&v<n&&Math.abs(y)<2&&(e.slam=1.15,e.ring=xe(n),e.ring.position.set(a.x,a.y+.14,a.z),o.groan()),e.slam){e.slam-=t;let c=Math.min(1,1-e.slam/1.15);if(e.ring&&e.ring.children[1].scale.setScalar(Math.max(.01,c)),e.arms.rotation.x=(e.bear?-1.5:-2.6)*Math.min(1,c*1.6),e.l.rotation.x=e.r.rotation.x=0,e.arm2&&(e.arm2.rotation.x=e.arms.rotation.x),e.m.position.set(a.x,a.y+.06,a.z),e.slam<=0){e.slam=0,e.slamT=e.e.every,e.cd=.8,pe(e),o.thud();for(let t=0;t<12;t++){let r=t/12*6.283;s(new B(a.x+Math.cos(r)*n*.7,a.y+.2,a.z+Math.sin(r)*n*.7),e.skin,3,4)}v<n&&r.pos.y<a.y+.6&&!d()&&(r.v.x+=u/(v||1)*9,r.v.z+=g/(v||1)*9,r.v.y=Math.max(r.v.y,5),i(e.e.slam))}return}}let x=c.x,S=c.z,C=null,w=!b&&!e.wind;if(w){let e=A(a);if(e&&!(Math.abs(y)<.6&&re(a,c,e[1]))){let t=e.join();if(!te.has(t))w=!1;else{let e=te.get(t);e?(x=+e[0],S=+e[2],C=+e[1]):w=v>.7}}}let T=e.kx,E=e.kz,D=Math.hypot(T,E);e.kx*=Math.exp(-6*t),e.kz*=Math.exp(-6*t);let O=!1;if(w&&D<2){let t=x-a.x,n=S-a.z,r=Math.hypot(t,n)||1,i=e.sp;T+=t/r*i,E+=n/r*i,O=!0,e.want=Math.atan2(t,n)}else w||(e.want=Math.atan2(u,g));let k=!1,ee=Math.hypot(T,E)||1;for(let[e,n]of[[`x`,T],[`z`,E]]){let r={x:a.x,y:a.y,z:a.z};r[e]+=n*t+Math.sign(n)*.3*Math.min(1,Math.abs(n)/ee*1.6),ve(r.x,r.y,r.z)?O&&C!=null&&C>a.y+.05&&(k=!0):a[e]+=n*t}for(let n of h)if(n!==e&&!n.dead){let r=a.x-n.pos.x,i=a.z-n.pos.z,o=Math.hypot(r,i),s=.425*(e.size+n.size);if(o<s&&o>.001&&Math.abs(a.y-n.pos.y)<1.5){let c=(s-o)*(e.boss&&!n.boss?.05:1)*Math.min(1,t*6)/o,l=a.x+r*c,u=a.z+i*c;!ve(l,a.y,u)&&_e(l,a.y,u)>a.y-.1&&(a.x=l,a.z=u)}}Math.abs(a.x)<.7&&Math.abs(a.z)<.7&&a.y<1&&n.solid(0,0,0)&&(Math.abs(a.x)>Math.abs(a.z)?a.x=.75*(Math.sign(a.x)||1):a.z=.75*(Math.sign(a.z)||1));let j=_e(a.x,a.y,a.z);if(e.climb=k,k?(a.y=Math.min(C+.02,a.y+2.7*t),e.vy=0):a.y>j+.01?(e.vy-=22*t,a.y=Math.max(j,a.y+e.vy*t),a.y===j&&(e.vy=0)):(a.y=j>-90?Math.min(j,a.y+5*t):a.y,e.vy=0),a.y<-28){me(e);return}if(b&&e.cd<=0&&!e.wind&&(e.wind=.4),e.wind&&(e.wind-=t,e.wind<=0&&(e.wind=0,e.cd=1.1,v<e.reach+.55&&Math.abs(y)<1.5*e.size&&!d()&&(r.v.x+=u/(v||1)*5,r.v.z+=g/(v||1)*5,i(e.dmg),d()))))return;let M=(e.want??0)-e.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),e.yaw+=M*Math.min(1,t*9),O&&(e.walk+=t*e.sp*2.6/e.size);let N=O?Math.sin(e.walk)*.6:0;if(e.l.rotation.x=N,e.r.rotation.x=-N,e.arms.rotation.x=k?-1.1+Math.sin(e.walk*2)*.4:e.wind?-1.5*(1-Math.abs(e.wind-.15)/.3):Math.sin(e.walk*.5)*.08,e.bear&&(e.arms.rotation.x=e.wind?-1.4*Math.max(0,1-Math.abs(e.wind-.15)/.3):N,e.l.rotation.x=-N,e.r.rotation.x=-N*.8,e.body.rotation.x=e.wind?-.25:0),e.arm2){let t=k||e.wind?e.arms.rotation.x*(e.bear?1:1.3):0;e.arms.rotation.x=t||-N*(e.bear?1:.7),e.arm2.rotation.x=t||N*(e.bear?1:.7),e.bear||(e.body.rotation.x=e.wind?.15:.04)}e.body.rotation.z=N*.07,e.m.position.copy(a),e.m.position.y+=.06,e.m.rotation.y=e.yaw;let P=e.hp<e.max&&!e.boss;e.bar.forEach(e=>{e.visible=P}),P&&(e.bar[0].scale.set(.96,.17,1),e.bar[1].scale.set(Math.max(.01,.88*e.hp/e.max),.1,1),e.bar[1].center.x=.44/Math.max(.01,.88*e.hp/e.max),e.bar[1].renderOrder=2)}return _.step=e=>{if(_.on){if(ue(e),h.some(e=>!e.idle)&&(N-=e)<=0){let e=performance.now();P(),N=Math.min(1.2,.35+(performance.now()-e)/50)}for(let t of[...h])if(Se(t,e),d())return}},_}var nm=null,rm=``,X=e=>document.getElementById(e),im=new URLSearchParams(location.search),am=im.has(`test`),om=im.has(`touch`)||navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches;om&&(document.body.classList.add(`touch`),X(`touch`).classList.remove(`hidden`));var sm=()=>innerHeight<=480||innerWidth<=640,cm=X(`game`),lm=new cu({canvas:cm,antialias:!0});lm.shadowMap.enabled=!0,lm.shadowMap.type=1;var um=new zn;um.fog=new Rn(0xd9f4ff,150,950);var dm=new Eo(75,1,.05,1500);dm.rotation.order=`YXZ`,um.add(dm);var fm=new mo(0xffffff,0xb9c8e8,2.1);um.add(fm);var pm=new ko(0xfff3d8,2.3);pm.position.set(-11,20,9),pm.castShadow=!0,pm.shadow.mapSize.setScalar(om?1536:2048),Object.assign(pm.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50}),pm.shadow.bias=-4e-4,pm.shadow.normalBias=.02,um.add(pm);var mm=Vu(um),hm=Bd(um),gm=3,_m=gm*1.5,vm=new gd(um),ym=new hd(um,vm),bm=.5,xm=+bm;ym.extra=(e,t,n)=>e===0&&t===0&&n===0&&!!_h.kind;var Sm=gf(),Cm=_f();for(let e of[Sm,Cm])e.scale.set(.6,.8,.6);Sm.position.set(-4,.03,0),Sm.rotation.y=Math.PI/2,Cm.position.set(4,.03,0),Cm.rotation.y=-Math.PI/2,um.add(Sm,Cm);var wm=(e,t)=>!!ym.get(Math.round(+e),-1,Math.round(+t));function Tm(e,t,n){let r=zf();r.scale.set(.52,.9,.52),r.position.set(+e,+t+.03,+n);let i=Math.atan2(-e,-n);return r.rotation.y=Math.round(i/(Math.PI/2))*Math.PI/2,um.add(r),ym.add(`stand`,1,e,t,n,{mesh:r})}function Em(e,t,n,r){let i=vp(e);return i.scale.set(bm,.75,bm),i.position.set(+t,+n+.03,+r),i.rotation.y=Math.round(Math.atan2(-t,-r)/(Math.PI/2))*Math.PI/2,um.add(i),ym.add(e,1,t,n,r,{mesh:i})}function Dm(e,t,n,r,i=0,a=0){let o=pp(e),s=J[e].cells;o.scale.setScalar(bm),o.position.set(+t,+n+.025,+r),o.rotation.y=i*Math.PI/2,um.add(o);let c=ym.add(e,1,t,n,r,{mesh:o,r:i,cells:Array.from({length:s},(e,i)=>[t,n+i,r]),t:a});return J[e].tree&&_1.plant(c),c}var Om=e=>e.land?2:1,km=function*(){yield*ym.pieces,yield*vm.pieces},Am=e=>e===`stand`||e===`bed`||!!rp[e]||!!J[e];{let e=new er,t=new ui,n=new B,r=new B(0,1,0),i=[[-1,1,-1,1,.22]];ym.thin=(a,o,s)=>{let c=J[a.kind];if(!c)return null;let l=-a.r*Math.PI/2,u=Om(a),d=a.land?1:bm;t.origin.set(o.x-a.x*u,o.y-a.y*u,o.z-a.z*u).divideScalar(d).applyAxisAngle(r,l),t.direction.copy(s).applyAxisAngle(r,l);let f=1/0;for(let[r,o,s,l,u]of a.shape??(c.shape.length?c.shape:i))e.min.set(r-.05,0,s-.05),e.max.set(o+.05,u+.05,l+.05),t.intersectBox(e,n)&&(f=Math.min(f,n.distanceTo(t.origin)*d));return f}}function jm(e,t,n,r=null,i=0){let a=Af();a.scale.setScalar(bm),a.position.set(+e,+t+.03,+n),um.add(a);let o=ym.add(`bed`,3,e,t,n,{mesh:a,seed:null,t:0});return Gu[r]&&Mm(o,r,i),o}function Mm(e,t,n=0){e.seed=t,e.t=n,e.plant=Lf(t),e.mesh.add(e.plant),e.plant.grow(Math.min(1,n/60))}function Nm(e){e.plant&&(e.mesh.remove(e.plant),e.plant.children.forEach(e=>e.dispose())),e.plant=e.seed=null,e.t=0}var Pm=e=>e?.kind===`bed`&&!!e.seed&&e.t>=60;function Fm(e){for(let t of ym.pieces)if(t.seed&&t.t<60){let n=Math.floor(t.t*4);t.t=Math.min(60,t.t+e),Math.floor(t.t*4)!==n&&t.plant.grow(t.t/60),t.t>=60&&Q.toast(`${Gu[t.seed].name}: ДОСПІЛО!`,`#7dff5a`)}}function Im(e){let t=e.seed,n=new B(+e.x,+e.y+xm+.3,+e.z);Nm(e),Qh(n,6285612,18,4),pu.pop(),Xg=1;for(let[r,i]of kf.slice(0,6)){let a=Math.atan2(i,r)+(Math.random()-.5)*.7,o=2.2+Math.random()*1.6;jh(`food:`+t,new B(n.x+r*bm,n.y+.2,n.z+i*bm),new B(Math.cos(a)*o,4.5+Math.random()*1.5,Math.sin(a)*o),+e.y)}Um()}function Lm(){ym.clear(),vm.clear();for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)ym.add(`grass`,3,e*3,-1,t*3,{base:!0});let e=e=>[[e,0,-1],[e,0,0],[e,0,1]];ym.add(`shopA`,1,-4,0,0,{base:!0,cells:e(-4)}),ym.add(`shopB`,1,4,0,0,{base:!0,cells:e(4)}),hm.fill(vm),_1.fill(),y1.fill();for(let[e,t,n,r,i,a,o]of Z.pieces)e!==`bed`&&(cd(t,n,r,i).some(e=>ym.get(...e))?Jm(Am(e)?e:`p${t}:${e}`):J[e]?Dm(e,n,r,i,a,o):e===`stand`?Tm(n,r,i):rp[e]?Em(e,n,r,i):Hu[e]&&ym.add(e,t,n,r,i));for(let[e,,t,n,r,i,a]of Z.pieces)e===`bed`&&(ym.fits(3,t,n,r,!0)?jm(t,n,r,i,a):(Jm(`bed`),Gu[i]&&Jm(`seed:`+i)));ym.update(),vm.update()}var Rm=`pl_save_v2`,zm=`pl_save_v1`,Bm=()=>({money:0,tool:1,task:0,n:0,items:[],kind:`stone`,hp:100,food:100,magnet:0,magOn:!1,hold:null,inv:{},pieces:[],time:0,wave:0,marked:0,todo:0,left:0,circles:[],mobs:[],lv:{shovel:0,pick:0,axe:0,sword:0},altars:{},rest:{},cut:{},chests:{},homes:{},side:0,map:7,bar:[null,null,null,null]}),Z=Bm(),Vm=()=>{let e=e=>{Z.inv[e]=(Z.inv[e]||0)+1};Z.pieces=Z.pieces.filter(([t,n,r,,i,a])=>Math.max(Math.abs(r),Math.abs(i))<=8||(e(Hu[t]?`p${n}:${t}`:t),t===`bed`&&Gu[a]&&e(`seed:`+a),!1)),Z.mobs=[],Z.circles=Z.circles.filter(e=>Math.max(Math.abs(e.x),Math.abs(e.z))<=8),Z.items=Z.items.map(([e,t,n,r],i)=>Math.max(Math.abs(t),Math.abs(n))<=8?[e,t/2,n/2,r/2]:[e,i%5-2,4+i%3,0])};if(!am)try{let e=JSON.parse(localStorage.getItem(Rm)),t=JSON.parse(localStorage.getItem(zm)||`null`);if(e){if(Object.assign(Z,e),!(e.map>=2)){Z.altars={},Z.cut={},Z.chests={},Z.homes={};for(let e of Ld)Z.inv[`bp:${e.tier}:${e.tool}`]&&(Z.altars[e.id]=`taken`)}e.map>=5||(Z.cut={},Z.chests={},Z.homes={}),e.map>=7||Vm(),Z.map=7}else t&&Object.assign(Z,{money:t.money||0,task:t.task||0,n:t.n||0})}catch{}{let e={1:[],2:[],3:[]},t={t1:300,t2:900,t3:2500};for(let t of Ld)Z.inv[`bp:${t.tier}:${t.tool}`]&&e[t.tier].push(`t_`+t.id);let n=n=>e[n[1]].shift()??(Z.money+=t[n],null);Z.pieces=Z.pieces.flatMap(e=>{if(!t[e[0]])return[e];let r=n(e[0]);return r?[[r,...e.slice(1)]]:[]});for(let e in t){for(let t=Z.inv[e]||0;t>0;t--){let t=n(e);t&&(Z.inv[t]=(Z.inv[t]||0)+1)}delete Z.inv[e],Z.hold===e&&(Z.hold=null,Z.tool===5&&(Z.tool=1))}}for(let e of Ld)Z.altars[e.id]===`taken`&&!Z.inv[`bw:${e.tier}:sword`]&&(Z.inv[`bw:${e.tier}:sword`]=1);Array.isArray(Z.bar)&&Z.bar.length===4||(Z.bar=[null,null,null,null]);var Hm=!1,Um=()=>{if(!am&&Hm){Z.items=Eh.filter(e=>!e.sold).map(e=>[e.kind,+e.pos.x.toFixed(2),+e.pos.z.toFixed(2),e.base]),Z.kind=_h.kind??Z.kind,Z.pieces=[...ym.pieces].filter(e=>!e.base).map(e=>e.kind===`bed`?[`bed`,3,e.x,e.y,e.z,e.seed,Math.round(e.t)]:J[e.kind]?[e.kind,1,e.x,e.y,e.z,e.r,Math.round(e.t)]:[e.kind,e.n,e.x,e.y,e.z]),Z.mobs=h1.save();try{localStorage.setItem(Rm,JSON.stringify(Z))}catch{}}},Wm=4,Gm=e=>Am(e)||!!Ku[e]||/^p[13]:/.test(e),Km=0;function qm(e,t){let n=Z.bar;for(let e=0;e<Wm;e++)n[e]&&!Z.inv[n[e]]&&(n[e]=null);if(!e||!Z.inv[e]||!Gm(e))return;let r=n.indexOf(e);if(t==null){if(r>=0)return;t=n.indexOf(null),t<0&&(t=Km)}else r>=0&&(n[r]=n[t]);n[t]=e}var Jm=(e,t=1)=>{Z.inv[e]=(Z.inv[e]||0)+t,t>0&&Z.bar.includes(null)&&qm(e),Z.inv[e]<=0&&(delete Z.inv[e],Z.hold===e&&(Z.hold=null,Z.tool===eh&&ag(1))),Hm&&Q.hotbar()},Ym=e=>{let[t,n,r]=e.split(`:`);return rp[t]?rp[t].name:Ku[t]?Ku[t].name:J[t]?J[t].tree?`НАСІННЯ\n${J[t].of}`:J[t].name:t===`bw`?`КРЕСЛЕННЯ\n${Zm(r,+n)}`:t===`bp`?`КРЕСЛЕННЯ\n${rp[Xm(+n,r)].name}`:t===`stand`?`ЛАВОЧКА ЇЖІ`:t===`bed`?`ГРЯДКА`:t===`seed`?`НАСІННЯ\n${Gu[n].of}`:t===`cube`?nf[n].name:t===`food`?Wu[n].name:`${Hu[n].name} ${t===`p3`?`3Х3`:`1Х1`}`},Xm=(e,t)=>Object.keys(rp).find(n=>rp[n].tier===e&&rp[n].tool===t),Zm=(e,t)=>`${Xu[e][t]} ${Iu.find(t=>t.id===e).name}`.trim(),Qm=e=>Z.lv[Iu[e]?.id]??0,$m=4,eh=5,th=Eu(),nh=Bf(),rh=[0,1,2,3].map(e=>Iu.map((t,n)=>Nu(n,e))),ih=()=>Z.tool>=$m?nh:rh[Qm(Z.tool)][Z.tool],ah=[],oh={};{let e=new zn,t=new Eo(30,1,.1,20);t.position.set(0,0,3.5),e.add(new mo(0xffffff,8952251,2.4));let n=new ko(0xffffff,2.2);n.position.set(-2,3,4),e.add(n);let r=new cu({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});r.setSize(160,160,!1);let i=(n,i,a)=>{let o=new Ci(n,th),s=new An;o.position.y=-.74,s.add(o),s.rotation.set(.15,-.5,-.62),e.add(s),r.render(e,t),e.remove(s);let c=document.createElement(`canvas`);c.width=c.height=160,c.getContext(`2d`).drawImage(r.domElement,0,0),a?oh[`tool:${a}:${Iu[i].id}`]=c.toDataURL():ah[i]=c};rh.forEach((e,t)=>e.forEach((e,n)=>i(e,n,t))),i(nh,$m,0),r.dispose(),r.forceContextLoss(),rh.flat().forEach(e=>e.dispose());let a=kp(),o=e=>e.toDataURL();for(let e in Hu)oh[`p1:`+e]=o(a.plat(e,1)),oh[`p3:`+e]=o(a.plat(e,3));for(let e in nf)oh[`cube:`+e]=o(a.shot(new Ci(cf(e),lf),.5,-.65));oh[`cube:ingot`]=o(a.shot(Sf(),.5,-.6,0,1.2)),oh.bandage=o(a.shot(Cf(),.35,-.5,0,1.2)),oh.medkit=o(a.shot(wf(),.3,-.45,0,1.2));for(let e in Wu)oh[`food:`+e]=o(a.shot(Rf(e),.45,-.5,0,1.15));for(let e in Gu)oh[`seed:`+e]=o(a.shot(xf(e),.15,-.35,0,1.15));{let e=Af(),t=Lf(`carrot`);t.grow(.5),e.add(t),oh.bed=o(a.shot(e,.6,-.6,0,1.2))}for(let e of[1,2,3])oh[`bw:${e}:sword`]=o(a.shot(Uf(e,`sword`,!0),.08,-.25,0,1.25));for(let e of Ld)oh[`bp:${e.tier}:${e.tool}`]=o(a.shot(Uf(e.tier,e.tool),.08,-.25,0,1.25));oh.stand=o(a.shot(zf(),.2,-.5,0,1.2)),oh.magnet=o(a.shot(yf(),.1,-.3,.35,1.2)),a.done()}{let e=null,t=0,n=(n,r)=>Object.defineProperty(oh,n,{configurable:!0,enumerable:!0,get(){e??=kp(),clearTimeout(t),t=setTimeout(()=>{e.done(),e=null},3e3);let i=r(e).toDataURL();return Object.defineProperty(oh,n,{value:i}),i}});for(let e in rp)n(e,t=>t.shot(vp(e),.4,-.5,0,1.2));for(let e in J)n(e,t=>J[e].tree?t.shot(gp(e),.12,-.35,0,1.15):t.shot(pp(e),.38,-.55,0,1.2))}var sh=new An,ch=new Ci(ih(),th);ch.position.y=-.35;var lh=new Ci(U(.13,1.1,.13,0xa8592a),th);lh.position.y=-.53,ch.add(lh);var uh=new Ci(new Aa(.62,.86,28,1,Math.PI/2-.95,.95).rotateX(-Math.PI/2),new di({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,side:2,fog:!1}));uh.position.set(0,-.2,0),uh.visible=!1,dm.add(uh);var dh=()=>Iu[Z.tool]?.id===`sword`,fh=null,ph=null,mh={bandage:Cf,medkit:wf};function hh(){if(fh&&=(sh.remove(fh),fh.free?.(),null),ch.visible=Z.tool!==eh,lh.visible=Z.tool<3,Z.tool<=$m&&(ch.geometry=ih()),Z.tool===eh&&Z.hold){if(Ku[Z.hold])fh=mh[Z.hold](),fh.scale.setScalar(.75);else if(Z.hold===`stand`)fh=zf(),fh.scale.setScalar(.34);else if(rp[Z.hold])fh=vp(Z.hold),fh.scale.setScalar(.36);else if(J[Z.hold]){let e=J[Z.hold];e.tree?(fh=gp(Z.hold),fh.scale.setScalar(.6)):(fh=pp(Z.hold),fh.scale.setScalar(.62/Math.max(2,e.h)))}else if(Z.hold===`bed`)fh=Af(),fh.scale.setScalar(.13);else{let[e,t]=Z.hold.split(`:`),n=e===`p3`?3:1,r={kind:t,n,x:0,y:0,z:0},i=cd(n,0,0,0),a=new Set(i.map(String));fh=ld(i,(e,t,n)=>a.has([e,t,n].join())?r:void 0),fh.scale.setScalar(n===3?.13:.24)}fh.position.set(0,.12,0),Ku[Z.hold]||Z.hold===`stand`||rp[Z.hold]||J[Z.hold]||fh.rotation.set(.75,.5,0),fh.traverse(e=>{e.castShadow=e.receiveShadow=!1}),sh.add(fh)}}sh.add(ch),dm.add(sh),sh.scale.setScalar(.27);var gh=ah.map(e=>{let t=document.createElement(`canvas`);t.width=t.height=160;let n=t.getContext(`2d`);return n.drawImage(e,0,0),n.globalCompositeOperation=`source-in`,n.fillStyle=`#0a0a0a`,n.fillRect(0,0,160,160),t}),_h=new ff(um),vh=document.createElement(`canvas`);vh.width=512,vh.height=128;var yh=new la(vh);yh.colorSpace=Re;var bh=new ii(new Wr({map:yh,transparent:!0,fog:!1}));bh.scale.set(1.2,.3,1),bh.position.y=1.3,um.add(bh);var xh=``;function Sh(){let e=_h.kind+Math.round(_h.hp*200);if(e===xh)return;xh=e;let t=vh.getContext(`2d`);if(t.clearRect(0,0,512,128),!_h.kind){yh.needsUpdate=!0;return}t.fillStyle=`#1c2230`,t.fillRect(0,0,512,128),t.fillStyle=`#5bea1e`,t.fillRect(8,8,496*_h.hp,112),t.fillStyle=`#ffffff40`,t.fillRect(8,8,496*_h.hp,18);let n=Ch();t.drawImage(gh[n],187,-5,138,138),yh.needsUpdate=!0}var Ch=()=>_h.kind?Iu.findIndex(e=>e.id===nf[_h.kind].tool):-1,wh=[];function Th(e){let t=Object.keys(nf).filter(e=>!nf[e].ore),n=e;if(!n){let e=Math.random();n=Object.keys(nf).find(t=>nf[t].ore&&(e-=nf[t].ore)<0),n&&Q.toast(`РІДКІСНА РУДА: ${nf[n].name}!`,`#7df3ff`)}if(!n)do n=t[Math.random()*t.length|0];while(n===wh[0]&&n===wh[1]);wh=[n,wh[0]],_h.spawn(n),xh=``,Q.hotbar()}var Eh=[],Dh=80,Oh=e=>e.startsWith(`food:`)&&e.slice(5),kh=e=>!!(Oh(e)||Gu[e.slice(5)]&&e.startsWith(`seed:`)||Ku[e]||J[e]?.tree||/^b[pw]:/.test(e)),Ah=e=>Oh(e)?Of(Oh(e)):e===`ingot`?Ef(e,Sf,.84):Ku[e]?Ef(e,mh[e]):/^b[pw]:/.test(e)?Ef(e,()=>Uf(+e[3],e.slice(5),e[1]===`w`),1.05):J[e]?Ef(e,()=>gp(e)):kh(e)?Ef(e,()=>xf(e.slice(5))):new Ci(cf(e),lf);function jh(e,t,n,r=0){let i=Ah(e);i.castShadow=i.receiveShadow=!0,um.add(i);let a={kind:e,base:r,far:r!==0||Math.abs(t.x)>_m||Math.abs(t.z)>_m,mesh:i,pos:t,vel:n,spin:new B(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14),still:!n.lengthSq(),age:0,sold:0,k:1};return a.still&&(a.spin.set(0,0,0),i.rotation.y=Math.random()*6),Eh.push(a),Eh.filter(e=>!e.sold).length>Dh&&Gh(Eh.find(e=>!e.sold),null),a}var Mh=.6,Nh=.31*Mh,Ph=.221,Fh=new B,Ih=()=>Z.magOn&&Z.magnet>0,Lh=new jt,Rh=new B(0,1,0),zh=new B,Bh=new B,Vh=new jt;function Hh(e,t){let n=-1;for(let[t,r,i]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])zh.set(t,r,i).applyQuaternion(e),zh.y>n&&(n=zh.y,Bh.copy(zh));return t.copy(e).premultiply(Vh.setFromUnitVectors(Bh,Rh))}function Uh(e){for(let t=Eh.length-1;t>=0;t--){let n=Eh[t],r=n.pos,i=n.vel;if(n.age+=e,n.sold){n.sold+=e;let i=n.sold/.22;if(i>=1){um.remove(n.mesh),Eh.splice(t,1);continue}r.y+=e*5,n.mesh.position.copy(r),n.mesh.scale.setScalar(1.15*Mh*(1-i)),n.mesh.rotation.y+=e*18;continue}let a=kh(n.kind),o=a||n.far;if(r.y<-30){Gh(n,null);continue}if(!a&&Ih()&&n.age>.35&&r.distanceTo($.pos)<18){Fh.set($.pos.x-r.x,$.pos.y+.9-r.y,$.pos.z-r.z);let t=Fh.length();if(t<.8){Gh(n,[innerWidth/2+(Math.random()-.5)*120,innerHeight*.68]);continue}r.addScaledVector(Fh,Math.min(1,(4+n.age*3+8/t)*e/t)),i.set(0,0,0),n.still=!1,n.mesh.rotation.y+=e*9,n.k+=(1-n.k)*Math.min(1,e*14),n.mesh.scale.setScalar(n.k*Mh),n.mesh.position.copy(r);continue}let s=e=>Math.round(+e),c=(e,t,n)=>ym.get(s(e),Math.floor(+t),s(n)),l=(e,t,n)=>{let r=c(e,t,n);return!!r&&r.kind!==`bed`&&(!J[r.kind]||t<ap(r,e,n,.05))},u=(e,t,n)=>{let r=c(e,t,n);return J[r?.kind]?ap(r,e,n,.05):(Math.floor(+t)+1)*1},d=(e,t)=>c(e,n.base+.25,t)?.kind===`bed`?xm+.02:0,f=(e,t)=>o&&!l(e,n.base-.3,t),p=d(r.x,r.z),m=(e,t)=>!p&&r.y<n.base+xm+.1&&c(e,n.base+.25,t)?.kind===`bed`;if(p&&r.y<n.base+xm+.1&&(r.y=n.base+xm+Ph),n.still&&(l(r.x,r.y,r.z)||!l(r.x,r.y-Ph-.15-p,r.z))&&(n.still=!1),!n.still){i.y-=20*e;let t=r.x,s=r.z,p=o?1e6:_m-.3,h=c(r.x,r.y,r.z);if(h?.kind===`house`&&l(r.x,r.y,r.z)){let t=Math.min(1,e*8);r.x+=(h.x*2-r.x)*t,r.z+=(h.z*2-r.z)*t}else l(r.x,r.y,r.z)&&(r.y=u(r.x,r.y,r.z)+Ph,i.set(0,0,0));r.x+=i.x*e,(Math.abs(r.x)>p||m(r.x+Math.sign(i.x)*Nh,r.z)||f(r.x+Math.sign(i.x)*Nh,r.z)||l(r.x+Math.sign(i.x)*Nh,r.y,r.z))&&(r.x=kt.clamp(t,-p,p),i.x*=-.5),r.z+=i.z*e,(Math.abs(r.z)>p||m(r.x,r.z+Math.sign(i.z)*Nh)||f(r.x,r.z+Math.sign(i.z)*Nh)||l(r.x,r.y,r.z+Math.sign(i.z)*Nh))&&(r.z=kt.clamp(s,-p,p),i.z*=-.5),r.y+=i.y*e;let g=.5+Nh+.08;if(_h.kind&&n.age>.25&&r.y<1.2&&Math.abs(r.x)<g&&Math.abs(r.z)<g){let e=Math.abs(r.x)>Math.abs(r.z)?`x`:`z`,t=Math.sign(r[e])||1;r[e]=t*g,i[e]=t*Math.max(1.5,Math.abs(i[e])*.5)}let _=d(r.x,r.z),v=r.y-Ph-_,y=l(r.x,v,r.z)?u(r.x,v,r.z)+Ph+_:-99;r.y<y&&(r.y=y,Math.abs(i.y)>1.5?(i.y*=-.42,i.x*=.65,i.z*=.65,n.spin.multiplyScalar(.5),pu.thud()):(i.set(i.x*.8,0,i.z*.8),n.spin.multiplyScalar(.7))),n.spin.lengthSq()>1e-6&&n.mesh.quaternion.premultiply(Vh.setFromAxisAngle(zh.copy(n.spin).normalize(),n.spin.length()*e)),r.y<=y+.001&&(a||n.kind===`ingot`?(zh.copy(Rh).applyQuaternion(n.mesh.quaternion),Lh.copy(n.mesh.quaternion).premultiply(Vh.setFromUnitVectors(zh,Rh))):Hh(n.mesh.quaternion,Lh),n.mesh.quaternion.slerp(Lh,1-Math.exp(-16*e)),i.lengthSq()<.02&&n.mesh.quaternion.angleTo(Lh)<.02&&(n.still=!0))}for(let t of Eh)if(t!==n&&!t.sold&&n.age>.4&&t.age>.4){let n=r.x-t.pos.x,i=r.z-t.pos.z,a=Math.hypot(n,i);if(a<.44&&Math.abs(r.y-t.pos.y)<.36){let t=(.44-a)*4*e,o=a||1;r.x+=(a?n/o:1)*t,r.z+=i/o*t}}if(!o){let e=_m-.28;r.x=kt.clamp(r.x,-e,e),r.z=kt.clamp(r.z,-e,e)}n.k+=((n===qg?1.22:1)-n.k)*Math.min(1,e*14),n.mesh.scale.setScalar(n.k*Mh),n.mesh.position.copy(r)}}function Wh(){let e=_h.kind,t=Z.tool===Ch(),n=1+(Math.random()*3|0);Z.broken=(Z.broken||0)+1,Qh(new B(0,.5,0),nf[e].stud,26,5.5),_h.clear(),_h.wait=1.1,pu.pop();let r=Math.random()*Math.PI*2;for(let t=0;t<n;t++){let i=r+t/n*Math.PI*2+(Math.random()-.5)*.9,a=2.6+Math.random()*1.8;jh(e,new B(Math.sin(i)*.25,.5+t*.2,Math.cos(i)*.25),new B(Math.sin(i)*a*.75,5+Math.random()*1.8,Math.cos(i)*a*.75))}return Z.task===0&&t&&ig(),Q.hotbar(),Um(),n}function Gh(e,t=[innerWidth/2,innerHeight/2-30]){if(!e||e.sold)return!1;if(e.sold=.001,kh(e.kind)){let n=e.kind;return Jm(n),t&&!Oh(e.kind)&&Q.toast(Ym(n).replace(`
`,` `),`#7dff5a`),pu.pop(),qg===e&&(qg=null),t&&Q.float(`+1`,t[0],t[1]),Um(),!0}let n=nf[e.kind].price;return Z.money+=n,pu.coin(),Qh(e.pos,0xffd83a,6,2.6),t&&Q.float(`+${n}$`,t[0],t[1]),qg===e&&(qg=null),Q.money(),Z.task===1&&ig(),Um(),!0}var Kh=140,qh=new Fi(new pa(.17,.09,.17),new Ua({shininess:50}),Kh),Jh=[];qh.frustumCulled=!1,um.add(qh);{let e=new tn().makeScale(0,0,0),t=new V(1,1,1);for(let n=0;n<Kh;n++)qh.setMatrixAt(n,e),qh.setColorAt(n,t),Jh.push({t:0,p:new B,v:new B,r:new fn,w:0})}var Yh=0,Xh=new V;function Zh(e,t,n){let r=Jh[Yh];r.t=.75,r.p.copy(e),r.v.copy(t),r.r.set(Math.random()*6,Math.random()*6,0),r.w=Math.random()*12,qh.setColorAt(Yh,Xh.set(n)),qh.instanceColor.needsUpdate=!0,Yh=(Yh+1)%Kh}function Qh(e,t,n,r){let i=new B,a=new B;for(let o=0;o<n;o++)i.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).normalize().multiplyScalar(r*(.5+Math.random()*.6)),Zh(a.copy(e).addScaledVector(i,.08),i,t)}var $h=new tn,eg=new jt,tg=new B;function ng(e){let t=!1;Jh.forEach((n,r)=>{n.t<=0||(t=!0,n.t-=e,n.v.y-=16*e,n.p.addScaledVector(n.v,e),n.p.y<.1&&wm(n.p.x,n.p.z)&&(n.p.y=.1,n.v.multiplyScalar(.5),n.v.y=Math.abs(n.v.y)*.6),n.r.x+=n.w*e,$h.compose(n.p,eg.setFromEuler(n.r),tg.setScalar(n.t<=0?0:Math.min(1,n.t*3))),qh.setMatrixAt(r,$h))}),t&&(qh.instanceMatrix.needsUpdate=!0)}var rg=[[`НАВЧАННЯ 1`,`ЗЛАМАЙ 3 БЛОКИ
ПРАВИЛЬНИМ ІНСТРУМЕНТОМ`,3],[`НАВЧАННЯ 2`,`НАТИСНИ НА 3 КУБИКИ
ЩОБ ЇХ ПРОДАТИ`,3]];function ig(){++Z.n>=rg[Z.task][2]?(Z.n=0,Z.task++,X(`task`).classList.add(`done`),pu.done(),setTimeout(()=>{X(`task`).classList.remove(`done`),Q.task()},900)):Q.task()}var Q={money(){X(`money`).innerHTML=du(Z.money+`$`,sm()?4:6),X(`money`).classList.remove(`bump`),X(`money`).offsetWidth,X(`money`).classList.add(`bump`)},task(){let e=rg[Z.task],t=sm()?1.7:3;X(`task`).classList.toggle(`hidden`,!e),e&&(X(`task`).innerHTML=du(e[0],t)+du(`${e[1]} ${Z.n}/${e[2]}`,t))},hotbar(){qm(Z.hold);let e=Z.tool===eh?eh+Z.bar.indexOf(Z.hold):Z.tool,t=Ch(),n=(n,r,i,a=``)=>`<div class="slot${n===e?` sel`:``}" data-i="${n}"><span class="n">${du(n+1,innerWidth<480?1.4:2)}</span>${n===t&&n!==Z.tool?`<svg class="arrow" viewBox="0 0 30 40"><path d="M9 2h12v20h8L15 38 1 22h8z" fill="#e8261c" stroke="#5a0a06" stroke-width="2"/></svg>`:``}${r?`<img alt="${i}" src="${r}">`:``}${a}</div>`;X(`hotbar`).innerHTML=Iu.map((e,t)=>n(t,Qm(t)?oh[`tool:${Qm(t)}:${e.id}`]:e.img??=ah[t].toDataURL(),Zm(e.id,Qm(t)))).join(``)+n($m,oh.hand??=ah[$m].toDataURL(),`РУКА`)+Z.bar.map((e,t)=>e?n(eh+t,oh[e],Ym(e),`<span class="q">${du(Z.inv[e],innerWidth<480?1.4:2)}</span>`):n(eh+t,``,``)).join(``);let r=Iu[Z.tool];document.body.classList.toggle(`tool`,Z.tool<$m),rm=r?Qm(Z.tool)?oh[`tool:${Qm(Z.tool)}:${r.id}`]:r.img:``,nm=null,w_()},bars(){for(let[e,t,n]of[[`hp`,Z.hp,`ЗДОРОВ'Я`],[`food`,Z.food,`ГОЛОД`]]){let r=X(e),i=Math.ceil(t);r.dataset.v!=i&&(r.dataset.v=i,r.style.setProperty(`--v`,i+`%`),r.classList.toggle(`low`,i<=25),r.innerHTML=`<i></i>${du(`${n} ${i}`,sm()?1.4:2)}`)}},clock(e,t){X(`clock`).innerHTML=`<i class="${t?`moon`:`sun`}"></i>${du(e,sm()?1.5:2)}`},magnet(){let e=Ih(),t=Math.ceil(Z.magnet),n=e+`:`+t;X(`mag`).classList.toggle(`hidden`,t<=0),this.mk!==n&&(this.mk=n,X(`mag`).classList.toggle(`on`,e),X(`mag`).innerHTML=`<img alt="Магніт" src="${oh.magnet}">${du(`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`,2)}<b class="${e?`ps`:`pl`}"></b>`)},fight(e,t=1){let n=X(`fight`);n.classList.toggle(`hidden`,!e),document.body.classList.toggle(`fighting`,!!e),e?(n.style.setProperty(`--v`,t*100+`%`),this.fk!==e&&(this.fk=e,n.innerHTML=`${du(e,sm()?2:3)}<div><i></i></div>`)):this.fk=``},toast(e,t=`#fff`){let n=document.createElement(`div`);for(n.innerHTML=du(e,sm()?2:3,t),X(`toasts`).append(n);X(`toasts`).children.length>3;)X(`toasts`).firstChild.remove();setTimeout(()=>n.remove(),2200)},hint(e,t){this.h!==e&&(this.h=e,X(`hint`).innerHTML=e?du(e,sm()?2:3,t):``)},float(e,t,n){let r=document.createElement(`i`);r.innerHTML=du(e,4,`#7dff5a`),r.style.left=t+`px`,r.style.top=n+`px`,X(`floats`).append(r),setTimeout(()=>r.remove(),900)},all(){this.money(),this.task(),this.hotbar(),delete X(`hp`).dataset.v,delete X(`food`).dataset.v,this.bars()}};function ag(e){e<0||e>eh||e===eh&&!(Z.hold&&Z.inv[Z.hold])||e===Z.tool&&e!==eh||(Z.tool=e,hh(),Xg=0,Zg=1,Q.hotbar(),pu.place())}function og(e){if(e<eh)return ag(e);let t=Z.bar[e-eh];t&&Z.inv[t]&&(Z.tool!==eh||Z.hold!==t)&&(Km=e-eh,Z.hold=t,ag(eh))}var sg=()=>Z.tool===eh?eh+Math.max(0,Z.bar.indexOf(Z.hold)):Z.tool;X(`hotbar`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`[data-i]`);t&&(e.stopPropagation(),og(+t.dataset.i))});var cg=!1,lg=()=>document.pointerLockElement===cm,ug=null,dg=()=>{om||cm.requestPointerLock?.()?.catch?.(()=>{})},fg=()=>cg&&!ug&&!pg,pg=!1,mg=99,hg={},gg=e=>hg[e]??1,_g=(e,t,n,r)=>e%10==1&&e%100!=11?t:e%10>1&&e%10<5&&(e%100<11||e%100>14)?n:r,vg=e=>{let[t,n]=e.split(`:`);return t===`p3`?Uu(n,3):t===`p1`?Uu(n,1):t===`food`?Wu[n].price:t===`seed`?Gu[n].price:t===`heal+`?Ku[n].price:t===`make`?J[n].price:60};function yg(e){let[t,n]=e.split(`:`),r=gg(e),i=vg(e)*r,a=Z.money<i?`no`:``,o=`${e}:${r}`;if(t!==`p1`&&t!==`p3`)return Sg(o,`${t===`make`?`ЗРОБИТИ`:`КУПИТИ`} ${r}\n${i}$`,a);let s=t===`p3`?`${r} ${_g(r,`ВЕЛИКА`,`ВЕЛИКІ`,`ВЕЛИКИХ`)} 3Х3`:`${r} ${_g(r,`МАЛА`,`МАЛІ`,`МАЛИХ`)} 1Х1`,c=sm()?1.2:1.5;return`<button data-b="${o}" class="buy plat ${a}" aria-label="${Hu[n].name}: ${s}, ${i}$"><img alt="" src="${oh[`${t}:${n}`]}"><span>${du(`${Hu[n].name}\n${s}`,c)}${du(i+`$`,c*1.35,`#ffe27a`)}</span></button>`}var bg=e=>{let t=(e,t,n)=>`<button class="qs" data-d="${e}" aria-label="${n}">${du(t,2)}</button>`;return`<div class="qb" data-q="${e}"><div class="qr">${t(-1,`-`,`Менше`)}<b class="qn">${du(gg(e),2)}</b>${t(1,`+`,`Більше`)}${t(10,`+10`,`Ще десять`)}</div><div class="qg">${yg(e)}</div></div>`};function xg(e,t){let n=e.dataset.q,r=Math.max(1,Math.min(mg,gg(n)+t));r!==gg(n)&&(hg[n]=r,e.querySelector(`.qn`).innerHTML=du(r,2),e.querySelector(`.qg`).innerHTML=yg(n))}var Sg=(e,t,n=``)=>`<button data-b="${e}" class="buy ${n}" aria-label="${t.replace(`
`,` `)}">${du(t,2)}</button>`,Cg=(e,t,n,r,i,a=``,o=``)=>`<div class="card ${e}"${o?` data-k="${o}"`:``}><div class="cn">${du(t,t.length>11?1.6:2)}</div><div class="ci"><img alt="" src="${n}">${r?`<span>${du(r,2)}</span>`:``}</div>${a?`<div class="note">${a}</div>`:``}<div class="cb">${i}</div></div>`,wg=`<svg class="lk" viewBox="0 0 24 24"><path d="M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z" fill="#ffd21f" stroke="#10151f" stroke-width="1.4"/></svg>`,Tg=(e,t,n)=>`<div class="card lock"><div class="cn">${du(`ЗАМКНЕНО`,2,`#ff5a4a`)}</div><div class="ci"><img alt="" src="${t}">${wg}</div><div class="cn">${du(e,e.length>11?1.6:2)}</div><div class="note">${n}</div></div>`,Eg=(e,t)=>Object.keys(Z.inv).some(n=>n.startsWith(`bp:${e}:${t??``}`)),Dg=e=>!!Z.inv[`bw:${e}:sword`]||Eg(e,`sword`),Og=`t_mush`,kg=(e,t)=>e===`sword`?`Удар ${Yu[t]} замість ${Yu[0]}`:`Ламає швидше у ${(1/Ju[t]).toFixed(1).replace(`.`,`,`)} раза`,Ag={table:[()=>rp[Og].name,()=>{let{tool:e,tier:t,items:n}=rp[Og],r=e=>{let n=Zm(e,t),r=oh[`tool:${t}:${e}`];return Z.lv[e]>=t?Cg(`vio`,n,r,``,`<b class="own">${du(`ВЖЕ Є`,2,`#7dff5a`)}</b>`,kg(e,t)):Cg(`vio`,n,r,qu[t]+`$`,Sg(`craft:${e}:${t}`,`ЗРОБИТИ`,Z.money<qu[t]?`no`:``),kg(e,t))};return r(e)+(e!==`sword`&&Dg(t)?r(`sword`):``)+n.map(e=>Cg(J[e].tree?`grn`:`blu`,Ym(e),oh[e],J[e].price+`$`,bg(`make:`+e),J[e].tree?`Посади на плитку. Виросте за півтори хвилини, тоді можна рубати сокирою`:``)).join(``)}],plats:[`МАГАЗИН ПЛИТОК`,()=>Object.keys(Hu).map(e=>Cg(`red`,Hu[e].name,oh[`p3:`+e],``,bg(`p3:`+e)+bg(`p1:`+e))).join(``)],general:[`МАГАЗИН РЕЧЕЙ`,()=>Cg(`vio`,`МАГНІТ 1 ХВ`,oh.magnet,`100$`,Sg(`magnet`,`КУПИТИ`,Z.money<100?`no`:``),`Сам збирає й продає кубики. Зупинити чи пустити: ${om?`натисни на магніт`:`клавіша M`}`)+Cg(`vio`,`ЛАВОЧКА ЇЖІ`,oh.stand,`750$`,Sg(`stand`,`КУПИТИ`,Z.money<750?`no`:``),`Постав її на острові й купуй там їжу`)+Object.keys(Ku).map(e=>Cg(`vio`,Ku[e].name,oh[e],Ku[e].price+`$`,bg(`heal+:`+e),`Здоров'я +${Ku[e].hp}. Лікуватися: ${om?`з інвентаря`:`клавіша H`}`)).join(``)+Object.keys(rp).map(e=>{let t=rp[e];return Eg(t.tier,t.tool)?Cg(`vio`,t.name,oh[e],t.price+`$`,Sg(e,`КУПИТИ`,Z.money<t.price?`no`:``),`${Zm(t.tool,t.tier).toLowerCase().replace(/^./,e=>e.toUpperCase())}, сходинки${t.id===`forest`?`, прикраси й насіння дерев`:` й прикраси`}`):Tg(t.name,oh[e],`Креслення тут: ${t.isle.name.toLowerCase()}`)}).join(``)],food:[`ЛАВОЧКА ЇЖІ`,()=>Object.keys(Wu).filter(e=>!Wu[e].grown).map(e=>Cg(`grn`,Wu[e].name,oh[`food:`+e],Wu[e].price+`$`,bg(`food:`+e),`Ситість +${Wu[e].food}`)).join(``)+Cg(`grn`,`ГРЯДКА`,oh.bed,`60$`,bg(`bed:`),`3х3, як пів блока. Постав на плитки й посади насіння`)+Object.keys(Gu).map(e=>Cg(`grn`,Ym(`seed:`+e),oh[`seed:`+e],Gu[e].price+`$`,bg(`seed:`+e),`Виросте 6 плодів, кожен: ситість +${Wu[e].food}`)).join(``)],plant:[`ЩО ПОСАДИТИ?`,()=>Object.keys(Gu).filter(e=>Z.inv[`seed:`+e]).map(e=>Cg(`grn`,Gu[e].name,oh[`seed:`+e],`Х`+Z.inv[`seed:`+e],Sg(`sow:`+e,`ПОСАДИТИ`),`Кожен плід: ситість +${Wu[e].food}`)).join(``)],inv:[`ІНВЕНТАР`,()=>{let e=Object.keys(Z.inv);if(!e.length)return`<p class="empty">Тут поки порожньо. Купи плитку в магазині з червоним тентом або забери щось рукою (слот 5).</p>`;let t=[`bp`,`bw`,`t`,`d`,`p3`,`p1`,`stand`,`bed`,`bandage`,`medkit`,`seed`,`food`,`cube`],n=e=>t.indexOf(e.split(/[:_]/)[0]);return e.sort((e,t)=>n(e)-n(t)).map(e=>{let[t,n]=e.split(`:`);return Cg(J[e]?.tree?`grn`:`blu`,Ym(e),oh[e],`Х`+Z.inv[e],t===`seed`||t===`bp`||t===`bw`?``:Ku[t]?Sg(`heal:`+t,`ЛІКУВАТИСЯ`)+Sg(`hold:`+e,`ВЗЯТИ В РУКУ`):t===`food`?Sg(`eat:`+n,`З'ЇСТИ`):t===`cube`?Sg(`sell:`+n,`ПРОДАТИ ${nf[n].price*Z.inv[e]}$`):Sg(`hold:`+e,`ВЗЯТИ В РУКУ`),t===`bp`?`Відкриває цей стіл у магазині речей`:t===`bw`?`Зроби цей меч за столом такого ж кольору креслення`:t===`seed`?`Натисни на порожню грядку, щоб посадити`:Ku[t]?`Здоров'я +${Ku[t].hp}`:t===`food`?`Ситість +${Wu[n].food}`:Gm(e)&&!om?`Наведи мишку й натисни 6–9, щоб покласти в слот`:``,Gm(e)?e:``)}).join(``)}]};function jg(){let[e,t]=Ag[ug],n=typeof e==`function`?e():e,r=X(`win`).querySelector(`.cards`)?.scrollTop||0;X(`win`).innerHTML=`<div class="wt">${du(n,sm()?2.6:5)}</div><div class="wm">${du(Z.money+`$`,sm()?2:3,`#ffe27a`)}</div><button class="wx" data-b="close" aria-label="Закрити"></button><div class="cards">${t()}</div>`,X(`win`).querySelector(`.cards`).scrollTop=r}function Mg(e){if(!pg){ug=e;for(let e in hg)delete hg[e];Kg=!1,Ug.clear(),X(`win`).classList.remove(`hidden`),jg(),lg()&&document.exitPointerLock(),Q.hint(``)}}function Ng(e=!0){ug&&(ug=null,X(`win`).classList.add(`hidden`),e&&cg&&dg(),Um())}var Pg=e=>Z.money<e?(Q.toast(`ТРЕБА ЩЕ ${e-Z.money}$`,`#ff6a5a`),!1):(Z.money-=e,Q.money(),pu.coin(),!0);function Fg(e){let[t,n,r]=e.split(`:`),i=Math.max(1,Math.min(mg,Math.round(+r)||1)),a=e=>Q.toast(`КУПЛЕНО: ${i} ШТ ${Ym(e).replace(`
`,` `)}`,`#7dff5a`),o=!1;if(t===`p1`||t===`p3`){if(o=Pg(Uu(n,t===`p3`?3:1)*i),o){let e=`${t}:${n}`;Jm(e,i),Z.hold=e,a(e)}}else if(t===`magnet`)o=Pg(100),o&&(Z.magnet+=60,Z.magOn=!0,Q.toast(`МАГНІТ УВІМКНЕНО`,`#7dff5a`));else if(t===`stand`)o=Pg(750),o&&(Jm(`stand`),Z.hold=`stand`,Q.toast(`ЛАВОЧКА В ІНВЕНТАРІ`,`#7dff5a`));else if(rp[t]){if(!Eg(rp[t].tier,rp[t].tool))return!1;o=Pg(rp[t].price),o&&(Jm(t),Z.hold=t,Q.toast(`СТІЛ В ІНВЕНТАРІ`,`#7dff5a`))}else if(t===`make`){let e=J[n];if(!e||!Eg(rp[e.table].tier,rp[e.table].tool))return!1;o=Pg(e.price*i),o&&(Jm(n,i),Z.hold=n,hh(),pu.place(),Q.toast(e.tree?`НАСІННЯ В ІНВЕНТАРІ`:`ГОТОВО! В ІНВЕНТАРІ`,`#7dff5a`))}else if(t===`craft`){if(!(n===`sword`?Dg(+r):Eg(+r,n))||Z.lv[n]>=+r)return!1;o=Pg(qu[+r]),o&&(Z.lv[n]=+r,Z.tool=Iu.findIndex(e=>e.id===n),hh(),pu.done(),Q.toast(`${Zm(n,+r)}!`,Hd[+r].color))}else t===`food`?(o=Pg(Wu[n].price*i),o&&(Jm(`food:`+n,i),a(`food:`+n))):t===`heal+`?(o=Pg(Ku[n].price*i),o&&(Jm(n,i),a(n))):t===`bed`?(o=Pg(60*i),o&&(Jm(`bed`,i),Z.hold=`bed`,a(`bed`))):t===`seed`&&(o=Pg(Gu[n].price*i),o&&(Jm(`seed:`+n,i),a(`seed:`+n)));return o&&(Q.hotbar(),Um()),o}function Ig(e){let t=`food:`+(e??Object.keys(Wu).filter(e=>Z.inv[`food:`+e]).sort((e,t)=>Math.abs(100-Z.food-Wu[e].food)-Math.abs(100-Z.food-Wu[t].food))[0]);return Z.inv[t]?Z.food>=99?(Q.toast(`ТИ НЕ ГОЛОДНИЙ`),!1):(Z.food=Math.min(100,Z.food+Wu[t.split(`:`)[1]].food),Jm(t,-1),pu.eat(),Q.bars(),Um(),!0):(Q.toast(`НЕМА ЇЖІ`,`#ff6a5a`),!1)}function Lg(e){if(e??=Z.inv.bandage&&(100-Z.hp<=Ku.bandage.hp||!Z.inv.medkit)?`bandage`:`medkit`,!Z.inv[e])return Q.toast(`НЕМА БАНДАЖА Й АПТЕЧКИ`,`#ff6a5a`),!1;if(Z.hp>=100)return Q.toast(`ЗДОРОВ'Я Й ТАК ПОВНЕ`),!1;let t=Z.hp;return Z.hp=Math.min(100,Z.hp+Ku[e].hp),Jm(e,-1),Xg=1,pu.eat(),Q.bars(),Q.hotbar(),Q.toast(`+${Math.ceil(Z.hp-t)} ЗДОРОВ'Я`,`#7dff5a`),Um(),!0}var Rg=()=>{Z.magnet<=0?Q.toast(`МАГНІТ КУПИ В МАГАЗИНІ РЕЧЕЙ`):(Z.magOn=!Z.magOn,Q.toast(Z.magOn?`МАГНІТ УВІМКНЕНО`:`МАГНІТ НА ПАУЗІ`),Q.magnet(),pu.place())},zg=0,Bg=!1,Vg=()=>{clearTimeout(zg),zg=0};X(`win`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.qs`);if(Vg(),Bg=!1,!t)return;let n=t.closest(`.qb`),r=()=>{n.isConnected&&(Bg=!0,xg(n,+t.dataset.d),zg=setTimeout(r,90))};zg=setTimeout(r,420)});for(let e of[`pointerup`,`pointercancel`,`blur`])addEventListener(e,Vg);X(`win`).addEventListener(`click`,e=>{let t=e.target.closest(`.qs`);if(t){Bg||xg(t.closest(`.qb`),+t.dataset.d),Bg=!1;return}let n=e.target.closest(`[data-b]`)?.dataset.b;if(n){if(n===`close`)return Ng();if(n.startsWith(`hold:`))Z.hold=n.slice(5),Ng(),ag(eh);else if(n.startsWith(`sow:`))a_(r_,n.slice(4)),Ng();else{if(n.startsWith(`heal:`))Lg(n.slice(5));else if(n.startsWith(`eat:`))Ig(n.slice(4));else if(n.startsWith(`sell:`)){let e=n.slice(5),t=Z.inv[`cube:`+e];Z.money+=nf[e].price*t,Jm(`cube:`+e,-t),Q.money(),pu.coin(),Um()}else Fg(n);ug&&jg()}}}),X(`invb`).onclick=()=>ug?Ng():Mg(`inv`),X(`mag`).onclick=Rg;function Hg(e){if(e&&Ng(!1),cg=!e,X(`overlay`).classList.toggle(`hidden`,!e),Ug.clear(),Kg=!1,e){lg()&&document.exitPointerLock();let e=sm();X(`title`).innerHTML=du(`ПЛИТКИ В НЕБІ`,e?4:8),X(`play`).innerHTML=du(`ГРАТИ`,e?3:5),X(`snd`).innerHTML=du(pu.on?`ЗВУК: ТАК`:`ЗВУК: НІ`,2),X(`keys`).innerHTML=om?`Наведи приціл і тримай велику кнопку — б’єш, копаєш, садиш насіння<br>Тицьни на кубик — продаєш`:`WASD — ходити · Пробіл — стрибок · 1–9 — що в руці · E — інвентар<br>Клац — відкрити магазин, скриню чи вівтар · F — їсти · H — лікуватися · M — магніт<br>Тримай кнопку миші на блоці — ламаєш · Клацни на кубик — продаєш`}else om||cm.requestPointerLock?.()?.catch?.(()=>{})}X(`play`).onclick=()=>Hg(!1),X(`pause`).onclick=()=>Hg(!0),X(`snd`).onclick=()=>{pu.set(!pu.on),Hg(!0)};var Ug=new Set,Wg={yaw:0,pitch:-.3},$={pos:new B(0,0,3.4),v:new B,ground:!0},Gg={f:0,r:0,jump:!1},Kg=!1,qg=null,Jg=!1,Yg=0,Xg=0,Zg=0,Qg=0,$g=null,e_=!1,t_=(e,t,n)=>{Wg.yaw-=e*n,Wg.pitch=kt.clamp(Wg.pitch-t*n,-1.5,1.5)};addEventListener(`keydown`,e=>{if(e.code===`Space`&&e.preventDefault(),!cg||pg)return;if([`KeyE`,`Tab`,`KeyI`].includes(e.code)){if(e.preventDefault(),e.repeat)return;ug?Ng():Mg(`inv`);return}if(ug){e.code===`Escape`&&Ng();let t=/^Digit([6-9])$/.exec(e.code),n=t&&ug===`inv`&&X(`win`).querySelector(`.card[data-k]:hover`)?.dataset.k;n&&(qm(n,t[1]-6),Q.hotbar(),pu.place(),Q.toast(`СЛОТ ${t[1]}: ${Ym(n).replace(`
`,` `)}`,`#7dff5a`),Um());return}e.code===`KeyF`&&Ig(),e.code===`KeyH`&&Lg(),e.code===`KeyM`&&Rg(),Ug.add(e.code);let t=/^Digit(\d)$/.exec(e.code);t&&+t[1]&&og(t[1]-1)}),addEventListener(`keyup`,e=>Ug.delete(e.code)),addEventListener(`blur`,()=>{Ug.clear(),Kg=!1}),addEventListener(`wheel`,e=>{if(fg()){let t=[0,1,2,3,4,...Z.bar.flatMap((e,t)=>e?[eh+t]:[])],n=t.length;og(t[(t.indexOf(sg())+Math.sign(e.deltaY)+n)%n])}},{passive:!0}),cm.addEventListener(`mousedown`,e=>{!fg()||om||e.button||(lg()||cm.requestPointerLock?.()?.catch?.(()=>{}),S_())}),addEventListener(`mouseup`,()=>{Kg=!1}),addEventListener(`mousemove`,e=>{lg()&&t_(e.movementX,e.movementY,.0023)}),document.addEventListener(`pointerlockchange`,()=>{lg()||!cg||ug||pg||om||Hg(!0)}),addEventListener(`contextmenu`,e=>e.preventDefault()),cm.addEventListener(`mousedown`,e=>{if(e.button!==2||!fg()||om)return;let t=I_??s_();t&&i_(t)});var n_={shopA:`plats`,shopB:`general`,stand:`food`,bed:`plant`,altar:`altar`,chest:`chest`,...Object.fromEntries(Object.keys(rp).map(e=>[e,`table`]))},r_=null;function i_(e){if(e.kind===`altar`)return w1.use(e);if(e.kind===`chest`)return y1.use(e);if(rp[e.kind]&&(Og=e.kind),e.kind!==`bed`)return Mg(n_[e.kind]);if(Pm(e))return Im(e);if(e.seed)return Q.toast(`ЩЕ РОСТЕ`);let t=Object.keys(Gu).filter(e=>Z.inv[`seed:`+e]);if(!t.length)return Q.toast(`НАСІННЯ КУПИ В ЛАВОЧЦІ ЇЖІ`);if(t.length===1)return a_(e,t[0]);r_=e,Mg(`plant`)}function a_(e,t){return!e||e.seed||!Z.inv[`seed:`+t]||!ym.pieces.has(e)?!1:(Jm(`seed:`+t,-1),Mm(e,t),Xg=1,pu.place(),Um(),!0)}function o_(e,t){let n=$.pos;for(let r=1;r<12;r++){let i=n.x+(e-n.x)*r/12,a=n.z+(t-n.z)*r/12,o=ym.get(Math.round(+i),Math.floor((n.y+.1)/1),Math.round(+a));if(o?.kind===`deco`&&!o.tree||o?.kind===`house`&&ap(o,i,a)>n.y+.6)return!0}return!1}function s_(){let e=null,t=3.4;for(let n of km())if(n_[n.kind])for(let r of n.cells){let i=Om(n),a=n.land?.5:0,o=r[0]*i+a,s=r[2]*i+a,c=Math.hypot(o-$.pos.x,r[1]*i-$.pos.y,s-$.pos.z);c<t&&!o_(o,s)&&(t=c,e=n)}return e}var c_=null,l_=0,u_=.3,d_=.62,f_=1.15,p_=3.6,m_=null,h_=e=>{let t=Math.min(1,e/d_);return f_-t*t*(3-2*t)*f_*2};function g_(e=null){l_=.33,m_={t:0,to:e,done:new Set},pu.slash()}var __=e=>{let t=v_.copy(dm.position),n=y_.set(e.pos.x,e.pos.y+1.1*e.size,e.pos.z).sub(t),r=n.length(),i=ym.cast(t,n.divideScalar(r),r);return!i||i.t>r-.5},v_=new B,y_=new B;function b_(e){if(!m_)return;if(!dh()||pg){m_=null;return}m_.t+=e/u_;let t=h_(m_.t),n=m_.t>=d_;for(let e of[...h1.list]){if(e.dead||e.up>.6||m_.done.has(e))continue;let r=e.pos.x-$.pos.x,i=e.pos.z-$.pos.z,a=Math.hypot(r,i),o=(e.big?.wide??.5)*e.size,s=Math.atan2(r,-i)+Wg.yaw;if(s=Math.atan2(Math.sin(s),Math.cos(s)),e!==m_.to){let t=Math.atan2(o,Math.max(.3,a));if(a-o>p_||Math.abs(s)>f_+t*.6||e.pos.y>$.pos.y+2.6||e.pos.y+(e.big?.tall??1.95)*e.size<$.pos.y-.6||!__(e))continue}s<t&&!n||(m_.done.add(e),h1.hit(e,!0,Yu[Z.lv.sword]))}m_.t>=1&&(m_=null)}function x_(){return!c_||l_>0?!1:dh()?(g_(c_),!0):(l_=.33,Xg=1,h1.hit(c_,!1),!0)}function S_(e){if(B_(),c_)x_(),Kg=!0;else if(Z.tool===$m&&qg&&!kh(qg.kind)){let e=`cube:`+qg.kind;qg.sold=.001,qg=null,Jm(e),pu.pop(),Q.toast(`${Ym(e)} В ІНВЕНТАРІ`),Um()}else{if(Z.tool===$m&&L_)return E_(L_);if(I_)return i_(I_);if(Z.tool===eh)return O_();qg?Gh(qg,e):Kg=!0}}function C_(e){$g=[e[0],e[1]],B_(),c_||(I_?i_(I_):qg&&Gh(qg,[e[0],e[1]-30])),$g=null}function w_(){if(!om)return;let e=!c_&&I_?.kind===`bed`?I_:null,t=e?e.seed?(Pm(e)?`food:`:`seed:`)+e.seed:`seed:`+(Object.keys(Gu).find(e=>Z.inv[`seed:`+e])??`carrot`):`tool`;if(t===nm)return;nm=t,document.body.classList.toggle(`sow`,!!e);let n=e?oh[t]:rm;X(`t-hit`).innerHTML=n?`<img alt="" src="${n}">`:``}var T_=e=>Am(e.kind)?e.kind:`p${e.n}:${e.kind}`;function E_(e){let t=T_(e);return e.cells.some(([e,t,n])=>h1.circleAt(e,t+1,n))?(Q.toast(`ТУТ БІЛЕ КОЛО, НЕ ЗАБЕРЕШ`,`#ff6a5a`),!1):(e.seed&&(Jm(`seed:`+e.seed),Nm(e)),!Am(e.kind)&&e.cells.some(([e,t,n])=>Am(ym.get(e,t+1,n)?.kind))?(Q.toast(`СПЕРШУ ЗАБЕРИ ТЕ, ЩО ЗВЕРХУ`,`#ff6a5a`),!1):(ym.remove(e),Jm(t),Z.hold=t,pu.pop(),Q.hotbar(),Q.toast(`${Ym(t)} В ІНВЕНТАРІ`),Um(),!0))}var D_=()=>(Math.round(Wg.yaw/(Math.PI/2))%4+4)%4;function O_(){if(Ku[Z.hold])return Lg(Z.hold);let e=R_;if(!e||!Z.hold||!Z.inv[Z.hold])return Q.toast(`СЮДИ НЕ СТАНЕ`,`#ff6a5a`),!1;let t=Z.hold;if(J[t]&&h1.circleAt(...e))return Q.toast(`ТУТ БІЛЕ КОЛО`,`#ff6a5a`),!1;if(J[t])Dm(t,...e,D_());else if(t===`stand`)Tm(...e);else if(rp[t])Em(t,...e);else if(t===`bed`)jm(...e);else{let[n,r]=t.split(`:`);ym.add(r,n===`p3`?3:1,...e)}return Xg=1,pu.place(),Jm(t,-1),ym.update(),Z.hold&&Q.hotbar(),R_=null,Um(),!0}if(om){let e=null,t=null,n=null,r=0,i=0,a=X(`joy`),o=a.firstElementChild,s=e=>{let t=a.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*2-1,r=(e.clientY-t.top)/t.height*2-1,i=Math.max(1,Math.hypot(n,r));Gg.r=n/i,Gg.f=-r/i,o.style.transform=`translate(${Gg.r*36}px, ${-Gg.f*36}px)`};a.addEventListener(`touchstart`,e=>{e.preventDefault(),t=e.changedTouches[0].identifier,s(e.changedTouches[0])});let c=X(`t-hit`),l=null,u=0,d=0,f=()=>{l=null,Kg=e_=!1,c.classList.remove(`on`)};c.addEventListener(`touchstart`,e=>{if(e.preventDefault(),!fg()||l!=null)return;if($g=null,B_(),!c_&&I_?.kind===`bed`){Xg=1,i_(I_);return}if(Z.tool>=$m)return;let t=e.changedTouches[0];l=t.identifier,u=t.clientX,d=t.clientY,$g=null,Kg=e_=!0,c.classList.add(`on`),B_(),c_&&x_()}),cm.addEventListener(`touchstart`,t=>{t.preventDefault();let a=t.changedTouches[0];fg()&&n==null&&(n=a.identifier,r=a.clientX,i=a.clientY,e=[r,i,performance.now()],$g=Z.tool===$m?[r,i]:null)},{passive:!1}),addEventListener(`touchmove`,a=>{for(let o of a.changedTouches)o.identifier===t&&s(o),o.identifier===l&&(t_(o.clientX-u,o.clientY-d,.005),u=o.clientX,d=o.clientY),o.identifier===n&&(t_(o.clientX-r,o.clientY-i,.005),r=o.clientX,i=o.clientY,Z.tool===$m&&($g=[r,i]),e&&Math.hypot(r-e[0],i-e[1])>14&&(e=null))});let p=r=>{for(let i of r.changedTouches)i.identifier===t&&(t=null,Gg.f=Gg.r=0,o.style.transform=``),i.identifier===l&&f(),i.identifier===n&&(n=null,e&&r.type===`touchend`&&performance.now()-e[2]<450&&fg()&&(Z.tool<$m?C_(e):(S_([e[0],e[1]-30]),Kg=!1)),e=null,$g=null)};addEventListener(`touchend`,p),addEventListener(`touchcancel`,p),X(`t-jump`).addEventListener(`touchstart`,e=>{e.preventDefault(),Gg.jump=!0}),X(`t-jump`).addEventListener(`touchend`,()=>{Gg.jump=!1})}var k_=new qo,A_=new er(new B(-.54,0,-.54),new B(.54,1.04,.54)),j_=new Tr,M_=new B,N_=new B,P_=new At,F_=8,I_=null,L_=null,R_=null,z_=null;function B_(){dm.updateMatrixWorld(),P_.set(0,0),$g&&P_.set($g[0]/innerWidth*2-1,1-$g[1]/innerHeight*2),k_.setFromCamera(P_,dm);let e=k_.ray.origin,t=k_.ray.direction,n=ym.cast(e,t,F_),r=n?n.t:1/0;if(qg=I_=L_=z_=null,Jg=!1,Z.tool!==eh){if(_h.ready&&k_.ray.intersectBox(A_,N_)){let t=N_.distanceTo(e);t<6.5&&t<r&&(r=t,Jg=!0,M_.copy(N_))}if(!e_){for(let t of Eh)if(!(t.sold||t.age<.15)&&(j_.set(t.pos,om?.45:.33),k_.ray.intersectSphere(j_,N_))){let n=N_.distanceTo(e);n<12&&n<r+.3&&(r=n,qg=t,Jg=!1)}}}c_=h1.aim(k_.ray,Math.min(r,4.4))?.o??null,c_?(qg=null,Jg=!1,R_=null,U_()):(n&&!qg&&!Jg&&(Z.tool<$m&&n.t<6.5&&_1.is(n.piece)&&(z_=n.piece,M_.copy(e).addScaledVector(t,n.t)),n_[n.piece.kind]&&n.t<6.5&&(I_=n.piece),Z.tool===$m&&!n.piece.base&&!Pm(n.piece)&&n.t<9&&(L_=n.piece,I_=null)),R_=Z.tool===eh&&!I_?V_(e,t,n):null,U_())}function V_(e,t,n){if(Ku[Z.hold])return null;let r=Z.hold?.startsWith(`p3`)||Z.hold===`bed`?3:1,i=Z.hold===`stand`||Z.hold===`bed`||!!rp[Z.hold]||!!J[Z.hold],a=J[Z.hold]?.cells??1,o=Math.round(+$.pos.y),s=new B,c,l=t.y<-.02?(+o-e.y)/t.y:1/0;if(!n||l<n.t-.05&&n.cell[1]<o-1){if(i)return null;let n=Math.min(l,F_);if(s.copy(e).addScaledVector(t,n),l>F_){let n=Math.hypot(t.x,t.z)||1;s.set(e.x+t.x/n*6,0,e.z+t.z/n*6)}c=o-1}else{s.copy(e).addScaledVector(t,n.t);let[r,a,o]=n.cell;if(c=a+n.n[1],n.n[1]===0)s.x+=n.n[0]/2,s.z+=n.n[2]/2;else if(n.n[1]>0&&!i){let e=s.x-+r,t=s.z-+o,i=(n.piece.n===3?.22:.6)/2,l=Math.abs(e)>Math.abs(t)?0:1,u=Math.sign(l?t:e);Math.abs(l?t:e)>i&&!ym.solid(r+(l?0:u),a,o+(l?u:0))&&!ym.solid(r,a+1,o)&&(c=a,l?s.z=(o+u)*1:s.x=(r+u)*1)}}let u=Math.round(+s.x),d=Math.round(+s.z),f=r===3?3:1,p=null,m=1/0;for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++){let n=u+e,o=d+t,l=Math.hypot(+n-s.x,+o-s.z)+(r===3&&(n%3||o%3)?.55:0);if(l>=m||!ym.fits(r,n,c,o,i,a))continue;let f=r/2+W_;Math.abs($.pos.x-+n)<f&&Math.abs($.pos.z-+o)<f&&$.pos.y+G_>+c&&$.pos.y<+c+1-.02||(m=l,p=[n,c,o])}return p}var H_=null;function U_(){let e=Z.hold===`bed`,t=Z.hold?.startsWith(`p3`)||e?3:1;if(!ph){ph=new An;let e=new pa(1,1,1);ph.add(new Ci(e,new di({color:8257370,transparent:!0,opacity:.35,depthWrite:!1})),new ea(new ba(e),new Hi({color:0xffffff}))),um.add(ph)}let n=J[Z.hold]?Z.hold:null;H_&&H_.k!==n&&(um.remove(H_),H_=null),n&&!H_&&(H_=hp(n),H_.scale.setScalar(J[n].tree?yp:bm),H_.k=n,um.add(H_)),H_&&(H_.visible=!!R_&&fg(),R_&&(H_.position.set(+R_[0],+R_[1]+.03,+R_[2]),H_.rotation.y=D_()*Math.PI/2)),ph.visible=!!R_&&fg()&&!n,R_&&(ph.position.set(+R_[0],+R_[1]+(e?.27:.52),+R_[2]),ph.scale.set(+t+.03,e?.54:1.04,+t+.03))}var W_=.35,G_=1.9,K_=(e,t,n,r=.02)=>{let i=.33999999999999997;for(let a=Math.floor((t+r)/1);a<=Math.floor((t+G_)/1);a++)for(let o=Math.round(e-i);o<=Math.round((e+i)/1);o++)for(let s=Math.round(n-i);s<=Math.round((n+i)/1);s++){if(!ym.solid(o,a,s))continue;let c=ym.get(o,a,s);if(c?.kind===`bed`?t+r<+a+xm:!J[c?.kind]||t+r<ap(c,e,n,i))return!0}return!1},q_=(e,t,n)=>{let r=.33999999999999997,i=Math.floor(+t),a=-1e9;for(let o=Math.round(e-r);o<=Math.round((e+r)/1);o++)for(let s=Math.round(n-r);s<=Math.round((n+r)/1);s++)if(ym.solid(o,i,s)){let c=ym.get(o,i,s),l=c?.kind===`bed`?+i+xm:J[c?.kind]?ap(c,e,n,r):(i+1)*1;t<l&&(a=Math.max(a,l))}return a>-1e8?a:(i+1)*1},J_=new B(0,0,3.4),Y_=0,X_=1.8;function Z_(e){let t=e=>+!!Ug.has(e),n=t(`KeyW`)+t(`ArrowUp`)-t(`KeyS`)-t(`ArrowDown`)+Gg.f,r=t(`KeyD`)+t(`ArrowRight`)-t(`KeyA`)-t(`ArrowLeft`)+Gg.r,i=Math.max(1,Math.hypot(n,r));n/=i,r/=i;let a=Ug.has(`ShiftLeft`)?8:5.6,o=Math.sin(Wg.yaw),s=Math.cos(Wg.yaw),c=$.pos,l=$.v,u=1-Math.exp(-14*e);l.x+=((-o*n+s*r)*a-l.x)*u,l.z+=((-s*n-o*r)*a-l.z)*u,(Ug.has(`Space`)||Gg.jump)&&$.ground&&(l.y=10.3,$.ground=!1);let d=$.ground;l.y-=24*e;let f=K_(c.x,c.y,c.z);for(let t of[`x`,`z`]){let n=c[t];if(c[t]+=l[t]*e,!f&&K_(c.x,c.y,c.z)){let e=q_(c.x,c.y,c.z);d&&e-c.y<.56&&!K_(c.x,e,c.z)?(Y_+=e-c.y,c.y=e):(c[t]=n,l[t]=0)}}let p=c.y;c.y+=l.y*e,$.ground=!1,f?(c.y=Math.abs(c.x)<.86&&Math.abs(c.z)<.86&&c.y<1?1:q_(c.x,c.y,c.z),l.y=0):K_(c.x,c.y,c.z,0)&&(l.y<0?(c.y=q_(c.x,c.y,c.z),$.ground=!0,J_.copy(c)):c.y=p,l.y=0),c.y<-30&&Q_(),Qg+=$.ground?Math.hypot(l.x,l.z)*e:0}function Q_(){let e=J_.clone().lerp($.pos,1).setY(J_.y),t=ym.nearest(e)??[0,-1,3];$.pos.set(+t[0],(t[1]+1)*1,+t[2]),$.v.set(0,0,0),J_.copy($.pos),e1(10,`ВИПАВ! -10 ЗДОРОВ'Я`),Um()}var $_=0;function e1(e,t){$_>0||(Z.hp=Math.max(0,Z.hp-e),pu.hurt(),t&&Q.toast(t,`#ff6a5a`),Q.bars(),X(`flash`).classList.remove(`go`),X(`flash`).offsetWidth,X(`flash`).classList.add(`go`),Z.hp<=0&&o1())}var t1=`pl_best`,n1=()=>{let e={day:1,tiles:0};try{e={...e,...JSON.parse(localStorage.getItem(t1))}}catch{}let t=Lp(Z.time),n=[...ym.pieces].filter(e=>!e.base).length;if(!am&&(t>e.day||t===e.day&&n>e.tiles)){e={day:t,tiles:n};try{localStorage.setItem(t1,JSON.stringify(e))}catch{}}return e},r1=e=>{let t=n1();Um(),Jd(`tiles`,t.day,t.tiles)||(e.currentTarget.textContent=`Не вдалося надіслати 😕`)},i1=globalThis.Rank,a1=()=>{X(`nick`).classList.toggle(`hidden`,!i1?.on()),X(`nick`).textContent=`✏️ ${i1?.name()||`Мій нік`}`};a1(),i1?.change(a1),X(`nick`).onclick=()=>i1.edit(),X(`rate`).classList.toggle(`hidden`,!qd()),X(`rate`).onclick=r1;function o1(){if(pg)return;n1(),am||i1?.send(!0),pg=!0,Kg=!1,Ug.clear(),Ng(!1),lg()&&document.exitPointerLock();let e=[...ym.pieces].filter(e=>!e.base).length;X(`dead`).innerHTML=`<div>${du(`ТИ ЗАГИНУВ`,sm()?4:8,`#ff5a4a`)}</div><div>${du(`ДОЖИВ ДО ДНЯ ${Lp(Z.time)}\nГРОШЕЙ ${Z.money}$\nПЛИТОК ПОСТАВЛЕНО ${e}`,sm()?2:3)}</div><div class="menu-btns"><button id="again" class="big" aria-label="Усе спочатку">${du(`УСЕ СПОЧАТКУ`,sm()?2:4)}</button></div>${qd()?`<div class="menu-btns"><button id="rate2" class="small">🏆 Записати в рейтинг</button></div>`:``}`,X(`rate2`)&&(X(`rate2`).onclick=r1),X(`dead`).classList.remove(`hidden`),s1(),Um(),X(`again`).onclick=()=>{pg=!1,X(`dead`).classList.add(`hidden`),dg()}}function s1(){$_=0;let e={task:Z.task};Object.assign(Z,Bm(),e),Eh.forEach(e=>um.remove(e.mesh)),Eh.length=0,b1.clear(),h1.clear(),w1.stop(),E1.clear(),D1.clear(),Lm(),$.pos.set(0,0,3.4),$.v.set(0,0,0),J_.copy($.pos),Wg.yaw=0,Wg.pitch=-.3,Th(`stone`),hh(),Q.all(),Q.magnet()}var c1=0;function l1(e){Z.time+=e,Fm(e),Z.food=Math.max(0,Z.food-e/4.5),Z.food<=0?(c1+=e)>3&&(c1=0,e1(3,`ТИ ГОЛОДУЄШ!`)):(c1=0,Z.food>50&&Z.hp<100&&(Z.hp=Math.min(100,Z.hp+e*.7))),Z.magOn&&Z.magnet>0&&(Z.magnet=Math.max(0,Z.magnet-e),Z.magnet||(Z.magOn=!1,Q.toast(`МАГНІТ СКІНЧИВСЯ`))),Q.bars(),Q.magnet()}var u1=.225,d1=0;function f1(e){if(l_=Math.max(0,l_-e),c_){Kg&&x_();return}if(Kg&&dh()&&l_<=0&&g_(),z_&&Kg&&Z.tool<$m){if((Yg-=e)>0)return;Yg=u1,Xg=1,Iu[Z.tool].id===`axe`&&_1.grown(z_)?(Qh(M_,0xb87340,5,2.8),_1.hit(z_,u1/(1.6*Ju[Z.lv.axe]))&&(z_=null)):pu.hit(!1);return}if(Z.tool>=$m&&(Kg=!1),!(Kg&&Jg)){Yg=Math.min(Yg,.05),Kg&&Xg<=0&&cg&&!dh()&&(Xg=1);return}if((Yg-=e)>0)return;Yg=u1,Xg=1;let t=Z.tool===Ch(),n=nf[_h.kind];_h.shake=t?1:.45,pu.hit(t);let r=_h.damage(u1/(t?rf*Ju[Qm(Z.tool)]:af));for(let e of r)N_.copy(e.n).multiplyScalar(2.2+Math.random()*1.4),N_.y+=2,Zh(p1.copy(e.p).multiplyScalar(bm).setY(e.p.y*bm+.5),N_,n.stud);Qh(M_,n.color,t?5:2,2.6),d1=t?0:1.2,_h.hp<=1e-4&&Wh()}var p1=new B,m1=.25,h1=tm({scene:um,S:Z,grid:ym,pl:$,hurt:e1,ui:Q,sound:pu,chips:Qh,sky:mm,hemi:fm,sun:pm,isOver:()=>pg,onDead:e=>g1(e)}),g1=e=>{b1.dead(e),Math.random()<m1&&jh(`ingot`,new B(e.pos.x,e.pos.y+.7,e.pos.z),new B((Math.random()-.5)*1.6,4,(Math.random()-.5)*1.6),+Math.floor((e.pos.y+.05)/1))},_1=bp({S:Z,grid:ym,land:vm,isles:hm,pl:$,sound:pu,chips:Qh,addItem:jh,onCut:()=>{Q.toast(`ДЕРЕВО ПАДАЄ!`,`#7dff5a`),Um()}}),v1=e=>_1.grown(e)?Iu[Z.tool]?.id===`axe`?om?``:`РУБАЙ: ${_1.name(e)}`:`ДЕРЕВО РУБАЄ СОКИРА`:`${_1.name(e)} РОСТЕ: ${Math.ceil(90-e.t)} С`,y1=Dp({scene:um,S:Z,grid:vm,isles:hm,pl:$,sound:pu,chips:Qh,ui:Q,addItem:jh,save:Um}),b1=Op({S:Z,isles:hm,pl:$,mobs:h1}),x1=0;function S1(e){if(!((x1-=e)>0)){x1=.3;for(let e of ym.pieces)if(e.mesh?.lod){let t=Math.hypot(+e.x-$.pos.x,+e.z-$.pos.z);e.mesh.lod(t>34,t<20)}}}function C1(e,t){let n=e.ax*2,r=e.az*2,i=e.ay*2,a=Math.atan2($.pos.x-n,$.pos.z-r),o=t.length;t.forEach((e,t)=>{let s=a+(o>1?(t/(o-1)-.5)*2:.3),c=3.6+Math.random()*.5,l=Math.sin(s),u=Math.cos(s);jh(e,new B(n+l*.5,i+4+.45,r+u*.5),new B(l*c,5.5+t*.4,u*c),i).gift=!0}),Qh(p1.set(n,i+4+.3,r),0xffd83a,30,6),pu.done()}var w1=Wd({scene:um,S:Z,grid:vm,pl:$,mobs:h1,ui:Q,sound:pu,chips:Qh,take:e=>{let t=e.tier===1||e.tier===2&&Math.random()<.5?`bandage`:`medkit`,n=1+(Math.random()*2|0),r=`bp:${e.tier}:${e.tool}`,i=`bw:${e.tier}:sword`;C1(e,[t,...Array(n).fill(`ingot`),r,i]),T1([[oh[t],Ku[t].name],[oh[`cube:ingot`],`ЗОЛОТО Х${n}`],[oh[r],rp[`t_`+e.id].name.replace(` `,`
`)],[oh[i],Zm(`sword`,e.tier).replace(` `,`
`)]],Hd[e.tier].color),Um()},again:e=>{C1(e,[`ingot`]),T1([[oh[`cube:ingot`],`ЗОЛОТО Х1`]],`#ffd21f`),Um()}});function T1(e,t){let n=sm()?2:3,r=X(`reward`)??document.body.appendChild(Object.assign(document.createElement(`div`),{id:`reward`}));r.innerHTML=`${du(`НАГОРОДА! ПІДБЕРИ`,n)}<div class="rw">${e.map(([e,t])=>`<div><img src="${e}" alt="">${du(t,sm()?1.2:2)}</div>`).join(``)}</div>`,r.style.setProperty(`--c`,t),r.classList.remove(`go`),r.offsetWidth,r.classList.add(`go`)}var E1=Gd({scene:um,isles:hm,grid:vm,pl:$,alt:w1,ui:Q,sound:pu}),D1=tf({scene:um,isles:hm,grid:vm,pl:$,alt:w1,mobs:h1,doors:E1,ui:Q,sound:pu,chips:Qh,S:Z,onDead:e=>g1(e),slay:()=>(e1(Z.hp-Math.min(15,Z.hp/2),`БОС ЗБИВ ТЕБЕ З НІГ!`),$_=3)});h1.onBoss=D1.start;var O1=new B,k1=new B,A1=new B,j1=new jt,M1=new tn;function N1(e){if(pg||($_=Math.max(0,$_-e),Z_(e),pg)||(l1(e),pg)||(ym.update(),vm.update(),h1.step(e),pg))return;w1.step(e),D1.step(e),E1.step(e),_1.step(e),y1.step(e),b1.step(e),S1(e),_h.update(e),!_h.kind&&(_h.wait-=e)<=0&&Th(),Y_*=Math.exp(-11*e),dm.position.set($.pos.x,$.pos.y-Y_+X_+Math.sin(Qg*1.9)*.035,$.pos.z),dm.rotation.set(Wg.pitch,Wg.yaw,0),(fg()||am)&&(B_(),w_(),f1(e)),b_(e),Uh(e),ng(e),d1=Math.max(0,d1-e);let t=om?`НАТИСНИ: `:`КЛАЦНИ: `;Q.hint(c_?om?``:`БИЙ!`:z_?v1(z_):qg&&kh(qg.kind)?om?``:`ЗІБРАТИ: ${Ym(qg.kind).replace(`
`,` `)}`:Z.tool===$m&&qg?qg.kind===`ingot`?`ЗАБРАТИ ЗЛИТОК`:`ЗАБРАТИ КУБИК`:L_?`ЗАБРАТИ: ${Ym(T_(L_))}`:I_?.seed&&!Pm(I_)?`${Gu[I_.seed].name} РОСТЕ: ${Math.ceil(60-I_.t)} С`:I_?(I_.kind===`altar`&&w1.state(I_.isle.id)!==`new`||I_.kind===`chest`&&y1.open(I_.chest)?``:t)+({bed:Pm(I_)?`ЗІБРАТИ ВРОЖАЙ`:`ПОСАДИТИ НАСІННЯ`,shopA:`МАГАЗИН ПЛИТОК`,shopB:`МАГАЗИН РЕЧЕЙ`,stand:`ЛАВОЧКА ЇЖІ`,altar:I_.kind===`altar`?w1.hint(I_):``,chest:I_.kind===`chest`?y1.hint(I_):``}[I_.kind]??rp[I_.kind]?.name??``):Z.tool===eh?Ku[Z.hold]?om?``:`КЛАЦНИ, ЩОБ ЛІКУВАТИСЯ`:R_?`ПОСТАВИТИ`:``:qg&&!om?`ПРОДАТИ ${nf[qg.kind].price}$`:d1&&_h.kind?`ПОВІЛЬНО! ТРЕБА ${{shovel:`ЛОПАТА`,pick:`КИРКА`,axe:`СОКИРА`}[nf[_h.kind].tool]}`:``,d1&&!qg&&!I_&&!L_?`#ff6a5a`:`#7dff5a`),X(`cross`).classList.toggle(`on`,!!(c_||qg||I_||L_||R_)),document.body.classList.toggle(`build`,Z.tool===eh),Xg=Math.max(0,Xg-e/u1),Zg=Math.max(0,Zg-e*5);let n=Math.sin((1-Xg)*Math.PI)*+(Xg>0),r=innerWidth/innerHeight<.8?.16:.4;if(sh.position.set(r-n*.1,-.31-Zg*.4+Math.cos(Qg*1.9)*.008+n*.05,-.62-n*.1),sh.rotation.set(-.35-n,-.5,-.12+n*.25),sh.scale.setScalar(.27),uh.visible=dh()&&!!m_&&m_.t<.8,dh()&&(sh.position.set(r+.02,-.3-Zg*.4+Math.cos(Qg*1.9)*.008,-.62),sh.rotation.set(-.3,-.35,.12),m_)){let e=h_(m_.t),t=Math.min(1,m_.t/.14)*Math.min(1,(1-m_.t)/.3),n=Math.sin(e),r=Math.cos(e);k1.set(n*.95,.34,-r*.95).normalize(),O1.set(r,0,n),A1.crossVectors(O1,k1).normalize(),O1.crossVectors(k1,A1),j1.setFromRotationMatrix(M1.makeBasis(O1,k1,A1)),sh.quaternion.slerp(j1,t),sh.position.lerp(k1.set(.02+n*.3,-.27,-.42-r*.12),t),sh.scale.setScalar(.27+t*.1),uh.rotation.y=-e,uh.material.opacity=.55*Math.max(0,1-Math.max(0,m_.t-.45)/.35)*Math.min(1,m_.t/.15)}bh.visible=!!_h.kind&&_h.grow>.6,Sh(),mm.position.copy(dm.position),pm.position.set($.pos.x-11,20+$.pos.y,$.pos.z+9),pm.target.position.set($.pos.x,$.pos.y,$.pos.z),pm.target.updateMatrixWorld();for(let e of[ym,vm])e.lod($.pos,om?Math.min(44,P1.lod):P1.lod);hm.look($.pos,om?Math.min(26,P1.look):P1.look),w1.look(Z.time),h1.look()}var P1=Lu[0],F1=0,I1=()=>lm.setPixelRatio(Math.min(devicePixelRatio,om?1.75:2,P1.dpr)),L1=Ru(e=>{P1=e,I1(),lm.setSize(innerWidth,innerHeight,!1),pm.castShadow=!!e.shade});lm.shadowMap.autoUpdate=!1;var R1=()=>{P1.shade&&F1++%P1.shade===0&&(lm.shadowMap.needsUpdate=!0)};document.addEventListener(`visibilitychange`,()=>L1.rest());function z1(){I1(),lm.setSize(innerWidth,innerHeight,!1),dm.aspect=innerWidth/innerHeight,dm.fov=dm.aspect<1?88:75,dm.updateProjectionMatrix(),Q.all(),ug&&jg(),!cg&&!am&&Hg(!0)}if(Lm(),Z.tool===eh&&!Z.inv[Z.hold]&&(Z.tool=1),qm(Z.hold),!Z.bar.some(Boolean))for(let e of Object.keys(Z.inv))Z.bar.includes(null)&&qm(e);Th(nf[Z.kind]?Z.kind:`stone`),hh(),h1.load(),h1.on=!am;for(let[e,t,n,r=0]of Z.items)if(nf[e]||kh(e)){for(;r<99&&Hu[ym.get(Math.round(+t),Math.round(+r),Math.round(+n))?.kind];)r+=1;jh(e,new B(t,r+Ph+.4*kh(e),n),new B,r)}Hm=!0,addEventListener(`resize`,z1),Hg(!0),z1(),setInterval(()=>{Um(),pg||n1()},8e3),addEventListener(`pagehide`,Um),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Um()});var B1=performance.now(),V1=e=>{let t=(e-B1)/1e3,n=Math.min(.05,t);if(B1=e,!am&&document.visibilityState===`visible`&&L1.frame(Math.min(1,t)),R1(),!am&&fg())for(let e=n;e>0;e-=.02)N1(Math.min(e,.02));lm.render(um,dm),requestAnimationFrame(V1)};requestAnimationFrame(V1),window.__pl={get cut(){return m_},get eye(){return X_},qual:L1,record:n1,get QL(){return P1},shade:R1,last:D1,pick:og,toBar:qm,slotNow:sg,alt:w1,doors:E1,isles:hm,woods:_1,loot:y1,town:b1,CHEST:Sp,HEAL:Ku,heal:Lg,keeps:kh,addItem:jh,INGOT:m1,ISLES:Ld,TABLES:rp,DECOR:J,GROWTREE:90,putDecor:Dm,rise:ap,pics:oh,get treeAt(){return z_},CRAFT:qu,lvOf:Qm,S:Z,mobs:h1,dayOf:Lp,phase:Rp,DAY:180,waveSize:zp,waveCircles:Bp,strike:x_,get mob(){return c_},items:Eh,block:_h,pl:$,look:Wg,step:N1,select:ag,act:S_,aim:B_,sell:Gh,nextBlock:Th,menu:Hg,TOOLS:Iu,KINDS:nf,FAST:rf,SLOW:af,grid:ym,land:vm,HALF:_m,U:1,LU:2,TILE:gm,HAND:$m,ITEM:eh,PLATS:Hu,FOOD:Wu,SEEDS:Gu,use:i_,sow:Mm,harvest:Im,ripe:Pm,save:Um,platPrice:Uu,buy:Fg,eat:Ig,give:Jm,place:O_,pickUp:E_,openWin:Mg,closeWin:Ng,toggleMagnet:Rg,fall:Q_,hurt:e1,buildWorld:Lm,hand:sh,scene:um,get spot(){return R_},get usable(){return I_},get grab(){return L_},get dead(){return pg},get win(){return ug},renderer:lm,camera:dm,press:e=>{Kg=e},get aimed(){return qg},get onBlock(){return Jg},rightTool:Ch},am&&zu(window.__pl);