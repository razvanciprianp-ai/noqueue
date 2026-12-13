/*! NoQueue 3D, written at Hackstage on 13 Dec 2026. Uses three.js r187 (MIT License, Copyright 2010-2025 three.js authors, https://threejs.org) */
(()=>{var hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},au=0,cc=1,ou=2;var Bi=1,lu=2,Ts=3,fi=0,Ge=1,ae=2,Li=0,di=1,Ni=2,hc=3,uc=4,cu=5;var Hi=100,hu=101,uu=102,fu=103,du=104,pu=200,mu=201,gu=202,_u=203,fc=204,dc=205,xu=206,yu=207,vu=208,Mu=209,wu=210,bu=211,Su=212,Eu=213,Tu=214,Ia=0,Ba=1,La=2,hs=3,Na=4,Ha=5,Ua=6,Oa=7,yo=0,Pu=1,Du=2,Tn=0,pc=1,mc=2,gc=3,Rr=4,_c=5,xc=6,yc=7;var vc=300,Ui=301,Ps=302,vo=303,Mo=304,Ei=1e3,Sn=1001,Fa=1002,pe=1003,Ru=1004;var Cr=1005;var ze=1006,wo=1007;var Wn=1008;var Ve=1009,Mc=1010,wc=1011,Ds=1012,bo=1013,xn=1014,ln=1015,yn=1016,So=1017,Eo=1018,Oi=1020,bc=35902,Sc=35899,Ec=1021,Tc=1022,vn=1023,Fn=1026,Xn=1027,To=1028,Po=1029,pi=1030,Do=1031;var Ro=1033,Ir=33776,Br=33777,Lr=33778,Nr=33779,Co=35840,Io=35841,Bo=35842,Lo=35843,No=36196,Ho=37492,Uo=37496,Oo=37488,Fo=37489,Hr=37490,zo=37491,Go=37808,ko=37809,Vo=37810,Wo=37811,Xo=37812,Yo=37813,qo=37814,Zo=37815,Jo=37816,Ko=37817,$o=37818,Qo=37819,jo=37820,Al=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,Ur=36285,rl=36286;var $s=2300,za=2301,Da=2302,Ql=2303,jl=2400,Ac=2401,tc=2402;var Cu=3200;var Or=0,Iu=1,Yn="",de="srgb",Qs="srgb-linear",js="linear",Ct="srgb";var Ra=7680;var Bu=519,Lu=512,Nu=513,Hu=514,Pc=515,Uu=516,Ou=517,Dc=518,Rc=519,Cc=35044;var Ic="300 es",en=2e3,us=2001;function kf(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function Vf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fu(){let n=fs("canvas");return n.style.display="block",n}var ph={},ds=null;function Ar(...n){let A="THREE."+n.shift();ds?ds("log",A,...n):console.log(A,...n)}function zu(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ZA(...n){n=zu(n);let A="THREE."+n.shift();if(ds)ds("warn",A,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(A)):console.warn(A,...n)}}function $A(...n){n=zu(n);let A="THREE."+n.shift();if(ds)ds("error",A,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(A)):console.error(A,...n)}}function qs(...n){let A=n.join(" ");A in ph||(ph[A]=!0,ZA(...n))}function Gu(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}var ku={[Ia]:Ia,[La]:Ua,[Na]:Na,[hs]:Ha,[Ba]:Ba,[Ua]:La,[Oa]:Oa,[Ha]:hs},gn=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){let e=this._listeners;return e===void 0?!1:e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){let e=this._listeners;if(e===void 0)return;let i=e[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){let t=this._listeners;if(t===void 0)return;let e=t[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,ls=Math.PI/180,ps=180/Math.PI;function mi(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]+"-"+Re[A&255]+Re[A>>8&255]+"-"+Re[A>>16&15|64]+Re[A>>24&255]+"-"+Re[t&63|128]+Re[t>>8&255]+"-"+Re[t>>16&255]+Re[t>>24&255]+Re[e&255]+Re[e>>8&255]+Re[e>>16&255]+Re[e>>24&255]).toLowerCase()}function ct(n,A,t){return Math.max(A,Math.min(t,n))}function Bc(n,A){return(n%A+A)%A}function Wf(n,A,t,e,i){return e+(n-A)*(i-e)/(t-A)}function Xf(n,A,t){return n!==A?(t-n)/(A-n):0}function Zs(n,A,t){return(1-t)*n+t*A}function Yf(n,A,t,e){return Zs(n,A,1-Math.exp(-t*e))}function qf(n,A=1){return A-Math.abs(Bc(n,A*2)-A)}function Zf(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*(3-2*n))}function Jf(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*n*(n*(n*6-15)+10))}function Kf(n,A){return n+Math.floor(Math.random()*(A-n+1))}function $f(n,A){return n+Math.random()*(A-n)}function Qf(n){return n*(.5-Math.random())}function jf(n){n!==void 0&&(mh=n);let A=mh+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ad(n){return n*ls}function td(n){return n*ps}function ed(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function id(n,A,t,e,i){let s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),o=s((A+e)/2),c=r((A+e)/2),h=s((A-e)/2),u=r((A-e)/2),f=s((e-A)/2),m=r((e-A)/2);switch(i){case"XYX":n.set(a*c,l*h,l*u,a*o);break;case"YZY":n.set(l*u,a*c,l*h,a*o);break;case"ZXZ":n.set(l*h,l*u,a*c,a*o);break;case"XZX":n.set(a*c,l*m,l*f,a*o);break;case"YXY":n.set(l*f,a*c,l*m,a*o);break;case"ZYZ":n.set(l*m,l*f,a*c,a*o);break;default:ZA("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function al(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nc(n,A){if(A.constructor===Float32Array)return n;let t=al(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hc(n,A){if(A.constructor===Float32Array)return n;let t=al(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var gi={DEG2RAD:ls,RAD2DEG:ps,generateUUID:mi,clamp:ct,euclideanModulo:Bc,mapLinear:Wf,inverseLerp:Xf,lerp:Zs,damp:Yf,pingpong:qf,smoothstep:Zf,smootherstep:Jf,randInt:Kf,randFloat:$f,randFloatSpread:Qf,seededRandom:jf,degToRad:Ad,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:Lc,setQuaternionFromProperEuler:id,normalize:Hc,denormalize:Nc},kc=class kc{constructor(A=0,t=0){this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=ct(this.x,A.x,t.x),this.y=ct(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=ct(this.x,A,t),this.y=ct(this.y,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ct(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(ct(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,r=this.y-A.y;return this.x=s*e-r*i+A.x,this.y=s*i+r*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kc.prototype.isVector2=!0;var TA=kc,me=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,r,a){let l=e[i+0],o=e[i+1],c=e[i+2],h=e[i+3],u=s[r+0],f=s[r+1],m=s[r+2],v=s[r+3];if(h!==v||l!==u||o!==f||c!==m){let p=l*u+o*f+c*m+h*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let d=1-a;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);d=Math.sin(d*_)/E,a=Math.sin(a*_)/E,l=l*d+u*a,o=o*d+f*a,c=c*d+m*a,h=h*d+v*a}else{l=l*d+u*a,o=o*d+f*a,c=c*d+m*a,h=h*d+v*a;let _=1/Math.sqrt(l*l+o*o+c*c+h*h);l*=_,o*=_,c*=_,h*=_}}A[t]=l,A[t+1]=o,A[t+2]=c,A[t+3]=h}static multiplyQuaternionsFlat(A,t,e,i,s,r){let a=e[i],l=e[i+1],o=e[i+2],c=e[i+3],h=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return A[t]=a*m+c*h+l*f-o*u,A[t+1]=l*m+c*u+o*h-a*f,A[t+2]=o*m+c*f+a*u-l*h,A[t+3]=c*m-a*h-l*u-o*f,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,l=Math.sin,o=a(e/2),c=a(i/2),h=a(s/2),u=l(e/2),f=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=u*c*h+o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h-u*f*m;break;case"YXZ":this._x=u*c*h+o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h+u*f*m;break;case"ZXY":this._x=u*c*h-o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h-u*f*m;break;case"ZYX":this._x=u*c*h-o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h+u*f*m;break;case"YZX":this._x=u*c*h+o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h-u*f*m;break;case"XZY":this._x=u*c*h-o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h+u*f*m;break;default:ZA("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10],u=e+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-o)*f,this._z=(r-i)*f}else if(e>a&&e>h){let f=2*Math.sqrt(1+e-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+o)/f}else if(a>h){let f=2*Math.sqrt(1+a-e-h);this._w=(s-o)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-e-a);this._w=(r-i)/f,this._x=(s+o)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<1e-8?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ct(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=t._x,l=t._y,o=t._z,c=t._w;return this._x=e*c+r*a+i*o-s*l,this._y=i*c+r*l+s*a-e*o,this._z=s*c+r*o+e*l-i*a,this._w=r*c-e*a-i*l-s*o,this._onChangeCallback(),this}slerp(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=this.dot(A);a<0&&(e=-e,i=-i,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){let o=Math.acos(a),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+e*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+e*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(A=0,t=0,e=0){this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(gh.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(gh.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,r=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*r,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,r=A.y,a=A.z,l=A.w,o=2*(r*i-a*e),c=2*(a*t-s*i),h=2*(s*e-r*t);return this.x=t+l*o+r*h-a*c,this.y=e+l*c+a*o-s*h,this.z=i+l*h+s*c-r*o,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=ct(this.x,A.x,t.x),this.y=ct(this.y,A.y,t.y),this.z=ct(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=ct(this.x,A,t),this.y=ct(this.y,A,t),this.z=ct(this.z,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ct(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*r-e*l,this.z=e*a-i*r,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return El.copy(this).projectOnVector(A),this.sub(El)}reflect(A){return this.sub(El.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(ct(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var B=Vc,El=new B,gh=new me,Wc=class Wc{constructor(A,t,e,i,s,r,a,l,o){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,l,o)}set(A,t,e,i,s,r,a,l,o){let c=this.elements;return c[0]=A,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=e,c[7]=r,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[3],l=e[6],o=e[1],c=e[4],h=e[7],u=e[2],f=e[5],m=e[8],v=i[0],p=i[3],d=i[6],_=i[1],E=i[4],M=i[7],R=i[2],T=i[5],g=i[8];return s[0]=r*v+a*_+l*R,s[3]=r*p+a*E+l*T,s[6]=r*d+a*M+l*g,s[1]=o*v+c*_+h*R,s[4]=o*p+c*E+h*T,s[7]=o*d+c*M+h*g,s[2]=u*v+f*_+m*R,s[5]=u*p+f*E+m*T,s[8]=u*d+f*M+m*g,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8];return t*r*c-t*a*o-e*s*c+e*a*l+i*s*o-i*r*l}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8],h=c*r-a*o,u=a*l-c*s,f=o*s-r*l,m=t*h+e*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return A[0]=h*v,A[1]=(i*o-c*e)*v,A[2]=(a*e-i*r)*v,A[3]=u*v,A[4]=(c*t-i*l)*v,A[5]=(i*s-a*t)*v,A[6]=f*v,A[7]=(e*l-o*t)*v,A[8]=(r*t-e*s)*v,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(e*l,e*o,-e*(l*r+o*a)+r+A,-i*o,i*l,-i*(-o*r+l*a)+a+t,0,0,1),this}scale(A,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(A,t)),this}rotate(A){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-A)),this}translate(A,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;var st=Wc,Tl=new st,_h=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let n={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ct&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ct&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],e=[.3127,.329];return n.define({[Qs]:{primaries:A,whitePoint:e,transfer:js,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:A,whitePoint:e,transfer:Ct,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),n}var mt=sd();function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,Ga=class{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement=="undefined")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Wi===void 0&&(Wi=fs("canvas")),Wi.width=A.width,Wi.height=A.height;let i=Wi.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),e=Wi}return e.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let t=fs("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(On(t[e]/255)*255):t[e]=On(t[e]);return{data:t,width:A.width,height:A.height}}else return ZA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},rd=0,ms=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=mi(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?A.set(t.displayWidth,t.displayHeight,0):t!==null?A.set(t.width||0,t.height||0,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Pl(i[r].image)):s.push(Pl(i[r]))}else s=Pl(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function Pl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ZA("Texture: Unable to serialize Texture."),{})}var ad=0,Dl=new B,ge=class n extends gn{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=Sn,i=Sn,s=ze,r=Wn,a=vn,l=Ve,o=n.DEFAULT_ANISOTROPY,c=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=mi(),this.name="",this.source=new ms(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new TA(0,0),this.repeat=new TA(1,1),this.center=new TA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let t in A){let e=A[t];if(e===void 0){ZA(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ZA(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&e&&i.isVector2&&e.isVector2||i&&e&&i.isVector3&&e.isVector3||i&&e&&i.isMatrix3&&e.isMatrix3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==vc)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Ei:A.x=A.x-Math.floor(A.x);break;case Sn:A.x=A.x<0?0:1;break;case Fa:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Ei:A.y=A.y-Math.floor(A.y);break;case Sn:A.y=A.y<0?0:1;break;case Fa:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ge.DEFAULT_IMAGE=null;ge.DEFAULT_MAPPING=vc;ge.DEFAULT_ANISOTROPY=1;var Xc=class Xc{constructor(A=0,t=0,e=0,i=1){this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*t+r[4]*e+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*e+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*e+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*e+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let t=Math.sqrt(1-A.w*A.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/t,this.y=A.y/t,this.z=A.z/t),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,l=A.elements,o=l[0],c=l[4],h=l[8],u=l[1],f=l[5],m=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(o+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(o+1)/2,M=(f+1)/2,R=(d+1)/2,T=(c+u)/4,g=(h+v)/4,S=(m+p)/4;return E>M&&E>R?E<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(E),i=T/e,s=g/e):M>R?M<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),e=T/i,s=S/i):R<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),e=g/s,i=S/s),this.set(e,i,s,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-v)/_,this.z=(u-c)/_,this.w=Math.acos((o+f+d-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=ct(this.x,A.x,t.x),this.y=ct(this.y,A.y,t.y),this.z=ct(this.z,A.z,t.z),this.w=ct(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=ct(this.x,A,t),this.y=ct(this.y,A,t),this.z=ct(this.z,A,t),this.w=ct(this.w,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ct(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;var zt=Xc,ka=class extends gn{constructor(A=1,t=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=e.depth,this.scissor=new zt(0,0,A,t),this.scissorTest=!1,this.viewport=new zt(0,0,A,t),this.textures=[];let i=e.count;for(let s=0;s<i;s++)this.textures[s]=new ge({width:A,height:t,depth:e.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(A={}){let t={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=t,this.textures[i].image.depth=e,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,e=A.textures.length;t<e;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},A.textures[t].image);this.textures[t].source=new ms(i)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let t=A.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends ka{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},tr=class extends ge{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends ge{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var xo=class xo{constructor(A,t,e,i,s,r,a,l,o,c,h,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,l,o,c,h,u,f,m,v,p)}set(A,t,e,i,s,r,a,l,o,c,h,u,f,m,v,p){let d=this.elements;return d[0]=A,d[4]=t,d[8]=e,d[12]=i,d[1]=s,d[5]=r,d[9]=a,d[13]=l,d[2]=o,d[6]=c,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return this.determinantAffine()===0?(A.set(1,0,0),t.set(0,1,0),e.set(0,0,1),this):(A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let t=this.elements,e=A.elements,i=1/Xi.setFromMatrixColumn(A,0).length(),s=1/Xi.setFromMatrixColumn(A,1).length(),r=1/Xi.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,r=Math.cos(e),a=Math.sin(e),l=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(A.order==="XYZ"){let u=r*c,f=r*h,m=a*c,v=a*h;t[0]=l*c,t[4]=-l*h,t[8]=o,t[1]=f+m*o,t[5]=u-v*o,t[9]=-a*l,t[2]=v-u*o,t[6]=m+f*o,t[10]=r*l}else if(A.order==="YXZ"){let u=l*c,f=l*h,m=o*c,v=o*h;t[0]=u+v*a,t[4]=m*a-f,t[8]=r*o,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=r*l}else if(A.order==="ZXY"){let u=l*c,f=l*h,m=o*c,v=o*h;t[0]=u-v*a,t[4]=-r*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=v-u*a,t[2]=-r*o,t[6]=a,t[10]=r*l}else if(A.order==="ZYX"){let u=r*c,f=r*h,m=a*c,v=a*h;t[0]=l*c,t[4]=m*o-f,t[8]=u*o+v,t[1]=l*h,t[5]=v*o+u,t[9]=f*o-m,t[2]=-o,t[6]=a*l,t[10]=r*l}else if(A.order==="YZX"){let u=r*l,f=r*o,m=a*l,v=a*o;t[0]=l*c,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-o*c,t[6]=f*h+m,t[10]=u-v*h}else if(A.order==="XZY"){let u=r*l,f=r*o,m=a*l,v=a*o;t[0]=l*c,t[4]=-h,t[8]=o*c,t[1]=u*h+v,t[5]=r*c,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*c,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(od,A,ld)}lookAt(A,t,e){let i=this.elements;return Ze.subVectors(A,t),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Qn.crossVectors(e,Ze),Qn.lengthSq()===0&&(Math.abs(e.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Qn.crossVectors(e,Ze)),Qn.normalize(),Kr.crossVectors(Ze,Qn),i[0]=Qn.x,i[4]=Kr.x,i[8]=Ze.x,i[1]=Qn.y,i[5]=Kr.y,i[9]=Ze.y,i[2]=Qn.z,i[6]=Kr.z,i[10]=Ze.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[4],l=e[8],o=e[12],c=e[1],h=e[5],u=e[9],f=e[13],m=e[2],v=e[6],p=e[10],d=e[14],_=e[3],E=e[7],M=e[11],R=e[15],T=i[0],g=i[4],S=i[8],U=i[12],I=i[1],N=i[5],F=i[9],W=i[13],L=i[2],Y=i[6],j=i[10],J=i[14],pA=i[3],eA=i[7],uA=i[11],fA=i[15];return s[0]=r*T+a*I+l*L+o*pA,s[4]=r*g+a*N+l*Y+o*eA,s[8]=r*S+a*F+l*j+o*uA,s[12]=r*U+a*W+l*J+o*fA,s[1]=c*T+h*I+u*L+f*pA,s[5]=c*g+h*N+u*Y+f*eA,s[9]=c*S+h*F+u*j+f*uA,s[13]=c*U+h*W+u*J+f*fA,s[2]=m*T+v*I+p*L+d*pA,s[6]=m*g+v*N+p*Y+d*eA,s[10]=m*S+v*F+p*j+d*uA,s[14]=m*U+v*W+p*J+d*fA,s[3]=_*T+E*I+M*L+R*pA,s[7]=_*g+E*N+M*Y+R*eA,s[11]=_*S+E*F+M*j+R*uA,s[15]=_*U+E*W+M*J+R*fA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],r=A[1],a=A[5],l=A[9],o=A[13],c=A[2],h=A[6],u=A[10],f=A[14],m=A[3],v=A[7],p=A[11],d=A[15],_=l*f-o*u,E=a*f-o*h,M=a*u-l*h,R=r*f-o*c,T=r*u-l*c,g=r*h-a*c;return t*(v*_-p*E+d*M)-e*(m*_-p*R+d*T)+i*(m*E-v*R+d*g)-s*(m*M-v*T+p*g)}determinantAffine(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[1],r=A[5],a=A[9],l=A[2],o=A[6],c=A[10];return t*(r*c-a*o)-e*(s*c-a*l)+i*(s*o-r*l)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8],h=A[9],u=A[10],f=A[11],m=A[12],v=A[13],p=A[14],d=A[15],_=t*a-e*r,E=t*l-i*r,M=t*o-s*r,R=e*l-i*a,T=e*o-s*a,g=i*o-s*l,S=c*v-h*m,U=c*p-u*m,I=c*d-f*m,N=h*p-u*v,F=h*d-f*v,W=u*d-f*p,L=_*W-E*F+M*N+R*I-T*U+g*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return A[0]=(a*W-l*F+o*N)*Y,A[1]=(i*F-e*W-s*N)*Y,A[2]=(v*g-p*T+d*R)*Y,A[3]=(u*T-h*g-f*R)*Y,A[4]=(l*I-r*W-o*U)*Y,A[5]=(t*W-i*I+s*U)*Y,A[6]=(p*M-m*g-d*E)*Y,A[7]=(c*g-u*M+f*E)*Y,A[8]=(r*F-a*I+o*S)*Y,A[9]=(e*I-t*F-s*S)*Y,A[10]=(m*T-v*M+d*_)*Y,A[11]=(h*M-c*T-f*_)*Y,A[12]=(a*U-r*N-l*S)*Y,A[13]=(t*N-e*U+i*S)*Y,A[14]=(v*E-m*R-p*_)*Y,A[15]=(c*R-h*E+u*_)*Y,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,r=A.x,a=A.y,l=A.z,o=s*r,c=s*a;return this.set(o*r+e,o*a-i*l,o*l+i*a,0,o*a+i*l,c*a+e,c*l-i*r,0,o*l-i*a,c*l+i*r,s*l*l+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,r){return this.set(1,e,s,0,A,1,r,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,o=s+s,c=r+r,h=a+a,u=s*o,f=s*c,m=s*h,v=r*c,p=r*h,d=a*h,_=l*o,E=l*c,M=l*h,R=e.x,T=e.y,g=e.z;return i[0]=(1-(v+d))*R,i[1]=(f+M)*R,i[2]=(m-E)*R,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+d))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(m+E)*g,i[9]=(p-_)*g,i[10]=(1-(u+v))*g,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let s=this.determinantAffine();if(s===0)return e.set(1,1,1),t.identity(),this;let r=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),l=Xi.set(i[8],i[9],i[10]).length();s<0&&(r=-r),dn.copy(this);let o=1/r,c=1/a,h=1/l;return dn.elements[0]*=o,dn.elements[1]*=o,dn.elements[2]*=o,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),e.x=r,e.y=a,e.z=l,this}makePerspective(A,t,e,i,s,r,a=en,l=!1){let o=this.elements,c=2*s/(t-A),h=2*s/(e-i),u=(t+A)/(t-A),f=(e+i)/(e-i),m,v;if(l)m=s/(r-s),v=r*s/(r-s);else if(a===en)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===us)m=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,t,e,i,s,r,a=en,l=!1){let o=this.elements,c=2/(t-A),h=2/(e-i),u=-(t+A)/(t-A),f=-(e+i)/(e-i),m,v;if(l)m=1/(r-s),v=r/(r-s);else if(a===en)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===us)m=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=h,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=m,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}};xo.prototype.isMatrix4=!0;var pt=xo,Xi=new B,dn=new pt,od=new B(0,0,0),ld=new B(1,1,1),Qn=new B,Kr=new B,Ze=new B,yh=new pt,vh=new me,nn=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],l=i[1],o=i[5],c=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ZA("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return yh.makeRotationFromQuaternion(A),this.setFromRotationMatrix(yh,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return vh.setFromEuler(this),this.setFromQuaternion(vh,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},cd=0,Mh=new B,Yi=new me,Bn=new pt,$r=new B,Hs=new B,hd=new B,ud=new me,wh=new B(1,0,0),bh=new B(0,1,0),Sh=new B(0,0,1),Eh={type:"added"},fd={type:"removed"},qi={type:"childadded",child:null},Rl={type:"childremoved",child:null},re=class n extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new B,t=new nn,e=new me,i=new B(1,1,1);function s(){e.setFromEuler(t,!1)}function r(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return Yi.setFromAxisAngle(A,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(A,t){return Yi.setFromAxisAngle(A,t),this.quaternion.premultiply(Yi),this}rotateX(A){return this.rotateOnAxis(wh,A)}rotateY(A){return this.rotateOnAxis(bh,A)}rotateZ(A){return this.rotateOnAxis(Sh,A)}translateOnAxis(A,t){return Mh.copy(A).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(wh,A)}translateY(A){return this.translateOnAxis(bh,A)}translateZ(A){return this.translateOnAxis(Sh,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?$r.copy(A):$r.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Hs,$r,this.up):Bn.lookAt($r,Hs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Yi.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?($A("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Eh),qi.child=A,this.dispatchEvent(qi),qi.child=null):$A("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(fd),Rl.child=A,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Bn.multiply(A.parent.matrixWorld)),A.applyMatrix4(Bn),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Eh),qi.child=A,this.dispatchEvent(qi),qi.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let r=this.children[e].getObjectByProperty(A,t);if(r!==void 0)return r}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,A,hd),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,ud,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let t=A.x,e=A.y,i=A.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*e-s[8]*i,s[13]+=e-s[1]*t-s[5]*e-s[9]*i,s[14]+=i-s[2]*t-s[6]*e-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t,e=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,e)}}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(A)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,c=l.length;o<c;o++){let h=l[o];s(A.shapes,h)}else s(A.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(A.materials,this.material[l]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(A.animations,l))}}if(t){let a=r(A.geometries),l=r(A.materials),o=r(A.textures),c=r(A.images),h=r(A.shapes),u=r(A.skeletons),f=r(A.animations),m=r(A.nodes);a.length>0&&(e.geometries=a),l.length>0&&(e.materials=l),o.length>0&&(e.textures=o),c.length>0&&(e.images=c),h.length>0&&(e.shapes=h),u.length>0&&(e.skeletons=u),f.length>0&&(e.animations=f),m.length>0&&(e.nodes=m)}return e.object=i,e;function r(a){let l=[];for(let o in a){let c=a[o];delete c.metadata,l.push(c)}return l}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};re.DEFAULT_UP=new B(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends re{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,o=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(o&&A.hand){r=!0;for(let v of A.hand.values()){let p=t.getJointPose(v,e),d=this._getHandJoint(o,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,m=.005;o.inputState.pinching&&u>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!o.inputState.pinching&&u<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else l!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new Rt;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Cl(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var jA=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=de){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(A,t,e,i=mt.workingColorSpace){return this.r=A,this.g=t,this.b=e,mt.colorSpaceToWorking(this,i),this}setHSL(A,t,e,i=mt.workingColorSpace){if(A=Bc(A,1),t=ct(t,0,1),e=ct(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,r=2*e-s;this.r=Cl(r,s,A+1/3),this.g=Cl(r,s,A),this.b=Cl(r,s,A-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(A,t=de){function e(s){s!==void 0&&parseFloat(s)<1&&ZA("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ZA("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);ZA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=de){let e=Vu[A.toLowerCase()];return e!==void 0?this.setHex(e,t):ZA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=On(A.r),this.g=On(A.g),this.b=On(A.b),this}copyLinearToSRGB(A){return this.r=cs(A.r),this.g=cs(A.g),this.b=cs(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=de){return mt.workingToColorSpace(Ce.copy(this),A),Math.round(ct(Ce.r*255,0,255))*65536+Math.round(ct(Ce.g*255,0,255))*256+Math.round(ct(Ce.b*255,0,255))}getHexString(A=de){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=mt.workingColorSpace){mt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,i=Ce.g,s=Ce.b,r=Math.max(e,i,s),a=Math.min(e,i,s),l,o,c=(a+r)/2;if(a===r)l=0,o=0;else{let h=r-a;switch(o=c<=.5?h/(r+a):h/(2-r-a),r){case e:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-e)/h+2;break;case s:l=(e-i)/h+4;break}l/=6}return A.h=l,A.s=o,A.l=c,A}getRGB(A,t=mt.workingColorSpace){return mt.workingToColorSpace(Ce.copy(this),t),A.r=Ce.r,A.g=Ce.g,A.b=Ce.b,A}getStyle(A=de){mt.workingToColorSpace(Ce.copy(this),A);let t=Ce.r,e=Ce.g,i=Ce.b;return A!==de?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(jn),this.setHSL(jn.h+A,jn.s+t,jn.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(jn),A.getHSL(Qr);let e=Zs(jn.h,Qr.h,t),i=Zs(jn.s,Qr.s,t),s=Zs(jn.l,Qr.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new jA;jA.NAMES=Vu;var er=class extends re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pn=new B,Ln=new B,Il=new B,Nn=new B,Zi=new B,Ji=new B,Th=new B,Bl=new B,Ll=new B,Nl=new B,Hl=new zt,Ul=new zt,Ol=new zt,bn=class n{constructor(A=new B,t=new B,e=new B){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),pn.subVectors(A,t),i.cross(pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){pn.subVectors(i,t),Ln.subVectors(e,t),Il.subVectors(A,t);let r=pn.dot(pn),a=pn.dot(Ln),l=pn.dot(Il),o=Ln.dot(Ln),c=Ln.dot(Il),h=r*o-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(o*l-a*c)*u,m=(r*c-a*l)*u;return s.set(1-f-m,m,f)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(A,t,e,i,s,r,a,l){return this.getBarycoord(A,t,e,i,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Nn.x),l.addScaledVector(r,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(A,t,e,i,s,r){return Hl.setScalar(0),Ul.setScalar(0),Ol.setScalar(0),Hl.fromBufferAttribute(A,t),Ul.fromBufferAttribute(A,e),Ol.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(Hl,s.x),r.addScaledVector(Ul,s.y),r.addScaledVector(Ol,s.z),r}static isFrontFacing(A,t,e,i){return pn.subVectors(e,t),Ln.subVectors(A,t),pn.cross(Ln).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return pn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),pn.cross(Ln).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,r,a;Zi.subVectors(i,e),Ji.subVectors(s,e),Bl.subVectors(A,e);let l=Zi.dot(Bl),o=Ji.dot(Bl);if(l<=0&&o<=0)return t.copy(e);Ll.subVectors(A,i);let c=Zi.dot(Ll),h=Ji.dot(Ll);if(c>=0&&h<=c)return t.copy(i);let u=l*h-c*o;if(u<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(e).addScaledVector(Zi,r);Nl.subVectors(A,s);let f=Zi.dot(Nl),m=Ji.dot(Nl);if(m>=0&&f<=m)return t.copy(s);let v=f*o-l*m;if(v<=0&&o>=0&&m<=0)return a=o/(o-m),t.copy(e).addScaledVector(Ji,a);let p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return Th.subVectors(s,i),a=(h-c)/(h-c+(f-m)),t.copy(i).addScaledVector(Th,a);let d=1/(p+v+u);return r=v*d,a=u*d,t.copy(e).addScaledVector(Zi,r).addScaledVector(Ji,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},sn=class{constructor(A=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(mn.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(mn.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=mn.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,mn):mn.fromBufferAttribute(s,r),mn.applyMatrix4(A.matrixWorld),this.expandByPoint(mn);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),jr.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)),jr.applyMatrix4(A.matrixWorld),this.union(jr)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,mn),mn.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Us),Aa.subVectors(this.max,Us),Ki.subVectors(A.a,Us),$i.subVectors(A.b,Us),Qi.subVectors(A.c,Us),Ai.subVectors($i,Ki),ti.subVectors(Qi,$i),Mi.subVectors(Ki,Qi);let t=[0,-Ai.z,Ai.y,0,-ti.z,ti.y,0,-Mi.z,Mi.y,Ai.z,0,-Ai.x,ti.z,0,-ti.x,Mi.z,0,-Mi.x,-Ai.y,Ai.x,0,-ti.y,ti.x,0,-Mi.y,Mi.x,0];return!Fl(t,Ki,$i,Qi,Aa)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Ki,$i,Qi,Aa))?!1:(ta.crossVectors(Ai,ti),t=[ta.x,ta.y,ta.z],Fl(t,Ki,$i,Qi,Aa))}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,mn).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(mn).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Hn),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},Hn=[new B,new B,new B,new B,new B,new B,new B,new B],mn=new B,jr=new sn,Ki=new B,$i=new B,Qi=new B,Ai=new B,ti=new B,Mi=new B,Us=new B,Aa=new B,ta=new B,wi=new B;function Fl(n,A,t,e,i){for(let s=0,r=n.length-3;s<=r;s+=3){wi.fromArray(n,s);let a=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=A.dot(wi),o=t.dot(wi),c=e.dot(wi);if(Math.max(-Math.max(l,o,c),Math.min(l,o,c))>a)return!1}return!0}var Qt=new B,ea=new TA,pd=0,ve=class extends gn{constructor(A,t,e=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=Cc,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=A!==void 0?al(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(A),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):Nc(A,this.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):Hc(A,this.array)}};var nr=class extends ve{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var ir=class extends ve{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var JA=class extends ve{constructor(A,t,e){super(new Float32Array(A),t,e)}},md=new sn,Os=new B,zl=new B,En=class{constructor(A=new B,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):md.setFromPoints(A).getCenter(e);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Os.subVectors(A,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(Os,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(zl.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Os.copy(A.center).add(zl)),this.expandByPoint(Os.copy(A.center).sub(zl))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},gd=0,tn=new pt,Gl=new re,ji=new B,Je=new sn,Fs=new sn,fe=new B,Bt=class n extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(kf(A)?ir:nr)(A,1):this.index=A,this}setIndirect(A,t=0){return this.indirect=A,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new st().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return tn.makeRotationFromQuaternion(A),this.applyMatrix4(tn),this}rotateX(A){return tn.makeRotationX(A),this.applyMatrix4(tn),this}rotateY(A){return tn.makeRotationY(A),this.applyMatrix4(tn),this}rotateZ(A){return tn.makeRotationZ(A),this.applyMatrix4(tn),this}translate(A,t,e){return tn.makeTranslation(A,t,e),this.applyMatrix4(tn),this}scale(A,t,e){return tn.makeScale(A,t,e),this.applyMatrix4(tn),this}lookAt(A){return Gl.lookAt(A),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];e.push(r.x,r.y,r.z||0)}this.setAttribute("position",new JA(e,3))}else{let e=Math.min(A.length,t.count);for(let i=0;i<e;i++){let s=A[i];t.setXYZ(i,s.x,s.y,s.z||0)}A.length>t.count&&ZA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){$A("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$A('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){$A("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(A){let e=this.boundingSphere.center;if(Je.setFromBufferAttribute(A),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(fe.addVectors(Je.min,Fs.min),Je.expandByPoint(fe),fe.addVectors(Je.max,Fs.max),Je.expandByPoint(fe)):(Je.expandByPoint(Fs.min),Je.expandByPoint(Fs.max))}Je.getCenter(e);let i=0;for(let s=0,r=A.count;s<r;s++)fe.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(fe));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],l=this.morphTargetsRelative;for(let o=0,c=a.count;o<c;o++)fe.fromBufferAttribute(a,o),l&&(ji.fromBufferAttribute(A,o),fe.add(ji)),i=Math.max(i,e.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$A('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$A("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==e.count)&&(r=new ve(new Float32Array(4*e.count),4),this.setAttribute("tangent",r));let a=[],l=[],o=new Uint8Array(e.count);for(let U=0;U<e.count;U++)a[U]=new B,l[U]=new B;let c=new B,h=new B,u=new B,f=new TA,m=new TA,v=new TA,p=new B,d=new B;function _(U,I,N){o[U]=o[I]=o[N]=1,c.fromBufferAttribute(e,U),h.fromBufferAttribute(e,I),u.fromBufferAttribute(e,N),f.fromBufferAttribute(s,U),m.fromBufferAttribute(s,I),v.fromBufferAttribute(s,N),h.sub(c),u.sub(c),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),a[U].add(p),a[I].add(p),a[N].add(p),l[U].add(d),l[I].add(d),l[N].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:A.count}]);for(let U=0,I=E.length;U<I;++U){let N=E[U],F=N.start,W=N.count;for(let L=F,Y=F+W;L<Y;L+=3)_(A.getX(L+0),A.getX(L+1),A.getX(L+2))}let M=new B,R=new B,T=new B,g=new B;function S(U){T.fromBufferAttribute(i,U),g.copy(T);let I=a[U];M.copy(I),M.sub(T.multiplyScalar(T.dot(I))).normalize(),R.crossVectors(g,I);let F=R.dot(l[U])<0?-1:1;r.setXYZW(U,M.x,M.y,M.z,F)}for(let U=0,I=e.count;U<I;++U)o[U]&&S(U);this._transformed=!0}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==t.count)e=new ve(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let u=0,f=e.count;u<f;u++)e.setXYZ(u,0,0,0);let i=new B,s=new B,r=new B,a=new B,l=new B,o=new B,c=new B,h=new B;if(A)for(let u=0,f=A.count;u<f;u+=3){let m=A.getX(u+0),v=A.getX(u+1),p=A.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(e,m),l.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),a.add(c),l.add(c),o.add(c),e.setXYZ(m,a.x,a.y,a.z),e.setXYZ(v,l.x,l.y,l.z),e.setXYZ(p,o.x,o.y,o.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),e.setXYZ(u+0,c.x,c.y,c.z),e.setXYZ(u+1,c.x,c.y,c.z),e.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)fe.fromBufferAttribute(A,t),fe.normalize(),A.setXYZ(t,fe.x,fe.y,fe.z)}toNonIndexed(){function A(a,l){let o=a.array,c=a.itemSize,h=a.normalized,u=new o.constructor(l.length*c),f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*c;for(let d=0;d<c;d++)u[m++]=o[f++]}return new ve(u,c,h)}if(this.index===null)return ZA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let a in i){let l=i[a],o=A(l,e);t.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let c=0,h=o.length;c<h;c++){let u=o[c],f=A(u,e);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(A[o]=l[o]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let l in e){let o=e[l];A.data.attributes[l]=o.toJSON(A.data)}let i={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],c=[];for(let h=0,u=o.length;h<u;h++){let f=o[h];c.push(f.toJSON(A.data))}c.length>0&&(i[l]=c,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere=a.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone());let i=A.attributes;for(let o in i){let c=i[o];this.setAttribute(o,c.clone(t))}let s=A.morphAttributes;for(let o in s){let c=[],h=s[o];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let o=0,c=r.length;o<c;o++){let h=r[o];this.addGroup(h.start,h.count,h.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=A.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(A,t){this.isInterleavedBuffer=!0,this.array=A,this.stride=t,this.count=A!==void 0?A.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,t,e){A*=this.stride,e*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=t.array[e+i];return this}set(A,t=0){return this.array.set(A,t),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Ph(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[t]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Ph(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let e={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}};function Ph(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=mi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ue=new B,sr=class n{constructor(A,t,e,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=t,this.offset=e,this.normalized=i,this._normalizationScale=A!==void 0?al(A.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let t=0,e=this.data.count;t<e;t++)Ue.fromBufferAttribute(this,t),Ue.applyMatrix4(A),this.setXYZ(t,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)Ue.fromBufferAttribute(this,t),Ue.applyNormalMatrix(A),this.setXYZ(t,Ue.x,Ue.y,Ue.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)Ue.fromBufferAttribute(this,t),Ue.transformDirection(A),this.setXYZ(t,Ue.x,Ue.y,Ue.z);return this}getComponent(A,t){let e=this.array[A*this.data.stride+this.offset+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[A*this.data.stride+this.offset+t]=e,this}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset]=t,this}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+1]=t,this}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+2]=t,this}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+3]=t,this}getX(A){let t=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(A){let t=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(A){let t=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(A){let t=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(A,t,e){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.data.array[A+0]=t,this.data.array[A+1]=e,this}setXYZ(A,t,e,i){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){Ar("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new n(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){Ar("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):Nc(A,this.data.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):Hc(A,this.data.array)}},kl=new B,_d=new B,xd=new st,Oe=class{constructor(A=new B(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=kl.subVectors(e,t).cross(_d.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t,e=!0){let i=A.delta(kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/s;return e===!0&&(r<0||r>1)?null:t.copy(A.start).addScaledVector(i,r)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||xd.getNormalMatrix(A),i=this.coplanarPoint(kl).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},yd=0,rn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=di,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jA(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){ZA(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ZA(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector2&&e&&e.isVector2||i&&i.isEuler&&e&&e.isEuler||i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(e.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(e.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(t){let s=i(A.textures),r=i(A.images);s.length>0&&(e.textures=s),r.length>0&&(e.images=r)}return e}fromJSON(A,t){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new jA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(e=>new Oe().fromJSON(e))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=t[A.map]||null),A.matcap!==void 0&&(this.matcap=t[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=t[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=t[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=t[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let e=A.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new TA().fromArray(e)}return A.displacementMap!==void 0&&(this.displacementMap=t[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=t[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=t[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=t[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=t[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=t[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=t[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=t[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=t[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=t[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=t[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new TA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=t[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=t[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=t[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=t[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=t[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},Ti=class extends rn{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},As,zs=new B,ts=new B,es=new B,ns=new TA,Gs=new TA,Wu=new pt,na=new B,ks=new B,ia=new B,Dh=new TA,Vl=new TA,Rh=new TA,xs=class extends re{constructor(A=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new Wa(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new sr(e,3,0,!1)),As.setAttribute("uv",new sr(e,2,3,!1))}this.geometry=As,this.material=A,this.center=new TA(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,t){A.camera===null&&$A('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),Wu.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);let e=this.material.rotation,i,s;e!==0&&(s=Math.cos(e),i=Math.sin(e));let r=this.center;sa(na.set(-.5,-.5,0),es,r,ts,i,s),sa(ks.set(.5,-.5,0),es,r,ts,i,s),sa(ia.set(.5,.5,0),es,r,ts,i,s),Dh.set(0,0),Vl.set(1,0),Rh.set(1,1);let a=A.ray.intersectTriangle(na,ks,ia,!1,zs);if(a===null&&(sa(ks.set(-.5,.5,0),es,r,ts,i,s),Vl.set(0,1),a=A.ray.intersectTriangle(na,ia,ks,!1,zs),a===null))return;let l=A.ray.origin.distanceTo(zs);l<A.near||l>A.far||t.push({distance:l,point:zs.clone(),uv:bn.getInterpolation(zs,na,ks,ia,Dh,Vl,Rh,new TA),face:null,object:this})}copy(A,t){return super.copy(A,t),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}toJSON(A){let t=super.toJSON(A);return t.object.center=this.center.toArray(),t}};function sa(n,A,t,e,i,s){ns.subVectors(n,t).addScalar(.5).multiply(e),i!==void 0?(Gs.x=s*ns.x-i*ns.y,Gs.y=i*ns.x+s*ns.y):Gs.copy(ns),n.copy(A),n.x+=Gs.x,n.y+=Gs.y,n.applyMatrix4(Wu)}var Un=new B,Wl=new B,ra=new B,aa=new B,zn=class{constructor(A=new B,t=new B(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Un)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=Un.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){Wl.copy(A).add(t).multiplyScalar(.5),ra.copy(t).sub(A).normalize(),aa.copy(this.origin).sub(Wl);let s=A.distanceTo(t)*.5,r=-this.direction.dot(ra),a=aa.dot(this.direction),l=-aa.dot(ra),o=aa.lengthSq(),c=Math.abs(1-r*r),h,u,f,m;if(c>0)if(h=r*l-a,u=r*a-l,m=s*c,h>=0)if(u>=-m)if(u<=m){let v=1/c;h*=v,u*=v,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+o}else u=s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;else u=-s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;else u<=-m?(h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+o):u<=m?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+o):(h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+o);else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;return e&&e.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Wl).addScaledVector(ra,u),f}intersectSphere(A,t){if(A.radius<0)return null;Un.subVectors(A.center,this.origin);let e=Un.dot(this.direction),i=Un.dot(Un)-e*e,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=e-r,l=e+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,r,a,l,o=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return o>=0?(e=(A.min.x-u.x)*o,i=(A.max.x-u.x)*o):(e=(A.max.x-u.x)*o,i=(A.min.x-u.x)*o),c>=0?(s=(A.min.y-u.y)*c,r=(A.max.y-u.y)*c):(s=(A.max.y-u.y)*c,r=(A.min.y-u.y)*c),e>r||s>i||((s>e||isNaN(e))&&(e=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(A.min.z-u.z)*h,l=(A.max.z-u.z)*h):(a=(A.max.z-u.z)*h,l=(A.min.z-u.z)*h),e>l||a>i)||((a>e||e!==e)&&(e=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,Un)!==null}intersectTriangle(A,t,e,i,s){let r=this.origin,a=this.direction,l=a.x,o=a.y,c=a.z,h=A.x-r.x,u=A.y-r.y,f=A.z-r.z,m=t.x-r.x,v=t.y-r.y,p=t.z-r.z,d=e.x-r.x,_=e.y-r.y,E=e.z-r.z,M=Math.abs(l),R=Math.abs(o),T=Math.abs(c),g,S,U,I,N,F,W,L,Y,j,J,pA;if(M>=R&&M>=T?(U=l,F=h,Y=m,pA=d,l>=0?(g=o,S=c,I=u,N=f,W=v,L=p,j=_,J=E):(g=c,S=o,I=f,N=u,W=p,L=v,j=E,J=_)):R>=T?(U=o,F=u,Y=v,pA=_,o>=0?(g=c,S=l,I=f,N=h,W=p,L=m,j=E,J=d):(g=l,S=c,I=h,N=f,W=m,L=p,j=d,J=E)):(U=c,F=f,Y=p,pA=E,c>=0?(g=l,S=o,I=h,N=u,W=m,L=v,j=d,J=_):(g=o,S=l,I=u,N=h,W=v,L=m,j=_,J=d)),U===0)return null;let eA=g/U,uA=S/U,fA=1/U,OA=I-eA*F,KA=N-uA*F,sA=W-eA*Y,CA=L-uA*Y,HA=j-eA*pA,XA=J-uA*pA,DA=HA*CA-XA*sA,rt=OA*XA-KA*HA,Lt=sA*KA-CA*OA;if(i){if(DA<0||rt<0||Lt<0)return null}else if((DA<0||rt<0||Lt<0)&&(DA>0||rt>0||Lt>0))return null;let WA=DA+rt+Lt;if(WA===0)return null;let dt=fA*(DA*F+rt*Y+Lt*pA);return(WA>0?dt<0:dt>0)?null:this.at(dt/WA,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class extends rn{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Ch=new pt,bi=new zn,oa=new En,Ih=new B,la=new B,ca=new B,ha=new B,Xl=new B,ua=new B,Bh=new B,fa=new B,lt=class extends re{constructor(A=new Bt,t=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,t){let e=this.geometry,i=e.attributes.position,s=e.morphAttributes.position,r=e.morphTargetsRelative;t.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(s&&a){ua.set(0,0,0);for(let l=0,o=s.length;l<o;l++){let c=a[l],h=s[l];c!==0&&(Xl.fromBufferAttribute(h,A),r?ua.addScaledVector(Xl,c):ua.addScaledVector(Xl.sub(t),c))}t.add(ua)}return t}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere),oa.applyMatrix4(s),bi.copy(A.ray).recast(A.near),!(oa.containsPoint(bi.origin)===!1&&(bi.intersectSphere(oa,Ih)===null||bi.origin.distanceToSquared(Ih)>(A.far-A.near)**2))&&(Ch.copy(s).invert(),bi.copy(A.ray).applyMatrix4(Ch),!(e.boundingBox!==null&&bi.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,bi)))}_computeIntersections(A,t,e){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,o=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){let p=u[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=E;M<R;M+=3){let T=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);i=da(this,d,A,e,o,c,h,T,g,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,d=v;p<d;p+=3){let _=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);i=da(this,r,A,e,o,c,h,_,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){let p=u[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,R=E;M<R;M+=3){let T=M,g=M+1,S=M+2;i=da(this,d,A,e,o,c,h,T,g,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,d=v;p<d;p+=3){let _=p,E=p+1,M=p+2;i=da(this,r,A,e,o,c,h,_,E,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function vd(n,A,t,e,i,s,r,a){let l;if(A.side===Ge?l=e.intersectTriangle(r,s,i,!0,a):l=e.intersectTriangle(i,s,r,A.side===fi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(fa);return o<t.near||o>t.far?null:{distance:o,point:fa.clone(),object:n}}function da(n,A,t,e,i,s,r,a,l,o){n.getVertexPosition(a,la),n.getVertexPosition(l,ca),n.getVertexPosition(o,ha);let c=vd(n,A,t,e,la,ca,ha,Bh);if(c){let h=new B;bn.getBarycoord(Bh,la,ca,ha,h),i&&(c.uv=bn.getInterpolatedAttribute(i,a,l,o,h,new TA)),s&&(c.uv1=bn.getInterpolatedAttribute(s,a,l,o,h,new TA)),r&&(c.normal=bn.getInterpolatedAttribute(r,a,l,o,h,new B),c.normal.dot(e.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:o,normal:new B,materialIndex:0};bn.getNormal(la,ca,ha,u.normal),c.face=u,c.barycoord=h}return c}var rr=class extends ge{constructor(A=null,t=1,e=1,i,s,r,a,l,o=pe,c=pe,h,u){super(null,r,a,l,o,c,i,s,h,u),this.isDataTexture=!0,this.image={data:A,width:t,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends ve{constructor(A,t,e,i=1){super(A,t,e),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},is=new pt,Lh=new pt,pa=[],Nh=new sn,Md=new pt,Vs=new lt,Ws=new En,an=class extends lt{constructor(A,t,e){super(A,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(e*16),16),this.instanceColor=null,this.morphTexture=null,this.count=e,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<e;i++)this.setMatrixAt(i,Md)}computeBoundingBox(){let A=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,is),Nh.copy(A.boundingBox).applyMatrix4(is),this.boundingBox.union(Nh)}computeBoundingSphere(){let A=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,is),Ws.copy(A.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Ws)}copy(A,t){return super.copy(A,t),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,t){return t.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,t){let e=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e.length+1,r=A*s+1;for(let a=0;a<e.length;a++)e[a]=i[r+a]}raycast(A,t){let e=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(e),A.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,is),Lh.multiplyMatrices(e,is),Vs.matrixWorld=Lh,Vs.raycast(A,pa);for(let r=0,a=pa.length;r<a;r++){let l=pa[r];l.instanceId=s,l.object=this,t.push(l)}pa.length=0}}setColorAt(A,t){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,t){return t.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,t){let e=t.morphTargetInfluences,i=e.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(i*this.count),i,this.count,To,ln));let s=this.morphTexture.source.data.data,r=0;for(let o=0;o<e.length;o++)r+=e[o];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*A;return s[l]=a,s.set(e,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Si=new En,wd=new TA(.5,.5),ma=new B,ni=class{constructor(A=new Oe,t=new Oe,e=new Oe,i=new Oe,s=new Oe,r=new Oe){this.planes=[A,t,e,i,s,r]}set(A,t,e,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(t),a[2].copy(e),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=en,e=!1){let i=this.planes,s=A.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],v=s[9],p=s[10],d=s[11],_=s[12],E=s[13],M=s[14],R=s[15];if(i[0].setComponents(o-r,f-c,d-m,R-_).normalize(),i[1].setComponents(o+r,f+c,d+m,R+_).normalize(),i[2].setComponents(o+a,f+h,d+v,R+E).normalize(),i[3].setComponents(o-a,f-h,d-v,R-E).normalize(),e)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(o-l,f-u,d-p,R-M).normalize();else if(i[4].setComponents(o-l,f-u,d-p,R-M).normalize(),t===en)i[5].setComponents(o+l,f+u,d+p,R+M).normalize();else if(t===us)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Si.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(A){Si.center.set(0,0,0);let t=wd.distanceTo(A.center);return Si.radius=.7071067811865476+t,Si.applyMatrix4(A.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(ma.x=i.normal.x>0?A.max.x:A.min.x,ma.y=i.normal.y>0?A.max.y:A.min.y,ma.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hh=new pt,Xa=class n{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(A){let t=A.cameras,e=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Hh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e[i]===void 0&&(e[i]=new ni),e[i].setFromProjectionMatrix(Hh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsObject(A))return!0;return!1}intersectsSprite(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSphere(A))return!0;return!1}intersectsBox(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsBox(A))return!0;return!1}containsPoint(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let t=this._frustums,e=A._frustums;for(let i=0;i<A._count;i++)t[i]===void 0&&(t[i]=new ni),t[i].copy(e[i]);return this._count=A._count,this}clone(){return new n().copy(this)}};var ii=class extends rn{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Ya=new B,qa=new B,Uh=new pt,Xs=new zn,ga=new En,Yl=new B,Oh=new B,Za=class extends re{constructor(A=new Bt,t=new ii){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[0];for(let i=1,s=t.count;i<s;i++)Ya.fromBufferAttribute(t,i-1),qa.fromBufferAttribute(t,i),e[i]=e[i-1],e[i]+=Ya.distanceTo(qa);A.setAttribute("lineDistance",new JA(e,1))}else ZA("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere),ga.applyMatrix4(i),ga.radius+=s,A.ray.intersectsSphere(ga)===!1)return;Uh.copy(i).invert(),Xs.copy(A.ray).applyMatrix4(Uh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,o=this.isLineSegments?2:1,c=e.index,u=e.attributes.position;if(c!==null){let f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=o){let d=c.getX(v),_=c.getX(v+1),E=_a(this,A,Xs,l,d,_,v);E&&t.push(E)}if(this.isLineLoop){let v=c.getX(m-1),p=c.getX(f),d=_a(this,A,Xs,l,v,p,m-1);d&&t.push(d)}}else{let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,p=m-1;v<p;v+=o){let d=_a(this,A,Xs,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=_a(this,A,Xs,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _a(n,A,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ya.fromBufferAttribute(a,i),qa.fromBufferAttribute(a,s),t.distanceSqToSegment(Ya,qa,Yl,Oh)>e)return;Yl.applyMatrix4(n.matrixWorld);let o=A.ray.origin.distanceTo(Yl);if(!(o<A.near||o>A.far))return{distance:o,point:Oh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Fh=new B,zh=new B,Pi=class extends Za{constructor(A,t){super(A,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[];for(let i=0,s=t.count;i<s;i+=2)Fh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,i+1),e[i]=i===0?0:e[i-1],e[i+1]=e[i]+Fh.distanceTo(zh);A.setAttribute("lineDistance",new JA(e,1))}else ZA("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Di=class extends rn{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Gh=new pt,ec=new zn,xa=new En,ya=new B,ys=class extends re{constructor(A=new Bt,t=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),xa.copy(e.boundingSphere),xa.applyMatrix4(i),xa.radius+=s,A.ray.intersectsSphere(xa)===!1)return;Gh.copy(i).invert(),ec.copy(A.ray).applyMatrix4(Gh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,o=e.index,h=e.attributes.position;if(o!==null){let u=Math.max(0,r.start),f=Math.min(o.count,r.start+r.count);for(let m=u,v=f;m<v;m++){let p=o.getX(m);ya.fromBufferAttribute(h,p),kh(ya,p,l,i,A,t,this)}}else{let u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,v=f;m<v;m++)ya.fromBufferAttribute(h,m),kh(ya,m,l,i,A,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function kh(n,A,t,e,i,s,r){let a=ec.distanceSqToPoint(n);if(a<t){let l=new B;ec.closestPointToPoint(n,l),l.applyMatrix4(e);let o=i.ray.origin.distanceTo(l);if(o<i.near||o>i.far)return;s.push({distance:o,distanceToRay:Math.sqrt(a),point:l,index:A,face:null,faceIndex:null,barycoord:null,object:r})}}var or=class extends ge{constructor(A=[],t=Ui,e,i,s,r,a,l,o,c){super(A,t,e,i,s,r,a,l,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},si=class extends ge{constructor(A,t,e,i,s,r,a,l,o){super(A,t,e,i,s,r,a,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends ge{constructor(A,t,e=xn,i,s,r,a=pe,l=pe,o,c=Fn,h=1){if(c!==Fn&&c!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:A,height:t,depth:h};super(u,i,s,r,a,l,c,e,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new ms(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return t.compareFunction=this.compareFunction,t}},lr=class extends Gn{constructor(A,t=xn,e=Ui,i,s,r=pe,a=pe,l,o=Fn){let c={width:A,height:A,depth:1},h=[c,c,c,c,c,c];super(A,A,t,e,i,s,r,a,l,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},cr=class extends ge{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},$e=class n extends Bt{constructor(A=1,t=1,e=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],o=[],c=[],h=[],u=0,f=0;m("z","y","x",-1,-1,e,t,A,r,s,0),m("z","y","x",1,-1,e,t,-A,r,s,1),m("x","z","y",1,1,A,e,t,i,r,2),m("x","z","y",1,-1,A,e,-t,i,r,3),m("x","y","z",1,-1,A,t,e,i,s,4),m("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(l),this.setAttribute("position",new JA(o,3)),this.setAttribute("normal",new JA(c,3)),this.setAttribute("uv",new JA(h,2));function m(v,p,d,_,E,M,R,T,g,S,U){let I=M/g,N=R/S,F=M/2,W=R/2,L=T/2,Y=g+1,j=S+1,J=0,pA=0,eA=new B;for(let uA=0;uA<j;uA++){let fA=uA*N-W;for(let OA=0;OA<Y;OA++){let KA=OA*I-F;eA[v]=KA*_,eA[p]=fA*E,eA[d]=L,o.push(eA.x,eA.y,eA.z),eA[v]=0,eA[p]=0,eA[d]=T>0?1:-1,c.push(eA.x,eA.y,eA.z),h.push(OA/g),h.push(1-uA/S),J+=1}}for(let uA=0;uA<S;uA++)for(let fA=0;fA<g;fA++){let OA=u+fA+Y*uA,KA=u+fA+Y*(uA+1),sA=u+(fA+1)+Y*(uA+1),CA=u+(fA+1)+Y*uA;l.push(OA,KA,CA),l.push(KA,sA,CA),pA+=6}a.addGroup(f,pA,U),f+=pA,u+=J}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}},Ri=class n extends Bt{constructor(A=1,t=1,e=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:A,height:t,capSegments:e,radialSegments:i,heightSegments:s},t=Math.max(0,t),e=Math.max(1,Math.floor(e)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],l=[],o=[],c=t/2,h=Math.PI/2*A,u=t,f=2*h+u,m=e*2+s,v=i+1,p=new B,d=new B;for(let _=0;_<=m;_++){let E=0,M=0,R=0,T=0;if(_<=e){let U=_/e,I=U*Math.PI/2;M=-c-A*Math.cos(I),R=A*Math.sin(I),T=-A*Math.cos(I),E=U*h}else if(_<=e+s){let U=(_-e)/s;M=-c+U*t,R=A,T=0,E=h+U*u}else{let U=(_-e-s)/e,I=U*Math.PI/2;M=c+A*Math.sin(I),R=A*Math.cos(I),T=A*Math.sin(I),E=h+u+U*h}let g=Math.max(0,Math.min(1,E/f)),S=0;_===0?S=.5/i:_===m&&(S=-.5/i);for(let U=0;U<=i;U++){let I=U/i,N=I*Math.PI*2,F=Math.sin(N),W=Math.cos(N);d.x=-R*W,d.y=M,d.z=R*F,a.push(d.x,d.y,d.z),p.set(-R*W,T,R*F),p.normalize(),l.push(p.x,p.y,p.z),o.push(I+S,g)}if(_>0){let U=(_-1)*v;for(let I=0;I<i;I++){let N=U+I,F=U+I+1,W=_*v+I,L=_*v+I+1;r.push(N,F,W),r.push(F,L,W)}}}this.setIndex(r),this.setAttribute("position",new JA(a,3)),this.setAttribute("normal",new JA(l,3)),this.setAttribute("uv",new JA(o,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.height,A.capSegments,A.radialSegments,A.heightSegments)}},hr=class n extends Bt{constructor(A=1,t=32,e=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:t,thetaStart:e,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],l=[],o=new B,c=new TA;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let f=e+h/t*i;o.x=A*Math.cos(f),o.y=A*Math.sin(f),r.push(o.x,o.y,o.z),a.push(0,0,1),c.x=(r[u]/A+1)/2,c.y=(r[u+1]/A+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new JA(r,3)),this.setAttribute("normal",new JA(a,3)),this.setAttribute("uv",new JA(l,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.segments,A.thetaStart,A.thetaLength)}},Ie=class n extends Bt{constructor(A=1,t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let o=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],m=0,v=[],p=e/2,d=0;_(),r===!1&&(A>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new JA(h,3)),this.setAttribute("normal",new JA(u,3)),this.setAttribute("uv",new JA(f,2));function _(){let M=new B,R=new B,T=0,g=(t-A)/e;for(let S=0;S<=s;S++){let U=[],I=S/s,N=I*(t-A)+A;for(let F=0;F<=i;F++){let W=F/i,L=W*l+a,Y=Math.sin(L),j=Math.cos(L);R.x=N*Y,R.y=-I*e+p,R.z=N*j,h.push(R.x,R.y,R.z),M.set(Y,g,j).normalize(),u.push(M.x,M.y,M.z),f.push(W,1-I),U.push(m++)}v.push(U)}for(let S=0;S<i;S++)for(let U=0;U<s;U++){let I=v[U][S],N=v[U+1][S],F=v[U+1][S+1],W=v[U][S+1];(A>0||U!==0)&&(c.push(I,N,W),T+=3),(t>0||U!==s-1)&&(c.push(N,F,W),T+=3)}o.addGroup(d,T,0),d+=T}function E(M){let R=m,T=new TA,g=new B,S=0,U=M===!0?A:t,I=M===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*I,0),u.push(0,I,0),f.push(.5,.5),m++;let N=m;for(let F=0;F<=i;F++){let L=F/i*l+a,Y=Math.cos(L),j=Math.sin(L);g.x=U*j,g.y=p*I,g.z=U*Y,h.push(g.x,g.y,g.z),u.push(0,I,0),T.x=Y*.5+.5,T.y=j*.5*I+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){let W=R+F,L=N+F;M===!0?c.push(L,L+1,W):c.push(L+1,L,W),S+=3}o.addGroup(d,S,M===!0?1:2),d+=S}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},vs=class n extends Ie{constructor(A=1,t=1,e=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,A,t,e,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:A,height:t,radialSegments:e,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(A){return new n(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Ja=class n extends Bt{constructor(A=[],t=[],e=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:t,radius:e,detail:i};let s=[],r=[];a(i),o(e),c(),this.setAttribute("position",new JA(s,3)),this.setAttribute("normal",new JA(s.slice(),3)),this.setAttribute("uv",new JA(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new B,M=new B,R=new B;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],M),f(t[T+2],R),l(E,M,R,_)}function l(_,E,M,R){let T=R+1,g=[];for(let S=0;S<=T;S++){g[S]=[];let U=_.clone().lerp(M,S/T),I=E.clone().lerp(M,S/T),N=T-S;for(let F=0;F<=N;F++)F===0&&S===T?g[S][F]=U:g[S][F]=U.clone().lerp(I,F/N)}for(let S=0;S<T;S++)for(let U=0;U<2*(T-S)-1;U++){let I=Math.floor(U/2);U%2===0?(u(g[S][I+1]),u(g[S+1][I]),u(g[S][I])):(u(g[S][I+1]),u(g[S+1][I+1]),u(g[S+1][I]))}}function o(_){let E=new B;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(_),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function c(){let _=new B;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];let M=p(_)/2/Math.PI+.5,R=d(_)/Math.PI+.5;r.push(M,1-R)}m(),h()}function h(){for(let _=0;_<r.length;_+=6){let E=r[_+0],M=r[_+2],R=r[_+4],T=Math.max(E,M,R),g=Math.min(E,M,R);T>.9&&g<.1&&(E<.2&&(r[_+0]+=1),M<.2&&(r[_+2]+=1),R<.2&&(r[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=A[M+0],E.y=A[M+1],E.z=A[M+2]}function m(){let _=new B,E=new B,M=new B,R=new B,T=new TA,g=new TA,S=new TA;for(let U=0,I=0;U<s.length;U+=9,I+=6){_.set(s[U+0],s[U+1],s[U+2]),E.set(s[U+3],s[U+4],s[U+5]),M.set(s[U+6],s[U+7],s[U+8]),T.set(r[I+0],r[I+1]),g.set(r[I+2],r[I+3]),S.set(r[I+4],r[I+5]),R.copy(_).add(E).add(M).divideScalar(3);let N=p(R);v(T,I+0,_,N),v(g,I+2,E,N),v(S,I+4,M,N)}}function v(_,E,M,R){R<0&&_.x===1&&(r[E]=_.x-1),M.x===0&&M.z===0&&(r[E]=R/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.vertices,A.indices,A.radius,A.detail)}};var va=new B,Ma=new B,ql=new B,wa=new bn,ur=class extends Bt{constructor(A=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:A,thresholdAngle:t},A!==null){let i=Math.pow(10,4),s=Math.cos(ls*t),r=A.getIndex(),a=A.getAttribute("position"),l=r?r.count:a.count,o=[0,0,0],c=["a","b","c"],h=new Array(3),u=new Map,f=[];for(let m=0;m<l;m+=3){r?(o[0]=r.getX(m),o[1]=r.getX(m+1),o[2]=r.getX(m+2)):(o[0]=m,o[1]=m+1,o[2]=m+2);let{a:v,b:p,c:d}=wa;if(v.fromBufferAttribute(a,o[0]),p.fromBufferAttribute(a,o[1]),d.fromBufferAttribute(a,o[2]),wa.getNormal(ql),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let E=(_+1)%3,M=h[_],R=h[E],T=wa[c[_]],g=wa[c[E]],S=`${M}_${R}`,U=`${R}_${M}`,I=u.get(U);I?(ql.dot(I.normal)<=s&&(f.push(T.x,T.y,T.z),f.push(g.x,g.y,g.z)),u.set(U,null)):u.has(S)||u.set(S,{index0:o[_],index1:o[E],normal:ql.clone()})}}for(let m of u.values())if(m){let{index0:v,index1:p}=m;va.fromBufferAttribute(a,v),Ma.fromBufferAttribute(a,p),f.push(va.x,va.y,va.z),f.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new JA(f,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}},Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ZA("Curve: .getPoint() not implemented.")}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=A;r++)e=this.getPoint(r/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){let e=this.getLengths(),i=0,s=e.length,r;t?r=t:r=A*e[s-1];let a=0,l=s-1,o;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),o=e[i]-r,o<0)a=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,e[i]===r)return i/(s-1);let c=e[i],u=e[i+1]-c,f=(r-c)/u;return(i+f)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new TA:new B);return l.copy(a).sub(r).normalize(),l}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t=!1){let e=new B,i=[],s=[],r=[],a=new B,l=new pt;for(let f=0;f<=A;f++){let m=f/A;i[f]=this.getTangentAt(m,new B)}s[0]=new B,r[0]=new B;let o=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=o&&(o=c,e.set(1,0,0)),h<=o&&(o=h,e.set(0,1,0)),u<=o&&e.set(0,0,1),a.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=A;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ct(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[A]),-1,1));f/=A,i[0].dot(a.crossVectors(s[0],s[A]))>0&&(f=-f);for(let m=1;m<=A;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Qe{constructor(A=0,t=0,e=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=e,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(A,t=new TA){let e=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+A*s,l=this.aX+this.xRadius*Math.cos(a),o=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=o-this.aY;l=u*c-f*h+this.aX,o=u*h+f*c+this.aY}return e.set(l,o)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Ka=class extends fr{constructor(A,t,e,i,s,r){super(A,t,e,e,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let n=0,A=0,t=0,e=0;function i(s,r,a,l){n=s,A=a,t=-3*s+3*r-2*a-l,e=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,o){i(r,a,o*(a-s),o*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,o,c,h){let u=(r-s)/o-(a-s)/(o+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+h)+(l-a)/h;u*=c,f*=c,i(r,a,u,f)},calc:function(s){let r=s*s,a=r*s;return n+A*s+t*r+e*a}}}var Vh=new B,Wh=new B,Zl=new Uc,Jl=new Uc,Kl=new Uc,$a=class extends Qe{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new B){let e=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*A,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let o,c;this.closed||a>0?o=i[(a-1)%s]:(Wh.subVectors(i[0],i[1]).add(i[0]),o=Wh);let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(Vh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(c),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Zl.initNonuniformCatmullRom(o.x,h.x,u.x,c.x,m,v,p),Jl.initNonuniformCatmullRom(o.y,h.y,u.y,c.y,m,v,p),Kl.initNonuniformCatmullRom(o.z,h.z,u.z,c.z,m,v,p)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(o.x,h.x,u.x,c.x,this.tension),Jl.initCatmullRom(o.y,h.y,u.y,c.y,this.tension),Kl.initCatmullRom(o.z,h.z,u.z,c.z,this.tension));return e.set(Zl.calc(l),Jl.calc(l),Kl.calc(l)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new B().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Xh(n,A,t,e,i){let s=(e-A)*.5,r=(i-t)*.5,a=n*n,l=n*a;return(2*t-2*e+s+r)*l+(-3*t+3*e-2*s-r)*a+s*n+t}function bd(n,A){let t=1-n;return t*t*A}function Sd(n,A){return 2*(1-n)*n*A}function Ed(n,A){return n*n*A}function Js(n,A,t,e){return bd(n,A)+Sd(n,t)+Ed(n,e)}function Td(n,A){let t=1-n;return t*t*t*A}function Pd(n,A){let t=1-n;return 3*t*t*n*A}function Dd(n,A){return 3*(1-n)*n*n*A}function Rd(n,A){return n*n*n*A}function Ks(n,A,t,e,i){return Td(n,A)+Pd(n,t)+Dd(n,e)+Rd(n,i)}var Qa=class extends Qe{constructor(A=new TA,t=new TA,e=new TA,i=new TA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new TA){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Ks(A,i.x,s.x,r.x,a.x),Ks(A,i.y,s.y,r.y,a.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},ja=class extends Qe{constructor(A=new B,t=new B,e=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new B){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Ks(A,i.x,s.x,r.x,a.x),Ks(A,i.y,s.y,r.y,a.y),Ks(A,i.z,s.z,r.z,a.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ao=class extends Qe{constructor(A=new TA,t=new TA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new TA){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new TA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},kn=class extends Qe{constructor(A=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new B){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},to=class extends Qe{constructor(A=new TA,t=new TA,e=new TA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new TA){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(Js(A,i.x,s.x,r.x),Js(A,i.y,s.y,r.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ms=class extends Qe{constructor(A=new B,t=new B,e=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new B){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(Js(A,i.x,s.x,r.x),Js(A,i.y,s.y,r.y),Js(A,i.z,s.z,r.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},eo=class extends Qe{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new TA){let e=t,i=this.points,s=(i.length-1)*A,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],o=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return e.set(Xh(a,l.x,o.x,c.x,h.x),Xh(a,l.y,o.y,c.y,h.y)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new TA().fromArray(i))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:$a,CubicBezierCurve:Qa,CubicBezierCurve3:ja,EllipseCurve:fr,LineCurve:Ao,LineCurve3:kn,QuadraticBezierCurve:to,QuadraticBezierCurve3:Ms,SplineCurve:eo}),dr=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(t)){let e=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[e](t,A))}return this}getPoint(A,t){let e=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=e){let r=i[s]-e,a=this.curves[s],l=a.getLength(),o=l===0?0:1-r/l;return a.getPointAt(o,t)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],t=0;for(let e=0,i=this.curves.length;e<i;e++)t+=this.curves[e].getLength(),A.push(t);return this.cacheLengths=A,A}getSpacedPoints(A=40){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return this.autoClose&&t.push(t[0]),t}getPoints(A=12){let t=[],e;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?A*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?A*r.points.length:A,l=r.getPoints(a);for(let o=0;o<l.length;o++){let c=l[o];e&&e.equals(c)||(t.push(c),e=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(A){super.copy(A),this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let t=0,e=this.curves.length;t<e;t++){let i=this.curves[t];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(new Yh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}};function Cd(n,A,t=2){let e=A&&A.length,i=e?A[0]*t:n.length,s=Xu(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,l,o;if(e&&(s=Hd(n,A,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let u=t;u<i;u+=t){let f=n[u],m=n[u+1];f<a&&(a=f),m<l&&(l=m),f>c&&(c=f),m>h&&(h=m)}o=Math.max(c-a,h-l),o=o!==0?32767/o:0}return pr(s,r,t,a,l,o,0),r}function Xu(n,A,t,e,i){let s;if(i===qd(n,A,t,e)>0)for(let r=A;r<t;r+=e)s=qh(r/e|0,n[r],n[r+1],s);else for(let r=t-e;r>=A;r-=e)s=qh(r/e|0,n[r],n[r+1],s);return s&&ws(s,s.next)&&(gr(s),s=s.next),s}function Ci(n,A){if(!n)return n;A||(A=n);let t=n,e;do if(e=!1,!t.steiner&&(ws(t,t.next)||Gt(t.prev,t,t.next)===0)){if(gr(t),t=A=t.prev,t===t.next)break;e=!0}else t=t.next;while(e||t!==A);return A}function pr(n,A,t,e,i,s,r){if(!n)return;!r&&s&&Gd(n,e,i,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,o=n.next;if(s?Bd(n,e,i,s):Id(n)){A.push(l.i,n.i,o.i),gr(n),n=o.next,a=o.next;continue}if(n=o,n===a){r?r===1?(n=Ld(Ci(n),A),pr(n,A,t,e,i,s,2)):r===2&&Nd(n,A,t,e,i,s):pr(Ci(n),A,t,e,i,s,1);break}}}function Id(n){let A=n.prev,t=n,e=n.next;if(Gt(A,t,e)>=0)return!1;let i=A.x,s=t.x,r=e.x,a=A.y,l=t.y,o=e.y,c=Math.min(i,s,r),h=Math.min(a,l,o),u=Math.max(i,s,r),f=Math.max(a,l,o),m=e.next;for(;m!==A;){if(m.x>=c&&m.x<=u&&m.y>=h&&m.y<=f&&Ys(i,a,s,l,r,o,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bd(n,A,t,e){let i=n.prev,s=n,r=n.next;if(Gt(i,s,r)>=0)return!1;let a=i.x,l=s.x,o=r.x,c=i.y,h=s.y,u=r.y,f=Math.min(a,l,o),m=Math.min(c,h,u),v=Math.max(a,l,o),p=Math.max(c,h,u),d=nc(f,m,A,t,e),_=nc(v,p,A,t,e),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=d&&M&&M.z<=_;){if(E.x>=f&&E.x<=v&&E.y>=m&&E.y<=p&&E!==i&&E!==r&&Ys(a,c,l,h,o,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==i&&M!==r&&Ys(a,c,l,h,o,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=d;){if(E.x>=f&&E.x<=v&&E.y>=m&&E.y<=p&&E!==i&&E!==r&&Ys(a,c,l,h,o,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==i&&M!==r&&Ys(a,c,l,h,o,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ld(n,A){let t=n;do{let e=t.prev,i=t.next.next;!ws(e,i)&&qu(e,t,t.next,i)&&mr(e,i)&&mr(i,e)&&(A.push(e.i,t.i,i.i),gr(t),gr(t.next),t=n=i),t=t.next}while(t!==n);return Ci(t)}function Nd(n,A,t,e,i,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Wd(r,a)){let l=Zu(r,a);r=Ci(r,r.next),l=Ci(l,l.next),pr(r,A,t,e,i,s,0),pr(l,A,t,e,i,s,0);return}a=a.next}r=r.next}while(r!==n)}function Hd(n,A,t,e){let i=[];for(let s=0,r=A.length;s<r;s++){let a=A[s]*e,l=s<r-1?A[s+1]*e:n.length,o=Xu(n,a,l,e,!1);o===o.next&&(o.steiner=!0),i.push(Vd(o))}i.sort(Ud);for(let s=0;s<i.length;s++)t=Od(i[s],t);return t}function Ud(n,A){let t=n.x-A.x;if(t===0&&(t=n.y-A.y,t===0)){let e=(n.next.y-n.y)/(n.next.x-n.x),i=(A.next.y-A.y)/(A.next.x-A.x);t=e-i}return t}function Od(n,A){let t=Fd(n,A);if(!t)return A;let e=Zu(t,n);return Ci(e,e.next),Ci(t,t.next)}function Fd(n,A){let t=A,e=n.x,i=n.y,s=-1/0,r;if(ws(n,t))return t;do{if(ws(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=e&&h>s&&(s=h,r=t.x<t.next.x?t:t.next,h===e))return r}t=t.next}while(t!==A);if(!r)return null;let a=r,l=r.x,o=r.y,c=1/0;t=r;do{if(e>=t.x&&t.x>=l&&e!==t.x&&Yu(i<o?e:s,i,l,o,i<o?s:e,i,t.x,t.y)){let h=Math.abs(i-t.y)/(e-t.x);mr(t,n)&&(h<c||h===c&&(t.x>r.x||t.x===r.x&&zd(r,t)))&&(r=t,c=h)}t=t.next}while(t!==a);return r}function zd(n,A){return Gt(n.prev,n,A.prev)<0&&Gt(A.next,n,n.next)<0}function Gd(n,A,t,e){let i=n;do i.z===0&&(i.z=nc(i.x,i.y,A,t,e)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,kd(i)}function kd(n){let A,t=1;do{let e=n,i;n=null;let s=null;for(A=0;e;){A++;let r=e,a=0;for(let o=0;o<t&&(a++,r=r.nextZ,!!r);o++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||e.z<=r.z)?(i=e,e=e.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;e=r}s.nextZ=null,t*=2}while(A>1);return n}function nc(n,A,t,e,i){return n=(n-t)*i|0,A=(A-e)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,n|A<<1}function Vd(n){let A=n,t=n;do(A.x<t.x||A.x===t.x&&A.y<t.y)&&(t=A),A=A.next;while(A!==n);return t}function Yu(n,A,t,e,i,s,r,a){return(i-r)*(A-a)>=(n-r)*(s-a)&&(n-r)*(e-a)>=(t-r)*(A-a)&&(t-r)*(s-a)>=(i-r)*(e-a)}function Ys(n,A,t,e,i,s,r,a){return!(n===r&&A===a)&&Yu(n,A,t,e,i,s,r,a)}function Wd(n,A){return n.next.i!==A.i&&n.prev.i!==A.i&&!Xd(n,A)&&(mr(n,A)&&mr(A,n)&&Yd(n,A)&&(Gt(n.prev,n,A.prev)||Gt(n,A.prev,A))||ws(n,A)&&Gt(n.prev,n,n.next)>0&&Gt(A.prev,A,A.next)>0)}function Gt(n,A,t){return(A.y-n.y)*(t.x-A.x)-(A.x-n.x)*(t.y-A.y)}function ws(n,A){return n.x===A.x&&n.y===A.y}function qu(n,A,t,e){let i=Sa(Gt(n,A,t)),s=Sa(Gt(n,A,e)),r=Sa(Gt(t,e,n)),a=Sa(Gt(t,e,A));return!!(i!==s&&r!==a||i===0&&ba(n,t,A)||s===0&&ba(n,e,A)||r===0&&ba(t,n,e)||a===0&&ba(t,A,e))}function ba(n,A,t){return A.x<=Math.max(n.x,t.x)&&A.x>=Math.min(n.x,t.x)&&A.y<=Math.max(n.y,t.y)&&A.y>=Math.min(n.y,t.y)}function Sa(n){return n>0?1:n<0?-1:0}function Xd(n,A){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==A.i&&t.next.i!==A.i&&qu(t,t.next,n,A))return!0;t=t.next}while(t!==n);return!1}function mr(n,A){return Gt(n.prev,n,n.next)<0?Gt(n,A,n.next)>=0&&Gt(n,n.prev,A)>=0:Gt(n,A,n.prev)<0||Gt(n,n.next,A)<0}function Yd(n,A){let t=n,e=!1,i=(n.x+A.x)/2,s=(n.y+A.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(e=!e),t=t.next;while(t!==n);return e}function Zu(n,A){let t=ic(n.i,n.x,n.y),e=ic(A.i,A.x,A.y),i=n.next,s=A.prev;return n.next=A,A.prev=n,t.next=i,i.prev=t,e.next=t,t.prev=e,s.next=e,e.prev=s,e}function qh(n,A,t,e){let i=ic(n,A,t);return e?(i.next=e.next,i.prev=e,e.next.prev=i,e.next=i):(i.prev=i,i.next=i),i}function gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ic(n,A,t){return{i:n,x:A,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qd(n,A,t,e){let i=0;for(let s=A,r=t-e;s<t;s+=e)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var sc=class{static triangulate(A,t,e=2){return Cd(A,t,e)}},Vn=class n{static area(A){let t=A.length,e=0;for(let i=t-1,s=0;s<t;i=s++)e+=A[i].x*A[s].y-A[s].x*A[i].y;return e*.5}static isClockWise(A){return n.area(A)<0}static triangulateShape(A,t){let e=[],i=[],s=[];Zh(A),Jh(e,A);let r=A.length;t.forEach(Zh);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Jh(e,t[l]);let a=sc.triangulate(e,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Zh(n){let A=n.length;A>2&&n[A-1].equals(n[0])&&n.pop()}function Jh(n,A){for(let t=0;t<A.length;t++)n.push(A[t].x),n.push(A[t].y)}var bs=class n extends Ja{constructor(A=1,t=0){let e=(1+Math.sqrt(5))/2,i=[-1,e,0,1,e,0,-1,-e,0,1,-e,0,0,-1,e,0,1,e,0,-1,-e,0,1,-e,e,0,-1,e,0,1,-e,0,-1,-e,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,t),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:t}}static fromJSON(A){return new n(A.radius,A.detail)}};var ri=class n extends Bt{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,r=t/2,a=Math.floor(e),l=Math.floor(i),o=a+1,c=l+1,h=A/a,u=t/l,f=[],m=[],v=[],p=[];for(let d=0;d<c;d++){let _=d*u-r;for(let E=0;E<o;E++){let M=E*h-s;m.push(M,-_,0),v.push(0,0,1),p.push(E/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let E=_+o*d,M=_+o*(d+1),R=_+1+o*(d+1),T=_+1+o*d;f.push(E,M,T),f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new JA(m,3)),this.setAttribute("normal",new JA(v,3)),this.setAttribute("uv",new JA(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},Ii=class n extends Bt{constructor(A=.5,t=1,e=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:t,thetaSegments:e,phiSegments:i,thetaStart:s,thetaLength:r},e=Math.max(3,e),i=Math.max(1,i);let a=[],l=[],o=[],c=[],h=A,u=(t-A)/i,f=new B,m=new TA;for(let v=0;v<=i;v++){for(let p=0;p<=e;p++){let d=s+p/e*r;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),o.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}h+=u}for(let v=0;v<i;v++){let p=v*(e+1);for(let d=0;d<e;d++){let _=d+p,E=_,M=_+e+1,R=_+e+2,T=_+1;a.push(E,M,T),a.push(M,R,T)}}this.setIndex(a),this.setAttribute("position",new JA(l,3)),this.setAttribute("normal",new JA(o,3)),this.setAttribute("uv",new JA(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}};var ke=class n extends Bt{constructor(A=1,t=32,e=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:t,heightSegments:e,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),e=Math.max(2,Math.floor(e));let l=Math.min(r+a,Math.PI),o=0,c=[],h=new B,u=new B,f=[],m=[],v=[],p=[];for(let d=0;d<=e;d++){let _=[],E=d/e,M=r+E*a,R=A*Math.cos(M),T=Math.sqrt(A*A-R*R),g=0;d===0&&r===0?g=.5/t:d===e&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let U=S/t,I=i+U*s;h.x=-T*Math.cos(I),h.y=R,h.z=T*Math.sin(I),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(U+g,1-E),_.push(o++)}c.push(_)}for(let d=0;d<e;d++)for(let _=0;_<t;_++){let E=c[d][_+1],M=c[d][_],R=c[d+1][_],T=c[d+1][_+1];(d!==0||r>0)&&f.push(E,M,T),(d!==e-1||l<Math.PI)&&f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new JA(m,3)),this.setAttribute("normal",new JA(v,3)),this.setAttribute("uv",new JA(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var _r=class n extends Bt{constructor(A=1,t=.4,e=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:t,radialSegments:e,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},e=Math.floor(e),i=Math.floor(i);let l=[],o=[],c=[],h=[],u=new B,f=new B,m=new B;for(let v=0;v<=e;v++){let p=r+v/e*a;for(let d=0;d<=i;d++){let _=d/i*s;f.x=(A+t*Math.cos(p))*Math.cos(_),f.y=(A+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),u.x=A*Math.cos(_),u.y=A*Math.sin(_),m.subVectors(f,u).normalize(),c.push(m.x,m.y,m.z),h.push(d/i),h.push(v/e)}}for(let v=1;v<=e;v++)for(let p=1;p<=i;p++){let d=(i+1)*v+p-1,_=(i+1)*(v-1)+p-1,E=(i+1)*(v-1)+p,M=(i+1)*v+p;l.push(d,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new JA(o,3)),this.setAttribute("normal",new JA(c,3)),this.setAttribute("uv",new JA(h,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc,A.thetaStart,A.thetaLength)}};var xr=class extends Bt{constructor(A=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:A},A!==null){let t=[],e=new Set,i=new B,s=new B;if(A.index!==null){let r=A.attributes.position,a=A.index,l=A.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let o=0,c=l.length;o<c;++o){let h=l[o],u=h.start,f=h.count;for(let m=u,v=u+f;m<v;m+=3)for(let p=0;p<3;p++){let d=a.getX(m+p),_=a.getX(m+(p+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,_),Kh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=A.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let o=0;o<3;o++){let c=3*a+o,h=3*a+(o+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,h),Kh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new JA(t,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}};function Kh(n,A,t){let e=`${n.x},${n.y},${n.z}-${A.x},${A.y},${A.z}`,i=`${A.x},${A.y},${A.z}-${n.x},${n.y},${n.z}`;return t.has(e)===!0||t.has(i)===!0?!1:(t.add(e),t.add(i),!0)}function Fi(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];if($h(i))i.isRenderTargetTexture?(ZA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone();else if(Array.isArray(i))if($h(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();A[t][e]=s}else A[t][e]=i.slice();else A[t][e]=i}}return A}function Be(n){let A={};for(let t=0;t<n.length;t++){let e=Fi(n[t]);for(let i in e)A[i]=e[i]}return A}function $h(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zd(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function Oc(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mt.workingColorSpace}var Ju={clone:Fi,merge:Be},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends rn{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Fi(A.uniforms),this.uniformsGroups=Zd(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}fromJSON(A,t){if(super.fromJSON(A,t),A.uniforms!==void 0)for(let e in A.uniforms){let i=A.uniforms[e];switch(this.uniforms[e]={},i.type){case"t":this.uniforms[e].value=t[i.value]||null;break;case"c":this.uniforms[e].value=new jA().setHex(i.value);break;case"v2":this.uniforms[e].value=new TA().fromArray(i.value);break;case"v3":this.uniforms[e].value=new B().fromArray(i.value);break;case"v4":this.uniforms[e].value=new zt().fromArray(i.value);break;case"m3":this.uniforms[e].value=new st().fromArray(i.value);break;case"m4":this.uniforms[e].value=new pt().fromArray(i.value);break;default:this.uniforms[e].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let e in A.extensions)this.extensions[e]=A.extensions[e];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},no=class extends on{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends rn{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}};var jt=class extends rn{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},io=class extends rn{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},so=class extends rn{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function ss(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function Ea(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ai=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let r;t:{n:if(!(A<i)){for(let a=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===a)break;if(s=i,i=t[++e],A<i)break A}r=t.length;break t}if(!(A>=s)){let a=t[1];A<a&&(e=2,s=a);for(let l=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===l)break;if(i=s,s=t[--e-1],A>=s)break A}r=e,e=0;break t}break e}for(;e<r;){let a=e+r>>>1;A<t[a]?r=a:e=a+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)t[r]=e[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends ai{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ac:s=A,a=2*t-e;break;case tc:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=A,a=e}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:r=A,l=2*e-t;break;case tc:r=1,l=e+i[1]-i[0];break;default:r=A-1,l=t}let o=(e-t)*.5,c=this.valueSize;this._weightPrev=o/(t-a),this._weightNext=o/(l-e),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(e-t)/(i-t),v=m*m,p=v*m,d=-u*p+2*u*v-u*m,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let R=0;R!==a;++R)s[R]=d*r[c+R]+_*r[o+R]+E*r[l+R]+M*r[h+R];return s}},ao=class extends ai{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=(e-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[o+u]*h+r[l+u]*c;return s}},oo=class extends ai{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},lo=class extends ai{interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(e-t)/(i-t),v=1-m;for(let p=0;p!==a;++p)s[p]=r[o+p]*v+r[l+p]*m;return s}let u=a*2,f=A-1;for(let m=0;m!==a;++m){let v=r[o+m],p=r[l+m],d=f*u+m*2,_=h[d],E=h[d+1],M=A*u+m*2,R=c[M],T=c[M+1],g=Qd(e,t,_,R,i);s[m]=Ku(g,v,E,T,p)}return s}};function Ku(n,A,t,e,i){let s=1-n;return s*s*s*A+3*s*s*n*t+3*s*n*n*e+n*n*n*i}function $d(n,A,t,e,i){let s=1-n;return 3*s*s*(t-A)+6*s*n*(e-t)+3*n*n*(i-e)}function Qd(n,A,t,e,i){let s=(n-A)/(i-A);for(let r=0;r<8;r++){let a=Ku(s,A,t,e,i)-n;if(Math.abs(a)<1e-10)break;let l=$d(s,A,t,e,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var je=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=ss(t,this.TimeBufferType),this.values=ss(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:ss(A.times,Array),values:ss(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i),Ea(A.settings)&&(e.settings={inTangents:ss(A.settings.inTangents,Array),outTangents:ss(A.settings.outTangents,Array)})}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new oo(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new ao(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ro(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let t=new lo(this.times,this.values,this.getValueSize(),A);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(A){let t;switch(A){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case Ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return ZA("KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A;Ea(this.settings)&&(Qh(this.settings.inTangents,A),Qh(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A;Ea(this.settings)&&(jh(this.settings.inTangents,A),jh(this.settings.outTangents,A))}return this}trim(A,t){let e=this.times,i=e.length,s=0,r=i-1;for(;s!==i&&e[s]<A;)++s;for(;r!==-1&&e[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=e.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($A("KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&($A("KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let l=e[a];if(typeof l=="number"&&isNaN(l)){$A("KeyframeTrack: Time is not a valid number.",this,a,l),A=!1;break}if(r!==null&&r>l){$A("KeyframeTrack: Out of order keys.",this,a,l,r),A=!1;break}r=l}if(i!==void 0&&Vf(i))for(let a=0,l=i.length;a!==l;++a){let o=i[a];if(isNaN(o)){$A("KeyframeTrack: Value is not a valid number.",this,a,o),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===Da,s=A.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=A[a],c=A[a+1];if(o!==c&&(a!==1||o!==A[0]))if(i)l=!0;else{let h=a*e,u=h-e,f=h+e;for(let m=0;m!==e;++m){let v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==r){A[r]=A[a];let h=a*e,u=r*e;for(let f=0;f!==e;++f)t[u+f]=t[h+f]}++r}}if(s>0){A[r]=A[s];for(let a=s*e,l=r*e,o=0;o!==e;++o)t[l+o]=t[a+o];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=t.slice(0,r*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,Ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qh(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]+=A}function jh(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]*=A}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=za;var oi=class extends je{constructor(A,t,e){super(A,t,e)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=$s;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends je{constructor(A,t,e,i){super(A,t,e,i)}};co.prototype.ValueTypeName="color";var ho=class extends je{constructor(A,t,e,i){super(A,t,e,i)}};ho.prototype.ValueTypeName="number";var uo=class extends ai{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(e-t)/(i-t),o=A*a;for(let c=o+a;o!==c;o+=4)me.slerpFlat(s,0,r,o-a,r,o,l);return s}},yr=class extends je{constructor(A,t,e,i){super(A,t,e,i)}InterpolantFactoryMethodLinear(A){return new uo(this.times,this.values,this.getValueSize(),A)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends je{constructor(A,t,e){super(A,t,e)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=$s;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends je{constructor(A,t,e,i){super(A,t,e,i)}};fo.prototype.ValueTypeName="vector";var Ca={enabled:!1,files:{},add:function(n,A){this.enabled!==!1&&(Au(n)||(this.files[n]=A))},get:function(n){if(this.enabled!==!1&&!Au(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Au(n){try{let A=n.slice(n.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var po=class{constructor(A,t,e){let i=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return o.push(c,h),this},this.removeHandler=function(c){let h=o.indexOf(c);return h!==-1&&o.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=o.length;h<u;h+=2){let f=o[h],m=o[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new po,Ss=class{constructor(A){this.manager=A!==void 0?A:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=new WeakMap,mo=class extends Ss{constructor(A){super(A)}load(A,t,e,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,r=Ca.get(`image:${A}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(A),setTimeout(function(){t&&t(r),s.manager.itemEnd(A)},0);else{let h=rs.get(r);h===void 0&&(h=[],rs.set(r,h)),h.push({onLoad:t,onError:i})}return r}let a=fs("img");function l(){c(),t&&t(this);let h=rs.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}rs.delete(this),s.manager.itemEnd(A)}function o(h){c(),i&&i(h),Ca.remove(`image:${A}`);let u=rs.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(h)}rs.delete(this),s.manager.itemError(A),s.manager.itemEnd(A)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",o,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",o,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ca.add(`image:${A}`,a),s.manager.itemStart(A),a.fetchPriority=this.priority,a.src=A,a}};var vr=class extends Ss{constructor(A){super(A)}load(A,t,e,i){let s=new ge,r=new mo(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(A,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},e,i),s}},Mr=class extends re{static registerNode(A){this.prototype._lightNode=A}constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new jA(A),this.intensity=t}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wr=class extends Mr{constructor(A,t,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jA(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}toJSON(A){let t=super.toJSON(A);return t.object.groundColor=this.groundColor.getHex(),t}},$l=new pt,tu=new B,eu=new B,go=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new TA(512,512),this.mapType=Ve,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new TA(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera;tu.setFromMatrixPosition(A.matrixWorld),t.position.copy(tu),eu.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(A,t,e,i){$l.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.setFromProjectionMatrix($l,A.coordinateSystem,A.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,o=i?i.y/s.y:0;A.coordinateSystem===us||A.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+o,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+o,0,0,.5,.5,0,0,0,1),t.multiply($l)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Ta=new B,Pa=new me,wn=new B,br=class extends re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(Ta,Pa,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Pa,wn.set(1,1,1)).invert()}updateWorldMatrix(A,t,e=!1){super.updateWorldMatrix(A,t,e),this.matrixWorld.decompose(Ta,Pa,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Pa,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ei=new B,nu=new TA,iu=new TA,Fe=class extends br{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-A/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-A/ei.z)}getViewSize(A,t){return this.getViewBounds(A,nu,iu),t.subVectors(iu,nu)}setViewOffset(A,t,e,i,s,r){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(ls*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,o=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*e/o,i*=r.width/l,e*=r.height/o}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sr=class extends br{constructor(A=-1,t=1,e=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,r=e+A,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,r=s+o*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=class extends go{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Mr{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=-90,os=1,Es=class extends re{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(as,os,A,t);i.layers=this.layers,this.add(i);let s=new Fe(as,os,A,t);s.layers=this.layers,this.add(s);let r=new Fe(as,os,A,t);r.layers=this.layers,this.add(r);let a=new Fe(as,os,A,t);a.layers=this.layers,this.add(a);let l=new Fe(as,os,A,t);l.layers=this.layers,this.add(l);let o=new Fe(as,os,A,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,r,a,l]=t;for(let o of t)this.remove(o);if(A===en)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(A===us)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let o of t)this.add(o),o.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,l,o,c]=this.children,h=A.getRenderTarget(),u=A.getActiveCubeFace(),f=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let v=e.texture.mipmapsAutoUpdate;e.texture.mipmapsAutoUpdate=!1;let p=!1;A.isWebGLRenderer===!0?p=A.state.buffers.depth.getReversed():p=A.reversedDepthBuffer,A.setRenderTarget(e,0,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,s),A.setRenderTarget(e,1,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,r),A.setRenderTarget(e,2,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,a),A.setRenderTarget(e,3,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,l),A.setRenderTarget(e,4,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,o),e.texture.mipmapsAutoUpdate=v,A.setRenderTarget(e,5,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,c),A.setRenderTarget(h,u,f),A.xr.enabled=m,e.texture.needsPMREMUpdate=!0}},_o=class extends Fe{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",jd=new RegExp("["+Fc+"]","g"),zc="[^"+Fc+"]",Ap="[^"+Fc.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",zc),ep=/(WCOD+)?/.source.replace("WCOD",Ap),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),sp=new RegExp("^"+tp+ep+np+ip+"$"),rp=["material","materials","bones","map"],ac=class{constructor(A,t,e){let i=e||Ft.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},Ft=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(A){let t=sp.exec(A);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);rp.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let l=e(a.children);if(l)return l}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){ZA("PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let o=t.objectIndex;switch(e){case"materials":if(!A.material){$A("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){$A("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){$A("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let c=0;c<A.length;c++)if(A[c].name===o){o=c;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){$A("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){$A("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){$A("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(o!==void 0){if(A[o]===void 0){$A("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[o]}}let r=A[i];if(r===void 0){let o=t.nodeName;$A("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){$A("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){$A("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ac;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var su=new pt,Tr=class{constructor(A,t,e=0,i=1/0){this.ray=new zn(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$A("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return su.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(A,t=!0,e=[]){return oc(A,this,e,t),e.sort(ru),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)oc(A[i],this,e,t);return e.sort(ru),e}};function ru(n,A){return n.distance-A.distance}function oc(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)oc(s[r],A,t,!0)}}var ci=class{constructor(A=1,t=0,e=0){this.radius=A,this.phi=t,this.theta=e}set(A,t,e){return this.radius=A,this.phi=t,this.theta=e,this}copy(A){return this.radius=A.radius,this.phi=A.phi,this.theta=A.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,t,e){return this.radius=Math.sqrt(A*A+t*t+e*e),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(A,e),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yc=class Yc{constructor(A,t,e,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,t,e,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,t=0){for(let e=0;e<4;e++)this.elements[e]=A[e+t];return this}set(A,t,e,i){let s=this.elements;return s[0]=A,s[2]=t,s[1]=e,s[3]=i,this}};Yc.prototype.isMatrix2=!0;var lc=Yc;var Pr=class extends Pi{constructor(A=10,t=10,e=4473924,i=8947848){e=new jA(e),i=new jA(i);let s=t/2,r=A/t,a=A/2,l=[],o=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=r){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let v=u===s?e:i;v.toArray(o,f),f+=3,v.toArray(o,f),f+=3,v.toArray(o,f),f+=3,v.toArray(o,f),f+=3}let c=new Bt;c.setAttribute("position",new JA(l,3)),c.setAttribute("color",new JA(o,3));let h=new ii({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Dr=class extends gn{constructor(A,t=null){super(),this.object=A,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(A){this.domElement!==null&&this.disconnect(),this.domElement=A}disconnect(){}dispose(){}update(){}};function Gc(n,A,t,e){let i=ap(e);switch(t){case Ec:return n*A;case To:return n*A/i.components*i.byteLength;case Po:return n*A/i.components*i.byteLength;case pi:return n*A*2/i.components*i.byteLength;case Do:return n*A*2/i.components*i.byteLength;case Tc:return n*A*3/i.components*i.byteLength;case vn:return n*A*4/i.components*i.byteLength;case Ro:return n*A*4/i.components*i.byteLength;case Ir:case Br:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Lr:case Nr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Io:case Lo:return Math.max(n,16)*Math.max(A,8)/4;case Co:case Bo:return Math.max(n,8)*Math.max(A,8)/2;case No:case Ho:case Oo:case Fo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Uo:case Hr:case zo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case ko:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case tl:case el:case nl:return Math.ceil(n/4)*Math.ceil(A/4)*16;case il:case sl:return Math.ceil(n/4)*Math.ceil(A/4)*8;case Ur:case rl:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(n){switch(n){case Ve:case Mc:return{byteLength:1,components:1};case Ds:case wc:case yn:return{byteLength:2,components:1};case So:case Eo:return{byteLength:2,components:4};case xn:case bo:case ln:return{byteLength:4,components:1};case bc:case Sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ZA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yf(){let n=null,A=!1,t=null,e=null;function i(s,r){e=n.requestAnimationFrame(i),t(s,r)}return{start:function(){A!==!0&&t!==null&&n!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lp(n){let A=new WeakMap;function t(a,l){let o=a.array,c=a.usage,h=o.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,o,c),a.onUploadCallback();let f;if(o instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)f=n.HALF_FLOAT;else if(o instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=n.SHORT;else if(o instanceof Uint32Array)f=n.UNSIGNED_INT;else if(o instanceof Int32Array)f=n.INT;else if(o instanceof Int8Array)f=n.BYTE;else if(o instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:u,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:h}}function e(a,l,o){let c=l.array,h=l.updateRanges;if(n.bindBuffer(o,a),h.length===0)n.bufferSubData(o,0,c);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];n.bufferSubData(o,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=A.get(a);l&&(n.deleteBuffer(l.buffer),A.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=A.get(a);(!c||c.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let o=A.get(a);if(o===void 0)A.set(a,t(a,l));else if(o.version<a.version){if(o.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(o.buffer,a,l),o.version=a.version}}return{get:i,remove:s,update:r}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,H0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:dp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:wp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Pp,color_fragment:Dp,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Ip,common:Bp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Np,displacementmap_vertex:Hp,emissivemap_fragment:Up,emissivemap_pars_fragment:Op,colorspace_fragment:Fp,colorspace_pars_fragment:zp,envmap_fragment:Gp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Vp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:tm,envmap_vertex:Xp,fog_vertex:Yp,fog_pars_vertex:qp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:$p,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:jp,lights_pars_begin:Am,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:wm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Hm,opaque_fragment:Um,packing:Om,premultiplied_alpha_fragment:Fm,project_vertex:zm,dithering_fragment:Gm,dithering_pars_fragment:km,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:Ym,shadowmap_vertex:qm,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:Km,skinning_vertex:$m,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:A0,tonemapping_fragment:t0,tonemapping_pars_fragment:e0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:_0,equirect_vert:x0,equirect_frag:y0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:w0,meshbasic_frag:b0,meshlambert_vert:S0,meshlambert_frag:E0,meshmatcap_vert:T0,meshmatcap_frag:P0,meshnormal_vert:D0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:I0,meshphysical_vert:B0,meshphysical_frag:L0,meshtoon_vert:N0,meshtoon_frag:H0,points_vert:U0,points_frag:O0,shadow_vert:F0,shadow_frag:z0,sprite_vert:G0,sprite_frag:k0},LA={common:{diffuse:{value:new jA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new TA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new jA(16777215)},opacity:{value:1},center:{value:new TA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Dn={basic:{uniforms:Be([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Be([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new jA(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Be([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new jA(0)},specular:{value:new jA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Be([LA.common,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.roughnessmap,LA.metalnessmap,LA.fog,LA.lights,{emissive:{value:new jA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Be([LA.common,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.gradientmap,LA.fog,LA.lights,{emissive:{value:new jA(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Be([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Be([LA.points,LA.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Be([LA.common,LA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Be([LA.common,LA.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Be([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Be([LA.sprite,LA.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Be([LA.common,LA.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Be([LA.lights,LA.fog,{color:{value:new jA(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Dn.physical={uniforms:Be([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new TA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new jA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new TA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new jA(0)},specularColor:{value:new jA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new TA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var ol={r:0,b:0,g:0},V0=new pt,vf=new st;vf.set(-1,0,0,0,1,0,0,0,1);function W0(n,A,t,e,i,s){let r=new jA(0),a=i===!0?0:1,l,o,c=null,h=0,u=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=A.get(E,M)}return E}function m(_){let E=!1,M=f(_);M===null?p(r,a):M&&M.isColor&&(p(M,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,E){let M=f(E);M&&M.isCubeTexture?(o===void 0&&(o=new lt(new $e(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Fi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(R,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(o)),o.material.uniforms.envMap.value=M,o.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(vf),o.material.toneMapped=mt.getTransfer(M.colorSpace)!==Ct,(c!==M||h!==M.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new ri(2,2),new on({name:"BackgroundMaterial",uniforms:Fi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,E){_.getRGB(ol,Oc(n)),t.buffers.color.setClear(ol.r,ol.g,ol.b,E,s)}function d(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,E=1){r.set(_),a=E,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(r,a)},render:m,addToRenderList:v,dispose:d}}function X0(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=u(null),s=i,r=!1;function a(N,F,W,L,Y){let j=!1,J=h(N,L,W,F);s!==J&&(s=J,o(s.object)),j=f(N,L,W,Y),j&&m(N,L,W,Y),Y!==null&&A.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,M(N,F,W,L),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(Y).buffer))}function l(){return n.createVertexArray()}function o(N){return n.bindVertexArray(N)}function c(N){return n.deleteVertexArray(N)}function h(N,F,W,L){let Y=L.wireframe===!0,j=e[F.id];j===void 0&&(j={},e[F.id]=j);let J=N.isInstancedMesh===!0?N.id:0,pA=j[J];pA===void 0&&(pA={},j[J]=pA);let eA=pA[W.id];eA===void 0&&(eA={},pA[W.id]=eA);let uA=eA[Y];return uA===void 0&&(uA=u(l()),eA[Y]=uA),uA}function u(N){let F=[],W=[],L=[];for(let Y=0;Y<t;Y++)F[Y]=0,W[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,W,L){let Y=s.attributes,j=F.attributes,J=0,pA=W.getAttributes();for(let eA in pA)if(pA[eA].location>=0){let fA=Y[eA],OA=j[eA];if(OA===void 0&&(eA==="instanceMatrix"&&N.instanceMatrix&&(OA=N.instanceMatrix),eA==="instanceColor"&&N.instanceColor&&(OA=N.instanceColor)),fA===void 0||fA.attribute!==OA||OA&&fA.data!==OA.data)return!0;J++}return s.attributesNum!==J||s.index!==L}function m(N,F,W,L){let Y={},j=F.attributes,J=0,pA=W.getAttributes();for(let eA in pA)if(pA[eA].location>=0){let fA=j[eA];fA===void 0&&(eA==="instanceMatrix"&&N.instanceMatrix&&(fA=N.instanceMatrix),eA==="instanceColor"&&N.instanceColor&&(fA=N.instanceColor));let OA={};OA.attribute=fA,fA&&fA.data&&(OA.data=fA.data),Y[eA]=OA,J++}s.attributes=Y,s.attributesNum=J,s.index=L}function v(){let N=s.newAttributes;for(let F=0,W=N.length;F<W;F++)N[F]=0}function p(N){d(N,0)}function d(N,F){let W=s.newAttributes,L=s.enabledAttributes,Y=s.attributeDivisors;W[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),Y[N]!==F&&(n.vertexAttribDivisor(N,F),Y[N]=F)}function _(){let N=s.newAttributes,F=s.enabledAttributes;for(let W=0,L=F.length;W<L;W++)F[W]!==N[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function E(N,F,W,L,Y,j,J){J===!0?n.vertexAttribIPointer(N,F,W,Y,j):n.vertexAttribPointer(N,F,W,L,Y,j)}function M(N,F,W,L){v();let Y=L.attributes,j=W.getAttributes(),J=F.defaultAttributeValues;for(let pA in j){let eA=j[pA];if(eA.location>=0){let uA=Y[pA];if(uA===void 0&&(pA==="instanceMatrix"&&N.instanceMatrix&&(uA=N.instanceMatrix),pA==="instanceColor"&&N.instanceColor&&(uA=N.instanceColor)),uA!==void 0){let fA=uA.normalized,OA=uA.itemSize,KA=A.get(uA);if(KA===void 0)continue;let sA=KA.buffer,CA=KA.type,HA=KA.bytesPerElement,XA=CA===n.INT||CA===n.UNSIGNED_INT||uA.gpuType===bo;if(uA.isInterleavedBufferAttribute){let DA=uA.data,rt=DA.isInterleavedBuffer===!0?DA.stride:DA.itemSize,Lt=uA.offset;if(DA.isInstancedInterleavedBuffer||DA.isInstancedBufferAttribute){for(let WA=0;WA<eA.locationSize;WA++)d(eA.location+WA,DA.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=DA.meshPerAttribute*DA.count)}else for(let WA=0;WA<eA.locationSize;WA++)p(eA.location+WA);n.bindBuffer(n.ARRAY_BUFFER,sA);for(let WA=0;WA<eA.locationSize;WA++)E(eA.location+WA,OA/eA.locationSize,CA,fA,rt*HA,(Lt+OA/eA.locationSize*WA)*HA,XA)}else{if(uA.isInstancedBufferAttribute){for(let DA=0;DA<eA.locationSize;DA++)d(eA.location+DA,uA.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=uA.meshPerAttribute*uA.count)}else for(let DA=0;DA<eA.locationSize;DA++)p(eA.location+DA);n.bindBuffer(n.ARRAY_BUFFER,sA);for(let DA=0;DA<eA.locationSize;DA++)E(eA.location+DA,OA/eA.locationSize,CA,fA,OA*HA,OA/eA.locationSize*DA*HA,XA)}}else if(J!==void 0){let fA=J[pA];if(fA!==void 0)switch(fA.length){case 2:n.vertexAttrib2fv(eA.location,fA);break;case 3:n.vertexAttrib3fv(eA.location,fA);break;case 4:n.vertexAttrib4fv(eA.location,fA);break;default:n.vertexAttrib1fv(eA.location,fA)}}}}_()}function R(){U();for(let N in e){let F=e[N];for(let W in F){let L=F[W];for(let Y in L){let j=L[Y];for(let J in j)c(j[J].object),delete j[J];delete L[Y]}}delete e[N]}}function T(N){if(e[N.id]===void 0)return;let F=e[N.id];for(let W in F){let L=F[W];for(let Y in L){let j=L[Y];for(let J in j)c(j[J].object),delete j[J];delete L[Y]}}delete e[N.id]}function g(N){for(let F in e){let W=e[F];for(let L in W){let Y=W[L];if(Y[N.id]===void 0)continue;let j=Y[N.id];for(let J in j)c(j[J].object),delete j[J];delete Y[N.id]}}}function S(N){for(let F in e){let W=e[F],L=N.isInstancedMesh===!0?N.id:0,Y=W[L];if(Y!==void 0){for(let j in Y){let J=Y[j];for(let pA in J)c(J[pA].object),delete J[pA];delete Y[j]}delete W[L],Object.keys(W).length===0&&delete e[F]}}}function U(){I(),r=!0,s!==i&&(s=i,o(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Y0(n,A,t){let e;function i(l){e=l}function s(l,o){n.drawArrays(e,l,o),t.update(o,e,1)}function r(l,o,c){c!==0&&(n.drawArraysInstanced(e,l,o,c),t.update(o,e,c))}function a(l,o,c){if(c===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,l,0,o,0,c);let u=0;for(let f=0;f<c;f++)u+=o[f];t.update(u,e,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function q0(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let g=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==vn&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===yn&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(g!==Ve&&g!==ln&&!S&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",c=l(o);c!==o&&(ZA("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ZA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ZA("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:T}}function Z0(n){let A=this,t=null,e=0,i=!1,s=!1,r=new Oe,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||e!==0||i;return i=u,e=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!i||m===null||m.length===0||s&&!p)s?c(null):o();else{let _=s?0:e,E=_*4,M=d.clippingState||null;l.value=M,M=c(m,u,E,f);for(let R=0;R!==E;++R)M[R]=t[R];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function c(h,u,f,m){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let d=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=f;E!==v;++E,M+=4)r.copy(h[E]).applyMatrix4(_,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return A.numPlanes=v,A.numIntersection=0,p}}var Gr=class extends Ke{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new or(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $e(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:Fi(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ge,blending:Li});s.uniforms.tEquirect.value=t;let r=new lt(i,s),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=ze),new Es(1,10,this).update(A,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,t=!0,e=!0,i=!0){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(t,e,i);A.setRenderTarget(s)}},Qu=256,J0=3,K0=20,Mf=256,wf=16,$0=3,Q0=new B,j0=new jA,cl=class n{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Es(1,10,null),this._boxMesh=new lt(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,t=0,e=.1,i=100,s={}){let{size:r=256,position:a=Q0}=s,l=this._renderer;this._setSize(r);let o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=A.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(A.background=l.getClearColor(j0));let p=new Es(e,i,c);return p.position.copy(a),p.update(l,A),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,A.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(A,t){return t>0?1-Math.sqrt(1-A/t):0}_setSize(A){this._cubeSize=Math.max(Qu,Lc(A))}_fromTexture(A,t){A.mapping===Ui||A.mapping===Ps?this._setSize(A.image.length===0?Qu:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let e=t||this._allocateTarget();return this._textureToCubemap(A),this._applyPMREM(e),e}_allocateTarget(){let A=this._cubeSize,t=ju(A,!1,!1),e=Math.log2(A)-J0;for(let i=0;i<=e;i++)t.texture.mipmaps.push({width:A>>i,height:A>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(A=!1){let t=this._cubeSize,e=this._sourceTarget;return(e===null||e.width!==t||A&&e.depthBuffer===!1)&&(e!==null&&e.dispose(),this._sourceTarget=ju(t,!0,A)),this._sourceTarget}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(A,t,e){let i=this._boxMesh,s=this._cubeCamera;i.material=e,s.renderTarget=A,s.activeMipmapLevel=t;let r=A.width>>t;A.viewport.set(0,0,r,r),s.update(this._renderer,i),A.viewport.set(0,0,A.width,A.height)}_textureToCubemap(A){let t;A.mapping===Ui||A.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),t=this._equirectMaterial),t.uniforms.envMap.value=A,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=tg());let t=this._cubeSize,e=A.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wf);for(let r=0;r<=e;r++){let a=n.lodToRoughness(r,e);if(r>e-$0)s.roughness.value=a,this._renderCube(A,r,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Mf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(A,r,this._ggxMaterial)}}}_blur(A,t){this._blurMaterial===null&&(this._blurMaterial=eg());let e=this._blurMaterial,i=e.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(A,0,e),i.envMap.value=A.texture,this._renderCube(s,0,e)}};function ju(n,A,t){return new Gr(n,{minFilter:Wn,generateMipmaps:A,type:yn,colorSpace:Qs,depthBuffer:t})}function kr(n,A,t){return new on({name:n,uniforms:A,vertexShader:ht.cube_vert,fragmentShader:t,side:Ge,blending:Li,depthTest:!1,depthWrite:!1})}function Ag(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function tg(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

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
	`)}function eg(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K0}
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
	`)}function Af(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ng(n){let A=new WeakMap,t=new WeakMap,e=null;function i(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===vo||f===Mo)if(A.has(u)){let m=A.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Gr(m.height);return v.fromEquirectangularTexture(n,u),A.set(u,v),u.addEventListener("dispose",o),a(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===vo||f===Mo,v=f===Ui||f===Ps;if(m||v){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return e===null&&(e=new cl(n)),p=m?e.fromEquirectangular(u,p):e.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(e===null&&(e=new cl(n)),p=m?e.fromEquirectangular(u):e.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,f){return f===vo?u.mapping=Ui:f===Mo&&(u.mapping=Ps),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function o(u){let f=u.target;f.removeEventListener("dispose",o);let m=A.get(f);m!==void 0&&(A.delete(f),m.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){A=new WeakMap,t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:h}}function ig(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i=n.getExtension(e);return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&qs("WebGLRenderer: "+e+" extension not supported."),i}}}function sg(n,A,t,e){let i={},s=new WeakMap,r=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&A.remove(m.index);for(let p in m.attributes)A.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],r.unregister(m);let v=s.get(m);v&&(A.remove(v),s.delete(m)),e.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function c(m){let v=m.attributes;for(let p in v)A.update(v[p],n.ARRAY_BUFFER)}function h(m){let v=m.index,p=m.attributes.position,d=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?ir:nr,M=new E(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let g=v.array;d=v.version;for(let S=0,U=0;S<_;S+=3){let I=g[S+0],N=g[S+1],F=g[S+2];R[U++]=I,R[U++]=N,R[U++]=N,R[U++]=F,R[U++]=F,R[U++]=I}}else{d=p.version;for(let g=0,S=0;g<_;g+=3){let U=g+0,I=g+1,N=g+2;R[S++]=U,R[S++]=I,R[S++]=I,R[S++]=N,R[S++]=N,R[S++]=U}}M.version=d;let T=s.get(m);T&&A.remove(T),s.set(m,M)}function u(m){let v=s.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:o,update:c,getWireframeAttribute:u,dispose:f}}function rg(n,A,t){let e;function i(h){e=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(e,u,s,h*r),t.update(u,e,1)}function o(h,u,f){f!==0&&(n.drawElementsInstanced(e,u,s,h*r,f),t.update(u,e,f))}function c(h,u,f){if(f===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,u,0,s,h,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,e,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=o,this.renderMultiDraw=c}function ag(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:$A("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function og(n,A,t){let e=new WeakMap,i=new zt;function s(r,a,l){let o=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=e.get(a);if(u===void 0||u.count!==h){let U=function(){g.dispose(),e.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,R=1;M>A.maxTextureSize&&(R=Math.ceil(M/A.maxTextureSize),M=A.maxTextureSize);let T=new Float32Array(M*R*4*h),g=new tr(T,M,R,h);g.type=ln,g.needsUpdate=!0;let S=E*4;for(let I=0;I<h;I++){let N=p[I],F=d[I],W=_[I],L=M*R*4*I;for(let Y=0;Y<N.count;Y++){let j=Y*S;f===!0&&(i.fromBufferAttribute(N,Y),T[L+j+0]=i.x,T[L+j+1]=i.y,T[L+j+2]=i.z,T[L+j+3]=0),m===!0&&(i.fromBufferAttribute(F,Y),T[L+j+4]=i.x,T[L+j+5]=i.y,T[L+j+6]=i.z,T[L+j+7]=0),v===!0&&(i.fromBufferAttribute(W,Y),T[L+j+8]=i.x,T[L+j+9]=i.y,T[L+j+10]=i.z,T[L+j+11]=W.itemSize===4?i.w:1)}}u={count:h,texture:g,size:new TA(M,R)},e.set(a,u),a.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<o.length;v++)f+=o[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",o)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function lg(n,A,t,e,i){let s=new WeakMap;function r(o){let c=i.render.frame,h=o.geometry,u=A.get(o,h);if(s.get(u)!==c&&(A.update(u),s.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function l(o){let c=o.target;c.removeEventListener("dispose",l),e.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var cg={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[Rr]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function hg(n,A,t,e,i,s){let r=new Ke(A,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,o=null,c=new Bt;c.setAttribute("position",new JA([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new JA([0,2,0,0,2,0],2));let h=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new lt(c,h),f=new Sr(-1,1,1,-1,0,1),m=null,v=null,p=!1,d,_=null,E=[],M=!1;this.setSize=function(R,T){r.setSize(R,T),a!==null&&a.setSize(R,T),l!==null&&l.setSize(R,T);for(let g=0;g<E.length;g++){let S=E[g];S.setSize&&S.setSize(R,T)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;let T=r.width,g=r.height;E.length>0&&a===null&&(a=new Ke(T,g,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(T,g,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&E.some(U=>U.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&o===null&&(o=new Gn(T,g),s===!0&&(o.format=Xn,o.type=Oi)),r.dispose(),r.depthTexture=S?o:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let U=0;U<E.length;U++){let I=E[U];I.setSize&&I.setSize(T,g),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(R,T){if(p||R.toneMapping===Tn&&E.length===0)return!1;if(_=T,T!==null){let g=T.width,S=T.height;(r.width!==g||r.height!==S)&&this.setSize(g,S)}return M===!1&&R.setRenderTarget(r),d=R.toneMapping,R.toneMapping=Tn,!0},this.hasRenderPass=function(){return M},this.end=function(R,T){R.toneMapping=d,p=!0;let g=r,S=a;for(let U=0;U<E.length;U++){let I=E[U];I.enabled!==!1&&(I.render(R,S,g,T),I.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(m!==R.outputColorSpace||v!==R.toneMapping){m=R.outputColorSpace,v=R.toneMapping,h.defines={},mt.getTransfer(m)===Ct&&(h.defines.SRGB_TRANSFER="");let U=cg[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(_),R.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var bf=new ge,Sf=new Gn(1,1),Ef=new lr(1),Tf=new tr,Pf=new Va,Df=new or,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function Cs(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=ef[i];if(s===void 0&&(s=new Float32Array(i),ef[i]=s),A!==0){e.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=t,n[r].toArray(s,a)}return s}function oe(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function le(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function ul(n,A){let t=nf[A];t===void 0&&(t=new Int32Array(A),nf[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function ug(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function fg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(oe(t,A))return;n.uniform2fv(this.addr,A),le(t,A)}}function dg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(oe(t,A))return;n.uniform3fv(this.addr,A),le(t,A)}}function pg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(oe(t,A))return;n.uniform4fv(this.addr,A),le(t,A)}}function mg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(oe(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),le(t,A)}else{if(oe(t,e))return;af.set(e),n.uniformMatrix2fv(this.addr,!1,af),le(t,e)}}function gg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(oe(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),le(t,A)}else{if(oe(t,e))return;rf.set(e),n.uniformMatrix3fv(this.addr,!1,rf),le(t,e)}}function _g(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(oe(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),le(t,A)}else{if(oe(t,e))return;sf.set(e),n.uniformMatrix4fv(this.addr,!1,sf),le(t,e)}}function xg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function yg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(oe(t,A))return;n.uniform2iv(this.addr,A),le(t,A)}}function vg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(oe(t,A))return;n.uniform3iv(this.addr,A),le(t,A)}}function Mg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(oe(t,A))return;n.uniform4iv(this.addr,A),le(t,A)}}function wg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function bg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(oe(t,A))return;n.uniform2uiv(this.addr,A),le(t,A)}}function Sg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(oe(t,A))return;n.uniform3uiv(this.addr,A),le(t,A)}}function Eg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(oe(t,A))return;n.uniform4uiv(this.addr,A),le(t,A)}}function fl(n){return n.version===0&&(n.compareFunction=Rc,n.needsUpdate=!0),n}function Tg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=fl(Sf):s=bf,t.setTexture2D(A||s,i)}function Pg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||Pf,i)}function Dg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=fl(Ef):s=Df,t.setTextureCube(A||s,i)}function Rg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||Tf,i)}function Cg(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return wg;case 36294:return bg;case 36295:return Sg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(n,A){n.uniform1fv(this.addr,A)}function Bg(n,A){let t=Cs(A,this.size,2);n.uniform2fv(this.addr,t)}function Lg(n,A){let t=Cs(A,this.size,3);n.uniform3fv(this.addr,t)}function Ng(n,A){let t=Cs(A,this.size,4);n.uniform4fv(this.addr,t)}function Hg(n,A){let t=Cs(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,A){let t=Cs(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Og(n,A){let t=Cs(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fg(n,A){n.uniform1iv(this.addr,A)}function zg(n,A){n.uniform2iv(this.addr,A)}function Gg(n,A){n.uniform3iv(this.addr,A)}function kg(n,A){n.uniform4iv(this.addr,A)}function Vg(n,A){n.uniform1uiv(this.addr,A)}function Wg(n,A){n.uniform2uiv(this.addr,A)}function Xg(n,A){n.uniform3uiv(this.addr,A)}function Yg(n,A){n.uniform4uiv(this.addr,A)}function qg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);oe(e,s)||(n.uniform1iv(this.addr,s),le(e,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=fl(Sf):r=bf;for(let a=0;a!==i;++a)t.setTexture2D(A[a]||r,s[a])}function Zg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);oe(e,s)||(n.uniform1iv(this.addr,s),le(e,s));for(let r=0;r!==i;++r)t.setTexture3D(A[r]||Pf,s[r])}function Jg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);oe(e,s)||(n.uniform1iv(this.addr,s),le(e,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fl(Ef):r=Df;for(let a=0;a!==i;++a)t.setTextureCube(A[a]||r,s[a])}function Kg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);oe(e,s)||(n.uniform1iv(this.addr,s),le(e,s));for(let r=0;r!==i;++r)t.setTexture2DArray(A[r]||Tf,s[r])}function $g(n){switch(n){case 5126:return Ig;case 35664:return Bg;case 35665:return Lg;case 35666:return Ng;case 35674:return Hg;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Jc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Kc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},$c=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,t[a.id],e)}}},qc=/(\w+)(\])?(\[|\.)?/g;function of(n,A){n.seq.push(A),n.map[A.id]=A}function Qg(n,A,t){let e=n.name,i=e.length;for(qc.lastIndex=0;;){let s=qc.exec(e),r=qc.lastIndex,a=s[1],l=s[2]==="]",o=s[3];if(l&&(a=a|0),o===void 0||o==="["&&r+2===i){of(t,o===void 0?new Jc(a,n,A):new Kc(a,n,A));break}else{let h=t.map[a];h===void 0&&(h=new $c(a),of(t,h)),t=h}}}var Rs=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let a=A.getActiveUniform(t,r),l=A.getUniformLocation(t,a.name);Qg(a,l,this)}let i=[],s=[];for(let r of this.seq)r.type===A.SAMPLER_2D_SHADOW||r.type===A.SAMPLER_CUBE_SHADOW||r.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],l=e[a.id];l.needsUpdate!==!1&&a.setValue(A,l.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in t&&e.push(r)}return e}};function lf(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var jg=37297,A1=0;function t1(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let r=i;r<s;r++){let a=r+1;e.push(`${a===A?">":" "} ${a}: ${t[r]}`)}return e.join(`
`)}var cf=new st;function e1(n){mt._getMatrix(cf,mt.workingColorSpace,n);let A=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case js:return[A,"LinearTransferOETF"];case Ct:return[A,"sRGBTransferOETF"];default:return ZA("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function hf(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),s=(n.getShaderInfoLog(A)||"").trim();if(e&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t1(n.getShaderSource(A),a)}else return s}function n1(n,A){let t=e1(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[Rr]:"ACESFilmic",[xc]:"AgX",[yc]:"Neutral",[_c]:"Custom"};function s1(n,A){let t=i1[A];return t===void 0?(ZA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new B;function r1(){mt.getLuminanceCoefficients(ll);let n=ll.x.toFixed(4),A=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function o1(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function l1(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:a}}return t}function zr(n){return n!==""}function uf(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function ff(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(n){return n.replace(c1,h1)}function h1(n,A){let t=ht[A];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Qc(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(u1,f1)}function f1(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function pf(n){let A=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var d1={[Bi]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function p1(n){return d1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[Ps]:"ENVMAP_MODE_REFRACTION"};function g1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function x1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_1[n.combine]||"ENVMAP_BLENDING_NONE"}function y1(n,A,t,e){let i=n.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,l=p1(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=g1(t),h=x1(t),u=a1(t),f=o1(s),m=i.createProgram(),v,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(v=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Tn?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),r=Qc(r),r=uf(r,t),r=ff(r,t),a=Qc(a),a=uf(a,t),a=ff(a,t),r=df(r),a=df(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+v+r,E=d+p+a,M=lf(i,i.VERTEX_SHADER,_),R=lf(i,i.FRAGMENT_SHADER,E);i.attachShader(m,M),i.attachShader(m,R),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(I){if(n.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(R)||"",L=N.trim(),Y=F.trim(),j=W.trim(),J=!0,pA=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,M,R);else{let eA=hf(i,M,"vertex"),uA=hf(i,R,"fragment");$A("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+eA+`
`+uA)}else L!==""?ZA("WebGLProgram: Program Info Log:",L):(Y===""||j==="")&&(pA=!1);pA&&(I.diagnostics={runnable:J,programLog:L,vertexShader:{log:Y,prefix:v},fragmentShader:{log:j,prefix:p}})}i.deleteShader(M),i.deleteShader(R),g=new Rs(i,m),S=l1(i,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,jg)),U},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=A,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var v1=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,t,e){let i=this._getShaderCacheForMaterial(A);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new Ah(A),t.set(A,e)),e}},Ah=class{constructor(A){this.id=v1++,this.code=A,this.usedTimes=0}};function M1(n){return n===pi||n===Hr||n===Ur}function w1(n,A,t,e,i,s){let r=new gs,a=new jc,l=new Set,o=[],c=new Map,h=e.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,U,I,N,F){let W=I.fog,L=N.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=A.get(g.envMap||Y,j),pA=u[g.type],eA=e.precision;g.precision!==null&&(eA=e.getMaxPrecision(g.precision),eA!==g.precision&&ZA("WebGLProgram.getParameters:",g.precision,"not supported, using",eA,"instead."));let uA=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,fA=uA!==void 0?uA.length:0,OA=0;L.morphAttributes.position!==void 0&&(OA=1),L.morphAttributes.normal!==void 0&&(OA=2),L.morphAttributes.color!==void 0&&(OA=3);let KA,sA,CA,HA;if(pA){let IA=Dn[pA];KA=IA.vertexShader,sA=IA.fragmentShader}else{KA=g.vertexShader,sA=g.fragmentShader;let IA=a.getVertexShaderStage(g),wt=a.getFragmentShaderStage(g);a.update(g,IA,wt),CA=IA.id,HA=wt.id}let XA=n.getRenderTarget(),DA=n.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,WA=!!g.map,dt=!!g.matcap,Mt=!!J,ut=Mt&&J.isPMREMTexture===!0,kt=!!g.aoMap,Pt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,Nt=!!g.normalMap,Xe=!!g.displacementMap,it=!!g.emissiveMap,te=!!g.metalnessMap,Jt=!!g.roughnessMap,_e=g.anisotropy>0,z=g.clearcoat>0,xe=g.diffuseRoughness>0,Dt=g.dispersion>0,Ut=g.retroreflectivity>0,xA=g.iridescence>0,Xt=g.sheen>0,qA=g.transmission>0,At=_e&&!!g.anisotropyMap,P=z&&!!g.clearcoatMap,y=z&&!!g.clearcoatNormalMap,q=z&&!!g.clearcoatRoughnessMap,mA=xe&&!!g.diffuseRoughnessMap,lA=xA&&!!g.iridescenceMap,yA=xA&&!!g.iridescenceThicknessMap,SA=Xt&&!!g.sheenColorMap,iA=Xt&&!!g.sheenRoughnessMap,rA=!!g.specularMap,vA=!!g.specularColorMap,H=!!g.specularIntensityMap,oA=qA&&!!g.transmissionMap,nA=qA&&!!g.thicknessMap,bA=!!g.gradientMap,_A=!!g.alphaMap,MA=g.alphaTest>0,UA=!!g.alphaHash,QA=!!g.extensions,dA=Tn;g.toneMapped&&(XA===null||XA.isXRRenderTarget===!0)&&(dA=n.toneMapping);let VA=ut?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,tt={shaderID:pA,shaderType:g.type,shaderName:g.name,vertexShader:KA,fragmentShader:sA,defines:g.defines,customVertexShaderID:CA,customFragmentShaderID:HA,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:eA,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,outputColorSpace:XA===null?n.outputColorSpace:XA.isXRRenderTarget===!0?XA.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:WA,matcap:dt,envMap:Mt,envMapMode:Mt&&J.mapping,envMapPMREM:ut,envMapMaxLod:ut?VA.length-1:null,envMapSize:ut?VA[0].width:null,aoMap:kt,lightMap:Pt,bumpMap:Vt,normalMap:Nt,displacementMap:Xe,emissiveMap:it,normalMapObjectSpace:Nt&&g.normalMapType===Iu,normalMapTangentSpace:Nt&&g.normalMapType===Or,packedNormalMap:Nt&&g.normalMapType===Or&&M1(g.normalMap.format),metalnessMap:te,roughnessMap:Jt,anisotropy:_e,anisotropyMap:At,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:xe,diffuseRoughnessMap:mA,dispersion:Dt,retroreflection:Ut,iridescence:xA,iridescenceMap:lA,iridescenceThicknessMap:yA,sheen:Xt,sheenColorMap:SA,sheenRoughnessMap:iA,specularMap:rA,specularColorMap:vA,specularIntensityMap:H,transmission:qA,transmissionMap:oA,thicknessMap:nA,gradientMap:bA,opaque:g.transparent===!1&&g.blending===di&&g.alphaToCoverage===!1,alphaMap:_A,alphaTest:MA,alphaHash:UA,combine:g.combine,mapUv:WA&&f(g.map.channel),aoMapUv:kt&&f(g.aoMap.channel),lightMapUv:Pt&&f(g.lightMap.channel),bumpMapUv:Vt&&f(g.bumpMap.channel),normalMapUv:Nt&&f(g.normalMap.channel),displacementMapUv:Xe&&f(g.displacementMap.channel),emissiveMapUv:it&&f(g.emissiveMap.channel),metalnessMapUv:te&&f(g.metalnessMap.channel),roughnessMapUv:Jt&&f(g.roughnessMap.channel),anisotropyMapUv:At&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mA&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:lA&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:yA&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:SA&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:iA&&f(g.sheenRoughnessMap.channel),specularMapUv:rA&&f(g.specularMap.channel),specularColorMapUv:vA&&f(g.specularColorMap.channel),specularIntensityMapUv:H&&f(g.specularIntensityMap.channel),transmissionMapUv:oA&&f(g.transmissionMap.channel),thicknessMapUv:nA&&f(g.thicknessMap.channel),alphaMapUv:_A&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||_e),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(WA||_A),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:DA,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:fA,morphTextureStride:OA,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(IA=>IA.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:dA,decodeVideoTexture:WA&&g.map.isVideoTexture===!0&&mt.getTransfer(g.map.colorSpace)===Ct,decodeVideoTextureEmissive:it&&g.emissiveMap.isVideoTexture===!0&&mt.getTransfer(g.emissiveMap.colorSpace)===Ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ae,flipSided:g.side===Ge,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:QA&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(QA&&g.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)S.push(U),S.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(S,g),d(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){let S=u[g.type],U;if(S){let I=Dn[S];U=Ju.clone(I.uniforms)}else U=g.uniforms;return U}function E(g,S){let U=c.get(S);return U!==void 0?++U.usedTimes:(U=new y1(n,S,g,i),o.push(U),c.set(S,U)),U}function M(g){if(--g.usedTimes===0){let S=o.indexOf(g);o[S]=o[o.length-1],o.pop(),c.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:o,dispose:T}}function b1(){let n=new WeakMap;function A(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function S1(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function mf(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function gf(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,p,d){let _=n[A];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:d},n[A]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=r(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=d),A++,_}function l(u,f,m,v,p,d,_){_.reversedDepth===!0&&(p=-p);let E=a(u,f,m,v,p,d);m.transmission>0?e.push(E):m.transparent===!0?i.push(E):t.push(E)}function o(u,f,m,v,p,d){let _=a(u,f,m,v,p,d);m.transmission>0?e.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function c(u,f){t.length>1&&t.sort(u||S1),e.length>1&&e.sort(f||mf),i.length>1&&i.sort(f||mf)}function h(){for(let u=A,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:l,unshift:o,finish:h,sort:c}}function E1(){let n=new WeakMap;function A(e,i){let s=n.get(e),r;return s===void 0?(r=new gf,n.set(e,[r])):i>=s.length?(r=new gf,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:A,dispose:t}}function T1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new jA};break;case"SpotLight":t={position:new B,direction:new B,color:new jA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new jA,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new jA,groundColor:new jA};break;case"RectAreaLight":t={color:new jA,position:new B,halfWidth:new B,halfHeight:new B};break}return n[A.id]=t,t}}}function P1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var D1=0;function R1(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function C1(n){let A=new T1,t=P1(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)e.probe.push(new B);let i=new B,s=new pt,r=new pt;function a(o){let c=0,h=0,u=0;for(let F=0;F<9;F++)e.probe[F].set(0,0,0);let f=0,m=0,v=0,p=0,d=0,_=0,E=0,M=0,R=0,T=0,g=0,S=0,U=0,I=0;o.sort(R1);for(let F=0,W=o.length;F<W;F++){let L=o[F],Y=L.color,j=L.intensity,J=L.distance,pA=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===pi?pA=L.shadow.map.texture:pA=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=Y.r*j,h+=Y.g*j,u+=Y.b*j;else if(L.isLightProbe){for(let eA=0;eA<9;eA++)e.probe[eA].addScaledVector(L.sh.coefficients[eA],j);I++}else if(L.isSunLight){let eA=A.get(L);if(eA.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let uA=L.shadow,fA=t.get(L);fA.shadowIntensity=uA.intensity,fA.shadowBias=uA.bias,fA.shadowNormalBias=uA.normalBias,fA.shadowRadius=uA.radius,fA.shadowMapSize.copy(uA.mapSize).multiply(uA.getFrameExtents()),e.sunShadow[m]=fA,e.sunShadowMap[m]=pA;let OA=uA.getViewportCount();for(let KA=0;KA<OA;KA++)e.sunShadowMatrix[v+KA]=uA.getMatrix(KA),e.sunShadowCascade[v+KA]=uA._cascadeData[KA];v+=OA,m++}e.sun[f]=eA,f++}else if(L.isDirectionalLight){let eA=A.get(L);if(eA.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let uA=L.shadow,fA=t.get(L);fA.shadowIntensity=uA.intensity,fA.shadowBias=uA.bias,fA.shadowNormalBias=uA.normalBias,fA.shadowRadius=uA.radius,fA.shadowMapSize=uA.mapSize,e.directionalShadow[p]=fA,e.directionalShadowMap[p]=pA,e.directionalShadowMatrix[p]=L.shadow.matrix,R++}e.directional[p]=eA,p++}else if(L.isSpotLight){let eA=A.get(L);eA.position.setFromMatrixPosition(L.matrixWorld),eA.color.copy(Y).multiplyScalar(j),eA.distance=J,eA.coneCos=Math.cos(L.angle),eA.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),eA.decay=L.decay,e.spot[_]=eA;let uA=L.shadow;if(L.map&&(e.spotLightMap[S]=L.map,S++,uA.updateMatrices(L),L.castShadow&&U++),e.spotLightMatrix[_]=uA.matrix,L.castShadow){let fA=t.get(L);fA.shadowIntensity=uA.intensity,fA.shadowBias=uA.bias,fA.shadowNormalBias=uA.normalBias,fA.shadowRadius=uA.radius,fA.shadowMapSize=uA.mapSize,e.spotShadow[_]=fA,e.spotShadowMap[_]=pA,g++}_++}else if(L.isRectAreaLight){let eA=A.get(L);eA.color.copy(Y).multiplyScalar(j),eA.halfWidth.set(L.width*.5,0,0),eA.halfHeight.set(0,L.height*.5,0),e.rectArea[E]=eA,E++}else if(L.isPointLight){let eA=A.get(L);if(eA.color.copy(L.color).multiplyScalar(L.intensity),eA.distance=L.distance,eA.decay=L.decay,L.castShadow){let uA=L.shadow,fA=t.get(L);fA.shadowIntensity=uA.intensity,fA.shadowBias=uA.bias,fA.shadowNormalBias=uA.normalBias,fA.shadowRadius=uA.radius,fA.shadowMapSize=uA.mapSize,fA.shadowCameraNear=uA.camera.near,fA.shadowCameraFar=uA.camera.far,e.pointShadow[d]=fA,e.pointShadowMap[d]=pA,e.pointShadowMatrix[d]=L.shadow.matrix,T++}e.point[d]=eA,d++}else if(L.isHemisphereLight){let eA=A.get(L);eA.skyColor.copy(L.color).multiplyScalar(j),eA.groundColor.copy(L.groundColor).multiplyScalar(j),e.hemi[M]=eA,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=LA.LTC_FLOAT_1,e.rectAreaLTC2=LA.LTC_FLOAT_2):(e.rectAreaLTC1=LA.LTC_HALF_1,e.rectAreaLTC2=LA.LTC_HALF_2)),e.ambient[0]=c,e.ambient[1]=h,e.ambient[2]=u;let N=e.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==d||N.spotLength!==_||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==R||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==S||N.numLightProbes!==I)&&(e.sun.length=f,e.directional.length=p,e.spot.length=_,e.rectArea.length=E,e.point.length=d,e.hemi.length=M,e.sunShadow.length=m,e.sunShadowMap.length=m,e.sunShadowMatrix.length=v,e.sunShadowCascade.length=v,e.directionalShadow.length=R,e.directionalShadowMap.length=R,e.directionalShadowMatrix.length=R,e.pointShadow.length=T,e.pointShadowMap.length=T,e.pointShadowMatrix.length=T,e.spotShadow.length=g,e.spotShadowMap.length=g,e.spotLightMatrix.length=g+S-U,e.spotLightMap.length=S,e.numSpotLightShadowsWithMaps=U,e.numLightProbes=I,N.sunLength=f,N.directionalLength=p,N.pointLength=d,N.spotLength=_,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=R,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=S,N.numLightProbes=I,e.version=D1++)}function l(o,c){let h=0,u=0,f=0,m=0,v=0,p=0,d=c.matrixWorldInverse;for(let _=0,E=o.length;_<E;_++){let M=o[_];if(M.isSunLight){let R=e.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(d),h++}else if(M.isDirectionalLight){let R=e.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(d),u++}else if(M.isSpotLight){let R=e.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let R=e.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),r.identity(),s.copy(M.matrixWorld),s.premultiply(d),r.extractRotation(s),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let R=e.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let R=e.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(d),p++}}}return{setup:a,setupView:l,state:e}}function _f(n){let A=new C1(n),t=[],e=[],i=[];function s(h){c.camera=h,t.length=0,e.length=0,i.length=0}function r(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){e.push(h)}function l(){A.setup(t),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function o(h){A.setupView(t,h)}let c={lightsArray:t,shadowsArray:e,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function I1(n){let A=new WeakMap;function t(i,s=0){let r=A.get(i),a;return r===void 0?(a=new _f(n),A.set(i,[a])):s>=r.length?(a=new _f(n),r.push(a)):a=r[s],a}function e(){A=new WeakMap}return{get:t,dispose:e}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L1=`uniform sampler2D shadow_pass;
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
}`,N1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],H1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],xf=new pt,Fr=new B,Zc=new B;function U1(n,A,t){let e=new ni,i=new TA,s=new TA,r=new zt,a=new io,l=new so,o={},c=t.maxTextureSize,h={[fi]:Ge,[Ge]:fi,[ae]:ae},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new TA},radius:{value:4}},vertexShader:B1,fragmentShader:L1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let d=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===lu&&(ZA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bi);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Li),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=d!==this.type;W&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=T.length;L<Y;L++){let j=T[L],J=j.shadow;if(J===void 0){ZA("WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let pA=J.getFrameExtents();i.multiply(pA),s.copy(J.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/pA.x),i.x=s.x*pA.x,J.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/pA.y),i.y=s.y*pA.y,J.mapSize.y=s.y));let eA=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=eA,J.map===null||W===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ts){if(j.isPointLight){ZA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Ke(i.x,i.y,{format:pi,type:yn,minFilter:ze,magFilter:ze,generateMipmaps:!1}),J.map.texture.name=j.name+".shadowMap",J.map.depthTexture=new Gn(i.x,i.y,ln),J.map.depthTexture.name=j.name+".shadowMapDepth",J.map.depthTexture.format=Fn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=pe,J.map.depthTexture.magFilter=pe}else j.isPointLight?(J.map=new Gr(i.x),J.map.depthTexture=new lr(i.x,xn)):(J.map=new Ke(i.x,i.y),J.map.depthTexture=new Gn(i.x,i.y,xn)),J.map.depthTexture.name=j.name+".shadowMap",J.map.depthTexture.format=Fn,this.type===Bi?(J.map.depthTexture.compareFunction=eA?Dc:Pc,J.map.depthTexture.minFilter=ze,J.map.depthTexture.magFilter=ze):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=pe,J.map.depthTexture.magFilter=pe);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let uA=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();j.isPointLight!==!0&&J.updateMatrices(j,S);let fA=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let OA=0;OA<uA;OA++){let KA=J.getCamera(OA);if(j.isPointLight){let sA=J.camera,CA=J.matrix,HA=j.distance||sA.far;HA!==sA.far&&(sA.far=HA,sA.updateProjectionMatrix()),Fr.setFromMatrixPosition(j.matrixWorld),sA.position.copy(Fr),Zc.copy(sA.position),Zc.add(N1[OA]),sA.up.copy(H1[OA]),sA.lookAt(Zc),sA.updateMatrixWorld(),CA.makeTranslation(-Fr.x,-Fr.y,-Fr.z),xf.multiplyMatrices(sA.projectionMatrix,sA.matrixWorldInverse),J._frustum.setFromProjectionMatrix(xf,sA.coordinateSystem,sA.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,OA),n.clear();else{OA===0&&(n.setRenderTarget(J.map),n.clear());let sA=J.getViewport(OA);r.set(s.x*sA.x,s.y*sA.y,s.x*sA.z,s.y*sA.w),F.viewport(r)}e=J.getFrustum(OA),M(g,S,KA,j,fA,this.type)}J.isPointLightShadow!==!0&&this.type===Ts&&_(J,S),J.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(U,I,N)};function _(T,g){let S=A.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ke(i.x,i.y,{format:pi,type:yn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,S,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,S,f,v,null)}function E(T,g,S,U){let I=null,N=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)I=N;else if(I=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=I.uuid,W=g.uuid,L=o[F];L===void 0&&(L={},o[F]=L);let Y=L[W];Y===void 0&&(Y=I.clone(),L[W]=Y,g.addEventListener("dispose",R)),I=Y}if(I.visible=g.visible,I.wireframe=g.wireframe,U===Ts?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:h[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=S}return I}function M(T,g,S,U,I,N){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Ts)&&(!T.frustumCulled||T.intersectsFrustum(e))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let L=A.update(T),Y=T.material;if(Array.isArray(Y)){let j=L.groups;for(let J=0,pA=j.length;J<pA;J++){let eA=j[J],uA=Y[eA.materialIndex];if(uA&&uA.visible){let fA=E(T,uA,U,N);T.onBeforeShadow(n,T,g,S,L,fA,eA),n.renderBufferDirect(S,null,L,fA,T,eA),T.onAfterShadow(n,T,g,S,L,fA,eA)}}}else if(Y.visible){let j=E(T,Y,U,N);T.onBeforeShadow(n,T,g,S,L,j,null),n.renderBufferDirect(S,null,L,j,T,null),T.onAfterShadow(n,T,g,S,L,j,null)}}let W=T.children;for(let L=0,Y=W.length;L<Y;L++)M(W[L],g,S,U,I,N)}function R(T){T.target.removeEventListener("dispose",R);for(let S in o){let U=o[S],I=T.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function O1(n,A){function t(){let H=!1,oA=new zt,nA=null,bA=new zt(0,0,0,0);return{setMask:function(_A){nA!==_A&&!H&&(n.colorMask(_A,_A,_A,_A),nA=_A)},setLocked:function(_A){H=_A},setClear:function(_A,MA,UA,QA,dA){dA===!0&&(_A*=QA,MA*=QA,UA*=QA),oA.set(_A,MA,UA,QA),bA.equals(oA)===!1&&(n.clearColor(_A,MA,UA,QA),bA.copy(oA))},reset:function(){H=!1,nA=null,bA.set(-1,0,0,0)}}}function e(){let H=!1,oA=!1,nA=null,bA=null,_A=null;return{setReversed:function(MA){if(oA!==MA){let UA=A.get("EXT_clip_control");MA?UA.clipControlEXT(UA.LOWER_LEFT_EXT,UA.ZERO_TO_ONE_EXT):UA.clipControlEXT(UA.LOWER_LEFT_EXT,UA.NEGATIVE_ONE_TO_ONE_EXT),oA=MA;let QA=_A;_A=null,this.setClear(QA)}},getReversed:function(){return oA},setTest:function(MA){MA?DA(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(MA){nA!==MA&&!H&&(n.depthMask(MA),nA=MA)},setFunc:function(MA){if(oA&&(MA=ku[MA]),bA!==MA){switch(MA){case Ia:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case hs:n.depthFunc(n.LEQUAL);break;case Na:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bA=MA}},setLocked:function(MA){H=MA},setClear:function(MA){_A!==MA&&(_A=MA,oA&&(MA=1-MA),n.clearDepth(MA))},reset:function(){H=!1,nA=null,bA=null,_A=null,oA=!1}}}function i(){let H=!1,oA=null,nA=null,bA=null,_A=null,MA=null,UA=null,QA=null,dA=null;return{setTest:function(VA){H||(VA?DA(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(VA){oA!==VA&&!H&&(n.stencilMask(VA),oA=VA)},setFunc:function(VA,tt,IA){(nA!==VA||bA!==tt||_A!==IA)&&(n.stencilFunc(VA,tt,IA),nA=VA,bA=tt,_A=IA)},setOp:function(VA,tt,IA){(MA!==VA||UA!==tt||QA!==IA)&&(n.stencilOp(VA,tt,IA),MA=VA,UA=tt,QA=IA)},setLocked:function(VA){H=VA},setClear:function(VA){dA!==VA&&(n.clearStencil(VA),dA=VA)},reset:function(){H=!1,oA=null,nA=null,bA=null,_A=null,MA=null,UA=null,QA=null,dA=null}}}let s=new t,r=new e,a=new i,l={},o=new WeakMap,c={},h={},u={},f=new WeakMap,m=[],v=null,p=!1,d=null,_=null,E=null,M=null,R=null,T=null,g=null,S=new jA(0,0,0),U=0,I=!1,N=null,F=null,W=null,L=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,pA=0,eA=n.getParameter(n.VERSION);eA.indexOf("WebGL")!==-1?(pA=parseFloat(/^WebGL (\d)/.exec(eA)[1]),J=pA>=1):eA.indexOf("OpenGL ES")!==-1&&(pA=parseFloat(/^OpenGL ES (\d)/.exec(eA)[1]),J=pA>=2);let uA=null,fA={},OA=n.getParameter(n.SCISSOR_BOX),KA=n.getParameter(n.VIEWPORT),sA=new zt().fromArray(OA),CA=new zt().fromArray(KA);function HA(H,oA,nA,bA){let _A=new Uint8Array(4),MA=n.createTexture();n.bindTexture(H,MA),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let UA=0;UA<nA;UA++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(oA,0,n.RGBA,1,1,bA,0,n.RGBA,n.UNSIGNED_BYTE,_A):n.texImage2D(oA+UA,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_A);return MA}let XA={};XA[n.TEXTURE_2D]=HA(n.TEXTURE_2D,n.TEXTURE_2D,1),XA[n.TEXTURE_CUBE_MAP]=HA(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),XA[n.TEXTURE_2D_ARRAY]=HA(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),XA[n.TEXTURE_3D]=HA(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),DA(n.DEPTH_TEST),r.setFunc(hs),Vt(!1),Nt(cc),DA(n.CULL_FACE),kt(Li);function DA(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function rt(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function Lt(H,oA){return u[H]!==oA?(n.bindFramebuffer(H,oA),u[H]=oA,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oA),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oA),!0):!1}function WA(H,oA){let nA=m,bA=!1;if(H){nA=f.get(oA),nA===void 0&&(nA=[],f.set(oA,nA));let _A=H.textures;if(nA.length!==_A.length||nA[0]!==n.COLOR_ATTACHMENT0){for(let MA=0,UA=_A.length;MA<UA;MA++)nA[MA]=n.COLOR_ATTACHMENT0+MA;nA.length=_A.length,bA=!0}}else nA[0]!==n.BACK&&(nA[0]=n.BACK,bA=!0);bA&&n.drawBuffers(nA)}function dt(H){return v!==H?(n.useProgram(H),v=H,!0):!1}let Mt={[Hi]:n.FUNC_ADD,[hu]:n.FUNC_SUBTRACT,[uu]:n.FUNC_REVERSE_SUBTRACT};Mt[fu]=n.MIN,Mt[du]=n.MAX;let ut={[pu]:n.ZERO,[mu]:n.ONE,[gu]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[wu]:n.SRC_ALPHA_SATURATE,[vu]:n.DST_COLOR,[xu]:n.DST_ALPHA,[_u]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[Mu]:n.ONE_MINUS_DST_COLOR,[yu]:n.ONE_MINUS_DST_ALPHA,[bu]:n.CONSTANT_COLOR,[Su]:n.ONE_MINUS_CONSTANT_COLOR,[Eu]:n.CONSTANT_ALPHA,[Tu]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(H,oA,nA,bA,_A,MA,UA,QA,dA,VA){if(H===Li){p===!0&&(rt(n.BLEND),p=!1);return}if(p===!1&&(DA(n.BLEND),p=!0),H!==cu){if(H!==d||VA!==I){if((_!==Hi||R!==Hi)&&(n.blendEquation(n.FUNC_ADD),_=Hi,R=Hi),VA)switch(H){case di:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFunc(n.ONE,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$A("WebGLState: Invalid blending: ",H);break}else switch(H){case di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hc:$A("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:$A("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$A("WebGLState: Invalid blending: ",H);break}E=null,M=null,T=null,g=null,S.set(0,0,0),U=0,d=H,I=VA}return}_A=_A||oA,MA=MA||nA,UA=UA||bA,(oA!==_||_A!==R)&&(n.blendEquationSeparate(Mt[oA],Mt[_A]),_=oA,R=_A),(nA!==E||bA!==M||MA!==T||UA!==g)&&(n.blendFuncSeparate(ut[nA],ut[bA],ut[MA],ut[UA]),E=nA,M=bA,T=MA,g=UA),(QA.equals(S)===!1||dA!==U)&&(n.blendColor(QA.r,QA.g,QA.b,dA),S.copy(QA),U=dA),d=H,I=!1}function Pt(H,oA){H.side===ae?rt(n.CULL_FACE):DA(n.CULL_FACE);let nA=H.side===Ge;oA&&(nA=!nA),Vt(nA),H.blending===di&&H.transparent===!1?kt(Li):kt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);let bA=H.stencilWrite;a.setTest(bA),bA&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),it(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?DA(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(H){N!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),N=H)}function Nt(H){H!==au?(DA(n.CULL_FACE),H!==F&&(H===cc?n.cullFace(n.BACK):H===ou?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),F=H}function Xe(H){H!==W&&(J&&n.lineWidth(H),W=H)}function it(H,oA,nA){H?(DA(n.POLYGON_OFFSET_FILL),(L!==oA||Y!==nA)&&(L=oA,Y=nA,r.getReversed()&&(oA=-oA,nA=-nA),n.polygonOffset(oA,nA))):rt(n.POLYGON_OFFSET_FILL)}function te(H){H?DA(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function Jt(H){H===void 0&&(H=n.TEXTURE0+j-1),uA!==H&&(n.activeTexture(H),uA=H)}function _e(H,oA,nA){nA===void 0&&(uA===null?nA=n.TEXTURE0+j-1:nA=uA);let bA=fA[nA];bA===void 0&&(bA={type:void 0,texture:void 0},fA[nA]=bA),(bA.type!==H||bA.texture!==oA)&&(uA!==nA&&(n.activeTexture(nA),uA=nA),n.bindTexture(H,oA||XA[H]),bA.type=H,bA.texture=oA)}function z(){let H=fA[uA];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(H){$A("WebGLState:",H)}}function Dt(){try{n.compressedTexImage3D(...arguments)}catch(H){$A("WebGLState:",H)}}function Ut(){try{n.texSubImage2D(...arguments)}catch(H){$A("WebGLState:",H)}}function xA(){try{n.texSubImage3D(...arguments)}catch(H){$A("WebGLState:",H)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){$A("WebGLState:",H)}}function qA(){try{n.compressedTexSubImage3D(...arguments)}catch(H){$A("WebGLState:",H)}}function At(){try{n.texStorage2D(...arguments)}catch(H){$A("WebGLState:",H)}}function P(){try{n.texStorage3D(...arguments)}catch(H){$A("WebGLState:",H)}}function y(){try{n.texImage2D(...arguments)}catch(H){$A("WebGLState:",H)}}function q(){try{n.texImage3D(...arguments)}catch(H){$A("WebGLState:",H)}}function mA(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function lA(H,oA){h[H]!==oA&&(n.pixelStorei(H,oA),h[H]=oA)}function yA(H){sA.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),sA.copy(H))}function SA(H){CA.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),CA.copy(H))}function iA(H,oA){let nA=o.get(oA);nA===void 0&&(nA=new WeakMap,o.set(oA,nA));let bA=nA.get(H);bA===void 0&&(bA=n.getUniformBlockIndex(oA,H.name),n.uniformBlockBinding(oA,bA,bA),nA.set(H,bA))}function rA(H,oA,nA){let _A=o.get(oA).get(H);l[_A]!==nA&&(n.bindBufferBase(n.UNIFORM_BUFFER,_A,nA),l[_A]=nA)}function vA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},uA=null,fA={},u={},l={},f=new WeakMap,m=[],v=null,p=!1,d=null,_=null,E=null,M=null,R=null,T=null,g=null,S=new jA(0,0,0),U=0,I=!1,N=null,F=null,W=null,L=null,Y=null,sA.set(0,0,n.canvas.width,n.canvas.height),CA.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:DA,disable:rt,bindFramebuffer:Lt,drawBuffers:WA,useProgram:dt,setBlending:kt,setMaterial:Pt,setFlipSided:Vt,setCullFace:Nt,setLineWidth:Xe,setPolygonOffset:it,setScissorTest:te,activeTexture:Jt,bindTexture:_e,unbindTexture:z,compressedTexImage2D:xe,compressedTexImage3D:Dt,texImage2D:y,texImage3D:q,pixelStorei:lA,getParameter:mA,updateUBOMapping:iA,uniformBlockBinding:rA,texStorage2D:At,texStorage3D:P,texSubImage2D:Ut,texSubImage3D:xA,compressedTexSubImage2D:Xt,compressedTexSubImage3D:qA,scissor:yA,viewport:SA,reset:vA}}function F1(n,A,t,e,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new TA,c=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,y){return p?new OffscreenCanvas(P,y):fs("canvas")}function _(P,y,q){let mA=1,lA=At(P);if((lA.width>q||lA.height>q)&&(mA=q/Math.max(lA.width,lA.height)),mA<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let yA=Math.floor(mA*lA.width),SA=Math.floor(mA*lA.height);u===void 0&&(u=d(yA,SA));let iA=y?d(yA,SA):u;return iA.width=yA,iA.height=SA,iA.getContext("2d").drawImage(P,0,0,yA,SA),ZA("WebGLRenderer: Texture has been resized from ("+lA.width+"x"+lA.height+") to ("+yA+"x"+SA+")."),iA}else return"data"in P&&ZA("WebGLRenderer: Image in DataTexture is too big ("+lA.width+"x"+lA.height+")."),P;return P}function E(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(P,y,q,mA,lA,yA=!1){if(P!==null){if(n[P]!==void 0)return n[P];ZA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let SA;mA&&(SA=A.get("EXT_texture_norm16"),SA||ZA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let iA=y;if(y===n.RED&&(q===n.FLOAT&&(iA=n.R32F),q===n.HALF_FLOAT&&(iA=n.R16F),q===n.UNSIGNED_BYTE&&(iA=n.R8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.R16_EXT),q===n.SHORT&&SA&&(iA=SA.R16_SNORM_EXT)),y===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.R8UI),q===n.UNSIGNED_SHORT&&(iA=n.R16UI),q===n.UNSIGNED_INT&&(iA=n.R32UI),q===n.BYTE&&(iA=n.R8I),q===n.SHORT&&(iA=n.R16I),q===n.INT&&(iA=n.R32I)),y===n.RG&&(q===n.FLOAT&&(iA=n.RG32F),q===n.HALF_FLOAT&&(iA=n.RG16F),q===n.UNSIGNED_BYTE&&(iA=n.RG8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RG16_EXT),q===n.SHORT&&SA&&(iA=SA.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RG8UI),q===n.UNSIGNED_SHORT&&(iA=n.RG16UI),q===n.UNSIGNED_INT&&(iA=n.RG32UI),q===n.BYTE&&(iA=n.RG8I),q===n.SHORT&&(iA=n.RG16I),q===n.INT&&(iA=n.RG32I)),y===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RGB8UI),q===n.UNSIGNED_SHORT&&(iA=n.RGB16UI),q===n.UNSIGNED_INT&&(iA=n.RGB32UI),q===n.BYTE&&(iA=n.RGB8I),q===n.SHORT&&(iA=n.RGB16I),q===n.INT&&(iA=n.RGB32I)),y===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(iA=n.RGBA16UI),q===n.UNSIGNED_INT&&(iA=n.RGBA32UI),q===n.BYTE&&(iA=n.RGBA8I),q===n.SHORT&&(iA=n.RGBA16I),q===n.INT&&(iA=n.RGBA32I)),y===n.RGB&&(q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RGB16_EXT),q===n.SHORT&&SA&&(iA=SA.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(iA=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(iA=n.R11F_G11F_B10F)),y===n.RGBA){let rA=yA?js:mt.getTransfer(lA);q===n.FLOAT&&(iA=n.RGBA32F),q===n.HALF_FLOAT&&(iA=n.RGBA16F),q===n.UNSIGNED_BYTE&&(iA=rA===Ct?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RGBA16_EXT),q===n.SHORT&&SA&&(iA=SA.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(iA=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(iA=n.RGB5_A1)}return(iA===n.R16F||iA===n.R32F||iA===n.RG16F||iA===n.RG32F||iA===n.RGBA16F||iA===n.RGBA32F)&&A.get("EXT_color_buffer_float"),iA}function g(P,y){let q;return P?y===null||y===xn||y===Oi?q=n.DEPTH24_STENCIL8:y===ln?q=n.DEPTH32F_STENCIL8:y===Ds&&(q=n.DEPTH24_STENCIL8,ZA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xn||y===Oi?q=n.DEPTH_COMPONENT24:y===ln?q=n.DEPTH_COMPONENT32F:y===Ds&&(q=n.DEPTH_COMPONENT16),q}function S(P,y){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==pe&&P.minFilter!==ze?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function U(P){let y=new WeakRef(P);e.get(P).__ref=y,m.add(y),v.register(P,y,y)}function I(P){let y=e.get(P).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function N(P){W(P.target)}function F(P){L(P.target)}function W(P){P.removeEventListener("dispose",N),I(P),j(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",F),I(P),pA(P)}function Y(){for(let P of m){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):W(y))}m.clear(),h.clear()}function j(P){let y=e.get(P);if(y.__webglInit===void 0)return;let q=P.source,mA=f.get(q);if(mA){let lA=mA[y.__cacheKey];lA.usedTimes--,lA.usedTimes===0&&J(P),Object.keys(mA).length===0&&f.delete(q)}e.remove(P)}function J(P){let y=e.get(P);n.deleteTexture(y.__webglTexture);let q=P.source,mA=f.get(q);delete mA[y.__cacheKey],r.memory.textures--}function pA(P){let y=e.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&W(q),P.isWebGLCubeRenderTarget)for(let lA=0;lA<6;lA++){if(Array.isArray(y.__webglFramebuffer[lA]))for(let yA=0;yA<y.__webglFramebuffer[lA].length;yA++)n.deleteFramebuffer(y.__webglFramebuffer[lA][yA]);else n.deleteFramebuffer(y.__webglFramebuffer[lA]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[lA])}else{if(Array.isArray(y.__webglFramebuffer))for(let lA=0;lA<y.__webglFramebuffer.length;lA++)n.deleteFramebuffer(y.__webglFramebuffer[lA]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lA=0;lA<y.__webglColorRenderbuffer.length;lA++)y.__webglColorRenderbuffer[lA]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[lA]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let mA=P.textures;for(let lA=0,yA=mA.length;lA<yA;lA++){let SA=e.get(mA[lA]);SA.__webglTexture&&(n.deleteTexture(SA.__webglTexture),r.memory.textures--),e.remove(mA[lA])}e.remove(P)}let eA=0;function uA(){eA=0}function fA(){return eA}function OA(P){eA=P}function KA(){let P=eA;return P>=i.maxTextures&&ZA("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),eA+=1,P}function sA(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function CA(P,y){let q=e.get(P);if(P.isVideoTexture&&Xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let mA=P.image;if(mA===null)ZA("WebGLRenderer: Texture marked for update but no image data found.");else if(mA.complete===!1)ZA("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(q,P,y);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+y)}function HA(P,y){let q=e.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Pt(q,P,y);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+y)}function XA(P,y){let q=e.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Pt(q,P,y);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+y)}function DA(P,y){let q=e.get(P);if(P.version>0&&q.__version!==P.version){Vt(q,P,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+y)}let rt={[Ei]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Lt={[pe]:n.NEAREST,[Ru]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[wo]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},WA={[Lu]:n.NEVER,[Rc]:n.ALWAYS,[Nu]:n.LESS,[Pc]:n.LEQUAL,[Hu]:n.EQUAL,[Dc]:n.GEQUAL,[Uu]:n.GREATER,[Ou]:n.NOTEQUAL};function dt(P,y){if(y.type===ln&&A.has("OES_texture_float_linear")===!1&&(y.magFilter===ze||y.magFilter===wo||y.magFilter===Cr||y.magFilter===Wn||y.minFilter===ze||y.minFilter===wo||y.minFilter===Cr||y.minFilter===Wn)&&ZA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,rt[y.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,rt[y.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,rt[y.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Lt[y.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Lt[y.minFilter]),y.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,WA[y.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pe||y.minFilter!==Cr&&y.minFilter!==Wn||y.type===ln&&A.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||e.get(y).__currentAnisotropy){let q=A.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),e.get(y).__currentAnisotropy=y.anisotropy}}}function Mt(P,y){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",N),U(y));let mA=y.source,lA=f.get(mA);lA===void 0&&(lA={},f.set(mA,lA));let yA=sA(y);if(yA!==P.__cacheKey){lA[yA]===void 0&&(lA[yA]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,q=!0),lA[yA].usedTimes++;let SA=lA[P.__cacheKey];SA!==void 0&&(lA[P.__cacheKey].usedTimes--,SA.usedTimes===0&&J(y)),P.__cacheKey=yA,P.__webglTexture=lA[yA].texture}return q}function ut(P,y,q){return Math.floor(Math.floor(P/q)/y)}function kt(P,y,q,mA){let yA=P.updateRanges;if(yA.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,q,mA,y.data);else{yA.sort((H,oA)=>H.start-oA.start);let SA=0;for(let H=1;H<yA.length;H++){let oA=yA[SA],nA=yA[H],bA=oA.start+oA.count,_A=ut(nA.start,y.width,4),MA=ut(oA.start,y.width,4);nA.start<=bA+1&&_A===MA&&ut(nA.start+nA.count-1,y.width,4)===_A?oA.count=Math.max(oA.count,nA.start+nA.count-oA.start):(++SA,yA[SA]=nA)}yA.length=SA+1;let iA=t.getParameter(n.UNPACK_ROW_LENGTH),rA=t.getParameter(n.UNPACK_SKIP_PIXELS),vA=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let H=0,oA=yA.length;H<oA;H++){let nA=yA[H],bA=Math.floor(nA.start/4),_A=Math.ceil(nA.count/4),MA=bA%y.width,UA=Math.floor(bA/y.width),QA=_A,dA=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,MA),t.pixelStorei(n.UNPACK_SKIP_ROWS,UA),t.texSubImage2D(n.TEXTURE_2D,0,MA,UA,QA,dA,q,mA,y.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,iA),t.pixelStorei(n.UNPACK_SKIP_PIXELS,rA),t.pixelStorei(n.UNPACK_SKIP_ROWS,vA)}}function Pt(P,y,q){let mA=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(mA=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(mA=n.TEXTURE_3D);let lA=Mt(P,y),yA=y.source;t.bindTexture(mA,P.__webglTexture,n.TEXTURE0+q);let SA=e.get(yA);if(yA.version!==SA.__version||lA===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let dA=mt.getPrimaries(mt.workingColorSpace),VA=y.colorSpace===Yn?null:mt.getPrimaries(y.colorSpace),tt=y.colorSpace===Yn||dA===VA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let rA=_(y.image,!1,i.maxTextureSize);rA=qA(y,rA);let vA=s.convert(y.format,y.colorSpace),H=s.convert(y.type),oA=T(y.internalFormat,vA,H,y.normalized,y.colorSpace,y.isVideoTexture);dt(mA,y);let nA,bA=y.mipmaps,_A=y.isVideoTexture!==!0,MA=SA.__version===void 0||lA===!0,UA=yA.dataReady,QA=S(y,rA);if(y.isDepthTexture)oA=g(y.format===Xn,y.type),MA&&(_A?t.texStorage2D(n.TEXTURE_2D,1,oA,rA.width,rA.height):t.texImage2D(n.TEXTURE_2D,0,oA,rA.width,rA.height,0,vA,H,null));else if(y.isDataTexture)if(bA.length>0){_A&&MA&&t.texStorage2D(n.TEXTURE_2D,QA,oA,bA[0].width,bA[0].height);for(let dA=0,VA=bA.length;dA<VA;dA++)nA=bA[dA],_A?UA&&t.texSubImage2D(n.TEXTURE_2D,dA,0,0,nA.width,nA.height,vA,H,nA.data):t.texImage2D(n.TEXTURE_2D,dA,oA,nA.width,nA.height,0,vA,H,nA.data);y.generateMipmaps=!1}else _A?(MA&&t.texStorage2D(n.TEXTURE_2D,QA,oA,rA.width,rA.height),UA&&kt(y,rA,vA,H)):t.texImage2D(n.TEXTURE_2D,0,oA,rA.width,rA.height,0,vA,H,rA.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_A&&MA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,QA,oA,bA[0].width,bA[0].height,rA.depth);for(let dA=0,VA=bA.length;dA<VA;dA++)if(nA=bA[dA],y.format!==vn)if(vA!==null)if(_A){if(UA)if(y.layerUpdates.size>0){let tt=Gc(nA.width,nA.height,y.format,y.type);for(let IA of y.layerUpdates){let wt=nA.data.subarray(IA*tt/nA.data.BYTES_PER_ELEMENT,(IA+1)*tt/nA.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dA,0,0,IA,nA.width,nA.height,1,vA,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dA,0,0,0,nA.width,nA.height,rA.depth,vA,nA.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dA,oA,nA.width,nA.height,rA.depth,0,nA.data,0,0);else ZA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _A?UA&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,dA,0,0,0,nA.width,nA.height,rA.depth,vA,H,nA.data):t.texImage3D(n.TEXTURE_2D_ARRAY,dA,oA,nA.width,nA.height,rA.depth,0,vA,H,nA.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_A&&MA&&t.texStorage2D(n.TEXTURE_2D,QA,oA,bA[0].width,bA[0].height);for(let dA=0,VA=bA.length;dA<VA;dA++)nA=bA[dA],y.format!==vn?vA!==null?_A?UA&&t.compressedTexSubImage2D(n.TEXTURE_2D,dA,0,0,nA.width,nA.height,vA,nA.data):t.compressedTexImage2D(n.TEXTURE_2D,dA,oA,nA.width,nA.height,0,nA.data):ZA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_A?UA&&t.texSubImage2D(n.TEXTURE_2D,dA,0,0,nA.width,nA.height,vA,H,nA.data):t.texImage2D(n.TEXTURE_2D,dA,oA,nA.width,nA.height,0,vA,H,nA.data)}else if(y.isDataArrayTexture)if(_A){if(MA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,QA,oA,rA.width,rA.height,rA.depth),UA)if(y.layerUpdates.size>0){let dA=Gc(rA.width,rA.height,y.format,y.type);for(let VA of y.layerUpdates){let tt=rA.data.subarray(VA*dA/rA.data.BYTES_PER_ELEMENT,(VA+1)*dA/rA.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,VA,rA.width,rA.height,1,vA,H,tt)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rA.width,rA.height,rA.depth,vA,H,rA.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oA,rA.width,rA.height,rA.depth,0,vA,H,rA.data);else if(y.isData3DTexture)_A?(MA&&t.texStorage3D(n.TEXTURE_3D,QA,oA,rA.width,rA.height,rA.depth),UA&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rA.width,rA.height,rA.depth,vA,H,rA.data)):t.texImage3D(n.TEXTURE_3D,0,oA,rA.width,rA.height,rA.depth,0,vA,H,rA.data);else if(y.isFramebufferTexture){if(MA)if(_A)t.texStorage2D(n.TEXTURE_2D,QA,oA,rA.width,rA.height);else{let dA=rA.width,VA=rA.height;for(let tt=0;tt<QA;tt++)t.texImage2D(n.TEXTURE_2D,tt,oA,dA,VA,0,vA,H,null),dA>>=1,VA>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let dA=n.canvas;if(dA.hasAttribute("layoutsubtree")||dA.setAttribute("layoutsubtree","true"),rA.parentNode!==dA){dA.appendChild(rA),h.add(y),dA.onpaint=VA=>{let tt=VA.changedElements;for(let IA of h)tt.includes(IA.image)&&(IA.needsUpdate=!0)},dA.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rA);else{let tt=n.RGBA,IA=n.RGBA,wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,IA,wt,rA)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(bA.length>0){if(_A&&MA){let dA=At(bA[0]);t.texStorage2D(n.TEXTURE_2D,QA,oA,dA.width,dA.height)}for(let dA=0,VA=bA.length;dA<VA;dA++)nA=bA[dA],_A?UA&&t.texSubImage2D(n.TEXTURE_2D,dA,0,0,vA,H,nA):t.texImage2D(n.TEXTURE_2D,dA,oA,vA,H,nA);y.generateMipmaps=!1}else if(_A){if(MA){let dA=At(rA);t.texStorage2D(n.TEXTURE_2D,QA,oA,dA.width,dA.height)}UA&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,vA,H,rA)}else t.texImage2D(n.TEXTURE_2D,0,oA,vA,H,rA);E(y)&&y.mipmapsAutoUpdate===!0&&M(mA),SA.__version=yA.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Vt(P,y,q){if(y.image.length!==6)return;let mA=Mt(P,y),lA=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let yA=e.get(lA);if(lA.version!==yA.__version||mA===!0){t.activeTexture(n.TEXTURE0+q);let SA=mt.getPrimaries(mt.workingColorSpace),iA=y.colorSpace===Yn?null:mt.getPrimaries(y.colorSpace),rA=y.colorSpace===Yn||SA===iA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rA);let vA=y.isCompressedTexture||y.image[0].isCompressedTexture,H=y.image[0]&&y.image[0].isDataTexture,oA=[];for(let IA=0;IA<6;IA++)!vA&&!H?oA[IA]=_(y.image[IA],!0,i.maxCubemapSize):oA[IA]=H?y.image[IA].image:y.image[IA],oA[IA]=qA(y,oA[IA]);let nA=oA[0],bA=s.convert(y.format,y.colorSpace),_A=s.convert(y.type),MA=T(y.internalFormat,bA,_A,y.normalized,y.colorSpace),UA=y.isVideoTexture!==!0,QA=yA.__version===void 0||mA===!0,dA=lA.dataReady,VA=S(y,nA);dt(n.TEXTURE_CUBE_MAP,y);let tt;if(y.isDepthTexture){if(MA=g(y.format===Xn,y.type),QA)if(UA)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,MA,nA.width,nA.height);else for(let IA=0;IA<6;IA++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,0,MA,nA.width,nA.height,0,bA,_A,null)}else if(vA){UA&&QA&&t.texStorage2D(n.TEXTURE_CUBE_MAP,VA,MA,nA.width,nA.height);for(let IA=0;IA<6;IA++){tt=oA[IA].mipmaps;for(let wt=0;wt<tt.length;wt++){let Yt=tt[wt];y.format!==vn?bA!==null?UA?dA&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt,0,0,Yt.width,Yt.height,bA,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt,MA,Yt.width,Yt.height,0,Yt.data):ZA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):UA?dA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt,0,0,Yt.width,Yt.height,bA,_A,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt,MA,Yt.width,Yt.height,0,bA,_A,Yt.data)}}}else{if(tt=y.mipmaps,UA&&QA){tt.length>0&&VA++;let IA=At(oA[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,VA,MA,IA.width,IA.height)}for(let IA=0;IA<6;IA++)if(H){UA?dA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,0,0,0,oA[IA].width,oA[IA].height,bA,_A,oA[IA].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,0,MA,oA[IA].width,oA[IA].height,0,bA,_A,oA[IA].data);for(let wt=0;wt<tt.length;wt++){let Se=tt[wt].image[IA].image;UA?dA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt+1,0,0,Se.width,Se.height,bA,_A,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt+1,MA,Se.width,Se.height,0,bA,_A,Se.data)}}else{UA?dA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,0,0,0,bA,_A,oA[IA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,0,MA,bA,_A,oA[IA]);for(let wt=0;wt<tt.length;wt++){let Yt=tt[wt];UA?dA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt+1,0,0,bA,_A,Yt.image[IA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+IA,wt+1,MA,bA,_A,Yt.image[IA])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),yA.__version=lA.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Nt(P,y,q,mA,lA,yA){let SA=s.convert(q.format,q.colorSpace),iA=s.convert(q.type),rA=T(q.internalFormat,SA,iA,q.normalized,q.colorSpace),vA=e.get(y),H=e.get(q);if(H.__renderTarget=y,!vA.__hasExternalTextures){let oA=Math.max(1,y.width>>yA),nA=Math.max(1,y.height>>yA);lA===n.TEXTURE_3D||lA===n.TEXTURE_2D_ARRAY?t.texImage3D(lA,yA,rA,oA,nA,y.depth,0,SA,iA,null):t.texImage2D(lA,yA,rA,oA,nA,0,SA,iA,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),xA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mA,lA,H.__webglTexture,0,Ut(y)):(lA===n.TEXTURE_2D||lA>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lA<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mA,lA,H.__webglTexture,yA),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(P,y,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),y.depthBuffer){let mA=y.depthTexture,lA=mA&&mA.isDepthTexture?mA.type:null,yA=g(y.stencilBuffer,lA),SA=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xA(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(y),yA,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(y),yA,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,yA,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,SA,n.RENDERBUFFER,P)}else{let mA=y.textures;for(let lA=0;lA<mA.length;lA++){let yA=mA[lA],SA=s.convert(yA.format,yA.colorSpace),iA=s.convert(yA.type),rA=T(yA.internalFormat,SA,iA,yA.normalized,yA.colorSpace);xA(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(y),rA,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(y),rA,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,rA,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(P,y,q){let mA=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lA=e.get(y.depthTexture);lA.__renderTarget=y;let yA=mA?y.depthTexture.image[0]:y.depthTexture.image;(!lA.__webglTexture||yA.width!==y.width||yA.height!==y.height)&&(yA.width=y.width,yA.height=y.height,y.depthTexture.needsUpdate=!0),mA?DA(y.depthTexture,0):CA(y.depthTexture,0);let SA=lA.__webglTexture,iA=Ut(y),rA=mA?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,vA=y.depthTexture.format===Xn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fn)xA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vA,rA,SA,0,iA):n.framebufferTexture2D(n.FRAMEBUFFER,vA,rA,SA,0);else if(y.depthTexture.format===Xn)xA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vA,rA,SA,0,iA):n.framebufferTexture2D(n.FRAMEBUFFER,vA,rA,SA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(P){let y=e.get(P),q=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let mA=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),mA){let lA=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,mA.removeEventListener("dispose",lA)};mA.addEventListener("dispose",lA),y.__depthDisposeCallback=lA}y.__boundDepthTexture=mA}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let mA=0;mA<6;mA++)it(y.__webglFramebuffer[mA],P,mA);else P.texture.mipmaps.length>0?it(y.__webglFramebuffer[0],P,0):it(y.__webglFramebuffer,P,0);else if(q){y.__webglDepthbuffer=[];for(let mA=0;mA<6;mA++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[mA]),y.__webglDepthbuffer[mA]===void 0)y.__webglDepthbuffer[mA]=n.createRenderbuffer(),Xe(y.__webglDepthbuffer[mA],P,!1);else{let lA=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yA=y.__webglDepthbuffer[mA];n.bindRenderbuffer(n.RENDERBUFFER,yA),n.framebufferRenderbuffer(n.FRAMEBUFFER,lA,n.RENDERBUFFER,yA)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xe(y.__webglDepthbuffer,P,!1);else{let lA=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yA=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yA),n.framebufferRenderbuffer(n.FRAMEBUFFER,lA,n.RENDERBUFFER,yA)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(P,y,q){let mA=e.get(P);y!==void 0&&Nt(mA.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&te(P)}function _e(P){let y=P.texture,q=e.get(P),mA=e.get(y);P.addEventListener("dispose",F),U(P);let lA=P.textures,yA=P.isWebGLCubeRenderTarget===!0,SA=lA.length>1;if(SA||(mA.__webglTexture===void 0&&(mA.__webglTexture=n.createTexture()),mA.__version=y.version,r.memory.textures++),yA){q.__webglFramebuffer=[];for(let iA=0;iA<6;iA++)if(y.mipmaps.length>0){q.__webglFramebuffer[iA]=[];for(let rA=0;rA<y.mipmaps.length;rA++)q.__webglFramebuffer[iA][rA]=n.createFramebuffer()}else q.__webglFramebuffer[iA]=n.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let iA=0;iA<y.mipmaps.length;iA++)q.__webglFramebuffer[iA]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(SA)for(let iA=0,rA=lA.length;iA<rA;iA++){let vA=e.get(lA[iA]);vA.__webglTexture===void 0&&(vA.__webglTexture=n.createTexture(),r.memory.textures++)}if(P.samples>0&&xA(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let iA=0;iA<lA.length;iA++){let rA=lA[iA];q.__webglColorRenderbuffer[iA]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[iA]);let vA=s.convert(rA.format,rA.colorSpace),H=s.convert(rA.type),oA=T(rA.internalFormat,vA,H,rA.normalized,rA.colorSpace,P.isXRRenderTarget===!0),nA=Ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,nA,oA,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+iA,n.RENDERBUFFER,q.__webglColorRenderbuffer[iA])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yA){t.bindTexture(n.TEXTURE_CUBE_MAP,mA.__webglTexture),dt(n.TEXTURE_CUBE_MAP,y);for(let iA=0;iA<6;iA++)if(y.mipmaps.length>0)for(let rA=0;rA<y.mipmaps.length;rA++)Nt(q.__webglFramebuffer[iA][rA],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+iA,rA);else Nt(q.__webglFramebuffer[iA],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+iA,0);E(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(SA){for(let iA=0,rA=lA.length;iA<rA;iA++){let vA=lA[iA],H=e.get(vA),oA=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oA=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oA,H.__webglTexture),dt(oA,vA),Nt(q.__webglFramebuffer,P,vA,n.COLOR_ATTACHMENT0+iA,oA,0),E(vA)&&M(oA)}t.unbindTexture()}else{let iA=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(iA=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(iA,mA.__webglTexture),dt(iA,y),y.mipmaps.length>0)for(let rA=0;rA<y.mipmaps.length;rA++)Nt(q.__webglFramebuffer[rA],P,y,n.COLOR_ATTACHMENT0,iA,rA);else Nt(q.__webglFramebuffer,P,y,n.COLOR_ATTACHMENT0,iA,0);E(y)?M(iA):y.mipmaps.length>0&&n.texParameteri(iA,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&te(P)}function z(P){let y=P.textures;for(let q=0,mA=y.length;q<mA;q++){let lA=y[q];if(E(lA)&&lA.mipmapsAutoUpdate===!0){let yA=R(P),SA=e.get(lA).__webglTexture;t.bindTexture(yA,SA),M(yA),t.unbindTexture()}}}let xe=[];function Dt(P){if(P.samples>0){if(xA(P)===!1){let y=P.textures,q=P.width,mA=P.height,lA=n.COLOR_BUFFER_BIT,yA=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,SA=e.get(P),iA=y.length>1;if(iA)for(let vA=0;vA<y.length;vA++)t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,SA.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglFramebuffer);for(let vA=0;vA<y.length;vA++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lA|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lA|=n.STENCIL_BUFFER_BIT)),iA){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,SA.__webglColorRenderbuffer[vA]);let H=e.get(y[vA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,q,mA,0,0,q,mA,lA,n.NEAREST),l===!0&&(xe.length=0,xe.push(n.COLOR_ATTACHMENT0+vA),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xe.push(yA),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),iA)for(let vA=0;vA<y.length;vA++){t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.RENDERBUFFER,SA.__webglColorRenderbuffer[vA]);let H=e.get(y[vA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ut(P){return Math.min(i.maxSamples,P.samples)}function xA(P){let y=e.get(P);return P.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Xt(P){let y=r.render.frame;c.get(P)!==y&&(c.set(P,y),P.update())}function qA(P,y){let q=P.colorSpace,mA=P.format,lA=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Qs&&q!==Yn&&(mt.getTransfer(q)===Ct?(mA!==vn||lA!==Ve)&&ZA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$A("WebGLTextures: Unsupported texture color space:",q)),y}function At(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(o.width=P.naturalWidth||P.width,o.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(o.width=P.displayWidth,o.height=P.displayHeight):(o.width=P.width,o.height=P.height),o}this.allocateTextureUnit=KA,this.resetTextureUnits=uA,this.getTextureUnits=fA,this.setTextureUnits=OA,this.setTexture2D=CA,this.setTexture2DArray=HA,this.setTexture3D=XA,this.setTextureCube=DA,this.rebindTextures=Jt,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=xA,this.dispose=Y}function z1(n,A){function t(e,i=Yn){let s,r=mt.getTransfer(i);if(e===Ve)return n.UNSIGNED_BYTE;if(e===So)return n.UNSIGNED_SHORT_4_4_4_4;if(e===Eo)return n.UNSIGNED_SHORT_5_5_5_1;if(e===bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===Sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(e===Mc)return n.BYTE;if(e===wc)return n.SHORT;if(e===Ds)return n.UNSIGNED_SHORT;if(e===bo)return n.INT;if(e===xn)return n.UNSIGNED_INT;if(e===ln)return n.FLOAT;if(e===yn)return n.HALF_FLOAT;if(e===Ec)return n.ALPHA;if(e===Tc)return n.RGB;if(e===vn)return n.RGBA;if(e===Fn)return n.DEPTH_COMPONENT;if(e===Xn)return n.DEPTH_STENCIL;if(e===To)return n.RED;if(e===Po)return n.RED_INTEGER;if(e===pi)return n.RG;if(e===Do)return n.RG_INTEGER;if(e===Ro)return n.RGBA_INTEGER;if(e===Ir||e===Br||e===Lr||e===Nr)if(r===Ct)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===Ir)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===Ir)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Lr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Nr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===Co||e===Io||e===Bo||e===Lo)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===No||e===Ho||e===Uo||e===Oo||e===Fo||e===Hr||e===zo)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===No||e===Ho)return r===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===Uo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(e===Oo)return s.COMPRESSED_R11_EAC;if(e===Fo)return s.COMPRESSED_SIGNED_R11_EAC;if(e===Hr)return s.COMPRESSED_RG11_EAC;if(e===zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===Go||e===ko||e===Vo||e===Wo||e===Xo||e===Yo||e===qo||e===Zo||e===Jo||e===Ko||e===$o||e===Qo||e===jo||e===Al)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===Go)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===ko)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Vo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Wo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Xo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Yo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===qo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Zo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Jo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Ko)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===$o)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Qo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===jo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Al)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===tl||e===el||e===nl)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===tl)return r===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===il||e===sl||e===Ur||e===rl)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===il)return s.COMPRESSED_RED_RGTC1_EXT;if(e===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Ur)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===Oi?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){let e=new cr(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=e}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new on({vertexShader:G1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ri(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends gn{constructor(A,t){super();let e=this,i=null,s=1,r=null,a="local-floor",l=1,o=null,c=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding!="undefined",p=new th,d={},_=t.getContextAttributes(),E=null,M=null,R=[],T=[],g=new TA,S=null,U=null,I=new Fe;I.viewport=new zt;let N=new Fe;N.viewport=new zt;let F=[I,N],W=new _o,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(sA){let CA=R[sA];return CA===void 0&&(CA=new _s,R[sA]=CA),CA.getTargetRaySpace()},this.getControllerGrip=function(sA){let CA=R[sA];return CA===void 0&&(CA=new _s,R[sA]=CA),CA.getGripSpace()},this.getHand=function(sA){let CA=R[sA];return CA===void 0&&(CA=new _s,R[sA]=CA),CA.getHandSpace()};function j(sA){let CA=T.indexOf(sA.inputSource);if(CA===-1)return;let HA=R[CA];HA!==void 0&&(HA.update(sA.inputSource,sA.frame,o||r),HA.dispatchEvent({type:sA.type,data:sA.inputSource}))}function J(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",pA);for(let sA=0;sA<R.length;sA++){let CA=T[sA];CA!==null&&(T[sA]=null,R[sA].disconnect(CA))}L=null,Y=null,p.reset();for(let sA in d)delete d[sA];if(A.setRenderTarget(E),f=null,u=null,h=null,i=null,M=null,KA.stop(),e.isPresenting=!1,A.setPixelRatio(S),A.setSize(g.width,g.height,!1),U!==null){let sA=U.camera;sA.fov=U.fov,sA.zoom=U.zoom,sA.updateProjectionMatrix(),U=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(sA){s=sA,e.isPresenting===!0&&ZA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(sA){a=sA,e.isPresenting===!0&&ZA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(sA){o=sA},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(sA){if(i=sA,i!==null){if(E=A.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",J),i.addEventListener("inputsourceschange",pA),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=A.getPixelRatio(),A.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let HA=null,XA=null,DA=null;_.depth&&(DA=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,HA=_.stencil?Xn:Fn,XA=_.stencil?Oi:xn);let rt={colorFormat:t.RGBA8,depthFormat:DA,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(rt),i.updateRenderState({layers:[u]}),A.setPixelRatio(1),A.setSize(u.textureWidth,u.textureHeight,!1),M=new Ke(u.textureWidth,u.textureHeight,{format:vn,type:Ve,depthTexture:new Gn(u.textureWidth,u.textureHeight,XA,void 0,void 0,void 0,void 0,void 0,void 0,HA),stencilBuffer:_.stencil,colorSpace:A.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let HA={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,HA),i.updateRenderState({baseLayer:f}),A.setPixelRatio(1),A.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ke(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Ve,colorSpace:A.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),o=null,r=await i.requestReferenceSpace(a),KA.setContext(i),KA.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pA(sA){for(let CA=0;CA<sA.removed.length;CA++){let HA=sA.removed[CA],XA=T.indexOf(HA);XA>=0&&(T[XA]=null,R[XA].disconnect(HA))}for(let CA=0;CA<sA.added.length;CA++){let HA=sA.added[CA],XA=T.indexOf(HA);if(XA===-1){for(let rt=0;rt<R.length;rt++)if(rt>=T.length){T.push(HA),XA=rt;break}else if(T[rt]===null){T[rt]=HA,XA=rt;break}if(XA===-1)break}let DA=R[XA];DA&&DA.connect(HA)}}function eA(sA,CA){CA===null?sA.matrixWorld.copy(sA.matrix):sA.matrixWorld.multiplyMatrices(CA.matrixWorld,sA.matrix),sA.matrixWorldInverse.copy(sA.matrixWorld).invert()}this.updateCamera=function(sA){if(i===null)return;let CA=sA.near,HA=sA.far;p.texture!==null&&(p.depthNear>0&&(CA=p.depthNear),p.depthFar>0&&(HA=p.depthFar)),W.near=N.near=I.near=CA,W.far=N.far=I.far=HA,(L!==W.near||Y!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,Y=W.far),W.layers.mask=sA.layers.mask|6,I.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;let XA=sA.parent,DA=W.cameras;eA(W,XA);for(let rt=0;rt<DA.length;rt++)eA(DA[rt],XA);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&sA.isPerspectiveCamera&&(U={camera:sA,fov:sA.fov,zoom:sA.zoom}),uA(sA,W,XA)};function uA(sA,CA,HA){HA===null?sA.matrix.copy(CA.matrixWorld):(sA.matrix.copy(HA.matrixWorld),sA.matrix.invert(),sA.matrix.multiply(CA.matrixWorld)),sA.matrix.decompose(sA.position,sA.quaternion,sA.scale),sA.updateMatrixWorld(!0),sA.projectionMatrix.copy(CA.projectionMatrix),sA.projectionMatrixInverse.copy(CA.projectionMatrixInverse),sA.isPerspectiveCamera&&(sA.fov=ps*2*Math.atan(1/sA.projectionMatrix.elements[5]),sA.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(sA){l=sA,u!==null&&(u.fixedFoveation=sA),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=sA)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(sA){return d[sA]};let fA=null;function OA(sA,CA){if(c=CA.getViewerPose(o||r),m=CA,c!==null){let HA=c.views;f!==null&&(A.setRenderTargetFramebuffer(M,f.framebuffer),A.setRenderTarget(M));let XA=!1;HA.length!==W.cameras.length&&(W.cameras.length=0,XA=!0);for(let WA=0;WA<HA.length;WA++){let dt=HA[WA],Mt=null;if(f!==null)Mt=f.getViewport(dt);else{let kt=h.getViewSubImage(u,dt);Mt=kt.viewport,WA===0&&(A.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),A.setRenderTarget(M))}let ut=F[WA];ut===void 0&&(ut=new Fe,ut.layers.enable(WA),ut.viewport=new zt,F[WA]=ut),ut.matrix.fromArray(dt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(dt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),WA===0&&(W.matrix.copy(ut.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),XA===!0&&W.cameras.push(ut)}let DA=i.enabledFeatures;if(DA&&DA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=e.getBinding();let WA=h.getDepthInformation(HA[0]);WA&&WA.isValid&&WA.texture&&p.init(WA,i.renderState)}if(DA&&DA.includes("camera-access")&&v){A.state.unbindTexture(),h=e.getBinding();for(let WA=0;WA<HA.length;WA++){let dt=HA[WA].camera;if(dt){let Mt=d[dt];Mt||(Mt=new cr,d[dt]=Mt);let ut=h.getCameraImage(dt);Mt.sourceTexture=ut}}}}for(let HA=0;HA<R.length;HA++){let XA=T[HA],DA=R[HA];XA!==null&&DA!==void 0&&DA.update(XA,CA,o||r)}fA&&fA(sA,CA),CA.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:CA}),m=null}let KA=new yf;KA.setAnimationLoop(OA),this.setAnimationLoop=function(sA){fA=sA},this.dispose=function(){}}},V1=new pt,Rf=new st;Rf.set(-1,0,0,0,1,0,0,0,1);function W1(n,A){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function e(p,d){d.color.getRGB(p.fogColor.value,Oc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,_,E,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(p,d):d.isMeshLambertMaterial?(s(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),v(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,E):d.isSpriteMaterial?o(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ge&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ge&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=A.get(d),E=_.envMap,M=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rf),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let _=A.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function X1(n,A,t,e){let i={},s={};function r(_,E){let M=E.program;e.uniformBlockBinding(_,M,i[_.id])}function a(_,E){let M=i[_.id];M===void 0&&(m(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",p));let R=E.program;e.updateUBOMapping(_,R);let T=A.render.frame;s[_.id]!==T&&(o(_),s[_.id]=T)}function l(_){let E=n.createBuffer(),M=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function o(_){let E=i[_.id],M=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,g=M.length;T<g;T++){let S=M[T];if(Array.isArray(S))for(let U=0,I=S.length;U<I;U++)c(S[U],T,U,R);else c(S,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,E,M,R){if(u(_,E,M,R)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let U=0;U<g.length;U++){let I=g[U],N=v(I,!0);h(I,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function h(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function u(_,E,M,R){let T=_.value,g=E+"_"+M;if(Array.isArray(T)){R[g]===void 0&&(R[g]=[]);let S=R[g],U=!1;for(let I=0;I<T.length;I++)f(T[I],S,I)===!0&&(U=!0);return U}return f(T,R,g)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let R=E[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let E=_.uniforms,M=0,R=16;for(let g=0,S=E.length;g<S;g++){let U=Array.isArray(E[g])?E[g]:[E[g]];for(let I=0,N=U.length;I<N;I++){let F=U[I],W=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(E[g])||Array.isArray(F.value),Y=M;for(let J=0,pA=W.length;J<pA;J++){let eA=W[J],uA=v(eA,L),fA=M%R,OA=fA%uA.boundary,KA=fA+OA;M+=OA,KA!==0&&R-KA<uA.storage&&(M+=R-KA),J===0&&(Y=M),M+=uA.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((M-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let T=M%R;return T>0&&(M+=R-T),_.__size=M,_.__cache={},this}function v(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ZA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ZA("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let E=_.target;E.removeEventListener("dispose",p),n.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function d(){for(let _ in i)n.deleteBuffer(i[_]);i={},s={}}return{bind:r,update:a,dispose:d}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function q1(){return Pn===null&&(Pn=new rr(Y1,16,16,pi,yn),Pn.name="DFG_LUT",Pn.minFilter=ze,Pn.magFilter=ze,Pn.wrapS=Sn,Pn.wrapT=Sn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var hl=class{constructor(A={}){let{canvas:t=Fu(),context:e=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ve}=A;this.isWebGLRenderer=!0;let m;if(e!==null){if(typeof WebGLRenderingContext!="undefined"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=e.getContextAttributes().alpha}else m=r;let v=f,p=new Set([Ro,Do,Po]),d=new Set([Ve,xn,Ds,Oi,So,Eo]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,T=null,g=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,F=null,W=null,L=null,Y=null;this._outputColorSpace=de;let j=0,J=0,pA=null,eA=-1,uA=null,fA=new zt,OA=new zt,KA=null,sA=new jA(0),CA=0,HA=t.width,XA=t.height,DA=1,rt=null,Lt=null,WA=new zt(0,0,HA,XA),dt=new zt(0,0,HA,XA),Mt=!1,ut=new ni,kt=new Xa,Pt=!1,Vt=!1,Nt=new pt,Xe=new B,it=new zt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function _e(){return pA===null?DA:1}let z=e;function xe(w,O){return t.getContext(w,O)}let Dt,Ut,xA,Xt,qA,At,P,y,q,mA,lA,yA,SA,iA,rA,vA,H,oA,nA,bA,_A,MA,UA;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",VA,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",IA,!1),z===null){let O="webgl2";if(z=xe(O,w),z===null)throw xe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}QA()}catch(w){throw t.removeEventListener("webglcontextlost",VA,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",IA,!1),$A("WebGLRenderer: "+w.message),w}function QA(){Dt=new ig(z),Dt.init(),_A=new z1(z,Dt),Ut=new q0(z,Dt,A,_A),xA=new O1(z,Dt),Ut.reversedDepthBuffer&&u&&xA.buffers.depth.setReversed(!0),W=z.createFramebuffer(),L=z.createFramebuffer(),Y=z.createFramebuffer(),Xt=new ag(z),qA=new b1,At=new F1(z,Dt,xA,qA,Ut,_A,Xt),P=new ng(I),y=new lp(z),MA=new X0(z,y),q=new sg(z,y,Xt,MA),mA=new lg(z,q,y,MA,Xt),oA=new og(z,Ut,At),rA=new Z0(qA),lA=new w1(I,P,Dt,Ut,MA,rA),yA=new W1(I,qA),SA=new E1,iA=new I1(Dt),H=new W0(I,P,xA,mA,m,l),vA=new U1(I,mA,Ut),UA=new X1(z,Xt,Ut,xA),nA=new Y0(z,Dt,Xt),bA=new rg(z,Dt,Xt),Xt.programs=lA.programs,I.capabilities=Ut,I.extensions=Dt,I.properties=qA,I.renderLists=SA,I.shadowMap=vA,I.state=xA,I.info=Xt}v!==Ve&&(U=new hg(v,t.width,t.height,a,i,s));let dA=new eh(I,z);this.xr=dA,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return DA},this.setPixelRatio=function(w){w!==void 0&&(DA=w,this.setSize(HA,XA,!1))},this.getSize=function(w){return w.set(HA,XA)},this.setSize=function(w,O,AA=!0){if(dA.isPresenting){ZA("WebGLRenderer: Can't change size while VR device is presenting.");return}HA=w,XA=O,t.width=Math.floor(w*DA),t.height=Math.floor(O*DA),AA===!0&&(t.style.width=w+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(HA*DA,XA*DA).floor()},this.setDrawingBufferSize=function(w,O,AA){HA=w,XA=O,DA=AA,t.width=Math.floor(w*AA),t.height=Math.floor(O*AA),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===Ve){$A("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ZA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(fA)},this.getViewport=function(w){return w.copy(WA)},this.setViewport=function(w,O,AA,X){w.isVector4?WA.set(w.x,w.y,w.z,w.w):WA.set(w,O,AA,X),xA.viewport(fA.copy(WA).multiplyScalar(_e()).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,O,AA,X){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,O,AA,X),xA.scissor(OA.copy(dt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){xA.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){Lt=w},this.getClearColor=function(w){return w.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,AA=!0){let X=0;if(w){let Z=!1;if(pA!==null){let EA=pA.texture.format;Z=p.has(EA)}if(Z){let EA=pA.texture.type,NA=d.has(EA),wA=H.getClearColor(),BA=H.getClearAlpha(),GA=wA.r,et=wA.g,at=wA.b;NA?(_[0]=GA,_[1]=et,_[2]=at,_[3]=BA,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=GA,E[1]=et,E[2]=at,E[3]=BA,z.clearBufferiv(z.COLOR,0,E))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),AA&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",VA,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",IA,!1),H.dispose(),SA.dispose(),iA.dispose(),At.dispose(),qA.dispose(),P.dispose(),mA.dispose(),q.dispose(),MA.dispose(),UA.dispose(),lA.dispose(),dA.dispose(),dA.removeEventListener("sessionstart",Rn),dA.removeEventListener("sessionend",Ls),Ee.stop()};function VA(w){w.preventDefault(),Ar("WebGLRenderer: Context Lost."),N=!0}function tt(){Ar("WebGLRenderer: Context Restored."),N=!1;let w=Xt.autoReset,O=vA.enabled,AA=vA.autoUpdate,X=vA.needsUpdate,Z=vA.type;QA(),Xt.autoReset=w,vA.enabled=O,vA.autoUpdate=AA,vA.needsUpdate=X,vA.type=Z}function IA(w){$A("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let O=w.target;O.removeEventListener("dispose",wt),Yt(O)}function Yt(w){Se(w),qA.remove(w)}function Se(w){let O=qA.get(w).programs;O!==void 0&&(O.forEach(function(AA){lA.releaseProgram(AA)}),w.isShaderMaterial&&lA.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,AA,X,Z,EA){O===null&&(O=te);let NA=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wA=Xr(w,O,AA,X,Z);xA.setMaterial(X,NA);let BA=AA.index,GA=1;if(X.wireframe===!0){if(BA=q.getWireframeAttribute(AA),BA===void 0)return;GA=2}let et=AA.drawRange,at=AA.attributes.position,PA=et.start*GA,ft=(et.start+et.count)*GA;EA!==null&&(PA=Math.max(PA,EA.start*GA),ft=Math.min(ft,(EA.start+EA.count)*GA)),BA!==null?(PA=Math.max(PA,0),ft=Math.min(ft,BA.count)):at!=null&&(PA=Math.max(PA,0),ft=Math.min(ft,at.count));let Wt=ft-PA;if(Wt<0||Wt===1/0)return;MA.setup(Z,X,wA,AA,BA);let It,xt=nA;if(BA!==null&&(It=y.get(BA),xt=bA,xt.setIndex(It)),Z.isMesh)X.wireframe===!0?(xA.setLineWidth(X.wireframeLinewidth*_e()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(Z.isLine){let ne=X.linewidth;ne===void 0&&(ne=1),xA.setLineWidth(ne*_e()),Z.isLineSegments?xt.setMode(z.LINES):Z.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else Z.isPoints?xt.setMode(z.POINTS):Z.isSprite&&xt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))xt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ne=Z._multiDrawStarts,FA=Z._multiDrawCounts,he=Z._multiDrawCount,ot=BA?y.get(BA).bytesPerElement:1,ye=qA.get(X).currentProgram.getUniforms();for(let Ht=0;Ht<he;Ht++)ye.setValue(z,"_gl_DrawID",Ht),xt.render(ne[Ht]/ot,FA[Ht])}else if(Z.isInstancedMesh)xt.renderInstances(PA,Wt,Z.count);else if(AA.isInstancedBufferGeometry){let ne=AA._maxInstanceCount!==void 0?AA._maxInstanceCount:1/0,FA=Math.min(AA.instanceCount,ne);xt.renderInstances(PA,Wt,FA)}else xt.render(PA,Wt)};function Wr(w,O,AA,X){F!==null&&w.isNodeMaterial&&F.setObject(X,w),Pt===!0&&rA.setState(w,AA,!1),w.transparent===!0&&w.side===ae&&w.forceSinglePass===!1?(w.side=Ge,w.needsUpdate=!0,Cn(w,O,X),w.side=fi,w.needsUpdate=!0,Cn(w,O,X),w.side=ae):Cn(w,O,X)}this.compile=function(w,O,AA=null){AA===null&&(AA=w),F!==null&&F.renderStart(w,O,AA),T=iA.get(AA),T.init(O),S.push(T),AA.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),w!==AA&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Vt=this.localClippingEnabled,Pt=rA.init(this.clippingPlanes,Vt),Pt===!0&&rA.setGlobalState(this.clippingPlanes,O),F!==null&&vA.render(T.state.shadowsArray,AA,O);let X=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let EA=Z.material;if(EA)if(Array.isArray(EA))for(let NA=0;NA<EA.length;NA++){let wA=EA[NA];Wr(wA,AA,O,Z),X.add(wA)}else Wr(EA,AA,O,Z),X.add(EA)}),T=S.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(w,O,AA=null){let X=this.compile(w,O,AA);return new Promise(Z=>{function EA(){if(X.forEach(function(NA){let BA=qA.get(NA).currentProgram;(BA===void 0||BA.isReady())&&X.delete(NA)}),X.size===0){Z(w);return}setTimeout(EA,10)}Dt.get("KHR_parallel_shader_compile")!==null?EA():setTimeout(EA,10)})};let Bs=null;function _l(w){Bs&&Bs(w)}function Rn(){Ee.stop()}function Ls(){Ee.start()}let Ee=new yf;Ee.setAnimationLoop(_l),typeof self!="undefined"&&Ee.setContext(self),this.setAnimationLoop=function(w){Bs=w,dA.setAnimationLoop(w),w===null?Ee.stop():Ee.start()},dA.addEventListener("sessionstart",Rn),dA.addEventListener("sessionend",Ls),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){$A("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(w,O);let AA=dA.enabled===!0&&dA.isPresenting===!0,X=U!==null&&(pA===null||AA)&&U.begin(I,pA);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dA.enabled===!0&&dA.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(dA.cameraAutoUpdate===!0&&dA.updateCamera(O),O=dA.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,O,pA),T=iA.get(w,S.length),T.init(O),T.state.textureUnits=At.getTextureUnits(),S.push(T),Nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?kt.setFromArrayCamera(O):ut.setFromProjectionMatrix(Nt,en,O.reversedDepth),Vt=this.localClippingEnabled,Pt=rA.init(this.clippingPlanes,Vt),R=SA.get(w,g.length),R.init(),g.push(R),this.info.render.frame++,dA.enabled===!0&&dA.isPresenting===!0){let NA=I.xr.getDepthSensingMesh();NA!==null&&gt(NA,O,-1/0,I.sortObjects)}gt(w,O,0,I.sortObjects),R.finish(),F!==null&&F.updateLights(T.state.lightsArray),I.sortObjects===!0&&R.sort(rt,Lt),Jt=dA.enabled===!1||dA.isPresenting===!1||dA.hasDepthSensing()===!1,Jt&&H.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&rA.beginShadows();let Z=T.state.shadowsArray;if(vA.render(Z,w,O),Pt===!0&&rA.endShadows(),(X&&U.hasRenderPass())===!1){let NA=R.opaque,wA=R.transmissive;if(T.setupLights(),O.isArrayCamera){let BA=O.cameras;if(wA.length>0)for(let GA=0,et=BA.length;GA<et;GA++){let at=BA[GA];qe(NA,wA,w,at)}Jt&&H.render(w);for(let GA=0,et=BA.length;GA<et;GA++){let at=BA[GA];Ye(R,w,at,at.viewport)}}else wA.length>0&&qe(NA,wA,w,O),Jt&&H.render(w),Ye(R,w,O)}pA!==null&&J===0&&(At.updateMultisampleRenderTarget(pA),At.updateRenderTargetMipmap(pA)),X&&U.end(I),w.isScene===!0&&w.onAfterRender(I,w,O),MA.resetDefaultState(),eA=-1,uA=null,S.pop(),S.length>0?(T=S[S.length-1],At.setTextureUnits(T.state.textureUnits),Pt===!0&&rA.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,F!==null&&F.renderEnd()};function gt(w,O,AA,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)AA=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let NA=O.isArrayCamera?kt:ut;if(!w.frustumCulled||w.intersectsFrustum(NA)){X&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let wA=mA.update(w),BA=w.material;BA.visible&&R.push(w,wA,BA,AA,it.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let NA=O.isArrayCamera?kt:ut;if(!w.frustumCulled||w.intersectsFrustum(NA)){let wA=mA.update(w),BA=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(wA.boundingSphere===null&&wA.computeBoundingSphere(),it.copy(wA.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(BA)){let GA=wA.groups;for(let et=0,at=GA.length;et<at;et++){let PA=GA[et],ft=BA[PA.materialIndex];ft&&ft.visible&&R.push(w,wA,ft,AA,it.z,PA,O)}}else BA.visible&&R.push(w,wA,BA,AA,it.z,null,O)}}}let EA=w.children;for(let NA=0,wA=EA.length;NA<wA;NA++)gt(EA[NA],O,AA,X)}function Ye(w,O,AA,X){let{opaque:Z,transmissive:EA,transparent:NA}=w;T.setupLightsView(AA),Pt===!0&&rA.setGlobalState(I.clippingPlanes,AA),X&&xA.viewport(fA.copy(X)),Z.length>0&&_i(Z,O,AA),EA.length>0&&_i(EA,O,AA),NA.length>0&&_i(NA,O,AA),xA.buffers.depth.setTest(!0),xA.buffers.depth.setMask(!0),xA.buffers.color.setMask(!0),xA.setPolygonOffset(!1)}function qe(w,O,AA,X){if((AA.isScene===!0?AA.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let PA=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Ke(1,1,{generateMipmaps:!0,type:PA?yn:Ve,minFilter:Wn,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let EA=T.state.transmissionRenderTarget[X.id],NA=X.viewport||fA;EA.setSize(NA.z*I.transmissionResolutionScale,NA.w*I.transmissionResolutionScale);let wA=I.getRenderTarget(),BA=I.getActiveCubeFace(),GA=I.getActiveMipmapLevel();I.setRenderTarget(EA),I.getClearColor(sA),CA=I.getClearAlpha(),CA<1&&I.setClearColor(16777215,.5),I.clear(),Jt&&H.render(AA);let et=I.toneMapping;I.toneMapping=Tn;let at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),Pt===!0&&rA.setGlobalState(I.clippingPlanes,X),_i(w,AA,X),At.updateMultisampleRenderTarget(EA),At.updateRenderTargetMipmap(EA),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let PA=!1;for(let ft=0,Wt=O.length;ft<Wt;ft++){let It=O[ft],{object:xt,geometry:ne,material:FA,group:he}=It;if(FA.side===ae&&xt.layers.test(X.layers)){let ot=FA.side;FA.side=Ge,FA.needsUpdate=!0,Ns(xt,AA,X,ne,FA,he),FA.side=ot,FA.needsUpdate=!0,PA=!0}}PA===!0&&(At.updateMultisampleRenderTarget(EA),At.updateRenderTargetMipmap(EA))}I.setRenderTarget(wA,BA,GA),I.setClearColor(sA,CA),at!==void 0&&(X.viewport=at),I.toneMapping=et}function _i(w,O,AA){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,EA=w.length;Z<EA;Z++){let NA=w[Z],{object:wA,geometry:BA,group:GA}=NA,et=NA.material;et.allowOverride===!0&&X!==null&&(et=X),wA.layers.test(AA.layers)&&Ns(wA,O,AA,BA,et,GA)}}function Ns(w,O,AA,X,Z,EA){F!==null&&Z.isNodeMaterial&&F.setObject(w,Z),w.onBeforeRender(I,O,AA,X,Z,EA),w.modelViewMatrix.multiplyMatrices(AA.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(I,O,AA,X,w,EA),Z.transparent===!0&&Z.side===ae&&Z.forceSinglePass===!1?(Z.side=Ge,Z.needsUpdate=!0,I.renderBufferDirect(AA,O,X,Z,w,EA),Z.side=fi,Z.needsUpdate=!0,I.renderBufferDirect(AA,O,X,Z,w,EA),Z.side=ae):I.renderBufferDirect(AA,O,X,Z,w,EA),w.onAfterRender(I,O,AA,X,Z,EA)}function Te(w){let O=0;for(let AA of w)AA.texture!==null&&O++;return O}function Cn(w,O,AA){O.isScene!==!0&&(O=te);let X=qA.get(w),Z=T.state.lights,EA=T.state.shadowsArray,NA=Z.state.version,wA=lA.getParameters(w,Z.state,EA,O,AA,T.state.lightProbeGridArray),BA=lA.getProgramCacheKey(wA),GA=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=P.get(w.envMap||X.environment,et),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,GA===void 0&&(w.addEventListener("dispose",wt),GA=new Map,X.programs=GA,X.programVariants=new Map);let at=GA.get(BA);if(at!==void 0){if(X.currentProgram===at&&X.lightsStateVersion===NA)return qt(w,wA),at}else wA.uniforms=lA.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,AA,wA),w.onBeforeCompile(wA,I),at=lA.acquireProgram(wA,BA),GA.set(BA,at),X.uniforms=wA.uniforms;let PA=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(PA.clippingPlanes=rA.uniform),qt(w,wA),X.needsLights=qn(w),X.lightsStateVersion=NA,X.needsLights&&(PA.ambientLightColor.value=Z.state.ambient,PA.lightProbe.value=Z.state.probe,PA.sunLights.value=Z.state.sun,PA.sunLightShadows.value=Z.state.sunShadow,PA.directionalLights.value=Z.state.directional,PA.directionalLightShadows.value=Z.state.directionalShadow,PA.spotLights.value=Z.state.spot,PA.spotLightShadows.value=Z.state.spotShadow,PA.rectAreaLights.value=Z.state.rectArea,PA.ltc_1.value=Z.state.rectAreaLTC1,PA.ltc_2.value=Z.state.rectAreaLTC2,PA.pointLights.value=Z.state.point,PA.pointLightShadows.value=Z.state.pointShadow,PA.hemisphereLights.value=Z.state.hemi,PA.sunShadowMatrix.value=Z.state.sunShadowMatrix,PA.sunShadowCascade.value=Z.state.sunShadowCascade,PA.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,PA.spotLightMatrix.value=Z.state.spotLightMatrix,PA.spotLightMap.value=Z.state.spotLightMap,PA.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=Te(T.state.lightProbeGridArray),X.currentProgram=at,X.uniformsList=null,at}function ki(w,O,AA,X,Z){let EA=qA.get(w),NA=EA.currentProgram.id+","+X+","+Z,wA=EA.programVariants.get(NA);return wA===void 0?(wA=Cn(w,O,AA),EA.programVariants.set(NA,wA)):(EA.currentProgram=wA,EA.uniformsList=null,EA.outputColorSpace=X,EA.toneMapping=Z),wA}function ee(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Rs.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function qt(w,O){let AA=qA.get(w);AA.outputColorSpace=O.outputColorSpace,AA.batching=O.batching,AA.batchingColor=O.batchingColor,AA.instancing=O.instancing,AA.instancingColor=O.instancingColor,AA.instancingMorph=O.instancingMorph,AA.skinning=O.skinning,AA.morphTargets=O.morphTargets,AA.morphNormals=O.morphNormals,AA.morphColors=O.morphColors,AA.morphTargetsCount=O.morphTargetsCount,AA.numClippingPlanes=O.numClippingPlanes,AA.numIntersection=O.numClipIntersection,AA.vertexAlphas=O.vertexAlphas,AA.vertexTangents=O.vertexTangents,AA.toneMapping=O.toneMapping}function Xr(w,O,AA,X,Z){O.isScene!==!0&&(O=te),At.resetTextureUnits();let EA=O.fog,NA=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,wA=pA===null?I.outputColorSpace:pA.isXRRenderTarget===!0?pA.texture.colorSpace:mt.workingColorSpace,BA=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,GA=P.get(X.envMap||NA,BA),et=X.vertexColors===!0&&!!AA.attributes.color&&AA.attributes.color.itemSize===4,at=!!AA.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),PA=!!AA.morphAttributes.position,ft=!!AA.morphAttributes.normal,Wt=!!AA.morphAttributes.color,It=Tn;X.toneMapped&&(pA===null||pA.isXRRenderTarget===!0)&&(It=I.toneMapping);let xt=AA.morphAttributes.position||AA.morphAttributes.normal||AA.morphAttributes.color,ne=xt!==void 0?xt.length:0,FA=qA.get(X),he=T.state.lights;if(Pt===!0&&(Vt===!0||w!==uA)){let bt=w===uA&&X.id===eA;rA.setState(X,w,bt)}let ot=!1,ye=!1;X.version===FA.__version?FA.needsLights&&FA.lightsStateVersion!==he.state.version||Z.isBatchedMesh&&FA.batching===!1||!Z.isBatchedMesh&&FA.batching===!0||Z.isBatchedMesh&&FA.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&FA.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&FA.instancing===!1||!Z.isInstancedMesh&&FA.instancing===!0||Z.isSkinnedMesh&&FA.skinning===!1||!Z.isSkinnedMesh&&FA.skinning===!0||Z.isInstancedMesh&&FA.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&FA.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&FA.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&FA.instancingMorph===!1&&Z.morphTexture!==null||FA.envMap!==GA||X.fog===!0&&FA.fog!==EA||FA.numClippingPlanes!==void 0&&(FA.numClippingPlanes!==rA.numPlanes||FA.numIntersection!==rA.numIntersection)||FA.vertexAlphas!==et||FA.vertexTangents!==at||FA.morphTargets!==PA||FA.morphNormals!==ft||FA.morphColors!==Wt||FA.morphTargetsCount!==ne||FA.numLightProbeGrids!==Te(T.state.lightProbeGridArray)?ot=!0:(FA.outputColorSpace!==wA||FA.toneMapping!==It)&&(ye=!0):(ot=!0,FA.__version=X.version);let Ht=FA.currentProgram;(ot===!0||ye===!0)&&(Ht=ye===!0?ki(X,O,Z,wA,It):Cn(X,O,Z),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Ht,FA));let Ne=!1,He=!1,cn=!1,_t=Ht.getUniforms(),ie=FA.uniforms;if(xA.useProgram(Ht.program)&&(Ne=!0,He=!0,cn=!0),X.id!==eA&&(eA=X.id,He=!0),Ne||uA!==w){xA.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(z,"projectionMatrix",w.projectionMatrix),_t.setValue(z,"viewMatrix",w.matrixWorldInverse);let $t=_t.map.cameraPosition;$t!==void 0&&$t.setValue(z,Xe.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&_t.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_t.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),uA!==w&&(uA=w,He=!0,cn=!0)}if(FA.needsLights&&(he.state.sunShadowMap.length>0&&_t.setValue(z,"sunShadowMap",he.state.sunShadowMap,At),he.state.directionalShadowMap.length>0&&_t.setValue(z,"directionalShadowMap",he.state.directionalShadowMap,At),he.state.spotShadowMap.length>0&&_t.setValue(z,"spotShadowMap",he.state.spotShadowMap,At),he.state.pointShadowMap.length>0&&_t.setValue(z,"pointShadowMap",he.state.pointShadowMap,At)),Z.isSkinnedMesh){_t.setOptional(z,Z,"bindMatrix"),_t.setOptional(z,Z,"bindMatrixInverse");let bt=Z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),_t.setValue(z,"boneTexture",bt.boneTexture,At))}Z.isBatchedMesh&&(_t.setOptional(z,Z,"batchingTexture"),_t.setValue(z,"batchingTexture",Z._matricesTexture,At),_t.setOptional(z,Z,"batchingIdTexture"),_t.setValue(z,"batchingIdTexture",Z._indirectTexture,At),_t.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_t.setValue(z,"batchingColorTexture",Z._colorsTexture,At));let Kt=AA.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&oA.update(Z,AA,Ht),(He||FA.receiveShadow!==Z.receiveShadow)&&(FA.receiveShadow=Z.receiveShadow,_t.setValue(z,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(ie.envMapIntensity.value=O.environmentIntensity),ie.dfgLUT!==void 0&&(ie.dfgLUT.value=q1()),He){if(_t.setValue(z,"toneMappingExposure",I.toneMappingExposure),FA.needsLights&&In(ie,cn),EA&&X.fog===!0&&yA.refreshFogUniforms(ie,EA),yA.refreshMaterialUniforms(ie,X,DA,XA,T.state.transmissionRenderTarget[w.id]),FA.needsLights&&FA.numLightProbeGrids>0){let bt=M,$t=0;for(let ue of T.state.lightProbeGridArray)ue.texture!==null&&(bt.textures[$t]=ue.texture,bt.min[$t]=ue.boundingBox.min,bt.max[$t]=ue.boundingBox.max,bt.resolution[$t]=ue.resolution,$t++);for(let ue in bt)bt[ue].length=$t;ie.probesSH.value=bt.textures,ie.probesMin.value=bt.min,ie.probesMax.value=bt.max,ie.probesResolution.value=bt.resolution}Rs.upload(z,ee(FA),ie,At)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Rs.upload(z,ee(FA),ie,At),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_t.setValue(z,"center",Z.center),_t.setValue(z,"modelViewMatrix",Z.modelViewMatrix),_t.setValue(z,"normalMatrix",Z.normalMatrix),_t.setValue(z,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let bt=X.uniformsGroups;for(let $t=0,ue=bt.length;$t<ue;$t++){let Pe=bt[$t];UA.update(Pe,Ht),UA.bind(Pe,Ht)}}return Ht}function In(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function qn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return pA},this.setRenderTargetTextures=function(w,O,AA){let X=qA.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qA.get(w.texture).__webglTexture=O,qA.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:AA,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let AA=qA.get(w);AA.__webglFramebuffer=O,AA.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,AA=0){pA=w,j=O,J=AA;let X=null,Z=!1,EA=!1;if(w){let wA=qA.get(w);if(wA.__useDefaultFramebuffer!==void 0){xA.bindFramebuffer(z.FRAMEBUFFER,wA.__webglFramebuffer),fA.copy(w.viewport),OA.copy(w.scissor),KA=w.scissorTest,xA.viewport(fA),xA.scissor(OA),xA.setScissorTest(KA),eA=-1;return}else if(wA.__webglFramebuffer===void 0)At.setupRenderTarget(w);else if(wA.__hasExternalTextures)At.rebindTextures(w,qA.get(w.texture).__webglTexture,qA.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(wA.__boundDepthTexture!==et){if(et!==null&&qA.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(w)}}let BA=w.texture;(BA.isData3DTexture||BA.isDataArrayTexture||BA.isCompressedArrayTexture)&&(EA=!0);let GA=qA.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(GA[O])?X=GA[O][AA]:X=GA[O],Z=!0):w.samples>0&&At.useMultisampledRTT(w)===!1?X=qA.get(w).__webglMultisampledFramebuffer:Array.isArray(GA)?X=GA[AA]:X=GA,fA.copy(w.viewport),OA.copy(w.scissor),KA=w.scissorTest}else fA.copy(WA).multiplyScalar(DA).floor(),OA.copy(dt).multiplyScalar(DA).floor(),KA=Mt;if(AA!==0&&(X=W),xA.bindFramebuffer(z.FRAMEBUFFER,X)&&xA.drawBuffers(w,X),xA.viewport(fA),xA.scissor(OA),xA.setScissorTest(KA),Z){let wA=qA.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,wA.__webglTexture,AA)}else if(EA){let wA=O;for(let BA=0;BA<w.textures.length;BA++){let GA=qA.get(w.textures[BA]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+BA,GA.__webglTexture,AA,wA)}}else if(w!==null&&AA!==0){let wA=qA.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wA.__webglTexture,AA)}eA=-1};function An(w){let O=qA.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ut.textureFormatReadable(w.format),O.__typeReadable=Ut.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,AA,X,Z,EA,NA,wA=0){if(!(w&&w.isWebGLRenderTarget)){$A("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let BA=qA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&NA!==void 0&&(BA=BA[NA],Array.isArray(BA)&&(BA=BA[0])),BA){xA.bindFramebuffer(z.FRAMEBUFFER,BA);try{let GA=w.textures[wA],et=GA.format,at=GA.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wA);let PA=An(GA);if(PA.__formatReadable===!1){$A("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(PA.__typeReadable===!1){$A("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&AA>=0&&AA<=w.height-Z&&z.readPixels(O,AA,X,Z,_A.convert(et),_A.convert(at),EA)}finally{let GA=pA!==null?qA.get(pA).__webglFramebuffer:null;xA.bindFramebuffer(z.FRAMEBUFFER,GA)}}},this.readRenderTargetPixelsAsync=async function(w,O,AA,X,Z,EA,NA,wA=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let BA=qA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&NA!==void 0&&(BA=BA[NA],Array.isArray(BA)&&(BA=BA[0])),BA)if(O>=0&&O<=w.width-X&&AA>=0&&AA<=w.height-Z){xA.bindFramebuffer(z.FRAMEBUFFER,BA);let GA=w.textures[wA],et=GA.format,at=GA.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wA);let PA=An(GA);if(PA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(PA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,EA.byteLength,z.STREAM_READ),z.readPixels(O,AA,X,Z,_A.convert(et),_A.convert(at),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Wt=pA!==null?qA.get(pA).__webglFramebuffer:null;xA.bindFramebuffer(z.FRAMEBUFFER,Wt);let It=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gu(z,It,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,EA),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ft),z.deleteSync(It),EA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,AA=0){let X=Math.pow(2,-AA),Z=Math.floor(w.image.width*X),EA=Math.floor(w.image.height*X),NA=O!==null?O.x:0,wA=O!==null?O.y:0;At.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,AA,0,0,NA,wA,Z,EA),xA.unbindTexture()},this.copyTextureToTexture=function(w,O,AA=null,X=null,Z=0,EA=0){let NA,wA,BA,GA,et,at,PA,ft,Wt,It=w.isCompressedTexture?w.mipmaps[EA]:w.image;if(AA!==null)NA=AA.max.x-AA.min.x,wA=AA.max.y-AA.min.y,BA=AA.isBox3?AA.max.z-AA.min.z:1,GA=AA.min.x,et=AA.min.y,at=AA.isBox3?AA.min.z:0;else{let _t=Math.pow(2,-Z);NA=Math.floor(It.width*_t),wA=Math.floor(It.height*_t),w.isDataArrayTexture?BA=It.depth:w.isData3DTexture?BA=Math.floor(It.depth*_t):BA=1,GA=0,et=0,at=0}X!==null?(PA=X.x,ft=X.y,Wt=X.z):(PA=0,ft=0,Wt=0);let xt=_A.convert(O.format),ne=_A.convert(O.type),FA;O.isData3DTexture?(At.setTexture3D(O,0),FA=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(At.setTexture2DArray(O,0),FA=z.TEXTURE_2D_ARRAY):(At.setTexture2D(O,0),FA=z.TEXTURE_2D),xA.activeTexture(z.TEXTURE0),xA.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),xA.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xA.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let he=xA.getParameter(z.UNPACK_ROW_LENGTH),ot=xA.getParameter(z.UNPACK_IMAGE_HEIGHT),ye=xA.getParameter(z.UNPACK_SKIP_PIXELS),Ht=xA.getParameter(z.UNPACK_SKIP_ROWS),Ne=xA.getParameter(z.UNPACK_SKIP_IMAGES);xA.pixelStorei(z.UNPACK_ROW_LENGTH,It.width),xA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It.height),xA.pixelStorei(z.UNPACK_SKIP_PIXELS,GA),xA.pixelStorei(z.UNPACK_SKIP_ROWS,et),xA.pixelStorei(z.UNPACK_SKIP_IMAGES,at);let He=w.isDataArrayTexture||w.isData3DTexture,cn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let _t=qA.get(w),ie=qA.get(O),Kt=qA.get(_t.__renderTarget),bt=qA.get(ie.__renderTarget);xA.bindFramebuffer(z.READ_FRAMEBUFFER,Kt.__webglFramebuffer),xA.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let $t=0;$t<BA;$t++)He&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qA.get(w).__webglTexture,Z,at+$t),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qA.get(O).__webglTexture,EA,Wt+$t)),z.blitFramebuffer(GA,et,GA+NA,et+wA,PA,ft,PA+NA,ft+wA,z.DEPTH_BUFFER_BIT,z.NEAREST);xA.bindFramebuffer(z.READ_FRAMEBUFFER,null),xA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||qA.has(w)){let _t=qA.get(w),ie=qA.get(O);xA.bindFramebuffer(z.READ_FRAMEBUFFER,L),xA.bindFramebuffer(z.DRAW_FRAMEBUFFER,Y);for(let Kt=0;Kt<BA;Kt++)He?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,Z,at+Kt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,Z),cn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ie.__webglTexture,EA,Wt+Kt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ie.__webglTexture,EA),Z!==0?z.blitFramebuffer(GA,et,GA+NA,et+wA,PA,ft,PA+NA,ft+wA,z.COLOR_BUFFER_BIT,z.NEAREST):cn?z.copyTexSubImage3D(FA,EA,PA,ft,Wt+Kt,GA,et,NA,wA):z.copyTexSubImage2D(FA,EA,PA,ft,GA,et,NA,wA);xA.bindFramebuffer(z.READ_FRAMEBUFFER,null),xA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(FA,EA,PA,ft,Wt,NA,wA,BA,xt,ne,It.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(FA,EA,PA,ft,Wt,NA,wA,BA,xt,It.data):z.texSubImage3D(FA,EA,PA,ft,Wt,NA,wA,BA,xt,ne,It):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,EA,PA,ft,NA,wA,xt,ne,It.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,EA,PA,ft,It.width,It.height,xt,It.data):z.texSubImage2D(z.TEXTURE_2D,EA,PA,ft,NA,wA,xt,ne,It);xA.pixelStorei(z.UNPACK_ROW_LENGTH,he),xA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot),xA.pixelStorei(z.UNPACK_SKIP_PIXELS,ye),xA.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),xA.pixelStorei(z.UNPACK_SKIP_IMAGES,Ne),EA===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(FA),xA.unbindTexture()},this.initRenderTarget=function(w){qA.get(w).__webglFramebuffer===void 0&&At.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?At.setTextureCube(w,0):w.isData3DTexture?At.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?At.setTexture2DArray(w,0):At.setTexture2D(w,0),xA.unbindTexture()},this.resetState=function(){j=0,J=0,pA=null,xA.reset(),MA.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(A),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Cf={type:"change"},ih={type:"start"},Bf={type:"end"},dl=new zn,If=new Oe,J1=Math.cos(70*gi.DEG2RAD),ce=new B,We=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nh=1e-6,pl=class extends Dr{constructor(A,t=null){super(A,t),this.state=Et.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hi.ROTATE,MIDDLE:hi.DOLLY,RIGHT:hi.PAN},this.touches={ONE:ui.ROTATE,TWO:ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new me,this._lastTargetPosition=new B,this._quat=new me().setFromUnitVectors(A.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ci,this._sphericalDelta=new ci,this._scale=1,this._panOffset=new B,this._rotateStart=new TA,this._rotateEnd=new TA,this._rotateDelta=new TA,this._panStart=new TA,this._panEnd=new TA,this._panDelta=new TA,this._dollyStart=new TA,this._dollyEnd=new TA,this._dollyDelta=new TA,this._dollyDirection=new B,this._mouse=new TA,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=Q1.bind(this),this._onContextMenu=s_.bind(this),this._onMouseWheel=t_.bind(this),this._onKeyDown=e_.bind(this),this._onTouchStart=n_.bind(this),this._onTouchMove=i_.bind(this),this._onMouseDown=j1.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=r_.bind(this),this._interceptControlUp=a_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(A){this._cursorStyle=A,A==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(A){super.connect(A),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(A){A.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=A}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cf),this.update(),this.state=Et.NONE}pan(A,t){this._pan(A,t),this.update()}dollyIn(A){this._dollyIn(A),this.update()}dollyOut(A){this._dollyOut(A),this.update()}rotateLeft(A){this._rotateLeft(A),this.update()}rotateUp(A){this._rotateUp(A),this.update()}update(A=null){let t=this.object.position;ce.copy(t).sub(this.target),ce.applyQuaternion(this._quat),this._spherical.setFromVector3(ce),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(A)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let e=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(e)&&isFinite(i)&&(e<-Math.PI?e+=We:e>Math.PI&&(e-=We),i<-Math.PI?i+=We:i>Math.PI&&(i-=We),e<=i?this._spherical.theta=Math.max(e,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(e+i)/2?Math.max(e,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(ce.setFromSpherical(this._spherical),ce.applyQuaternion(this._quatInverse),t.copy(this.target).add(ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=ce.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(a),this.object.updateMatrixWorld(),r=ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(dl.origin.copy(this.object.position),dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dl.direction))<J1?this.object.lookAt(this.target):(If.setFromNormalAndCoplanarPoint(this.object.up,this.target),dl.intersectPlane(If,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nh||this._lastTargetPosition.distanceToSquared(this.target)>nh?(this.dispatchEvent(Cf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(A){return A!==null?We/60*this.autoRotateSpeed*A:We/60/60*this.autoRotateSpeed}_getZoomScale(A){let t=Math.abs(A*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(A){this._sphericalDelta.theta-=A}_rotateUp(A){this._sphericalDelta.phi-=A}_panLeft(A,t){ce.setFromMatrixColumn(t,0),ce.multiplyScalar(-A),this._panOffset.add(ce)}_panUp(A,t){this.screenSpacePanning===!0?ce.setFromMatrixColumn(t,1):(ce.setFromMatrixColumn(t,0),ce.crossVectors(this.object.up,ce)),ce.multiplyScalar(A),this._panOffset.add(ce)}_pan(A,t){let e=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;ce.copy(i).sub(this.target);let s=ce.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*A*s/e.clientHeight,this.object.matrix),this._panUp(2*t*s/e.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(A*(this.object.right-this.object.left)/this.object.zoom/e.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/e.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(A,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let e=this.domElement.getBoundingClientRect(),i=A-e.left,s=t-e.top,r=e.width,a=e.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(A){return Math.max(this.minDistance,Math.min(this.maxDistance,A))}_handleMouseDownRotate(A){this._rotateStart.set(A.clientX,A.clientY)}_handleMouseDownDolly(A){this._updateZoomParameters(A.clientX,A.clientY),this._dollyStart.set(A.clientX,A.clientY)}_handleMouseDownPan(A){this._panStart.set(A.clientX,A.clientY)}_handleMouseMoveRotate(A){this._rotateEnd.set(A.clientX,A.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(We*this._rotateDelta.x/t.clientHeight),this._rotateUp(We*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(A){this._dollyEnd.set(A.clientX,A.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(A){this._panEnd.set(A.clientX,A.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(A){this._updateZoomParameters(A.clientX,A.clientY),A.deltaY<0?this._dollyIn(this._getZoomScale(A.deltaY)):A.deltaY>0&&this._dollyOut(this._getZoomScale(A.deltaY)),this.update()}_handleKeyDown(A){let t=!1;switch(A.code){case this.keys.UP:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(A.preventDefault(),this.update())}_handleTouchStartRotate(A){if(this._pointers.length===1)this._rotateStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._rotateStart.set(e,i)}}_handleTouchStartPan(A){if(this._pointers.length===1)this._panStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panStart.set(e,i)}}_handleTouchStartDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enablePan&&this._handleTouchStartPan(A)}_handleTouchStartDollyRotate(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enableRotate&&this._handleTouchStartRotate(A)}_handleTouchMoveRotate(A){if(this._pointers.length==1)this._rotateEnd.set(A.pageX,A.pageY);else{let e=this._getSecondPointerPosition(A),i=.5*(A.pageX+e.x),s=.5*(A.pageY+e.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(We*this._rotateDelta.x/t.clientHeight),this._rotateUp(We*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(A){if(this._pointers.length===1)this._panEnd.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panEnd.set(e,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(A.pageX+t.x)*.5,a=(A.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enablePan&&this._handleTouchMovePan(A)}_handleTouchMoveDollyRotate(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enableRotate&&this._handleTouchMoveRotate(A)}_addPointer(A){this._pointers.push(A.pointerId)}_removePointer(A){delete this._pointerPositions[A.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(A){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId)return!0;return!1}_trackPointer(A){let t=this._pointerPositions[A.pointerId];t===void 0&&(t=new TA,this._pointerPositions[A.pointerId]=t),t.set(A.pageX,A.pageY)}_getSecondPointerPosition(A){let t=A.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(A){let t=A.deltaMode,e={clientX:A.clientX,clientY:A.clientY,deltaY:A.deltaY};switch(t){case 1:e.deltaY*=16;break;case 2:e.deltaY*=100;break}return A.ctrlKey&&!this._controlActive&&(e.deltaY*=10),e}};function K1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Q1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bf),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let A=this._pointers[0],t=this._pointerPositions[A];this._onTouchStart({pointerId:A,pageX:t.x,pageY:t.y});break}}function j1(n){let A;switch(n.button){case 0:A=this.mouseButtons.LEFT;break;case 1:A=this.mouseButtons.MIDDLE;break;case 2:A=this.mouseButtons.RIGHT;break;default:A=-1}switch(A){case hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Et.DOLLY;break;case hi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}break;case hi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(ih)}function A_(n){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function t_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(n.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Bf))}function e_(n){this.enabled!==!1&&this._handleKeyDown(n)}function n_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ui.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(n),this.state=Et.TOUCH_ROTATE;break;case ui.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(n),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Et.TOUCH_DOLLY_PAN;break;case ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(ih)}function i_(n){switch(this._trackPointer(n),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Et.NONE}}function s_(n){this.enabled!==!1&&n.preventDefault()}function r_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function a_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var we={w:2240,h:1800,trees:[[520,660,26,"#cacc95"],[514,690,26,"#c7c991"],[505,719,26,"#c6c891"],[1077,1295,26,"#94ab65"],[1156,1295,26,"#8c9c5a"],[194,1283,25.8,"#81a257"],[424,788,25.6,"#d0d1a1"],[1806,927,24,"#99b873"],[531,632,23.8,"#a5ac6a"],[287,1737,23.8,"#9bbb77"],[502,635,23,"#c8cb92"],[209,903,23,"#9cba74"],[197,1484,23,"#99b974"],[781,1618,23,"#9bbb76"],[1897,666,22.8,"#9dbb72"],[213,734,22.6,"#98b871"],[199,1042,21,"#97bb72"],[1965,764,20.4,"#9cbd76"],[201,938,20,"#9aa45d"],[182,1150,19.6,"#99b973"],[389,782,19.4,"#cfd0a0"],[1736,1509,19.4,"#99b971"],[550,654,18.4,"#8f9b42"],[1752,1406,18.2,"#a8b165"],[1736,1180,18,"#9bba71"],[30,106,17.2,"#98b96f"],[197,968,17.2,"#a3af61"],[364,786,17,"#d0d29d"],[537,352,16.2,"#9bba76"],[238,315,16,"#99b96e"],[656,366,15.8,"#9abd73"],[1711,802,15.8,"#8f9341"],[20,194,15.6,"#b3bd74"],[1284,1262,15.6,"#a9b164"],[849,1587,15.4,"#b3bb74"],[28,0,15.4,"#739639"],[1817,531,15.4,"#72832f"],[1756,1480,15.4,"#959f46"],[1954,835,15.4,"#9bb971"],[901,1443,15.4,"#b1ba73"],[1926,652,15.2,"#a5b069"],[1267,1561,15.2,"#99bb73"],[1206,924,15,"#a7b968"],[208,1144,15,"#b5bc78"],[1752,1156,15,"#b2b972"],[1584,1190,15,"#8da24f"],[1597,1601,15,"#b2be75"],[1834,881,15,"#9ab974"],[1622,1660,15,"#98b970"],[230,688,15,"#9ab870"],[1971,711,15,"#99bb71"],[1780,1407,15,"#9abb73"],[1356,1497,15,"#99b96f"],[921,506,14.8,"#adb670"],[1492,510,14.8,"#b4bb74"],[1934,617,14.8,"#b4bd76"],[1941,796,14.8,"#b2bb78"],[1792,993,14.8,"#838c40"],[1769,1044,14.8,"#99bc74"],[256,1730,14.8,"#aebc75"],[832,449,14.6,"#b4bc7b"],[1689,465,14.6,"#b5ba74"],[294,1031,14.6,"#b2bb72"],[1837,542,14.6,"#b4be73"],[546,676,14.6,"#b6bc7d"],[1811,850,14.6,"#b4bd77"],[175,1193,14.6,"#97b76f"],[1318,1439,14.6,"#b4bb76"],[1340,1571,14.6,"#afba72"],[716,1636,14.6,"#afbc73"],[1687,1682,14.6,"#b6ba75"],[9,131,14.4,"#97b76f"],[457,377,14.4,"#b3bc75"],[879,486,14.4,"#b4bd74"],[1757,1295,14.4,"#96b86f"],[205,4,14.2,"#b4bd75"],[743,411,14.2,"#b1b972"],[866,1561,14.2,"#98b66f"],[1528,1594,14.2,"#b2bb73"],[774,453,14.2,"#b4b975"],[1525,490,14.2,"#b3ba74"],[292,547,14.2,"#b3ba74"],[174,1332,14.2,"#9ab872"],[187,1383,14.2,"#97b570"],[1778,1447,14.2,"#99bb72"],[1561,1582,14.2,"#b3ba73"],[19,27,14.2,"#b4bc74"],[1741,484,14.2,"#b2b876"],[1584,487,14.2,"#b2ba74"],[1811,488,14.2,"#b2bc75"],[1856,586,14.2,"#b4bb72"],[1786,1010,14.2,"#b1b771"],[180,1120,14.2,"#aeb671"],[1251,1245,14.2,"#96ba6f"],[889,1525,14.2,"#9bba73"],[1384,1591,14.2,"#b2bb73"],[1471,1601,14.2,"#b2bc72"],[1563,1643,14.2,"#b4bb77"],[1852,686,14,"#aeb66f"],[182,1215,14,"#9cba78"],[1709,1341,14,"#93ba6d"],[205,135,14,"#9aba73"],[1893,569,14,"#b2b973"],[1853,637,14,"#b2bc71"],[1791,1314,14,"#b0b96f"],[18,278,14,"#9ab972"],[1903,534,14,"#b6bd76"],[228,590,14,"#b0b870"],[1106,927,14,"#adb967"],[246,1112,14,"#b5bd77"],[823,1555,14,"#9aba74"],[218,54,13.8,"#99b871"],[41,317,13.8,"#9bba73"],[1762,497,13.8,"#98a445"],[185,1021,13.8,"#9cba75"],[1923,587,13.8,"#b5ba76"],[1281,1280,13.8,"#adb66c"],[338,1739,13.8,"#99b975"],[225,168,13.6,"#b2be75"],[218,284,13.6,"#9ab970"],[355,407,13.6,"#98a549"],[1640,500,13.6,"#b5bd78"],[1536,601,13.6,"#92ab49"],[317,925,13.6,"#9db972"],[1255,927,13.6,"#8f9d4f"],[982,1565,13.6,"#b0b76e"],[233,31,13.4,"#b2bc75"],[1831,857,13.4,"#94a549"],[1767,946,13.4,"#b3bb74"],[183,995,13.4,"#9dbb76"],[169,1300,13.4,"#9cbb75"],[494,747,13.4,"#cecf9f"],[223,1211,13.4,"#9ab972"],[221,247,13.2,"#98bb73"],[542,704,13.2,"#98a444"],[248,1241,13.2,"#9aba73"],[491,668,13,"#cacc95"],[1183,923,13,"#b1ba75"],[423,980,13,"#9ab871"],[232,1309,13,"#99ba6f"],[1158,927,13,"#9db572"],[811,496,13,"#98a347"],[1054,824,13,"#b2ba74"],[1306,1197,13,"#b2bb73"],[1754,1312,13,"#7f904b"],[1743,1438,13,"#8d9b45"],[1507,1590,13,"#97a348"],[1720,764,12.8,"#9ea149"],[1449,1595,12.8,"#9aa44a"],[521,390,12.8,"#9ab972"],[1708,474,12.6,"#97a448"],[1674,839,12.6,"#9a9f45"],[1283,1240,12.6,"#99bb6f"],[1772,910,12.6,"#9bbb71"],[1340,1316,12.6,"#99b974"],[598,376,12.6,"#9dbc76"],[694,381,12.6,"#9ab76e"],[1485,1581,12.6,"#92a14a"],[512,431,12.4,"#96a248"],[1123,513,12.4,"#b2b973"],[1677,911,12.4,"#999e40"],[1581,589,12.4,"#a9ac5b"],[1892,623,12.4,"#96a146"],[1792,974,12.4,"#99b86c"],[1263,1281,12.4,"#7b8837"],[908,1552,12.4,"#98b46b"],[1473,502,12.2,"#79934d"],[1266,514,12.2,"#b3b875"],[1898,881,12.2,"#96a244"],[815,810,12,"#67873f"],[1653,943,12,"#9b993e"],[1769,1230,12,"#9abb70"],[1744,1384,12,"#83a25b"],[1324,1404,12,"#99b771"],[1128,753,12,"#b2b972"],[211,770,12,"#98b96f"],[27,164,12,"#91b166"],[958,515,12,"#b4ba77"],[234,554,12,"#9bbb70"],[1882,852,12,"#96a646"],[1493,1187,12,"#b3ba77"],[795,480,11.8,"#b2bb79"],[400,543,11.8,"#b3bb73"],[1760,1119,11.8,"#9bb870"],[510,749,11.6,"#ced0a1"],[1669,971,11.6,"#a1a347"],[1059,1197,11.6,"#98a546"],[1398,505,11.6,"#9ebc77"],[186,1082,11.6,"#9cba72"],[1700,1285,11.6,"#a4b16c"],[1729,1694,11.6,"#97b96f"],[185,223,11.4,"#94b86e"],[1840,571,11.4,"#94a245"],[1560,614,11.4,"#9e9141"],[1695,756,11.2,"#8b854e"],[1332,897,11,"#9cb86e"],[224,1269,11,"#9cba74"],[492,358,11,"#97b264"],[1870,531,11,"#93a241"],[1548,632,11,"#a8ad55"],[1051,945,11,"#b1ba73"],[295,954,11,"#97b46f"],[401,1009,11,"#98b872"],[222,1079,11,"#93b46d"],[749,1631,11,"#9bba6f"],[29,178,10.8,"#95bc5c"],[547,370,10.8,"#94a44b"],[388,808,10.8,"#96a143"],[1046,1037,10.8,"#94a443"],[0,219,10.8,"#97a647"],[953,627,10.8,"#93b46d"],[740,771,10.8,"#7e8335"],[209,1337,10.8,"#99b872"],[979,652,10.6,"#95a148"],[356,805,10.6,"#a1a75c"],[1707,821,10.6,"#a7af57"],[187,1064,10.6,"#9aa15c"],[301,1066,10.6,"#9cb876"],[1006,782,10.6,"#93a14c"],[1145,825,10.6,"#99ba6c"],[1675,856,10.6,"#b1b340"],[1088,927,10.6,"#9ebb70"],[193,1253,10.6,"#98ba70"],[1763,1337,10.4,"#889d4b"],[429,387,10.2,"#b0bc6e"],[1945,750,10.2,"#84943d"],[1792,820,10.2,"#9aba6f"],[175,1315,10.2,"#7e9d52"],[0,163,10.2,"#9ab972"],[19,215,10.2,"#92a449"],[695,582,10.2,"#959f40"],[1762,1325,10.2,"#7c9138"],[555,478,10,"#96a64a"],[630,581,10,"#96a143"],[692,651,10,"#94a341"],[1661,919,10,"#a7ba58"],[1271,924,10,"#709446"],[180,1102,10,"#9eaa53"],[192,1406,10,"#92a53d"],[889,1487,10,"#7ba159"],[601,577,9.8,"#aeb76f"],[1801,810,9.8,"#859d46"],[208,1230,9.8,"#8fa741"],[595,538,9.8,"#98a547"],[819,654,9.8,"#98a443"],[1325,706,9.8,"#98b66c"],[1723,781,9.8,"#b5b440"],[704,810,9.8,"#b2ba71"],[1070,824,9.8,"#9abb6e"],[1146,911,9.8,"#95a047"],[1150,940,9.8,"#949f43"],[1705,967,9.8,"#9ba048"],[252,1150,9.8,"#93a244"],[1706,1378,9.8,"#8e9f47"],[1004,1403,9.8,"#879e5d"],[517,368,9.6,"#96a443"],[758,421,9.6,"#96b968"],[882,580,9.6,"#96a247"],[1071,920,9.6,"#979d49"],[1759,1029,9.6,"#92a859"],[1735,1212,9.6,"#919e48"],[1321,1372,9.6,"#97a546"],[1743,1535,9.6,"#959e43"],[1580,1638,9.6,"#95a044"],[237,0,9.4,"#98a44b"],[26,130,9.4,"#92a548"],[1513,510,9.4,"#97a443"],[1882,538,9.4,"#9dba66"],[220,708,9.4,"#8b9f42"],[652,767,9.4,"#d0d3a0"],[767,780,9.4,"#8eb366"],[1745,1236,9.4,"#979e4e"],[1260,1296,9.4,"#98a648"],[900,1373,9.4,"#95a046"],[1238,1402,9.4,"#88a05d"],[1338,1416,9.4,"#96a146"],[517,349,9.4,"#8c9844"],[38,352,9.4,"#959f47"],[476,393,9.4,"#99a347"],[682,393,9.4,"#92a14a"],[1609,495,9.4,"#91b974"],[1080,514,9.4,"#989f47"],[1158,514,9.4,"#969f45"],[1194,514,9.4,"#97a03e"],[914,580,9.4,"#98a048"],[947,580,9.4,"#97a444"],[978,580,9.4,"#95a344"],[1009,580,9.4,"#99a049"],[1097,580,9.4,"#98a043"],[704,699,9.4,"#97a241"],[1094,825,9.4,"#96bc6d"],[1924,845,9.4,"#7a9a4d"],[1570,874,9.4,"#93b76a"],[1124,937,9.4,"#94b670"],[1758,1061,9.4,"#95a344"],[212,1114,9.4,"#99a347"],[1329,1302,9.4,"#91a952"],[1005,1375,9.4,"#839c56"],[179,1427,9.4,"#96a243"],[198,1431,9.4,"#99a23d"],[888,1461,9.4,"#96a148"],[904,1487,9.4,"#94a044"],[1053,1538,9.4,"#86a162"],[1343,1551,9.4,"#959d43"],[1292,1553,9.4,"#9aa44a"],[1582,1584,9.4,"#99b96f"],[1550,1595,9.4,"#9fb569"],[813,1597,9.4,"#93a349"],[1577,1610,9.4,"#94a049"],[1,13,9.2,"#8f9f44"],[582,370,9.2,"#94a047"],[528,404,9.2,"#94a450"],[278,410,9.2,"#979e47"],[1828,502,9.2,"#94b46e"],[1378,510,9.2,"#95a146"],[1228,511,9.2,"#969f41"],[974,513,9.2,"#96a14b"],[1103,514,9.2,"#93a140"],[940,519,9.2,"#96a23f"],[480,556,9.2,"#94b771"],[254,573,9.2,"#96a145"],[1873,596,9.2,"#99b870"],[1936,667,9.2,"#99b571"],[1963,682,9.2,"#989f4b"],[1246,710,9.2,"#93b569"],[1429,732,9.2,"#8cb561"],[1673,754,9.2,"#b4b73e"],[1514,794,9.2,"#93b66c"],[1576,818,9.2,"#95873c"],[1936,830,9.2,"#96a546"],[1651,860,9.2,"#858737"],[1009,1191,9.2,"#94a13f"],[1304,1239,9.2,"#969e47"],[1783,1291,9.2,"#95a14a"],[1812,1305,9.2,"#9aa349"],[1781,1367,9.2,"#96a047"],[1305,1470,9.2,"#7d9e52"],[886,1503,9.2,"#969f43"],[842,1532,9.2,"#9a9f45"],[807,1577,9.2,"#92a246"],[1407,1589,9.2,"#94a03f"],[1510,1623,9.2,"#989f4b"],[1775,1690,9.2,"#98a047"],[204,25,9,"#95a148"],[244,122,9,"#8fa749"],[234,189,9,"#8ea34a"],[0,192,9,"#9ca44f"],[267,202,9,"#8fa247"],[222,209,9,"#8ba344"],[200,238,9,"#95a04b"],[196,281,9,"#93a249"],[33,294,9,"#99a247"],[476,363,9,"#929f46"],[399,403,9,"#97a147"],[332,405,9,"#99a444"],[1777,491,9,"#9cb56f"],[227,573,9,"#9eaa55"],[1520,595,9,"#b6b545"],[227,609,9,"#94a048"],[1307,705,9,"#b4b778"],[1277,708,9,"#8cb26b"],[1182,727,9,"#96b26a"],[837,815,9,"#9ba342"],[1765,928,9,"#9ca347"],[1597,940,9,"#9db875"],[210,1192,9,"#92a343"],[1698,1231,9,"#99a241"],[936,1234,9,"#809f55"],[172,1236,9,"#93a14d"],[944,1461,9,"#c7d39a"],[1784,1501,9,"#97a046"],[1762,1527,9,"#95a145"],[954,1571,9,"#999e4c"],[1667,1671,9,"#989e49"],[18,47,8.8,"#93a44d"],[234,78,8.8,"#95a046"],[230,102,8.8,"#94a449"],[189,122,8.8,"#939d47"],[209,307,8.8,"#92a44a"],[619,358,8.8,"#91b360"],[427,375,8.8,"#8eb168"],[495,375,8.8,"#90a241"],[419,395,8.8,"#939f43"],[498,397,8.8,"#929d42"],[667,404,8.8,"#99a349"],[303,407,8.8,"#9aa24e"],[1601,447,8.8,"#95b86c"],[1623,479,8.8,"#949c46"],[1856,482,8.8,"#8bb367"],[1653,483,8.8,"#979e49"],[770,485,8.8,"#95b569"],[826,485,8.8,"#8fae66"],[870,521,8.8,"#949d47"],[263,546,8.8,"#98a048"],[321,546,8.8,"#96a047"],[1864,617,8.8,"#93b56a"],[1974,643,8.8,"#94b16b"],[221,669,8.8,"#959f40"],[1794,691,8.8,"#92b566"],[1939,710,8.8,"#95a344"],[619,766,8.8,"#d1d19e"],[1532,766,8.8,"#a69f3f"],[1129,825,8.8,"#adb86d"],[1933,852,8.8,"#939f46"],[1588,905,8.8,"#99b769"],[1050,912,8.8,"#959f4b"],[1754,1098,8.8,"#94a448"],[1503,1139,8.8,"#94b769"],[1046,1160,8.8,"#96b970"],[1602,1164,8.8,"#91b068"],[1337,1246,8.8,"#969f4d"],[1757,1256,8.8,"#929d40"],[1349,1292,8.8,"#969c49"],[1791,1332,8.8,"#939b4b"],[1742,1348,8.8,"#94a542"],[175,1355,8.8,"#92a041"],[900,1425,8.8,"#96a73e"],[1332,1465,8.8,"#99a245"],[1769,1466,8.8,"#94a140"],[1363,1520,8.8,"#96a43e"],[1041,1534,8.8,"#91a368"],[1357,1575,8.8,"#9eb66e"],[882,1583,8.8,"#929d43"],[1426,1608,8.8,"#95a140"],[243,154,8.6,"#989e47"],[630,380,8.6,"#98a043"],[1358,514,8.6,"#979e41"],[789,580,8.6,"#989e41"],[1114,766,8.6,"#91a863"],[844,772,8.6,"#b3b873"],[1653,842,8.6,"#adb442"],[199,870,8.6,"#97a348"],[198,84,8.6,"#919d42"],[19,237,8.6,"#95a049"],[1004,653,8.6,"#a3af66"],[1493,731,8.6,"#878738"],[1159,738,8.6,"#98b368"],[1103,774,8.6,"#a9b56f"],[1093,783,8.6,"#87ac62"],[1555,846,8.6,"#94b267"],[1783,859,8.6,"#716c3c"],[1011,1096,8.6,"#97a144"],[1753,1138,8.6,"#9aa745"],[1010,1162,8.6,"#b0b56f"],[1680,1198,8.6,"#a8b64a"],[1723,1528,8.6,"#93a247"],[0,69,8.4,"#9fa85c"],[309,573,8.4,"#98a246"],[1237,1373,8.4,"#899e58"],[1003,1433,8.4,"#86a054"],[940,1476,8.4,"#839c58"],[263,80,8.4,"#98a249"],[850,581,8.4,"#919c3f"],[1932,635,8.4,"#afb971"],[657,723,8.4,"#889540"],[518,768,8.4,"#97a244"],[1015,769,8.4,"#b0b76a"],[1535,821,8.4,"#90b368"],[1212,941,8.4,"#86aa5f"],[1588,1097,8.4,"#b0ba6d"],[562,369,8.2,"#94b167"],[1457,507,8.2,"#c0c384"],[1790,508,8.2,"#9aa548"],[578,510,8.2,"#909c47"],[1222,616,8.2,"#9b9e46"],[1078,798,8.2,"#86a75d"],[1654,929,8.2,"#b8b344"],[1250,1290,8.2,"#84a45f"],[831,1583,8.2,"#91a943"],[714,394,8,"#98a150"],[815,450,8,"#98af67"],[817,580,8,"#94a246"],[756,581,8,"#979f42"],[1156,607,8,"#9ca246"],[485,682,8,"#c8cb90"],[1421,693,8,"#9fa248"],[636,767,8,"#cecf9f"],[1773,835,8,"#98a44a"],[1010,1067,8,"#b0bb70"],[1322,1124,8,"#9aba6b"],[1046,1191,8,"#94b772"],[1607,1202,8,"#9ab673"],[166,1272,8,"#a1b470"],[25,371,8,"#92a248"],[381,405,8,"#93a743"],[1671,462,8,"#92ad69"],[1591,506,8,"#9bb870"],[1239,580,8,"#98a345"],[1296,581,8,"#93a138"],[1337,581,8,"#949f42"],[1266,615,8,"#9d9c4c"],[683,734,8,"#9abd73"],[1141,746,8,"#97b56d"],[705,796,8,"#cdd2a2"],[1896,855,8,"#86ad61"],[1120,911,8,"#afb571"],[1244,915,8,"#b1b770"],[1605,979,8,"#88a464"],[1011,1034,8,"#b4ba76"],[1451,1121,8,"#97b972"],[1291,1193,8,"#8fad62"],[1470,1198,8,"#90b165"],[1548,1200,8,"#afb672"],[1688,1239,8,"#90a85f"],[1240,1435,8,"#829e5d"],[1763,1507,8,"#97b16c"],[0,253,7.8,"#89b563"],[0,269,7.8,"#799138"],[441,388,7.8,"#939a44"],[1338,513,7.8,"#8eb266"],[1054,581,7.8,"#969e48"],[1191,581,7.8,"#9aa046"],[984,620,7.8,"#979c45"],[1910,628,7.8,"#93b674"],[1587,838,7.8,"#9b9e45"],[1692,1024,7.8,"#95b069"],[1436,1202,7.8,"#8fad61"],[1334,1360,7.8,"#8fb767"],[1337,1383,7.8,"#8cb66a"],[1549,488,7.6,"#94ae65"],[1283,512,7.6,"#93ba6e"],[352,544,7.6,"#99a347"],[1144,580,7.6,"#97a345"],[1862,664,7.6,"#98aa68"],[1399,687,7.6,"#8c8435"],[576,713,7.6,"#9ab477"],[608,765,7.6,"#d0cfa0"],[1011,1127,7.6,"#b3b672"],[1485,1166,7.6,"#91b06c"],[1525,1170,7.6,"#91ac65"],[1783,1171,7.6,"#91b066"],[982,1227,7.6,"#7fa055"],[1248,1268,7.6,"#96b36b"],[219,1300,7.6,"#a4be78"],[1254,1312,7.6,"#9cb870"],[1737,1475,7.6,"#7b9145"],[1335,1488,7.6,"#89b061"],[1426,1592,7.6,"#8fb362"],[1713,1695,7.6,"#91b36b"],[42,182,7.4,"#949c43"],[445,551,7.4,"#abb568"],[1870,557,7.4,"#8faf69"],[1896,608,7.4,"#749341"],[1401,717,7.4,"#9bb872"],[554,804,7.4,"#cecc9e"],[1780,886,7.4,"#90b46e"],[1012,974,7.4,"#abb867"],[1045,1103,7.4,"#9ab777"],[1598,1178,7.4,"#b3b740"],[1399,1204,7.4,"#88ae5f"],[1302,1447,7.4,"#7d9b4e"],[1371,581,7.2,"#969c4a"],[1238,620,7.2,"#a1b86f"],[676,650,7.2,"#afbb71"],[1685,1064,7.2,"#b3b54c"],[176,1173,7.2,"#749850"],[978,1245,7.2,"#889258"],[1495,487,7.2,"#95b369"],[776,502,7.2,"#a0bd75"],[1319,511,7.2,"#96b463"],[1582,604,7.2,"#adb237"],[527,740,7.2,"#8d973a"],[1692,801,7.2,"#98a64e"],[1748,831,7.2,"#b1b840"],[1744,841,7.2,"#9bbd6f"],[1291,920,7.2,"#939f3f"],[1694,1034,7.2,"#aab441"],[1045,1068,7.2,"#96ba72"],[1679,1114,7.2,"#9bb674"],[1472,1142,7.2,"#b3b96e"],[1712,1324,7.2,"#9ca046"],[197,1330,7.2,"#79974f"],[1767,1381,7.2,"#95af63"],[1795,1516,7.2,"#8faf66"],[1345,1530,7.2,"#90a864"],[1613,1638,7.2,"#92ac66"],[1587,1656,7.2,"#94b86a"],[1643,1671,7.2,"#9bb86f"],[203,43,7,"#93b568"],[43,333,7,"#89ab5b"],[857,488,7,"#8cb467"],[1904,494,7,"#8fb566"],[893,509,7,"#95ac69"],[1544,512,7,"#93b863"],[1305,513,7,"#92b56c"],[1823,514,7,"#93a44e"],[277,574,7,"#91b568"],[664,581,7,"#aeb675"],[725,581,7,"#b0b770"],[1249,615,7,"#95b16d"],[773,651,7,"#b1b674"],[801,652,7,"#b2b96a"],[1834,663,7,"#96af6a"],[484,692,7,"#c8cb92"],[1441,701,7,"#988b44"],[824,713,7,"#b0b76c"],[824,739,7,"#afb46a"],[236,747,7,"#bcb270"],[810,758,7,"#b3b96f"],[653,817,7,"#9cb972"],[1770,857,7,"#82a85d"],[1764,983,7,"#8fb36f"],[1011,1002,7,"#b7ba79"],[1044,1004,7,"#98b974"],[1044,1131,7,"#97b870"],[1751,1195,7,"#8db15f"],[1334,1257,7,"#98b569"],[1260,1330,7,"#9db372"],[1760,1362,7,"#95b96b"],[1707,1439,7,"#87ab6a"],[1025,1525,7,"#828f4e"],[1180,1540,7,"#7d914f"],[959,1552,7,"#8db261"],[1327,1589,7,"#92b86a"],[1489,1627,7,"#9ab669"],[1418,1636,7,"#9eb86e"],[23,87,6.6,"#94b467"],[969,621,6.6,"#85843b"],[939,622,6.6,"#85853e"],[1936,695,6.6,"#92b169"],[628,704,6.6,"#99a249"],[761,731,6.6,"#a3a966"],[560,744,6.6,"#93a645"],[555,769,6.6,"#d0d4a2"],[1597,855,6.6,"#878438"],[1864,859,6.6,"#85aa61"],[1891,864,6.6,"#83a056"],[1726,901,6.6,"#84a458"],[1686,1055,6.6,"#96b26d"],[180,1250,6.6,"#99c177"],[1225,1522,6.6,"#778e45"],[1347,1592,6.6,"#9bb070"],[1486,599,6.4,"#999e3e"],[714,748,6.4,"#a29c4c"],[1932,813,6.4,"#8fac61"],[1283,925,6.4,"#a0a961"],[1096,1003,6.4,"#cdd5a4"],[1359,1203,6.4,"#8fb063"],[1285,1296,6.4,"#98a249"],[1699,1312,6.4,"#87a762"],[1773,1319,6.4,"#858f3a"],[1015,1408,6.4,"#b6c68c"],[1227,1408,6.4,"#b4c68d"],[240,758,6.4,"#bbb36a"],[909,769,6.4,"#b7c881"],[401,809,6.4,"#cfd09e"],[571,810,6.4,"#cfce9e"],[1720,908,6.4,"#a9b346"],[451,1161,6.4,"#90a967"],[1751,1544,6.4,"#99b268"],[1127,610,6.2,"#8c8437"],[795,789,6.2,"#9da74e"],[1545,824,6.2,"#939f45"],[1735,870,6.2,"#92b168"],[1699,993,6.2,"#98bb71"],[1097,1015,6.2,"#c8cfa0"],[1680,1105,6.2,"#b4b944"],[976,1235,6.2,"#789d56"],[199,165,6,"#96b266"],[184,179,6,"#93b56d"],[208,221,6,"#96bb69"],[1169,513,6,"#95b26b"],[1205,513,6,"#97b770"],[1140,612,6,"#92af6c"],[1943,738,6,"#aeae5c"],[447,768,6,"#cfd29e"],[854,769,6,"#b8c57e"],[862,769,6,"#bac881"],[870,769,6,"#b9c882"],[878,769,6,"#b9cb86"],[886,769,6,"#b7c983"],[894,769,6,"#b9cb84"],[560,811,6,"#d2d0a1"],[1754,820,6,"#afb746"],[1793,857,6,"#7b8d3c"],[1304,917,6,"#97a443"],[1783,943,6,"#a1b35f"],[1043,974,6,"#99b770"],[209,1074,6,"#a4c379"],[1774,1342,6,"#85903a"],[1016,1379,6,"#bbc78b"],[895,1409,6,"#90b268"],[937,1452,6,"#8da460"],[1291,1456,6,"#838f59"],[951,1481,6,"#b8c78e"],[1715,1492,6,"#97b66e"],[16,66,5.8,"#98ba68"],[504,364,5.8,"#758c4d"],[1138,514,5.8,"#8ea157"],[901,770,5.8,"#b6c782"],[580,810,5.8,"#cfd09f"],[758,821,5.8,"#86913c"],[1580,879,5.8,"#919a44"],[1326,909,5.8,"#9ea95c"],[263,930,5.8,"#94b167"],[1607,934,5.8,"#909341"],[429,1010,5.8,"#99b470"],[445,1060,5.8,"#b8c774"],[470,1080,5.8,"#b0c375"],[228,1152,5.8,"#97b66f"],[443,1164,5.8,"#8ea968"],[1007,1239,5.8,"#89a160"],[163,1285,5.8,"#9cb973"],[1708,1453,5.8,"#9ab775"],[74,1519,5.8,"#b1c38a"],[1207,1528,5.8,"#88925e"],[1052,1557,5.8,"#829050"],[1186,1560,5.8,"#7c8e4a"],[74,43,5.6,"#bac085"],[74,326,5.6,"#b5be86"],[74,404,5.6,"#b9bb82"],[1447,508,5.6,"#9ba445"],[75,560,5.6,"#b8bd85"],[75,570,5.6,"#b7bf89"],[74,589,5.6,"#b3c286"],[74,775,5.6,"#b8bf83"],[74,844,5.6,"#b0bc87"],[74,873,5.6,"#b2bd88"],[74,941,5.6,"#b7bf83"],[74,951,5.6,"#b4be87"],[74,980,5.6,"#b8bf8c"],[456,1065,5.6,"#b1c97d"],[74,1196,5.6,"#b8c08b"],[74,1235,5.6,"#b2c188"],[75,1245,5.6,"#b2bc86"],[1687,1279,5.6,"#a9b473"],[74,1283,5.6,"#b7be89"],[1733,1397,5.6,"#97a54d"],[74,1567,5.6,"#b5c088"],[74,1664,5.6,"#b6be88"],[74,1674,5.6,"#b9bf86"],[75,1713,5.6,"#b5c08c"]],blocks:[{p:[[1711,1660],[1709,1672],[1717,1672],[1724,1680],[1741,1676],[1745,1679],[1742,1683],[1744,1688],[1750,1684],[1751,1673],[1755,1669],[1753,1657],[1743,1656],[1734,1661],[1727,1654],[1722,1653]],h:19.8},{p:[[995,1552],[997,1559],[1011,1565],[1011,1587],[1015,1590],[1131,1589],[1129,1585],[1110,1585],[1104,1580],[1100,1582],[1087,1580],[1079,1585],[1073,1582],[1067,1584],[1060,1575],[1051,1579],[1041,1568],[1042,1560],[1039,1558],[1034,1560],[1022,1554]],h:23.4},{p:[[1252,1549],[1216,1552],[1204,1562],[1196,1561],[1198,1571],[1192,1575],[1190,1582],[1186,1585],[1181,1582],[1176,1585],[1170,1578],[1164,1585],[1160,1582],[1161,1574],[1157,1571],[1152,1581],[1142,1581],[1141,1590],[1187,1588],[1216,1591],[1220,1587],[1220,1565],[1224,1562],[1245,1562],[1249,1559]],h:22.4},{p:[[1171,1559],[1170,1555],[1160,1552],[1163,1546],[1170,1545],[1167,1540],[1136,1543],[1082,1542],[1074,1551],[1066,1555],[1075,1564],[1082,1562],[1088,1566],[1093,1560],[1101,1559],[1110,1567],[1117,1562],[1129,1567],[1140,1563],[1147,1566],[1156,1562],[1164,1568]],h:23.7},{p:[[1833,1680],[1749,1607],[1828,1515],[1912,1588]],h:36.4,box:1},{p:[[1571,1520],[1565,1515],[1556,1515],[1543,1521],[1539,1533],[1535,1536],[1512,1536],[1505,1543],[1505,1560],[1512,1567],[1535,1566],[1542,1562],[1542,1554],[1545,1552],[1541,1547],[1543,1542],[1558,1546],[1574,1538]],h:23.3},{p:[[989,1520],[1003,1526],[1014,1524],[1015,1519],[1025,1512],[1035,1521],[1060,1525],[1070,1532],[1161,1531],[1170,1527],[1190,1533],[1196,1525],[1206,1519],[1212,1520],[1220,1513],[1241,1517],[1238,1509],[1226,1510],[1222,1499],[1209,1499],[1169,1478],[1158,1477],[1149,1469],[1125,1482],[1109,1481],[1091,1469],[1025,1499],[1003,1500],[998,1507],[990,1509]],h:37.5},{p:[[1586,1423],[1583,1422],[1574,1427],[1563,1424],[1554,1428],[1553,1433],[1562,1439],[1576,1431],[1583,1434],[1587,1432]],h:16.6},{p:[[1721,1387],[1716,1388],[1714,1401],[1719,1414],[1724,1412],[1725,1406],[1724,1389]],h:15.7},{p:[[1537,1373],[1535,1376],[1540,1413],[1543,1415],[1542,1424],[1547,1428],[1550,1421],[1547,1403],[1551,1398],[1544,1390],[1544,1376]],h:17.3},{p:[[1667,1334],[1676,1338],[1689,1329],[1694,1330],[1700,1327],[1701,1323],[1697,1320],[1691,1319],[1685,1322],[1672,1318],[1667,1321]],h:17.3},{p:[[1303,1300],[1278,1308],[1270,1325],[1269,1348],[1248,1352],[1248,1364],[1257,1370],[1257,1380],[1249,1387],[1249,1392],[1259,1400],[1271,1398],[1282,1403],[1289,1417],[1288,1429],[1296,1433],[1299,1423],[1311,1414],[1312,1384],[1303,1376],[1310,1369],[1311,1359],[1324,1347],[1328,1335],[1326,1317],[1315,1304]],h:32.1},{p:[[1664,1296],[1665,1308],[1672,1312],[1682,1304],[1688,1307],[1697,1302],[1697,1299],[1688,1295],[1682,1298],[1669,1292]],h:17.1},{p:[[1544,1282],[1530,1289],[1531,1297],[1539,1303],[1535,1306],[1528,1300],[1518,1305],[1514,1312],[1516,1315],[1525,1313],[1531,1322],[1520,1337],[1524,1368],[1532,1371],[1535,1361],[1530,1339],[1535,1331],[1533,1320],[1538,1316],[1569,1319],[1575,1349],[1570,1353],[1562,1352],[1560,1360],[1563,1365],[1579,1372],[1580,1387],[1565,1395],[1568,1406],[1580,1404],[1585,1408],[1588,1421],[1594,1417],[1576,1297],[1563,1284],[1555,1288]],h:27.1},{p:[[1444,1274],[1423,1272],[1392,1298],[1368,1298],[1352,1303],[1355,1322],[1347,1340],[1348,1477],[1351,1479],[1367,1478],[1365,1468],[1381,1461],[1492,1462],[1496,1465],[1495,1470],[1502,1471],[1511,1458],[1511,1430],[1518,1425],[1516,1419],[1497,1420],[1496,1437],[1474,1450],[1410,1450],[1392,1443],[1385,1434],[1385,1420],[1375,1417],[1378,1412],[1375,1397],[1379,1394],[1518,1394],[1503,1379],[1496,1387],[1480,1387],[1477,1368],[1461,1364],[1463,1359],[1475,1358],[1479,1351],[1485,1350],[1477,1344],[1477,1338],[1466,1345],[1451,1345],[1444,1340],[1459,1328],[1467,1330],[1473,1324],[1464,1322],[1458,1315],[1461,1307],[1456,1304],[1454,1286]],h:38},{p:[[1659,1254],[1660,1263],[1666,1267],[1679,1260],[1686,1263],[1693,1260],[1690,1248],[1678,1252],[1665,1248]],h:17.5},{p:[[959,1237],[952,1244],[946,1243],[948,1250],[944,1253],[927,1252],[922,1262],[923,1277],[933,1279],[929,1284],[923,1283],[924,1323],[946,1327],[937,1342],[942,1362],[935,1366],[936,1371],[927,1379],[935,1394],[933,1404],[925,1407],[933,1412],[931,1418],[925,1419],[925,1426],[934,1438],[939,1430],[943,1430],[944,1440],[953,1448],[958,1447],[952,1434],[955,1421],[967,1411],[985,1413],[990,1405],[987,1399],[989,1372],[985,1365],[973,1360],[975,1341],[967,1329],[971,1324],[987,1323],[987,1297],[970,1296],[958,1282],[960,1261],[968,1256],[967,1246]],h:35.6},{p:[[1656,1231],[1662,1236],[1679,1228],[1681,1222],[1688,1222],[1688,1217],[1685,1215],[1674,1219],[1662,1215],[1655,1221]],h:17.3},{p:[[1688,1126],[1690,1129],[1708,1132],[1708,1124],[1704,1122],[1692,1122]],h:15.2},{p:[[1445,1108],[1427,1103],[1401,1103],[1396,1106],[1395,1114],[1373,1119],[1365,1135],[1351,1140],[1351,1159],[1359,1174],[1407,1175],[1404,1157],[1409,1143],[1428,1127],[1442,1127],[1440,1118]],h:28.2},{p:[[973,1094],[968,1103],[969,1121],[955,1132],[952,1146],[961,1159],[961,1168],[968,1166],[972,1176],[986,1180],[995,1172],[992,1156],[997,1143],[988,1132],[1001,1126],[1003,1108],[998,1095]],h:25.8},{p:[[1545,1090],[1543,1093],[1549,1103],[1548,1108],[1560,1120],[1545,1140],[1541,1140],[1529,1126],[1521,1127],[1511,1122],[1508,1123],[1517,1135],[1526,1140],[1543,1157],[1556,1148],[1576,1121],[1576,1117]],h:21.4},{p:[[1467,1058],[1475,1067],[1471,1083],[1477,1085],[1484,1082],[1489,1083],[1494,1087],[1496,1097],[1504,1097],[1508,1089],[1495,1079],[1502,1065],[1492,1066],[1471,1056]],h:18.8},{p:[[1302,1039],[1309,1046],[1334,1057],[1334,1067],[1339,1079],[1351,1083],[1367,1076],[1371,1066],[1371,1057],[1364,1045],[1350,1042],[1343,1046],[1339,1043],[1339,1035],[1335,1031],[1319,1039]],h:22.6},{p:[[1526,1009],[1528,1031],[1543,1038],[1551,1035],[1550,1021],[1553,1012],[1536,1012],[1530,1007]],h:18.2},{p:[[1534,970],[1534,981],[1528,986],[1536,1e3],[1539,998],[1539,983],[1548,974],[1546,971]],h:16.1},{p:[[1342,960],[1328,959],[1305,968],[1299,977],[1317,975],[1335,983]],h:18.2},{p:[[1005,951],[991,960],[968,962],[965,969],[972,974],[972,989],[967,995],[959,990],[959,975],[942,976],[925,967],[925,1009],[941,1014],[951,1022],[957,1034],[967,1036],[965,1041],[959,1042],[956,1059],[972,1074],[985,1074],[997,1058],[996,1044],[990,1038],[1001,1034],[1002,1005],[993,1e3],[982,1001],[977,994],[987,987],[1010,987],[1e3,977],[1007,955]],h:31.2},{p:[[1496,898],[1500,904],[1495,915],[1500,920],[1497,924],[1500,939],[1505,924],[1516,916],[1531,919],[1537,925],[1541,938],[1546,935],[1557,937],[1564,925],[1575,922],[1575,909],[1563,914],[1552,908],[1549,897],[1542,902],[1536,898],[1526,898],[1524,906],[1515,913],[1505,910],[1499,903],[1501,898]],h:22.2},{p:[[1092,885],[1090,891],[1099,894],[1104,899],[1104,905],[1113,903],[1107,894],[1107,888]],h:15.6},{p:[[1063,885],[1062,888],[1068,892],[1067,903],[1072,906],[1081,905],[1083,895],[1075,892],[1069,884]],h:16.1},{p:[[1314,886],[1307,881],[1296,883],[1301,894],[1314,889]],h:15.1},{p:[[1718,870],[1709,877],[1709,885],[1714,890],[1726,887],[1726,881],[1719,883],[1715,880],[1717,876],[1723,875]],h:15.7},{p:[[1265,867],[1267,880],[1277,886],[1284,881],[1291,880],[1288,875],[1288,866],[1298,858],[1307,860],[1312,867],[1312,872],[1319,875],[1329,875],[1335,872],[1341,876],[1347,876],[1356,870],[1353,857],[1347,853],[1335,858],[1327,854],[1314,857],[1309,850],[1299,847],[1287,848],[1287,857],[1282,864],[1268,863]],h:22.3},{p:[[1719,849],[1718,859],[1726,864],[1735,858],[1743,860],[1743,854],[1738,853],[1730,845]],h:16.6},{p:[[1060,853],[1061,862],[1066,867],[1074,869],[1084,858],[1092,867],[1098,869],[1110,863],[1111,857],[1110,853],[1099,846],[1083,851],[1069,845],[1062,848]],h:19.6},{p:[[1526,841],[1520,845],[1520,849],[1530,855],[1532,864],[1527,871],[1520,874],[1520,884],[1527,886],[1531,891],[1533,888],[1530,886],[1529,877],[1538,869],[1548,869],[1548,857],[1544,854],[1541,845]],h:18.6},{p:[[800,845],[800,874],[804,874],[808,867],[814,865],[811,861],[813,853],[835,852],[839,855],[836,866],[843,871],[846,885],[850,885],[849,843],[806,840]],h:20.4},{p:[[1275,837],[1259,839],[1246,835],[1237,842],[1222,836],[1214,842],[1216,855],[1206,860],[1200,849],[1194,846],[1168,849],[1161,845],[1150,848],[1140,844],[1128,853],[1134,867],[1169,865],[1176,869],[1185,864],[1194,870],[1202,868],[1209,878],[1201,884],[1148,884],[1144,891],[1149,894],[1212,894],[1221,891],[1216,880],[1224,875],[1234,882],[1243,880],[1248,872],[1245,861],[1261,855]],h:28.6},{p:[[1872,814],[1875,820],[1885,822],[1891,810],[1877,809]],h:15.3},{p:[[1499,801],[1492,807],[1484,808],[1474,799],[1467,806],[1466,814],[1456,816],[1449,822],[1448,829],[1454,833],[1454,836],[1467,843],[1469,854],[1481,854],[1499,837],[1498,824],[1505,818],[1515,818],[1511,809]],h:23.4},{p:[[1338,788],[1332,794],[1330,801],[1335,807],[1343,810],[1348,802],[1345,795],[1350,790]],h:16.4},{p:[[314,778],[228,779],[204,787],[201,857],[212,861],[214,873],[224,872],[215,854],[215,846],[235,827],[246,825],[257,829],[266,837],[271,849],[268,864],[259,873],[246,878],[228,875],[234,882],[233,888],[240,894],[241,906],[227,926],[254,925],[274,919],[279,928],[295,927],[296,917],[314,905]],h:38},{p:[[992,777],[925,776],[922,779],[922,793],[940,800],[940,814],[955,816],[960,814],[960,807],[951,801],[951,791],[963,784],[968,786],[976,796],[993,796],[995,789]],h:22.1},{p:[[597,777],[590,775],[577,780],[550,780],[548,790],[561,793],[582,793],[587,796]],h:18.4},{p:[[1475,775],[1471,768],[1461,760],[1451,767],[1437,762],[1426,772],[1414,778],[1407,792],[1411,800],[1418,805],[1430,798],[1442,807],[1449,807],[1452,801],[1444,794],[1445,784],[1454,778],[1462,780],[1468,786],[1474,780]],h:22.6},{p:[[666,739],[663,741],[664,763],[674,766],[679,776],[660,780],[651,791],[653,806],[667,817],[687,818],[691,811],[691,797],[686,786],[707,780],[713,772],[713,760],[700,747],[687,747]],h:25.8},{p:[[1403,738],[1399,738],[1394,743],[1382,740],[1379,746],[1399,753]],h:15.5},{p:[[1164,760],[1164,765],[1170,769],[1166,795],[1179,796],[1184,803],[1184,813],[1180,817],[1183,823],[1177,829],[1189,834],[1197,827],[1195,818],[1208,806],[1219,805],[1230,815],[1243,810],[1254,815],[1264,810],[1272,814],[1285,810],[1294,815],[1307,808],[1305,796],[1310,790],[1323,790],[1332,784],[1332,761],[1338,754],[1335,743],[1329,741],[1242,741],[1233,755],[1237,760],[1238,775],[1237,789],[1232,793],[1228,790],[1229,759],[1219,759],[1211,750],[1217,738],[1228,736],[1225,730],[1193,731],[1191,745],[1205,754],[1204,763],[1196,769],[1187,767],[1180,756]],h:38},{p:[[330,751],[336,760],[416,757],[454,759],[462,755],[462,750],[454,747],[423,748],[416,743],[415,729],[402,726],[381,728],[377,745],[373,748],[334,748]],h:24.1},{p:[[1775,797],[1775,701],[1922,701],[1922,797]],h:38.6,box:1},{p:[[645,716],[622,719],[619,701],[610,692],[581,697],[584,720],[577,730],[569,733],[568,756],[579,765],[597,763],[604,751],[599,733],[611,727],[615,730],[614,743],[621,755],[629,758],[644,755],[652,741]],h:27.8},{p:[[640,661],[641,667],[651,671],[640,684],[641,703],[652,710],[674,706],[678,696],[672,680],[674,676],[679,676],[688,686],[703,684],[701,669],[707,664],[715,663],[724,669],[737,663],[745,668],[747,677],[736,687],[736,694],[730,701],[735,722],[743,727],[766,722],[777,743],[784,748],[814,747],[813,736],[820,725],[813,713],[820,703],[822,675],[810,662],[784,656],[772,663],[766,675],[759,677],[750,671],[747,657],[707,656],[696,664],[663,656],[645,656]],h:35.8},{p:[[876,663],[876,666],[891,672],[901,685],[897,697],[899,701],[915,700],[927,687],[941,686],[929,676],[930,667],[937,661],[947,662],[952,669],[951,678],[943,685],[953,687],[962,681],[961,658],[881,656]],h:23.9},{p:[[1103,654],[1106,658],[1106,672],[1109,680],[1120,679],[1114,672],[1114,663],[1125,655],[1136,662],[1137,670],[1153,669],[1154,656],[1146,651],[1110,650]],h:19},{p:[[1050,678],[1085,680],[1098,664],[1101,653],[1082,651],[1078,662],[1066,667],[1058,661],[1057,651],[1049,652]],h:20.2},{p:[[336,625],[323,628],[323,632],[319,635],[319,638],[332,651],[333,663],[328,673],[330,676],[339,673],[339,628]],h:18},{p:[[1523,612],[1521,613],[1520,633],[1522,636],[1531,622]],h:15.1},{p:[[1559,557],[1548,556],[1538,562],[1541,569],[1537,572],[1530,570],[1523,576],[1523,582],[1534,582],[1540,579],[1546,586],[1555,588],[1554,578],[1549,575],[1552,566],[1557,565]],h:18.1},{p:[[330,556],[340,565],[341,572],[345,574],[372,572],[376,568],[374,565],[364,568],[353,557]],h:17.3},{p:[[462,552],[457,557],[457,578],[463,583],[472,582],[478,577],[478,570],[467,560],[466,553]],h:17.4},{p:[[1218,555],[1220,558],[1226,555],[1237,558],[1265,556],[1259,549],[1257,538],[1228,540],[1225,550]],h:18.7},{p:[[1054,541],[1055,555],[1063,558],[1081,557],[1073,549],[1072,539],[1058,538]],h:17},{p:[[1359,555],[1352,550],[1351,540],[1344,537],[1329,539],[1329,549],[1322,557],[1357,558]],h:17.8},{p:[[922,539],[923,548],[917,556],[930,560],[945,557],[938,549],[939,538]],h:17.1},{p:[[723,536],[701,540],[696,537],[690,540],[670,538],[668,542],[678,545],[720,544]],h:16.3},{p:[[946,530],[961,542],[957,556],[966,556],[979,563],[994,558],[984,549],[984,541],[990,532],[984,529],[971,529],[965,533],[959,530]],h:19.7},{p:[[872,538],[875,556],[880,555],[885,558],[897,556],[902,559],[907,557],[900,548],[901,536],[895,530],[886,529],[880,532],[878,537]],h:18.8},{p:[[493,529],[502,544],[509,550],[514,550],[504,534],[497,528]],h:15.3},{p:[[1090,554],[1104,563],[1110,560],[1125,563],[1143,556],[1159,557],[1166,563],[1187,557],[1209,558],[1211,555],[1204,551],[1202,543],[1211,532],[1207,527],[1189,529],[1188,536],[1182,540],[1181,551],[1168,556],[1160,549],[1160,540],[1167,534],[1165,527],[1151,526],[1143,532],[1136,526],[1126,529],[1103,527],[1095,537],[1096,547]],h:26},{p:[[1314,529],[1305,525],[1293,530],[1288,538],[1281,539],[1282,548],[1271,559],[1286,561],[1294,557],[1313,556],[1307,549],[1307,540],[1315,533]],h:19.5},{p:[[712,524],[695,520],[690,523],[682,522],[677,527],[695,531],[700,528],[710,528]],h:15.8},{p:[[806,521],[806,537],[808,538],[818,533],[832,537],[841,533],[830,520]],h:17.5},{p:[[633,511],[630,525],[632,531],[638,535],[647,521]],h:16.1},{p:[[1366,616],[1366,508],[1475,508],[1475,616]],h:34.6,box:1},{p:[[785,567],[783,551],[772,547],[763,535],[763,523],[769,511],[763,507],[755,512],[743,498],[732,511],[721,516],[720,532],[729,531],[734,540],[754,539],[759,547],[755,553],[679,554],[668,551],[659,553],[654,563],[644,565],[633,553],[600,552],[602,561],[608,563],[617,575],[632,567],[673,573],[700,568],[711,575],[721,569],[761,568],[775,574]],h:29.3},{p:[[1560,520],[1560,527],[1570,526],[1581,535],[1576,546],[1560,547],[1564,551],[1606,551],[1616,537],[1627,544],[1657,551],[1677,563],[1681,570],[1689,570],[1692,574],[1689,580],[1703,591],[1708,601],[1709,616],[1704,629],[1729,642],[1740,639],[1753,624],[1759,623],[1778,640],[1779,649],[1792,657],[1808,679],[1820,674],[1817,656],[1832,641],[1835,630],[1852,609],[1826,587],[1813,604],[1781,582],[1776,584],[1779,595],[1788,594],[1792,599],[1786,609],[1694,540],[1698,535],[1706,543],[1715,542],[1723,552],[1757,572],[1767,584],[1773,584],[1764,568],[1734,546],[1727,545],[1691,513],[1702,497],[1678,480],[1670,481],[1655,509],[1642,519],[1640,525],[1625,524],[1617,534],[1611,527],[1614,525],[1612,520],[1612,526],[1606,530],[1597,528],[1595,520],[1586,517]],h:38},{p:[[510,453],[502,458],[501,477],[504,484],[511,490],[510,496],[518,499],[528,498],[535,490],[535,486],[528,488],[520,486],[512,480],[509,467],[517,459],[514,454]],h:18.2},{p:[[729,446],[722,447],[721,456],[714,455],[707,461],[702,458],[698,465],[704,467],[723,462],[724,456],[728,454]],h:15.9},{p:[[49,440],[45,448],[44,470],[45,476],[55,478],[57,475],[53,470],[52,457],[54,448]],h:16.5},{p:[[701,417],[695,427],[699,437],[694,442],[698,446],[698,451],[702,453],[709,440],[703,436],[708,428],[704,418]],h:16.5},{p:[[706,406],[689,407],[675,417],[672,439],[674,450],[683,459],[680,464],[682,467],[691,462],[692,456],[682,452],[683,446],[677,441],[677,428],[693,412],[702,413],[707,410]],h:18},{p:[[556,391],[549,400],[549,441],[559,448],[558,458],[579,476],[580,485],[553,489],[552,496],[559,507],[566,508],[571,493],[582,494],[597,513],[580,525],[581,530],[600,522],[599,517],[607,513],[611,516],[607,528],[611,538],[617,514],[631,508],[628,483],[632,474],[642,464],[663,458],[657,451],[629,460],[620,454],[630,446],[649,443],[651,396],[643,392]],h:37.9},{p:[[207,466],[125,384],[207,303],[288,384]],h:36.2,box:1},{p:[[659,281],[659,284],[666,287],[673,284],[678,287],[686,284],[692,287],[700,284],[706,287],[714,284],[723,287],[728,284],[721,279],[714,282],[708,278],[701,281],[693,278],[686,282],[679,278],[672,283],[665,279]],h:17.1},{p:[[633,280],[635,287],[643,284],[652,287],[657,284],[657,281],[652,279],[643,282],[637,278]],h:15.1},{p:[[604,196],[604,199],[608,201],[615,198],[621,202],[629,199],[638,202],[644,199],[651,203],[658,199],[666,202],[672,198],[679,202],[686,198],[694,202],[700,198],[706,202],[715,199],[722,203],[729,199],[733,201],[740,199],[737,193],[729,196],[724,193],[715,195],[691,193],[686,196],[679,193],[671,196],[666,193],[658,197],[652,193],[644,195],[635,193],[629,197],[623,193],[615,196],[607,193]],h:19.6},{p:[[687,138],[691,142],[701,139],[706,142],[715,140],[720,143],[728,140],[728,137],[723,134],[715,138],[709,134],[701,137],[693,134]],h:16},{p:[[630,137],[635,143],[643,140],[651,143],[657,139],[652,134],[644,137],[635,134]],h:15.4},{p:[[810,121],[808,122],[808,140],[816,141],[816,122]],h:15.3},{p:[[716,49],[716,52],[721,55],[729,52],[738,55],[741,52],[738,47],[729,50],[722,47]],h:15.1}],rounds:[[1667,1532,38.4],[399,1512,74.6]],stalls:[[1431,1542,124,68,0,2],[1308,1496,31.2,19.6,-.3,1],[926,1496,26,18.7,.3,1],[1379,1483,16.5,15.7,1.1,1],[1120,1368,29.3,28.6,.2,1],[1382,1254,61.1,59,-1.5,1],[1455,1243,43.7,41.7,-.2,1],[932,1188,34.7,21,1.5,1],[931,1111,76,21,-1.6,1],[1733,1082,21,21,-1.6,1],[1574,1055,29.5,21.3,.1,1],[742,1044,79.3,58.8,.8,2],[1731,1019,36,36,-1.6,1],[1589,990,15,14,-1.6,1],[1734,933,40.9,39.5,.1,1],[470,929,52.5,37.1,-1.5,1],[673,867,42,12,0,1],[590,878,70,64,-1.6,1],[456,867,65,49,0,1],[744,866,68,50,0,1],[1760,803,19.4,13.5,.2,1],[781,811,37,37,-1.6,1],[901,800,22.8,21,-.5,1],[735,806,41,38,-1.6,1],[629,786,17,12,0,1],[1691,779,19.9,12.8,1.3,1],[480,795,76.3,43.4,-.8,1],[1379,771,22,21,0,1],[982,679,22.4,22,-1.4,1],[258,643,94.6,68.8,-1.5,2],[396,564,22,16,0,1],[459,525,32,31,-1.6,1],[1769,536,124.4,22,.6,2],[129,448,40,9,-1.6,1],[452,424,87.3,37.4,.1,2],[4,306,23,9,-1.6,1]],tents:[[957,276,22,10,-1.6],[933,276,22,9,-1.6],[908,276,22,9,-1.6],[884,275,21,9,-1.6],[860,275,21,9,-1.6],[836,275,21,9,-1.6],[812,276,22,9,-1.6],[957,203,21,9,-1.6],[933,203,20,10,-1.6],[908,203,21,9,-1.6],[884,203,21,9,-1.6],[836,203,20,9,-1.6],[812,203,21,10,-1.6],[860,202,21,9,-1.6],[426,132,20,9,-1.6],[957,131,21,10,-1.6],[933,131,21,10,-1.6],[908,131,21,9,-1.6],[884,131,21,9,-1.6],[860,131,21,9,-1.6],[836,131,21,10,-1.6],[523,131,21,9,-1.6],[499,132,22,10,-1.6],[474,131,21,9,-1.6],[450,131,21,9,-1.6],[402,131,21,10,-1.6],[378,131,21,10,-1.6],[957,58,21,9,-1.6],[933,58,21,10,-1.6],[908,58,21,9,-1.6],[884,58,20,9,-1.6],[860,58,20,10,-1.6],[835,58,20,9,-1.6],[811,58,21.3,9.3,1.5]],parasols:[[985,1340,15.5],[1114,1088,22.3],[1503,979,16.8],[790,956,21.9],[1334,624,13.7],[1055,616,14],[884,616,13.8],[655,615,14],[773,615,13.6],[904,526,10.3],[1003,204,11.7],[1002,130,12.5],[1001,58,12.2],[575,57,12.1]],sails:[[1e3,1456,50.3,-1.4],[1325,1142,40.5,-.6],[1594,1056,40.5,-1.2],[1412,1010,42.1,-1.6],[1227,918,27.2,-1.5],[527,823,27.5,-1.4],[1111,811,55.7,-.5],[877,724,55,-1.6],[862,654,29.2,-1.5],[316,137,34.3,-1.6]],signs:[[1118,1449,30.7],[974,1431,19.6],[1265,1418,21.6],[977,1274,21.2],[1518,1256,35.9],[810,1203,30.1],[919,1157,21.3],[1690,1149,20.6],[1436,1159,31.7],[1351,1117,19.5],[1526,1105,21],[925,1043,30.1],[1313,1007,29.6],[1736,982,19.5],[576,982,30],[947,954,19.6],[1373,960,29.5],[1520,933,15.9],[1562,902,9.1],[1118,890,9],[1050,887,9],[1744,890,14.5],[370,905,31],[1080,882,9.1],[686,901,31.2],[823,882,20.9],[1300,870,9.8],[1275,854,11.2],[1454,851,12.4],[243,851,23.8],[1508,829,9],[1316,799,9.1],[962,795,9.1],[1455,789,9.1],[607,794,15.7],[1664,786,19.5],[1256,772,9],[1311,764,9],[967,740,17.3],[874,736,17.1],[940,671,9.1],[1125,667,9.1],[760,665,9.1],[308,657,22.3],[452,657,22.1],[393,652,30.1],[328,616,9.1],[1500,623,19.5],[647,553,9.1],[1362,544,9],[1214,544,9.2],[1125,544,9.1],[1084,544,9],[949,544,9],[911,544,9],[1569,536,9],[784,528,19.6],[702,436,26.2]],planets:[[576,1310,43.5],[718,1169,31.2],[570,1143,47.3],[425,1110,49.3],[843,1087,36.9],[737,1049,42.1],[789,955,24.5],[694,964,32.9],[590,872,41]],sea:[[[2078,0],[2075,172],[2081,277],[2101,389],[2141,522],[2148,612],[2132,686],[2091,792],[2048,940],[2007,1146],[1989,1334],[1999,1706],[1987,1799],[2239,1799],[2239,0]]],letters:[{p:[[1763,287],[1748,330],[1753,330],[1757,321],[1776,321],[1779,329],[1785,330],[1771,288]],holes:[[[1766,295],[1770,301],[1774,313],[1773,316],[1759,315]]]},{p:[[1722,287],[1721,329],[1741,330],[1741,326],[1729,326],[1726,322],[1726,287]],holes:[]},{p:[[1690,287],[1674,330],[1680,330],[1684,321],[1703,321],[1706,329],[1712,330],[1697,287]],holes:[[[1693,295],[1696,299],[1701,314],[1700,316],[1685,315]]]},{p:[[1660,287],[1660,330],[1665,330],[1665,287]],holes:[]},{p:[[1593,287],[1593,330],[1598,330],[1598,287]],holes:[]},{p:[[1584,287],[1560,287],[1560,330],[1565,329],[1565,312],[1567,310],[1580,310],[1580,306],[1565,305],[1565,293],[1567,291],[1584,291]],holes:[]},{p:[[1461,287],[1446,330],[1451,330],[1455,321],[1474,321],[1478,330],[1483,330],[1469,288]],holes:[[[1465,295],[1472,315],[1458,316],[1457,313],[1461,301]]]},{p:[[1409,287],[1409,291],[1419,291],[1421,293],[1421,330],[1426,330],[1426,294],[1429,291],[1438,291],[1438,287]],holes:[]},{p:[[1372,287],[1371,330],[1377,330],[1376,315],[1378,312],[1383,312],[1394,330],[1400,330],[1391,314],[1391,312],[1398,308],[1401,299],[1398,291],[1390,287]],holes:[[[1377,292],[1391,292],[1395,297],[1394,304],[1389,308],[1378,308]]]},{p:[[1339,287],[1324,330],[1329,330],[1333,321],[1352,321],[1355,330],[1361,330],[1346,287]],holes:[[[1342,295],[1350,313],[1349,316],[1334,315]]]},{p:[[1281,287],[1281,330],[1286,330],[1286,312],[1288,310],[1308,310],[1309,329],[1315,330],[1315,288],[1309,288],[1308,306],[1288,306],[1286,304],[1286,287]],holes:[]},{p:[[1622,287],[1616,290],[1609,298],[1607,304],[1608,316],[1615,326],[1624,330],[1635,330],[1643,326],[1648,319],[1641,319],[1637,324],[1631,326],[1621,324],[1616,320],[1613,313],[1614,300],[1619,294],[1626,291],[1633,291],[1642,298],[1648,297],[1639,288],[1629,286]],holes:[]},{p:[[1527,286],[1518,289],[1510,296],[1507,304],[1507,313],[1511,322],[1518,328],[1524,330],[1535,330],[1547,322],[1551,313],[1551,305],[1548,296],[1542,290]],holes:[[[1525,291],[1533,291],[1539,294],[1544,300],[1544,316],[1540,322],[1535,325],[1527,326],[1521,324],[1515,318],[1513,313],[1514,300],[1520,293]]]},{p:[[1897,284],[1889,290],[1888,297],[1893,297],[1893,294],[1897,289],[1903,288],[1910,293],[1910,301],[1907,307],[1887,326],[1887,328],[1917,329],[1916,325],[1899,325],[1897,323],[1911,310],[1916,298],[1912,287],[1906,284]],holes:[]},{p:[[1859,284],[1854,286],[1849,292],[1847,300],[1847,315],[1851,325],[1854,328],[1865,330],[1873,327],[1877,320],[1879,309],[1878,296],[1874,288],[1870,285]],holes:[[[1860,289],[1868,290],[1873,299],[1872,319],[1865,325],[1858,324],[1855,321],[1852,312],[1854,294]]]},{p:[[1819,284],[1812,289],[1810,297],[1815,297],[1816,293],[1820,289],[1826,288],[1832,293],[1832,302],[1826,311],[1810,325],[1810,329],[1839,329],[1839,325],[1820,324],[1836,306],[1838,293],[1836,289],[1829,284]],holes:[]},{p:[[1943,283],[1937,284],[1931,288],[1927,296],[1926,304],[1929,323],[1932,327],[1940,330],[1951,328],[1957,319],[1956,308],[1951,302],[1939,301],[1933,305],[1931,304],[1932,295],[1939,288],[1945,288],[1951,294],[1955,294],[1952,287]],holes:[[[1937,306],[1945,305],[1951,310],[1952,318],[1948,324],[1938,325],[1933,321],[1932,311]]]},{p:[[1817,150],[1816,197],[1819,211],[1829,227],[1845,239],[1856,243],[1873,245],[1904,243],[1923,234],[1937,219],[1943,203],[1943,150],[1938,145],[1928,145],[1922,153],[1923,189],[1922,202],[1919,209],[1907,221],[1892,226],[1868,226],[1859,224],[1850,219],[1842,211],[1837,197],[1837,151],[1832,145],[1828,144],[1822,145]],holes:[]},{p:[[1675,151],[1670,162],[1670,235],[1674,242],[1683,244],[1688,242],[1691,238],[1691,165],[1693,163],[1770,164],[1775,169],[1776,177],[1769,184],[1700,185],[1700,190],[1708,200],[1715,203],[1745,204],[1781,243],[1789,244],[1795,241],[1797,238],[1796,230],[1773,204],[1786,196],[1792,190],[1796,182],[1796,165],[1787,152],[1779,147],[1768,144],[1690,144],[1682,146]],holes:[]},{p:[[1639,144],[1633,147],[1630,151],[1630,236],[1632,241],[1638,244],[1646,243],[1651,237],[1651,151],[1647,146]],holes:[]},{p:[[1486,155],[1484,160],[1484,228],[1487,235],[1492,240],[1502,244],[1582,244],[1597,238],[1607,227],[1611,217],[1611,208],[1603,193],[1610,183],[1611,170],[1605,156],[1595,148],[1581,144],[1504,144],[1494,147]],holes:[[[1505,164],[1584,164],[1589,169],[1590,176],[1585,183],[1580,185],[1513,185],[1516,194],[1522,200],[1530,203],[1584,204],[1590,212],[1589,219],[1582,225],[1507,225],[1505,223]]]},{p:[[1452,144],[1444,151],[1444,238],[1449,243],[1457,244],[1460,243],[1465,236],[1465,152],[1459,145]],holes:[]},{p:[[1299,149],[1298,238],[1301,242],[1311,244],[1318,239],[1318,179],[1320,176],[1407,242],[1417,244],[1424,239],[1425,157],[1424,150],[1419,145],[1409,145],[1404,150],[1404,211],[1402,213],[1315,146],[1306,144]],holes:[]}],grid:{g:4,w:560,h:450,path:"AAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAABAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAHAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAB8AAAAAAAwAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAH4AAAAPgAAAAAAAAAAgAAAAAAAgAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB+AAAAD4AAAAAAAAAAMAAAAAAAMAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAeAAAAAAAAAADAAAAAAACAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAHgAAAAAAAAAB4AAAAAAAwAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB8AAAAB8AAAAAAAAAAQAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAfPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAHwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAPwAAAAAAAAAAAAAAABwAAAAAAA4AAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAACAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAgAAAAAAAwAAAAAAAADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAIAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAABgAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAMAAAAAAAOAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA/AAAAAAAAAAAAAAAADAAAAAAADgAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAwAAAAAAA4AAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAD8AAAAAAAAAAAAAAAABAAAAAAAMAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAA/AAAAAAAAAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAABAAAAAPwAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAA4AAAAA/AAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAOAAAAAPwAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAf////////8H///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAwAAAAA/AAAAA/////////gAf///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAEAAAAAPgAAAB////////4AAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADwAAAD////////8AAB//z//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAA4AAAB///////4/AAAP/4eA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAMAAAAP//////+GAAAD/8DAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADAAAAD///////jAAAA+/AgB//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAwAAAA///////4AAAAAAAIAf//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAMAAAAH/////+GAAAAAAAGAHv//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAB//////AAAAAAAAAABgf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAf/////wAAAAgAACAAQH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAIA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAQAB//////AAAAAAwAIAGAGH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAQAAAAAAAAAAf/////gAAAAA4wGBDAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAOAAAAAAAAAAH///f/wAAAADwAAAfgAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAADwAAAABAAAAB//zA7AAAAAA4AAABwAAB////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAA+AAAAAQAAAA7w4AAAACAAAGAAAAAAwAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAP4AAAAEAAAAIIEAAAAAgAABAAAAAAYAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAD/AAAABAAAAAABAAAAADxBgAAAAAAACAPg////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA/wAAAAIAAABAAQAAAAAABwEAAAAAAAAB4P////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAP+IAAADAAAAQAGAAAAAAAYBAAAAAAAAAOD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAD/iAAAowAAAODDyAAYAAAABwAAAAwAAABA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAA/8AAAeOAAADx//wYGAAAAA8AAAAPAAAAYf//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAP/AAAAHwAAAAAAA+BgAAAAPAAAADgAAAH////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAD/gAAAD/AAAAAAAPgYAAAADwAAAA4AAOD+f//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAA/4AAAD/4AAAAAAD4HAAAAA8AAAAOAAD7/Hwf/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAG4//AAAAAAAsBwAAAAPAAAADgAA/gQgD///////AAAAAAAAAAAAAAAAAAAH///8P//8AAAAAAAAAAAAAA///wAAAAAAAAOeP/4AAAAAAJAPMAAIHwAAAA4AAPwEQA////////gAAAAAAAAAAAAAAAB//////B/////4AAAAAAAAAAAf//+AAAAA/+Of/h/+AAAAAAAQD/3DvhyAAAAeAAH8A4AH////////wAAAAAAAAAAAAAH///////gP///////AAAAAAAAAf///gAAAAP/B//wf/wAAAAAAEA////4AYAgAxwAB+AOAB/////////wAAAAAAAAAAB/////////4D//wf/////AAAAAAAf///4AAAAD/w//8H/+AAAAAAHAP///8ACAABgEAAfgDgAf//////////gAAAAAAAH///////////B//AD///////8AAAAf///+AAAAA/8P//B//gf////z4D///+AAgAAABgAP4A8AP////////////gAAAH/////////////4/vgAf/////////AA/////wAAAAP/B//w//8P/////+A////AAIAAAAEAD8APwDh///////////////////////////////x4AA////////////////8AAAAD/wf/8P//n//////gP///wAAAAAAAEB+AAfD4P//////////////////////////////8OAAHv///////////////AAAAA/8P//j/////////5D///4AAAAAAADn/hAD/+A////////////////////////////+PwHwABAz///3//////////4AAAAP/B//wf/////////o////AAAAAAAA+B/yAY/AD/////////////////////////4P+B4GDAAAAHwPwf/////////+AAAAD/4f/8H/////////6////wAAEAAAAHAPwAEDwA////////////////////////+cBvAMBAwAAAB4B4H//////////gAAAA/+P//B/////////8H///+AABAAAABgB8AAAwAP////////////////////////CAAwDAQAAAAAGAeB//////////4AAAAP/D//wf////////+A////gAAAAAAAAAfAAAIAB///////////////////////AAAAMAAAAAAgAAADgf5/////////AAAAD/wf/+P////////PgP///4AQAAAAAAADgAACAAcH/////////////////////gAAADAAAAAEYAAAA8H8P////////wAAAA/8P//D////////z4D////AMAAAAAAAA8AABwAOA//////////////////+B/wACAAgAAAAA+AAAADn+B////////8AAAAP/j//wf///////8+A////4CAAAAAAAAEAIAeYDAH///////f/////f////AP8AAAEwAAAAAHAAAAA//gf////////gAAAAAAAAAH////////DAP////kAAAAAAEAAACAD/AABwn////7A+/34fAf5/sAB8AAAB4AAAAABgAAAAP/8P////////4AAAAAHgAAz//////9mwwD/////AAAAAAAAAAAgI/+AAYA///8IAGAwEDgBgAAAAAAAABCAAAAAAAAAAED///////////+AAAAAAoAAD//////+AEMA//B//AAAAAAAAAAAEHfxgAAAH//+AAAAEAAgAAAAAAAAAAAAAAQAAAAAAAAA3///////////wAAAAACAAAf//////gBDAP/gH/gAAACAAAAAAA//4IAAAB///gAAAAAAAAAAAAAAAAAAAEIOIAAAAAEAAY///////////8AAAAAAAAAD//////4kx4D/wA/wAAABgAAAAAAAD8BAAAAf//4AAAAAAAAAAAAAAAAAABDAHvAAAAADAAGEOD/////////AAAAAAAAAAf//////+8+A/8APwACAAYAAAAAAAAfAeAAAP//+AAAgcBhgAwuIIAAACAC5gABAAAAAAYABiBAf////////wAAAAAAAAAD////////PgP/ADgAD8AGDwAAAAAADwHAAAD///5wAYPgf/B8H/HAAAAYAf4AAAAAAAABAADAAD////////8AAAAAAAAAA/////+H//4A/wAwAB/ABg8AAAAAAAAAAHAAP///8AABwD/98A//wAAAD4D/AAAAAAAAAAAAQAA/////////AAAAAAAAAAP////vAZ+OAH8AMAB/4AcfAAAAAAAAAAH8AA///zAAAMAf/nAH3MAAAA+A/wAAAAAAAAAAAAAAP////////4AAAAAAAAAB////ggEHAAA5AAAA/+APvwAAAAAAAAAAAAAB/4AAAAAAAAAAAABAAAAPgP4AAAAAAAAAAAAAAD////////+AAAAAAAAAAf//wYAAAgfAAAAAAf/gH/8AAIAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD4D/AAAAAAAAAAAAIAA/////////gAAAAAAAAAH//4CAAAIBwAAOAAf/8D/DgAH8AAAAAAAAAAD/gAAAAAAAAAAAAAAAAA/A/gADAAAAAAAAADgAf////////4AAAAAAAAAA//+AAAACAMAACAAP//AAgAgAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAAAP5P4AA+AAAAAAAABwAP////////+AAAAAAAAAAP//AAIBAABAfAAAH/4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD/7YAA/4AAAAAADAYIH/////////wAAAAAAAAAD//wBHAYAAQH4AAH/8AAAAAAAAAAAAAAABgAH/gAAAAAAAAAAAAAAAAA//AH///wAAAAAAYOABh////////8AAAAAAAAAA//+AH4BAAEB/IAP//gAAAAAAAAAAAA/vgfAD//7wAdAG/u4HeYeAAAAP/wB///8AAAAAACBgAAP////////AAAAAAAAAAH//AAx4AAAAf/AH//48AAAAAAAAMAAHP/n8///4PIeIN/x/////wAAAD/4A////AAAAAAAAMAAD////////wAAAAAAAAAB//wAAMAAAQH/wH////AAAAAAAAAAwCPj4ePD/sEP/H+f8f/n+f8AAAA/+APD//wAAAAAAAA4AA////////8AAAAAAAAAAf/8AADAAAOD/8B////gAAAAAAAAwICBwMDAwfgeA/B/D+D/w/B4AAAAP/ADgH//AAAAAAAACAAP////////AAAAAAAAAAH//AAAwAX///+Af///4AAAAAAAAICAgICAgID4PgPgfgfgf4HgcAAAAH/wAwA//4AAAAABAAgAD////////wAAAAAAAAAB//gAIeDf////wP///+AAAAAAAACAgICAwICA+B4D4H4H4H+B4HAAAAH/8AAAP/4AAAAAA4AEAAf///////8AAAAAAAAAAf/4Av///////+P////wQAAAAAAAwMCAgMCAgfg+B+B+B+B/gfBwAAAB/8AAAD/4AAAAAAAgAxAH////////AAAAAAAAAAH/+AP/////////////+ODw4HHh4eHhwcHBwcH8fw/4/w/w/8P4+AAAAeAAAAB/8AAAAAAAEAHwB////////wAAAAAAAAAB//gB///f///////////x//H///////f///////////////////8AAAHAAAAA//AAAAAAAAAAgAf///////8AAAAAAAAAAf/4AAA7B/////////////////////////////////4P////////AAABAAAAAP/gAAAAAAAAAAAH////////AAAAAAAAAAH//AAAMQf///////////////////////////////+cB////////wAAAQAAAAD/4AAAAAAAAAAAA////////wAAAAAAAAAB//wAABGH/////98Cf///1////5////n//////T//AAf/H2P///8AAAAAAAAB/+AAAAAAAACAAAD///////8AAAAAAAAAAf/8AAARB/////8AAB///4P///4P///g///5//gf/gAH/gQB////AAABwAAAAf/gAAAAAAAABAAA////////AAAAAAAAAAH//AAAMAf////+AAAP//+B///+B///4P/IAH/8H/4AA/wAAP///4AAA8AAAA//4AAAAAAAAAQAAP///////wAAAAAAAAAB//4AADAH/////AAAD///wf///gf//+H/AAB//B//AR/8AAD/4P/OMP/AAAAP/+AAAAAAAAAAAAD///////8AAAAAAAAAAP/+AAAxB/8D//wAAA///4P///4P///o/wAAf/gf/////gAB/+D/////gAAAB//gAAAAAAAAAAAA////////AAAAAAAAAAD//AAAMQP8Af/8AAAP///j////H///4f8AAH/8P/////8Ad//gf////4AAAAP/4AAAAAAAAAgAAP///////wAAAAAAAAAA//wAADED+AD//gAAD////////9////3/gBj//7//////8f//4P/////AAABz//AAAAEAAAAIAAH///////8AAAAAAAAAAP/8AAAyA/AAf+AAAA///////////////+B///////////////D/////wAAB/f/4AGACAAAADAAD8P/////+AAAAAAAAAAD//gAAIAPgADwAAAAD////8//////////wc//////////////9//z//+ACAfz//ADwBgAAAA4QAeB//////gAAAAAAAAAA//4AAAAD4AAYAAAAAf///wD//7/h/////8DP///////////////8///wPwP8f/8D/A8AAAAMAAHgf/////4AAAAAAAAAAP/+AAAAA8AAEAAAAAH///wAf/gAAP////+AA//H/////////////////P+H/n//////gAAgGAAB4H/////+AAAAAAAAAAD//gAAAAPAAAAAAAAA///8AH/wAAD/////AAP8ABAA//////////////////+//////4AAcBgAAeD//////gAAAAAAAAAA//8AAAADwAAAAAAAAf//gAAACAAAA/AAAAAD+AAAAH//////////////////3//////EAEwQAAPx//////wAAAAAAAAAAP/8AAAAA8AAAAAAAAH//wAAAAAAAABgAAAAA/gAAAA//////////////////9///////gAGAAAB///////8AAAAAAAAAAD/+AAAAAPAAAAAAAAB//4AAAAAAAAAQAAAAAP4AAAAP//////////////////v//////8ABgAAAf///////AAAAAAAAAAAf/AAAAAD4AAAAAAAA//+AAAAAAABAcAAAAAD+AAAAH//////////////////9///////AAYAAAH///////gAAAAAAAAAAH/wAAAAA+AAMAAAAAP//wAAAAAAAwEAAAAAA/gAEAB///////////////////H//////4AAAAAB3//////4AAAAAAAAAAB/8AAAAAPwAHAAAAAD//+AAAAAAAECAAAAAAP4ADAA///////////////////4///////AQAAAAYf/////+AAAAAAAAAAAf/gAAABH+AD8AAAAA///AAAAAAAAAAAAAAAD/ABwD//////////Z/////////P//////weAAAGMD//////gAAAAAAAAAAH/4AABh//4D/z4AAAPx/wAAAAAAAAAAAAAAA/wA8H/////////4AM////////7//////gPAAAD/A//////wAAAAAAAAAAB/+AAAY///z//+AAADwH4AAAAAAAAAAAAAQAf8Af//////////+AAB////////f/////wPgAgABwP/////8AAAAAAAAAAAf/gAAGH//////gAAD8B+AAA+AAAA+AAAGeD//AP///////////4AAf///////7/////4DwAAAAMH//////AAAAAAAAAAAH/4AADh//////4AAB+ANgAYDgAAAfwAAP/5//wDz////////Mf/8AA////////f/////AAAAAABw//////gAAAAAAAAAAB/+AP/wf/////+AAAPAAAAMAwAAAP8AAH///f8A9/////+/HAD//kAH///////7/////wAAAAAAYB/////4AAAAAAAAAAAf/AH/8H//////gAADgAAADgYAAAD/gAD///h/AP/////+BAwAf//gAf//////+f////+AAAAAAGAf////8AAAAAAAAAAAH/wH//B//////4AAAwAAAA4EAAAAP8B94AgAfwH//////gAEAH///gB///////h/////gAAAAAAAH/////AAAAAAAAAAAB/wD//4//////+AAAIAAAAfCAAAAB5gR+AIAH4D//////wEBAB//D8Af//////8f////4AAAAAAAA/////wAAAAAAAAAAAfwA//////////gAACAAAAf/gAAAAAAADgCAB+A//////8BA4Aw9gf4P///////H////+AAAAAAAAP////4AAAAAAAAAAAH8AH/////////4AABgAAAH/4AAAAAAAA4AgAfgP///8P/g4fAYDgD/Hx//////+/////gAAAAAAAH////+AAAAAAAAAAAB+AB/////////+AAH8AAAB//AAAACAAAOAAAH9////+B/8f/+GAMBg/4H//////3////4AAAAAAAB/////gAAAAAAAAAAAfAAP/////gD//gAB/wAAAAf/AAADgAADgAAB/////9Af/////gAAQP8A///////////+AAAAAAAA/////wAAAAAAAAAAAHwAD/////wAf/4AA/wAAAAD/4AAAQAAA4AAAf////8AAA////4AAcB/AB//////v////gAAAAAAY/////8AAAAAAAAAAAA8AACf4f/8AH/+AAHgAAAAA//gAAAAAAOAAAH////+AAAP///+AAHAf4Af/////9////gAAAAAAH//////AAAAAAAAAAAAPAAAD+H//AB//gABwAAAAAH/8AAAAAADgAAB////gAAADAAADgAAAP/AH//////v///wAAAAAAD//////gAAAAAAAAAAAD4AAA/x//wAf/4AAcAAAAAAD/+AAAAAA4AAAf///gADgAAAAAAAAAH/4D//////pn//4AAAAAAAA/////4AAAAAAAAAAAA+AAAf8eAAAAAeAAPAAAAAAAf/wAAAAAOAAAH///4AD4AAAAAAAAAPj/z//////AAe/+AAAAAAAAD////8AAAAAAAAAAAAPgAAB/nAAAAABgAHwACAAAAH/+ABgAADgAAB///8AB8AAAAAAAmADwf/+f////gAAA/gAAAAAAAAf////AAAAAAAAAAAAD8AAAf5wAAAAAYAH8AAAAAAAB/+AYAAA4AAAf//+AA4AAAAAAAeMA4H//j////8AAAP4AAAAAAAAH////wAAAAAAAAAAAA/gIAX/8AAAAAOAB+AAAAAAAAP/wGAAAOAAAH///AAAAAAAMAAPAYeA//wP////AAAD+AAAAAAAAA////4AAAAAAAAAAAAP8BAF//gAAAAAAAPgAAAAAAAD/8BgAABgAAA///gAAAAAADAA/wB/AD/4A////4AAB/gAAAAAAAAP///+AAAAAAAAAAAAD+AYA///gAAAAAADwAAAAAAAAf/gwAAAYAgAH//gAAAAAAAwAP4APgA//AP///+AAAf8AAAAAAAAD////gAAAAAAAAAAAA/gHAP//wAAAAAAAcACAAAAAAAP/8AAAGAIAB//wAUAAAIAMAD+AHwAH/wD///+AAAH/gAAAAAAAA////wAAAAAAAAAAAAP4B4P//4AAAAAAAOAAIAAAAAAB//AAAAAAAAf/4ABgAAAADAA/gHwAA/+Af///AAAD/+AAAAAAAAf///8AAAAAAAAAAAAD+AAAAA+AAAABAADwAAAAAAAAAf/wAAAAAAAP/8AIYAAAAAwAH4D4AAP/gP///gAAAf/gAAAAAAAH///+AAAAAAAAAAAAA/wAAAAPgAAAAAAD8AAAAAAAAAAP+HAAAAAAH/+AMGAIAAAMAD/A8AAH+eH///4AAAH/4AAAAAAAD////gAAAAAAAAAAAAP8AAAAA4AAAAAAA/AAAAAAAYAAB//4AAAAAB//ACDACAAADAAH8+AABnB7///+AAAD/+AAAAAAAD////4AAAAAAAAAAAAD/AAAAAOAAAAAAAPwAAAAAAAAAAP//wAAAAAf/gDAQAgAAAQAAf/gABggP9///gAAA/4AAAAAAAP////8AAAAAAAAAAAAA/wAAAADwAAAAAAH4AAAAAAAAAAAf/+AAAAAP/wDwEAAAAAAAAH/4AAYAD+P//4AAAfMAAAAAAAD/////AAAAAAAAAAAAAP8AAAAA8AAAAAAB8AAAAAAAAAAAB//wAAAA//8A3jAAAAAAAAB//AAMAA/B//+AAAHgAAAAAAAA/////wAAAAAAAAAAAAD/AAAAAPAAAAAAA/AAADwAAAAAAAf/8AAAf///Af/wAAAAAAAAP/wAGAAfwP//wAAAwAAAAAAAAP////8AAAAAAAAAAAAA/wAAAADgAAAAAA/wAAAMAAAAAAAAP/AAAP///4Pz+AAAAAAAAD/+GDAAP+B//+BAAAAAAAAPAAH////+AAAAAAAAAAAAAP8AAAAA4AAAAAAf+AAAAAAAAAAAAB/4EAH///B/8nAAAAAAACD///xwAHnwP//94AAAAAAAAAAB/////gAAAAAAAAAAAAD/AAAAAeAAAAAAPv4AGAAAAAAAAAAf/HAB///AHn5AAAAAAAAB////wAAg+B////ABgAAAAAAAB/////wAAAAAAAAAAAAA/wAAAADgYAAEAHh+AB4AAAAAAAAAH///g///wAAIAAAAAAAAAf///wAAIBgf///4B8AAAAABAAA////8AAAAAAAAAAAAAP8AAAAA8PB4fADwf////gY4AAAAAB///////4AAAABAP/////////4AACAIH//8eAfAAAAAAAAAH////AAAAAAAAAAAAAD/AAAAAP///v4B8H////8P/gAAAAA///////+AAAAA8D/////////+AAAgDA//+AgHgAAAADgAAB////gAAAAAAAAAAAAA/wAAAAD/////h/h/////3/+YxAfP////////gAAAAOA//////////gAAMB4H/+AEDwAAAAAAAAAP///4AAAAAAAAAAAAAP4AAAAAAAAAAAD9/AAAAAAAAAAP/////////8AAMAHwfjjH//////8AAD4OA/+ABg8AAAAAAAAAD///+AAAAAAAAAAAAAD+AAAAAAAAAAAAf/gAAAAAAAAADgB////////gvn/j/fwQA///////AAB/BwH/AAcfAAAAAAAAAA////AAAAAAAAAAAAAA/gAAAAAAAAAAAD/wAAAAAAAAAAwAA////////7//7v/4AAP//////gAGgAMD/wAH+gAAAAAAAAAf///wAAAAAAAAAAAAAP4AAAAAAAAAAAAf4AAAAAAAAAAIAAD///////4AAYAAOAAAAAD///gAD4ADg/8AB/AAAAAAAAAAH///8AAAAAAAAAAAAAH+AAAAAAAAAAAAH8AAAAAAAAAACAAAf//////8AAAAAAAAAAAAf//4AB8AA8H/AAfgAAAAAAAAAD////AAAAAAAAAAAAAB/gAAAAAAAAAAAB+AAAAAAAAAAAgAAD///////AAAAAAAAAAAAH9H4AA5AAPg/wAH4AAAAAAAAAT////gAAAAAAAAAAAAAf4AAAAAAAAAAAAfgAAAAAAAAAAIPgAf//wf//gAAAAAAAAAAAB+B+AA8AAP4P8AB+AAAAAAAAAP////4AAAAAAAAAAAAAH8AAAAAAAAAAAAH4AAAAAAAAAACAQAD//wD//8AAAAAAAAAAAAPgfgB+AAPfD/AAfgAAAACAACH////+AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAgAAA//8Af//AAAAAAAAAAAAD4D4B/AADB5/wAP+AAAAAwgD//////gAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAIAAAH/+AH//wGMABiAAAAAAA+A+B/gQAgPP+DP8AAABgH+A//////wAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAACAAAB//gA//+w/3//8ABgAAAfgfgfwGAIBx/h/+AAAgAB/gP/////8AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAwAAAP/4AP/4AH////gA8ACEP8H8P4BgCAcf9/nAAAAAAPwB/////+AAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAMAAAD/+AD/8AA8fgAAIOAAf/////+AYAgHv//xwAAAAAD+Af/////gAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAADAAAA//gB//AAADgAACAAAAD//////+AOB///wcAAAAAA/gH/////4AAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAwAEAP/8Af/wAAAYAAAgAAAAf//////YH////wHgAAAEAf4D/////+AAAAAAAAAAAAAAeAAAAAAAAAAAAAfgAAAAAAAAAAGAAAD//gP/8AAAGAAAIAAAAH//////BPhz//wD+AAB5gP/B//////AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA//8P//gAADgAAeAAAAA/////wAAAIP/4A/gAA/8H/9//////wAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////wAAAwIf/gAAAAf////4AAAAD/8AHwAAEA/////////8AAAAAAAAAAAAAAfAAAAAAAAAAAAAfgAAAAAAAAAAAAAAD/////8AAAED/75AAAAH////+AAAAA//AB8AAAAH////////+AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA/////+AAAAAwAHAAQAH////PgAAAAP/gAOAAAAA/////////gAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////gAAAAAAAwAAAD////h4AAAAD/4AHgAAAAP////////4AAAAAAAAAAAAAA/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAH/////8AAAAAAAMAAAD////4fAAAAD/+AB8AAAAD////////+AAAAAAAAAAAAAAPgAAAAAAAAAAAAH4AAAAAAAAAAAAAAB//////gAADAAADgAAH////+HwAAAH//gA+AAAAAf////////AAAAAAAAAAAAAAD4AAAAAAAAAAAAB+AAAAAAAAAAAAAAA//+A///AAAAAAA4AAD/////z4AAAB8f4APAAAAAH////////wAAAAAAAAAAAAAA8AAAAAAAAAAAAAfgAAAAAAAAAAAAAAP/+AD//8AAAAAAOAAP//g///+AAAAcD+ADwAAAAB////////8AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4AAfwAAAAAAAAAAD/+AAP/g4AAAAABgAP//gAAH/gAAAAA/AA8AAAAAf////////AAAAAAAAAAAAAADwAAAAAAAAAAAAB+AAP+AAAAAAAAAAB/+AAB/wPAAABAAYBH//wAAD/4AAAAAPgAfgAAAAP////////gAAAAAAAAAAAAAA8AAAAAAAAAAAAAfoAH/gAAAAAAAAAA//AAAP4B9AAA/gHgf//4AAAf/CAGAAHwAH8AAAAD////////4AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4ABw8AAAAAAAAAAf/wAAD+Af/gAf8D+P//8AAAD//4B/AD8AD8AAAAB////////+AAAAAAAAAAAAAAD4AAAAAAAAAAAAD+AAMHAAAAAAAAAAP/4AH8fgB/+4OPh/////AAAAf//AHwA/AA+AAAAA/////////gAAAAAAAAAAAAAA+AAAAAAAAAAAAA/gAAPwAAAAAAAAAH/+AB+H8AD///h//////wAAAH//+A8A/4APgAACA/////////wAAAAAAAAAAAAAAPAAAAAAAAAAAAAH8AAD0AAAAAAAAAD//gAAB/AAD//wf////8AAAIH///4AAf/ADwAABH/////////8AAAAAAAAAAAAAADwAAAAAAAAAAAAB/AAANAAAAAAAAAD//4AAA/wAAD/+H//A/8AAAD//+8eAAD/4AYAAAgf/////////AAAAAAAAAAAAAAA4AAAAAAAAAAAAAfwAABwAAAAAAAAB//+AAAB8AAAB/j/wAP8AAAA//+GIgAAH+ACAAA4D/////////wAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAYAAAAAAAAAf//AAAAOAAAAB//gAD+AAAAf//B8AAAA/gAgAAMA/////////8AAAAAAAAAAAAAAHgAAAAAAAAAAAAA/AAAMAAAAAAAAAZ//wAQADgAAAAP/gAA/AAAAH//wfAAAAP4AIAADAP////////+AAAAAAAAAAAAAAB4AAAAAAAAAAAAAPwAAAAAAAAAAAAGP/8AEAA4AAAAB/wAAfwAIAB7/8EwAgAD+ACAAAQD/////////gAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAAAAAAAAAAHj//ABAAeAAAAAf4AgH4AGAA///B8AeAA/gB/AAAA/////////4AAAAAAAAAAAAAAHAAAAAAAAAAAAAA/gAAAAAAAAAAAD/O/wAQAPgAAAAD+ABh8ABwAf//wbgPAAP4B4QAAAD////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAH6AAAAAAAAAAAD/5H8AEAH4AAAAA/gAAfAAfAf//+G4DwAD/f8CAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAB+AAAAAAAAAAAB/8A/AAD4+AAgAAP4AAPgAD+///fz8A8AP///AAAIAH////////wAAAAAAAAAAAAAAGAAAAAAAAAAAAAAfgAAAAAAAAAAAf+AHwAAEHgAAMAD+AATwAA///////APAD///wAAGAB////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAP4AAAAAAAAAAAf/AB8AAAA4AAAAA/gAA8AAP//////wH4f///8AAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAD/AAAAAAAAAAAP/gAfAAAAOAAAAAf8EAPAAB///3//+D8D////zAAAAf////////gAAAAAAAAAAAAAAHAAAAAAAAAAAAAAfwAAAAAAAAAAH/4AHwAAAHgBACAH/AAjwAAf//////wAAf////wAAAZ////////4AAAAAAAAAAAAAABwAAAAAAAAAAAAAD8AAAAAAAAAAP/6AAwAAAB4AQAAD/4AA8AAP/////3+AAD///8YABAEP///////+AAAAAAAAAAAAAAAcAAAAAAAAAAAAAA/AAAAAAAAAAD/8AAQAAAD/AAAAB/+AIPgAD/////4/gAAP//+AAAABD////////gAAAAAAAAAAAAAAGAAAAAAAAAAAAAAP4AAAAAAAAAB/8AAAAAAA/gAgAAfHwAB4AA/////+P4AAD///AAAAAx////////4AAAAAAAAAAAAAABgAAAAAAAAAAAAAB+AAAAAAAAAB/+AAAAAAAB4AAAAPg+AAfAAf/////z8AAA///wAAAQ/////////8AAAAAAAAAAAAAAAYAAAAAAAAAAAAAAfgAA/AAAAAA/+AAAAAAAAMAAAAHwHwAH4AH///P///gAAP//+AAAA//////////AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAH8AA/oAAAAAP/AAAAAAAADAAAAD4B+AB/AA///h///4AAD///gAAAP/////////wAAAAAAAAAAAAAABwAAAAAAAAAAAAAA/wAPAAAAAAB/gAAAAAAAAwAAAA8APgAP4AP//9////AAB///4AAAB/////////8AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAP4AHwQAAAAAfkAAAAAAAAcAAAAfAB8AD+AAH//////+ABf//8AAAAf/////////AAAAAAAAAAAAAAAPwAAAAAAAAAAAAAD+ABEEAAAAAHwAAAAAAACPAAAAPgAPgAfwAA/////D/AAH///AAAAH/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAB/gAQRAAAAAB4AAAAAAAA/4AAAHwAB8AH+AAH/rH/g/4AB///gAAAB/////////4AAAAAAAAAAAAAAA8AAAAAAAAAAAAAAH8AHgAAAAAAYAAAAAAAAH/AAAB4AAfAA/8AA+AB+wH+AAf//4AAAA/////////+AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAB/AB+AAAAAAEAAAAAAAAAPwAAA8AAD4AH/wAAAAXAB/4AH//+AAAAf/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAPwAf4AAAAAAAAAAAAAAAB4AAAfAAAfAB/+AAAAPAAH+ABf//gAAAP/////////4AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAD+ABgAAAAAAQAAAAQAIAAOAAH/gAAD4AP/gAAADgAA/gAf//4AAAH/////////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAA/gAAAAAAAAAAAAAGADAADgAD/wAAA+AB/4AAAB4AAP/gH//+AAAD////wf////AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAH8AAAAAAAAAAAAABwDwAB4AB/8AAAPwA/+AAAB+AAD/8P///j/AB/////3////wAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAB/wAAAAHAAAAAAAAfAeAA+AAcHAAAH+AP/wB///gAZ//3/////wAP////9////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAP4AAAAD4AAAAAAAHwHgB///+A////////8B///wAC////////8AD////wf////AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAD+AAAAB/AAAAAAAB8B4AD///gP////////7///+IAAP/z/////AD//////////gAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAB/wAAAB/4AAAAAAAeAfxwP//4H/////////////gAAAPwf////QAf////t////4AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAH+AAAB//AAAAAAAHgPwADx//j/////////////+AAAD8D////8AD///93f///+AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAB/8AAB//gAAAAAAB8D4AA4AB/MAAAA/x//gf///gAAAPA///AAAA////d3////gAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAf/wAH//gAAAAAAA/AeAAOAAfyAAAAD4fgQD+AP8BgABwP//wAAAP//8Ht////4AAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAP//AD//wAAAAAAAHwHgAHgAP/AAAAAfP4AAfAAPgYAAOH//8AAAD////8////+AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAD//4D//iAAAAAAAB8D4AH4AH/gAAAAD/+AAHwAB4HAABz///AAAAf//wfv////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAB///H//gAAAAAAAAfA+AD+AB8AAAAAA/+IAAAAAHDwAAP///gAAAD////R////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAA//////gAAAAAAAAHwPgAPgA+AAAAAAH/kAAAAAA5+AMB///4AAAA///B1f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAP/////gAAAAAAAAB8D4AB4AfgAAAAAA/4AAAAAAP/AHgf//+AAAAP//5+X////AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAH/h///wAAAAAAAAAfA8AAOAHwAAAAAAH8QAAAAAD/wDwH///wAAAD///n/////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAB/gH//gAAAAAAAAAHwMAADgD4AAAAAAB/kAAAAAA/gA8D///8AAAB///z3f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAABf4B//gAAAAAAAAAB8AABB4B8AAAAAAAP5AAAAAAA4AGB////AAAA///wdX////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAH8Af/AAAAAAAAAAAYAAAA+A+AAAAAAAB+AIAAAAAGAAA////wAAAf//8HB////gAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAB/AL/AAAAAAAAAAAEAAAD/wfgAAAAAAAP8EgAAAABgYAf///8AAAD/////////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAfwB/gAAGAgAAAAAAAAAA/8HwAAAAAAAD/8IAAAAAYGAH///+AAAA///1cH///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH8A/wAAB/8AAAAAAAAgAP/D4AAAAAAAAfwCAAAAAHnwD////gAAAH//8H7////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAB/wf8AAAH/AAAAAAAAMAAHg8AAAAAAAAD8BgAAAAA/3B/4//4AAAB////5////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAf8B/AAAA8AAAAAAAADgAB4HAAAAAAAAAfiYAAAAAH44/8D/+AAAAf///8H///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH/AfwAAADcAAAAABAA4AAOBgAAAAAAAAH/mAAAAAA8D/+A//wAAAGf////////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAA///8AADwDAAAAAAAAOAAHgQAAAAAAAAA/HwAAAAAHAf/gP/4AAADB//9wf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAH///gAA//wAAAAAAADwAB4IAAAAAAAAAH76AAAAADwH+4H/+AAAAgf//f////8AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAB///4AAP3+AAAAAAAA+AM/+AAAAAAAAAA//gAAAAAeD+AD//gAAAYH/+/f////AAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAP///IAD+HAAAAAAGAPgH//AAAAAAAAAAH4AAAAAABh/AAf/4AAAHD//Bwf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAA///4AAA4AAAAAAB4B4jB8AAAAAAAAAAA8AAAAAAAf/wAH/+AAAB7//19////8AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAH///AAADgAAAAAAfAePgeAAAAAAAAAAADgAAAAAAH/8AB//gAAAj//8H/////AAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAA/4AAAcAAAAAAHwHB4DgAAAAAAAAAAA8AAAAAAB/zAA//4AAAIf///+f///wAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAH/AAH+AAAAAAB8BweA4AAAAAAAAAAAHgAAAAAAf4AAB/+AAABP//39H///8AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAIA/4AAfAAAAAAAfAcHgeAAAAAAAAAAAB4AAAAAAH8AAAf/gAAA///8HV///+AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAHwHB8HwAAAAAAAAAAAfAAAAAAH/AAAH/4AAAP///f5f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAB/8AAAAAAAAAB+D9v//A////////fAH4HgADg//wMAB/+AAAP/////////4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAf//7//4f////////8D/D4PB+//+HgA//gAAB///9nh///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAH9vwf////////////z///n9/////+ff/gAAAf///V3f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAH/gAAAAAAAAD+H/D///////////////////////////gAAAEH//xd3///4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAfB/A///////////+P///n/+B///////4AAACA//+/N///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAH/wAAAAAAAAHwHgH////////4H/h///AP/AP/A////+AAAAAP///8////gAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAB+A4Bn///////+AAwA//AA/gB/AD////gAAAAB////////wAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAfgOAwf///////AAAAH3gAPwAPgAf///4AAAAA////t///8AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAA/+AAAAAAAAHwAAIH///////wAAABwYAB8ADwAD////gAAAAIf//3f///AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAX/yAAAAAAAB4AAAB///////8AAAAYEAAPAA4AAf////AAAAEP//93///wAAAAAAAAAAAAAAAD4AAAAAAAD+AAAAAAAAAAEf/gAAAAAAAeAAAAf///////AAAAGAAADwAOAAH////AAAADj///p///8AAAAAAAAAAAAAAAA/AAAAAAAB/4AAAAAAAAAAD/4AAAAAAAHgAAAH///////wAAADgAAA8ADAAB////gAAAD////8////AAAAAAAAAAAAAAAAPgAAAAAAB/vAAAAAAAAAAAf/AAAAAAAB8AAAB//9//P/8AAAB4EAAPAAAAAP///wAAAAf////////wAAAAAAAAAAAAAAAD4AAAAAAAfn4AAAAAAAAAAD/8AAAAAAAfAAAAf/+P/h//AAAAeDAAD4AAAAD///8AAAAH////////8AAAAAAAAAAAAAAAA8AAAAAAADH+AAAAAAAAAAAP/gAAAAAAHwAACH+9h/4znwAEAHgwAA/AIAAB////AAAAD/////////AAAAAAAAAAAAAAAAOAAAAAAAD//gAAAAAAAAAAB/+AAAAAAB8AAAt/EAf8AA8AAABgYAAP8PAAAf///4AAAh/////////wAAAAAAAAAAAAAAADgAAAAAAA//4AAAAAAAAAAAP/5AAAAAAfAAAAfwAB8AAPAAAA4fAACD/4AAH////AAAP/////////8AAAAAAAAAAAAAAAA4AAAAAAAP/8AAAAAAAAAAAE//wAAAAAHwAAAH8AAOAADwAAAeD4AAAP/wAD////8AAD//////////AAAAAAAAAAAAAAAAOAAAAAAAD/4AAAAAAAAAAAAD/+AAAAAB8AAAB/AADwAB8AgAB4fAAAB/+AA/////AAAw/////////gAAAAAAAAAAAAAAADAAAAAAAB/4QAAAAAAAAAAAAf/4AAAAAfAAAAfgAB8AAHAAAAOAYAAAP/gAN////wAAAAP///////4AAAAAAAAAAAAAAAAgAAAAAAAPw6AAAAAAAAAAAAB//gAAAAHwAAAHwAAOAAAwAAAHwDgAAB+AAAP///8AAAAB///////+AAAAAAAAAAAAAAAAMAAAAAAADAzgAAAAAAAAAAAAP/+EAAAB8AAAB8AADgAAcAAAH4AeAAAfAAAB///+AAAAAf///////gAAAAAAAAAAAAAAADAAAAAAAABzwAAAAAAAAAAAAA///AAAAfAAAAfgAA4AAPAAAB4AH8AAHwAwAP///AAAAAHP//////4AAAAAAAAAAAAAAAAwAAAAAAAAX4AAAAAAAAAAAAAP//4AAAHwAAAHwAAOAABwAAgGAAAAAB4AIAB///gAAAAAA//////+AAAAAAAAAAAAAAAAMAAAAAAAAP4AAAAAAAAAAAAAAP//wAAB8AAAB8AAHwAAcAwIAAAAAAAQAAAAf//4AAAAAAP//////gAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAA///wAA/AAAA/gAB8AAPgICAAAAAAAAAAAAH//+AAAAAAD//////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAD///wBfwAAAP8AAfAAH4CAAAAAAAAAAAAAA///wAAAAAA//////+AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAH///g/8AAAH/AAHwAB/AgAAAAADAAAAAAAP//+AAAAAAf//////gAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAB//////AAAD/wAB8AA/4IAAAAAD4AAAAgAD///gAAAAAP//////4AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAY/////wAAH/+AA/gAf/nAAAAAAAAAAA4AA///wAAAAAP//////+AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAB////+AAH//wA/+AH//4AAAAAAAAAB+AAP//8AAAAAH4//////gAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAD////4Af//+Af/wH//8AAAAAAAAAAfgAD///AAAAAB8P/////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAT////AD///////////gAAAAAAABwPwAA///wAACAAfj/////8AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAEH///wAf//////////4AAAQAAAB4P4AAH//+AAAAAH///////AAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AH///////////oAAEAAAAAH+AAB///8AAAAD///////wAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AB///////////wAADAAAAAAPgAAf///AAAAP///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAfH////////8QAAAwAAAAAAYAAH///4AAAH////////AAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAI/sAHh///+D////AAAAAAAAAAAHAAB///wAAAH////////wAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPyAD4R///Af//4QAAAAAAAAAABwAAf//wAAAAH///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAOAP//wD//8AAAAAAAAAAAAcAAD//8AAAQA////////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAH//8Af//gAAAAAAAAAAADAAB///AAAAAH///////wAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAH///AH//+AAAABAAAAAAAwAAP//9gAAAB///////8AAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAA///wB///gAAAAAAAAAAAeAED///4AAAAH///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAP//8Af//4AAAAAAAAAAAH4YA///+AAAAQ///////wAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAB///gP//4AAAAAAAAAABw+HAP///wAAAcf//////8AAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AACAf//+D//+AAAAcAAAAAAAHhwB///8AAAPv///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAgD///////gAAAAAAAAAAAA8cAf///AAAA////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAA///////4AAAABAAAAAAAHDAH///wAAAB///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA////////gAAAAQAAAAAADwYB///8AAAAP///////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAP///////4AAAAEAAAAAAA8GAf///AAAAD///////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAD///////8AAAAAAAAAAAAPDgH///4AAAA///////8AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAP//////+AAAAAAAAAAAADw8B///+AAAAP///////AAAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAD///////gAAAAAAAQB4AA8PAP///gAAAD///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAIB///gf//8AAAAAAAGAeAAPhgD///4AAAB///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAP//gB//+AAAAAAAB7WPAB4QB///4AAAA////////AAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAH//wAP//wAAAAAAAa4DwAeAA//+AAAAf////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAH//4AB///AAAADAAAGAwAPwAP/4AAAAHH///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAf//gAAAAwAAAAAAH+AD4EAAAADA////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAD//4AAgAMAAAAAAB/wIAAgAAAAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAA//8AAeADAAAAAAAf/eAAIAAAAAB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//4AAP//gH/AAwAAAAAAH//gACAPAAAAP///////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG//+AAD//+x/AAcAAAAAAB//4ADgP4AAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAwx///gAA///8fgADAAAAAAAf/+AD//+AAQB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAD+///4AAP///v4AAAAAAAAAH//gD9//gAAA////////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgA/////AAD/////AAAAAAAAAD//9///g8AAAf///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AP////wAA/////+AAAABiIQB////H/gPAAAP///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AH////wAAH/////AAAAA///4f///g/4AAAAH////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AH////gAAAf////wAEAAD/g4H///wHfwAAAB////////4AAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4A////gAAAA////wARAAAAAAAP//4A/hAAAA////////+AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAH///gAAAAD///8AEAAAAAAAD///Dgn8AAAH////////gAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAP/wAAAAAP/wHwAAADAAAAA///+D//AAAB////////4AAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIwAPgAAAAAA+AA8AAAA4AAAAP//w///wAAAH///////+AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8ABgAAAAAADgAHAAAA/AAAAD/////wMAAAAf///////gAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAA/wAAAA/////wAAAAAH///////4AAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAMAP+AAAAP////wAAAAAB///////+AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAHgH/wAEAD////4AAAAAAP///////gAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAASAAAAAAAAAAAAAAAAB8BQAAAYA////+AAAAAAB///////4AAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAP/8P//AAAAAAgP//////+AAAAAAAAAAAAAADAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAB/8B//gAAAAAED///////gAAAAAAAAAAAAAB8B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAf+AP/4AAAAABB///////4AAAAAAAAAAAAAA/AP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AD/+AAAAAAc///////+AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAf/gAAAAAP////////wAAAAAAAAAAAAAD+A/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAA8AAP/4AAAAAH//f/////8AAAAAAAAAAAAAA/gP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAOcAAB/+AAAAAB/8Af/////AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQAAAD/AAA//gAAAwD/8AB/////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAKAfAAAAAAAAAAAAAAA/gMAAAA/hAA//8AAAMA/8AAH////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABgH4AAAAAAAAAAAAAAP4DAAAAP4YE///AAAAAAAAAA/////AAAAAAAAAAAAAAP4D/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAYB+AAAAAAAAAAAAAAD+BwAAAD+GB///wAAAAAAAAAH////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAGAfwAAAAAAAAAAAAAA/AcAAAA/gAf///AAIAAAAAAA////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABwPwAAAAAAAAAAAAAAPgHAAAAP8AH///wAGAAAAAAAH////AAAAAAAAAAAAAAP4D/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAeH8AAwAAAAAAAAAQAPwAAAAACDADj//+AHgAAAAAAB////wAAAAAAAAAAAAAD+Af/gAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+AAMAAAAAAAAB8Af8AAAAABAdLgP//+P8AAAAAAAP///8AAAAAAAAAAAAAA/gH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gADAAAAAAAAAfgMfAAAAAAQH/wAf////AAAAAAAD////AAAAAAAAAAAAAAP4B//AAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8GBwAAAAAAAAH+HDwAAAAAIAAMAB////wAAAAAAAf///wAAAAAAAAAAAAAD+Af/wAAAAAAAAAAAAAAAAAAAAAAAAAAAA//h78AAAAAAAAB//x8AAABMGAABAAf///8AAAAAAAH///8AAAAAAAAAAAAAA/gH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAf//+AAAAAAAAAAAA////AAAAAAAB////AAAAAAAAAAAAAAP4B//gAAAAAAAAAAAAAAAAAAAAAAAAAAEH////wAAAAAAAAP///gAAAAAAAAAAAD///8AAAAAAAf///wAAAAAAAAAAAAAD+AP/4AAAAAAAAAAAAAAAAAAAAAAAAAABj/////AOGDzgAwH///4AAAAAAAAAAAA//////4AAAAH///+AAAAAAAAAAAAAA/gD/+AAAAAAAAAAAAAAAAAAAAAAAAAEAf//////////////////AAAAAAAAAAEAP/////+AAQAB////gAAAAAAAAAAAAAP4A//wAAAAAAAAAAAAAAAAAAAAAAAABgP///////////////////jwCwAAEAAMAD//////gAAAAf///4AAAAAAAAAAAAAD+AP/8AAAAAAAAAAAAAAAAAAAAAAAAA+H////////////////////+BgAADgACAA//////4AAAAH///+AAAAAAAAAAAAAA/gD//AAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////4AAA/gfgAP//////AAAAB////gAAAAAAAAAAAAAP4A//4AAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////+ARgeD/4AH//////wAAAA////4AAAAAAAAAAAAAD+AH/+AAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8AMNgfPBD//////8AAAAP///+AAAAAAAAAAAAAAxgB//wAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////+B8AHj4////////gAAAD////gAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////gfAB4SP///////4AAAB////4AAAAAAAAAAAAACAAD//gAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////4YNwA+AA8f//////AAAA////+AAAAAAAAAAAAAA/gA//4AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8GGMEf4AOD7N////4AAAP////gAAAAAAAAAAAAAP4AP//AAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////B/Dn/8ADA8AP////AAAP////4AAAAAAAAAAAAAD+AD//wAAAAAAAAAAAAAAAAAA+AAIB/////////////////////////wf5///AAwHAD////4AAH////+AAAAAAAAAAAAAA/gAf/+AAAAAAAAAAAAAAAAAf/gGHx/////////////////////////+P////wAOAZJ/////AAD/////gAAAAAAAAAAAAAP4AH//wAAAAAAAAAAAAAAAf//8D/////////////////////////////////8ABwDt/////4AB/////4AAAAAAAAAAAAAD+AB//+AAAAAAAAAAAAAD/////x//////////////////////////////////gAIA///hj//AA/////+AAAAAAAAAAAAAA/gAP//gAAAAAAAAAAAB/////////////////////////////////////////8ECAH3/gAP/4Af/////gAAAAAAAAAAAAAP4AD//+AAAAAAAAAAH////////////////////////////////////////////BgAwf4AD//AP/////4AAAAAAAAAAAAAD+AAf//wAAAAAAAAB/////////////////////////////////////////////84AEAAAA//4D/////+AAAAAAAAAAAAAA/gAH///AAAAAAAB///////////////////////////////////////////////+AAAAAAP/+A//////gAAAAAAAAAAAAAP4AA///8AAAAAB/////////////////////////////////////////////////wAAAAAH//w//////4AAAAAAAAAAAAAD+AAP////AAAB///////////////////////////////////////////////////GEAAAB7/+P/////+AAAAAAAAAAAAAA/gAB////////////////////////////gAAAAAB/////////////////////////zgAAAcP////////gAAAAAAAAAAAAAP4AAf////////////////////////+AAAAAAAAAAAP///////////////////////+AAAOB////////4AAAAAAAAAAAAAD+AAD///////////////////////gAAAAAAAAAAAAAA///////////////////////wAAGAf///////+AAAAAAAAAAAAAA/gAAf////////////////////8AAAAAAAAAAAAAAAAAH/////////////////////8AABAH////////gAAAAAAAAAAAAAP4AAD///////////////////8AAAAAAAAAAAAAAAAAAAH/////////////////////gwAwD////////4AAAAAAAAAAAAAD+AAAf/////////////////4AAAAAAAAAAAAAAAAAAAAAD/////////////////////8AOx////////+AAAAAAAAAAAAAA/gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAA/////////////////////gH//////////gAAAAAAAAAAAAAP4AAAf//3///////////4AAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////3//////////4AAAAAAAAAAAAAD+AAAD/DAH/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////+AAAAAAAAAAAAAA/gAAAPAAA////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////zEf/Fo/jnu8d/////////////gAAAAAAAAAAAAAP4AAAAwAAP///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////7bT7XKh2WzNTP////////////4AAAAAAAAAAAAAD+AAAAAAADgP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////Ox+Eyid71RWz////////////8AAAAAAAAAAAAAA/gAAAAAAAYB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////9sfNdInebEFof////////////AAAAAAAAAAAAAAPYAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4bXzTSpwwlJG3////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////////8AAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////wAAAAAAAAAAAAAj+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////wAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////////gAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////wAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////wAAAAAAAAAA",lawn:"QA8DA/gOAAH/////////////////////////////////////////////////////////////////////////8AAAAAAAAAAPAwP4HgAD//////////////////////////////////////////////////////////////////////////AAAAAAAAAADweD+B4Ag//////////////////////////////////////////////////////////////////////////gAAAAAAAAAA8DA/geAYf/////////////////////////////////////////////////////////////////////////4AAAAAAAAAAfj4f4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAAAAfwMD+B8CA//////////////////////////////////////////////////////////////////////////gAAAAAAAAAH8DA/gfAAH/////////////////////////////////////////////////////////////////////////4AAAAAAAAIA/h4P4HwAB/////////////////////////////////////////////////////////////////////////+AAAAAAAACAfwMD+B+EAf/////////////////////////////////////////////////////////////////////////gAAAAAAAAgH8Hg/gfhAP/////////////////////////////////////////////////////////////////////////4AAAAAAAAMD/AwP4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAADA/weD+B8AB//4/33/D+/8f//OBAAAAD/Hxzzzzxz/8f/////////////////////////////////////////gAAAAAAAAwJ8Hg/gfgB//8D558wZnOD/wDAAAAAA4B4YYYYYIPgH/////////////////////////////////////////4AAAAAAAAMAfAwP4H8Af/+eeOPNyYzPf+BwAAAAAPA+GGGGGCD4D/////////////////////////////////////////+AAAAAAAAAjHwcD+B/AH//v/DjjMmMn//geRMmRMnwPhhhhhgw/A//////////////////////////////////////////gAAAAAAAAA58DA/gfgB//7/24YwZpJh/4DAAAAAA8B4YYYYcIPgH/////////////////////////////////////////4AAAAAAAAAH/B4P4H4Af/+/5mUM+bCfP+AQAAAAAPAeGGGGGCD4B/////////////////////////////////////////+AAAAAAAAAB/wcD+B/QB5/nuBkTPm433/vGAAAAAD3Hhhhhhxx/cf/////////////////////////////////////////gAAAAAAAAA/8DA/gfHgYH8DvZkz5uMR//////////////////////////////////////////////////////////////4AAAAAAAADH/B4f4Hg4CB/h73bt/b3x//////////////////////////////////////////////////////////////+AAAAAAAAAg/wMD+BwHAgf////////////////////////////////////////////////////////////////////////gAAAAAAAAYB8HA/gcBwYH////////////////////////////////////////////////////////////////////////4AAAAAAAAOAPBwP4Hg+fD/////////////+c973n///7znve8////////////////////////////////////////////+AAAAAAAADgBwMD+B8eD///////////////CGMYQ///8IQxhCH////////////////////////////////////////////gAAAAAAAAwAcHA/gf/gf//////////////whjCEP///CEIYQh////////////////////////////////////////////4AAAAAAAAIAHAwP4H/wH//////////////+c85zn///5znPOc////////////////////////////////////////////+AAAAAAAACABwcD+B/8B//////////////////////////////////////////////////////////////////////////gAAAAAAAAgAcDA/gc/g////n/////////////////////////////////////////////////////////////////////4AAAAAAAAMAHA4P4GD8B/f/x/////////////////////////////////////////////////////////////////////+AAAAAAAAAADweD+BAGAPz/4f/3/3/////v////93/v73/77///+//////////////////////////////////////////gAAAAAAAAAB8DA/gQAAD+Dwf4YYYYYYfzhAAAAAA5x4YYYYYYPPH/////////////////////////////////////////8AAAAAAAAAA/Bwf4EAAA/gAH8EGGGGGH8AwAAAAAOAeGGGGGCD4B//////////////////////////////////////////AAAAAAAAAAPwMD+BgAwP8AB/hhhhhhh/gcAAAAADwPhhhhhhg/A//////////////////////////////////////////wAAAAAAAAAD8Dg/geAPP/AA/4YYYYYYf4HgAAAAA8D4YYYYYYPwP/////////////////////////////////////////8AAAAAAAAAB/A4P4HgD//4AP+GGGGGGH+BwAAAAAPA+GGGGGGD8B//////////////////////////////////////////AAAAAAAAAA/wMD+B4A8/+AD/jjhhhhh/gMAAAAADgPhhhxhxx+Af/////////////////////////////////////////wAAAAAAAAAP8Hh/gfAeD/gAf999//89///mzd27d//////+/+//v///////////h///8Pw/wAAAP/D/AAAAf+H///h///8AAAAAAAAHB/A4P4H4PA/4AH///////////////////////////////////////wH//+D4PwAAAA/wfgAAAB/A///4P///gAAAAAAAAwPwcD+B/sAP+AB///////////////////////////////////////8A///geB4AAAAH4HwAAAAPwP//8D///4AAAAAAAAAD8DA/gfiAD/AAP///////////////////////////////////////AH//4HgeAAAAA+B8AAAAB8D///A///+AAAAAAAAAAfA4P4PgAB/x/h//////////+c55zn///5znOec//////////////wA//+B4HgAAAAHgeAAAAAfA///wP///gAAAAAAAAAHweD+D4AA/5//v//////////CGMYQ///8YQxjCH/////////////8AD//geB4H//8B4HgP//wHwP//8D///4AAAAAAAAAB8DA/g8AAR/////xzjnHP///whjGEP///GEMYxh//////////////AAf/4HgeB///geB4H//+A8D///A////AAAAAAAAAAPB4f4MBAEf////8cYwxh///+c95zn///5znvec//////////////wAD/+B4Hgf//4HgeB///wPA///wP///wAAAAAAAAABwMD8DBwCH/////HOeMY////////////////////////////////8AAP/geB4H//+B4Hgf//4DwP//8D///8AAAAAAAAAAcDg/Ag+AX///////////////////////////////////////////AwB/4HgeB///AeB4H//8B8D///A////AAAAAAAAAAHB4PwMP4D///////////////////////////////////////////wOAP+B4HgQAAAHgeBgAAAfA///wP///4AAAAAAAAABwMD8D+PA8/////nGOcY///vbv+7N//nz777777/+///////////8DwA/geB4EAAAD4HgYAAAHwP//8D///+AAAAAAAAAB+Hh/A/BwMH////xhhnGP/7hAAAAAA7x4YYYYYcPGH///////////A+AH4HgeBgAAB+B4GAAAD8D///A////gAAAAAAAAAnAwPwPwQHA////+c85zz/+AwAAAAAOAeGGGGGCD4D///////////wP4A+B4HgYAAAPgeBwAAB/A///wP///4AAAAAAAAAIweD8D8IHwP///////////geAAAAADwPhhhhhgw+A///////////8D/ADgeB4HgAAB4HgeAAB/wP//8D////AAAAAAAAAGMHg/A/0B8D////xhjnGH/4HgQAAAA8B4YYYYYMPwP///////////A/4AYHgeB//+AeB4H+AA/8D///A////wAAAAAAAAB3AwPwMHgfB////8IY5hh/+AwAAAAAPAeGGGGGCD8B///////////wP/gAB4Hgf//4HgeB//gH/Af//gP///8AAAAAAAAA/4eD8CAgB8/////COGYY//gEAAAAADwHhhhhhxh+Af//////////8D/8AAeB4H//+B4Hgf/8A/4D//4H////AAAAAAAAAP8DA/AgAAf/////x77vP///7u7d+/d////////+//v///////////A//gAHgeB///geB4H//gH+Af/4B////4AAAAAAAAD/B4PwAAHD///////////////////////////////////////////wP/+AB4Hgf//wHgeB//8A/wB/8A////+AAAAAAAAB/weD8CAB5/4488/HOcc8////////////////////////////////8D//wAeB4AAAAD4Hgf//gH+AAAAP////gAAAAAAAAf8DA/AgB//+MOGPwxjDGP////////////////////////////////A//+AHgeAAAAA+B4H//8B/wAAAH////4AAAAAAAAD/B4PwMAA//jDxj8MY5xj////+///////////////////////////wP//4B4HgAAAAfgeB///gP+AAAD/////AAAAAAAAA/wMD8DwAH//9///n////////DGMYw///8YQxjGH/////////////8D///AeB8AAAAP4Hgf//8D/wAAD/////wAAAAAAAAD8HA/A+AA//////7////////whhCEP///CEIYQh//////////////h///4Pg/gAAAH/B8H///h//AAD/////8AAAAAAAAAfAwPwPwAP/jjxj8c45zz///+cYxzn///xzjGMc//////////////+////v+//AAAP/9/3///9///AH//////AAAAAAAAGHwMD8D+AD/4Q8Y/DGOcYf///////////////////////////////////////////////////////////////4AAAAAAADj+Hh+A/4A/+MfHPxzjnHH///////////////////////////////////////////////////////////////+AAAAAAAB//AwPgP/Af/////+/////////////////////////////////////////////////////////////////////gAAAAAAAj/wcD4D/4P//7/////f+////P///////n7/777///+///////////////////////////////////////////4AAAAAAAAP8DA+A//H/+OPGPxzjHHP/3hAAAAAA5x4YYYYcYPuH//////////////////////////////////////////+AAAAAAAAB/A4PgPzB//jDxj8MY5xj/8AwAAAAAOAeGGGGGGD4B///////////////////////////////////////////wAAAAAAAAfwcD4DwAP/948f/Hfee5//geAAAAADwPhhhhhgg/A///////////////////////////////////////////8AAAAAAAAH8DA+A8AB/////////////4HkQAgAI8D4YYYYYIPwP///////////////////////////////////////////AAAAAAAAB/B4PgPAAf////////////+BwAAAAAPA+GGGGGGH8B///////////////////////////////////////////wAAAAAAAAPwMD4DwAH/////////////gMAAAAADgPhhhhhxh+Af//////////Pn5+DwD5//j8DPx+/vz/n/weD4Pg////8AAAAAAAgB8Dg+A8AB/////////////7/mzMmzd5/++++8+8//v//////////z58fAMA+P/gPATwHnx8/x/4DAcBwH////AAAAAAAEAPBwPgPyA///////////////////////////////////////////8+fDxz4/D/xxz84458fP8P8czjOc5////4AAAAAAA4DwOD4CPAAf//////////////////////////////////////////Png8cefwf4+M/MfGeDz+D/PM8zmf////+AAAAAAAHAeDg+ABwAD//////////////////////////////////////////z55PHHn8n+fzPzP/nk8/k//yPP5gP////gAAAAAAB4DAwPgAYAA//////////////////////////////////////////8AeRxz5+J/n8wcj/5xPP5H/4jz8YB////4AAAAAAAcAweD4CGAAH//////////////////////////////////////////AHGcA+fmPx/MDI/+c5z8Z/8Y8/OOP///+AAAAAAAHAEDA/A+AAB//////4AAH////////////////////////////////z5znA/nxz+fzPzP/nOc/Of+PPPnjz////gAAAAAABwBAwPwPgAAf////AAAAAAB//////////////////////////////8+cAxH58A/n4z8z85gDPwD/Hzzz88////4AAAAAAAMAwcH8D4cAP///gAAAAAAAAP/////////////////////////////PmAMY+fAH48c/MeOYAz4A/j8Yw/OP///+AAAAAAAHAMDA/A/AAD//8AAAAAAAAAAD////////////////////////////z5nxGPnj5/APPzgHmfMCfHwDgcAwH////gAAAAAAB4DB4PwPAAB//wAAAAAAAAAAAA///////////////////////////8+Z+Rx55+f8Hz8+D5HxAn58A8PAPD////4AAAAAAAfBwMD8DAAA//gAAAAAAAAAAAAAf//////////////////////////////////////////////////////////+AAAAAAAPwcDg/AgAAP/AAAAAAAAAAAAAAAf//////////////////////////////////////////////////////////gAAAAAADgHA4PwAAAB+AAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////////4AAAAAAAYDwMD8AAAAMAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////+AAAAAAAAAcHh/AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////////////4AAAAAAAGDwOD8AAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////+AAAAAAAAA8Hg/AAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////4AAAAAAAAAweH8AAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////+AAAAAAAAAMDA/AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////gAAAAAAAAHB4PwAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////4AAAAAAAQvweD+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////8AAAAAAAPx8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////AAAAAAAB8PB4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////////////////////////////wAAAAAAAPHwMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////////////8AAAAAAAB/8Hh/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////+AAAAAAAAH/B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////////////gAAAAAAAA/wMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAP8Hg/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////8AAAAAAAABzAwP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////AAAAAAAAAdweCDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////gAAAAAAAAD8DAgwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////////wAAAAAAAAA/AwIYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////4AAAAAAAAAJweCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////8AAAAAAAAAGMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////AAAAAAAAP/jBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AAAAAAAB//////////////AAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////8AAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////gAAAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////+AAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4MHOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+DA4MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/xwMDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcDoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAwAAAAAAAAAAAAAAAAAAAAAAAAAD//wcH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/4AAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/gAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4f/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4eH/4AAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/4AAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AH3YAAAAAAAAAAAAA//8DA/+AAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/mAAAAAAAAAAAAAP//B4f/gAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAD//wMD/4AAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8Hg/+AAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weH/8AAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8DA//AAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//BwP/wAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAYAADAAAAAAACAAAAAAAAAAAAD//wMD/8AAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAQAAAAAAAAAAAAAAAAAAAA/z8Dg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAEAAAAAAAAAAAAAAAAAAAAPh/B4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADi/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA8H8Hg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAP4/AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg//AAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO//AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPwcH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAACAAAAAAAAHwAAAAAAAAAAAAAAAAAA7/8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAMAAAAAAAAAAAAAAAAAAO//A4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAABAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAA4D8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAD//g/gAAAAAAAAAAAAP5/h4f/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAA//wAYAAAAAAAAAAAAD8/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AEAAAAAAAAAAAAA8f8Hg//AAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+ABAAAAAAAAAAAAAOA/B4P/wAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAD//wAYAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQB//8AGAAAAAAAAAAAAA//8Hh//AAAAAAEAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAf//8BAAAAAAAAAAAAAP4/AwP/wAAAAAB//////8AA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAA///AAAAAAAAAAAAAADw/weD/8AAAAAAf//////gAP///////v/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAA4D//P4AAAAAAAAAAAAA4v8DA//AAAAAAH///8AAMAHwAA///+AAHAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYOAD/A8AAAAAAAAAAAAAPh/AwP/gAAAAAB/wH+AABgH4AAH///AAAwAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDAAPgDAAAAAAAAAAAAAD/PwcD/4AAAAAAf4AfgAAYD+AAB///gAAMAAPgAAAAAAAAAAAABgAAAAAgAAAAAAAAAAAAAgADgAADgAAAAAAAAAAAAAAA//8DA/+AAAAAAH4AB4AACB/gAAf//4AADAAD8AAAAAAAAAAAAAIAAAAAAAAGAAGAAAAAAAAAAQAAAwAAAAAAAAAAAAAAAO//B4P/gAAAAAB8AAOAABgf4AAH8AeAAAwAA/gAACAAAAAAAAAAAAAAAAAABwADgAAAAAAAAAEAAAAAAAAAAAAAAAAAAADn/wMD/4AAAAAAfAADgAAYH+AAB8ADgAAMAAP8AAD8AAAAAAAAAAAAAAAACAeAB4AAAAAAAAABAAAAAAAAAAAAAAAAAAAA4D8Dg/+AAAAAAHgAAYAAGB/gAAfAAYAADAAD/AAB/gAAAAAAAAAAAAAAAH4HwA+AAAAAAAAAAYAAAAAAAAAAAAAAAAAAAO//B4f/gAAAAAB4AAGAABgf4AAHwAHAAAwAA/4AA/4AAAAAAAAAAAAAAAA+B+AfgAAAAAAAAAOAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAcAABgAAYH+AAB/AA4AAMAAP+AAP+AAAAAAAAAAAAAAAAPgfgP4AAAAAUAAAPAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAHAAAIAAGB/gAAf8ACAADAAD/wAD/wAAAAAAAAAAAAAAABgD4H+AAAAACAYAAQAAAAAAAAAAAAAAAAAAAPQ/A4P/gAAAAABwAACAABgf4AAH+AAAAAwAA/8AA/8AAAAAAAAAAAAAAAAAAAB/gAAAAAAOAACAAAAAAAAAAAAAAAAAAADtvwMD/4AAAAAAcAAAgAAYH+AAB/AAAAAMAAP/AAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAwAAAAAAAAAAAAAAAAAAA7b8Hg/+AAAAAAHAAAIAAEB/gAAfwAAAADAAD/wAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAIAAAAAAAAAAAAAAAAAAAPN/AwP/gAAAAAB4AAHgABAf8AAH4AAIAA4AA/8AAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AACAAAAAAAAAAAAAAAAAAAD//wcD/4AAAAAAcAAB///wH/wAP+AAD//fgB//AABwAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAAAAAHAAAf/gMB/+AH/gAA//7+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAPA/B4P/gAAAAABwAAP/wBAf/wB/4AAP//f5//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD8/wMD/wAAAAAAcAAD/4AAH/8A/+AAD//7////AAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAIAAB+AAAAAAAAAAAAAAAAAAAA+f8DA/8AAAAAABAAB/+AAB//wf/wAA///f///wAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAPP/h4P/AAAAAAAYAAf/gAAf////8AAf//7///4AAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAADgPwMD/wAAAAAACAAP/4AIH/////gAH///f//+AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/8AAAAAAAwAD/+ACB/////4AD///7///AAA/AAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/AwP/AAAAAAAcAB//gAgf/////AB////f//wAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwOD/wAAAAAAHgA//wAIH//gP/8A///gz//8AAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hg/8AAH+foB/A//8ACB//wB//wH//gCf/+AAAf+AAAAAAAAAAAAAAAAf8AAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAO+/A4P/AAB//wB/////AAgf/4Af/4Af/4Ab//AAAD/wAAAAAAAAAAAAAAAD/gAAAAgAAAB4IAAAAAAAAAAAAAAAAAAAAADnPweD/wAAf/4H/////wAYH/+AD/4AD/8AHf/gAAA/8AAAAAAAAAAAAAAAAf8AAAAAAAAAcDgAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAH/8Bz////+AMB/+AA/+AAf+AAb/wAAAAAAAGAAAAwAAAAAAAAH/gAAAAAAAAHA8AAAAAAAAAAAAAAAAAAAAAPz/A4P/AAD//AYf////wHAf8AAP/AAH/gAGf4AAAAAAAD8AAAeAAAAAAAAA/4AAAAAAAABwDAAAAAAAAAAAAAAAAAAAAAD//wcD/wAB//wGH////+D4D+AAD/wAB/4AB78AAAAAAAh/8AAHgAAAAAAAAEAAAAAAAAAAEAfwAAAAAAAAAAAAAAAAAAAA938Dg/4AAf/+Bj//////+A/AAAf8AAP+AAfcAAAAAAAP//8AB4AA/AAAAAAAABDAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAOc/B4f+AAH//wf///8H//gPgAAH/AAD/wAH4AAAAAAAAf//+AMAP/wAAAAAAABxwAAAAAAAAAAAAAAAAAAAAAAAAAAAAADvvwMD/gAB///////+A//8D4AAD/wAA/8AD/AAAAAAAAD///+AA//8AAAAAAAA8AAAAAAYAAAAAAAAAAAAAAAAAAAAAAAA778Hg/4AA////////AP//A8AAA/8AAP/gA/gAAAAAAAA////wAf//AAAAAAAAPAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAPJ/B4P+AAP///////wD//wPAAAf/AAD/4Af4AAAAAAAAP///+APwfgAAAAAAADwAAAAABwAAAAAAAAAAAAAAAAAAAAAAAD4/wMD/gAD///////8A//8DwAAP/wAA//AP4AAAAAAAAH////gHwB4AAAAAAAA8AAAAAAcAAAAAAAAAAAAAAAAAAAAAAAA//8HB/4AA////////AP//AcAAH/+AAP///8AEAAAAAAP////8B4AOAAAAAAAAPAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAP//A4P+AAf///////wD//wFAAD//wAD///8AA4AAAAAD/+D//AeABgAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAf///////iB//+B4AA//+AB///+ADPAAAAAAf+Af/wHAAQAAAAAAAAMAAAAAAAABgBgAAAAAAAAAAAAAAAAAAA//8Dg/4AA///////wP///geAAP//wA////gB54AAAAAB/AD/8BwAEAAAAAAAAAAAAAAAAAAcAwAAAAAAAAAAAAAAAAAAAP3/A4P+AAP//////4Dv//wHgAH//+Af///gA/mAAAAAAPwAf/AcABAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAD9/weH/gAD//////+Ah//8A8AD///4f///wAf8AAAAAAD8AD/gHgAQAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAA/f8DA/4AD///////gIP//gPwB/////w//4AP/gAAAAAA+AA/4A4AMAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAP3/h4P+AAf//5///4CD//8D+B/////gD/wAF/+AAAAAAfgAP8AHADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAD//wH//+Bx///A///////gAP8AH//gAAAAA/4AL+AA8BwAAAAAAAADAAAAAAAACAAAAAAAAAAAAAAAAAAAAAA//8DA/wAA//4A///4////wH//////wAB+AD//4AAAAAP/AB/g4PA+AAAAAAAAAwAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAP//h4P8AAH/+AP///////+B//////8AAOAB//8AAAAAAP4AfwfB//gAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAD//wMD/AAA//gD////////gf//A//+AABAB///AAAAAAB/AP4P4P/4AAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAA//+HA/wAAH/4Aw///////4D//gH//AAAAA///wAAAAAAfwH8H+D/+AAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAOA/A4P8AAA/+AIP//////+Av/wA//wAAAAf//4AAAAAAH/H/D/wf/wAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAD//wcD/AAAPwgDD///////wH/4AH/4AAAAf//+AAAAAAB///g/+D/8AAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAA7/8Hg/wAAD8OB5///////8B/+AB//AAAAP///gAAAAAAf//wf/wf/gAAAAAAAAAAAAAAAAj//AAAAAAAAAAAAAAAAAAAAOf/A4P8AAB/D/////4D///Af/gAf/gAAAP8AP4AAAAAAf//4P/+D/4AAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAADgPweH/AAA/x/H///4AH//4D/4AH/4AAAH/AA/AAAAAA///+H//w//AAAAv/+AAAAAAAAAAP+YAAAAAAAAAAAAAAAAAAAA7/8DA/wAAf//A///wAAf/+A/+AB/+AAAD/gAHwAAAAAH///D//8H/4AAAP//gAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAP//B4P8AAP//wH//4AAD//wP/wAf/wAAB/wAB+AAAAAAP//g///g/+AAAD//4AAYBwAAAAA/AAAAAAAAAAAAAAAAAAAAAD//weD/AAAP/8B//4AAAf/8B/8AH/8AAAv4AAfgAAAAAD/4Af//8H/wAAA//8AAHAcAAAAAPwAAAAAAAAAAAAAAAAAAAAA9D8DA/wAAB//Af/+AAAD//gf/gD//AAAP+AAD4AAAAAA/8AP///B/8AAAP/+AADwAAAAAAD8AAAAAAAAAAAAAAAAAAAAAOW/B4P8AAAP/wH//AAAAf/4D/4A//4AAD/AAAeAAAAAAP+AD///wP/gAAD/+AAA8ADgAAAAAAAAAAAAAAAAAAAAAAAAAADlPwOD/AAAD/+D//gAAAD/+A//Af/4AAB/wAADgAAAAAH/gA///4B/wAAAAAAAAGAAIAAAAAAAAAAAAAAAAAAAAAAAAAAA83+Hg/wAAB//7//wAAAA//wH////8AAAf8AAA4AAAAAAAAcAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P8ABAf////8AAAAP/8B////+AAAH+AAAOAAAAAAAAPgAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AA4P/////AAAAB//AP///+AAAD/gAADgAAAAAAADwAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7b8Hh/wAfv/////wAAAAf/4B///+AAAB/4AAA4AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO2/A4P8AP/g////8AAAAH/+AH//+AAcA/+AAAOAAAAAAH+AD////gMAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAADgPweD+AD7wH///+AAAAA//gAP/4AAf9//wAAHAAAAAAB/gA////8DgAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAA//8Dg/gAYYA////gAAAAP/wAB/8AAf///+AABwAAAAAAf4Af////gwAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAPB/BwP4AEAAP///4AAAAD/8AAH8AAd////gAAeAAAAAAP4Af////8AAcAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAADwPweH+ABAAD///+AAAAA/+AAAYAAf////4AAPgAAAAAP+D//////AAQAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAA/P8DA/gAAAA////gAAAAP/AAAAAAP/////AAD4AAAAAP/B//////4AIAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAPn/B4P4AACAP///4AAAAD/wAAAAAf/////+AB+AAAAAA/g///////ACAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAADz/wMD+ABhwP////AAAAA/4AAAAAf//////wA/gAAAAAD4P//////4AgAAAAAAAAAAAAAAGA/wAAAAAAAAAAAAAAAAAAAA4D8Dg/gAAfP////wAAAAf+AAAAAf///////Af4AAAAAAcH//////+AIAAAAABAAAAAAAADgP8AAAAAAAAAAAAAAAAAAAAP//B4f4AAD/////8AAAAH+AB4AA//////////+AAAAAAOD///////wAAAAAAAgAAAAAAAAgD+AAAAAAAAAAAAAAAAAAAADgPwMD+AAAfP////AAAAB/4A+AA///////////gAAAAADB///////+AJgAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAA//+HB/gAAHA////4AAAAf+APwA///wH//////4AAAAAPgf///////wBwAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAP//AwP4AAAQP////AAAAP/gD8Af//wAf/////+AAAAAD4P///////+AAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADv/weD+AAAAD////wAAAH/4A/AP//4AD//////AAAAAAEH////////gAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAA4D8HA/gAAAA/////AAAD/+ANgD//+AAf/////wAAAAAAD////////8AAAAAAAAAIAAAAAAAPwAAAAAAAAAAAAAAAAAAAAOf/AwP4AAAYP////4AAB//gAAA///AAH/////8AAAAAAA/////////gcAAAAACAHAAAAAAADwAAAAAAAAAAAAAAAAAAAADv/4cH+AAD/P/////AAA//4AAAP//wAB/////+AAAAAAAf////////4AAAAAAAgCAAAAAAAAwAAAAAAAAAAAAAAAAAAAAA//8DA/gAMf//////4AAf//AAAD//8AAP/////wAAAAAAP/////////AAAAAAAIAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAPZ/B4P4ADD///////wAP//4AAAf//AAD/////+AAAAAAH/////////4AAAAAAGAAAAAAAAwMAAAAAAAAAAAAAAAAAAAAADkPwMD+ADg////////A///+AAAH//wAA/+A///gAAAAAB//////////AAAAAABgAAAAAAAfPAAAAAAAAAAAAAAAAAAAAAA7b8DA/gB8f////////////gAAA3/8AAH+AD//4AAAAAA//////////4H4AAAAcAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAOE/BwP4AOP/////////////AAAH//AAB/AAf/+AAAAAAP/////////8D///gAPAAAAAAAB/+AAAAAAAAAAAAAAAAAAAAADzfwMD8ADA/////////////4AAA//4AA/gAD//gAAAAAAP////////gAf//8AHgAAAAAAAZ/gAAAAAAAAAAAAAAAAAAAAA//8Hg/AAgP/////////////9fAH/+AAP4AA//4AAAAAAD////////wAD///gHAAAAgAAAEH4AAAAAAAAAAAAAAAAAAAAAPh/AwPwAID///////////////4A//wAD+AAH/+AAAAAAAf///////8AAeP58BgAAAIAAAAA+AAAAAAAAAAAAAAAAAAAAAD3fwMD8ACAH///////////////AH/+AB/AAB//gAAAAAAH////////AAHD4PAIAAACAAAAAPwAAAAAAAAAAAAAAAAAAAAA778Hg/AAQA///////////////4Af/wA/wAAP/4AAAAAAB////////4AAgeBwGAAAAgAAAAH+AAAAAAAAAAAAAAAAAAAAAO+/AwPwADAP//////////////+AD/+Af8AAB/+AAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABB/gAAAAAAAAAAAAAAAAAAAADnPweD8AAwD///////////////oAf/+//AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQhwAAAAAAAAAAAAAAAAAAAAA8H8DA/AAMA////////////////AB////4AAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAP3/AwPwACAP///////////////4AP///+AAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAD//weD8AAAH////////////////AB////wAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAA938Dg/AAABj///////////////4AP///+AAA/4AAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAOc/B4fwAADgP///////////////AB////gAAP+AAEAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADvvwMD8ACAwD///////////////4AP///+AAD/gAQAAgAAAAAAAfgAAAAAAAAAAAAAAAAAIA+AAAAAAAAAAAAAAAAAAAAA778Dg/ADgcA////////////////AB////8AA/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAACAPgAAAAAAAAAAAAAAAAAAAAPJ/B4PwAAHAP///////////////4AP////AAP+AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAgH4AAAAAAAAAAAAAAAAAAAAD4/wMD8AABwD///8B//////////7gAf///4AD/gAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAAAAA//8Dh/AAA8A///+AHj/////////8AH////AB/4AAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPwAAPgf///AAAf/////////gA////8A/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAD//weD8AAAEP///gAH3/////////8AD////gf/gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAA//8Hg/AAAA////wAB5//////////wAf//////4AAAAIAAAAAAAH8AAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAP8/AwPwAAAMf//8AAQ//////D///+AB//////+AAAACAAAAAAAB+AAAAAAAAAAAAAAAAAAbABAAAAAAAAAAAAAAAAAAAAD4fwMD8AAACD///AAA/////+AH///wAG//////gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAOAAQAAAAAAAAAAAAAAAAAAAA4n8DA/AAAAg//+AAAP////+AAf//7AAf/////4AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAADAAEAAAAAAAAAAAAAAAAAAAAPB/B4PwAAAcf//AAAH/////AAD///8AD/////+AAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAgADAAAAAAAAAAAAAAAAAAAAD+PwMD8AAAP///gAAB/////gAAf///gAH/////gAAALgAAAAAAAfwAAAAAAAAAAAAAAAAAIAfwAAAAAAAAAAAAAAAAAAAA//8Dg/AAAP///wwAAf////4AAD///+AAf////4AAAD4AAAAAAAH8AAAAAAAAAAAAAAAAADAH4AAAAAAAAAAAAAAAAAAAAP//B4PwAAD///8cAAH////8AAA////wAB////+AAAB+AAAAAAAB/AAAAAAAAAAAAAAAAAAQB+AAAAAAAAAAAAAAAAAAAADv/wMD8AAAD///AAAB/////AAAH////AAA////gAAA/gAAAAAAAfwAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAA4D8Hh/AAAAf//4cAAf////gAAB////8AAH///4AAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAO//A4PwAAAD////wAP////4AAAf////wAAP//+AAAD8AAAAAAAB/AAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAADv/weD8AAAA////8AH////+AAAH/////AAAP//AAAA/AAAAAAAAfwAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAA//8HAfAAAAH////wD/////gAAA/////8AAAP+gAAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAP4/AwHwAHwB////+D/////4AAAP/////4AAA/AAAAD4AAAAAAAA/AAAAAAAAAAAAAAAAAAMA8AAAAAAAAAAAAAAAAAAAADwfweD8AD8A///////////+AAAD//////AAAAAAAAA8AAAAAAAAHwAAAAAAAAAAAAAAAAABAHAAAAAAAAAAAAAAAAAAAAA4v8DA/AAHAf///////////gAAA//////nAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAPB/B4PwAAEP///////////4AAAP//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAD+PwMD8AAA/////////////AAAD///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAA//8Dg/AAAMf///////////4AAA////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAPv/BwPwAADD///////////+AAAP///////78AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAMAAAAAAAAAAAAAAAAAAAADxPwMD8AGAw////////////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgCAAAAAAAAAAAAAAAAAAAAA7P+Hg/ABgMP///////////+AAB//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AgAAAAAAAAAAAAAAAAAAAAO3/AwPwAcHn////////////wAAf//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAADgPwOD8AEf/////////////+AAP//////////3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgCAAAAAAAAAAAAAAAAAAAAA//8Hh/AAD//////////////wAH///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAP//AwPwAB//////////////+AH///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEcAAAAAAAAAAAAAAAAAAAADtvweH8AAf//////////////8H///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAA7b8DA/AAH////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYDgAAAAAAAAAAAAAAAAAAAAOA/AwPwAB////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4AAAAAAAAAAAAAAAAAAAAD//weD8AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgOAAAAAAAAAAAAAAAAAAAAA7/8DA/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAAAAAAAAAAAAAAAAAAAAAO3/BwPwAB////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAADt/wMD8AAf///////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAA4D8Dg/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAP//h4P4AB////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD+AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//+Hh/gAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP4CA////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/PweD+Agf///////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAA/H8HA/gAP////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAOB/AwP4AA//////////3/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAADgfweD+AAH/////////w/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAA/H8DA/gAB/////////8f////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAP+/BwP4AAf////////+H/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//wMD+AAP///////4eD/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAA7b8Dg/gGH//////+ABD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAO2/B4P4Bh//////+AABf/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAADgPwMD+AYf/////8AAA//////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAA8H8Hh/gGH/////8AAAD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAP//AwP4Bgf////8AAAAf////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vweD+AAD////+AAAAH/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7+Hg/gAAf////gAAAA/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAOA/AwP4AAH////wAAAAH/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//w+D+AAA////8AAAAB/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/78Dg/gAAP////AAAAAH////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////gAAAAB////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAADifweD+AAA////4AAAAAP////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4n8DA/gAAP///+AAAAAB////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////AAAAAAH///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vwMD+AAA////wAAAAAA///////////////ngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/gAAf///8AAAAAAP//////////////wwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPd/B4P4AAP////AAAAAAB//////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwMD+AAP////wAAAAAAP//////////////HgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hh/gA/////8AAAAAAD///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO+/AwP4AP////+AAAAAAAf//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3PweD+AD/////gAAAAAAD/////////////4/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8H8DAfgA/////4AAAAAAA/////////////8DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AP////+AAAAAAAP////////////+A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/AB/////gAAAAAAD/////////////gOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAf////8AAAAAAA/////////////ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AH/////gAAAAAAP////////////gBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB/AA/////4AAAAAAD///////////HwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAP/////AAAAAAA///////////g8A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AD/////4AAAAAAP//////////4PAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AA/////wAAAAAAD///////////HwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAfwAP////4QAAAAAB////////////8AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AB////8PAAAAAAf///////////+AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AAf///8H4AAAAAH///////////+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf4AH///+H/AAAAAAf//////////4AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH+AA///+D74AAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAP///hv/gAAAAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf4AD///w//8AAAAHgf/////////4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH+AAf//9///+AAAD+///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAH///////wAAB//////////H4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf8AB////////AAD//////////h8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/AAP///////4AD//////////4fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/wAD////////AD///////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf8AA//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/AAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/4AB////////////////////98AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf+AAP///////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/gAD///////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4cB/8AAf//////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/AAH///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/wAA///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/8AAP//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/gAB/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//jwH/4AAP//////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/+AAB/////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/wAAf///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/8AAB//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB//AAAP////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/4AAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AgH/+AAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//wAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//gAAAAAAAAAAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//8AAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//gAAAAAAAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH//8AAAAAAAAAAAAAAAAAAAD///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///gAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//8AAAAAAAAAAAAAAAAD///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///gAAAAAAAAAAAAAAH/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///8AAAAAAAAAAAAAB///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf///wAAAAAAAAAAAB/////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////AAAAAAAAAAAf//////////+D4PDg2ewcMCf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB////4AAAAAAAAAf////////////Oc5me9js+Zzn////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+GAAAAAAAAf/////////////32fZ/vYbPv85/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///ggAAAAAB///////////////9/nzP72Ww4/Of/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD///4IAAAAD/////////////////f584+9ksHjzn//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+PAAAQA/////////////////3+ffnvZjP+c5///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH////4AAEAf////////////////89zmZ72cz5nOf//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////4ADAP/////////////////g+Dw+9nMHDzn///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////AA4D/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/////4Afj//////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB//////AP////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////+f////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4MB////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}};var be=2240,Le=1800,l_=218,yt=n=>n-be/2,vt=n=>n-Le/2,Ae=(n,A,t)=>Math.max(A,Math.min(t,n)),Vr=(n,A,t)=>n+(A-n)*t,c_=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,h_=(n,A,t)=>{let e=((A-n+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return n+e*t},Zt=n=>new jA(n),u_=38750,zi=new B(0,0,40),Lf={az:.5,po:1,d:.74,spd:.2},sh=n=>n.door?{x:n.door[0],y:n.door[1],door:!0}:n,f_=[{id:"SD",n:"Scena D",k:"xstage",x:1415,y:1150,door:[1415,1205],inf:{kind:"stage",glyph:{t:"L",v:"D"}}},{id:"HP",n:"Hype Play",k:"zone",x:1505,y:1370,door:[1362,1380],inf:{kind:"zone",name:"Hype Play",glyph:{t:"Z",v:"E"}}}],Gi=[[16,{hemiS:"#d4e6ff",hemiG:"#6f6a58",hemi:1.1,sun:2.4,sunC:"#fff4e0",az:238,el:52,tint:"#ffffff",glow:0,night:0}],[19,{hemiS:"#d8dcff",hemiG:"#6b6452",hemi:1,sun:2.1,sunC:"#ffe2b4",az:262,el:30,tint:"#fff6ea",glow:0,night:0}],[20.3,{hemiS:"#ffb995",hemiG:"#4e3c48",hemi:.9,sun:1.7,sunC:"#ff9a58",az:288,el:10,tint:"#ffdcc6",glow:.05,night:.12}],[21.2,{hemiS:"#9a74c8",hemiG:"#2f2848",hemi:.8,sun:.6,sunC:"#ff7a6a",az:298,el:3,tint:"#b6a8e4",glow:.2,night:.55}],[22.2,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:120,el:34,tint:"#b8bce6",glow:.24,night:1}],[28.6,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:60,el:30,tint:"#b8bce6",glow:.24,night:1}],[29.6,{hemiS:"#b49ad2",hemiG:"#3e344c",hemi:.85,sun:.8,sunC:"#ffb38a",az:70,el:6,tint:"#d2c6ea",glow:.12,night:.4}]];function d_(n){n=Ae(n,Gi[0][0],Gi[Gi.length-1][0]);let A=0;for(;A<Gi.length-2&&n>Gi[A+1][0];)A++;let[t,e]=Gi[A],[i,s]=Gi[A+1],r=Ae((n-t)/(i-t),0,1),a={};for(let l in e)a[l]=typeof e[l]=="number"?Vr(e[l],s[l],r):Zt(e[l]).lerp(Zt(s[l]),r);return a}var Tt=(()=>{let n=we.grid,A=r=>{let a=atob(r),l=new Uint8Array(a.length);for(let o=0;o<a.length;o++)l[o]=a.charCodeAt(o);return l},t=A(n.path),e=A(n.lawn),i=n.w*n.h,s=new Uint8Array(i);for(let r=0;r<i;r++){let a=r>>3,l=7-(r&7);s[r]=t[a]>>l&1?1:e[a]>>l&1?2:0}return{w:n.w,h:n.h,s:n.g,cell:s}})(),Is=(n,A)=>{let t=n/Tt.s|0,e=A/Tt.s|0;return t>=0&&e>=0&&t<Tt.w&&e<Tt.h&&Tt.cell[e*Tt.w+t]>0};function Nf(n,A,t,e){let{w:i,h:s,s:r,cell:a}=Tt,l=i*s,o=(N,F)=>{if(N=Ae(N/r|0,0,i-1),F=Ae(F/r|0,0,s-1),a[F*i+N])return F*i+N;for(let W=1;W<30;W++)for(let L=-W;L<=W;L++)for(let Y=-W;Y<=W;Y++){if(Math.abs(Y)!==W&&Math.abs(L)!==W)continue;let j=N+Y,J=F+L;if(j>=0&&J>=0&&j<i&&J<s&&a[J*i+j])return J*i+j}return-1},c=o(n,A),h=o(t,e);if(c<0||h<0)return null;let u=new Float32Array(l).fill(1e9),f=new Int32Array(l).fill(-1),m=new Uint8Array(l),v=h%i,p=h/i|0,d=N=>{let F=Math.abs(N%i-v),W=Math.abs((N/i|0)-p);return F+W+(1.4142-2)*Math.min(F,W)},_=[],E=[],M=(N,F)=>{let W=_.length;for(_.push(N),E.push(F);W>0;){let L=W-1>>1;if(E[L]<=F)break;_[W]=_[L],E[W]=E[L],W=L}_[W]=N,E[W]=F},R=()=>{let N=_[0],F=_.pop(),W=E.pop();if(_.length){let L=0;for(;;){let Y=2*L+1;if(Y>=_.length||(Y+1<_.length&&E[Y+1]<E[Y]&&Y++,E[Y]>=W))break;_[L]=_[Y],E[L]=E[Y],L=Y}_[L]=F,E[L]=W}return N};u[c]=0,M(c,d(c));let T=[1,-1,0,0,1,1,-1,-1],g=[0,0,1,-1,1,-1,1,-1],S=[1,1,1,1,1.4142,1.4142,1.4142,1.4142],U=0;for(;_.length&&U++<4e5;){let N=R();if(m[N])continue;if(m[N]=1,N===h)break;let F=N%i,W=N/i|0;for(let L=0;L<8;L++){let Y=F+T[L],j=W+g[L];if(Y<0||j<0||Y>=i||j>=s)continue;let J=j*i+Y,pA=a[J];if(!pA||m[J]||L>3&&(!a[W*i+Y]||!a[j*i+F]))continue;let eA=u[N]+S[L]*(pA===1?1:2.6);eA<u[J]&&(u[J]=eA,f[J]=N,M(J,eA+d(J)))}}if(f[h]<0&&c!==h)return null;let I=[];for(let N=h;N>=0&&(I.push([(N%i+.5)*r,((N/i|0)+.5)*r]),N!==c);N=f[N]);return I.reverse()}function gl(n,A,t){let e=document.createElement("canvas");e.width=n,e.height=A,t(e.getContext("2d"),n,A);let i=new si(e);return i.colorSpace=de,i}var p_=()=>gl(64,64,n=>{let A=n.createRadialGradient(32,32,0,32,32,32);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(.35,"rgba(255,255,255,.85)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,64,64)}),m_=()=>gl(4,128,n=>{let A=n.createLinearGradient(0,128,0,0);A.addColorStop(0,"rgba(255,255,255,.95)"),A.addColorStop(.6,"rgba(255,255,255,.25)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,4,128)}),g_=()=>{let n=gl(64,64,A=>{A.fillStyle="rgba(10,247,10,.92)",A.fillRect(0,0,64,64),A.strokeStyle="rgba(4,60,4,.9)",A.lineWidth=9,A.lineJoin="round",A.beginPath(),A.moveTo(14,44),A.lineTo(32,22),A.lineTo(50,44),A.stroke()});return n.wrapS=n.wrapT=Ei,n};function ml(n,A={}){let t=A.size||26,e=`700 ${t}px Geist, "Segoe UI", system-ui, sans-serif`,i=document.createElement("canvas"),s=i.getContext("2d");s.font=e;let r=Math.ceil(s.measureText(n).width),a=r+t*1.3,l=Math.round(t*1.75),o=2;i.width=Math.ceil(a*o),i.height=Math.ceil(l*o),s.scale(o,o),s.font=e,s.fillStyle=A.bg||"rgba(8,8,22,.86)",s.beginPath(),s.roundRect(0,0,a,l,l/2),s.fill(),A.ring&&(s.lineWidth=2.5,s.strokeStyle=A.ring,s.beginPath(),s.roundRect(1.25,1.25,a-2.5,l-2.5,l/2),s.stroke()),s.fillStyle=A.fg||"#fff",s.textBaseline="middle",s.fillText(n,t*.65,l/2+1);let c=new si(i);c.colorSpace=de,c.anisotropy=4;let h=new xs(new Ti({map:c,depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1}));return h.center.set(.5,0),h.renderOrder=20,h.userData.px=[a,l],h}function ah(n,A){let t=!1;for(let e=0,i=A.length-1;e<A.length;i=e++){let[s,r]=A[e],[a,l]=A[i];r>n[1]!=l>n[1]&&n[0]<(a-s)*(n[1]-r)/(l-r)+s&&(t=!t)}return t}function rh(n,A,t,e,i,s,r=.74){let a=m=>new TA(m[0],m[1]),l=n.map(a);Vn.isClockWise(l)&&l.reverse();let o=(A||[]).map(m=>{let v=m.map(a);return Vn.isClockWise(v)||v.reverse(),v}),c;try{c=Vn.triangulateShape(l,o)}catch{return}let h=l.concat(...o),u=(m,v,p,d)=>{e.push(yt(m),v,vt(p)),i.push(m/be,1-p/Le),s.push(d,d,d)};for(let[m,v,p]of c){let d=h[m],_=h[v],E=h[p];(_.x-d.x)*(E.y-d.y)-(_.y-d.y)*(E.x-d.x)<0?(u(d.x,t,d.y,1),u(_.x,t,_.y,1),u(E.x,t,E.y,1)):(u(d.x,t,d.y,1),u(E.x,t,E.y,1),u(_.x,t,_.y,1))}let f=[n].concat(A||[]);for(let m of f)for(let v=0;v<m.length;v++){let p=m[v],d=m[(v+1)%m.length],_=d[0]-p[0],E=d[1]-p[1],M=Math.hypot(_,E);if(M<.5)continue;let R=E/M,T=-_/M,g=[(p[0]+d[0])/2+R*.8,(p[1]+d[1])/2+T*.8],S=ah(g,n)&&!(A||[]).some(L=>ah(g,L)),U=[p[0],0,p[1]],I=[d[0],0,d[1]],N=[p[0],t,p[1]],F=[d[0],t,d[1]],W=S?[U,N,F,U,F,I]:[U,F,N,U,I,F];for(let L of W)u(L[0],L[1],L[2],L[1]>0?r:r*.8)}}function Hf(n,A,t){let e=new Bt;return e.setAttribute("position",new JA(n,3)),e.setAttribute("uv",new JA(A,2)),t&&e.setAttribute("color",new JA(t,3)),e.computeVertexNormals(),e}function __(n,A={}){let t;try{let x=document.createElement("canvas");if(!(x.getContext("webgl2")||x.getContext("webgl")))return{fail:!0};t=new hl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return{fail:!0}}let e=!!A.reduced,i=A.safeTop||0,s=A.pxMin||l_,r=!!A.interactive;t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setClearColor(0,0),t.shadowMap.enabled=!e,t.shadowMap.type=Bi,t.shadowMap.autoUpdate=!1,t.toneMapping=Rr,t.toneMappingExposure=1.08;let a=t.domElement;a.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",a.setAttribute("aria-hidden","true");let l=new er,o=new Fe(32,1,4,3e4),c=new wr(16777215,4473924,1);l.add(c);let h=new Er(16777215,2);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-1250,right:1250,top:1050,bottom:-1050,near:10,far:7e3}),h.shadow.bias=-5e-4,h.shadow.normalBias=1.2,l.add(h,h.target);let u=[],f=(()=>{let x=document.createElement("canvas");x.width=x.height=128;let b=x.getContext("2d"),D=b.createImageData(128,128),C=9,V=()=>(C=C*16807%2147483647)/2147483647;for(let k=0;k<D.data.length;k+=4){let K=150+V()*105;D.data[k]=D.data[k+1]=D.data[k+2]=K,D.data[k+3]=255}b.putImageData(D,0,0),b.globalAlpha=.55,b.drawImage(x,1,0),b.drawImage(x,0,1);let G=new si(x);return G.wrapS=G.wrapT=Ei,G.anisotropy=4,G})(),m=(x,b,D)=>(x.onBeforeCompile=C=>{C.uniforms.uGrain={value:f},C.fragmentShader=`uniform sampler2D uGrain;
`+C.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      #ifdef USE_MAP
        float gn = texture2D(uGrain, vMapUv * ${b.toFixed(1)}).r * .6 + texture2D(uGrain, vMapUv * ${D.toFixed(1)}).r * .4;
        diffuseColor.rgb *= .8 + .32 * gn;
      #endif`)},x),v=new Rt;l.add(v);let p=new ge;p.colorSpace=de;let d=new jt({color:1513004}),_=m(new jt({color:16777215,emissive:0}),260,61),E=new lt(new $e(be,30,Le),[d,d,_,d,d,d]);E.position.y=-15,E.receiveShadow=!0,v.add(E);let M=new Pi(new ur(new $e(be,30,Le)),new ii({color:718602,transparent:!0,opacity:.55}));M.position.y=-15,v.add(M);let R=new Pr(be,56,5560063,5560063);R.material.transparent=!0,R.material.opacity=.22,R.position.y=.7,R.scale.z=Le/be,R.visible=!1,v.add(R);let T=new Rt;v.add(T);let g=m(new jt({color:16777215,vertexColors:!0,emissive:0}),520,140),S=new Float32Array(Tt.w*Tt.h),U=(x,b)=>{let D=1e9,C=1e9,V=-1e9,G=-1e9;for(let[K,$]of x)D=Math.min(D,K),C=Math.min(C,$),V=Math.max(V,K),G=Math.max(G,$);let k=Tt.s;for(let K=Math.max(0,Math.floor(C/k));K<=Math.min(Tt.h-1,Math.floor(G/k));K++)for(let $=Math.max(0,Math.floor(D/k));$<=Math.min(Tt.w-1,Math.floor(V/k));$++){if(!ah([($+.5)*k,(K+.5)*k],x))continue;let tA=K*Tt.w+$;S[tA]<b&&(S[tA]=b),Tt.cell[tA]=0}},I=(x,b,D,C,V)=>{let G=Math.cos(V),k=Math.sin(V),K=D/2,$=C/2;return[[x+G*K-k*$,b+k*K+G*$],[x-G*K-k*$,b-k*K+G*$],[x-G*K+k*$,b-k*K-G*$],[x+G*K+k*$,b+k*K-G*$]]},N=(x,b)=>{let D=x/Tt.s|0,C=b/Tt.s|0,V=0;for(let G=-1;G<=1;G++)for(let k=-1;k<=1;k++){let K=D+k,$=C+G;K>=0&&$>=0&&K<Tt.w&&$<Tt.h&&(V=Math.max(V,S[$*Tt.w+K]))}return V},F=null,W=[1e3/be,1-1e3/Le],L=[1240/be,1-540/Le],Y=(x,b,D,C,V)=>{x.push(yt(C[0]),C[1],vt(C[2])),F&&C.w?b.push(F[0],F[1]):b.push(C[0]/be,1-C[2]/Le),D.push(V,V,V)};function j(x,b,D,C,V,G,k,K){let $=V[0]-C[0],tA=V[1]-C[1],aA=V[2]-C[2],Q=G[0]-C[0],hA=G[1]-C[1],cA=G[2]-C[2],RA=tA*cA-aA*hA,kA=aA*Q-$*cA,YA=$*hA-tA*Q,zA=(C[0]+V[0]+G[0])/3-k[0],nt=(C[1]+V[1]+G[1])/3-k[1],St=(C[2]+V[2]+G[2])/3-k[2];RA*zA+kA*nt+YA*St>=0?(Y(x,b,D,C,K),Y(x,b,D,V,K),Y(x,b,D,G,K)):(Y(x,b,D,C,K),Y(x,b,D,G,K),Y(x,b,D,V,K))}function J(x,b,D,C,V,G,k,K,$,tA,aA=1,Q=.78){let hA=I(C,V,G,k,K),cA=[C,($+tA)/2,V],RA=hA.map(zA=>[zA[0],$,zA[1]]),kA=hA.map(zA=>[zA[0],tA,zA[1]]);j(x,b,D,kA[0],kA[1],kA[2],cA,aA),j(x,b,D,kA[0],kA[2],kA[3],cA,aA);let YA=zA=>Object.assign(zA.slice(),{w:1});for(let zA=0;zA<4;zA++){let nt=(zA+1)%4,St=zA%2?Q:Q*.88;j(x,b,D,YA(RA[zA]),YA(RA[nt]),YA(kA[nt]),cA,St),j(x,b,D,YA(RA[zA]),YA(kA[nt]),YA(kA[zA]),cA,St)}}function pA(x,b,D,C,V,G,k,K,$,tA,aA=1){let Q=I(C,V,G,k,K),hA=Math.cos(K),cA=Math.sin(K),RA=[C+hA*G/2,tA,V+cA*G/2],kA=[C-hA*G/2,tA,V-cA*G/2],YA=Q.map(nt=>[nt[0],$,nt[1]]),zA=[C,$-1,V];j(x,b,D,YA[0],YA[1],kA,zA,aA),j(x,b,D,YA[0],kA,RA,zA,aA),j(x,b,D,YA[3],YA[2],kA,zA,aA*.86),j(x,b,D,YA[3],kA,RA,zA,aA*.86),j(x,b,D,YA[0],YA[3],RA,zA,aA*.78),j(x,b,D,YA[1],YA[2],kA,zA,aA*.78)}let eA=23,uA=()=>(eA=eA*16807%2147483647)/2147483647;{let x=[],b=[],D=[],C=(tA,aA)=>Math.hypot(tA-1120,aA-1500)<170||Math.hypot(tA-1830,aA-592)<120;for(let tA of we.blocks){let aA=tA.p.reduce((hA,cA)=>hA+cA[0],0)/tA.p.length,Q=tA.p.reduce((hA,cA)=>hA+cA[1],0)/tA.p.length;if(!C(aA,Q))if(tA.box){let hA=tA.p[0],cA=tA.p[1],RA=tA.p[3],kA=Math.hypot(cA[0]-hA[0],cA[1]-hA[1]),YA=Math.hypot(RA[0]-hA[0],RA[1]-hA[1]),zA=Math.atan2(cA[1]-hA[1],cA[0]-hA[0]);tA.h=Math.min(tA.h,22),F=L,J(x,b,D,aA,Q,kA,YA,zA,0,tA.h,1,.74),F=null,J(x,b,D,aA,Q,kA+3,YA+3,zA,tA.h,tA.h+2.2,.55,.5);let nt=Math.min(3,Math.floor(kA*YA/2500));for(let St=0;St<nt;St++)J(x,b,D,aA+(uA()-.5)*kA*.5,Q+(uA()-.5)*YA*.5,8,6,zA,tA.h+2.2,tA.h+7,.9,.62);U(I(aA,Q,kA+3,YA+3,zA),tA.h+2.2)}else{let hA=Math.min(tA.h,15);rh(tA.p,null,hA,x,b,D),U(tA.p,hA)}}for(let[tA,aA,Q,hA,cA,RA]of we.stalls||[]){if(C(tA,aA))continue;let kA=Q/RA,YA=Math.cos(cA),zA=Math.sin(cA),nt=10+Math.min(4,hA*.08),St=Ae(hA*.3,5,12);for(let un=0;un<RA;un++){let yi=-Q/2+kA*(un+.5),vi=tA+YA*yi,Vi=aA+zA*yi;F=W,J(x,b,D,vi,Vi,kA-3,hA*.8,cA,0,nt,.95,.82),F=null,J(x,b,D,vi,Vi,kA-3.6,hA*.82,cA,nt*.42,nt*.5,.32,.3),pA(x,b,D,vi,Vi,kA-1,hA*1.04,cA,nt,nt+St,1)}U(I(tA,aA,Q,hA*1.04,cA),nt+St)}for(let[tA,aA,Q,hA,cA]of we.tents||[])pA(x,b,D,tA,aA,Q,hA*1.1,cA,.5,Math.min(16,hA*.75),1),U(I(tA,aA,Q,hA*1.1,cA),Math.min(16,hA*.75));for(let[tA,aA,Q]of we.signs){if(N(tA,aA)>0)continue;let hA=[];for(let cA=0;cA<18;cA++){let RA=cA/18*Math.PI*2;hA.push([tA+Math.cos(RA)*Q,aA+Math.sin(RA)*Q])}rh(hA,null,4,x,b,D,.6)}for(let[tA,aA,Q,hA]of we.sails||[])for(let cA=0;cA<4;cA++){let RA=hA+cA*Math.PI/2;J(x,b,D,tA+Math.cos(RA)*Q*.92,aA+Math.sin(RA)*Q*.92,1.6,1.6,RA,0,15,.7,.7)}let V=new lt(Hf(x,b,D),g);V.castShadow=V.receiveShadow=!0,T.add(V);let G=[],k=[],K=[];for(let tA of we.letters)rh(tA.p,tA.holes,9,G,k,K,.7);let $=new lt(Hf(G,k,K),new _n({color:1381660,roughness:.38,metalness:.25,vertexColors:!0}));$.castShadow=!0,T.add($)}{let x=[];for(let[D,C,V,G]of we.sails||[]){let k=[D,22,C];for(let K=0;K<4;K++){let $=G+K*Math.PI/2,tA=$+Math.PI/4,aA=$+Math.PI/2,Q=[D+Math.cos($)*V*.95,15,C+Math.sin($)*V*.95],hA=[D+Math.cos(tA)*V*.42,19,C+Math.sin(tA)*V*.42],cA=[D+Math.cos(aA)*V*.95,15,C+Math.sin(aA)*V*.95];for(let RA of[k,Q,hA,k,hA,cA])x.push(yt(RA[0]),RA[1],vt(RA[2]))}}if(x.length){let D=new Bt;D.setAttribute("position",new JA(x,3)),D.computeVertexNormals();let C=new lt(D,new jt({color:15853263,side:ae}));C.castShadow=!0,T.add(C)}let b=we.parasols||[];if(b.length){let D=new an(new Ie(.7,.7,1,5).translate(0,.5,0),d,b.length),C=new an(new vs(1,.42,8).translate(0,.21,0),new jt,b.length),V=new pt,G=new me,k=new jA;b.forEach(([K,$,tA],aA)=>{V.compose(new B(yt(K),0,vt($)),G.identity(),new B(1,15,1)),D.setMatrixAt(aA,V),V.compose(new B(yt(K),15,vt($)),G.setFromAxisAngle(new B(0,1,0),uA()*3),new B(tA*1.1,tA*1.1,tA*1.1)),C.setMatrixAt(aA,V),C.setColorAt(aA,k.set(aA%2?"#f0dcb4":"#e2c08e"))}),D.castShadow=C.castShadow=!0,T.add(D,C)}}let fA=new jt({flatShading:!0}),OA=new an(new bs(1,1),fA,we.trees.length),KA=new an(new Ie(.14,.2,1,6).translate(0,.5,0),new jt({color:7031346}),we.trees.length);{let x=new pt,b=new me,D=new nn,C=new jA,V=11,G=()=>(V=V*16807%2147483647)/2147483647;we.trees.forEach(([k,K,$,tA],aA)=>{let Q=$*.9;if(S[(K/Tt.s|0)*Tt.w+(k/Tt.s|0)]>0){x.makeScale(0,0,0),KA.setMatrixAt(aA,x),OA.setMatrixAt(aA,x);return}x.compose(new B(yt(k),0,vt(K)),b.identity(),new B($*.9,Q,$*.9)),KA.setMatrixAt(aA,x),D.set(G()*.4,G()*6.28,G()*.4),x.compose(new B(yt(k),Q+$*.82,vt(K)),b.setFromEuler(D),new B($,$*(1+G()*.25),$)),OA.setMatrixAt(aA,x),C.set(tA).offsetHSL((G()-.5)*.03,.1,.1+(G()-.5)*.07),OA.setColorAt(aA,C)}),OA.castShadow=KA.castShadow=!0,OA.receiveShadow=!0,T.add(OA,KA)}we.planets.forEach(([x,b,D])=>{let C=new ke(D,32,20),V=C.attributes.position,G=C.attributes.uv;for(let K=0;K<V.count;K++)G.setXY(K,(x+V.getX(K))/be,1-(b+V.getZ(K))/Le);C.setAttribute("color",new ve(new Float32Array(V.count*3).fill(1),3));let k=new lt(C,g);k.position.set(yt(x),D*.72,vt(b)),k.castShadow=!0,T.add(k)});let sA=(x,b,D)=>{let C=x.attributes.position,V=x.attributes.uv;for(let G=0;G<C.count;G++)V.setXY(G,(b+C.getX(G))/be,1-(D+C.getZ(G))/Le);return x.setAttribute("color",new ve(new Float32Array(C.count*3).fill(1),3)),x},CA=(x,b,D,C,V,G=24)=>{let k=new lt(sA(new Ie(D*.82,D*.82,C,G,1).translate(0,C/2,0),x,b),g),K=new lt(sA(new vs(D,V,G,1).translate(0,C+V/2,0),x,b),g),$=new lt(new ke(Math.max(2,D*.06),10,8),new _n({color:16727967,emissive:16727967,emissiveIntensity:.6}));$.position.y=C+V+1;let tA=new Rt;return tA.add(k,K,$),tA.position.set(yt(x),0,vt(b)),k.castShadow=K.castShadow=!0,k.receiveShadow=!0,T.add(tA),tA};(we.rounds||[]).forEach(([x,b,D])=>{if(U(I(x,b,D*1.6,D*1.6,0),D>55?20+D*.9:D*.8),D>55)CA(x,b,D,20,D*.9,32);else if(Math.hypot(x-610,b-483)<40)CA(x,b,D,10,D*.8);else{let C=new lt(sA(new ke(D,32,14,0,Math.PI*2,0,Math.PI/2),x,b),g);C.position.set(yt(x),0,vt(b)),C.castShadow=!0,T.add(C)}});{let x=new lt(sA(new ke(27,32,20),372,1277),g);x.position.set(yt(372),20,vt(1277)),x.castShadow=!0;let b=new lt(new _r(50,2.6,6,64),new _n({color:13481615,roughness:.6}));b.position.copy(x.position),b.rotation.set(Math.PI/2-.32,.12,0),b.castShadow=!0,T.add(x,b)}let HA=new Di({size:5.5,map:null,vertexColors:!0,transparent:!0,opacity:0,blending:Ni,depthWrite:!1,sizeAttenuation:!0});{let{w:x,h:b,s:D,cell:C}=Tt,V=[],G=[],k=[Zt("#ffd9a0"),Zt("#ffc070"),Zt("#ffb6e6"),Zt("#fff1d6")],K=5,$=()=>(K=K*16807%2147483647)/2147483647;for(let Q=1;Q<b-1;Q++)for(let hA=1;hA<x-1;hA++){let cA=Q*x+hA;if(C[cA]!==1||C[cA-1]&&C[cA+1]&&C[cA-x]&&C[cA+x]||$()>.2)continue;V.push(yt((hA+.5)*D),8,vt((Q+.5)*D));let RA=k[$()*4|0];G.push(RA.r,RA.g,RA.b)}let tA=new Bt;tA.setAttribute("position",new JA(V,3)),tA.setAttribute("color",new JA(G,3));let aA=new ys(tA,HA);aA.frustumCulled=!1,T.add(aA)}let XA=new on({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},night:{value:1},day:{value:Zt("#55bdf0")},dark:{value:Zt("#163f7a")}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float t, night; uniform vec3 day, dark; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = vP * .025; float w = n(p + vec2(t * .12, t * .05)) * .6 + n(p * 2.7 - vec2(t * .08, t * .17)) * .4;
        vec3 c = mix(day, dark, night) * (.82 + .36 * w);
        float sp = pow(max(0., n(p * 7. + t * .5) - .58) / .42, 5.) * (.45 + .9 * night);
        gl_FragColor = vec4(c + sp * vec3(.85, .92, 1.), .86); }`});we.sea.forEach(x=>{let b=x.map(G=>new TA(G[0],G[1]));Vn.isClockWise(b)&&b.reverse();let D=Vn.triangulateShape(b,[]),C=[];D.forEach(G=>G.forEach(k=>C.push(yt(b[k].x),1.2,vt(b[k].y))));let V=new Bt;V.setAttribute("position",new JA(C,3)),T.add(new lt(V,XA))});let DA=new Rt;T.add(DA);function rt(x){DA.clear(),we.signs.forEach(([b,D,C])=>{if(C<13||Math.hypot(b-1120,D-1500)<190||Math.hypot(b-1830,D-592)<130)return;let V=gl(96,96,tA=>{tA.save(),tA.beginPath(),tA.arc(48,48,44,0,Math.PI*2),tA.clip(),tA.drawImage(x,b-C*1.08,D-C*1.08,C*2.16,C*2.16,0,0,96,96),tA.restore(),tA.lineWidth=5,tA.strokeStyle="rgba(255,255,255,.95)",tA.beginPath(),tA.arc(48,48,44,0,Math.PI*2),tA.stroke()}),G=new xs(new Ti({map:V,transparent:!0})),k=N(b,D),K=Ae(C*2.1,30,60);G.scale.set(K,K,1),G.position.set(yt(b),k+22+K*.5,vt(D)),G.userData.size=K,G.userData.base=k,DA.add(G);let $=new lt(new Ie(.9,.9,22,5).translate(0,11,0),d);$.position.set(yt(b),k,vt(D)),DA.add($)})}A.map&&new vr().load(A.map,x=>{p.image=x.image,p.anisotropy=t.capabilities.getMaxAnisotropy(),p.needsUpdate=!0,_.map=_.emissiveMap=p,g.map=g.emissiveMap=p,_.needsUpdate=g.needsUpdate=!0,rt(x.image),ye(),Te=3});let Lt=new Rt,WA=new Rt,dt=new Rt,Mt=new Rt,ut=new Rt,kt=new Rt;v.add(Lt,WA,dt,Mt,ut,kt);let Pt=[],Vt=new Map,Nt=[],Xe="",it={pois:[],friends:[],you:null,best:{},live:[]},te=null,Jt=!1,_e=!0,z=new Me({visible:!1}),xe={},Dt=(x,b)=>xe[x]||(xe[x]=b()),Ut=(x,b=.8)=>new _n({color:Zt(x),roughness:b,metalness:.05}),xA=(x,b,D,C,V=0,G=0,k=0)=>{let K=new lt(new $e(x,b,D),C);return K.position.set(V,G+b/2,k),K.castShadow=K.receiveShadow=!0,K};function Xt(x){let b=new Rt,D=x.id==="S1"?1.02:.8;b.scale.setScalar(D);let C=Dt("stD",()=>Ut("#3a3650",.6)),V=Dt("stM",()=>new _n({color:9475752,roughness:.35,metalness:.75})),G=Dt("stP",()=>new _n({color:14694810,roughness:.5,emissive:14694810,emissiveIntensity:0}));b.add(xA(236,14,124,C,0,0,0)),b.add(xA(244,3,132,G,0,14,0)),b.add(xA(236,100,12,C,0,17,-56));let k=Dt("stL",()=>new Me({color:16727967,toneMapped:!1}));[30,58,86].forEach(cA=>b.add(xA(220,2.2,1,k,0,cA,-62.6))),b.add(xA(252,2.5,1,k,0,128,-68.6)),b.add(xA(252,2.5,1,k,0,128,68.6)),[-110,110].forEach(cA=>[-56,56].forEach(RA=>b.add(xA(5,124,5,V,cA,0,RA)))),b.add(xA(250,7,136,V,0,124,0));for(let cA=-5;cA<=5;cA++)b.add(xA(2.2,2.2,132,V,cA*22,121,0));let K=document.createElement("canvas");K.width=512,K.height=200;let $=new si(K);$.colorSpace=de;let tA=new Me({map:$,toneMapped:!1}),aA=new lt(new ri(160,64),tA);aA.position.set(0,66,-49.5),b.add(aA),[-140,140].forEach(cA=>{b.add(xA(24,92,24,C,cA,0,-30));let RA=new lt(new ri(20,76),tA);RA.position.set(cA,48,-17.8),b.add(RA)});let Q=new Rt;Q.position.set(0,134,-44),b.add(Q);let hA=Dt("beamT",m_);["#ff3f9f","#ffd34a","#0AF70A","#6ad7ff","#0AF70A","#ff3f9f"].forEach((cA,RA)=>{let kA=new Me({map:hA,color:Zt(cA),transparent:!0,opacity:0,blending:Ni,depthWrite:!1,side:ae,toneMapped:!1}),YA=new lt(new Ie(22,1.5,760,16,1,!0).translate(0,380,0),kA),zA=new Rt;zA.position.x=-100+RA*40,zA.add(YA),zA.userData.ph=RA*1.1,Q.add(zA)}),b.rotation.y=Math.atan2(yt(1120)-yt(x.x)||1e-4,vt(900)-vt(x.y));{let cA=b.rotation.y,RA=160*D,kA=72*D,YA=Math.cos(cA),zA=Math.sin(cA);U([[RA,kA],[-RA,kA],[-RA,-kA],[RA,-kA]].map(([nt,St])=>[x.x+nt*YA+St*zA,x.y-nt*zA+St*YA]),131*D)}return{g:b,screen:{cv:K,tex:$,act:void 0,t0:0},beams:Q}}function qA(){Lt.clear(),Pt.length=0,Vt.clear(),Nt.length=0,u.length=0,it.pois.forEach(x=>{let b=new Rt;b.position.set(yt(x.x),0,vt(x.y)),Lt.add(b);let D=null;x.k==="stage"&&(D=Xt(x),b.add(D.g),D.g.traverse($=>{$.isMesh&&($.userData.id=x.id,Pt.push($))}));let C=x.k==="stage"?150:30,V=x.k==="stage"?160:60,G=new lt(new Ie(C,C,V,10).translate(0,V/2,0),z);G.userData.id=x.id,b.add(G),Pt.push(G);let k=ml(x.k==="stage"&&x.sh||x.n,x.k==="stage"?{size:28,ring:"#0AF70A"}:{size:22});k.position.set(yt(x.x),x.k==="stage"?x.id==="S1"?170:135:82,vt(x.y)),k.visible=x.k==="stage",k.userData.id=x.id,Lt.add(k),x.k==="stage"&&Pt.push(k);let K={p:x,m:D,lab:k,g:b};Vt.set(x.id,K),x.k==="stage"&&Nt.push(K)}),f_.forEach(x=>{let b=new Rt;b.position.set(yt(x.x),0,vt(x.y)),Lt.add(b);let D=x.k==="zone"?110:70,C=new lt(new Ie(D,D,50,12).translate(0,25,0),z);C.userData.id=x.id,b.add(C),Pt.push(C);let V=ml(x.n,{size:22});V.position.set(yt(x.x),90,vt(x.y)),V.visible=!1,V.userData.id=x.id,Lt.add(V),Vt.set(x.id,{p:x,m:null,lab:V,g:b})}),Rn.forEach(x=>Pt.push(x.head)),dA.forEach(x=>{Pt.push(x.lab)}),BA(),ye()}function At(x,b){let D=x.m.screen,C=x.p.act||"",V=!!C;if(D.act===C&&!(V&&b-D.t0>90))return;D.t0=b;let G=D.cv.getContext("2d"),k=D.cv.width,K=D.cv.height,$=b*8e-5%1,tA=G.createLinearGradient(0,0,k,K);if(tA.addColorStop(0,`hsl(${$*360|0},90%,${V?52:16}%)`),tA.addColorStop(1,`hsl(${($*360+140)%360|0},90%,${V?40:10}%)`),G.fillStyle=tA,G.fillRect(0,0,k,K),V){for(let aA=0;aA<9;aA++)G.fillStyle=`rgba(255,255,255,${.05+.05*Math.sin(b*.004+aA)})`,G.fillRect(0,(aA*23+b*.05)%K,k,3);G.fillStyle="rgba(0,0,0,.4)",G.fillRect(0,K*.62,k,K*.38),G.fillStyle="#fff",G.font="800 54px Geist, system-ui, sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillText(C.toUpperCase().slice(0,18),k/2,K*.81)}D.tex.needsUpdate=!0,D.act=C}let P=p_(),y=[],q=["#fff1d6","#fff1d6","#fff1d6","#fff1d6","#ffe9c2","#ffd34a","#ff4fa8","#6ad7ff","#3dff6e","#fff1d6"].map(Zt);function mA(x){WA.clear(),_A.clear(),WA.add(_A),y.length=0;let b=x.reduce((V,G)=>V+G.r*G.r,0)||1,D=7,C=()=>(D=D*16807%2147483647)/2147483647;x.forEach(V=>{let G=Math.round(u_*V.r*V.r/b),k=[],K=0;for(;k.length<G&&K++<G*8;){let zA=C()*Math.PI*2,nt=V.r*Math.sqrt(C()),St=V.x+Math.cos(zA)*nt,un=V.y+Math.sin(zA)*nt;Is(St,un)&&k.push([nt,yt(St),vt(un)])}k.sort((zA,nt)=>zA[0]-nt[0]);let $=k.length,tA=new Float32Array($*3),aA=new Float32Array($*3),Q=new Float32Array($*3),hA=Zt("#3a2f4a");k.forEach((zA,nt)=>{tA.set([zA[1],2.5+C()*3,zA[2]],nt*3);let St=q[C()*q.length|0];aA.set([St.r,St.g,St.b],nt*3),Q.set([hA.r,hA.g,hA.b],nt*3)});let cA=new Bt;cA.setAttribute("position",new ve(tA,3)),cA.setAttribute("color",new ve(aA.slice(),3));let RA=new Di({size:6.5,map:P,vertexColors:!0,transparent:!0,depthWrite:!1,alphaTest:.02,sizeAttenuation:!0}),kA=new ys(cA,RA);kA.frustumCulled=!1,cA.setDrawRange(0,0),WA.add(kA);let YA=MA(k.map(zA=>[zA[1],zA[2]]),520);y.push({z:V,pts:kA,n:$,cn:aA,cd:Q,shown:0,want:0,night:null,ppl:YA})})}let lA=7.2,yA=["#f4f1ea","#1d1d24","#ff4fa8","#ffd34a","#3d7bff","#2ee06f","#ff5a3c","#9b5cff","#ffffff","#20b2aa","#f08a24"].map(Zt),SA=new Ie(.95,.62,lA*.78,6,1).translate(0,lA*.39,0),iA=new bs(.86,0).translate(0,lA*.78+.86,0),rA={value:0},vA=x=>(x.onBeforeCompile=b=>{b.uniforms.uT=rA,b.vertexShader=`uniform float uT;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
 transformed.y += max(0., sin(uT * 6.5 + ph)) * .7;
#endif`)},x),H=vA(new jt({color:16777215})),oA=vA(new jt({color:15251604})),nA=new jt({color:16777215}),bA=new jt({color:15251604}),_A=new Rt;WA.add(_A);function MA(x,b){let D=Math.min(b,x.length),C=new an(SA,H,D),V=new an(iA,oA,D),G=new pt,k=new me,K=new B(0,1,0),$=3,tA=()=>($=$*16807%2147483647)/2147483647;for(let aA=0;aA<D;aA++){let[Q,hA]=x[aA],cA=.9+tA()*.2;G.compose(new B(Q,0,hA),k.setFromAxisAngle(K,tA()*6.28),new B(cA,cA,cA)),C.setMatrixAt(aA,G),V.setMatrixAt(aA,G),C.setColorAt(aA,yA[tA()*yA.length|0])}return C.count=V.count=0,C.frustumCulled=V.frustumCulled=!1,_A.add(C,V),{b:C,h:V,n:D}}let UA=new an(SA,nA,1400),QA=new an(iA,bA,1400);UA.count=QA.count=0,UA.frustumCulled=QA.frustumCulled=!1,dt.add(UA,QA);let dA=new Map,VA=[],tt=(x,b)=>{let D=Tt.s,C=Ae(x/D|0,0,Tt.w-1),V=Ae(b/D|0,0,Tt.h-1);for(let G=0;G<40;G++){let k=null,K=1e9;for(let $=-G;$<=G;$++)for(let tA=-G;tA<=G;tA++){if(Math.max(Math.abs(tA),Math.abs($))!==G)continue;let aA=C+tA,Q=V+$;if(aA>=0&&Q>=0&&aA<Tt.w&&Q<Tt.h&&Tt.cell[Q*Tt.w+aA]===1){let hA=tA*tA+$*$;hA<K&&(K=hA,k=[(aA+.5)*D,(Q+.5)*D])}}if(k)return k}return[x,b]};function IA(x){let b=dA.get(x.id);if(b)return b;let D=tt(x.x,x.y),C=D[0]-x.x,V=D[1]-x.y,G=Math.hypot(C,V)||1;C/=G,V/=G;let k=[],K=D[0],$=D[1],tA=Math.atan2(V,C);for(let Q=0;Q<44;Q++){let hA=!1;for(let cA of Q?[0,.45,-.45,.9,-.9,1.35,-1.35]:[0,.5,-.5,1,-1,1.6,-1.6,2.1,-2.1,2.6,-2.6,3.14]){let RA=tA+cA,kA=K+Math.cos(RA)*2.9,YA=$+Math.sin(RA)*2.9;if(Is(kA,YA)){tA=RA,K=kA,$=YA,hA=!0;break}}if(!hA)break;k.push([K,$,Math.atan2(-Math.cos(tA),-Math.sin(tA))])}let aA=ml("\u2026",{size:22});return aA.position.set(yt(x.x),N(x.x,x.y)+15,vt(x.y)),aA.userData.id=x.id,aA.visible=!1,dt.add(aA),Pt.push(aA),b={c:x,slots:k,lab:aA,txt:"",live:!1},dA.set(x.id,b),b}function wt(x,b){let D=`${b} min`;if(x.txt===D)return;x.txt=D;let C=b<8?"#0AF70A":b<15?"#FFD60A":"#FF3B3B",V=b<15?"#06200c":"#ffffff",G=ml(D,{size:22,bg:C,fg:V});x.lab.material.map.dispose(),x.lab.material.map=G.material.map,x.lab.userData.px=G.userData.px,x.lab.material.needsUpdate=!0,BA()}let Yt="",Se=null;function Wr(){Se&&(dt.remove(Se),Se.geometry.dispose(),Se=null);let x=[],b=[];if(dA.forEach(k=>{if(!k.live)return;let K=Math.min(k.slots.length,Math.round(Ae(k.hi,0,40)*1.4));if(K<2)return;let $=Zt(k.hi<8?"#0AF70A":k.hi<15?"#FFD60A":"#FF3B3B");for(let tA=0;tA<K-1;tA++){let[aA,Q]=k.slots[tA],[hA,cA]=k.slots[tA+1],RA=hA-aA,kA=cA-Q,YA=Math.hypot(RA,kA)||1,zA=-kA/YA*1.7,nt=RA/YA*1.7,St=[[aA+zA,Q+nt],[aA-zA,Q-nt],[hA+zA,cA+nt],[hA-zA,cA-nt]];for(let un of[0,1,2,1,3,2])x.push(yt(St[un][0]),.9,vt(St[un][1])),b.push($.r,$.g,$.b)}}),x.length){let k=new Bt;k.setAttribute("position",new JA(x,3)),k.setAttribute("color",new JA(b,3)),Se=new lt(k,new Me({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,side:ae,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})),Se.renderOrder=4,dt.add(Se)}let D=new pt,C=new me,V=new B(0,1,0),G=0;dA.forEach(k=>{if(!k.live)return;let K=Math.min(k.slots.length,Math.round(Ae(k.hi,0,40)*1.4));for(let $=0;$<K&&G<1400;$++,G++){let[tA,aA,Q]=k.slots[$],hA=($*7+k.c.x)%11,cA=.92+hA%3*.06;D.compose(new B(yt(tA),0,vt(aA)),C.setFromAxisAngle(V,Q+(hA%5-2)*.15),new B(cA,cA,cA)),UA.setMatrixAt(G,D),QA.setMatrixAt(G,D),UA.setColorAt(G,yA[hA])}}),UA.count=QA.count=G,UA.instanceMatrix.needsUpdate=QA.instanceMatrix.needsUpdate=!0,UA.instanceColor&&(UA.instanceColor.needsUpdate=!0)}function Bs(x,b){if(VA[x])return VA[x];let D=b.r*.8,C=new Me({color:16722490,transparent:!0,opacity:.12,depthWrite:!1,side:ae,toneMapped:!1}),V=new Pi(new xr(new ke(D,22,9,0,Math.PI*2,0,Math.PI/2)),new ii({color:16730709,transparent:!0,opacity:.32,toneMapped:!1})),G=new lt(new Ii(D-3,D+3,72),new Me({color:16722490,transparent:!0,opacity:.75,side:ae,toneMapped:!1,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=2;let k=new Rt;return k.add(new lt(new ke(D,44,18,0,Math.PI*2,0,Math.PI/2),C),V,G),k.position.set(yt(b.x),0,vt(b.y)),k.visible=!1,Mt.add(k),VA[x]={g:k,fillM:C,wire:V,ring:G,on:0}}function _l(){if(!te)return;(!y.length||y.length!==te.zones.length)&&(mA(te.zones),ye()),te.zones.forEach((D,C)=>{let V=y[C];V&&(V.want=Math.round(V.n*Ae(D.o,0,1))),Bs(C,D).on=D.sig<.32?1:0});let x=new Set;(te.cols||[]).forEach(D=>{let C=IA(D);C.hi=D.hi,wt(C,D.hi),x.add(D.id)}),dA.forEach((D,C)=>{D.live=x.has(C)});let b=[...dA.values()].map(D=>D.live?D.hi:"-").join(",");b!==Yt&&(Yt=b,Wr()),Te=3}let Rn=new Map;function Ls(x,b){let D=Rn.get(x);if(D)return D;let C=x==="f:you",V=C?64:52,G=new _n({color:Zt(b||"#ff4fa8"),emissive:Zt(b||"#ff4fa8"),emissiveIntensity:.45,roughness:.4}),k=new lt(new ke(C?15:11,20,14),G);k.position.y=V,k.castShadow=!0;let K=new lt(new Ie(1.6,1.6,V,8).translate(0,V/2,0),new Me({color:16777215,transparent:!0,opacity:.85})),$=new Rt;if($.add(k,K),C){let tA=new lt(new Ii(16,22,40),new Me({color:Zt(b||"#0AF70A"),transparent:!0,opacity:.9,side:ae,toneMapped:!1,depthWrite:!1}));tA.rotation.x=-Math.PI/2,tA.position.y=1.4,$.add(tA),$.userData.ring=tA}return k.userData.id=x,Pt.push(k),ut.add($),D={g:$,m:G,head:k},Rn.set(x,D),D}function Ee(){let x=new Set;(it.friends||[]).forEach(b=>{let D=Ls("f:"+b.id,b.c);D.g.position.set(yt(b.x),N(b.x,b.y),vt(b.y)),D.m.color.set(b.c||"#ff4fa8"),D.m.emissive.set(b.c||"#ff4fa8"),x.add("f:"+b.id)}),it.you&&(Ls("f:you",it.you.c||"#0AF70A").g.position.set(yt(it.you.x),N(it.you.x,it.you.y),vt(it.you.y)),x.add("f:you")),Rn.forEach((b,D)=>{b.g.visible=x.has(D)&&!(gA&&D==="f:you")})}let gt=new pl(o,a);gt.enableDamping=!0,gt.dampingFactor=.08,gt.screenSpacePanning=!1,gt.minDistance=60,gt.maxDistance=6e3,gt.maxPolarAngle=1.47,gt.target.copy(zi),gt.enabled=r,gt.rotateSpeed=.6,gt.zoomSpeed=.9;let Ye=1,qe=1,_i=0,Ns=0,Te=3,Cn=!1,ki=!0,ee=null,qt=null,Xr=!1,In=!1,qn=()=>{let x=Ye/qe,b=Math.tan(gi.degToRad(o.fov/2));return Math.max(Le*.72/b,be*.5/(b*x))},An=new ci,w=(x,b,D,C)=>(An.set(C,D,b),new B().setFromSpherical(An).add(x));function O(x,b,D,C,V,G){qt={t0:performance.now(),ms:e?1:V,fp:o.position.clone(),ft:gt.target.clone(),tp:w(x,b,D,C),tt:x.clone(),done:G},se()}function AA(x,b,D,C){qt={t0:performance.now(),ms:e?1:D,fp:o.position.clone(),ft:gt.target.clone(),tp:x.clone(),tt:b.clone(),done:C},se()}let X=()=>{let x=o.position.clone().sub(gt.target);return Math.atan2(x.x,x.z)},Z={az:-.16,po:.94};function EA(){o.aspect=Ye/qe,o.setViewOffset(Ye,qe,-_i*Ye/2,-(Ns*qe/2+i*.5),Ye,qe),o.updateProjectionMatrix()}let NA=!0;function wA(){let x=a.parentElement?a.parentElement.getBoundingClientRect():{width:300,height:200},b=Ye,D=qe;if(Ye=Math.max(1,x.width|0),qe=Math.max(1,x.height|0),t.setSize(Ye,qe,!1),EA(),BA(),Te=3,NA&&!ee&&(Ye!==b||qe!==D)){let C=qn()*.7,V=o.position.clone().sub(gt.target).setLength(C);qt?qt.tp.copy(qt.tt).add(qt.tp.clone().sub(qt.tt).setLength(C)):o.position.copy(gt.target).add(V)}}function BA(){let x=2*Math.tan(gi.degToRad(o.fov/2))/Math.max(1,qe)*Ae(Ye/900,.62,1);Lt.children.forEach(b=>{b.isSprite&&b.scale.set(b.userData.px[0]*x,b.userData.px[1]*x,1)}),dt.children.forEach(b=>{b.isSprite&&b.scale.set(b.userData.px[0]*x,b.userData.px[1]*x,1)})}let GA=new ResizeObserver(wA),et=new IntersectionObserver(x=>{ki=x.some(b=>b.isIntersecting),ki&&se()},{threshold:0}),at=document.createElement("div");at.setAttribute("role","group"),at.setAttribute("aria-label","Mergi pe alei"),at.style.cssText="position:absolute;right:12px;top:50%;transform:translateY(-50%);display:none;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px);gap:4px;z-index:5;pointer-events:auto";let PA={f:0,b:0,l:0,r:0};[["f","\u2191",2],["l","\u21B6",4],["r","\u21B7",6],["b","\u2193",8]].forEach(([x,b,D])=>{let C=document.createElement("button");C.type="button",C.textContent=b,C.setAttribute("aria-label",{f:"\xCEnainte",b:"\xCEnapoi",l:"\xCEntoarce-te la st\xE2nga",r:"\xCEntoarce-te la dreapta"}[x]),C.style.cssText=`grid-column:${(D-1)%3+1};grid-row:${Math.floor((D-1)/3)+1};width:42px;height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(10,10,28,.78);color:#fff;font:700 20px system-ui;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent`;let V=k=>{k.preventDefault(),PA[x]=1,gA&&gA.auto&&(gA.auto=null,hn()),se()},G=()=>{PA[x]=0};C.addEventListener("pointerdown",V),C.addEventListener("pointerup",G),C.addEventListener("pointerleave",G),C.addEventListener("pointercancel",G),at.appendChild(C)});let ft={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},Wt=()=>{let x=document.activeElement;return x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable)},It=(x,b)=>{if(x.key==="Shift"&&(PA.run=b),!gA||!Zn||!ki||Wt())return;let D=ft[x.code];D&&(PA[D]=b,b&&(x.preventDefault(),gA.auto&&(gA.auto=null,hn()),se()))};addEventListener("keydown",x=>It(x,1)),addEventListener("keyup",x=>It(x,0));function xt(x){In=!!x,at.style.display=In&&Zn?"grid":"none",In||(PA.f=PA.b=PA.l=PA.r=0)}function ne(x){x&&(a.parentElement!==x&&x.appendChild(a),at.parentElement!==x&&(getComputedStyle(x).position==="static"&&(x.style.position="relative"),x.appendChild(at)),GA.disconnect(),GA.observe(x),et.disconnect(),et.observe(a),wA())}ne(n);let FA=A.night===!1?17:23,he=!1,ot=1;function ye(){let x=d_(FA);ot=x.night,c.color.copy(x.hemiS),c.groundColor.copy(x.hemiG),c.intensity=x.hemi,h.intensity=x.sun,h.color.copy(x.sunC);let b=gi.degToRad(x.az),D=gi.degToRad(Math.max(x.el,5));h.position.set(Math.sin(b)*Math.cos(D)*3200,Math.sin(D)*3200,-Math.cos(b)*Math.cos(D)*3200);let C=!_e,V=Zt("#62d8ff");gA&&(x.tint.lerp(Zt("#ffffff"),.5),c.intensity*=1.45,x.glow+=.08),_.color.copy(C?V.clone().lerp(x.tint,.3):x.tint),g.color.copy(C?Zt("#7fe6ff"):x.tint.clone().lerp(Zt("#ffffff"),.45));let G=C?null:p.image?p:null;g.map!==G&&(g.map=G,g.emissiveMap=G,g.needsUpdate=!0);let k=C?.35:x.glow;_.emissive.setRGB(k*.55,k*.5,k*.78),C?g.emissive.setRGB(.05,.22,.3):g.emissive.setRGB(k*.45,k*.42,k*.62),fA.color.set(C?8382975:16777215),fA.emissive.setRGB(C?.05:.025*ot,C?.2:.06*ot,C?.28:.03*ot),XA.uniforms.night.value=ot,t.shadowMap.needsUpdate=!0,HA.opacity=C?0:Ae(ot*1.1,0,1),HA.size=gA?2.4:5.5,HA.map||(HA.map=P,HA.needsUpdate=!0),[H,nA].forEach(K=>K.emissive.setScalar(.14*ot)),u.forEach(K=>{K.intensity=ot*2.2}),xe.stP&&(xe.stP.emissiveIntensity=ot*.9),y.forEach(K=>{let $=ot>.35;if(K.night===$)return;K.night=$;let tA=K.pts.geometry.attributes.color,aA=K.pts.material;tA.array.set($?K.cn:K.cd),tA.needsUpdate=!0,aA.blending=$?Ni:di,aA.size=$?9.5:6,aA.opacity=$?1:.85,aA.needsUpdate=!0}),Te=3}let Ht=new lt(new Ii(40,47,56),new Me({color:16777215,transparent:!0,opacity:.95,side:ae,depthWrite:!1,toneMapped:!1}));Ht.rotation.x=-Math.PI/2,Ht.position.y=2.5,Ht.visible=!1,v.add(Ht);let Ne=null;function He(x){if(!x)return null;if(x.startsWith("f:")){let D=x==="f:you"?it.you:(it.friends||[]).find(C=>"f:"+C.id===x);return D?{id:x,x:D.x,y:D.y,k:"f",n:D.n}:null}let b=Vt.get(x);return b?b.p:null}let cn=new Map,_t=x=>{if(!it.you||!x)return 0;let b=x.id+"@"+Math.round(it.you.x)+","+Math.round(it.you.y);if(cn.has(b))return cn.get(b);let D=sh(x),C=Nf(it.you.x,it.you.y,D.x,D.y),V=0;if(C)for(let k=1;k<C.length;k++)V+=Math.hypot(C[k][0]-C[k-1][0],C[k][1]-C[k-1][1]);else V=Math.hypot(x.x-it.you.x,x.y-it.you.y)*1.3;let G=Math.max(1,Math.round(V/s));return cn.set(b,G),G};function ie(x){let b=He(x);return!b||b.k==="f"?null:Object.assign({street:In,kind:b.k},b.inf||{},{street:In,min:_t(b)})}function Kt(){if(A.onSelect)try{A.onSelect(Ne,ie(Ne))}catch{}}function bt(x){Ne=x||null,se(),Vt.forEach(D=>{D.p.k!=="stage"&&(D.lab.visible=D.p.id===Ne)});let b=He(Ne);b?(Ht.visible=!0,Ht.position.set(yt(b.x),(b.k==="stage"||b.k==="zone"?0:N(b.x,b.y))+2.5,vt(b.y)),Ht.scale.setScalar(b.k==="stage"?3.4:b.k==="zone"?2.6:b.k==="xstage"?2:b.k==="f"?.8:1.2)):Ht.visible=!1,Kt()}function $t(x){_e=x!=="holo",R.visible=!_e,M.material.color.set(_e?718602:5560063),ye()}let ue=new Rt,Pe={};{let x=new jt({color:718602}),b=new jt({color:2831958}),D=new jt({color:15713180}),C=new jt({color:15921906}),V=new jt({color:1842212}),G=(hA,cA,RA,kA,YA,zA)=>{let nt=new lt(cA,RA);return nt.position.set(kA,YA,zA),nt.castShadow=!0,hA.add(nt),nt},k=new Rt;ue.add(k);let K=hA=>{let cA=new Rt;return cA.position.set(hA*.5,3.55,0),k.add(cA),G(cA,new Ri(.42,2.5,3,8),b,0,-1.65,0),G(cA,new $e(.6,.4,1.05),C,0,-3.35,.18),cA},$=hA=>{let cA=new Rt;return cA.position.set(hA*1.12,5.75,0),k.add(cA),G(cA,new Ri(.3,1.7,3,8),x,0,-1,0),G(cA,new ke(.3,10,8),D,0,-2.15,0),cA};Pe.legL=K(-1),Pe.legR=K(1),Pe.armL=$(-1),Pe.armR=$(1);let tA=G(k,new Ri(.92,1.55,4,12),x,0,4.85,0);tA.scale.z=.68,G(k,new Ie(.28,.32,.4,10),D,0,6.25,0),G(k,new ke(.76,18,14),D,0,6.95,0);let aA=G(k,new ke(.8,18,10,0,Math.PI*2,0,Math.PI/2),V,0,7,-.05);aA.rotation.x=-.25,G(k,new Ie(.84,.84,.32,18),x,0,7.48,0),G(k,new $e(1.25,.07,.75),x,0,7.36,.72),G(k,new $e(1.3,1.5,.55),V,0,5,-.82);let Q=new lt(new hr(1.7,20),new Me({color:0,transparent:!0,opacity:.35,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.y=.25,ue.add(Q),Pe.body=k,Pe.shirt=x,ue.visible=!1,kt.add(ue)}let gA=null,Zn=r,xl=32;function yl(x,b,D){let C=tt(x,b);hn(),gA={x:yt(C[0]),z:vt(C[1]),yaw:D,camYaw:0,camPitch:.2,camDist:30,auto:null,phase:0,spd:0,cam:null};let V=it.you&&it.you.c||"#0AF70A";Pe.shirt.color.set(V),Pe.shirt.emissive.set(V).multiplyScalar(.28),ue.visible=!0,ee=null,qt=null,NA=!1,gt.enabled=!1,xt(!0),Ee(),o.near=1.5,o.updateProjectionMatrix(),ye()}function vl(){gA&&(gA=null,ue.visible=!1,gt.enabled=Zn,xt(!1),Ee(),o.near=4,o.updateProjectionMatrix(),ye())}let Ml=()=>[gA.x+be/2,gA.z+Le/2];function oh(x){if(!gA)return!1;let b=He(x);if(!b)return!1;let D=sh(b),C=D.door?[D.x,D.y]:tt(b.x,b.y),[V,G]=Ml(),k=lh({x:V,y:G},{x:C[0],y:C[1]});return ch(k),gA.goal={id:x,gx:C[0],gy:C[1],fx:b.x,fy:b.y},se(),!0}let De=null,Uf=g_();function Of(x,b,D,C){let{w:V,s:G,cell:k}=Tt,K=x/G|0,$=b/G|0,tA=D/G|0,aA=C/G|0,Q=Math.abs(tA-K),hA=-Math.abs(aA-$),cA=K<tA?1:-1,RA=$<aA?1:-1,kA=Q+hA;for(let YA=0;YA<4e3;YA++){if(!k[$*V+K])return!1;if(K===tA&&$===aA)return!0;let zA=2*kA,nt=zA>=hA,St=zA<=Q;if(nt&&St&&(!k[$*V+K+cA]||!k[($+RA)*V+K]))return!1;nt&&(kA+=hA,K+=cA),St&&(kA+=Q,$+=RA)}return!1}let Jn=(x,b)=>new B(yt(x),3,vt(b));function lh(x,b){let D=Nf(x.x,x.y,b.x,b.y);if(!D||D.length<2)return new kn(Jn(x.x,x.y),Jn(b.x,b.y));let C=[D[0]],V=0;for(;V<D.length-1;){let K=V+1;for(;K+1<D.length&&Of(D[V][0],D[V][1],D[K+1][0],D[K+1][1]);)K++;C.push(D[K]),V=K}let G=K=>{let $=new dr,tA=Jn(C[0][0],C[0][1]);for(let aA=1;aA<C.length;aA++){let Q=Jn(C[aA][0],C[aA][1]);if(K&&aA<C.length-1){let hA=Jn(C[aA-1][0],C[aA-1][1]),cA=Jn(C[aA+1][0],C[aA+1][1]),RA=Math.min(14,hA.distanceTo(Q)/2.5,Q.distanceTo(cA)/2.5),kA=Q.clone().add(hA.clone().sub(Q).setLength(RA)),YA=Q.clone().add(cA.clone().sub(Q).setLength(RA));tA.distanceTo(kA)>.5&&$.add(new kn(tA,kA)),$.add(new Ms(kA,Q,YA)),tA=YA}else tA.distanceTo(Q)>.5&&$.add(new kn(tA,Q)),tA=Q}return $.curves.length||$.add(new kn(Jn(C[0][0],C[0][1]),Jn(C[0][0]+1,C[0][1]))),$},k=G(!0);for(let K=0;K<=80;K++){let $=k.getPointAt(K/80);if(!Is($.x+be/2,$.z+Le/2)){k=G(!1);break}}return k}function hn(){De&&(kt.remove(De),De.geometry.dispose(),De=null)}function ch(x){hn();let b=Math.max(24,Math.ceil(x.getLength()/6)),D=[],C=[],V=[],G=0,k=null;for(let $=0;$<=b;$++){let tA=$/b,aA=x.getPointAt(tA),Q=x.getTangentAt(tA);Q.y=0,Q.normalize(),k&&(G+=aA.distanceTo(k)),k=aA;let hA=-Q.z*7,cA=Q.x*7;if(D.push(aA.x+hA,3.2,aA.z+cA,aA.x-hA,3.2,aA.z-cA),C.push(0,G/16,1,G/16),$<b){let RA=$*2;V.push(RA,RA+1,RA+2,RA+1,RA+3,RA+2)}}let K=new Bt;K.setAttribute("position",new JA(D,3)),K.setAttribute("uv",new JA(C,2)),K.setIndex(V),De=new lt(K,new Me({map:Uf,transparent:!0,depthWrite:!1,toneMapped:!1,side:ae,polygonOffset:!0,polygonOffsetFactor:-2})),De.renderOrder=5,De.userData.c=x,kt.add(De)}let Yr=new Tr,qr=new TA,Kn=null,wl=0,Ff=x=>{for(;x;){if(!x.visible)return!1;x=x.parent}return!0},hh=x=>{let b=a.getBoundingClientRect();qr.set((x.clientX-b.left)/b.width*2-1,-((x.clientY-b.top)/b.height)*2+1),Yr.setFromCamera(qr,o);let D=Yr.intersectObjects(Pt,!1).find(C=>Ff(C.object));return D?D.object.userData.id:null},Zr=null,x_=x=>{let b=a.getBoundingClientRect();qr.set((x.clientX-b.left)/b.width*2-1,-((x.clientY-b.top)/b.height)*2+1),Yr.setFromCamera(qr,o);let D=new B;return Yr.ray.intersectPlane(new Oe(new B(0,1,0),0),D)?[D.x+be/2,D.z+Le/2]:null};a.addEventListener("pointerdown",x=>{if(Kn=[x.clientX,x.clientY],Zr=[x.clientX,x.clientY],!Xr&&(Xr=!0,A.onTouch))try{A.onTouch()}catch{}se()}),a.addEventListener("pointermove",x=>{if(!gA||!Kn||!Zn)return;let b=x.clientX-Zr[0],D=x.clientY-Zr[1];Zr=[x.clientX,x.clientY],gA.camYaw-=b*.006,gA.camPitch=Ae(gA.camPitch+D*.004,.06,1.15),se()}),a.addEventListener("pointerup",x=>{if(!Kn||!Zn){Kn=null;return}let b=Math.hypot(x.clientX-Kn[0],x.clientY-Kn[1]);if(Kn=null,b>6||!gA&&!gt.enabled)return;let D=performance.now(),C=hh(x);if(!C&&D-wl<320){wl=0,bt(null),xi.aerial();return}if(wl=D,gA){C&&!C.startsWith("f:")&&(bt(C),oh(C),Kt());return}C&&(bt(C),xi.fly(C))}),a.addEventListener("wheel",x=>{gA&&(gA.camDist=Ae(gA.camDist*(1+x.deltaY*.0012),14,110),x.preventDefault(),se())},{passive:!1});let uh=0;a.addEventListener("pointermove",x=>{if(!gt.enabled||x.pointerType!=="mouse"||Kn)return;let b=performance.now();b-uh<90||(uh=b,a.style.cursor=hh(x)?"pointer":"grab")}),gt.addEventListener("start",()=>{ee=null,qt=null,NA=!1,A.onMode&&!In&&A.onMode("manual"),se()}),gt.addEventListener("change",()=>{Te=2}),a.addEventListener("wheel",()=>se(),{passive:!0});function se(){Cn=!1,Te=Math.max(Te,2)}let fh=performance.now(),y_=new B,v_=new B(0,1,0),M_=new B(0,95,0),w_=new B(0,22,0);t.setAnimationLoop(x=>{let b=Math.min(.05,(x-fh)/1e3);if(fh=x,Cn||!ki||!a.isConnected)return;let D=!1;if(qt){let Q=Ae((x-qt.t0)/qt.ms,0,1),hA=c_(Q);if(o.position.lerpVectors(qt.fp,qt.tp,hA),gt.target.lerpVectors(qt.ft,qt.tt,hA),D=!0,Q>=1){let cA=qt.done;qt=null,cA&&cA()}}else if(ee){let Q=o.position.clone().sub(gt.target),hA=1-Math.exp(-b*1.8);An.setFromVector3(Q),An.theta+=ee.spd*.22*b,An.phi=Vr(An.phi,ee.po,hA),An.radius=Vr(An.radius,qn()*ee.d,hA),gt.target.lerp(zi,hA),o.position.copy(new B().setFromSpherical(An).add(gt.target)),D=!0}if(gA){let Q=gA.x,hA=gA.z;if(gA.auto){let Ot=gA.auto;Ot.s=Math.min(Ot.len,Ot.s+xl*1.25*b);let Mn=Ot.s/Ot.len,fn=Ot.c.getPointAt(Mn),$n=Ot.c.getPointAt(Math.min(1,Mn+6/Ot.len));if(gA.x=fn.x,gA.z=fn.z,Math.hypot($n.x-fn.x,$n.z-fn.z)>.2&&(gA.yaw=h_(gA.yaw,Math.atan2($n.x-fn.x,$n.z-fn.z),1-Math.exp(-b*10))),De&&(De.material.map.offset.y-=b*1.6),Ot.s>=Ot.len){if(gA.auto=null,hn(),Ot.face){let[bl,Sl]=Ml();gA.yaw=Math.atan2(Ot.face[0]-bl,Ot.face[1]-Sl)}A.onMode&&A.onMode("street"),Ot.after&&Ot.after()}}else if(PA.f||PA.b||PA.l||PA.r){gA.yaw+=(PA.l-PA.r)*2.3*b;let Ot=(PA.f-PA.b*.6)*xl*(PA.run?1.8:1)*b,Mn=gA.x+Math.sin(gA.yaw)*Ot,fn=gA.z+Math.cos(gA.yaw)*Ot,$n=(bl,Sl)=>Is(bl+be/2,Sl+Le/2);$n(Mn,fn)?(gA.x=Mn,gA.z=fn):$n(Mn,gA.z)?gA.x=Mn:$n(gA.x,fn)&&(gA.z=fn)}if(De&&!gA.auto&&(De.material.map.offset.y-=b*1.2),gA.goal){let[Ot,Mn]=Ml();Math.hypot(Ot-gA.goal.gx,Mn-gA.goal.gy)<16&&(hn(),gA.yaw=Math.atan2(gA.goal.fx-Ot,gA.goal.fy-Mn),gA.goal=null,A.onMode&&A.onMode("focus"),Kt())}let cA=Math.hypot(gA.x-Q,gA.z-hA)/Math.max(b,.001);gA.spd=Vr(gA.spd,cA,1-Math.exp(-b*10));let RA=Ae(gA.spd/xl,0,1.3);gA.phase+=b*(4+gA.spd*.28);let kA=Math.sin(gA.phase)*RA;Pe.legL.rotation.x=kA*.75,Pe.legR.rotation.x=-kA*.75,Pe.armL.rotation.x=-kA*.6,Pe.armR.rotation.x=kA*.6,Pe.body.position.y=Math.abs(Math.cos(gA.phase))*.22*RA,ue.position.set(gA.x,0,gA.z),ue.rotation.y=gA.yaw;let YA=gA.yaw+gA.camYaw,zA=Math.sin(YA),nt=Math.cos(YA),St=Math.cos(gA.camPitch),un=Math.sin(gA.camPitch),yi=gA.camDist,vi=0;for(let Ot=3;Ot<=yi+4;Ot+=2)vi=Math.max(vi,N(gA.x-zA*Ot*St+be/2,gA.z-nt*Ot*St+Le/2));let Vi=Math.max(6+yi*un,vi+5),zf=new B(gA.x-zA*yi*St,Vi,gA.z-nt*yi*St),Gf=new B(gA.x+zA*26,9+Math.max(0,Vi-12)*.25,gA.z+nt*26);gA.cam||(gA.cam={p:o.position.clone(),t:gt.target.clone()});let dh=1-Math.exp(-b*7);gA.cam.p.lerp(zf,dh),gA.cam.t.lerp(Gf,dh),o.position.copy(gA.cam.p),gt.target.copy(gA.cam.t),o.lookAt(gA.cam.t),D=!0}else De&&(De.material.map.offset.y-=b*1.2,D=!0);gA||gt.update();let C=x;Nt.forEach(Q=>{At(Q,C),Q.m.beams.children.forEach((hA,cA)=>{hA.children[0].material.opacity=ot*(.12+.06*Math.sin(C*.002+cA)),hA.rotation.z=Math.sin(C*7e-4+hA.userData.ph)*.5,hA.rotation.x=-.3+Math.cos(C*6e-4+hA.userData.ph)*.28})}),Nt.length&&(D=!0),XA.uniforms.t.value=C/1e3;let V=.5+.5*Math.sin(C*.003);VA.forEach(Q=>{Q&&(Q.g.visible=Jt&&Q.on>0,Q.fillM.opacity=.08+.07*V,Q.wire.material.opacity=.2+.18*V)});let G=o.position,k=G.y>700,K=G.y<230;dA.forEach(Q=>{let hA=Math.hypot(Q.lab.position.x-G.x,Q.lab.position.z-G.z);Q.lab.visible=Jt&&Q.live&&(Q.c.id===Ne||hA<(K?520:1250))}),rA.value=C/1e3,y.forEach(Q=>{Q.shown!==Q.want&&(Q.shown=Math.round(Vr(Q.shown,Q.want,.12)),Math.abs(Q.shown-Q.want)<3&&(Q.shown=Q.want),D=!0),Q.pts.geometry.setDrawRange(0,Jt&&!K?Q.shown:0);let hA=Jt&&!k?Math.min(Q.ppl.n,Q.shown):0;Q.ppl.b.count=Q.ppl.h.count=hA}),UA.visible=QA.visible=Jt,Ht.visible&&(Ht.material.opacity=.55+.4*V);let $=o.position,tA=$.y<260;DA.children.forEach(Q=>{if(Q.isSprite){let hA=Math.hypot(Q.position.x-$.x,Q.position.z-$.z),cA=tA?Ae(hA/700,.3,1):1,RA=Q.userData.size;Q.scale.set(RA*cA,RA*cA,1),Q.position.y=(Q.userData.base||0)+22+RA*cA*.5,Q.material.opacity=tA?Ae((hA-40)/120,0,1):1}}),Rn.forEach(Q=>{let hA=Math.hypot(Q.g.position.x-$.x,Q.g.position.z-$.z);Q.g.scale.setScalar(gA?.16:tA&&hA<360?.4:1)}),VA.forEach(Q=>{if(!Q)return;let hA=Q.g.children[0].geometry.parameters.radius;Math.hypot(Q.g.position.x-$.x,Q.g.position.z-$.z)<hA*1.08&&$.y<hA&&(Q.fillM.opacity=.025,Q.wire.material.opacity=.06)});let aA=Rn.get("f:you");if(aA&&aA.g.userData.ring){let Q=1+.35*V;aA.g.userData.ring.scale.set(Q,Q,Q)}(D||Te>0)&&(t.render(l,o),Te>0&&Te--)});let Jr=()=>{ee=null,vl()},xi={fail:!1,twin(x){Jt=!!x,WA.visible=dt.visible=Mt.visible=Jt,se()},update(x){if(!x)return;it=x;let b=(x.pois||[]).map(D=>D.id+":"+D.k).join(",");b!==Xe&&(Xe=b,qA()),(x.pois||[]).forEach(D=>{let C=Vt.get(D.id);C&&(C.p=D)}),Ee(),Te=Math.max(Te,1),t.shadowMap.needsUpdate=!0},twinData(x){te=x,_l()},hour(x){x!=null&&(FA=x,he=!0,ye())},night(x){he||(FA=x?23:17,ye())},mode:$t,select:bt,fly(x){if(x==="360")return bt(null),xt(!1),hn(),Jr(),Ee(),xi.cine({az:X(),po:1.02,d:.72,spd:.24}),!0;let b=He(x);if(!b)return!1;se(),Jr(),xt(!1),Ee(),NA=!1,A.onMode&&A.onMode("fly"),Ne!==x&&bt(x);let D=b.k==="stage"?900:b.k==="zone"?760:b.k==="xstage"?620:b.k==="f"?430:520;return O(new B(yt(b.x),b.k==="stage"?60:18,vt(b.y)),X(),.98,D,1300,()=>{A.onMode&&A.onMode("focus")}),Kt(),!0},aerial(){return se(),Jr(),xt(!1),hn(),Ee(),NA=!0,A.onMode&&A.onMode("view"),O(zi.clone(),Z.az,Z.po,qn()*.7,1200),Kt(),!0},front(x){let b=He(x||Ne);if(!b)return!1;se(),ee=null;let D=b.x,C=b.y,V=Vt.get(b.id);if(V&&V.m){let k=V.m.g.rotation.y,K=b.id==="S1"?230:170;D=b.x+Math.sin(k)*K,C=b.y+Math.cos(k)*K}else if(b.door)D=b.door[0],C=b.door[1];else{let k=null,K=-1;for(let $ of[22,30,38,48,60])for(let tA=0;tA<24;tA++){let aA=tA/24*Math.PI*2,Q=b.x+Math.cos(aA)*$,hA=b.y+Math.sin(aA)*$;if(!Is(Q,hA))continue;let cA=0;for(let RA=6;RA<=60;RA+=6)for(let kA of[-8,0,8]){let YA=Q+Math.cos(aA)*RA-Math.sin(aA)*kA,zA=hA+Math.sin(aA)*RA+Math.cos(aA)*kA;Is(YA,zA)&&N(YA,zA)===0&&cA++}cA-=$*.05,cA>K&&(K=cA,k=[Q,hA])}if(k)D=k[0],C=k[1];else{let $=tt(b.x,b.y);D=$[0],C=$[1]}}let G=tt(D,C);return yl(G[0],G[1],Math.atan2(b.x-G[0],b.y-G[1])),V&&V.m&&(gA.camDist=46),A.onMode&&A.onMode("street"),Kt(),!0},walk(x){let b=x||Ne;if(!b||b==="f:you")return!1;if(!gA){if(!it.you)return!1;yl(it.you.x,it.you.y,0)}if(oh(b),De){let D=De.userData.c;if(D){let C=D.getPointAt(0),V=D.getPointAt(Math.min(1,20/D.getLength()));gA.yaw=Math.atan2(V.x-C.x,V.z-C.z),gA.cam=null}}return A.onMode&&A.onMode("street"),Kt(),!0},stroll(){return it.you?(gA?hn():yl(it.you.x,it.you.y,0),gA&&(gA.goal=null),A.onMode&&A.onMode("street"),Kt(),!0):!1},route(){let x=He(Ne),b=it.you;if(!x||!b)return!1;se(),ee=null,vl(),NA=!1,A.onMode&&A.onMode("route");let D=lh(b,sh(x));ch(D);let C=new sn().setFromPoints(D.getPoints(40)),V=C.getCenter(new B),G=C.getSize(new B);return O(new B(V.x,0,V.z),X(),.82,Ae(Math.max(G.x,G.z)*1.9,560,qn()),1300),!0},cine(x){var b,D,C,V;if(!x||e){ee=null;return}vl(),hn(),Ee(),ee={az:(b=x.az)!=null?b:.6,po:(D=x.po)!=null?D:1.1,d:(C=x.d)!=null?C:.7,spd:(V=x.spd)!=null?V:.2},NA=!0,O(zi.clone(),ee.az,ee.po,qn()*ee.d,1600),A.onMode&&A.onMode("tour"),se()},attach(x,b){ne(x),Zn=!!b,gt.enabled=Zn&&!gA,!b&&(gA||!ee)&&(Jr(),hn(),Ee(),xi.cine(Lf)),at.style.display=In&&Zn?"grid":"none",se()},shift(x,b){_i=x||0,Ns=b||0,EA(),Te=3},pause(){Cn=!0}};return/[?&]nq3ddebug\b/.test(location.search)&&(window.__nq3d={api:xi,camera:o,ctl:gt,scene:l,renderer:t,q:()=>({n:UA.count,cols:[...dA.values()].map(x=>[x.c.id,x.slots.length,x.live,x.hi])})}),ye(),wA(),o.position.copy(w(zi,Z.az,Z.po,qn()*.7)),gt.target.copy(zi),o.lookAt(zi),r||xi.cine(Lf),bt(null),xi}window.NQHolo={create:__};})();
