/*! NoQueue 3D, written at Hackstage on 13 Dec 2026. Uses three.js r187 (MIT License, Copyright 2010-2025 three.js authors, https://threejs.org) */
(()=>{var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},su=0,oc=1,ru=2;var Ri=1,au=2,Ss=3,oi=0,Le=1,ie=2,Ci=0,li=1,Ii=2,lc=3,cc=4,ou=5;var Bi=100,lu=101,cu=102,hu=103,uu=104,fu=200,du=201,pu=202,mu=203,hc=204,uc=205,gu=206,_u=207,xu=208,yu=209,vu=210,Mu=211,wu=212,bu=213,Su=214,Ia=0,Ba=1,La=2,os=3,Na=4,Ha=5,Ua=6,Oa=7,yo=0,Eu=1,Tu=2,bn=0,fc=1,dc=2,pc=3,Pr=4,mc=5,gc=6,_c=7;var xc=300,Li=301,Es=302,vo=303,Mo=304,ls=1e3,Mn=1001,Fa=1002,fe=1003,Pu=1004;var Dr=1005;var Be=1006,wo=1007;var zn=1008;var Oe=1009,yc=1010,vc=1011,Ts=1012,bo=1013,fn=1014,An=1015,dn=1016,So=1017,Eo=1018,Ni=1020,Mc=35902,wc=35899,bc=1021,Sc=1022,pn=1023,Nn=1026,Gn=1027,To=1028,Po=1029,ci=1030,Do=1031;var Ro=1033,Rr=33776,Cr=33777,Ir=33778,Br=33779,Co=35840,Io=35841,Bo=35842,Lo=35843,No=36196,Ho=37492,Uo=37496,Oo=37488,Fo=37489,Lr=37490,zo=37491,Go=37808,ko=37809,Vo=37810,Wo=37811,Xo=37812,Yo=37813,qo=37814,Zo=37815,Jo=37816,Ko=37817,$o=37818,Qo=37819,jo=37820,Al=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,Nr=36285,rl=36286;var Js=2300,za=2301,Da=2302,Kl=2303,$l=2400,Ql=2401,jl=2402;var Du=3200;var Hr=0,Ru=1,kn="",ue="srgb",Ks="srgb-linear",$s="linear",Ct="srgb";var Ra=7680;var Cu=519,Iu=512,Bu=513,Lu=514,Ec=515,Nu=516,Hu=517,Tc=518,Pc=519,Dc=35044;var Rc="300 es",Ze=2e3,cs=2001;function kf(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function Vf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uu(){let n=hs("canvas");return n.style.display="block",n}var fh={},us=null;function Qs(...n){let A="THREE."+n.shift();us?us("log",A,...n):console.log(A,...n)}function Ou(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $A(...n){n=Ou(n);let A="THREE."+n.shift();if(us)us("warn",A,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(A)):console.warn(A,...n)}}function At(...n){n=Ou(n);let A="THREE."+n.shift();if(us)us("error",A,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(A)):console.error(A,...n)}}function Xs(...n){let A=n.join(" ");A in fh||(fh[A]=!0,$A(...n))}function Fu(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}var zu={[Ia]:Ia,[La]:Ua,[Na]:Na,[os]:Ha,[Ba]:Ba,[Ua]:La,[Oa]:Oa,[Ha]:os},hn=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){let e=this._listeners;return e===void 0?!1:e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){let e=this._listeners;if(e===void 0)return;let i=e[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){let t=this._listeners;if(t===void 0)return;let e=t[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,rs=Math.PI/180,fs=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]+"-"+Se[A&255]+Se[A>>8&255]+"-"+Se[A>>16&15|64]+Se[A>>24&255]+"-"+Se[t&63|128]+Se[t>>8&255]+"-"+Se[t>>16&255]+Se[t>>24&255]+Se[e&255]+Se[e>>8&255]+Se[e>>16&255]+Se[e>>24&255]).toLowerCase()}function ht(n,A,t){return Math.max(A,Math.min(t,n))}function Cc(n,A){return(n%A+A)%A}function Wf(n,A,t,e,i){return e+(n-A)*(i-e)/(t-A)}function Xf(n,A,t){return n!==A?(t-n)/(A-n):0}function Ys(n,A,t){return(1-t)*n+t*A}function Yf(n,A,t,e){return Ys(n,A,1-Math.exp(-t*e))}function qf(n,A=1){return A-Math.abs(Cc(n,A*2)-A)}function Zf(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*(3-2*n))}function Jf(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*n*(n*(n*6-15)+10))}function Kf(n,A){return n+Math.floor(Math.random()*(A-n+1))}function $f(n,A){return n+Math.random()*(A-n)}function Qf(n){return n*(.5-Math.random())}function jf(n){n!==void 0&&(dh=n);let A=dh+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ad(n){return n*rs}function td(n){return n*fs}function ed(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ic(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function id(n,A,t,e,i){let s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),o=s((A+e)/2),c=r((A+e)/2),h=s((A-e)/2),u=r((A-e)/2),f=s((e-A)/2),m=r((e-A)/2);switch(i){case"XYX":n.set(a*c,l*h,l*u,a*o);break;case"YZY":n.set(l*u,a*c,l*h,a*o);break;case"ZXZ":n.set(l*h,l*u,a*c,a*o);break;case"XZX":n.set(a*c,l*m,l*f,a*o);break;case"YXY":n.set(l*f,a*c,l*m,a*o);break;case"ZYZ":n.set(l*m,l*f,a*c,a*o);break;default:$A("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function al(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(n,A){if(A.constructor===Float32Array)return n;let t=al(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Lc(n,A){if(A.constructor===Float32Array)return n;let t=al(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ui={DEG2RAD:rs,RAD2DEG:fs,generateUUID:hi,clamp:ht,euclideanModulo:Cc,mapLinear:Wf,inverseLerp:Xf,lerp:Ys,damp:Yf,pingpong:qf,smoothstep:Zf,smootherstep:Jf,randInt:Kf,randFloat:$f,randFloatSpread:Qf,seededRandom:jf,degToRad:Ad,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:Ic,setQuaternionFromProperEuler:id,normalize:Lc,denormalize:Bc},zc=class zc{constructor(A=0,t=0){this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=ht(this.x,A.x,t.x),this.y=ht(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=ht(this.x,A,t),this.y=ht(this.y,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ht(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(ht(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,r=this.y-A.y;return this.x=s*e-r*i+A.x,this.y=s*i+r*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zc.prototype.isVector2=!0;var EA=zc,de=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,r,a){let l=e[i+0],o=e[i+1],c=e[i+2],h=e[i+3],u=s[r+0],f=s[r+1],m=s[r+2],y=s[r+3];if(h!==y||l!==u||o!==f||c!==m){let p=l*u+o*f+c*m+h*y;p<0&&(u=-u,f=-f,m=-m,y=-y,p=-p);let d=1-a;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);d=Math.sin(d*_)/S,a=Math.sin(a*_)/S,l=l*d+u*a,o=o*d+f*a,c=c*d+m*a,h=h*d+y*a}else{l=l*d+u*a,o=o*d+f*a,c=c*d+m*a,h=h*d+y*a;let _=1/Math.sqrt(l*l+o*o+c*c+h*h);l*=_,o*=_,c*=_,h*=_}}A[t]=l,A[t+1]=o,A[t+2]=c,A[t+3]=h}static multiplyQuaternionsFlat(A,t,e,i,s,r){let a=e[i],l=e[i+1],o=e[i+2],c=e[i+3],h=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return A[t]=a*m+c*h+l*f-o*u,A[t+1]=l*m+c*u+o*h-a*f,A[t+2]=o*m+c*f+a*u-l*h,A[t+3]=c*m-a*h-l*u-o*f,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,l=Math.sin,o=a(e/2),c=a(i/2),h=a(s/2),u=l(e/2),f=l(i/2),m=l(s/2);switch(r){case"XYZ":this._x=u*c*h+o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h-u*f*m;break;case"YXZ":this._x=u*c*h+o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h+u*f*m;break;case"ZXY":this._x=u*c*h-o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h-u*f*m;break;case"ZYX":this._x=u*c*h-o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h+u*f*m;break;case"YZX":this._x=u*c*h+o*f*m,this._y=o*f*h+u*c*m,this._z=o*c*m-u*f*h,this._w=o*c*h-u*f*m;break;case"XZY":this._x=u*c*h-o*f*m,this._y=o*f*h-u*c*m,this._z=o*c*m+u*f*h,this._w=o*c*h+u*f*m;break;default:$A("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10],u=e+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-o)*f,this._z=(r-i)*f}else if(e>a&&e>h){let f=2*Math.sqrt(1+e-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+o)/f}else if(a>h){let f=2*Math.sqrt(1+a-e-h);this._w=(s-o)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-e-a);this._w=(r-i)/f,this._x=(s+o)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<1e-8?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ht(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=t._x,l=t._y,o=t._z,c=t._w;return this._x=e*c+r*a+i*o-s*l,this._y=i*c+r*l+s*a-e*o,this._z=s*c+r*o+e*l-i*a,this._w=r*c-e*a-i*l-s*o,this._onChangeCallback(),this}slerp(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=this.dot(A);a<0&&(e=-e,i=-i,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){let o=Math.acos(a),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+e*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+e*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gc=class Gc{constructor(A=0,t=0,e=0){this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(ph.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(ph.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,r=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*r,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,r=A.y,a=A.z,l=A.w,o=2*(r*i-a*e),c=2*(a*t-s*i),h=2*(s*e-r*t);return this.x=t+l*o+r*h-a*c,this.y=e+l*c+a*o-s*h,this.z=i+l*h+s*c-r*o,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=ht(this.x,A.x,t.x),this.y=ht(this.y,A.y,t.y),this.z=ht(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=ht(this.x,A,t),this.y=ht(this.y,A,t),this.z=ht(this.z,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ht(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*r-e*l,this.z=e*a-i*r,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return bl.copy(this).projectOnVector(A),this.sub(bl)}reflect(A){return this.sub(bl.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(ht(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gc.prototype.isVector3=!0;var L=Gc,bl=new L,ph=new de,kc=class kc{constructor(A,t,e,i,s,r,a,l,o){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,l,o)}set(A,t,e,i,s,r,a,l,o){let c=this.elements;return c[0]=A,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=e,c[7]=r,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[3],l=e[6],o=e[1],c=e[4],h=e[7],u=e[2],f=e[5],m=e[8],y=i[0],p=i[3],d=i[6],_=i[1],S=i[4],M=i[7],P=i[2],T=i[5],g=i[8];return s[0]=r*y+a*_+l*P,s[3]=r*p+a*S+l*T,s[6]=r*d+a*M+l*g,s[1]=o*y+c*_+h*P,s[4]=o*p+c*S+h*T,s[7]=o*d+c*M+h*g,s[2]=u*y+f*_+m*P,s[5]=u*p+f*S+m*T,s[8]=u*d+f*M+m*g,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8];return t*r*c-t*a*o-e*s*c+e*a*l+i*s*o-i*r*l}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8],h=c*r-a*o,u=a*l-c*s,f=o*s-r*l,m=t*h+e*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return A[0]=h*y,A[1]=(i*o-c*e)*y,A[2]=(a*e-i*r)*y,A[3]=u*y,A[4]=(c*t-i*l)*y,A[5]=(i*s-a*t)*y,A[6]=f*y,A[7]=(e*l-o*t)*y,A[8]=(r*t-e*s)*y,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(e*l,e*o,-e*(l*r+o*a)+r+A,-i*o,i*l,-i*(-o*r+l*a)+a+t,0,0,1),this}scale(A,t){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(A,t)),this}rotate(A){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-A)),this}translate(A,t){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var rt=kc,Sl=new rt,mh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let n={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ct&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ct&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?$s:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],e=[.3127,.329];return n.define({[Ks]:{primaries:A,whitePoint:e,transfer:$s,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:A,whitePoint:e,transfer:Ct,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),n}var gt=sd();function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gi,Ga=class{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement=="undefined")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Gi===void 0&&(Gi=hs("canvas")),Gi.width=A.width,Gi.height=A.height;let i=Gi.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),e=Gi}return e.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let t=hs("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ln(t[e]/255)*255):t[e]=Ln(t[e]);return{data:t,width:A.width,height:A.height}}else return $A("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},rd=0,ds=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=hi(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?A.set(t.displayWidth,t.displayHeight,0):t!==null?A.set(t.width||0,t.height||0,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(El(i[r].image)):s.push(El(i[r]))}else s=El(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function El(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($A("Texture: Unable to serialize Texture."),{})}var ad=0,Tl=new L,pe=class n extends hn{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=Mn,i=Mn,s=Be,r=zn,a=pn,l=Oe,o=n.DEFAULT_ANISOTROPY,c=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=hi(),this.name="",this.source=new ds(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new EA(0,0),this.repeat=new EA(1,1),this.center=new EA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let t in A){let e=A[t];if(e===void 0){$A(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$A(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&e&&i.isVector2&&e.isVector2||i&&e&&i.isVector3&&e.isVector3||i&&e&&i.isMatrix3&&e.isMatrix3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==xc)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case ls:A.x=A.x-Math.floor(A.x);break;case Mn:A.x=A.x<0?0:1;break;case Fa:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case ls:A.y=A.y-Math.floor(A.y);break;case Mn:A.y=A.y<0?0:1;break;case Fa:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};pe.DEFAULT_IMAGE=null;pe.DEFAULT_MAPPING=xc;pe.DEFAULT_ANISOTROPY=1;var Vc=class Vc{constructor(A=0,t=0,e=0,i=1){this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*t+r[4]*e+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*e+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*e+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*e+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let t=Math.sqrt(1-A.w*A.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/t,this.y=A.y/t,this.z=A.z/t),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,l=A.elements,o=l[0],c=l[4],h=l[8],u=l[1],f=l[5],m=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+p)<.1&&Math.abs(o+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(o+1)/2,M=(f+1)/2,P=(d+1)/2,T=(c+u)/4,g=(h+y)/4,E=(m+p)/4;return S>M&&S>P?S<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(S),i=T/e,s=g/e):M>P?M<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),e=T/i,s=E/i):P<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),e=g/s,i=E/s),this.set(e,i,s,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-y)*(h-y)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-y)/_,this.z=(u-c)/_,this.w=Math.acos((o+f+d-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=ht(this.x,A.x,t.x),this.y=ht(this.y,A.y,t.y),this.z=ht(this.z,A.z,t.z),this.w=ht(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=ht(this.x,A,t),this.y=ht(this.y,A,t),this.z=ht(this.z,A,t),this.w=ht(this.w,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(ht(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;var Wt=Vc,ka=class extends hn{constructor(A=1,t=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=e.depth,this.scissor=new Wt(0,0,A,t),this.scissorTest=!1,this.viewport=new Wt(0,0,A,t),this.textures=[];let i=e.count;for(let s=0;s<i;s++)this.textures[s]=new pe({width:A,height:t,depth:e.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(A={}){let t={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=t,this.textures[i].image.depth=e,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,e=A.textures.length;t<e;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},A.textures[t].image);this.textures[t].source=new ds(i)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let t=A.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends ka{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},js=class extends pe{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends pe{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var xo=class xo{constructor(A,t,e,i,s,r,a,l,o,c,h,u,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,l,o,c,h,u,f,m,y,p)}set(A,t,e,i,s,r,a,l,o,c,h,u,f,m,y,p){let d=this.elements;return d[0]=A,d[4]=t,d[8]=e,d[12]=i,d[1]=s,d[5]=r,d[9]=a,d[13]=l,d[2]=o,d[6]=c,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return this.determinantAffine()===0?(A.set(1,0,0),t.set(0,1,0),e.set(0,0,1),this):(A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let t=this.elements,e=A.elements,i=1/ki.setFromMatrixColumn(A,0).length(),s=1/ki.setFromMatrixColumn(A,1).length(),r=1/ki.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,r=Math.cos(e),a=Math.sin(e),l=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(A.order==="XYZ"){let u=r*c,f=r*h,m=a*c,y=a*h;t[0]=l*c,t[4]=-l*h,t[8]=o,t[1]=f+m*o,t[5]=u-y*o,t[9]=-a*l,t[2]=y-u*o,t[6]=m+f*o,t[10]=r*l}else if(A.order==="YXZ"){let u=l*c,f=l*h,m=o*c,y=o*h;t[0]=u+y*a,t[4]=m*a-f,t[8]=r*o,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=y+u*a,t[10]=r*l}else if(A.order==="ZXY"){let u=l*c,f=l*h,m=o*c,y=o*h;t[0]=u-y*a,t[4]=-r*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=y-u*a,t[2]=-r*o,t[6]=a,t[10]=r*l}else if(A.order==="ZYX"){let u=r*c,f=r*h,m=a*c,y=a*h;t[0]=l*c,t[4]=m*o-f,t[8]=u*o+y,t[1]=l*h,t[5]=y*o+u,t[9]=f*o-m,t[2]=-o,t[6]=a*l,t[10]=r*l}else if(A.order==="YZX"){let u=r*l,f=r*o,m=a*l,y=a*o;t[0]=l*c,t[4]=y-u*h,t[8]=m*h+f,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-o*c,t[6]=f*h+m,t[10]=u-y*h}else if(A.order==="XZY"){let u=r*l,f=r*o,m=a*l,y=a*o;t[0]=l*c,t[4]=-h,t[8]=o*c,t[1]=u*h+y,t[5]=r*c,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*c,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(od,A,ld)}lookAt(A,t,e){let i=this.elements;return Ge.subVectors(A,t),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Zn.crossVectors(e,Ge),Zn.lengthSq()===0&&(Math.abs(e.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Zn.crossVectors(e,Ge)),Zn.normalize(),Kr.crossVectors(Ge,Zn),i[0]=Zn.x,i[4]=Kr.x,i[8]=Ge.x,i[1]=Zn.y,i[5]=Kr.y,i[9]=Ge.y,i[2]=Zn.z,i[6]=Kr.z,i[10]=Ge.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[4],l=e[8],o=e[12],c=e[1],h=e[5],u=e[9],f=e[13],m=e[2],y=e[6],p=e[10],d=e[14],_=e[3],S=e[7],M=e[11],P=e[15],T=i[0],g=i[4],E=i[8],H=i[12],C=i[1],U=i[5],F=i[9],V=i[13],I=i[2],Z=i[6],tA=i[10],K=i[14],dA=i[3],eA=i[7],hA=i[11],fA=i[15];return s[0]=r*T+a*C+l*I+o*dA,s[4]=r*g+a*U+l*Z+o*eA,s[8]=r*E+a*F+l*tA+o*hA,s[12]=r*H+a*V+l*K+o*fA,s[1]=c*T+h*C+u*I+f*dA,s[5]=c*g+h*U+u*Z+f*eA,s[9]=c*E+h*F+u*tA+f*hA,s[13]=c*H+h*V+u*K+f*fA,s[2]=m*T+y*C+p*I+d*dA,s[6]=m*g+y*U+p*Z+d*eA,s[10]=m*E+y*F+p*tA+d*hA,s[14]=m*H+y*V+p*K+d*fA,s[3]=_*T+S*C+M*I+P*dA,s[7]=_*g+S*U+M*Z+P*eA,s[11]=_*E+S*F+M*tA+P*hA,s[15]=_*H+S*V+M*K+P*fA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],r=A[1],a=A[5],l=A[9],o=A[13],c=A[2],h=A[6],u=A[10],f=A[14],m=A[3],y=A[7],p=A[11],d=A[15],_=l*f-o*u,S=a*f-o*h,M=a*u-l*h,P=r*f-o*c,T=r*u-l*c,g=r*h-a*c;return t*(y*_-p*S+d*M)-e*(m*_-p*P+d*T)+i*(m*S-y*P+d*g)-s*(m*M-y*T+p*g)}determinantAffine(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[1],r=A[5],a=A[9],l=A[2],o=A[6],c=A[10];return t*(r*c-a*o)-e*(s*c-a*l)+i*(s*o-r*l)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],l=A[6],o=A[7],c=A[8],h=A[9],u=A[10],f=A[11],m=A[12],y=A[13],p=A[14],d=A[15],_=t*a-e*r,S=t*l-i*r,M=t*o-s*r,P=e*l-i*a,T=e*o-s*a,g=i*o-s*l,E=c*y-h*m,H=c*p-u*m,C=c*d-f*m,U=h*p-u*y,F=h*d-f*y,V=u*d-f*p,I=_*V-S*F+M*U+P*C-T*H+g*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/I;return A[0]=(a*V-l*F+o*U)*Z,A[1]=(i*F-e*V-s*U)*Z,A[2]=(y*g-p*T+d*P)*Z,A[3]=(u*T-h*g-f*P)*Z,A[4]=(l*C-r*V-o*H)*Z,A[5]=(t*V-i*C+s*H)*Z,A[6]=(p*M-m*g-d*S)*Z,A[7]=(c*g-u*M+f*S)*Z,A[8]=(r*F-a*C+o*E)*Z,A[9]=(e*C-t*F-s*E)*Z,A[10]=(m*T-y*M+d*_)*Z,A[11]=(h*M-c*T-f*_)*Z,A[12]=(a*H-r*U-l*E)*Z,A[13]=(t*U-e*H+i*E)*Z,A[14]=(y*S-m*P-p*_)*Z,A[15]=(c*P-h*S+u*_)*Z,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,r=A.x,a=A.y,l=A.z,o=s*r,c=s*a;return this.set(o*r+e,o*a-i*l,o*l+i*a,0,o*a+i*l,c*a+e,c*l-i*r,0,o*l-i*a,c*l+i*r,s*l*l+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,r){return this.set(1,e,s,0,A,1,r,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,o=s+s,c=r+r,h=a+a,u=s*o,f=s*c,m=s*h,y=r*c,p=r*h,d=a*h,_=l*o,S=l*c,M=l*h,P=e.x,T=e.y,g=e.z;return i[0]=(1-(y+d))*P,i[1]=(f+M)*P,i[2]=(m-S)*P,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+d))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(m+S)*g,i[9]=(p-_)*g,i[10]=(1-(u+y))*g,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let s=this.determinantAffine();if(s===0)return e.set(1,1,1),t.identity(),this;let r=ki.set(i[0],i[1],i[2]).length(),a=ki.set(i[4],i[5],i[6]).length(),l=ki.set(i[8],i[9],i[10]).length();s<0&&(r=-r),on.copy(this);let o=1/r,c=1/a,h=1/l;return on.elements[0]*=o,on.elements[1]*=o,on.elements[2]*=o,on.elements[4]*=c,on.elements[5]*=c,on.elements[6]*=c,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),e.x=r,e.y=a,e.z=l,this}makePerspective(A,t,e,i,s,r,a=Ze,l=!1){let o=this.elements,c=2*s/(t-A),h=2*s/(e-i),u=(t+A)/(t-A),f=(e+i)/(e-i),m,y;if(l)m=s/(r-s),y=r*s/(r-s);else if(a===Ze)m=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===cs)m=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=y,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,t,e,i,s,r,a=Ze,l=!1){let o=this.elements,c=2/(t-A),h=2/(e-i),u=-(t+A)/(t-A),f=-(e+i)/(e-i),m,y;if(l)m=1/(r-s),y=r/(r-s);else if(a===Ze)m=-2/(r-s),y=-(r+s)/(r-s);else if(a===cs)m=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=h,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=m,o[14]=y,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}};xo.prototype.isMatrix4=!0;var mt=xo,ki=new L,on=new mt,od=new L(0,0,0),ld=new L(1,1,1),Zn=new L,Kr=new L,Ge=new L,_h=new mt,xh=new de,Je=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],l=i[1],o=i[5],c=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:$A("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return _h.makeRotationFromQuaternion(A),this.setFromRotationMatrix(_h,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return xh.setFromEuler(this),this.setFromQuaternion(xh,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},cd=0,yh=new L,Vi=new de,Dn=new mt,$r=new L,Ls=new L,hd=new L,ud=new de,vh=new L(1,0,0),Mh=new L(0,1,0),wh=new L(0,0,1),bh={type:"added"},fd={type:"removed"},Wi={type:"childadded",child:null},Pl={type:"childremoved",child:null},ne=class n extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new L,t=new Je,e=new de,i=new L(1,1,1);function s(){e.setFromEuler(t,!1)}function r(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new rt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return Vi.setFromAxisAngle(A,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(A,t){return Vi.setFromAxisAngle(A,t),this.quaternion.premultiply(Vi),this}rotateX(A){return this.rotateOnAxis(vh,A)}rotateY(A){return this.rotateOnAxis(Mh,A)}rotateZ(A){return this.rotateOnAxis(wh,A)}translateOnAxis(A,t){return yh.copy(A).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(vh,A)}translateY(A){return this.translateOnAxis(Mh,A)}translateZ(A){return this.translateOnAxis(wh,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?$r.copy(A):$r.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ls,$r,this.up):Dn.lookAt($r,Ls,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(At("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(bh),Wi.child=A,this.dispatchEvent(Wi),Wi.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(fd),Pl.child=A,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Dn.multiply(A.parent.matrixWorld)),A.applyMatrix4(Dn),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(bh),Wi.child=A,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let r=this.children[e].getObjectByProperty(A,t);if(r!==void 0)return r}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,A,hd),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,ud,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let t=A.x,e=A.y,i=A.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*e-s[8]*i,s[13]+=e-s[1]*t-s[5]*e-s[9]*i,s[14]+=i-s[2]*t-s[6]*e-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t,e=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,e)}}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(A)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,c=l.length;o<c;o++){let h=l[o];s(A.shapes,h)}else s(A.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(A.materials,this.material[l]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(A.animations,l))}}if(t){let a=r(A.geometries),l=r(A.materials),o=r(A.textures),c=r(A.images),h=r(A.shapes),u=r(A.skeletons),f=r(A.animations),m=r(A.nodes);a.length>0&&(e.geometries=a),l.length>0&&(e.materials=l),o.length>0&&(e.textures=o),c.length>0&&(e.images=c),h.length>0&&(e.shapes=h),u.length>0&&(e.skeletons=u),f.length>0&&(e.animations=f),m.length>0&&(e.nodes=m)}return e.object=i,e;function r(a){let l=[];for(let o in a){let c=a[o];delete c.metadata,l.push(c)}return l}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ne.DEFAULT_UP=new L(0,1,0);ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,o=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(o&&A.hand){r=!0;for(let y of A.hand.values()){let p=t.getJointPose(y,e),d=this._getHandJoint(o,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,m=.005;o.inputState.pinching&&u>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!o.inputState.pinching&&u<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else l!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new Rt;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Dl(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var tt=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=ue){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(A,t,e,i=gt.workingColorSpace){return this.r=A,this.g=t,this.b=e,gt.colorSpaceToWorking(this,i),this}setHSL(A,t,e,i=gt.workingColorSpace){if(A=Cc(A,1),t=ht(t,0,1),e=ht(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,r=2*e-s;this.r=Dl(r,s,A+1/3),this.g=Dl(r,s,A),this.b=Dl(r,s,A-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(A,t=ue){function e(s){s!==void 0&&parseFloat(s)<1&&$A("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$A("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);$A("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=ue){let e=Gu[A.toLowerCase()];return e!==void 0?this.setHex(e,t):$A("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Ln(A.r),this.g=Ln(A.g),this.b=Ln(A.b),this}copyLinearToSRGB(A){return this.r=as(A.r),this.g=as(A.g),this.b=as(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ue){return gt.workingToColorSpace(Ee.copy(this),A),Math.round(ht(Ee.r*255,0,255))*65536+Math.round(ht(Ee.g*255,0,255))*256+Math.round(ht(Ee.b*255,0,255))}getHexString(A=ue){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=gt.workingColorSpace){gt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,i=Ee.g,s=Ee.b,r=Math.max(e,i,s),a=Math.min(e,i,s),l,o,c=(a+r)/2;if(a===r)l=0,o=0;else{let h=r-a;switch(o=c<=.5?h/(r+a):h/(2-r-a),r){case e:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-e)/h+2;break;case s:l=(e-i)/h+4;break}l/=6}return A.h=l,A.s=o,A.l=c,A}getRGB(A,t=gt.workingColorSpace){return gt.workingToColorSpace(Ee.copy(this),t),A.r=Ee.r,A.g=Ee.g,A.b=Ee.b,A}getStyle(A=ue){gt.workingToColorSpace(Ee.copy(this),A);let t=Ee.r,e=Ee.g,i=Ee.b;return A!==ue?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(Jn),this.setHSL(Jn.h+A,Jn.s+t,Jn.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(Jn),A.getHSL(Qr);let e=Ys(Jn.h,Qr.h,t),i=Ys(Jn.s,Qr.s,t),s=Ys(Jn.l,Qr.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new tt;tt.NAMES=Gu;var Ar=class extends ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ln=new L,Rn=new L,Rl=new L,Cn=new L,Xi=new L,Yi=new L,Sh=new L,Cl=new L,Il=new L,Bl=new L,Ll=new Wt,Nl=new Wt,Hl=new Wt,vn=class n{constructor(A=new L,t=new L,e=new L){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),ln.subVectors(A,t),i.cross(ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){ln.subVectors(i,t),Rn.subVectors(e,t),Rl.subVectors(A,t);let r=ln.dot(ln),a=ln.dot(Rn),l=ln.dot(Rl),o=Rn.dot(Rn),c=Rn.dot(Rl),h=r*o-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(o*l-a*c)*u,m=(r*c-a*l)*u;return s.set(1-f-m,m,f)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(A,t,e,i,s,r,a,l){return this.getBarycoord(A,t,e,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Cn.x),l.addScaledVector(r,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(A,t,e,i,s,r){return Ll.setScalar(0),Nl.setScalar(0),Hl.setScalar(0),Ll.fromBufferAttribute(A,t),Nl.fromBufferAttribute(A,e),Hl.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(Ll,s.x),r.addScaledVector(Nl,s.y),r.addScaledVector(Hl,s.z),r}static isFrontFacing(A,t,e,i){return ln.subVectors(e,t),Rn.subVectors(A,t),ln.cross(Rn).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),ln.cross(Rn).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,r,a;Xi.subVectors(i,e),Yi.subVectors(s,e),Cl.subVectors(A,e);let l=Xi.dot(Cl),o=Yi.dot(Cl);if(l<=0&&o<=0)return t.copy(e);Il.subVectors(A,i);let c=Xi.dot(Il),h=Yi.dot(Il);if(c>=0&&h<=c)return t.copy(i);let u=l*h-c*o;if(u<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(e).addScaledVector(Xi,r);Bl.subVectors(A,s);let f=Xi.dot(Bl),m=Yi.dot(Bl);if(m>=0&&f<=m)return t.copy(s);let y=f*o-l*m;if(y<=0&&o>=0&&m<=0)return a=o/(o-m),t.copy(e).addScaledVector(Yi,a);let p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return Sh.subVectors(s,i),a=(h-c)/(h-c+(f-m)),t.copy(i).addScaledVector(Sh,a);let d=1/(p+y+u);return r=y*d,a=u*d,t.copy(e).addScaledVector(Xi,r).addScaledVector(Yi,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ke=class{constructor(A=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(cn.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(cn.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=cn.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,cn):cn.fromBufferAttribute(s,r),cn.applyMatrix4(A.matrixWorld),this.expandByPoint(cn);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),jr.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)),jr.applyMatrix4(A.matrixWorld),this.union(jr)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,cn),cn.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Ns),Aa.subVectors(this.max,Ns),qi.subVectors(A.a,Ns),Zi.subVectors(A.b,Ns),Ji.subVectors(A.c,Ns),Kn.subVectors(Zi,qi),$n.subVectors(Ji,Zi),xi.subVectors(qi,Ji);let t=[0,-Kn.z,Kn.y,0,-$n.z,$n.y,0,-xi.z,xi.y,Kn.z,0,-Kn.x,$n.z,0,-$n.x,xi.z,0,-xi.x,-Kn.y,Kn.x,0,-$n.y,$n.x,0,-xi.y,xi.x,0];return!Ul(t,qi,Zi,Ji,Aa)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,qi,Zi,Ji,Aa))?!1:(ta.crossVectors(Kn,$n),t=[ta.x,ta.y,ta.z],Ul(t,qi,Zi,Ji,Aa))}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,cn).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(cn).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(In),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},In=[new L,new L,new L,new L,new L,new L,new L,new L],cn=new L,jr=new Ke,qi=new L,Zi=new L,Ji=new L,Kn=new L,$n=new L,xi=new L,Ns=new L,Aa=new L,ta=new L,yi=new L;function Ul(n,A,t,e,i){for(let s=0,r=n.length-3;s<=r;s+=3){yi.fromArray(n,s);let a=i.x*Math.abs(yi.x)+i.y*Math.abs(yi.y)+i.z*Math.abs(yi.z),l=A.dot(yi),o=t.dot(yi),c=e.dot(yi);if(Math.max(-Math.max(l,o,c),Math.min(l,o,c))>a)return!1}return!0}var Qt=new L,ea=new EA,pd=0,ve=class extends hn{constructor(A,t,e=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=Dc,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=A!==void 0?al(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(A),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(A),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):Bc(A,this.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):Lc(A,this.array)}};var tr=class extends ve{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var er=class extends ve{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var QA=class extends ve{constructor(A,t,e){super(new Float32Array(A),t,e)}},md=new Ke,Hs=new L,Ol=new L,wn=class{constructor(A=new L,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):md.setFromPoints(A).getCenter(e);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Hs.subVectors(A,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(Hs,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Ol.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Hs.copy(A.center).add(Ol)),this.expandByPoint(Hs.copy(A.center).sub(Ol))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},gd=0,qe=new mt,Fl=new ne,Ki=new L,ke=new Ke,Us=new Ke,he=new L,Bt=class n extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(kf(A)?er:tr)(A,1):this.index=A,this}setIndirect(A,t=0){return this.indirect=A,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new rt().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return qe.makeRotationFromQuaternion(A),this.applyMatrix4(qe),this}rotateX(A){return qe.makeRotationX(A),this.applyMatrix4(qe),this}rotateY(A){return qe.makeRotationY(A),this.applyMatrix4(qe),this}rotateZ(A){return qe.makeRotationZ(A),this.applyMatrix4(qe),this}translate(A,t,e){return qe.makeTranslation(A,t,e),this.applyMatrix4(qe),this}scale(A,t,e){return qe.makeScale(A,t,e),this.applyMatrix4(qe),this}lookAt(A){return Fl.lookAt(A),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];e.push(r.x,r.y,r.z||0)}this.setAttribute("position",new QA(e,3))}else{let e=Math.min(A.length,t.count);for(let i=0;i<e;i++){let s=A[i];t.setXYZ(i,s.x,s.y,s.z||0)}A.length>t.count&&$A("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ke);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(A){let e=this.boundingSphere.center;if(ke.setFromBufferAttribute(A),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(ke.min,Us.min),ke.expandByPoint(he),he.addVectors(ke.max,Us.max),ke.expandByPoint(he)):(ke.expandByPoint(Us.min),ke.expandByPoint(Us.max))}ke.getCenter(e);let i=0;for(let s=0,r=A.count;s<r;s++)he.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(he));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],l=this.morphTargetsRelative;for(let o=0,c=a.count;o<c;o++)he.fromBufferAttribute(a,o),l&&(Ki.fromBufferAttribute(A,o),he.add(Ki)),i=Math.max(i,e.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==e.count)&&(r=new ve(new Float32Array(4*e.count),4),this.setAttribute("tangent",r));let a=[],l=[],o=new Uint8Array(e.count);for(let H=0;H<e.count;H++)a[H]=new L,l[H]=new L;let c=new L,h=new L,u=new L,f=new EA,m=new EA,y=new EA,p=new L,d=new L;function _(H,C,U){o[H]=o[C]=o[U]=1,c.fromBufferAttribute(e,H),h.fromBufferAttribute(e,C),u.fromBufferAttribute(e,U),f.fromBufferAttribute(s,H),m.fromBufferAttribute(s,C),y.fromBufferAttribute(s,U),h.sub(c),u.sub(c),m.sub(f),y.sub(f);let F=1/(m.x*y.y-y.x*m.y);isFinite(F)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(F),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(F),a[H].add(p),a[C].add(p),a[U].add(p),l[H].add(d),l[C].add(d),l[U].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:A.count}]);for(let H=0,C=S.length;H<C;++H){let U=S[H],F=U.start,V=U.count;for(let I=F,Z=F+V;I<Z;I+=3)_(A.getX(I+0),A.getX(I+1),A.getX(I+2))}let M=new L,P=new L,T=new L,g=new L;function E(H){T.fromBufferAttribute(i,H),g.copy(T);let C=a[H];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),P.crossVectors(g,C);let F=P.dot(l[H])<0?-1:1;r.setXYZW(H,M.x,M.y,M.z,F)}for(let H=0,C=e.count;H<C;++H)o[H]&&E(H);this._transformed=!0}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==t.count)e=new ve(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let u=0,f=e.count;u<f;u++)e.setXYZ(u,0,0,0);let i=new L,s=new L,r=new L,a=new L,l=new L,o=new L,c=new L,h=new L;if(A)for(let u=0,f=A.count;u<f;u+=3){let m=A.getX(u+0),y=A.getX(u+1),p=A.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,p),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(e,m),l.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),a.add(c),l.add(c),o.add(c),e.setXYZ(m,a.x,a.y,a.z),e.setXYZ(y,l.x,l.y,l.z),e.setXYZ(p,o.x,o.y,o.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),e.setXYZ(u+0,c.x,c.y,c.z),e.setXYZ(u+1,c.x,c.y,c.z),e.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)he.fromBufferAttribute(A,t),he.normalize(),A.setXYZ(t,he.x,he.y,he.z)}toNonIndexed(){function A(a,l){let o=a.array,c=a.itemSize,h=a.normalized,u=new o.constructor(l.length*c),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*c;for(let d=0;d<c;d++)u[m++]=o[f++]}return new ve(u,c,h)}if(this.index===null)return $A("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let a in i){let l=i[a],o=A(l,e);t.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let c=0,h=o.length;c<h;c++){let u=o[c],f=A(u,e);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(A[o]=l[o]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let l in e){let o=e[l];A.data.attributes[l]=o.toJSON(A.data)}let i={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],c=[];for(let h=0,u=o.length;h<u;h++){let f=o[h];c.push(f.toJSON(A.data))}c.length>0&&(i[l]=c,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere=a.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone());let i=A.attributes;for(let o in i){let c=i[o];this.setAttribute(o,c.clone(t))}let s=A.morphAttributes;for(let o in s){let c=[],h=s[o];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let o=0,c=r.length;o<c;o++){let h=r[o];this.addGroup(h.start,h.count,h.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=A.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(A,t){this.isInterleavedBuffer=!0,this.array=A,this.stride=t,this.count=A!==void 0?A.length/t:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,t,e){A*=this.stride,e*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=t.array[e+i];return this}set(A,t=0){return this.array.set(A,t),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Eh(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[t]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Eh(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let e={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}};function Eh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=hi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Re=new L,nr=class n{constructor(A,t,e,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=t,this.offset=e,this.normalized=i,this._normalizationScale=A!==void 0?al(A.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let t=0,e=this.data.count;t<e;t++)Re.fromBufferAttribute(this,t),Re.applyMatrix4(A),this.setXYZ(t,Re.x,Re.y,Re.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)Re.fromBufferAttribute(this,t),Re.applyNormalMatrix(A),this.setXYZ(t,Re.x,Re.y,Re.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)Re.fromBufferAttribute(this,t),Re.transformDirection(A),this.setXYZ(t,Re.x,Re.y,Re.z);return this}getComponent(A,t){let e=this.array[A*this.data.stride+this.offset+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[A*this.data.stride+this.offset+t]=e,this}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset]=t,this}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+1]=t,this}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+2]=t,this}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+3]=t,this}getX(A){let t=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(A){let t=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(A){let t=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(A){let t=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(A,t,e){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.data.array[A+0]=t,this.data.array[A+1]=e,this}setXYZ(A,t,e,i){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){Qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new n(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){Qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):Bc(A,this.data.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):Lc(A,this.data.array)}},zl=new L,_d=new L,xd=new rt,Ce=class{constructor(A=new L(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=zl.subVectors(e,t).cross(_d.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t,e=!0){let i=A.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/s;return e===!0&&(r<0||r>1)?null:t.copy(A.start).addScaledVector(i,r)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||xd.getNormalMatrix(A),i=this.coplanarPoint(zl).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},yd=0,$e=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=li,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){$A(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$A(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector2&&e&&e.isVector2||i&&i.isEuler&&e&&e.isEuler||i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(e.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(e.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(t){let s=i(A.textures),r=i(A.images);s.length>0&&(e.textures=s),r.length>0&&(e.images=r)}return e}fromJSON(A,t){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(e=>new Ce().fromJSON(e))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=t[A.map]||null),A.matcap!==void 0&&(this.matcap=t[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=t[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=t[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=t[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let e=A.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new EA().fromArray(e)}return A.displacementMap!==void 0&&(this.displacementMap=t[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=t[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=t[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=t[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=t[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=t[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=t[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=t[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=t[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=t[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=t[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new EA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=t[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=t[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=t[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=t[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=t[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},wi=class extends $e{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},$i,Os=new L,Qi=new L,ji=new L,As=new EA,Fs=new EA,ku=new mt,na=new L,zs=new L,ia=new L,Th=new EA,Gl=new EA,Ph=new EA,gs=class extends ne{constructor(A=new wi){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new Wa(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new nr(e,3,0,!1)),$i.setAttribute("uv",new nr(e,2,3,!1))}this.geometry=$i,this.material=A,this.center=new EA(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,t){A.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),ku.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ji.z);let e=this.material.rotation,i,s;e!==0&&(s=Math.cos(e),i=Math.sin(e));let r=this.center;sa(na.set(-.5,-.5,0),ji,r,Qi,i,s),sa(zs.set(.5,-.5,0),ji,r,Qi,i,s),sa(ia.set(.5,.5,0),ji,r,Qi,i,s),Th.set(0,0),Gl.set(1,0),Ph.set(1,1);let a=A.ray.intersectTriangle(na,zs,ia,!1,Os);if(a===null&&(sa(zs.set(-.5,.5,0),ji,r,Qi,i,s),Gl.set(0,1),a=A.ray.intersectTriangle(na,ia,zs,!1,Os),a===null))return;let l=A.ray.origin.distanceTo(Os);l<A.near||l>A.far||t.push({distance:l,point:Os.clone(),uv:vn.getInterpolation(Os,na,zs,ia,Th,Gl,Ph,new EA),face:null,object:this})}copy(A,t){return super.copy(A,t),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}toJSON(A){let t=super.toJSON(A);return t.object.center=this.center.toArray(),t}};function sa(n,A,t,e,i,s){As.subVectors(n,t).addScalar(.5).multiply(e),i!==void 0?(Fs.x=s*As.x-i*As.y,Fs.y=i*As.x+s*As.y):Fs.copy(As),n.copy(A),n.x+=Fs.x,n.y+=Fs.y,n.applyMatrix4(ku)}var Bn=new L,kl=new L,ra=new L,aa=new L,Hn=class{constructor(A=new L,t=new L(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Bn)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=Bn.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){kl.copy(A).add(t).multiplyScalar(.5),ra.copy(t).sub(A).normalize(),aa.copy(this.origin).sub(kl);let s=A.distanceTo(t)*.5,r=-this.direction.dot(ra),a=aa.dot(this.direction),l=-aa.dot(ra),o=aa.lengthSq(),c=Math.abs(1-r*r),h,u,f,m;if(c>0)if(h=r*l-a,u=r*a-l,m=s*c,h>=0)if(u>=-m)if(u<=m){let y=1/c;h*=y,u*=y,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+o}else u=s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;else u=-s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;else u<=-m?(h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+o):u<=m?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+o):(h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+o);else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+o;return e&&e.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(kl).addScaledVector(ra,u),f}intersectSphere(A,t){if(A.radius<0)return null;Bn.subVectors(A.center,this.origin);let e=Bn.dot(this.direction),i=Bn.dot(Bn)-e*e,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=e-r,l=e+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,r,a,l,o=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return o>=0?(e=(A.min.x-u.x)*o,i=(A.max.x-u.x)*o):(e=(A.max.x-u.x)*o,i=(A.min.x-u.x)*o),c>=0?(s=(A.min.y-u.y)*c,r=(A.max.y-u.y)*c):(s=(A.max.y-u.y)*c,r=(A.min.y-u.y)*c),e>r||s>i||((s>e||isNaN(e))&&(e=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(A.min.z-u.z)*h,l=(A.max.z-u.z)*h):(a=(A.max.z-u.z)*h,l=(A.min.z-u.z)*h),e>l||a>i)||((a>e||e!==e)&&(e=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,Bn)!==null}intersectTriangle(A,t,e,i,s){let r=this.origin,a=this.direction,l=a.x,o=a.y,c=a.z,h=A.x-r.x,u=A.y-r.y,f=A.z-r.z,m=t.x-r.x,y=t.y-r.y,p=t.z-r.z,d=e.x-r.x,_=e.y-r.y,S=e.z-r.z,M=Math.abs(l),P=Math.abs(o),T=Math.abs(c),g,E,H,C,U,F,V,I,Z,tA,K,dA;if(M>=P&&M>=T?(H=l,F=h,Z=m,dA=d,l>=0?(g=o,E=c,C=u,U=f,V=y,I=p,tA=_,K=S):(g=c,E=o,C=f,U=u,V=p,I=y,tA=S,K=_)):P>=T?(H=o,F=u,Z=y,dA=_,o>=0?(g=c,E=l,C=f,U=h,V=p,I=m,tA=S,K=d):(g=l,E=c,C=h,U=f,V=m,I=p,tA=d,K=S)):(H=c,F=f,Z=p,dA=S,c>=0?(g=l,E=o,C=h,U=u,V=m,I=y,tA=d,K=_):(g=o,E=l,C=u,U=h,V=y,I=m,tA=_,K=d)),H===0)return null;let eA=g/H,hA=E/H,fA=1/H,zA=C-eA*F,et=U-hA*F,sA=V-eA*Z,RA=I-hA*Z,NA=tA-eA*dA,ZA=K-hA*dA,TA=NA*RA-ZA*sA,jA=zA*ZA-et*NA,Lt=sA*et-RA*zA;if(i){if(TA<0||jA<0||Lt<0)return null}else if((TA<0||jA<0||Lt<0)&&(TA>0||jA>0||Lt>0))return null;let JA=TA+jA+Lt;if(JA===0)return null;let yt=fA*(TA*F+jA*Z+Lt*dA);return(JA>0?yt<0:yt>0)?null:this.at(yt/JA,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class extends $e{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Dh=new mt,vi=new Hn,oa=new wn,Rh=new L,la=new L,ca=new L,ha=new L,Vl=new L,ua=new L,Ch=new L,fa=new L,ct=class extends ne{constructor(A=new Bt,t=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,t){let e=this.geometry,i=e.attributes.position,s=e.morphAttributes.position,r=e.morphTargetsRelative;t.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(s&&a){ua.set(0,0,0);for(let l=0,o=s.length;l<o;l++){let c=a[l],h=s[l];c!==0&&(Vl.fromBufferAttribute(h,A),r?ua.addScaledVector(Vl,c):ua.addScaledVector(Vl.sub(t),c))}t.add(ua)}return t}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere),oa.applyMatrix4(s),vi.copy(A.ray).recast(A.near),!(oa.containsPoint(vi.origin)===!1&&(vi.intersectSphere(oa,Rh)===null||vi.origin.distanceToSquared(Rh)>(A.far-A.near)**2))&&(Dh.copy(s).invert(),vi.copy(A.ray).applyMatrix4(Dh),!(e.boundingBox!==null&&vi.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,vi)))}_computeIntersections(A,t,e){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,o=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,y=u.length;m<y;m++){let p=u[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,P=S;M<P;M+=3){let T=a.getX(M),g=a.getX(M+1),E=a.getX(M+2);i=da(this,d,A,e,o,c,h,T,g,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,d=y;p<d;p+=3){let _=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);i=da(this,r,A,e,o,c,h,_,S,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,y=u.length;m<y;m++){let p=u[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,P=S;M<P;M+=3){let T=M,g=M+1,E=M+2;i=da(this,d,A,e,o,c,h,T,g,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,d=y;p<d;p+=3){let _=p,S=p+1,M=p+2;i=da(this,r,A,e,o,c,h,_,S,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function vd(n,A,t,e,i,s,r,a){let l;if(A.side===Le?l=e.intersectTriangle(r,s,i,!0,a):l=e.intersectTriangle(i,s,r,A.side===oi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(fa);return o<t.near||o>t.far?null:{distance:o,point:fa.clone(),object:n}}function da(n,A,t,e,i,s,r,a,l,o){n.getVertexPosition(a,la),n.getVertexPosition(l,ca),n.getVertexPosition(o,ha);let c=vd(n,A,t,e,la,ca,ha,Ch);if(c){let h=new L;vn.getBarycoord(Ch,la,ca,ha,h),i&&(c.uv=vn.getInterpolatedAttribute(i,a,l,o,h,new EA)),s&&(c.uv1=vn.getInterpolatedAttribute(s,a,l,o,h,new EA)),r&&(c.normal=vn.getInterpolatedAttribute(r,a,l,o,h,new L),c.normal.dot(e.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:o,normal:new L,materialIndex:0};vn.getNormal(la,ca,ha,u.normal),c.face=u,c.barycoord=h}return c}var ir=class extends pe{constructor(A=null,t=1,e=1,i,s,r,a,l,o=fe,c=fe,h,u){super(null,r,a,l,o,c,i,s,h,u),this.isDataTexture=!0,this.image={data:A,width:t,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends ve{constructor(A,t,e,i=1){super(A,t,e),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},ts=new mt,Ih=new mt,pa=[],Bh=new Ke,Md=new mt,Gs=new ct,ks=new wn,Qe=class extends ct{constructor(A,t,e){super(A,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(e*16),16),this.instanceColor=null,this.morphTexture=null,this.count=e,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<e;i++)this.setMatrixAt(i,Md)}computeBoundingBox(){let A=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ke),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,ts),Bh.copy(A.boundingBox).applyMatrix4(ts),this.boundingBox.union(Bh)}computeBoundingSphere(){let A=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,ts),ks.copy(A.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(ks)}copy(A,t){return super.copy(A,t),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,t){return t.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,t){let e=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e.length+1,r=A*s+1;for(let a=0;a<e.length;a++)e[a]=i[r+a]}raycast(A,t){let e=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(e),A.ray.intersectsSphere(ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ts),Ih.multiplyMatrices(e,ts),Gs.matrixWorld=Ih,Gs.raycast(A,pa);for(let r=0,a=pa.length;r<a;r++){let l=pa[r];l.instanceId=s,l.object=this,t.push(l)}pa.length=0}}setColorAt(A,t){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,t){return t.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,t){let e=t.morphTargetInfluences,i=e.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(i*this.count),i,this.count,To,An));let s=this.morphTexture.source.data.data,r=0;for(let o=0;o<e.length;o++)r+=e[o];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*A;return s[l]=a,s.set(e,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mi=new wn,wd=new EA(.5,.5),ma=new L,jn=class{constructor(A=new Ce,t=new Ce,e=new Ce,i=new Ce,s=new Ce,r=new Ce){this.planes=[A,t,e,i,s,r]}set(A,t,e,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(t),a[2].copy(e),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=Ze,e=!1){let i=this.planes,s=A.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],y=s[9],p=s[10],d=s[11],_=s[12],S=s[13],M=s[14],P=s[15];if(i[0].setComponents(o-r,f-c,d-m,P-_).normalize(),i[1].setComponents(o+r,f+c,d+m,P+_).normalize(),i[2].setComponents(o+a,f+h,d+y,P+S).normalize(),i[3].setComponents(o-a,f-h,d-y,P-S).normalize(),e)i[4].setComponents(l,u,p,M).normalize(),i[5].setComponents(o-l,f-u,d-p,P-M).normalize();else if(i[4].setComponents(o-l,f-u,d-p,P-M).normalize(),t===Ze)i[5].setComponents(o+l,f+u,d+p,P+M).normalize();else if(t===cs)i[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Mi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(A){Mi.center.set(0,0,0);let t=wd.distanceTo(A.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(A.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(ma.x=i.normal.x>0?A.max.x:A.min.x,ma.y=i.normal.y>0?A.max.y:A.min.y,ma.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new mt,Xa=class n{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(A){let t=A.cameras,e=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Lh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e[i]===void 0&&(e[i]=new jn),e[i].setFromProjectionMatrix(Lh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsObject(A))return!0;return!1}intersectsSprite(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSphere(A))return!0;return!1}intersectsBox(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsBox(A))return!0;return!1}containsPoint(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let t=this._frustums,e=A._frustums;for(let i=0;i<A._count;i++)t[i]===void 0&&(t[i]=new jn),t[i].copy(e[i]);return this._count=A._count,this}clone(){return new n().copy(this)}};var Ai=class extends $e{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Ya=new L,qa=new L,Nh=new mt,Vs=new Hn,ga=new wn,Wl=new L,Hh=new L,Za=class extends ne{constructor(A=new Bt,t=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[0];for(let i=1,s=t.count;i<s;i++)Ya.fromBufferAttribute(t,i-1),qa.fromBufferAttribute(t,i),e[i]=e[i-1],e[i]+=Ya.distanceTo(qa);A.setAttribute("lineDistance",new QA(e,1))}else $A("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere),ga.applyMatrix4(i),ga.radius+=s,A.ray.intersectsSphere(ga)===!1)return;Nh.copy(i).invert(),Vs.copy(A.ray).applyMatrix4(Nh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,o=this.isLineSegments?2:1,c=e.index,u=e.attributes.position;if(c!==null){let f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let y=f,p=m-1;y<p;y+=o){let d=c.getX(y),_=c.getX(y+1),S=_a(this,A,Vs,l,d,_,y);S&&t.push(S)}if(this.isLineLoop){let y=c.getX(m-1),p=c.getX(f),d=_a(this,A,Vs,l,y,p,m-1);d&&t.push(d)}}else{let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let y=f,p=m-1;y<p;y+=o){let d=_a(this,A,Vs,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=_a(this,A,Vs,l,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _a(n,A,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ya.fromBufferAttribute(a,i),qa.fromBufferAttribute(a,s),t.distanceSqToSegment(Ya,qa,Wl,Hh)>e)return;Wl.applyMatrix4(n.matrixWorld);let o=A.ray.origin.distanceTo(Wl);if(!(o<A.near||o>A.far))return{distance:o,point:Hh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Uh=new L,Oh=new L,bi=class extends Za{constructor(A,t){super(A,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[];for(let i=0,s=t.count;i<s;i+=2)Uh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,i+1),e[i]=i===0?0:e[i-1],e[i+1]=e[i]+Uh.distanceTo(Oh);A.setAttribute("lineDistance",new QA(e,1))}else $A("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Si=class extends $e{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Fh=new mt,Ac=new Hn,xa=new wn,ya=new L,_s=class extends ne{constructor(A=new Bt,t=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),xa.copy(e.boundingSphere),xa.applyMatrix4(i),xa.radius+=s,A.ray.intersectsSphere(xa)===!1)return;Fh.copy(i).invert(),Ac.copy(A.ray).applyMatrix4(Fh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,o=e.index,h=e.attributes.position;if(o!==null){let u=Math.max(0,r.start),f=Math.min(o.count,r.start+r.count);for(let m=u,y=f;m<y;m++){let p=o.getX(m);ya.fromBufferAttribute(h,p),zh(ya,p,l,i,A,t,this)}}else{let u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,y=f;m<y;m++)ya.fromBufferAttribute(h,m),zh(ya,m,l,i,A,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function zh(n,A,t,e,i,s,r){let a=Ac.distanceSqToPoint(n);if(a<t){let l=new L;Ac.closestPointToPoint(n,l),l.applyMatrix4(e);let o=i.ray.origin.distanceTo(l);if(o<i.near||o>i.far)return;s.push({distance:o,distanceToRay:Math.sqrt(a),point:l,index:A,face:null,faceIndex:null,barycoord:null,object:r})}}var rr=class extends pe{constructor(A=[],t=Li,e,i,s,r,a,l,o,c){super(A,t,e,i,s,r,a,l,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Ei=class extends pe{constructor(A,t,e,i,s,r,a,l,o){super(A,t,e,i,s,r,a,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends pe{constructor(A,t,e=fn,i,s,r,a=fe,l=fe,o,c=Nn,h=1){if(c!==Nn&&c!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:A,height:t,depth:h};super(u,i,s,r,a,l,c,e,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new ds(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return t.compareFunction=this.compareFunction,t}},ar=class extends Un{constructor(A,t=fn,e=Li,i,s,r=fe,a=fe,l,o=Nn){let c={width:A,height:A,depth:1},h=[c,c,c,c,c,c];super(A,A,t,e,i,s,r,a,l,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},or=class extends pe{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},We=class n extends Bt{constructor(A=1,t=1,e=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],o=[],c=[],h=[],u=0,f=0;m("z","y","x",-1,-1,e,t,A,r,s,0),m("z","y","x",1,-1,e,t,-A,r,s,1),m("x","z","y",1,1,A,e,t,i,r,2),m("x","z","y",1,-1,A,e,-t,i,r,3),m("x","y","z",1,-1,A,t,e,i,s,4),m("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(l),this.setAttribute("position",new QA(o,3)),this.setAttribute("normal",new QA(c,3)),this.setAttribute("uv",new QA(h,2));function m(y,p,d,_,S,M,P,T,g,E,H){let C=M/g,U=P/E,F=M/2,V=P/2,I=T/2,Z=g+1,tA=E+1,K=0,dA=0,eA=new L;for(let hA=0;hA<tA;hA++){let fA=hA*U-V;for(let zA=0;zA<Z;zA++){let et=zA*C-F;eA[y]=et*_,eA[p]=fA*S,eA[d]=I,o.push(eA.x,eA.y,eA.z),eA[y]=0,eA[p]=0,eA[d]=T>0?1:-1,c.push(eA.x,eA.y,eA.z),h.push(zA/g),h.push(1-hA/E),K+=1}}for(let hA=0;hA<E;hA++)for(let fA=0;fA<g;fA++){let zA=u+fA+Z*hA,et=u+fA+Z*(hA+1),sA=u+(fA+1)+Z*(hA+1),RA=u+(fA+1)+Z*hA;l.push(zA,et,RA),l.push(et,sA,RA),dA+=6}a.addGroup(f,dA,H),f+=dA,u+=K}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}},Ti=class n extends Bt{constructor(A=1,t=1,e=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:A,height:t,capSegments:e,radialSegments:i,heightSegments:s},t=Math.max(0,t),e=Math.max(1,Math.floor(e)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],l=[],o=[],c=t/2,h=Math.PI/2*A,u=t,f=2*h+u,m=e*2+s,y=i+1,p=new L,d=new L;for(let _=0;_<=m;_++){let S=0,M=0,P=0,T=0;if(_<=e){let H=_/e,C=H*Math.PI/2;M=-c-A*Math.cos(C),P=A*Math.sin(C),T=-A*Math.cos(C),S=H*h}else if(_<=e+s){let H=(_-e)/s;M=-c+H*t,P=A,T=0,S=h+H*u}else{let H=(_-e-s)/e,C=H*Math.PI/2;M=c+A*Math.sin(C),P=A*Math.cos(C),T=A*Math.sin(C),S=h+u+H*h}let g=Math.max(0,Math.min(1,S/f)),E=0;_===0?E=.5/i:_===m&&(E=-.5/i);for(let H=0;H<=i;H++){let C=H/i,U=C*Math.PI*2,F=Math.sin(U),V=Math.cos(U);d.x=-P*V,d.y=M,d.z=P*F,a.push(d.x,d.y,d.z),p.set(-P*V,T,P*F),p.normalize(),l.push(p.x,p.y,p.z),o.push(C+E,g)}if(_>0){let H=(_-1)*y;for(let C=0;C<i;C++){let U=H+C,F=H+C+1,V=_*y+C,I=_*y+C+1;r.push(U,F,V),r.push(F,I,V)}}}this.setIndex(r),this.setAttribute("position",new QA(a,3)),this.setAttribute("normal",new QA(l,3)),this.setAttribute("uv",new QA(o,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.height,A.capSegments,A.radialSegments,A.heightSegments)}},lr=class n extends Bt{constructor(A=1,t=32,e=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:t,thetaStart:e,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],l=[],o=new L,c=new EA;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let f=e+h/t*i;o.x=A*Math.cos(f),o.y=A*Math.sin(f),r.push(o.x,o.y,o.z),a.push(0,0,1),c.x=(r[u]/A+1)/2,c.y=(r[u+1]/A+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new QA(r,3)),this.setAttribute("normal",new QA(a,3)),this.setAttribute("uv",new QA(l,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.segments,A.thetaStart,A.thetaLength)}},Te=class n extends Bt{constructor(A=1,t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let o=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],m=0,y=[],p=e/2,d=0;_(),r===!1&&(A>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new QA(h,3)),this.setAttribute("normal",new QA(u,3)),this.setAttribute("uv",new QA(f,2));function _(){let M=new L,P=new L,T=0,g=(t-A)/e;for(let E=0;E<=s;E++){let H=[],C=E/s,U=C*(t-A)+A;for(let F=0;F<=i;F++){let V=F/i,I=V*l+a,Z=Math.sin(I),tA=Math.cos(I);P.x=U*Z,P.y=-C*e+p,P.z=U*tA,h.push(P.x,P.y,P.z),M.set(Z,g,tA).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-C),H.push(m++)}y.push(H)}for(let E=0;E<i;E++)for(let H=0;H<s;H++){let C=y[H][E],U=y[H+1][E],F=y[H+1][E+1],V=y[H][E+1];(A>0||H!==0)&&(c.push(C,U,V),T+=3),(t>0||H!==s-1)&&(c.push(U,F,V),T+=3)}o.addGroup(d,T,0),d+=T}function S(M){let P=m,T=new EA,g=new L,E=0,H=M===!0?A:t,C=M===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let U=m;for(let F=0;F<=i;F++){let I=F/i*l+a,Z=Math.cos(I),tA=Math.sin(I);g.x=H*tA,g.y=p*C,g.z=H*Z,h.push(g.x,g.y,g.z),u.push(0,C,0),T.x=Z*.5+.5,T.y=tA*.5*C+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){let V=P+F,I=U+F;M===!0?c.push(I,I+1,V):c.push(I+1,I,V),E+=3}o.addGroup(d,E,M===!0?1:2),d+=E}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},xs=class n extends Te{constructor(A=1,t=1,e=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,A,t,e,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:A,height:t,radialSegments:e,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(A){return new n(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Ja=class n extends Bt{constructor(A=[],t=[],e=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:t,radius:e,detail:i};let s=[],r=[];a(i),o(e),c(),this.setAttribute("position",new QA(s,3)),this.setAttribute("normal",new QA(s.slice(),3)),this.setAttribute("uv",new QA(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new L,M=new L,P=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],M),f(t[T+2],P),l(S,M,P,_)}function l(_,S,M,P){let T=P+1,g=[];for(let E=0;E<=T;E++){g[E]=[];let H=_.clone().lerp(M,E/T),C=S.clone().lerp(M,E/T),U=T-E;for(let F=0;F<=U;F++)F===0&&E===T?g[E][F]=H:g[E][F]=H.clone().lerp(C,F/U)}for(let E=0;E<T;E++)for(let H=0;H<2*(T-E)-1;H++){let C=Math.floor(H/2);H%2===0?(u(g[E][C+1]),u(g[E+1][C]),u(g[E][C])):(u(g[E][C+1]),u(g[E+1][C+1]),u(g[E+1][C]))}}function o(_){let S=new L;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(_),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function c(){let _=new L;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let M=p(_)/2/Math.PI+.5,P=d(_)/Math.PI+.5;r.push(M,1-P)}m(),h()}function h(){for(let _=0;_<r.length;_+=6){let S=r[_+0],M=r[_+2],P=r[_+4],T=Math.max(S,M,P),g=Math.min(S,M,P);T>.9&&g<.1&&(S<.2&&(r[_+0]+=1),M<.2&&(r[_+2]+=1),P<.2&&(r[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,S){let M=_*3;S.x=A[M+0],S.y=A[M+1],S.z=A[M+2]}function m(){let _=new L,S=new L,M=new L,P=new L,T=new EA,g=new EA,E=new EA;for(let H=0,C=0;H<s.length;H+=9,C+=6){_.set(s[H+0],s[H+1],s[H+2]),S.set(s[H+3],s[H+4],s[H+5]),M.set(s[H+6],s[H+7],s[H+8]),T.set(r[C+0],r[C+1]),g.set(r[C+2],r[C+3]),E.set(r[C+4],r[C+5]),P.copy(_).add(S).add(M).divideScalar(3);let U=p(P);y(T,C+0,_,U),y(g,C+2,S,U),y(E,C+4,M,U)}}function y(_,S,M,P){P<0&&_.x===1&&(r[S]=_.x-1),M.x===0&&M.z===0&&(r[S]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.vertices,A.indices,A.radius,A.detail)}};var va=new L,Ma=new L,Xl=new L,wa=new vn,cr=class extends Bt{constructor(A=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:A,thresholdAngle:t},A!==null){let i=Math.pow(10,4),s=Math.cos(rs*t),r=A.getIndex(),a=A.getAttribute("position"),l=r?r.count:a.count,o=[0,0,0],c=["a","b","c"],h=new Array(3),u=new Map,f=[];for(let m=0;m<l;m+=3){r?(o[0]=r.getX(m),o[1]=r.getX(m+1),o[2]=r.getX(m+2)):(o[0]=m,o[1]=m+1,o[2]=m+2);let{a:y,b:p,c:d}=wa;if(y.fromBufferAttribute(a,o[0]),p.fromBufferAttribute(a,o[1]),d.fromBufferAttribute(a,o[2]),wa.getNormal(Xl),h[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let S=(_+1)%3,M=h[_],P=h[S],T=wa[c[_]],g=wa[c[S]],E=`${M}_${P}`,H=`${P}_${M}`,C=u.get(H);C?(Xl.dot(C.normal)<=s&&(f.push(T.x,T.y,T.z),f.push(g.x,g.y,g.z)),u.set(H,null)):u.has(E)||u.set(E,{index0:o[_],index1:o[S],normal:Xl.clone()})}}for(let m of u.values())if(m){let{index0:y,index1:p}=m;va.fromBufferAttribute(a,y),Ma.fromBufferAttribute(a,p),f.push(va.x,va.y,va.z),f.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new QA(f,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}},Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$A("Curve: .getPoint() not implemented.")}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=A;r++)e=this.getPoint(r/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){let e=this.getLengths(),i=0,s=e.length,r;t?r=t:r=A*e[s-1];let a=0,l=s-1,o;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),o=e[i]-r,o<0)a=i+1;else if(o>0)l=i-1;else{l=i;break}if(i=l,e[i]===r)return i/(s-1);let c=e[i],u=e[i+1]-c,f=(r-c)/u;return(i+f)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new EA:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t=!1){let e=new L,i=[],s=[],r=[],a=new L,l=new mt;for(let f=0;f<=A;f++){let m=f/A;i[f]=this.getTangentAt(m,new L)}s[0]=new L,r[0]=new L;let o=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=o&&(o=c,e.set(1,0,0)),h<=o&&(o=h,e.set(0,1,0)),u<=o&&e.set(0,0,1),a.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=A;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[A]),-1,1));f/=A,i[0].dot(a.crossVectors(s[0],s[A]))>0&&(f=-f);for(let m=1;m<=A;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Xe{constructor(A=0,t=0,e=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=e,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(A,t=new EA){let e=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+A*s,l=this.aX+this.xRadius*Math.cos(a),o=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=o-this.aY;l=u*c-f*h+this.aX,o=u*h+f*c+this.aY}return e.set(l,o)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Ka=class extends hr{constructor(A,t,e,i,s,r){super(A,t,e,e,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let n=0,A=0,t=0,e=0;function i(s,r,a,l){n=s,A=a,t=-3*s+3*r-2*a-l,e=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,o){i(r,a,o*(a-s),o*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,o,c,h){let u=(r-s)/o-(a-s)/(o+c)+(a-r)/c,f=(a-r)/c-(l-r)/(c+h)+(l-a)/h;u*=c,f*=c,i(r,a,u,f)},calc:function(s){let r=s*s,a=r*s;return n+A*s+t*r+e*a}}}var Gh=new L,kh=new L,Yl=new Nc,ql=new Nc,Zl=new Nc,$a=class extends Xe{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new L){let e=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*A,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let o,c;this.closed||a>0?o=i[(a-1)%s]:(kh.subVectors(i[0],i[1]).add(i[0]),o=kh);let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(Gh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Gh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(c),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Yl.initNonuniformCatmullRom(o.x,h.x,u.x,c.x,m,y,p),ql.initNonuniformCatmullRom(o.y,h.y,u.y,c.y,m,y,p),Zl.initNonuniformCatmullRom(o.z,h.z,u.z,c.z,m,y,p)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(o.x,h.x,u.x,c.x,this.tension),ql.initCatmullRom(o.y,h.y,u.y,c.y,this.tension),Zl.initCatmullRom(o.z,h.z,u.z,c.z,this.tension));return e.set(Yl.calc(l),ql.calc(l),Zl.calc(l)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new L().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Vh(n,A,t,e,i){let s=(e-A)*.5,r=(i-t)*.5,a=n*n,l=n*a;return(2*t-2*e+s+r)*l+(-3*t+3*e-2*s-r)*a+s*n+t}function bd(n,A){let t=1-n;return t*t*A}function Sd(n,A){return 2*(1-n)*n*A}function Ed(n,A){return n*n*A}function qs(n,A,t,e){return bd(n,A)+Sd(n,t)+Ed(n,e)}function Td(n,A){let t=1-n;return t*t*t*A}function Pd(n,A){let t=1-n;return 3*t*t*n*A}function Dd(n,A){return 3*(1-n)*n*n*A}function Rd(n,A){return n*n*n*A}function Zs(n,A,t,e,i){return Td(n,A)+Pd(n,t)+Dd(n,e)+Rd(n,i)}var Qa=class extends Xe{constructor(A=new EA,t=new EA,e=new EA,i=new EA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new EA){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Zs(A,i.x,s.x,r.x,a.x),Zs(A,i.y,s.y,r.y,a.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},ja=class extends Xe{constructor(A=new L,t=new L,e=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new L){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Zs(A,i.x,s.x,r.x,a.x),Zs(A,i.y,s.y,r.y,a.y),Zs(A,i.z,s.z,r.z,a.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ao=class extends Xe{constructor(A=new EA,t=new EA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new EA){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new EA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},On=class extends Xe{constructor(A=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new L){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},to=class extends Xe{constructor(A=new EA,t=new EA,e=new EA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new EA){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(qs(A,i.x,s.x,r.x),qs(A,i.y,s.y,r.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},ys=class extends Xe{constructor(A=new L,t=new L,e=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new L){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(qs(A,i.x,s.x,r.x),qs(A,i.y,s.y,r.y),qs(A,i.z,s.z,r.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},eo=class extends Xe{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new EA){let e=t,i=this.points,s=(i.length-1)*A,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],o=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return e.set(Vh(a,l.x,o.x,c.x,h.x),Vh(a,l.y,o.y,c.y,h.y)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new EA().fromArray(i))}return this}},Wh=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:$a,CubicBezierCurve:Qa,CubicBezierCurve3:ja,EllipseCurve:hr,LineCurve:Ao,LineCurve3:On,QuadraticBezierCurve:to,QuadraticBezierCurve3:ys,SplineCurve:eo}),ur=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(t)){let e=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wh[e](t,A))}return this}getPoint(A,t){let e=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=e){let r=i[s]-e,a=this.curves[s],l=a.getLength(),o=l===0?0:1-r/l;return a.getPointAt(o,t)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],t=0;for(let e=0,i=this.curves.length;e<i;e++)t+=this.curves[e].getLength(),A.push(t);return this.cacheLengths=A,A}getSpacedPoints(A=40){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return this.autoClose&&t.push(t[0]),t}getPoints(A=12){let t=[],e;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?A*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?A*r.points.length:A,l=r.getPoints(a);for(let o=0;o<l.length;o++){let c=l[o];e&&e.equals(c)||(t.push(c),e=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(A){super.copy(A),this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let t=0,e=this.curves.length;t<e;t++){let i=this.curves[t];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(new Wh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}};function Cd(n,A,t=2){let e=A&&A.length,i=e?A[0]*t:n.length,s=Vu(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,l,o;if(e&&(s=Hd(n,A,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let u=t;u<i;u+=t){let f=n[u],m=n[u+1];f<a&&(a=f),m<l&&(l=m),f>c&&(c=f),m>h&&(h=m)}o=Math.max(c-a,h-l),o=o!==0?32767/o:0}return fr(s,r,t,a,l,o,0),r}function Vu(n,A,t,e,i){let s;if(i===qd(n,A,t,e)>0)for(let r=A;r<t;r+=e)s=Xh(r/e|0,n[r],n[r+1],s);else for(let r=t-e;r>=A;r-=e)s=Xh(r/e|0,n[r],n[r+1],s);return s&&vs(s,s.next)&&(pr(s),s=s.next),s}function Pi(n,A){if(!n)return n;A||(A=n);let t=n,e;do if(e=!1,!t.steiner&&(vs(t,t.next)||Yt(t.prev,t,t.next)===0)){if(pr(t),t=A=t.prev,t===t.next)break;e=!0}else t=t.next;while(e||t!==A);return A}function fr(n,A,t,e,i,s,r){if(!n)return;!r&&s&&Gd(n,e,i,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,o=n.next;if(s?Bd(n,e,i,s):Id(n)){A.push(l.i,n.i,o.i),pr(n),n=o.next,a=o.next;continue}if(n=o,n===a){r?r===1?(n=Ld(Pi(n),A),fr(n,A,t,e,i,s,2)):r===2&&Nd(n,A,t,e,i,s):fr(Pi(n),A,t,e,i,s,1);break}}}function Id(n){let A=n.prev,t=n,e=n.next;if(Yt(A,t,e)>=0)return!1;let i=A.x,s=t.x,r=e.x,a=A.y,l=t.y,o=e.y,c=Math.min(i,s,r),h=Math.min(a,l,o),u=Math.max(i,s,r),f=Math.max(a,l,o),m=e.next;for(;m!==A;){if(m.x>=c&&m.x<=u&&m.y>=h&&m.y<=f&&Ws(i,a,s,l,r,o,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bd(n,A,t,e){let i=n.prev,s=n,r=n.next;if(Yt(i,s,r)>=0)return!1;let a=i.x,l=s.x,o=r.x,c=i.y,h=s.y,u=r.y,f=Math.min(a,l,o),m=Math.min(c,h,u),y=Math.max(a,l,o),p=Math.max(c,h,u),d=tc(f,m,A,t,e),_=tc(y,p,A,t,e),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=d&&M&&M.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==i&&S!==r&&Ws(a,c,l,h,o,u,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==i&&M!==r&&Ws(a,c,l,h,o,u,M.x,M.y)&&Yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=d;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=p&&S!==i&&S!==r&&Ws(a,c,l,h,o,u,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=p&&M!==i&&M!==r&&Ws(a,c,l,h,o,u,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ld(n,A){let t=n;do{let e=t.prev,i=t.next.next;!vs(e,i)&&Xu(e,t,t.next,i)&&dr(e,i)&&dr(i,e)&&(A.push(e.i,t.i,i.i),pr(t),pr(t.next),t=n=i),t=t.next}while(t!==n);return Pi(t)}function Nd(n,A,t,e,i,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Wd(r,a)){let l=Yu(r,a);r=Pi(r,r.next),l=Pi(l,l.next),fr(r,A,t,e,i,s,0),fr(l,A,t,e,i,s,0);return}a=a.next}r=r.next}while(r!==n)}function Hd(n,A,t,e){let i=[];for(let s=0,r=A.length;s<r;s++){let a=A[s]*e,l=s<r-1?A[s+1]*e:n.length,o=Vu(n,a,l,e,!1);o===o.next&&(o.steiner=!0),i.push(Vd(o))}i.sort(Ud);for(let s=0;s<i.length;s++)t=Od(i[s],t);return t}function Ud(n,A){let t=n.x-A.x;if(t===0&&(t=n.y-A.y,t===0)){let e=(n.next.y-n.y)/(n.next.x-n.x),i=(A.next.y-A.y)/(A.next.x-A.x);t=e-i}return t}function Od(n,A){let t=Fd(n,A);if(!t)return A;let e=Yu(t,n);return Pi(e,e.next),Pi(t,t.next)}function Fd(n,A){let t=A,e=n.x,i=n.y,s=-1/0,r;if(vs(n,t))return t;do{if(vs(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=e&&h>s&&(s=h,r=t.x<t.next.x?t:t.next,h===e))return r}t=t.next}while(t!==A);if(!r)return null;let a=r,l=r.x,o=r.y,c=1/0;t=r;do{if(e>=t.x&&t.x>=l&&e!==t.x&&Wu(i<o?e:s,i,l,o,i<o?s:e,i,t.x,t.y)){let h=Math.abs(i-t.y)/(e-t.x);dr(t,n)&&(h<c||h===c&&(t.x>r.x||t.x===r.x&&zd(r,t)))&&(r=t,c=h)}t=t.next}while(t!==a);return r}function zd(n,A){return Yt(n.prev,n,A.prev)<0&&Yt(A.next,n,n.next)<0}function Gd(n,A,t,e){let i=n;do i.z===0&&(i.z=tc(i.x,i.y,A,t,e)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,kd(i)}function kd(n){let A,t=1;do{let e=n,i;n=null;let s=null;for(A=0;e;){A++;let r=e,a=0;for(let o=0;o<t&&(a++,r=r.nextZ,!!r);o++);let l=t;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||e.z<=r.z)?(i=e,e=e.nextZ,a--):(i=r,r=r.nextZ,l--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;e=r}s.nextZ=null,t*=2}while(A>1);return n}function tc(n,A,t,e,i){return n=(n-t)*i|0,A=(A-e)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,n|A<<1}function Vd(n){let A=n,t=n;do(A.x<t.x||A.x===t.x&&A.y<t.y)&&(t=A),A=A.next;while(A!==n);return t}function Wu(n,A,t,e,i,s,r,a){return(i-r)*(A-a)>=(n-r)*(s-a)&&(n-r)*(e-a)>=(t-r)*(A-a)&&(t-r)*(s-a)>=(i-r)*(e-a)}function Ws(n,A,t,e,i,s,r,a){return!(n===r&&A===a)&&Wu(n,A,t,e,i,s,r,a)}function Wd(n,A){return n.next.i!==A.i&&n.prev.i!==A.i&&!Xd(n,A)&&(dr(n,A)&&dr(A,n)&&Yd(n,A)&&(Yt(n.prev,n,A.prev)||Yt(n,A.prev,A))||vs(n,A)&&Yt(n.prev,n,n.next)>0&&Yt(A.prev,A,A.next)>0)}function Yt(n,A,t){return(A.y-n.y)*(t.x-A.x)-(A.x-n.x)*(t.y-A.y)}function vs(n,A){return n.x===A.x&&n.y===A.y}function Xu(n,A,t,e){let i=Sa(Yt(n,A,t)),s=Sa(Yt(n,A,e)),r=Sa(Yt(t,e,n)),a=Sa(Yt(t,e,A));return!!(i!==s&&r!==a||i===0&&ba(n,t,A)||s===0&&ba(n,e,A)||r===0&&ba(t,n,e)||a===0&&ba(t,A,e))}function ba(n,A,t){return A.x<=Math.max(n.x,t.x)&&A.x>=Math.min(n.x,t.x)&&A.y<=Math.max(n.y,t.y)&&A.y>=Math.min(n.y,t.y)}function Sa(n){return n>0?1:n<0?-1:0}function Xd(n,A){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==A.i&&t.next.i!==A.i&&Xu(t,t.next,n,A))return!0;t=t.next}while(t!==n);return!1}function dr(n,A){return Yt(n.prev,n,n.next)<0?Yt(n,A,n.next)>=0&&Yt(n,n.prev,A)>=0:Yt(n,A,n.prev)<0||Yt(n,n.next,A)<0}function Yd(n,A){let t=n,e=!1,i=(n.x+A.x)/2,s=(n.y+A.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(e=!e),t=t.next;while(t!==n);return e}function Yu(n,A){let t=ec(n.i,n.x,n.y),e=ec(A.i,A.x,A.y),i=n.next,s=A.prev;return n.next=A,A.prev=n,t.next=i,i.prev=t,e.next=t,t.prev=e,s.next=e,e.prev=s,e}function Xh(n,A,t,e){let i=ec(n,A,t);return e?(i.next=e.next,i.prev=e,e.next.prev=i,e.next=i):(i.prev=i,i.next=i),i}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ec(n,A,t){return{i:n,x:A,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qd(n,A,t,e){let i=0;for(let s=A,r=t-e;s<t;s+=e)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var nc=class{static triangulate(A,t,e=2){return Cd(A,t,e)}},Fn=class n{static area(A){let t=A.length,e=0;for(let i=t-1,s=0;s<t;i=s++)e+=A[i].x*A[s].y-A[s].x*A[i].y;return e*.5}static isClockWise(A){return n.area(A)<0}static triangulateShape(A,t){let e=[],i=[],s=[];Yh(A),qh(e,A);let r=A.length;t.forEach(Yh);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,qh(e,t[l]);let a=nc.triangulate(e,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Yh(n){let A=n.length;A>2&&n[A-1].equals(n[0])&&n.pop()}function qh(n,A){for(let t=0;t<A.length;t++)n.push(A[t].x),n.push(A[t].y)}var Ms=class n extends Ja{constructor(A=1,t=0){let e=(1+Math.sqrt(5))/2,i=[-1,e,0,1,e,0,-1,-e,0,1,-e,0,0,-1,e,0,1,e,0,-1,-e,0,1,-e,e,0,-1,e,0,1,-e,0,-1,-e,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,t),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:t}}static fromJSON(A){return new n(A.radius,A.detail)}};var ti=class n extends Bt{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,r=t/2,a=Math.floor(e),l=Math.floor(i),o=a+1,c=l+1,h=A/a,u=t/l,f=[],m=[],y=[],p=[];for(let d=0;d<c;d++){let _=d*u-r;for(let S=0;S<o;S++){let M=S*h-s;m.push(M,-_,0),y.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let S=_+o*d,M=_+o*(d+1),P=_+1+o*(d+1),T=_+1+o*d;f.push(S,M,T),f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new QA(m,3)),this.setAttribute("normal",new QA(y,3)),this.setAttribute("uv",new QA(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},Di=class n extends Bt{constructor(A=.5,t=1,e=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:t,thetaSegments:e,phiSegments:i,thetaStart:s,thetaLength:r},e=Math.max(3,e),i=Math.max(1,i);let a=[],l=[],o=[],c=[],h=A,u=(t-A)/i,f=new L,m=new EA;for(let y=0;y<=i;y++){for(let p=0;p<=e;p++){let d=s+p/e*r;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),o.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}h+=u}for(let y=0;y<i;y++){let p=y*(e+1);for(let d=0;d<e;d++){let _=d+p,S=_,M=_+e+1,P=_+e+2,T=_+1;a.push(S,M,T),a.push(M,P,T)}}this.setIndex(a),this.setAttribute("position",new QA(l,3)),this.setAttribute("normal",new QA(o,3)),this.setAttribute("uv",new QA(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}};var Ue=class n extends Bt{constructor(A=1,t=32,e=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:t,heightSegments:e,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),e=Math.max(2,Math.floor(e));let l=Math.min(r+a,Math.PI),o=0,c=[],h=new L,u=new L,f=[],m=[],y=[],p=[];for(let d=0;d<=e;d++){let _=[],S=d/e,M=r+S*a,P=A*Math.cos(M),T=Math.sqrt(A*A-P*P),g=0;d===0&&r===0?g=.5/t:d===e&&l===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let H=E/t,C=i+H*s;h.x=-T*Math.cos(C),h.y=P,h.z=T*Math.sin(C),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),p.push(H+g,1-S),_.push(o++)}c.push(_)}for(let d=0;d<e;d++)for(let _=0;_<t;_++){let S=c[d][_+1],M=c[d][_],P=c[d+1][_],T=c[d+1][_+1];(d!==0||r>0)&&f.push(S,M,T),(d!==e-1||l<Math.PI)&&f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new QA(m,3)),this.setAttribute("normal",new QA(y,3)),this.setAttribute("uv",new QA(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var mr=class n extends Bt{constructor(A=1,t=.4,e=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:t,radialSegments:e,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},e=Math.floor(e),i=Math.floor(i);let l=[],o=[],c=[],h=[],u=new L,f=new L,m=new L;for(let y=0;y<=e;y++){let p=r+y/e*a;for(let d=0;d<=i;d++){let _=d/i*s;f.x=(A+t*Math.cos(p))*Math.cos(_),f.y=(A+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),u.x=A*Math.cos(_),u.y=A*Math.sin(_),m.subVectors(f,u).normalize(),c.push(m.x,m.y,m.z),h.push(d/i),h.push(y/e)}}for(let y=1;y<=e;y++)for(let p=1;p<=i;p++){let d=(i+1)*y+p-1,_=(i+1)*(y-1)+p-1,S=(i+1)*(y-1)+p,M=(i+1)*y+p;l.push(d,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new QA(o,3)),this.setAttribute("normal",new QA(c,3)),this.setAttribute("uv",new QA(h,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc,A.thetaStart,A.thetaLength)}};var gr=class extends Bt{constructor(A=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:A},A!==null){let t=[],e=new Set,i=new L,s=new L;if(A.index!==null){let r=A.attributes.position,a=A.index,l=A.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let o=0,c=l.length;o<c;++o){let h=l[o],u=h.start,f=h.count;for(let m=u,y=u+f;m<y;m+=3)for(let p=0;p<3;p++){let d=a.getX(m+p),_=a.getX(m+(p+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,_),Zh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=A.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let o=0;o<3;o++){let c=3*a+o,h=3*a+(o+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,h),Zh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new QA(t,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}};function Zh(n,A,t){let e=`${n.x},${n.y},${n.z}-${A.x},${A.y},${A.z}`,i=`${A.x},${A.y},${A.z}-${n.x},${n.y},${n.z}`;return t.has(e)===!0||t.has(i)===!0?!1:(t.add(e),t.add(i),!0)}function Hi(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];if(Jh(i))i.isRenderTargetTexture?($A("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone();else if(Array.isArray(i))if(Jh(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();A[t][e]=s}else A[t][e]=i.slice();else A[t][e]=i}}return A}function Pe(n){let A={};for(let t=0;t<n.length;t++){let e=Hi(n[t]);for(let i in e)A[i]=e[i]}return A}function Jh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zd(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function Hc(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gt.workingColorSpace}var qu={clone:Hi,merge:Pe},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends $e{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Hi(A.uniforms),this.uniformsGroups=Zd(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}fromJSON(A,t){if(super.fromJSON(A,t),A.uniforms!==void 0)for(let e in A.uniforms){let i=A.uniforms[e];switch(this.uniforms[e]={},i.type){case"t":this.uniforms[e].value=t[i.value]||null;break;case"c":this.uniforms[e].value=new tt().setHex(i.value);break;case"v2":this.uniforms[e].value=new EA().fromArray(i.value);break;case"v3":this.uniforms[e].value=new L().fromArray(i.value);break;case"v4":this.uniforms[e].value=new Wt().fromArray(i.value);break;case"m3":this.uniforms[e].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[e].value=new mt().fromArray(i.value);break;default:this.uniforms[e].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let e in A.extensions)this.extensions[e]=A.extensions[e];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},no=class extends je{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends $e{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new EA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}};var jt=class extends $e{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new EA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},io=class extends $e{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},so=class extends $e{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function es(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function Ea(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ei=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let r;t:{n:if(!(A<i)){for(let a=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===a)break;if(s=i,i=t[++e],A<i)break A}r=t.length;break t}if(!(A>=s)){let a=t[1];A<a&&(e=2,s=a);for(let l=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===l)break;if(i=s,s=t[--e-1],A>=s)break A}r=e,e=0;break t}break e}for(;e<r;){let a=e+r>>>1;A<t[a]?r=a:e=a+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)t[r]=e[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends ei{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:s=A,a=2*t-e;break;case jl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=A,a=e}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:r=A,l=2*e-t;break;case jl:r=1,l=e+i[1]-i[0];break;default:r=A-1,l=t}let o=(e-t)*.5,c=this.valueSize;this._weightPrev=o/(t-a),this._weightNext=o/(l-e),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(e-t)/(i-t),y=m*m,p=y*m,d=-u*p+2*u*y-u*m,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let P=0;P!==a;++P)s[P]=d*r[c+P]+_*r[o+P]+S*r[l+P]+M*r[h+P];return s}},ao=class extends ei{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=(e-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[o+u]*h+r[l+u]*c;return s}},oo=class extends ei{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},lo=class extends ei{interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=A*a,o=l-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let m=(e-t)/(i-t),y=1-m;for(let p=0;p!==a;++p)s[p]=r[o+p]*y+r[l+p]*m;return s}let u=a*2,f=A-1;for(let m=0;m!==a;++m){let y=r[o+m],p=r[l+m],d=f*u+m*2,_=h[d],S=h[d+1],M=A*u+m*2,P=c[M],T=c[M+1],g=Qd(e,t,_,P,i);s[m]=Zu(g,y,S,T,p)}return s}};function Zu(n,A,t,e,i){let s=1-n;return s*s*s*A+3*s*s*n*t+3*s*n*n*e+n*n*n*i}function $d(n,A,t,e,i){let s=1-n;return 3*s*s*(t-A)+6*s*n*(e-t)+3*n*n*(i-e)}function Qd(n,A,t,e,i){let s=(n-A)/(i-A);for(let r=0;r<8;r++){let a=Zu(s,A,t,e,i)-n;if(Math.abs(a)<1e-10)break;let l=$d(s,A,t,e,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ye=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=es(t,this.TimeBufferType),this.values=es(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:es(A.times,Array),values:es(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i),Ea(A.settings)&&(e.settings={inTangents:es(A.settings.inTangents,Array),outTangents:es(A.settings.outTangents,Array)})}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new oo(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new ao(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ro(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let t=new lo(this.times,this.values,this.getValueSize(),A);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(A){let t;switch(A){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case Kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return $A("KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A;Ea(this.settings)&&(Kh(this.settings.inTangents,A),Kh(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A;Ea(this.settings)&&($h(this.settings.inTangents,A),$h(this.settings.outTangents,A))}return this}trim(A,t){let e=this.times,i=e.length,s=0,r=i-1;for(;s!==i&&e[s]<A;)++s;for(;r!==-1&&e[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=e.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&(At("KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let l=e[a];if(typeof l=="number"&&isNaN(l)){At("KeyframeTrack: Time is not a valid number.",this,a,l),A=!1;break}if(r!==null&&r>l){At("KeyframeTrack: Out of order keys.",this,a,l,r),A=!1;break}r=l}if(i!==void 0&&Vf(i))for(let a=0,l=i.length;a!==l;++a){let o=i[a];if(isNaN(o)){At("KeyframeTrack: Value is not a valid number.",this,a,o),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===Da,s=A.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=A[a],c=A[a+1];if(o!==c&&(a!==1||o!==A[0]))if(i)l=!0;else{let h=a*e,u=h-e,f=h+e;for(let m=0;m!==e;++m){let y=t[h+m];if(y!==t[u+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==r){A[r]=A[a];let h=a*e,u=r*e;for(let f=0;f!==e;++f)t[u+f]=t[h+f]}++r}}if(s>0){A[r]=A[s];for(let a=s*e,l=r*e,o=0;o!==e;++o)t[l+o]=t[a+o];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=t.slice(0,r*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,Ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kh(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]+=A}function $h(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]*=A}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=za;var ni=class extends Ye{constructor(A,t,e){super(A,t,e)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Js;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}};co.prototype.ValueTypeName="color";var ho=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}};ho.prototype.ValueTypeName="number";var uo=class extends ei{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(e-t)/(i-t),o=A*a;for(let c=o+a;o!==c;o+=4)de.slerpFlat(s,0,r,o-a,r,o,l);return s}},_r=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}InterpolantFactoryMethodLinear(A){return new uo(this.times,this.values,this.getValueSize(),A)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Ye{constructor(A,t,e){super(A,t,e)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Js;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}};fo.prototype.ValueTypeName="vector";var Ca={enabled:!1,files:{},add:function(n,A){this.enabled!==!1&&(Qh(n)||(this.files[n]=A))},get:function(n){if(this.enabled!==!1&&!Qh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Qh(n){try{let A=n.slice(n.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var po=class{constructor(A,t,e){let i=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return o.push(c,h),this},this.removeHandler=function(c){let h=o.indexOf(c);return h!==-1&&o.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=o.length;h<u;h+=2){let f=o[h],m=o[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new po,ws=class{constructor(A){this.manager=A!==void 0?A:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=new WeakMap,mo=class extends ws{constructor(A){super(A)}load(A,t,e,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,r=Ca.get(`image:${A}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(A),setTimeout(function(){t&&t(r),s.manager.itemEnd(A)},0);else{let h=ns.get(r);h===void 0&&(h=[],ns.set(r,h)),h.push({onLoad:t,onError:i})}return r}let a=hs("img");function l(){c(),t&&t(this);let h=ns.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}ns.delete(this),s.manager.itemEnd(A)}function o(h){c(),i&&i(h),Ca.remove(`image:${A}`);let u=ns.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(h)}ns.delete(this),s.manager.itemError(A),s.manager.itemEnd(A)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",o,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",o,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ca.add(`image:${A}`,a),s.manager.itemStart(A),a.fetchPriority=this.priority,a.src=A,a}};var xr=class extends ws{constructor(A){super(A)}load(A,t,e,i){let s=new pe,r=new mo(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(A,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},e,i),s}},yr=class extends ne{static registerNode(A){this.prototype._lightNode=A}constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(A),this.intensity=t}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends yr{constructor(A,t,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}toJSON(A){let t=super.toJSON(A);return t.object.groundColor=this.groundColor.getHex(),t}},Jl=new mt,jh=new L,Au=new L,go=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new EA(512,512),this.mapType=Oe,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new EA(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera;jh.setFromMatrixPosition(A.matrixWorld),t.position.copy(jh),Au.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(A,t,e,i){Jl.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.setFromProjectionMatrix(Jl,A.coordinateSystem,A.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,o=i?i.y/s.y:0;A.coordinateSystem===cs||A.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+o,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+o,0,0,.5,.5,0,0,0,1),t.multiply(Jl)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Ta=new L,Pa=new de,yn=new L,Mr=class extends ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(Ta,Pa,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Pa,yn.set(1,1,1)).invert()}updateWorldMatrix(A,t,e=!1){super.updateWorldMatrix(A,t,e),this.matrixWorld.decompose(Ta,Pa,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Pa,yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qn=new L,tu=new EA,eu=new EA,Ie=class extends Mr{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(rs*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-A/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-A/Qn.z)}getViewSize(A,t){return this.getViewBounds(A,tu,eu),t.subVectors(eu,tu)}setViewOffset(A,t,e,i,s,r){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(rs*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,o=r.fullHeight;s+=r.offsetX*i/l,t-=r.offsetY*e/o,i*=r.width/l,e*=r.height/o}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wr=class extends Mr{constructor(A=-1,t=1,e=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,r=e+A,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,r=s+o*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ic=class extends go{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends yr{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.target=new ne,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=-90,ss=1,bs=class extends ne{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(is,ss,A,t);i.layers=this.layers,this.add(i);let s=new Ie(is,ss,A,t);s.layers=this.layers,this.add(s);let r=new Ie(is,ss,A,t);r.layers=this.layers,this.add(r);let a=new Ie(is,ss,A,t);a.layers=this.layers,this.add(a);let l=new Ie(is,ss,A,t);l.layers=this.layers,this.add(l);let o=new Ie(is,ss,A,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,r,a,l]=t;for(let o of t)this.remove(o);if(A===Ze)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(A===cs)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let o of t)this.add(o),o.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,l,o,c]=this.children,h=A.getRenderTarget(),u=A.getActiveCubeFace(),f=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let y=e.texture.mipmapsAutoUpdate;e.texture.mipmapsAutoUpdate=!1;let p=!1;A.isWebGLRenderer===!0?p=A.state.buffers.depth.getReversed():p=A.reversedDepthBuffer,A.setRenderTarget(e,0,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,s),A.setRenderTarget(e,1,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,r),A.setRenderTarget(e,2,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,a),A.setRenderTarget(e,3,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,l),A.setRenderTarget(e,4,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,o),e.texture.mipmapsAutoUpdate=y,A.setRenderTarget(e,5,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,c),A.setRenderTarget(h,u,f),A.xr.enabled=m,e.texture.needsPMREMUpdate=!0}},_o=class extends Ie{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",jd=new RegExp("["+Uc+"]","g"),Oc="[^"+Uc+"]",Ap="[^"+Uc.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",Oc),ep=/(WCOD+)?/.source.replace("WCOD",Ap),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),sp=new RegExp("^"+tp+ep+np+ip+"$"),rp=["material","materials","bones","map"],sc=class{constructor(A,t,e){let i=e||Gt.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},Gt=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(A){let t=sp.exec(A);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);rp.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let l=e(a.children);if(l)return l}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){$A("PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let o=t.objectIndex;switch(e){case"materials":if(!A.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let c=0;c<A.length;c++)if(A[c].name===o){o=c;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(o!==void 0){if(A[o]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[o]}}let r=A[i];if(r===void 0){let o=t.nodeName;At("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=sc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var nu=new mt,Sr=class{constructor(A,t,e=0,i=1/0){this.ray=new Hn(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return nu.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nu),this}intersectObject(A,t=!0,e=[]){return rc(A,this,e,t),e.sort(iu),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)rc(A[i],this,e,t);return e.sort(iu),e}};function iu(n,A){return n.distance-A.distance}function rc(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)rc(s[r],A,t,!0)}}var si=class{constructor(A=1,t=0,e=0){this.radius=A,this.phi=t,this.theta=e}set(A,t,e){return this.radius=A,this.phi=t,this.theta=e,this}copy(A){return this.radius=A.radius,this.phi=A.phi,this.theta=A.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,t,e){return this.radius=Math.sqrt(A*A+t*t+e*e),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(A,e),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wc=class Wc{constructor(A,t,e,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,t,e,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,t=0){for(let e=0;e<4;e++)this.elements[e]=A[e+t];return this}set(A,t,e,i){let s=this.elements;return s[0]=A,s[2]=t,s[1]=e,s[3]=i,this}};Wc.prototype.isMatrix2=!0;var ac=Wc;var Er=class extends bi{constructor(A=10,t=10,e=4473924,i=8947848){e=new tt(e),i=new tt(i);let s=t/2,r=A/t,a=A/2,l=[],o=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=r){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let y=u===s?e:i;y.toArray(o,f),f+=3,y.toArray(o,f),f+=3,y.toArray(o,f),f+=3,y.toArray(o,f),f+=3}let c=new Bt;c.setAttribute("position",new QA(l,3)),c.setAttribute("color",new QA(o,3));let h=new Ai({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Tr=class extends hn{constructor(A,t=null){super(),this.object=A,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(A){this.domElement!==null&&this.disconnect(),this.domElement=A}disconnect(){}dispose(){}update(){}};function Fc(n,A,t,e){let i=ap(e);switch(t){case bc:return n*A;case To:return n*A/i.components*i.byteLength;case Po:return n*A/i.components*i.byteLength;case ci:return n*A*2/i.components*i.byteLength;case Do:return n*A*2/i.components*i.byteLength;case Sc:return n*A*3/i.components*i.byteLength;case pn:return n*A*4/i.components*i.byteLength;case Ro:return n*A*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Ir:case Br:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Io:case Lo:return Math.max(n,16)*Math.max(A,8)/4;case Co:case Bo:return Math.max(n,8)*Math.max(A,8)/2;case No:case Ho:case Oo:case Fo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Uo:case Lr:case zo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case ko:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case tl:case el:case nl:return Math.ceil(n/4)*Math.ceil(A/4)*16;case il:case sl:return Math.ceil(n/4)*Math.ceil(A/4)*8;case Nr:case rl:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(n){switch(n){case Oe:case yc:return{byteLength:1,components:1};case Ts:case vc:case dn:return{byteLength:2,components:1};case So:case Eo:return{byteLength:2,components:4};case fn:case bo:case An:return{byteLength:4,components:1};case Mc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?$A("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _f(){let n=null,A=!1,t=null,e=null;function i(s,r){e=n.requestAnimationFrame(i),t(s,r)}return{start:function(){A!==!0&&t!==null&&n!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lp(n){let A=new WeakMap;function t(a,l){let o=a.array,c=a.usage,h=o.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,o,c),a.onUploadCallback();let f;if(o instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&o instanceof Float16Array)f=n.HALF_FLOAT;else if(o instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=n.SHORT;else if(o instanceof Uint32Array)f=n.UNSIGNED_INT;else if(o instanceof Int32Array)f=n.INT;else if(o instanceof Int8Array)f=n.BYTE;else if(o instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:u,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:h}}function e(a,l,o){let c=l.array,h=l.updateRanges;if(n.bindBuffer(o,a),h.length===0)n.bufferSubData(o,0,c);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],y=h[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let y=h[f];n.bufferSubData(o,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=A.get(a);l&&(n.deleteBuffer(l.buffer),A.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=A.get(a);(!c||c.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let o=A.get(a);if(o===void 0)A.set(a,t(a,l));else if(o.version<a.version){if(o.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(o.buffer,a,l),o.version=a.version}}return{get:i,remove:s,update:r}}var cp=`#ifdef USE_ALPHAHASH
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
}`,ut={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:dp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:wp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Pp,color_fragment:Dp,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Ip,common:Bp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Np,displacementmap_vertex:Hp,emissivemap_fragment:Up,emissivemap_pars_fragment:Op,colorspace_fragment:Fp,colorspace_pars_fragment:zp,envmap_fragment:Gp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Vp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:tm,envmap_vertex:Xp,fog_vertex:Yp,fog_pars_vertex:qp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:$p,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:jp,lights_pars_begin:Am,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:_m,map_particle_pars_fragment:xm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:wm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Hm,opaque_fragment:Um,packing:Om,premultiplied_alpha_fragment:Fm,project_vertex:zm,dithering_fragment:Gm,dithering_pars_fragment:km,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:Ym,shadowmap_vertex:qm,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:Km,skinning_vertex:$m,skinnormal_vertex:Qm,specularmap_fragment:jm,specularmap_pars_fragment:A0,tonemapping_fragment:t0,tonemapping_pars_fragment:e0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:l0,background_frag:c0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:_0,equirect_vert:x0,equirect_frag:y0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:w0,meshbasic_frag:b0,meshlambert_vert:S0,meshlambert_frag:E0,meshmatcap_vert:T0,meshmatcap_frag:P0,meshnormal_vert:D0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:I0,meshphysical_vert:B0,meshphysical_frag:L0,meshtoon_vert:N0,meshtoon_frag:H0,points_vert:U0,points_frag:O0,shadow_vert:F0,shadow_frag:z0,sprite_vert:G0,sprite_frag:k0},LA={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new EA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new EA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},En={basic:{uniforms:Pe([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Pe([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Pe([LA.common,LA.specularmap,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,LA.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Pe([LA.common,LA.envmap,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.roughnessmap,LA.metalnessmap,LA.fog,LA.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Pe([LA.common,LA.aomap,LA.lightmap,LA.emissivemap,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.gradientmap,LA.fog,LA.lights,{emissive:{value:new tt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Pe([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,LA.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Pe([LA.points,LA.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Pe([LA.common,LA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Pe([LA.common,LA.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Pe([LA.common,LA.bumpmap,LA.normalmap,LA.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Pe([LA.sprite,LA.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Pe([LA.common,LA.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Pe([LA.lights,LA.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};En.physical={uniforms:Pe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new EA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new EA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new EA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var ol={r:0,b:0,g:0},V0=new mt,xf=new rt;xf.set(-1,0,0,0,1,0,0,0,1);function W0(n,A,t,e,i,s){let r=new tt(0),a=i===!0?0:1,l,o,c=null,h=0,u=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let M=_.backgroundBlurriness>0;S=A.get(S,M)}return S}function m(_){let S=!1,M=f(_);M===null?p(r,a):M&&M.isColor&&(p(M,1),S=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,S){let M=f(S);M&&M.isCubeTexture?(o===void 0&&(o=new ct(new We(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Hi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(P,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(o)),o.material.uniforms.envMap.value=M,o.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(xf),o.material.toneMapped=gt.getTransfer(M.colorSpace)!==Ct,(c!==M||h!==M.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ct(new ti(2,2),new je({name:"BackgroundMaterial",uniforms:Hi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(ol,Hc(n)),t.buffers.color.setClear(ol.r,ol.g,ol.b,S,s)}function d(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,S=1){r.set(_),a=S,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(r,a)},render:m,addToRenderList:y,dispose:d}}function X0(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=u(null),s=i,r=!1;function a(U,F,V,I,Z){let tA=!1,K=h(U,I,V,F);s!==K&&(s=K,o(s.object)),tA=f(U,I,V,Z),tA&&m(U,I,V,Z),Z!==null&&A.update(Z,n.ELEMENT_ARRAY_BUFFER),(tA||r)&&(r=!1,M(U,F,V,I),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(Z).buffer))}function l(){return n.createVertexArray()}function o(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function h(U,F,V,I){let Z=I.wireframe===!0,tA=e[F.id];tA===void 0&&(tA={},e[F.id]=tA);let K=U.isInstancedMesh===!0?U.id:0,dA=tA[K];dA===void 0&&(dA={},tA[K]=dA);let eA=dA[V.id];eA===void 0&&(eA={},dA[V.id]=eA);let hA=eA[Z];return hA===void 0&&(hA=u(l()),eA[Z]=hA),hA}function u(U){let F=[],V=[],I=[];for(let Z=0;Z<t;Z++)F[Z]=0,V[Z]=0,I[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:I,object:U,attributes:{},index:null}}function f(U,F,V,I){let Z=s.attributes,tA=F.attributes,K=0,dA=V.getAttributes();for(let eA in dA)if(dA[eA].location>=0){let fA=Z[eA],zA=tA[eA];if(zA===void 0&&(eA==="instanceMatrix"&&U.instanceMatrix&&(zA=U.instanceMatrix),eA==="instanceColor"&&U.instanceColor&&(zA=U.instanceColor)),fA===void 0||fA.attribute!==zA||zA&&fA.data!==zA.data)return!0;K++}return s.attributesNum!==K||s.index!==I}function m(U,F,V,I){let Z={},tA=F.attributes,K=0,dA=V.getAttributes();for(let eA in dA)if(dA[eA].location>=0){let fA=tA[eA];fA===void 0&&(eA==="instanceMatrix"&&U.instanceMatrix&&(fA=U.instanceMatrix),eA==="instanceColor"&&U.instanceColor&&(fA=U.instanceColor));let zA={};zA.attribute=fA,fA&&fA.data&&(zA.data=fA.data),Z[eA]=zA,K++}s.attributes=Z,s.attributesNum=K,s.index=I}function y(){let U=s.newAttributes;for(let F=0,V=U.length;F<V;F++)U[F]=0}function p(U){d(U,0)}function d(U,F){let V=s.newAttributes,I=s.enabledAttributes,Z=s.attributeDivisors;V[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),Z[U]!==F&&(n.vertexAttribDivisor(U,F),Z[U]=F)}function _(){let U=s.newAttributes,F=s.enabledAttributes;for(let V=0,I=F.length;V<I;V++)F[V]!==U[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function S(U,F,V,I,Z,tA,K){K===!0?n.vertexAttribIPointer(U,F,V,Z,tA):n.vertexAttribPointer(U,F,V,I,Z,tA)}function M(U,F,V,I){y();let Z=I.attributes,tA=V.getAttributes(),K=F.defaultAttributeValues;for(let dA in tA){let eA=tA[dA];if(eA.location>=0){let hA=Z[dA];if(hA===void 0&&(dA==="instanceMatrix"&&U.instanceMatrix&&(hA=U.instanceMatrix),dA==="instanceColor"&&U.instanceColor&&(hA=U.instanceColor)),hA!==void 0){let fA=hA.normalized,zA=hA.itemSize,et=A.get(hA);if(et===void 0)continue;let sA=et.buffer,RA=et.type,NA=et.bytesPerElement,ZA=RA===n.INT||RA===n.UNSIGNED_INT||hA.gpuType===bo;if(hA.isInterleavedBufferAttribute){let TA=hA.data,jA=TA.isInterleavedBuffer===!0?TA.stride:TA.itemSize,Lt=hA.offset;if(TA.isInstancedInterleavedBuffer||TA.isInstancedBufferAttribute){for(let JA=0;JA<eA.locationSize;JA++)d(eA.location+JA,TA.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=TA.meshPerAttribute*TA.count)}else for(let JA=0;JA<eA.locationSize;JA++)p(eA.location+JA);n.bindBuffer(n.ARRAY_BUFFER,sA);for(let JA=0;JA<eA.locationSize;JA++)S(eA.location+JA,zA/eA.locationSize,RA,fA,jA*NA,(Lt+zA/eA.locationSize*JA)*NA,ZA)}else{if(hA.isInstancedBufferAttribute){for(let TA=0;TA<eA.locationSize;TA++)d(eA.location+TA,hA.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=hA.meshPerAttribute*hA.count)}else for(let TA=0;TA<eA.locationSize;TA++)p(eA.location+TA);n.bindBuffer(n.ARRAY_BUFFER,sA);for(let TA=0;TA<eA.locationSize;TA++)S(eA.location+TA,zA/eA.locationSize,RA,fA,zA*NA,zA/eA.locationSize*TA*NA,ZA)}}else if(K!==void 0){let fA=K[dA];if(fA!==void 0)switch(fA.length){case 2:n.vertexAttrib2fv(eA.location,fA);break;case 3:n.vertexAttrib3fv(eA.location,fA);break;case 4:n.vertexAttrib4fv(eA.location,fA);break;default:n.vertexAttrib1fv(eA.location,fA)}}}}_()}function P(){H();for(let U in e){let F=e[U];for(let V in F){let I=F[V];for(let Z in I){let tA=I[Z];for(let K in tA)c(tA[K].object),delete tA[K];delete I[Z]}}delete e[U]}}function T(U){if(e[U.id]===void 0)return;let F=e[U.id];for(let V in F){let I=F[V];for(let Z in I){let tA=I[Z];for(let K in tA)c(tA[K].object),delete tA[K];delete I[Z]}}delete e[U.id]}function g(U){for(let F in e){let V=e[F];for(let I in V){let Z=V[I];if(Z[U.id]===void 0)continue;let tA=Z[U.id];for(let K in tA)c(tA[K].object),delete tA[K];delete Z[U.id]}}}function E(U){for(let F in e){let V=e[F],I=U.isInstancedMesh===!0?U.id:0,Z=V[I];if(Z!==void 0){for(let tA in Z){let K=Z[tA];for(let dA in K)c(K[dA].object),delete K[dA];delete Z[tA]}delete V[I],Object.keys(V).length===0&&delete e[F]}}}function H(){C(),r=!0,s!==i&&(s=i,o(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:H,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function Y0(n,A,t){let e;function i(l){e=l}function s(l,o){n.drawArrays(e,l,o),t.update(o,e,1)}function r(l,o,c){c!==0&&(n.drawArraysInstanced(e,l,o,c),t.update(o,e,c))}function a(l,o,c){if(c===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,l,0,o,0,c);let u=0;for(let f=0;f<c;f++)u+=o[f];t.update(u,e,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function q0(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let g=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==pn&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let E=g===dn&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(g!==Oe&&g!==An&&!E&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",c=l(o);c!==o&&($A("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$A("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$A("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:P,samples:T}}function Z0(n){let A=this,t=null,e=0,i=!1,s=!1,r=new Ce,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||e!==0||i;return i=u,e=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!i||m===null||m.length===0||s&&!p)s?c(null):o();else{let _=s?0:e,S=_*4,M=d.clippingState||null;l.value=M,M=c(m,u,S,f);for(let P=0;P!==S;++P)M[P]=t[P];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function c(h,u,f,m){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let d=f+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,M=f;S!==y;++S,M+=4)r.copy(h[S]).applyMatrix4(_,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return A.numPlanes=y,A.numIntersection=0,p}}var Fr=class extends Ve{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new rr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new We(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Hi(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Le,blending:Ci});s.uniforms.tEquirect.value=t;let r=new ct(i,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Be),new bs(1,10,this).update(A,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,t=!0,e=!0,i=!0){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(t,e,i);A.setRenderTarget(s)}},Ku=256,J0=3,K0=20,yf=256,vf=16,$0=3,Q0=new L,j0=new tt,cl=class n{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bs(1,10,null),this._boxMesh=new ct(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,t=0,e=.1,i=100,s={}){let{size:r=256,position:a=Q0}=s,l=this._renderer;this._setSize(r);let o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=A.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(A.background=l.getClearColor(j0));let p=new bs(e,i,c);return p.position.copy(a),p.update(l,A),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,A.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(A,t){return t>0?1-Math.sqrt(1-A/t):0}_setSize(A){this._cubeSize=Math.max(Ku,Ic(A))}_fromTexture(A,t){A.mapping===Li||A.mapping===Es?this._setSize(A.image.length===0?Ku:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let e=t||this._allocateTarget();return this._textureToCubemap(A),this._applyPMREM(e),e}_allocateTarget(){let A=this._cubeSize,t=$u(A,!1,!1),e=Math.log2(A)-J0;for(let i=0;i<=e;i++)t.texture.mipmaps.push({width:A>>i,height:A>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(A=!1){let t=this._cubeSize,e=this._sourceTarget;return(e===null||e.width!==t||A&&e.depthBuffer===!1)&&(e!==null&&e.dispose(),this._sourceTarget=$u(t,!0,A)),this._sourceTarget}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(A,t,e){let i=this._boxMesh,s=this._cubeCamera;i.material=e,s.renderTarget=A,s.activeMipmapLevel=t;let r=A.width>>t;A.viewport.set(0,0,r,r),s.update(this._renderer,i),A.viewport.set(0,0,A.width,A.height)}_textureToCubemap(A){let t;A.mapping===Li||A.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qu()),t=this._equirectMaterial),t.uniforms.envMap.value=A,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=tg());let t=this._cubeSize,e=A.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vf);for(let r=0;r<=e;r++){let a=n.lodToRoughness(r,e);if(r>e-$0)s.roughness.value=a,this._renderCube(A,r,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(A,r,this._ggxMaterial)}}}_blur(A,t){this._blurMaterial===null&&(this._blurMaterial=eg());let e=this._blurMaterial,i=e.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(A,0,e),i.envMap.value=A.texture,this._renderCube(s,0,e)}};function $u(n,A,t){return new Fr(n,{minFilter:zn,generateMipmaps:A,type:dn,colorSpace:Ks,depthBuffer:t})}function zr(n,A,t){return new je({name:n,uniforms:A,vertexShader:ut.cube_vert,fragmentShader:t,side:Le,blending:Ci,depthTest:!1,depthWrite:!1})}function Ag(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function tg(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function eg(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Qu(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ng(n){let A=new WeakMap,t=new WeakMap,e=null;function i(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===vo||f===Mo)if(A.has(u)){let m=A.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Fr(m.height);return y.fromEquirectangularTexture(n,u),A.set(u,y),u.addEventListener("dispose",o),a(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===vo||f===Mo,y=f===Li||f===Es;if(m||y){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return e===null&&(e=new cl(n)),p=m?e.fromEquirectangular(u,p):e.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(e===null&&(e=new cl(n)),p=m?e.fromEquirectangular(u):e.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,f){return f===vo?u.mapping=Li:f===Mo&&(u.mapping=Es),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function o(u){let f=u.target;f.removeEventListener("dispose",o);let m=A.get(f);m!==void 0&&(A.delete(f),m.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){A=new WeakMap,t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:h}}function ig(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i=n.getExtension(e);return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&Xs("WebGLRenderer: "+e+" extension not supported."),i}}}function sg(n,A,t,e){let i={},s=new WeakMap,r=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&A.remove(m.index);for(let p in m.attributes)A.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],r.unregister(m);let y=s.get(m);y&&(A.remove(y),s.delete(m)),e.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),r.register(y,y.id,y),t.memory.geometries++),y}function c(m){let y=m.attributes;for(let p in y)A.update(y[p],n.ARRAY_BUFFER)}function h(m){let y=m.index,p=m.attributes.position,d=0;if(p===void 0)return;let _=y!==null?y.array.length:p.array.length/3-1,S=p.count>=65535?er:tr,M=new S(Math.ceil(_/3)*6,1),P=M.array;if(y!==null){let g=y.array;d=y.version;for(let E=0,H=0;E<_;E+=3){let C=g[E+0],U=g[E+1],F=g[E+2];P[H++]=C,P[H++]=U,P[H++]=U,P[H++]=F,P[H++]=F,P[H++]=C}}else{d=p.version;for(let g=0,E=0;g<_;g+=3){let H=g+0,C=g+1,U=g+2;P[E++]=H,P[E++]=C,P[E++]=C,P[E++]=U,P[E++]=U,P[E++]=H}}M.version=d;let T=s.get(m);T&&A.remove(T),s.set(m,M)}function u(m){let y=s.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:o,update:c,getWireframeAttribute:u,dispose:f}}function rg(n,A,t){let e;function i(h){e=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(e,u,s,h*r),t.update(u,e,1)}function o(h,u,f){f!==0&&(n.drawElementsInstanced(e,u,s,h*r,f),t.update(u,e,f))}function c(h,u,f){if(f===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,u,0,s,h,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,e,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=o,this.renderMultiDraw=c}function ag(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function og(n,A,t){let e=new WeakMap,i=new Wt;function s(r,a,l){let o=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=e.get(a);if(u===void 0||u.count!==h){let H=function(){g.dispose(),e.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=a.attributes.position.count*S,P=1;M>A.maxTextureSize&&(P=Math.ceil(M/A.maxTextureSize),M=A.maxTextureSize);let T=new Float32Array(M*P*4*h),g=new js(T,M,P,h);g.type=An,g.needsUpdate=!0;let E=S*4;for(let C=0;C<h;C++){let U=p[C],F=d[C],V=_[C],I=M*P*4*C;for(let Z=0;Z<U.count;Z++){let tA=Z*E;f===!0&&(i.fromBufferAttribute(U,Z),T[I+tA+0]=i.x,T[I+tA+1]=i.y,T[I+tA+2]=i.z,T[I+tA+3]=0),m===!0&&(i.fromBufferAttribute(F,Z),T[I+tA+4]=i.x,T[I+tA+5]=i.y,T[I+tA+6]=i.z,T[I+tA+7]=0),y===!0&&(i.fromBufferAttribute(V,Z),T[I+tA+8]=i.x,T[I+tA+9]=i.y,T[I+tA+10]=i.z,T[I+tA+11]=V.itemSize===4?i.w:1)}}u={count:h,texture:g,size:new EA(M,P)},e.set(a,u),a.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let y=0;y<o.length;y++)f+=o[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",o)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function lg(n,A,t,e,i){let s=new WeakMap;function r(o){let c=i.render.frame,h=o.geometry,u=A.get(o,h);if(s.get(u)!==c&&(A.update(u),s.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let f=o.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function l(o){let c=o.target;c.removeEventListener("dispose",l),e.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var cg={[fc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function hg(n,A,t,e,i,s){let r=new Ve(A,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,o=null,c=new Bt;c.setAttribute("position",new QA([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new QA([0,2,0,0,2,0],2));let h=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(c,h),f=new wr(-1,1,1,-1,0,1),m=null,y=null,p=!1,d,_=null,S=[],M=!1;this.setSize=function(P,T){r.setSize(P,T),a!==null&&a.setSize(P,T),l!==null&&l.setSize(P,T);for(let g=0;g<S.length;g++){let E=S[g];E.setSize&&E.setSize(P,T)}},this.setEffects=function(P){S=P,M=S.length>0&&S[0].isRenderPass===!0;let T=r.width,g=r.height;S.length>0&&a===null&&(a=new Ve(T,g,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(T,g,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&S.some(H=>H.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&o===null&&(o=new Un(T,g),s===!0&&(o.format=Gn,o.type=Ni)),r.dispose(),r.depthTexture=E?o:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let H=0;H<S.length;H++){let C=S[H];C.setSize&&C.setSize(T,g),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(o)}},this.begin=function(P,T){if(p||P.toneMapping===bn&&S.length===0)return!1;if(_=T,T!==null){let g=T.width,E=T.height;(r.width!==g||r.height!==E)&&this.setSize(g,E)}return M===!1&&P.setRenderTarget(r),d=P.toneMapping,P.toneMapping=bn,!0},this.hasRenderPass=function(){return M},this.end=function(P,T){P.toneMapping=d,p=!0;let g=r,E=a;for(let H=0;H<S.length;H++){let C=S[H];C.enabled!==!1&&(C.render(P,E,g,T),C.needsSwap!==!1&&(g=E,E=E===a?l:a))}if(m!==P.outputColorSpace||y!==P.toneMapping){m=P.outputColorSpace,y=P.toneMapping,h.defines={},gt.getTransfer(m)===Ct&&(h.defines.SRGB_TRANSFER="");let H=cg[y];H&&(h.defines[H]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,P.setRenderTarget(_),P.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Mf=new pe,wf=new Un(1,1),bf=new ar(1),Sf=new js,Ef=new Va,Tf=new rr,Af=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Ds(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=Af[i];if(s===void 0&&(s=new Float32Array(i),Af[i]=s),A!==0){e.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=t,n[r].toArray(s,a)}return s}function se(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function re(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function ul(n,A){let t=tf[A];t===void 0&&(t=new Int32Array(A),tf[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function ug(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function fg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(se(t,A))return;n.uniform2fv(this.addr,A),re(t,A)}}function dg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(se(t,A))return;n.uniform3fv(this.addr,A),re(t,A)}}function pg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(se(t,A))return;n.uniform4fv(this.addr,A),re(t,A)}}function mg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(se(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),re(t,A)}else{if(se(t,e))return;sf.set(e),n.uniformMatrix2fv(this.addr,!1,sf),re(t,e)}}function gg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(se(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),re(t,A)}else{if(se(t,e))return;nf.set(e),n.uniformMatrix3fv(this.addr,!1,nf),re(t,e)}}function _g(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(se(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),re(t,A)}else{if(se(t,e))return;ef.set(e),n.uniformMatrix4fv(this.addr,!1,ef),re(t,e)}}function xg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function yg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(se(t,A))return;n.uniform2iv(this.addr,A),re(t,A)}}function vg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(se(t,A))return;n.uniform3iv(this.addr,A),re(t,A)}}function Mg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(se(t,A))return;n.uniform4iv(this.addr,A),re(t,A)}}function wg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function bg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(se(t,A))return;n.uniform2uiv(this.addr,A),re(t,A)}}function Sg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(se(t,A))return;n.uniform3uiv(this.addr,A),re(t,A)}}function Eg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(se(t,A))return;n.uniform4uiv(this.addr,A),re(t,A)}}function fl(n){return n.version===0&&(n.compareFunction=Pc,n.needsUpdate=!0),n}function Tg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=fl(wf):s=Mf,t.setTexture2D(A||s,i)}function Pg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||Ef,i)}function Dg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=fl(bf):s=Tf,t.setTextureCube(A||s,i)}function Rg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||Sf,i)}function Cg(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return wg;case 36294:return bg;case 36295:return Sg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(n,A){n.uniform1fv(this.addr,A)}function Bg(n,A){let t=Ds(A,this.size,2);n.uniform2fv(this.addr,t)}function Lg(n,A){let t=Ds(A,this.size,3);n.uniform3fv(this.addr,t)}function Ng(n,A){let t=Ds(A,this.size,4);n.uniform4fv(this.addr,t)}function Hg(n,A){let t=Ds(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,A){let t=Ds(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Og(n,A){let t=Ds(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fg(n,A){n.uniform1iv(this.addr,A)}function zg(n,A){n.uniform2iv(this.addr,A)}function Gg(n,A){n.uniform3iv(this.addr,A)}function kg(n,A){n.uniform4iv(this.addr,A)}function Vg(n,A){n.uniform1uiv(this.addr,A)}function Wg(n,A){n.uniform2uiv(this.addr,A)}function Xg(n,A){n.uniform3uiv(this.addr,A)}function Yg(n,A){n.uniform4uiv(this.addr,A)}function qg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);se(e,s)||(n.uniform1iv(this.addr,s),re(e,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=fl(wf):r=Mf;for(let a=0;a!==i;++a)t.setTexture2D(A[a]||r,s[a])}function Zg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);se(e,s)||(n.uniform1iv(this.addr,s),re(e,s));for(let r=0;r!==i;++r)t.setTexture3D(A[r]||Ef,s[r])}function Jg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);se(e,s)||(n.uniform1iv(this.addr,s),re(e,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fl(bf):r=Tf;for(let a=0;a!==i;++a)t.setTextureCube(A[a]||r,s[a])}function Kg(n,A,t){let e=this.cache,i=A.length,s=ul(t,i);se(e,s)||(n.uniform1iv(this.addr,s),re(e,s));for(let r=0;r!==i;++r)t.setTexture2DArray(A[r]||Sf,s[r])}function $g(n){switch(n){case 5126:return Ig;case 35664:return Bg;case 35665:return Lg;case 35666:return Ng;case 35674:return Hg;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var qc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Zc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$g(t.type)}},Jc=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,t[a.id],e)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function rf(n,A){n.seq.push(A),n.map[A.id]=A}function Qg(n,A,t){let e=n.name,i=e.length;for(Xc.lastIndex=0;;){let s=Xc.exec(e),r=Xc.lastIndex,a=s[1],l=s[2]==="]",o=s[3];if(l&&(a=a|0),o===void 0||o==="["&&r+2===i){rf(t,o===void 0?new qc(a,n,A):new Zc(a,n,A));break}else{let h=t.map[a];h===void 0&&(h=new Jc(a),rf(t,h)),t=h}}}var Ps=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let a=A.getActiveUniform(t,r),l=A.getUniformLocation(t,a.name);Qg(a,l,this)}let i=[],s=[];for(let r of this.seq)r.type===A.SAMPLER_2D_SHADOW||r.type===A.SAMPLER_CUBE_SHADOW||r.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],l=e[a.id];l.needsUpdate!==!1&&a.setValue(A,l.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in t&&e.push(r)}return e}};function af(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var jg=37297,A1=0;function t1(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let r=i;r<s;r++){let a=r+1;e.push(`${a===A?">":" "} ${a}: ${t[r]}`)}return e.join(`
`)}var of=new rt;function e1(n){gt._getMatrix(of,gt.workingColorSpace,n);let A=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case $s:return[A,"LinearTransferOETF"];case Ct:return[A,"sRGBTransferOETF"];default:return $A("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function lf(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),s=(n.getShaderInfoLog(A)||"").trim();if(e&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t1(n.getShaderSource(A),a)}else return s}function n1(n,A){let t=e1(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[fc]:"Linear",[dc]:"Reinhard",[pc]:"Cineon",[Pr]:"ACESFilmic",[gc]:"AgX",[_c]:"Neutral",[mc]:"Custom"};function s1(n,A){let t=i1[A];return t===void 0?($A("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new L;function r1(){gt.getLuminanceCoefficients(ll);let n=ll.x.toFixed(4),A=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function o1(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function l1(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:a}}return t}function Or(n){return n!==""}function cf(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function hf(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(c1,h1)}function h1(n,A){let t=ut[A];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Kc(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(u1,f1)}function f1(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ff(n){let A=`precision ${n.precision} float;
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
#define LOW_PRECISION`),A}var d1={[Ri]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function p1(n){return d1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[Es]:"ENVMAP_MODE_REFRACTION"};function g1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[yo]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};function x1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_1[n.combine]||"ENVMAP_BLENDING_NONE"}function y1(n,A,t,e){let i=n.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,l=p1(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=g1(t),h=x1(t),u=a1(t),f=o1(s),m=i.createProgram(),y,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(y=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?ut.tonemapping_pars_fragment:"",t.toneMapping!==bn?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),r=Kc(r),r=cf(r,t),r=hf(r,t),a=Kc(a),a=cf(a,t),a=hf(a,t),r=uf(r),a=uf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+y+r,S=d+p+a,M=af(i,i.VERTEX_SHADER,_),P=af(i,i.FRAGMENT_SHADER,S);i.attachShader(m,M),i.attachShader(m,P),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(P)||"",I=U.trim(),Z=F.trim(),tA=V.trim(),K=!0,dA=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,M,P);else{let eA=lf(i,M,"vertex"),hA=lf(i,P,"fragment");At("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+eA+`
`+hA)}else I!==""?$A("WebGLProgram: Program Info Log:",I):(Z===""||tA==="")&&(dA=!1);dA&&(C.diagnostics={runnable:K,programLog:I,vertexShader:{log:Z,prefix:y},fragmentShader:{log:tA,prefix:p}})}i.deleteShader(M),i.deleteShader(P),g=new Ps(i,m),E=l1(i,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(m,jg)),H},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A1++,this.cacheKey=A,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=P,this}var v1=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,t,e){let i=this._getShaderCacheForMaterial(A);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new Qc(A),t.set(A,e)),e}},Qc=class{constructor(A){this.id=v1++,this.code=A,this.usedTimes=0}};function M1(n){return n===ci||n===Lr||n===Nr}function w1(n,A,t,e,i,s){let r=new ps,a=new $c,l=new Set,o=[],c=new Map,h=e.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,E,H,C,U,F){let V=C.fog,I=U.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,tA=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=A.get(g.envMap||Z,tA),dA=u[g.type],eA=e.precision;g.precision!==null&&(eA=e.getMaxPrecision(g.precision),eA!==g.precision&&$A("WebGLProgram.getParameters:",g.precision,"not supported, using",eA,"instead."));let hA=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,fA=hA!==void 0?hA.length:0,zA=0;I.morphAttributes.position!==void 0&&(zA=1),I.morphAttributes.normal!==void 0&&(zA=2),I.morphAttributes.color!==void 0&&(zA=3);let et,sA,RA,NA;if(dA){let CA=En[dA];et=CA.vertexShader,sA=CA.fragmentShader}else{et=g.vertexShader,sA=g.fragmentShader;let CA=a.getVertexShaderStage(g),pt=a.getFragmentShaderStage(g);a.update(g,CA,pt),RA=CA.id,NA=pt.id}let ZA=n.getRenderTarget(),TA=n.state.buffers.depth.getReversed(),jA=U.isInstancedMesh===!0,Lt=U.isBatchedMesh===!0,JA=!!g.map,yt=!!g.matcap,vt=!!K,nt=vt&&K.isPMREMTexture===!0,Nt=!!g.aoMap,kt=!!g.lightMap,ge=!!g.bumpMap&&g.wireframe===!1,WA=!!g.normalMap,_e=!!g.displacementMap,Ht=!!g.emissiveMap,xe=!!g.metalnessMap,De=!!g.roughnessMap,ye=g.anisotropy>0,z=g.clearcoat>0,Ne=g.diffuseRoughness>0,_t=g.dispersion>0,Ut=g.retroreflectivity>0,PA=g.iridescence>0,Zt=g.sheen>0,YA=g.transmission>0,KA=ye&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,v=z&&!!g.clearcoatNormalMap,q=z&&!!g.clearcoatRoughnessMap,mA=Ne&&!!g.diffuseRoughnessMap,lA=PA&&!!g.iridescenceMap,yA=PA&&!!g.iridescenceThicknessMap,SA=Zt&&!!g.sheenColorMap,iA=Zt&&!!g.sheenRoughnessMap,rA=!!g.specularMap,vA=!!g.specularColorMap,N=!!g.specularIntensityMap,oA=YA&&!!g.transmissionMap,nA=YA&&!!g.thicknessMap,MA=!!g.gradientMap,pA=!!g.alphaMap,xA=g.alphaTest>0,OA=!!g.alphaHash,st=!!g.extensions,gA=bn;g.toneMapped&&(ZA===null||ZA.isXRRenderTarget===!0)&&(gA=n.toneMapping);let XA=nt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,at={shaderID:dA,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:sA,defines:g.defines,customVertexShaderID:RA,customFragmentShaderID:NA,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:eA,batching:Lt,batchingColor:Lt&&U._colorsTexture!==null,instancing:jA,instancingColor:jA&&U.instanceColor!==null,instancingMorph:jA&&U.morphTexture!==null,outputColorSpace:ZA===null?n.outputColorSpace:ZA.isXRRenderTarget===!0?ZA.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:JA,matcap:yt,envMap:vt,envMapMode:vt&&K.mapping,envMapPMREM:nt,envMapMaxLod:nt?XA.length-1:null,envMapSize:nt?XA[0].width:null,aoMap:Nt,lightMap:kt,bumpMap:ge,normalMap:WA,displacementMap:_e,emissiveMap:Ht,normalMapObjectSpace:WA&&g.normalMapType===Ru,normalMapTangentSpace:WA&&g.normalMapType===Hr,packedNormalMap:WA&&g.normalMapType===Hr&&M1(g.normalMap.format),metalnessMap:xe,roughnessMap:De,anisotropy:ye,anisotropyMap:KA,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:v,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:mA,dispersion:_t,retroreflection:Ut,iridescence:PA,iridescenceMap:lA,iridescenceThicknessMap:yA,sheen:Zt,sheenColorMap:SA,sheenRoughnessMap:iA,specularMap:rA,specularColorMap:vA,specularIntensityMap:N,transmission:YA,transmissionMap:oA,thicknessMap:nA,gradientMap:MA,opaque:g.transparent===!1&&g.blending===li&&g.alphaToCoverage===!1,alphaMap:pA,alphaTest:xA,alphaHash:OA,combine:g.combine,mapUv:JA&&f(g.map.channel),aoMapUv:Nt&&f(g.aoMap.channel),lightMapUv:kt&&f(g.lightMap.channel),bumpMapUv:ge&&f(g.bumpMap.channel),normalMapUv:WA&&f(g.normalMap.channel),displacementMapUv:_e&&f(g.displacementMap.channel),emissiveMapUv:Ht&&f(g.emissiveMap.channel),metalnessMapUv:xe&&f(g.metalnessMap.channel),roughnessMapUv:De&&f(g.roughnessMap.channel),anisotropyMapUv:KA&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mA&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:lA&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:yA&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:SA&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:iA&&f(g.sheenRoughnessMap.channel),specularMapUv:rA&&f(g.specularMap.channel),specularColorMapUv:vA&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:oA&&f(g.transmissionMap.channel),thicknessMapUv:nA&&f(g.thicknessMap.channel),alphaMapUv:pA&&f(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(WA||ye),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(JA||pA),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&WA===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:TA,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:fA,morphTextureStride:zA,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(CA=>CA.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:gA,decodeVideoTexture:JA&&g.map.isVideoTexture===!0&&gt.getTransfer(g.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ht&&g.emissiveMap.isVideoTexture===!0&&gt.getTransfer(g.emissiveMap.colorSpace)===Ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ie,flipSided:g.side===Le,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:st&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&g.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function y(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let H in g.defines)E.push(H),E.push(g.defines[H]);return g.isRawShaderMaterial===!1&&(p(E,g),d(E,g),E.push(n.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function p(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function d(g,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){let E=u[g.type],H;if(E){let C=En[E];H=qu.clone(C.uniforms)}else H=g.uniforms;return H}function S(g,E){let H=c.get(E);return H!==void 0?++H.usedTimes:(H=new y1(n,E,g,i),o.push(H),c.set(E,H)),H}function M(g){if(--g.usedTimes===0){let E=o.indexOf(g);o[E]=o[o.length-1],o.pop(),c.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:P,programs:o,dispose:T}}function b1(){let n=new WeakMap;function A(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function S1(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function df(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function pf(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,y,p,d){let _=n[A];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:d},n[A]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=r(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=p,_.group=d),A++,_}function l(u,f,m,y,p,d,_){_.reversedDepth===!0&&(p=-p);let S=a(u,f,m,y,p,d);m.transmission>0?e.push(S):m.transparent===!0?i.push(S):t.push(S)}function o(u,f,m,y,p,d){let _=a(u,f,m,y,p,d);m.transmission>0?e.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function c(u,f){t.length>1&&t.sort(u||S1),e.length>1&&e.sort(f||df),i.length>1&&i.sort(f||df)}function h(){for(let u=A,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:l,unshift:o,finish:h,sort:c}}function E1(){let n=new WeakMap;function A(e,i){let s=n.get(e),r;return s===void 0?(r=new pf,n.set(e,[r])):i>=s.length?(r=new pf,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:A,dispose:t}}function T1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[A.id]=t,t}}}function P1(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new EA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new EA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new EA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var D1=0;function R1(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function C1(n){let A=new T1,t=P1(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)e.probe.push(new L);let i=new L,s=new mt,r=new mt;function a(o){let c=0,h=0,u=0;for(let F=0;F<9;F++)e.probe[F].set(0,0,0);let f=0,m=0,y=0,p=0,d=0,_=0,S=0,M=0,P=0,T=0,g=0,E=0,H=0,C=0;o.sort(R1);for(let F=0,V=o.length;F<V;F++){let I=o[F],Z=I.color,tA=I.intensity,K=I.distance,dA=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ci?dA=I.shadow.map.texture:dA=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=Z.r*tA,h+=Z.g*tA,u+=Z.b*tA;else if(I.isLightProbe){for(let eA=0;eA<9;eA++)e.probe[eA].addScaledVector(I.sh.coefficients[eA],tA);C++}else if(I.isSunLight){let eA=A.get(I);if(eA.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let hA=I.shadow,fA=t.get(I);fA.shadowIntensity=hA.intensity,fA.shadowBias=hA.bias,fA.shadowNormalBias=hA.normalBias,fA.shadowRadius=hA.radius,fA.shadowMapSize.copy(hA.mapSize).multiply(hA.getFrameExtents()),e.sunShadow[m]=fA,e.sunShadowMap[m]=dA;let zA=hA.getViewportCount();for(let et=0;et<zA;et++)e.sunShadowMatrix[y+et]=hA.getMatrix(et),e.sunShadowCascade[y+et]=hA._cascadeData[et];y+=zA,m++}e.sun[f]=eA,f++}else if(I.isDirectionalLight){let eA=A.get(I);if(eA.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let hA=I.shadow,fA=t.get(I);fA.shadowIntensity=hA.intensity,fA.shadowBias=hA.bias,fA.shadowNormalBias=hA.normalBias,fA.shadowRadius=hA.radius,fA.shadowMapSize=hA.mapSize,e.directionalShadow[p]=fA,e.directionalShadowMap[p]=dA,e.directionalShadowMatrix[p]=I.shadow.matrix,P++}e.directional[p]=eA,p++}else if(I.isSpotLight){let eA=A.get(I);eA.position.setFromMatrixPosition(I.matrixWorld),eA.color.copy(Z).multiplyScalar(tA),eA.distance=K,eA.coneCos=Math.cos(I.angle),eA.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),eA.decay=I.decay,e.spot[_]=eA;let hA=I.shadow;if(I.map&&(e.spotLightMap[E]=I.map,E++,hA.updateMatrices(I),I.castShadow&&H++),e.spotLightMatrix[_]=hA.matrix,I.castShadow){let fA=t.get(I);fA.shadowIntensity=hA.intensity,fA.shadowBias=hA.bias,fA.shadowNormalBias=hA.normalBias,fA.shadowRadius=hA.radius,fA.shadowMapSize=hA.mapSize,e.spotShadow[_]=fA,e.spotShadowMap[_]=dA,g++}_++}else if(I.isRectAreaLight){let eA=A.get(I);eA.color.copy(Z).multiplyScalar(tA),eA.halfWidth.set(I.width*.5,0,0),eA.halfHeight.set(0,I.height*.5,0),e.rectArea[S]=eA,S++}else if(I.isPointLight){let eA=A.get(I);if(eA.color.copy(I.color).multiplyScalar(I.intensity),eA.distance=I.distance,eA.decay=I.decay,I.castShadow){let hA=I.shadow,fA=t.get(I);fA.shadowIntensity=hA.intensity,fA.shadowBias=hA.bias,fA.shadowNormalBias=hA.normalBias,fA.shadowRadius=hA.radius,fA.shadowMapSize=hA.mapSize,fA.shadowCameraNear=hA.camera.near,fA.shadowCameraFar=hA.camera.far,e.pointShadow[d]=fA,e.pointShadowMap[d]=dA,e.pointShadowMatrix[d]=I.shadow.matrix,T++}e.point[d]=eA,d++}else if(I.isHemisphereLight){let eA=A.get(I);eA.skyColor.copy(I.color).multiplyScalar(tA),eA.groundColor.copy(I.groundColor).multiplyScalar(tA),e.hemi[M]=eA,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=LA.LTC_FLOAT_1,e.rectAreaLTC2=LA.LTC_FLOAT_2):(e.rectAreaLTC1=LA.LTC_HALF_1,e.rectAreaLTC2=LA.LTC_HALF_2)),e.ambient[0]=c,e.ambient[1]=h,e.ambient[2]=u;let U=e.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==d||U.spotLength!==_||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==m||U.numDirectionalShadows!==P||U.numPointShadows!==T||U.numSpotShadows!==g||U.numSpotMaps!==E||U.numLightProbes!==C)&&(e.sun.length=f,e.directional.length=p,e.spot.length=_,e.rectArea.length=S,e.point.length=d,e.hemi.length=M,e.sunShadow.length=m,e.sunShadowMap.length=m,e.sunShadowMatrix.length=y,e.sunShadowCascade.length=y,e.directionalShadow.length=P,e.directionalShadowMap.length=P,e.directionalShadowMatrix.length=P,e.pointShadow.length=T,e.pointShadowMap.length=T,e.pointShadowMatrix.length=T,e.spotShadow.length=g,e.spotShadowMap.length=g,e.spotLightMatrix.length=g+E-H,e.spotLightMap.length=E,e.numSpotLightShadowsWithMaps=H,e.numLightProbes=C,U.sunLength=f,U.directionalLength=p,U.pointLength=d,U.spotLength=_,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=m,U.numDirectionalShadows=P,U.numPointShadows=T,U.numSpotShadows=g,U.numSpotMaps=E,U.numLightProbes=C,e.version=D1++)}function l(o,c){let h=0,u=0,f=0,m=0,y=0,p=0,d=c.matrixWorldInverse;for(let _=0,S=o.length;_<S;_++){let M=o[_];if(M.isSunLight){let P=e.sun[h];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(d),h++}else if(M.isDirectionalLight){let P=e.directional[u];P.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(d),u++}else if(M.isSpotLight){let P=e.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let P=e.rectArea[y];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(d),r.identity(),s.copy(M.matrixWorld),s.premultiply(d),r.extractRotation(s),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),y++}else if(M.isPointLight){let P=e.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let P=e.hemi[p];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:a,setupView:l,state:e}}function mf(n){let A=new C1(n),t=[],e=[],i=[];function s(h){c.camera=h,t.length=0,e.length=0,i.length=0}function r(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){e.push(h)}function l(){A.setup(t),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function o(h){A.setupView(t,h)}let c={lightsArray:t,shadowsArray:e,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function I1(n){let A=new WeakMap;function t(i,s=0){let r=A.get(i),a;return r===void 0?(a=new mf(n),A.set(i,[a])):s>=r.length?(a=new mf(n),r.push(a)):a=r[s],a}function e(){A=new WeakMap}return{get:t,dispose:e}}var B1=`void main() {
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
}`,N1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],H1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],gf=new mt,Ur=new L,Yc=new L;function U1(n,A,t){let e=new jn,i=new EA,s=new EA,r=new Wt,a=new io,l=new so,o={},c=t.maxTextureSize,h={[oi]:Le,[Le]:oi,[ie]:ie},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new EA},radius:{value:4}},vertexShader:B1,fragmentShader:L1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let d=this.type;this.render=function(T,g,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===au&&($A("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let H=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=d!==this.type;V&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Z=>Z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Z=T.length;I<Z;I++){let tA=T[I],K=tA.shadow;if(K===void 0){$A("WebGLShadowMap:",tA,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let dA=K.getFrameExtents();i.multiply(dA),s.copy(K.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/dA.x),i.x=s.x*dA.x,K.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/dA.y),i.y=s.y*dA.y,K.mapSize.y=s.y));let eA=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=eA,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ss){if(tA.isPointLight){$A("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Ve(i.x,i.y,{format:ci,type:dn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),K.map.texture.name=tA.name+".shadowMap",K.map.depthTexture=new Un(i.x,i.y,An),K.map.depthTexture.name=tA.name+".shadowMapDepth",K.map.depthTexture.format=Nn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=fe,K.map.depthTexture.magFilter=fe}else tA.isPointLight?(K.map=new Fr(i.x),K.map.depthTexture=new ar(i.x,fn)):(K.map=new Ve(i.x,i.y),K.map.depthTexture=new Un(i.x,i.y,fn)),K.map.depthTexture.name=tA.name+".shadowMap",K.map.depthTexture.format=Nn,this.type===Ri?(K.map.depthTexture.compareFunction=eA?Tc:Ec,K.map.depthTexture.minFilter=Be,K.map.depthTexture.magFilter=Be):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=fe,K.map.depthTexture.magFilter=fe);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let hA=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();tA.isPointLight!==!0&&K.updateMatrices(tA,E);let fA=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:E.layers;for(let zA=0;zA<hA;zA++){let et=K.getCamera(zA);if(tA.isPointLight){let sA=K.camera,RA=K.matrix,NA=tA.distance||sA.far;NA!==sA.far&&(sA.far=NA,sA.updateProjectionMatrix()),Ur.setFromMatrixPosition(tA.matrixWorld),sA.position.copy(Ur),Yc.copy(sA.position),Yc.add(N1[zA]),sA.up.copy(H1[zA]),sA.lookAt(Yc),sA.updateMatrixWorld(),RA.makeTranslation(-Ur.x,-Ur.y,-Ur.z),gf.multiplyMatrices(sA.projectionMatrix,sA.matrixWorldInverse),K._frustum.setFromProjectionMatrix(gf,sA.coordinateSystem,sA.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,zA),n.clear();else{zA===0&&(n.setRenderTarget(K.map),n.clear());let sA=K.getViewport(zA);r.set(s.x*sA.x,s.y*sA.y,s.x*sA.z,s.y*sA.w),F.viewport(r)}e=K.getFrustum(zA),M(g,E,et,tA,fA,this.type)}K.isPointLightShadow!==!0&&this.type===Ss&&_(K,E),K.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(H,C,U)};function _(T,g){let E=A.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ve(i.x,i.y,{format:ci,type:dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,E,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,E,f,y,null)}function S(T,g,E,H){let C=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=C.uuid,V=g.uuid,I=o[F];I===void 0&&(I={},o[F]=I);let Z=I[V];Z===void 0&&(Z=C.clone(),I[V]=Z,g.addEventListener("dispose",P)),C=Z}if(C.visible=g.visible,C.wireframe=g.wireframe,H===Ss?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:h[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=E}return C}function M(T,g,E,H,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Ss)&&(!T.frustumCulled||T.intersectsFrustum(e))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=A.update(T),Z=T.material;if(Array.isArray(Z)){let tA=I.groups;for(let K=0,dA=tA.length;K<dA;K++){let eA=tA[K],hA=Z[eA.materialIndex];if(hA&&hA.visible){let fA=S(T,hA,H,U);T.onBeforeShadow(n,T,g,E,I,fA,eA),n.renderBufferDirect(E,null,I,fA,T,eA),T.onAfterShadow(n,T,g,E,I,fA,eA)}}}else if(Z.visible){let tA=S(T,Z,H,U);T.onBeforeShadow(n,T,g,E,I,tA,null),n.renderBufferDirect(E,null,I,tA,T,null),T.onAfterShadow(n,T,g,E,I,tA,null)}}let V=T.children;for(let I=0,Z=V.length;I<Z;I++)M(V[I],g,E,H,C,U)}function P(T){T.target.removeEventListener("dispose",P);for(let E in o){let H=o[E],C=T.target.uuid;C in H&&(H[C].dispose(),delete H[C])}}}function O1(n,A){function t(){let N=!1,oA=new Wt,nA=null,MA=new Wt(0,0,0,0);return{setMask:function(pA){nA!==pA&&!N&&(n.colorMask(pA,pA,pA,pA),nA=pA)},setLocked:function(pA){N=pA},setClear:function(pA,xA,OA,st,gA){gA===!0&&(pA*=st,xA*=st,OA*=st),oA.set(pA,xA,OA,st),MA.equals(oA)===!1&&(n.clearColor(pA,xA,OA,st),MA.copy(oA))},reset:function(){N=!1,nA=null,MA.set(-1,0,0,0)}}}function e(){let N=!1,oA=!1,nA=null,MA=null,pA=null;return{setReversed:function(xA){if(oA!==xA){let OA=A.get("EXT_clip_control");xA?OA.clipControlEXT(OA.LOWER_LEFT_EXT,OA.ZERO_TO_ONE_EXT):OA.clipControlEXT(OA.LOWER_LEFT_EXT,OA.NEGATIVE_ONE_TO_ONE_EXT),oA=xA;let st=pA;pA=null,this.setClear(st)}},getReversed:function(){return oA},setTest:function(xA){xA?TA(n.DEPTH_TEST):jA(n.DEPTH_TEST)},setMask:function(xA){nA!==xA&&!N&&(n.depthMask(xA),nA=xA)},setFunc:function(xA){if(oA&&(xA=zu[xA]),MA!==xA){switch(xA){case Ia:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case Na:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}MA=xA}},setLocked:function(xA){N=xA},setClear:function(xA){pA!==xA&&(pA=xA,oA&&(xA=1-xA),n.clearDepth(xA))},reset:function(){N=!1,nA=null,MA=null,pA=null,oA=!1}}}function i(){let N=!1,oA=null,nA=null,MA=null,pA=null,xA=null,OA=null,st=null,gA=null;return{setTest:function(XA){N||(XA?TA(n.STENCIL_TEST):jA(n.STENCIL_TEST))},setMask:function(XA){oA!==XA&&!N&&(n.stencilMask(XA),oA=XA)},setFunc:function(XA,at,CA){(nA!==XA||MA!==at||pA!==CA)&&(n.stencilFunc(XA,at,CA),nA=XA,MA=at,pA=CA)},setOp:function(XA,at,CA){(xA!==XA||OA!==at||st!==CA)&&(n.stencilOp(XA,at,CA),xA=XA,OA=at,st=CA)},setLocked:function(XA){N=XA},setClear:function(XA){gA!==XA&&(n.clearStencil(XA),gA=XA)},reset:function(){N=!1,oA=null,nA=null,MA=null,pA=null,xA=null,OA=null,st=null,gA=null}}}let s=new t,r=new e,a=new i,l={},o=new WeakMap,c={},h={},u={},f=new WeakMap,m=[],y=null,p=!1,d=null,_=null,S=null,M=null,P=null,T=null,g=null,E=new tt(0,0,0),H=0,C=!1,U=null,F=null,V=null,I=null,Z=null,tA=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dA=0,eA=n.getParameter(n.VERSION);eA.indexOf("WebGL")!==-1?(dA=parseFloat(/^WebGL (\d)/.exec(eA)[1]),K=dA>=1):eA.indexOf("OpenGL ES")!==-1&&(dA=parseFloat(/^OpenGL ES (\d)/.exec(eA)[1]),K=dA>=2);let hA=null,fA={},zA=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),sA=new Wt().fromArray(zA),RA=new Wt().fromArray(et);function NA(N,oA,nA,MA){let pA=new Uint8Array(4),xA=n.createTexture();n.bindTexture(N,xA),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let OA=0;OA<nA;OA++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(oA,0,n.RGBA,1,1,MA,0,n.RGBA,n.UNSIGNED_BYTE,pA):n.texImage2D(oA+OA,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pA);return xA}let ZA={};ZA[n.TEXTURE_2D]=NA(n.TEXTURE_2D,n.TEXTURE_2D,1),ZA[n.TEXTURE_CUBE_MAP]=NA(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ZA[n.TEXTURE_2D_ARRAY]=NA(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ZA[n.TEXTURE_3D]=NA(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),TA(n.DEPTH_TEST),r.setFunc(os),ge(!1),WA(oc),TA(n.CULL_FACE),Nt(Ci);function TA(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function jA(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Lt(N,oA){return u[N]!==oA?(n.bindFramebuffer(N,oA),u[N]=oA,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oA),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oA),!0):!1}function JA(N,oA){let nA=m,MA=!1;if(N){nA=f.get(oA),nA===void 0&&(nA=[],f.set(oA,nA));let pA=N.textures;if(nA.length!==pA.length||nA[0]!==n.COLOR_ATTACHMENT0){for(let xA=0,OA=pA.length;xA<OA;xA++)nA[xA]=n.COLOR_ATTACHMENT0+xA;nA.length=pA.length,MA=!0}}else nA[0]!==n.BACK&&(nA[0]=n.BACK,MA=!0);MA&&n.drawBuffers(nA)}function yt(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let vt={[Bi]:n.FUNC_ADD,[lu]:n.FUNC_SUBTRACT,[cu]:n.FUNC_REVERSE_SUBTRACT};vt[hu]=n.MIN,vt[uu]=n.MAX;let nt={[fu]:n.ZERO,[du]:n.ONE,[pu]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[vu]:n.SRC_ALPHA_SATURATE,[xu]:n.DST_COLOR,[gu]:n.DST_ALPHA,[mu]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[yu]:n.ONE_MINUS_DST_COLOR,[_u]:n.ONE_MINUS_DST_ALPHA,[Mu]:n.CONSTANT_COLOR,[wu]:n.ONE_MINUS_CONSTANT_COLOR,[bu]:n.CONSTANT_ALPHA,[Su]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(N,oA,nA,MA,pA,xA,OA,st,gA,XA){if(N===Ci){p===!0&&(jA(n.BLEND),p=!1);return}if(p===!1&&(TA(n.BLEND),p=!0),N!==ou){if(N!==d||XA!==C){if((_!==Bi||P!==Bi)&&(n.blendEquation(n.FUNC_ADD),_=Bi,P=Bi),XA)switch(N){case li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ii:n.blendFunc(n.ONE,n.ONE);break;case lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",N);break}else switch(N){case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ii:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lc:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",N);break}S=null,M=null,T=null,g=null,E.set(0,0,0),H=0,d=N,C=XA}return}pA=pA||oA,xA=xA||nA,OA=OA||MA,(oA!==_||pA!==P)&&(n.blendEquationSeparate(vt[oA],vt[pA]),_=oA,P=pA),(nA!==S||MA!==M||xA!==T||OA!==g)&&(n.blendFuncSeparate(nt[nA],nt[MA],nt[xA],nt[OA]),S=nA,M=MA,T=xA,g=OA),(st.equals(E)===!1||gA!==H)&&(n.blendColor(st.r,st.g,st.b,gA),E.copy(st),H=gA),d=N,C=!1}function kt(N,oA){N.side===ie?jA(n.CULL_FACE):TA(n.CULL_FACE);let nA=N.side===Le;oA&&(nA=!nA),ge(nA),N.blending===li&&N.transparent===!1?Nt(Ci):Nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);let MA=N.stencilWrite;a.setTest(MA),MA&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ht(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?TA(n.SAMPLE_ALPHA_TO_COVERAGE):jA(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(N){U!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),U=N)}function WA(N){N!==su?(TA(n.CULL_FACE),N!==F&&(N===oc?n.cullFace(n.BACK):N===ru?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jA(n.CULL_FACE),F=N}function _e(N){N!==V&&(K&&n.lineWidth(N),V=N)}function Ht(N,oA,nA){N?(TA(n.POLYGON_OFFSET_FILL),(I!==oA||Z!==nA)&&(I=oA,Z=nA,r.getReversed()&&(oA=-oA,nA=-nA),n.polygonOffset(oA,nA))):jA(n.POLYGON_OFFSET_FILL)}function xe(N){N?TA(n.SCISSOR_TEST):jA(n.SCISSOR_TEST)}function De(N){N===void 0&&(N=n.TEXTURE0+tA-1),hA!==N&&(n.activeTexture(N),hA=N)}function ye(N,oA,nA){nA===void 0&&(hA===null?nA=n.TEXTURE0+tA-1:nA=hA);let MA=fA[nA];MA===void 0&&(MA={type:void 0,texture:void 0},fA[nA]=MA),(MA.type!==N||MA.texture!==oA)&&(hA!==nA&&(n.activeTexture(nA),hA=nA),n.bindTexture(N,oA||ZA[N]),MA.type=N,MA.texture=oA)}function z(){let N=fA[hA];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(N){At("WebGLState:",N)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(N){At("WebGLState:",N)}}function Ut(){try{n.texSubImage2D(...arguments)}catch(N){At("WebGLState:",N)}}function PA(){try{n.texSubImage3D(...arguments)}catch(N){At("WebGLState:",N)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){At("WebGLState:",N)}}function YA(){try{n.compressedTexSubImage3D(...arguments)}catch(N){At("WebGLState:",N)}}function KA(){try{n.texStorage2D(...arguments)}catch(N){At("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){At("WebGLState:",N)}}function v(){try{n.texImage2D(...arguments)}catch(N){At("WebGLState:",N)}}function q(){try{n.texImage3D(...arguments)}catch(N){At("WebGLState:",N)}}function mA(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function lA(N,oA){h[N]!==oA&&(n.pixelStorei(N,oA),h[N]=oA)}function yA(N){sA.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),sA.copy(N))}function SA(N){RA.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),RA.copy(N))}function iA(N,oA){let nA=o.get(oA);nA===void 0&&(nA=new WeakMap,o.set(oA,nA));let MA=nA.get(N);MA===void 0&&(MA=n.getUniformBlockIndex(oA,N.name),n.uniformBlockBinding(oA,MA,MA),nA.set(N,MA))}function rA(N,oA,nA){let pA=o.get(oA).get(N);l[pA]!==nA&&(n.bindBufferBase(n.UNIFORM_BUFFER,pA,nA),l[pA]=nA)}function vA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},hA=null,fA={},u={},l={},f=new WeakMap,m=[],y=null,p=!1,d=null,_=null,S=null,M=null,P=null,T=null,g=null,E=new tt(0,0,0),H=0,C=!1,U=null,F=null,V=null,I=null,Z=null,sA.set(0,0,n.canvas.width,n.canvas.height),RA.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:TA,disable:jA,bindFramebuffer:Lt,drawBuffers:JA,useProgram:yt,setBlending:Nt,setMaterial:kt,setFlipSided:ge,setCullFace:WA,setLineWidth:_e,setPolygonOffset:Ht,setScissorTest:xe,activeTexture:De,bindTexture:ye,unbindTexture:z,compressedTexImage2D:Ne,compressedTexImage3D:_t,texImage2D:v,texImage3D:q,pixelStorei:lA,getParameter:mA,updateUBOMapping:iA,uniformBlockBinding:rA,texStorage2D:KA,texStorage3D:D,texSubImage2D:Ut,texSubImage3D:PA,compressedTexSubImage2D:Zt,compressedTexSubImage3D:YA,scissor:yA,viewport:SA,reset:vA}}function F1(n,A,t,e,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new EA,c=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,v){return p?new OffscreenCanvas(D,v):hs("canvas")}function _(D,v,q){let mA=1,lA=KA(D);if((lA.width>q||lA.height>q)&&(mA=q/Math.max(lA.width,lA.height)),mA<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let yA=Math.floor(mA*lA.width),SA=Math.floor(mA*lA.height);u===void 0&&(u=d(yA,SA));let iA=v?d(yA,SA):u;return iA.width=yA,iA.height=SA,iA.getContext("2d").drawImage(D,0,0,yA,SA),$A("WebGLRenderer: Texture has been resized from ("+lA.width+"x"+lA.height+") to ("+yA+"x"+SA+")."),iA}else return"data"in D&&$A("WebGLRenderer: Image in DataTexture is too big ("+lA.width+"x"+lA.height+")."),D;return D}function S(D){return D.generateMipmaps}function M(D){n.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,v,q,mA,lA,yA=!1){if(D!==null){if(n[D]!==void 0)return n[D];$A("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let SA;mA&&(SA=A.get("EXT_texture_norm16"),SA||$A("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let iA=v;if(v===n.RED&&(q===n.FLOAT&&(iA=n.R32F),q===n.HALF_FLOAT&&(iA=n.R16F),q===n.UNSIGNED_BYTE&&(iA=n.R8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.R16_EXT),q===n.SHORT&&SA&&(iA=SA.R16_SNORM_EXT)),v===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.R8UI),q===n.UNSIGNED_SHORT&&(iA=n.R16UI),q===n.UNSIGNED_INT&&(iA=n.R32UI),q===n.BYTE&&(iA=n.R8I),q===n.SHORT&&(iA=n.R16I),q===n.INT&&(iA=n.R32I)),v===n.RG&&(q===n.FLOAT&&(iA=n.RG32F),q===n.HALF_FLOAT&&(iA=n.RG16F),q===n.UNSIGNED_BYTE&&(iA=n.RG8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RG16_EXT),q===n.SHORT&&SA&&(iA=SA.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RG8UI),q===n.UNSIGNED_SHORT&&(iA=n.RG16UI),q===n.UNSIGNED_INT&&(iA=n.RG32UI),q===n.BYTE&&(iA=n.RG8I),q===n.SHORT&&(iA=n.RG16I),q===n.INT&&(iA=n.RG32I)),v===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RGB8UI),q===n.UNSIGNED_SHORT&&(iA=n.RGB16UI),q===n.UNSIGNED_INT&&(iA=n.RGB32UI),q===n.BYTE&&(iA=n.RGB8I),q===n.SHORT&&(iA=n.RGB16I),q===n.INT&&(iA=n.RGB32I)),v===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(iA=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(iA=n.RGBA16UI),q===n.UNSIGNED_INT&&(iA=n.RGBA32UI),q===n.BYTE&&(iA=n.RGBA8I),q===n.SHORT&&(iA=n.RGBA16I),q===n.INT&&(iA=n.RGBA32I)),v===n.RGB&&(q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RGB16_EXT),q===n.SHORT&&SA&&(iA=SA.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(iA=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(iA=n.R11F_G11F_B10F)),v===n.RGBA){let rA=yA?$s:gt.getTransfer(lA);q===n.FLOAT&&(iA=n.RGBA32F),q===n.HALF_FLOAT&&(iA=n.RGBA16F),q===n.UNSIGNED_BYTE&&(iA=rA===Ct?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&SA&&(iA=SA.RGBA16_EXT),q===n.SHORT&&SA&&(iA=SA.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(iA=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(iA=n.RGB5_A1)}return(iA===n.R16F||iA===n.R32F||iA===n.RG16F||iA===n.RG32F||iA===n.RGBA16F||iA===n.RGBA32F)&&A.get("EXT_color_buffer_float"),iA}function g(D,v){let q;return D?v===null||v===fn||v===Ni?q=n.DEPTH24_STENCIL8:v===An?q=n.DEPTH32F_STENCIL8:v===Ts&&(q=n.DEPTH24_STENCIL8,$A("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fn||v===Ni?q=n.DEPTH_COMPONENT24:v===An?q=n.DEPTH_COMPONENT32F:v===Ts&&(q=n.DEPTH_COMPONENT16),q}function E(D,v){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==fe&&D.minFilter!==Be?Math.log2(Math.max(v.width,v.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?v.mipmaps.length:1}function H(D){let v=new WeakRef(D);e.get(D).__ref=v,m.add(v),y.register(D,v,v)}function C(D){let v=e.get(D).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function U(D){V(D.target)}function F(D){I(D.target)}function V(D){D.removeEventListener("dispose",U),C(D),tA(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&h.delete(D)}function I(D){D.removeEventListener("dispose",F),C(D),dA(D)}function Z(){for(let D of m){let v=D.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):V(v))}m.clear(),h.clear()}function tA(D){let v=e.get(D);if(v.__webglInit===void 0)return;let q=D.source,mA=f.get(q);if(mA){let lA=mA[v.__cacheKey];lA.usedTimes--,lA.usedTimes===0&&K(D),Object.keys(mA).length===0&&f.delete(q)}e.remove(D)}function K(D){let v=e.get(D);n.deleteTexture(v.__webglTexture);let q=D.source,mA=f.get(q);delete mA[v.__cacheKey],r.memory.textures--}function dA(D){let v=e.get(D);v.__depthDisposeCallback&&v.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&V(q),D.isWebGLCubeRenderTarget)for(let lA=0;lA<6;lA++){if(Array.isArray(v.__webglFramebuffer[lA]))for(let yA=0;yA<v.__webglFramebuffer[lA].length;yA++)n.deleteFramebuffer(v.__webglFramebuffer[lA][yA]);else n.deleteFramebuffer(v.__webglFramebuffer[lA]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[lA])}else{if(Array.isArray(v.__webglFramebuffer))for(let lA=0;lA<v.__webglFramebuffer.length;lA++)n.deleteFramebuffer(v.__webglFramebuffer[lA]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let lA=0;lA<v.__webglColorRenderbuffer.length;lA++)v.__webglColorRenderbuffer[lA]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[lA]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let mA=D.textures;for(let lA=0,yA=mA.length;lA<yA;lA++){let SA=e.get(mA[lA]);SA.__webglTexture&&(n.deleteTexture(SA.__webglTexture),r.memory.textures--),e.remove(mA[lA])}e.remove(D)}let eA=0;function hA(){eA=0}function fA(){return eA}function zA(D){eA=D}function et(){let D=eA;return D>=i.maxTextures&&$A("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),eA+=1,D}function sA(D){let v=[];return v.push(D.wrapS),v.push(D.wrapT),v.push(D.wrapR||0),v.push(D.magFilter),v.push(D.minFilter),v.push(D.anisotropy),v.push(D.internalFormat),v.push(D.format),v.push(D.type),v.push(D.generateMipmaps),v.push(D.mipmapsAutoUpdate),v.push(D.premultiplyAlpha),v.push(D.flipY),v.push(D.unpackAlignment),v.push(D.colorSpace),v.join()}function RA(D,v){let q=e.get(D);if(D.isVideoTexture&&Zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let mA=D.image;if(mA===null)$A("WebGLRenderer: Texture marked for update but no image data found.");else if(mA.complete===!1)$A("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(q,D,v);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+v)}function NA(D,v){let q=e.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){kt(q,D,v);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+v)}function ZA(D,v){let q=e.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){kt(q,D,v);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+v)}function TA(D,v){let q=e.get(D);if(D.version>0&&q.__version!==D.version){ge(q,D,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+v)}let jA={[ls]:n.REPEAT,[Mn]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},Lt={[fe]:n.NEAREST,[Pu]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[wo]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},JA={[Iu]:n.NEVER,[Pc]:n.ALWAYS,[Bu]:n.LESS,[Ec]:n.LEQUAL,[Lu]:n.EQUAL,[Tc]:n.GEQUAL,[Nu]:n.GREATER,[Hu]:n.NOTEQUAL};function yt(D,v){if(v.type===An&&A.has("OES_texture_float_linear")===!1&&(v.magFilter===Be||v.magFilter===wo||v.magFilter===Dr||v.magFilter===zn||v.minFilter===Be||v.minFilter===wo||v.minFilter===Dr||v.minFilter===zn)&&$A("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,jA[v.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,jA[v.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,jA[v.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Lt[v.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Lt[v.minFilter]),v.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,JA[v.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fe||v.minFilter!==Dr&&v.minFilter!==zn||v.type===An&&A.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||e.get(v).__currentAnisotropy){let q=A.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),e.get(v).__currentAnisotropy=v.anisotropy}}}function vt(D,v){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,v.addEventListener("dispose",U),H(v));let mA=v.source,lA=f.get(mA);lA===void 0&&(lA={},f.set(mA,lA));let yA=sA(v);if(yA!==D.__cacheKey){lA[yA]===void 0&&(lA[yA]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,q=!0),lA[yA].usedTimes++;let SA=lA[D.__cacheKey];SA!==void 0&&(lA[D.__cacheKey].usedTimes--,SA.usedTimes===0&&K(v)),D.__cacheKey=yA,D.__webglTexture=lA[yA].texture}return q}function nt(D,v,q){return Math.floor(Math.floor(D/q)/v)}function Nt(D,v,q,mA){let yA=D.updateRanges;if(yA.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,q,mA,v.data);else{yA.sort((N,oA)=>N.start-oA.start);let SA=0;for(let N=1;N<yA.length;N++){let oA=yA[SA],nA=yA[N],MA=oA.start+oA.count,pA=nt(nA.start,v.width,4),xA=nt(oA.start,v.width,4);nA.start<=MA+1&&pA===xA&&nt(nA.start+nA.count-1,v.width,4)===pA?oA.count=Math.max(oA.count,nA.start+nA.count-oA.start):(++SA,yA[SA]=nA)}yA.length=SA+1;let iA=t.getParameter(n.UNPACK_ROW_LENGTH),rA=t.getParameter(n.UNPACK_SKIP_PIXELS),vA=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let N=0,oA=yA.length;N<oA;N++){let nA=yA[N],MA=Math.floor(nA.start/4),pA=Math.ceil(nA.count/4),xA=MA%v.width,OA=Math.floor(MA/v.width),st=pA,gA=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xA),t.pixelStorei(n.UNPACK_SKIP_ROWS,OA),t.texSubImage2D(n.TEXTURE_2D,0,xA,OA,st,gA,q,mA,v.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,iA),t.pixelStorei(n.UNPACK_SKIP_PIXELS,rA),t.pixelStorei(n.UNPACK_SKIP_ROWS,vA)}}function kt(D,v,q){let mA=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(mA=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(mA=n.TEXTURE_3D);let lA=vt(D,v),yA=v.source;t.bindTexture(mA,D.__webglTexture,n.TEXTURE0+q);let SA=e.get(yA);if(yA.version!==SA.__version||lA===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let gA=gt.getPrimaries(gt.workingColorSpace),XA=v.colorSpace===kn?null:gt.getPrimaries(v.colorSpace),at=v.colorSpace===kn||gA===XA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let rA=_(v.image,!1,i.maxTextureSize);rA=YA(v,rA);let vA=s.convert(v.format,v.colorSpace),N=s.convert(v.type),oA=T(v.internalFormat,vA,N,v.normalized,v.colorSpace,v.isVideoTexture);yt(mA,v);let nA,MA=v.mipmaps,pA=v.isVideoTexture!==!0,xA=SA.__version===void 0||lA===!0,OA=yA.dataReady,st=E(v,rA);if(v.isDepthTexture)oA=g(v.format===Gn,v.type),xA&&(pA?t.texStorage2D(n.TEXTURE_2D,1,oA,rA.width,rA.height):t.texImage2D(n.TEXTURE_2D,0,oA,rA.width,rA.height,0,vA,N,null));else if(v.isDataTexture)if(MA.length>0){pA&&xA&&t.texStorage2D(n.TEXTURE_2D,st,oA,MA[0].width,MA[0].height);for(let gA=0,XA=MA.length;gA<XA;gA++)nA=MA[gA],pA?OA&&t.texSubImage2D(n.TEXTURE_2D,gA,0,0,nA.width,nA.height,vA,N,nA.data):t.texImage2D(n.TEXTURE_2D,gA,oA,nA.width,nA.height,0,vA,N,nA.data);v.generateMipmaps=!1}else pA?(xA&&t.texStorage2D(n.TEXTURE_2D,st,oA,rA.width,rA.height),OA&&Nt(v,rA,vA,N)):t.texImage2D(n.TEXTURE_2D,0,oA,rA.width,rA.height,0,vA,N,rA.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pA&&xA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,oA,MA[0].width,MA[0].height,rA.depth);for(let gA=0,XA=MA.length;gA<XA;gA++)if(nA=MA[gA],v.format!==pn)if(vA!==null)if(pA){if(OA)if(v.layerUpdates.size>0){let at=Fc(nA.width,nA.height,v.format,v.type);for(let CA of v.layerUpdates){let pt=nA.data.subarray(CA*at/nA.data.BYTES_PER_ELEMENT,(CA+1)*at/nA.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gA,0,0,CA,nA.width,nA.height,1,vA,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gA,0,0,0,nA.width,nA.height,rA.depth,vA,nA.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gA,oA,nA.width,nA.height,rA.depth,0,nA.data,0,0);else $A("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pA?OA&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,gA,0,0,0,nA.width,nA.height,rA.depth,vA,N,nA.data):t.texImage3D(n.TEXTURE_2D_ARRAY,gA,oA,nA.width,nA.height,rA.depth,0,vA,N,nA.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pA&&xA&&t.texStorage2D(n.TEXTURE_2D,st,oA,MA[0].width,MA[0].height);for(let gA=0,XA=MA.length;gA<XA;gA++)nA=MA[gA],v.format!==pn?vA!==null?pA?OA&&t.compressedTexSubImage2D(n.TEXTURE_2D,gA,0,0,nA.width,nA.height,vA,nA.data):t.compressedTexImage2D(n.TEXTURE_2D,gA,oA,nA.width,nA.height,0,nA.data):$A("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pA?OA&&t.texSubImage2D(n.TEXTURE_2D,gA,0,0,nA.width,nA.height,vA,N,nA.data):t.texImage2D(n.TEXTURE_2D,gA,oA,nA.width,nA.height,0,vA,N,nA.data)}else if(v.isDataArrayTexture)if(pA){if(xA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,oA,rA.width,rA.height,rA.depth),OA)if(v.layerUpdates.size>0){let gA=Fc(rA.width,rA.height,v.format,v.type);for(let XA of v.layerUpdates){let at=rA.data.subarray(XA*gA/rA.data.BYTES_PER_ELEMENT,(XA+1)*gA/rA.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,XA,rA.width,rA.height,1,vA,N,at)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rA.width,rA.height,rA.depth,vA,N,rA.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oA,rA.width,rA.height,rA.depth,0,vA,N,rA.data);else if(v.isData3DTexture)pA?(xA&&t.texStorage3D(n.TEXTURE_3D,st,oA,rA.width,rA.height,rA.depth),OA&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rA.width,rA.height,rA.depth,vA,N,rA.data)):t.texImage3D(n.TEXTURE_3D,0,oA,rA.width,rA.height,rA.depth,0,vA,N,rA.data);else if(v.isFramebufferTexture){if(xA)if(pA)t.texStorage2D(n.TEXTURE_2D,st,oA,rA.width,rA.height);else{let gA=rA.width,XA=rA.height;for(let at=0;at<st;at++)t.texImage2D(n.TEXTURE_2D,at,oA,gA,XA,0,vA,N,null),gA>>=1,XA>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let gA=n.canvas;if(gA.hasAttribute("layoutsubtree")||gA.setAttribute("layoutsubtree","true"),rA.parentNode!==gA){gA.appendChild(rA),h.add(v),gA.onpaint=XA=>{let at=XA.changedElements;for(let CA of h)at.includes(CA.image)&&(CA.needsUpdate=!0)},gA.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rA);else{let at=n.RGBA,CA=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,at,CA,pt,rA)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(MA.length>0){if(pA&&xA){let gA=KA(MA[0]);t.texStorage2D(n.TEXTURE_2D,st,oA,gA.width,gA.height)}for(let gA=0,XA=MA.length;gA<XA;gA++)nA=MA[gA],pA?OA&&t.texSubImage2D(n.TEXTURE_2D,gA,0,0,vA,N,nA):t.texImage2D(n.TEXTURE_2D,gA,oA,vA,N,nA);v.generateMipmaps=!1}else if(pA){if(xA){let gA=KA(rA);t.texStorage2D(n.TEXTURE_2D,st,oA,gA.width,gA.height)}OA&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,vA,N,rA)}else t.texImage2D(n.TEXTURE_2D,0,oA,vA,N,rA);S(v)&&v.mipmapsAutoUpdate===!0&&M(mA),SA.__version=yA.version,v.onUpdate&&v.onUpdate(v)}D.__version=v.version}function ge(D,v,q){if(v.image.length!==6)return;let mA=vt(D,v),lA=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let yA=e.get(lA);if(lA.version!==yA.__version||mA===!0){t.activeTexture(n.TEXTURE0+q);let SA=gt.getPrimaries(gt.workingColorSpace),iA=v.colorSpace===kn?null:gt.getPrimaries(v.colorSpace),rA=v.colorSpace===kn||SA===iA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rA);let vA=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,oA=[];for(let CA=0;CA<6;CA++)!vA&&!N?oA[CA]=_(v.image[CA],!0,i.maxCubemapSize):oA[CA]=N?v.image[CA].image:v.image[CA],oA[CA]=YA(v,oA[CA]);let nA=oA[0],MA=s.convert(v.format,v.colorSpace),pA=s.convert(v.type),xA=T(v.internalFormat,MA,pA,v.normalized,v.colorSpace),OA=v.isVideoTexture!==!0,st=yA.__version===void 0||mA===!0,gA=lA.dataReady,XA=E(v,nA);yt(n.TEXTURE_CUBE_MAP,v);let at;if(v.isDepthTexture){if(xA=g(v.format===Gn,v.type),st)if(OA)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xA,nA.width,nA.height);else for(let CA=0;CA<6;CA++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0,xA,nA.width,nA.height,0,MA,pA,null)}else if(vA){OA&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,XA,xA,nA.width,nA.height);for(let CA=0;CA<6;CA++){at=oA[CA].mipmaps;for(let pt=0;pt<at.length;pt++){let Kt=at[pt];v.format!==pn?MA!==null?OA?gA&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt,0,0,Kt.width,Kt.height,MA,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt,xA,Kt.width,Kt.height,0,Kt.data):$A("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):OA?gA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt,0,0,Kt.width,Kt.height,MA,pA,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt,xA,Kt.width,Kt.height,0,MA,pA,Kt.data)}}}else{if(at=v.mipmaps,OA&&st){at.length>0&&XA++;let CA=KA(oA[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,XA,xA,CA.width,CA.height)}for(let CA=0;CA<6;CA++)if(N){OA?gA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0,0,0,oA[CA].width,oA[CA].height,MA,pA,oA[CA].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0,xA,oA[CA].width,oA[CA].height,0,MA,pA,oA[CA].data);for(let pt=0;pt<at.length;pt++){let mn=at[pt].image[CA].image;OA?gA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt+1,0,0,mn.width,mn.height,MA,pA,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt+1,xA,mn.width,mn.height,0,MA,pA,mn.data)}}else{OA?gA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0,0,0,MA,pA,oA[CA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,0,xA,MA,pA,oA[CA]);for(let pt=0;pt<at.length;pt++){let Kt=at[pt];OA?gA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt+1,0,0,MA,pA,Kt.image[CA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+CA,pt+1,xA,MA,pA,Kt.image[CA])}}}S(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),yA.__version=lA.version,v.onUpdate&&v.onUpdate(v)}D.__version=v.version}function WA(D,v,q,mA,lA,yA){let SA=s.convert(q.format,q.colorSpace),iA=s.convert(q.type),rA=T(q.internalFormat,SA,iA,q.normalized,q.colorSpace),vA=e.get(v),N=e.get(q);if(N.__renderTarget=v,!vA.__hasExternalTextures){let oA=Math.max(1,v.width>>yA),nA=Math.max(1,v.height>>yA);lA===n.TEXTURE_3D||lA===n.TEXTURE_2D_ARRAY?t.texImage3D(lA,yA,rA,oA,nA,v.depth,0,SA,iA,null):t.texImage2D(lA,yA,rA,oA,nA,0,SA,iA,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),PA(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mA,lA,N.__webglTexture,0,Ut(v)):(lA===n.TEXTURE_2D||lA>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lA<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mA,lA,N.__webglTexture,yA),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(D,v,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),v.depthBuffer){let mA=v.depthTexture,lA=mA&&mA.isDepthTexture?mA.type:null,yA=g(v.stencilBuffer,lA),SA=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;PA(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(v),yA,v.width,v.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(v),yA,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,yA,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,SA,n.RENDERBUFFER,D)}else{let mA=v.textures;for(let lA=0;lA<mA.length;lA++){let yA=mA[lA],SA=s.convert(yA.format,yA.colorSpace),iA=s.convert(yA.type),rA=T(yA.internalFormat,SA,iA,yA.normalized,yA.colorSpace);PA(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(v),rA,v.width,v.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(v),rA,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,rA,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(D,v,q){let mA=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lA=e.get(v.depthTexture);lA.__renderTarget=v;let yA=mA?v.depthTexture.image[0]:v.depthTexture.image;(!lA.__webglTexture||yA.width!==v.width||yA.height!==v.height)&&(yA.width=v.width,yA.height=v.height,v.depthTexture.needsUpdate=!0),mA?TA(v.depthTexture,0):RA(v.depthTexture,0);let SA=lA.__webglTexture,iA=Ut(v),rA=mA?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,vA=v.depthTexture.format===Gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Nn)PA(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vA,rA,SA,0,iA):n.framebufferTexture2D(n.FRAMEBUFFER,vA,rA,SA,0);else if(v.depthTexture.format===Gn)PA(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vA,rA,SA,0,iA):n.framebufferTexture2D(n.FRAMEBUFFER,vA,rA,SA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(D){let v=e.get(D),q=D.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==D.depthTexture){let mA=D.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),mA){let lA=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,mA.removeEventListener("dispose",lA)};mA.addEventListener("dispose",lA),v.__depthDisposeCallback=lA}v.__boundDepthTexture=mA}if(D.depthTexture&&!v.__autoAllocateDepthBuffer)if(q)for(let mA=0;mA<6;mA++)Ht(v.__webglFramebuffer[mA],D,mA);else D.texture.mipmaps.length>0?Ht(v.__webglFramebuffer[0],D,0):Ht(v.__webglFramebuffer,D,0);else if(q){v.__webglDepthbuffer=[];for(let mA=0;mA<6;mA++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[mA]),v.__webglDepthbuffer[mA]===void 0)v.__webglDepthbuffer[mA]=n.createRenderbuffer(),_e(v.__webglDepthbuffer[mA],D,!1);else{let lA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yA=v.__webglDepthbuffer[mA];n.bindRenderbuffer(n.RENDERBUFFER,yA),n.framebufferRenderbuffer(n.FRAMEBUFFER,lA,n.RENDERBUFFER,yA)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),_e(v.__webglDepthbuffer,D,!1);else{let lA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yA=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yA),n.framebufferRenderbuffer(n.FRAMEBUFFER,lA,n.RENDERBUFFER,yA)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(D,v,q){let mA=e.get(D);v!==void 0&&WA(mA.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&xe(D)}function ye(D){let v=D.texture,q=e.get(D),mA=e.get(v);D.addEventListener("dispose",F),H(D);let lA=D.textures,yA=D.isWebGLCubeRenderTarget===!0,SA=lA.length>1;if(SA||(mA.__webglTexture===void 0&&(mA.__webglTexture=n.createTexture()),mA.__version=v.version,r.memory.textures++),yA){q.__webglFramebuffer=[];for(let iA=0;iA<6;iA++)if(v.mipmaps.length>0){q.__webglFramebuffer[iA]=[];for(let rA=0;rA<v.mipmaps.length;rA++)q.__webglFramebuffer[iA][rA]=n.createFramebuffer()}else q.__webglFramebuffer[iA]=n.createFramebuffer()}else{if(v.mipmaps.length>0){q.__webglFramebuffer=[];for(let iA=0;iA<v.mipmaps.length;iA++)q.__webglFramebuffer[iA]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(SA)for(let iA=0,rA=lA.length;iA<rA;iA++){let vA=e.get(lA[iA]);vA.__webglTexture===void 0&&(vA.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&PA(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let iA=0;iA<lA.length;iA++){let rA=lA[iA];q.__webglColorRenderbuffer[iA]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[iA]);let vA=s.convert(rA.format,rA.colorSpace),N=s.convert(rA.type),oA=T(rA.internalFormat,vA,N,rA.normalized,rA.colorSpace,D.isXRRenderTarget===!0),nA=Ut(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,nA,oA,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+iA,n.RENDERBUFFER,q.__webglColorRenderbuffer[iA])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yA){t.bindTexture(n.TEXTURE_CUBE_MAP,mA.__webglTexture),yt(n.TEXTURE_CUBE_MAP,v);for(let iA=0;iA<6;iA++)if(v.mipmaps.length>0)for(let rA=0;rA<v.mipmaps.length;rA++)WA(q.__webglFramebuffer[iA][rA],D,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+iA,rA);else WA(q.__webglFramebuffer[iA],D,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+iA,0);S(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(SA){for(let iA=0,rA=lA.length;iA<rA;iA++){let vA=lA[iA],N=e.get(vA),oA=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oA=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oA,N.__webglTexture),yt(oA,vA),WA(q.__webglFramebuffer,D,vA,n.COLOR_ATTACHMENT0+iA,oA,0),S(vA)&&M(oA)}t.unbindTexture()}else{let iA=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(iA=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(iA,mA.__webglTexture),yt(iA,v),v.mipmaps.length>0)for(let rA=0;rA<v.mipmaps.length;rA++)WA(q.__webglFramebuffer[rA],D,v,n.COLOR_ATTACHMENT0,iA,rA);else WA(q.__webglFramebuffer,D,v,n.COLOR_ATTACHMENT0,iA,0);S(v)?M(iA):v.mipmaps.length>0&&n.texParameteri(iA,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&xe(D)}function z(D){let v=D.textures;for(let q=0,mA=v.length;q<mA;q++){let lA=v[q];if(S(lA)&&lA.mipmapsAutoUpdate===!0){let yA=P(D),SA=e.get(lA).__webglTexture;t.bindTexture(yA,SA),M(yA),t.unbindTexture()}}}let Ne=[];function _t(D){if(D.samples>0){if(PA(D)===!1){let v=D.textures,q=D.width,mA=D.height,lA=n.COLOR_BUFFER_BIT,yA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,SA=e.get(D),iA=v.length>1;if(iA)for(let vA=0;vA<v.length;vA++)t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,SA.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglFramebuffer);for(let vA=0;vA<v.length;vA++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(lA|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(lA|=n.STENCIL_BUFFER_BIT)),iA){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,SA.__webglColorRenderbuffer[vA]);let N=e.get(v[vA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,q,mA,0,0,q,mA,lA,n.NEAREST),l===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+vA),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ne.push(yA),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),iA)for(let vA=0;vA<v.length;vA++){t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.RENDERBUFFER,SA.__webglColorRenderbuffer[vA]);let N=e.get(v[vA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,SA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vA,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,SA.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let v=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ut(D){return Math.min(i.maxSamples,D.samples)}function PA(D){let v=e.get(D);return D.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Zt(D){let v=r.render.frame;c.get(D)!==v&&(c.set(D,v),D.update())}function YA(D,v){let q=D.colorSpace,mA=D.format,lA=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ks&&q!==kn&&(gt.getTransfer(q)===Ct?(mA!==pn||lA!==Oe)&&$A("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",q)),v}function KA(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(o.width=D.naturalWidth||D.width,o.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(o.width=D.displayWidth,o.height=D.displayHeight):(o.width=D.width,o.height=D.height),o}this.allocateTextureUnit=et,this.resetTextureUnits=hA,this.getTextureUnits=fA,this.setTextureUnits=zA,this.setTexture2D=RA,this.setTexture2DArray=NA,this.setTexture3D=ZA,this.setTextureCube=TA,this.rebindTextures=De,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=WA,this.useMultisampledRTT=PA,this.dispose=Z}function z1(n,A){function t(e,i=kn){let s,r=gt.getTransfer(i);if(e===Oe)return n.UNSIGNED_BYTE;if(e===So)return n.UNSIGNED_SHORT_4_4_4_4;if(e===Eo)return n.UNSIGNED_SHORT_5_5_5_1;if(e===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(e===yc)return n.BYTE;if(e===vc)return n.SHORT;if(e===Ts)return n.UNSIGNED_SHORT;if(e===bo)return n.INT;if(e===fn)return n.UNSIGNED_INT;if(e===An)return n.FLOAT;if(e===dn)return n.HALF_FLOAT;if(e===bc)return n.ALPHA;if(e===Sc)return n.RGB;if(e===pn)return n.RGBA;if(e===Nn)return n.DEPTH_COMPONENT;if(e===Gn)return n.DEPTH_STENCIL;if(e===To)return n.RED;if(e===Po)return n.RED_INTEGER;if(e===ci)return n.RG;if(e===Do)return n.RG_INTEGER;if(e===Ro)return n.RGBA_INTEGER;if(e===Rr||e===Cr||e===Ir||e===Br)if(r===Ct)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===Rr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===Rr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Cr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===Co||e===Io||e===Bo||e===Lo)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Bo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===No||e===Ho||e===Uo||e===Oo||e===Fo||e===Lr||e===zo)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===No||e===Ho)return r===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===Uo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(e===Oo)return s.COMPRESSED_R11_EAC;if(e===Fo)return s.COMPRESSED_SIGNED_R11_EAC;if(e===Lr)return s.COMPRESSED_RG11_EAC;if(e===zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===Go||e===ko||e===Vo||e===Wo||e===Xo||e===Yo||e===qo||e===Zo||e===Jo||e===Ko||e===$o||e===Qo||e===jo||e===Al)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===Go)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===ko)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Vo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Wo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Xo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Yo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===qo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Zo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Jo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Ko)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===$o)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Qo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===jo)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Al)return r===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===tl||e===el||e===nl)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===tl)return r===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===il||e===sl||e===Nr||e===rl)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===il)return s.COMPRESSED_RED_RGTC1_EXT;if(e===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Nr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===Ni?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var G1=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){let e=new or(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=e}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new je({vertexShader:G1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new ti(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends hn{constructor(A,t){super();let e=this,i=null,s=1,r=null,a="local-floor",l=1,o=null,c=null,h=null,u=null,f=null,m=null,y=typeof XRWebGLBinding!="undefined",p=new jc,d={},_=t.getContextAttributes(),S=null,M=null,P=[],T=[],g=new EA,E=null,H=null,C=new Ie;C.viewport=new Wt;let U=new Ie;U.viewport=new Wt;let F=[C,U],V=new _o,I=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(sA){let RA=P[sA];return RA===void 0&&(RA=new ms,P[sA]=RA),RA.getTargetRaySpace()},this.getControllerGrip=function(sA){let RA=P[sA];return RA===void 0&&(RA=new ms,P[sA]=RA),RA.getGripSpace()},this.getHand=function(sA){let RA=P[sA];return RA===void 0&&(RA=new ms,P[sA]=RA),RA.getHandSpace()};function tA(sA){let RA=T.indexOf(sA.inputSource);if(RA===-1)return;let NA=P[RA];NA!==void 0&&(NA.update(sA.inputSource,sA.frame,o||r),NA.dispatchEvent({type:sA.type,data:sA.inputSource}))}function K(){i.removeEventListener("select",tA),i.removeEventListener("selectstart",tA),i.removeEventListener("selectend",tA),i.removeEventListener("squeeze",tA),i.removeEventListener("squeezestart",tA),i.removeEventListener("squeezeend",tA),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",dA);for(let sA=0;sA<P.length;sA++){let RA=T[sA];RA!==null&&(T[sA]=null,P[sA].disconnect(RA))}I=null,Z=null,p.reset();for(let sA in d)delete d[sA];if(A.setRenderTarget(S),f=null,u=null,h=null,i=null,M=null,et.stop(),e.isPresenting=!1,A.setPixelRatio(E),A.setSize(g.width,g.height,!1),H!==null){let sA=H.camera;sA.fov=H.fov,sA.zoom=H.zoom,sA.updateProjectionMatrix(),H=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(sA){s=sA,e.isPresenting===!0&&$A("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(sA){a=sA,e.isPresenting===!0&&$A("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(sA){o=sA},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(sA){if(i=sA,i!==null){if(S=A.getRenderTarget(),i.addEventListener("select",tA),i.addEventListener("selectstart",tA),i.addEventListener("selectend",tA),i.addEventListener("squeeze",tA),i.addEventListener("squeezestart",tA),i.addEventListener("squeezeend",tA),i.addEventListener("end",K),i.addEventListener("inputsourceschange",dA),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=A.getPixelRatio(),A.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let NA=null,ZA=null,TA=null;_.depth&&(TA=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,NA=_.stencil?Gn:Nn,ZA=_.stencil?Ni:fn);let jA={colorFormat:t.RGBA8,depthFormat:TA,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(jA),i.updateRenderState({layers:[u]}),A.setPixelRatio(1),A.setSize(u.textureWidth,u.textureHeight,!1),M=new Ve(u.textureWidth,u.textureHeight,{format:pn,type:Oe,depthTexture:new Un(u.textureWidth,u.textureHeight,ZA,void 0,void 0,void 0,void 0,void 0,void 0,NA),stencilBuffer:_.stencil,colorSpace:A.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let NA={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,NA),i.updateRenderState({baseLayer:f}),A.setPixelRatio(1),A.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ve(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Oe,colorSpace:A.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),o=null,r=await i.requestReferenceSpace(a),et.setContext(i),et.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function dA(sA){for(let RA=0;RA<sA.removed.length;RA++){let NA=sA.removed[RA],ZA=T.indexOf(NA);ZA>=0&&(T[ZA]=null,P[ZA].disconnect(NA))}for(let RA=0;RA<sA.added.length;RA++){let NA=sA.added[RA],ZA=T.indexOf(NA);if(ZA===-1){for(let jA=0;jA<P.length;jA++)if(jA>=T.length){T.push(NA),ZA=jA;break}else if(T[jA]===null){T[jA]=NA,ZA=jA;break}if(ZA===-1)break}let TA=P[ZA];TA&&TA.connect(NA)}}function eA(sA,RA){RA===null?sA.matrixWorld.copy(sA.matrix):sA.matrixWorld.multiplyMatrices(RA.matrixWorld,sA.matrix),sA.matrixWorldInverse.copy(sA.matrixWorld).invert()}this.updateCamera=function(sA){if(i===null)return;let RA=sA.near,NA=sA.far;p.texture!==null&&(p.depthNear>0&&(RA=p.depthNear),p.depthFar>0&&(NA=p.depthFar)),V.near=U.near=C.near=RA,V.far=U.far=C.far=NA,(I!==V.near||Z!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,Z=V.far),V.layers.mask=sA.layers.mask|6,C.layers.mask=V.layers.mask&-5,U.layers.mask=V.layers.mask&-3;let ZA=sA.parent,TA=V.cameras;eA(V,ZA);for(let jA=0;jA<TA.length;jA++)eA(TA[jA],ZA);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),H===null&&sA.isPerspectiveCamera&&(H={camera:sA,fov:sA.fov,zoom:sA.zoom}),hA(sA,V,ZA)};function hA(sA,RA,NA){NA===null?sA.matrix.copy(RA.matrixWorld):(sA.matrix.copy(NA.matrixWorld),sA.matrix.invert(),sA.matrix.multiply(RA.matrixWorld)),sA.matrix.decompose(sA.position,sA.quaternion,sA.scale),sA.updateMatrixWorld(!0),sA.projectionMatrix.copy(RA.projectionMatrix),sA.projectionMatrixInverse.copy(RA.projectionMatrixInverse),sA.isPerspectiveCamera&&(sA.fov=fs*2*Math.atan(1/sA.projectionMatrix.elements[5]),sA.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(sA){l=sA,u!==null&&(u.fixedFoveation=sA),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=sA)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(sA){return d[sA]};let fA=null;function zA(sA,RA){if(c=RA.getViewerPose(o||r),m=RA,c!==null){let NA=c.views;f!==null&&(A.setRenderTargetFramebuffer(M,f.framebuffer),A.setRenderTarget(M));let ZA=!1;NA.length!==V.cameras.length&&(V.cameras.length=0,ZA=!0);for(let JA=0;JA<NA.length;JA++){let yt=NA[JA],vt=null;if(f!==null)vt=f.getViewport(yt);else{let Nt=h.getViewSubImage(u,yt);vt=Nt.viewport,JA===0&&(A.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),A.setRenderTarget(M))}let nt=F[JA];nt===void 0&&(nt=new Ie,nt.layers.enable(JA),nt.viewport=new Wt,F[JA]=nt),nt.matrix.fromArray(yt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(yt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(vt.x,vt.y,vt.width,vt.height),JA===0&&(V.matrix.copy(nt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ZA===!0&&V.cameras.push(nt)}let TA=i.enabledFeatures;if(TA&&TA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=e.getBinding();let JA=h.getDepthInformation(NA[0]);JA&&JA.isValid&&JA.texture&&p.init(JA,i.renderState)}if(TA&&TA.includes("camera-access")&&y){A.state.unbindTexture(),h=e.getBinding();for(let JA=0;JA<NA.length;JA++){let yt=NA[JA].camera;if(yt){let vt=d[yt];vt||(vt=new or,d[yt]=vt);let nt=h.getCameraImage(yt);vt.sourceTexture=nt}}}}for(let NA=0;NA<P.length;NA++){let ZA=T[NA],TA=P[NA];ZA!==null&&TA!==void 0&&TA.update(ZA,RA,o||r)}fA&&fA(sA,RA),RA.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:RA}),m=null}let et=new _f;et.setAnimationLoop(zA),this.setAnimationLoop=function(sA){fA=sA},this.dispose=function(){}}},V1=new mt,Pf=new rt;Pf.set(-1,0,0,0,1,0,0,0,1);function W1(n,A){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function e(p,d){d.color.getRGB(p.fogColor.value,Hc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,_,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(p,d):d.isMeshLambertMaterial?(s(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),y(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,S):d.isSpriteMaterial?o(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Le&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Le&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=A.get(d),S=_.envMap,M=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pf),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){let _=A.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function X1(n,A,t,e){let i={},s={};function r(_,S){let M=S.program;e.uniformBlockBinding(_,M,i[_.id])}function a(_,S){let M=i[_.id];M===void 0&&(m(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",p));let P=S.program;e.updateUBOMapping(_,P);let T=A.render.frame;s[_.id]!==T&&(o(_),s[_.id]=T)}function l(_){let S=n.createBuffer(),M=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,P),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function o(_){let S=i[_.id],M=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,g=M.length;T<g;T++){let E=M[T];if(Array.isArray(E))for(let H=0,C=E.length;H<C;H++)c(E[H],T,H,P);else c(E,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,S,M,P){if(u(_,S,M,P)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let E=0;for(let H=0;H<g.length;H++){let C=g[H],U=y(C,!0);h(C,_.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function h(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function u(_,S,M,P){let T=_.value,g=S+"_"+M;if(Array.isArray(T)){P[g]===void 0&&(P[g]=[]);let E=P[g],H=!1;for(let C=0;C<T.length;C++)f(T[C],E,C)===!0&&(H=!0);return H}return f(T,P,g)}function f(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let P=S[M];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function m(_){let S=_.uniforms,M=0,P=16;for(let g=0,E=S.length;g<E;g++){let H=Array.isArray(S[g])?S[g]:[S[g]];for(let C=0,U=H.length;C<U;C++){let F=H[C],V=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(S[g])||Array.isArray(F.value),Z=M;for(let K=0,dA=V.length;K<dA;K++){let eA=V[K],hA=y(eA,I),fA=M%P,zA=fA%hA.boundary,et=fA+zA;M+=zA,et!==0&&P-et<hA.storage&&(M+=P-et),K===0&&(Z=M),M+=hA.storage}let tA=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new tA((M-Z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Z}}let T=M%P;return T>0&&(M+=P-T),_.__size=M,_.__cache={},this}function y(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$A("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$A("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let S=_.target;S.removeEventListener("dispose",p),n.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function d(){for(let _ in i)n.deleteBuffer(i[_]);i={},s={}}return{bind:r,update:a,dispose:d}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function q1(){return Sn===null&&(Sn=new ir(Y1,16,16,ci,dn),Sn.name="DFG_LUT",Sn.minFilter=Be,Sn.magFilter=Be,Sn.wrapS=Mn,Sn.wrapT=Mn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var hl=class{constructor(A={}){let{canvas:t=Uu(),context:e=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Oe}=A;this.isWebGLRenderer=!0;let m;if(e!==null){if(typeof WebGLRenderingContext!="undefined"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=e.getContextAttributes().alpha}else m=r;let y=f,p=new Set([Ro,Do,Po]),d=new Set([Oe,fn,Ts,Ni,So,Eo]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},P=null,T=null,g=[],E=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,F=null,V=null,I=null,Z=null;this._outputColorSpace=ue;let tA=0,K=0,dA=null,eA=-1,hA=null,fA=new Wt,zA=new Wt,et=null,sA=new tt(0),RA=0,NA=t.width,ZA=t.height,TA=1,jA=null,Lt=null,JA=new Wt(0,0,NA,ZA),yt=new Wt(0,0,NA,ZA),vt=!1,nt=new jn,Nt=new Xa,kt=!1,ge=!1,WA=new mt,_e=new L,Ht=new Wt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function ye(){return dA===null?TA:1}let z=e;function Ne(w,O){return t.getContext(w,O)}let _t,Ut,PA,Zt,YA,KA,D,v,q,mA,lA,yA,SA,iA,rA,vA,N,oA,nA,MA,pA,xA,OA;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",XA,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",CA,!1),z===null){let O="webgl2";if(z=Ne(O,w),z===null)throw Ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",XA,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",CA,!1),At("WebGLRenderer: "+w.message),w}function st(){_t=new ig(z),_t.init(),pA=new z1(z,_t),Ut=new q0(z,_t,A,pA),PA=new O1(z,_t),Ut.reversedDepthBuffer&&u&&PA.buffers.depth.setReversed(!0),V=z.createFramebuffer(),I=z.createFramebuffer(),Z=z.createFramebuffer(),Zt=new ag(z),YA=new b1,KA=new F1(z,_t,PA,YA,Ut,pA,Zt),D=new ng(C),v=new lp(z),xA=new X0(z,v),q=new sg(z,v,Zt,xA),mA=new lg(z,q,v,xA,Zt),oA=new og(z,Ut,KA),rA=new Z0(YA),lA=new w1(C,D,_t,Ut,xA,rA),yA=new W1(C,YA),SA=new E1,iA=new I1(_t),N=new W0(C,D,PA,mA,m,l),vA=new U1(C,mA,Ut),OA=new X1(z,Zt,Ut,PA),nA=new Y0(z,_t,Zt),MA=new rg(z,_t,Zt),Zt.programs=lA.programs,C.capabilities=Ut,C.extensions=_t,C.properties=YA,C.renderLists=SA,C.shadowMap=vA,C.state=PA,C.info=Zt}y!==Oe&&(H=new hg(y,t.width,t.height,a,i,s));let gA=new Ah(C,z);this.xr=gA,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=_t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=_t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return TA},this.setPixelRatio=function(w){w!==void 0&&(TA=w,this.setSize(NA,ZA,!1))},this.getSize=function(w){return w.set(NA,ZA)},this.setSize=function(w,O,j=!0){if(gA.isPresenting){$A("WebGLRenderer: Can't change size while VR device is presenting.");return}NA=w,ZA=O,t.width=Math.floor(w*TA),t.height=Math.floor(O*TA),j===!0&&(t.style.width=w+"px",t.style.height=O+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(NA*TA,ZA*TA).floor()},this.setDrawingBufferSize=function(w,O,j){NA=w,ZA=O,TA=j,t.width=Math.floor(w*j),t.height=Math.floor(O*j),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(y===Oe){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){$A("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(fA)},this.getViewport=function(w){return w.copy(JA)},this.setViewport=function(w,O,j,Y){w.isVector4?JA.set(w.x,w.y,w.z,w.w):JA.set(w,O,j,Y),PA.viewport(fA.copy(JA).multiplyScalar(ye()).round())},this.getScissor=function(w){return w.copy(yt)},this.setScissor=function(w,O,j,Y){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,O,j,Y),PA.scissor(zA.copy(yt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(w){PA.setScissorTest(vt=w)},this.setOpaqueSort=function(w){jA=w},this.setTransparentSort=function(w){Lt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,j=!0){let Y=0;if(w){let X=!1;if(dA!==null){let wA=dA.texture.format;X=p.has(wA)}if(X){let wA=dA.texture.type,UA=d.has(wA),bA=N.getClearColor(),IA=N.getClearAlpha(),HA=bA.r,VA=bA.g,dt=bA.b;UA?(_[0]=HA,_[1]=VA,_[2]=dt,_[3]=IA,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=HA,S[1]=VA,S[2]=dt,S[3]=IA,z.clearBufferiv(z.COLOR,0,S))}else Y|=z.COLOR_BUFFER_BIT}O&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",XA,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",CA,!1),N.dispose(),SA.dispose(),iA.dispose(),KA.dispose(),YA.dispose(),D.dispose(),mA.dispose(),q.dispose(),xA.dispose(),OA.dispose(),lA.dispose(),gA.dispose(),gA.removeEventListener("sessionstart",tn),gA.removeEventListener("sessionend",xt),oe.stop()};function XA(w){w.preventDefault(),Qs("WebGLRenderer: Context Lost."),U=!0}function at(){Qs("WebGLRenderer: Context Restored."),U=!1;let w=Zt.autoReset,O=vA.enabled,j=vA.autoUpdate,Y=vA.needsUpdate,X=vA.type;st(),Zt.autoReset=w,vA.enabled=O,vA.autoUpdate=j,vA.needsUpdate=Y,vA.type=X}function CA(w){At("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pt(w){let O=w.target;O.removeEventListener("dispose",pt),Kt(O)}function Kt(w){mn(w),YA.remove(w)}function mn(w){let O=YA.get(w).programs;O!==void 0&&(O.forEach(function(j){lA.releaseProgram(j)}),w.isShaderMaterial&&lA.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,j,Y,X,wA){O===null&&(O=xe);let UA=X.isMesh&&X.matrixWorld.determinantAffine()<0,bA=Vn(w,O,j,Y,X);PA.setMaterial(Y,UA);let IA=j.index,HA=1;if(Y.wireframe===!0){if(IA=q.getWireframeAttribute(j),IA===void 0)return;HA=2}let VA=j.drawRange,dt=j.attributes.position,GA=VA.start*HA,ft=(VA.start+VA.count)*HA;wA!==null&&(GA=Math.max(GA,wA.start*HA),ft=Math.min(ft,(wA.start+wA.count)*HA)),IA!==null?(GA=Math.max(GA,0),ft=Math.min(ft,IA.count)):dt!=null&&(GA=Math.max(GA,0),ft=Math.min(ft,dt.count));let Ot=ft-GA;if(Ot<0||Ot===1/0)return;xA.setup(X,Y,bA,j,IA);let It,St=nA;if(IA!==null&&(It=v.get(IA),St=MA,St.setIndex(It)),X.isMesh)Y.wireframe===!0?(PA.setLineWidth(Y.wireframeLinewidth*ye()),St.setMode(z.LINES)):St.setMode(z.TRIANGLES);else if(X.isLine){let te=Y.linewidth;te===void 0&&(te=1),PA.setLineWidth(te*ye()),X.isLineSegments?St.setMode(z.LINES):X.isLineLoop?St.setMode(z.LINE_LOOP):St.setMode(z.LINE_STRIP)}else X.isPoints?St.setMode(z.POINTS):X.isSprite&&St.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let te=X._multiDrawStarts,BA=X._multiDrawCounts,zt=X._multiDrawCount,lt=IA?v.get(IA).bytesPerElement:1,ce=YA.get(Y).currentProgram.getUniforms();for(let Vt=0;Vt<zt;Vt++)ce.setValue(z,"_gl_DrawID",Vt),St.render(te[Vt]/lt,BA[Vt])}else if(X.isInstancedMesh)St.renderInstances(GA,Ot,X.count);else if(j.isInstancedBufferGeometry){let te=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,BA=Math.min(j.instanceCount,te);St.renderInstances(GA,Ot,BA)}else St.render(GA,Ot)};function kr(w,O,j,Y){F!==null&&w.isNodeMaterial&&F.setObject(Y,w),kt===!0&&rA.setState(w,j,!1),w.transparent===!0&&w.side===ie&&w.forceSinglePass===!1?(w.side=Le,w.needsUpdate=!0,qt(w,O,Y),w.side=oi,w.needsUpdate=!0,qt(w,O,Y),w.side=ie):qt(w,O,Y)}this.compile=function(w,O,j=null){j===null&&(j=w),F!==null&&F.renderStart(w,O,j),T=iA.get(j),T.init(O),E.push(T),j.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),w!==j&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),ge=this.localClippingEnabled,kt=rA.init(this.clippingPlanes,ge),kt===!0&&rA.setGlobalState(this.clippingPlanes,O),F!==null&&vA.render(T.state.shadowsArray,j,O);let Y=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wA=X.material;if(wA)if(Array.isArray(wA))for(let UA=0;UA<wA.length;UA++){let bA=wA[UA];kr(bA,j,O,X),Y.add(bA)}else kr(wA,j,O,X),Y.add(wA)}),T=E.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(w,O,j=null){let Y=this.compile(w,O,j);return new Promise(X=>{function wA(){if(Y.forEach(function(UA){let IA=YA.get(UA).currentProgram;(IA===void 0||IA.isReady())&&Y.delete(UA)}),Y.size===0){X(w);return}setTimeout(wA,10)}_t.get("KHR_parallel_shader_compile")!==null?wA():setTimeout(wA,10)})};let gn=null;function Vr(w){gn&&gn(w)}function tn(){oe.stop()}function xt(){oe.start()}let oe=new _f;oe.setAnimationLoop(Vr),typeof self!="undefined"&&oe.setContext(self),this.setAnimationLoop=function(w){gn=w,gA.setAnimationLoop(w),w===null?oe.stop():oe.start()},gA.addEventListener("sessionstart",tn),gA.addEventListener("sessionend",xt),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(w,O);let j=gA.enabled===!0&&gA.isPresenting===!0,Y=H!==null&&(dA===null||j)&&H.begin(C,dA);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gA.enabled===!0&&gA.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(gA.cameraAutoUpdate===!0&&gA.updateCamera(O),O=gA.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,dA),T=iA.get(w,E.length),T.init(O),T.state.textureUnits=KA.getTextureUnits(),E.push(T),WA.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Nt.setFromArrayCamera(O):nt.setFromProjectionMatrix(WA,Ze,O.reversedDepth),ge=this.localClippingEnabled,kt=rA.init(this.clippingPlanes,ge),P=SA.get(w,g.length),P.init(),g.push(P),this.info.render.frame++,gA.enabled===!0&&gA.isPresenting===!0){let UA=C.xr.getDepthSensingMesh();UA!==null&&He(UA,O,-1/0,C.sortObjects)}He(w,O,0,C.sortObjects),P.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&P.sort(jA,Lt),De=gA.enabled===!1||gA.isPresenting===!1||gA.hasDepthSensing()===!1,De&&N.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),kt===!0&&rA.beginShadows();let X=T.state.shadowsArray;if(vA.render(X,w,O),kt===!0&&rA.endShadows(),(Y&&H.hasRenderPass())===!1){let UA=P.opaque,bA=P.transmissive;if(T.setupLights(),O.isArrayCamera){let IA=O.cameras;if(bA.length>0)for(let HA=0,VA=IA.length;HA<VA;HA++){let dt=IA[HA];Is(UA,bA,w,dt)}De&&N.render(w);for(let HA=0,VA=IA.length;HA<VA;HA++){let dt=IA[HA];Cs(P,w,dt,dt.viewport)}}else bA.length>0&&Is(UA,bA,w,O),De&&N.render(w),Cs(P,w,O)}dA!==null&&K===0&&(KA.updateMultisampleRenderTarget(dA),KA.updateRenderTargetMipmap(dA)),Y&&H.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),xA.resetDefaultState(),eA=-1,hA=null,E.pop(),E.length>0?(T=E[E.length-1],KA.setTextureUnits(T.state.textureUnits),kt===!0&&rA.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,F!==null&&F.renderEnd()};function He(w,O,j,Y){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let UA=O.isArrayCamera?Nt:nt;if(!w.frustumCulled||w.intersectsFrustum(UA)){Y&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(WA);let bA=mA.update(w),IA=w.material;IA.visible&&P.push(w,bA,IA,j,Ht.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let UA=O.isArrayCamera?Nt:nt;if(!w.frustumCulled||w.intersectsFrustum(UA)){let bA=mA.update(w),IA=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(bA.boundingSphere===null&&bA.computeBoundingSphere(),Ht.copy(bA.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(WA)),Array.isArray(IA)){let HA=bA.groups;for(let VA=0,dt=HA.length;VA<dt;VA++){let GA=HA[VA],ft=IA[GA.materialIndex];ft&&ft.visible&&P.push(w,bA,ft,j,Ht.z,GA,O)}}else IA.visible&&P.push(w,bA,IA,j,Ht.z,null,O)}}}let wA=w.children;for(let UA=0,bA=wA.length;UA<bA;UA++)He(wA[UA],O,j,Y)}function Cs(w,O,j,Y){let{opaque:X,transmissive:wA,transparent:UA}=w;T.setupLightsView(j),kt===!0&&rA.setGlobalState(C.clippingPlanes,j),Y&&PA.viewport(fA.copy(Y)),X.length>0&&le(X,O,j),wA.length>0&&le(wA,O,j),UA.length>0&&le(UA,O,j),PA.buffers.depth.setTest(!0),PA.buffers.depth.setMask(!0),PA.buffers.color.setMask(!0),PA.setPolygonOffset(!1)}function Is(w,O,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let GA=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new Ve(1,1,{generateMipmaps:!0,type:GA?dn:Oe,minFilter:zn,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let wA=T.state.transmissionRenderTarget[Y.id],UA=Y.viewport||fA;wA.setSize(UA.z*C.transmissionResolutionScale,UA.w*C.transmissionResolutionScale);let bA=C.getRenderTarget(),IA=C.getActiveCubeFace(),HA=C.getActiveMipmapLevel();C.setRenderTarget(wA),C.getClearColor(sA),RA=C.getClearAlpha(),RA<1&&C.setClearColor(16777215,.5),C.clear(),De&&N.render(j);let VA=C.toneMapping;C.toneMapping=bn;let dt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),kt===!0&&rA.setGlobalState(C.clippingPlanes,Y),le(w,j,Y),KA.updateMultisampleRenderTarget(wA),KA.updateRenderTargetMipmap(wA),_t.has("WEBGL_multisampled_render_to_texture")===!1){let GA=!1;for(let ft=0,Ot=O.length;ft<Ot;ft++){let It=O[ft],{object:St,geometry:te,material:BA,group:zt}=It;if(BA.side===ie&&St.layers.test(Y.layers)){let lt=BA.side;BA.side=Le,BA.needsUpdate=!0,Fi(St,j,Y,te,BA,zt),BA.side=lt,BA.needsUpdate=!0,GA=!0}}GA===!0&&(KA.updateMultisampleRenderTarget(wA),KA.updateRenderTargetMipmap(wA))}C.setRenderTarget(bA,IA,HA),C.setClearColor(sA,RA),dt!==void 0&&(Y.viewport=dt),C.toneMapping=VA}function le(w,O,j){let Y=O.isScene===!0?O.overrideMaterial:null;for(let X=0,wA=w.length;X<wA;X++){let UA=w[X],{object:bA,geometry:IA,group:HA}=UA,VA=UA.material;VA.allowOverride===!0&&Y!==null&&(VA=Y),bA.layers.test(j.layers)&&Fi(bA,O,j,IA,VA,HA)}}function Fi(w,O,j,Y,X,wA){F!==null&&X.isNodeMaterial&&F.setObject(w,X),w.onBeforeRender(C,O,j,Y,X,wA),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,O,j,Y,w,wA),X.transparent===!0&&X.side===ie&&X.forceSinglePass===!1?(X.side=Le,X.needsUpdate=!0,C.renderBufferDirect(j,O,Y,X,w,wA),X.side=oi,X.needsUpdate=!0,C.renderBufferDirect(j,O,Y,X,w,wA),X.side=ie):C.renderBufferDirect(j,O,Y,X,w,wA),w.onAfterRender(C,O,j,Y,X,wA)}function fi(w){let O=0;for(let j of w)j.texture!==null&&O++;return O}function qt(w,O,j){O.isScene!==!0&&(O=xe);let Y=YA.get(w),X=T.state.lights,wA=T.state.shadowsArray,UA=X.state.version,bA=lA.getParameters(w,X.state,wA,O,j,T.state.lightProbeGridArray),IA=lA.getProgramCacheKey(bA),HA=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let VA=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=D.get(w.envMap||Y.environment,VA),Y.envMapRotation=Y.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,HA===void 0&&(w.addEventListener("dispose",pt),HA=new Map,Y.programs=HA,Y.programVariants=new Map);let dt=HA.get(IA);if(dt!==void 0){if(Y.currentProgram===dt&&Y.lightsStateVersion===UA)return _n(w,bA),dt}else bA.uniforms=lA.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,j,bA),w.onBeforeCompile(bA,C),dt=lA.acquireProgram(bA,IA),HA.set(IA,dt),Y.uniforms=bA.uniforms;let GA=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(GA.clippingPlanes=rA.uniform),_n(w,bA),Y.needsLights=Wr(w),Y.lightsStateVersion=UA,Y.needsLights&&(GA.ambientLightColor.value=X.state.ambient,GA.lightProbe.value=X.state.probe,GA.sunLights.value=X.state.sun,GA.sunLightShadows.value=X.state.sunShadow,GA.directionalLights.value=X.state.directional,GA.directionalLightShadows.value=X.state.directionalShadow,GA.spotLights.value=X.state.spot,GA.spotLightShadows.value=X.state.spotShadow,GA.rectAreaLights.value=X.state.rectArea,GA.ltc_1.value=X.state.rectAreaLTC1,GA.ltc_2.value=X.state.rectAreaLTC2,GA.pointLights.value=X.state.point,GA.pointLightShadows.value=X.state.pointShadow,GA.hemisphereLights.value=X.state.hemi,GA.sunShadowMatrix.value=X.state.sunShadowMatrix,GA.sunShadowCascade.value=X.state.sunShadowCascade,GA.directionalShadowMatrix.value=X.state.directionalShadowMatrix,GA.spotLightMatrix.value=X.state.spotLightMatrix,GA.spotLightMap.value=X.state.spotLightMap,GA.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=fi(T.state.lightProbeGridArray),Y.currentProgram=dt,Y.uniformsList=null,dt}function $t(w,O,j,Y,X){let wA=YA.get(w),UA=wA.currentProgram.id+","+Y+","+X,bA=wA.programVariants.get(UA);return bA===void 0?(bA=qt(w,O,j),wA.programVariants.set(UA,bA)):(wA.currentProgram=bA,wA.uniformsList=null,wA.outputColorSpace=Y,wA.toneMapping=X),bA}function Bs(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ps.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function _n(w,O){let j=YA.get(w);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Vn(w,O,j,Y,X){O.isScene!==!0&&(O=xe),KA.resetTextureUnits();let wA=O.fog,UA=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,bA=dA===null?C.outputColorSpace:dA.isXRRenderTarget===!0?dA.texture.colorSpace:gt.workingColorSpace,IA=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,HA=D.get(Y.envMap||UA,IA),VA=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,dt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),GA=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,It=bn;Y.toneMapped&&(dA===null||dA.isXRRenderTarget===!0)&&(It=C.toneMapping);let St=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,te=St!==void 0?St.length:0,BA=YA.get(Y),zt=T.state.lights;if(kt===!0&&(ge===!0||w!==hA)){let Mt=w===hA&&Y.id===eA;rA.setState(Y,w,Mt)}let lt=!1,ce=!1;Y.version===BA.__version?BA.needsLights&&BA.lightsStateVersion!==zt.state.version||X.isBatchedMesh&&BA.batching===!1||!X.isBatchedMesh&&BA.batching===!0||X.isBatchedMesh&&BA.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&BA.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&BA.instancing===!1||!X.isInstancedMesh&&BA.instancing===!0||X.isSkinnedMesh&&BA.skinning===!1||!X.isSkinnedMesh&&BA.skinning===!0||X.isInstancedMesh&&BA.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&BA.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&BA.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&BA.instancingMorph===!1&&X.morphTexture!==null||BA.envMap!==HA||Y.fog===!0&&BA.fog!==wA||BA.numClippingPlanes!==void 0&&(BA.numClippingPlanes!==rA.numPlanes||BA.numIntersection!==rA.numIntersection)||BA.vertexAlphas!==VA||BA.vertexTangents!==dt||BA.morphTargets!==GA||BA.morphNormals!==ft||BA.morphColors!==Ot||BA.morphTargetsCount!==te||BA.numLightProbeGrids!==fi(T.state.lightProbeGridArray)?lt=!0:(BA.outputColorSpace!==bA||BA.toneMapping!==It)&&(ce=!0):(lt=!0,BA.__version=Y.version);let Vt=BA.currentProgram;(lt===!0||ce===!0)&&(Vt=ce===!0?$t(Y,O,X,bA,It):qt(Y,O,X),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,Vt,BA));let Wn=!1,xn=!1,Tn=!1,ot=Vt.getUniforms(),Ft=BA.uniforms;if(PA.useProgram(Vt.program)&&(Wn=!0,xn=!0,Tn=!0),Y.id!==eA&&(eA=Y.id,xn=!0),Wn||hA!==w){PA.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",w.projectionMatrix),ot.setValue(z,"viewMatrix",w.matrixWorldInverse);let Et=ot.map.cameraPosition;Et!==void 0&&Et.setValue(z,_e.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ot.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),hA!==w&&(hA=w,xn=!0,Tn=!0)}if(BA.needsLights&&(zt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",zt.state.sunShadowMap,KA),zt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",zt.state.directionalShadowMap,KA),zt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",zt.state.spotShadowMap,KA),zt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",zt.state.pointShadowMap,KA)),X.isSkinnedMesh){ot.setOptional(z,X,"bindMatrix"),ot.setOptional(z,X,"bindMatrixInverse");let Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ot.setValue(z,"boneTexture",Mt.boneTexture,KA))}X.isBatchedMesh&&(ot.setOptional(z,X,"batchingTexture"),ot.setValue(z,"batchingTexture",X._matricesTexture,KA),ot.setOptional(z,X,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",X._indirectTexture,KA),ot.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",X._colorsTexture,KA));let ze=j.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&oA.update(X,j,Vt),(xn||BA.receiveShadow!==X.receiveShadow)&&(BA.receiveShadow=X.receiveShadow,ot.setValue(z,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(Ft.envMapIntensity.value=O.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=q1()),xn){if(ot.setValue(z,"toneMappingExposure",C.toneMappingExposure),BA.needsLights&&en(Ft,Tn),wA&&Y.fog===!0&&yA.refreshFogUniforms(Ft,wA),yA.refreshMaterialUniforms(Ft,Y,TA,ZA,T.state.transmissionRenderTarget[w.id]),BA.needsLights&&BA.numLightProbeGrids>0){let Mt=M,Et=0;for(let _A of T.state.lightProbeGridArray)_A.texture!==null&&(Mt.textures[Et]=_A.texture,Mt.min[Et]=_A.boundingBox.min,Mt.max[Et]=_A.boundingBox.max,Mt.resolution[Et]=_A.resolution,Et++);for(let _A in Mt)Mt[_A].length=Et;Ft.probesSH.value=Mt.textures,Ft.probesMin.value=Mt.min,Ft.probesMax.value=Mt.max,Ft.probesResolution.value=Mt.resolution}Ps.upload(z,Bs(BA),Ft,KA)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ps.upload(z,Bs(BA),Ft,KA),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ot.setValue(z,"center",X.center),ot.setValue(z,"modelViewMatrix",X.modelViewMatrix),ot.setValue(z,"normalMatrix",X.normalMatrix),ot.setValue(z,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let Mt=Y.uniformsGroups;for(let Et=0,_A=Mt.length;Et<_A;Et++){let nn=Mt[Et];OA.update(nn,Vt),OA.bind(nn,Vt)}}return Vt}function en(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Wr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return tA},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return dA},this.setRenderTargetTextures=function(w,O,j){let Y=YA.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),YA.get(w.texture).__webglTexture=O,YA.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let j=YA.get(w);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,j=0){dA=w,tA=O,K=j;let Y=null,X=!1,wA=!1;if(w){let bA=YA.get(w);if(bA.__useDefaultFramebuffer!==void 0){PA.bindFramebuffer(z.FRAMEBUFFER,bA.__webglFramebuffer),fA.copy(w.viewport),zA.copy(w.scissor),et=w.scissorTest,PA.viewport(fA),PA.scissor(zA),PA.setScissorTest(et),eA=-1;return}else if(bA.__webglFramebuffer===void 0)KA.setupRenderTarget(w);else if(bA.__hasExternalTextures)KA.rebindTextures(w,YA.get(w.texture).__webglTexture,YA.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let VA=w.depthTexture;if(bA.__boundDepthTexture!==VA){if(VA!==null&&YA.has(VA)&&(w.width!==VA.image.width||w.height!==VA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");KA.setupDepthRenderbuffer(w)}}let IA=w.texture;(IA.isData3DTexture||IA.isDataArrayTexture||IA.isCompressedArrayTexture)&&(wA=!0);let HA=YA.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(HA[O])?Y=HA[O][j]:Y=HA[O],X=!0):w.samples>0&&KA.useMultisampledRTT(w)===!1?Y=YA.get(w).__webglMultisampledFramebuffer:Array.isArray(HA)?Y=HA[j]:Y=HA,fA.copy(w.viewport),zA.copy(w.scissor),et=w.scissorTest}else fA.copy(JA).multiplyScalar(TA).floor(),zA.copy(yt).multiplyScalar(TA).floor(),et=vt;if(j!==0&&(Y=V),PA.bindFramebuffer(z.FRAMEBUFFER,Y)&&PA.drawBuffers(w,Y),PA.viewport(fA),PA.scissor(zA),PA.setScissorTest(et),X){let bA=YA.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,bA.__webglTexture,j)}else if(wA){let bA=O;for(let IA=0;IA<w.textures.length;IA++){let HA=YA.get(w.textures[IA]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+IA,HA.__webglTexture,j,bA)}}else if(w!==null&&j!==0){let bA=YA.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bA.__webglTexture,j)}eA=-1};function di(w){let O=YA.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ut.textureFormatReadable(w.format),O.__typeReadable=Ut.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,j,Y,X,wA,UA,bA=0){if(!(w&&w.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let IA=YA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&UA!==void 0&&(IA=IA[UA],Array.isArray(IA)&&(IA=IA[0])),IA){PA.bindFramebuffer(z.FRAMEBUFFER,IA);try{let HA=w.textures[bA],VA=HA.format,dt=HA.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bA);let GA=di(HA);if(GA.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(GA.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Y&&j>=0&&j<=w.height-X&&z.readPixels(O,j,Y,X,pA.convert(VA),pA.convert(dt),wA)}finally{let HA=dA!==null?YA.get(dA).__webglFramebuffer:null;PA.bindFramebuffer(z.FRAMEBUFFER,HA)}}},this.readRenderTargetPixelsAsync=async function(w,O,j,Y,X,wA,UA,bA=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let IA=YA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&UA!==void 0&&(IA=IA[UA],Array.isArray(IA)&&(IA=IA[0])),IA)if(O>=0&&O<=w.width-Y&&j>=0&&j<=w.height-X){PA.bindFramebuffer(z.FRAMEBUFFER,IA);let HA=w.textures[bA],VA=HA.format,dt=HA.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bA);let GA=di(HA);if(GA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(GA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,wA.byteLength,z.STREAM_READ),z.readPixels(O,j,Y,X,pA.convert(VA),pA.convert(dt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ot=dA!==null?YA.get(dA).__webglFramebuffer:null;PA.bindFramebuffer(z.FRAMEBUFFER,Ot);let It=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fu(z,It,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,wA),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ft),z.deleteSync(It),wA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,j=0){let Y=Math.pow(2,-j),X=Math.floor(w.image.width*Y),wA=Math.floor(w.image.height*Y),UA=O!==null?O.x:0,bA=O!==null?O.y:0;KA.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,UA,bA,X,wA),PA.unbindTexture()},this.copyTextureToTexture=function(w,O,j=null,Y=null,X=0,wA=0){let UA,bA,IA,HA,VA,dt,GA,ft,Ot,It=w.isCompressedTexture?w.mipmaps[wA]:w.image;if(j!==null)UA=j.max.x-j.min.x,bA=j.max.y-j.min.y,IA=j.isBox3?j.max.z-j.min.z:1,HA=j.min.x,VA=j.min.y,dt=j.isBox3?j.min.z:0;else{let ot=Math.pow(2,-X);UA=Math.floor(It.width*ot),bA=Math.floor(It.height*ot),w.isDataArrayTexture?IA=It.depth:w.isData3DTexture?IA=Math.floor(It.depth*ot):IA=1,HA=0,VA=0,dt=0}Y!==null?(GA=Y.x,ft=Y.y,Ot=Y.z):(GA=0,ft=0,Ot=0);let St=pA.convert(O.format),te=pA.convert(O.type),BA;O.isData3DTexture?(KA.setTexture3D(O,0),BA=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(KA.setTexture2DArray(O,0),BA=z.TEXTURE_2D_ARRAY):(KA.setTexture2D(O,0),BA=z.TEXTURE_2D),PA.activeTexture(z.TEXTURE0),PA.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),PA.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),PA.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let zt=PA.getParameter(z.UNPACK_ROW_LENGTH),lt=PA.getParameter(z.UNPACK_IMAGE_HEIGHT),ce=PA.getParameter(z.UNPACK_SKIP_PIXELS),Vt=PA.getParameter(z.UNPACK_SKIP_ROWS),Wn=PA.getParameter(z.UNPACK_SKIP_IMAGES);PA.pixelStorei(z.UNPACK_ROW_LENGTH,It.width),PA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It.height),PA.pixelStorei(z.UNPACK_SKIP_PIXELS,HA),PA.pixelStorei(z.UNPACK_SKIP_ROWS,VA),PA.pixelStorei(z.UNPACK_SKIP_IMAGES,dt);let xn=w.isDataArrayTexture||w.isData3DTexture,Tn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ot=YA.get(w),Ft=YA.get(O),ze=YA.get(ot.__renderTarget),Mt=YA.get(Ft.__renderTarget);PA.bindFramebuffer(z.READ_FRAMEBUFFER,ze.__webglFramebuffer),PA.bindFramebuffer(z.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<IA;Et++)xn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,YA.get(w).__webglTexture,X,dt+Et),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,YA.get(O).__webglTexture,wA,Ot+Et)),z.blitFramebuffer(HA,VA,HA+UA,VA+bA,GA,ft,GA+UA,ft+bA,z.DEPTH_BUFFER_BIT,z.NEAREST);PA.bindFramebuffer(z.READ_FRAMEBUFFER,null),PA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||YA.has(w)){let ot=YA.get(w),Ft=YA.get(O);PA.bindFramebuffer(z.READ_FRAMEBUFFER,I),PA.bindFramebuffer(z.DRAW_FRAMEBUFFER,Z);for(let ze=0;ze<IA;ze++)xn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,X,dt+ze):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,X),Tn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,wA,Ot+ze):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ft.__webglTexture,wA),X!==0?z.blitFramebuffer(HA,VA,HA+UA,VA+bA,GA,ft,GA+UA,ft+bA,z.COLOR_BUFFER_BIT,z.NEAREST):Tn?z.copyTexSubImage3D(BA,wA,GA,ft,Ot+ze,HA,VA,UA,bA):z.copyTexSubImage2D(BA,wA,GA,ft,HA,VA,UA,bA);PA.bindFramebuffer(z.READ_FRAMEBUFFER,null),PA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Tn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(BA,wA,GA,ft,Ot,UA,bA,IA,St,te,It.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(BA,wA,GA,ft,Ot,UA,bA,IA,St,It.data):z.texSubImage3D(BA,wA,GA,ft,Ot,UA,bA,IA,St,te,It):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,wA,GA,ft,UA,bA,St,te,It.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,wA,GA,ft,It.width,It.height,St,It.data):z.texSubImage2D(z.TEXTURE_2D,wA,GA,ft,UA,bA,St,te,It);PA.pixelStorei(z.UNPACK_ROW_LENGTH,zt),PA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt),PA.pixelStorei(z.UNPACK_SKIP_PIXELS,ce),PA.pixelStorei(z.UNPACK_SKIP_ROWS,Vt),PA.pixelStorei(z.UNPACK_SKIP_IMAGES,Wn),wA===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(BA),PA.unbindTexture()},this.initRenderTarget=function(w){YA.get(w).__webglFramebuffer===void 0&&KA.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?KA.setTextureCube(w,0):w.isData3DTexture?KA.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?KA.setTexture2DArray(w,0):KA.setTexture2D(w,0),PA.unbindTexture()},this.resetState=function(){tA=0,K=0,dA=null,PA.reset(),xA.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(A),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Df={type:"change"},eh={type:"start"},Cf={type:"end"},dl=new Hn,Rf=new Ce,J1=Math.cos(70*ui.DEG2RAD),ae=new L,Fe=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6,pl=class extends Tr{constructor(A,t=null){super(A,t),this.state=Pt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new de,this._lastTargetPosition=new L,this._quat=new de().setFromUnitVectors(A.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new si,this._sphericalDelta=new si,this._scale=1,this._panOffset=new L,this._rotateStart=new EA,this._rotateEnd=new EA,this._rotateDelta=new EA,this._panStart=new EA,this._panEnd=new EA,this._panDelta=new EA,this._dollyStart=new EA,this._dollyEnd=new EA,this._dollyDelta=new EA,this._dollyDirection=new L,this._mouse=new EA,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=Q1.bind(this),this._onContextMenu=s_.bind(this),this._onMouseWheel=t_.bind(this),this._onKeyDown=e_.bind(this),this._onTouchStart=n_.bind(this),this._onTouchMove=i_.bind(this),this._onMouseDown=j1.bind(this),this._onMouseMove=A_.bind(this),this._interceptControlDown=r_.bind(this),this._interceptControlUp=a_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(A){this._cursorStyle=A,A==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(A){super.connect(A),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(A){A.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=A}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=Pt.NONE}pan(A,t){this._pan(A,t),this.update()}dollyIn(A){this._dollyIn(A),this.update()}dollyOut(A){this._dollyOut(A),this.update()}rotateLeft(A){this._rotateLeft(A),this.update()}rotateUp(A){this._rotateUp(A),this.update()}update(A=null){let t=this.object.position;ae.copy(t).sub(this.target),ae.applyQuaternion(this._quat),this._spherical.setFromVector3(ae),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(A)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let e=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(e)&&isFinite(i)&&(e<-Math.PI?e+=Fe:e>Math.PI&&(e-=Fe),i<-Math.PI?i+=Fe:i>Math.PI&&(i-=Fe),e<=i?this._spherical.theta=Math.max(e,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(e+i)/2?Math.max(e,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(ae.setFromSpherical(this._spherical),ae.applyQuaternion(this._quatInverse),t.copy(this.target).add(ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=ae.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object),this.object.position.sub(o).add(a),this.object.updateMatrixWorld(),r=ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(dl.origin.copy(this.object.position),dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dl.direction))<J1?this.object.lookAt(this.target):(Rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),dl.intersectPlane(Rf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(A){return A!==null?Fe/60*this.autoRotateSpeed*A:Fe/60/60*this.autoRotateSpeed}_getZoomScale(A){let t=Math.abs(A*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(A){this._sphericalDelta.theta-=A}_rotateUp(A){this._sphericalDelta.phi-=A}_panLeft(A,t){ae.setFromMatrixColumn(t,0),ae.multiplyScalar(-A),this._panOffset.add(ae)}_panUp(A,t){this.screenSpacePanning===!0?ae.setFromMatrixColumn(t,1):(ae.setFromMatrixColumn(t,0),ae.crossVectors(this.object.up,ae)),ae.multiplyScalar(A),this._panOffset.add(ae)}_pan(A,t){let e=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;ae.copy(i).sub(this.target);let s=ae.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*A*s/e.clientHeight,this.object.matrix),this._panUp(2*t*s/e.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(A*(this.object.right-this.object.left)/this.object.zoom/e.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/e.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(A,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let e=this.domElement.getBoundingClientRect(),i=A-e.left,s=t-e.top,r=e.width,a=e.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(A){return Math.max(this.minDistance,Math.min(this.maxDistance,A))}_handleMouseDownRotate(A){this._rotateStart.set(A.clientX,A.clientY)}_handleMouseDownDolly(A){this._updateZoomParameters(A.clientX,A.clientY),this._dollyStart.set(A.clientX,A.clientY)}_handleMouseDownPan(A){this._panStart.set(A.clientX,A.clientY)}_handleMouseMoveRotate(A){this._rotateEnd.set(A.clientX,A.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(A){this._dollyEnd.set(A.clientX,A.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(A){this._panEnd.set(A.clientX,A.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(A){this._updateZoomParameters(A.clientX,A.clientY),A.deltaY<0?this._dollyIn(this._getZoomScale(A.deltaY)):A.deltaY>0&&this._dollyOut(this._getZoomScale(A.deltaY)),this.update()}_handleKeyDown(A){let t=!1;switch(A.code){case this.keys.UP:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(-Fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(A.preventDefault(),this.update())}_handleTouchStartRotate(A){if(this._pointers.length===1)this._rotateStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._rotateStart.set(e,i)}}_handleTouchStartPan(A){if(this._pointers.length===1)this._panStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panStart.set(e,i)}}_handleTouchStartDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enablePan&&this._handleTouchStartPan(A)}_handleTouchStartDollyRotate(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enableRotate&&this._handleTouchStartRotate(A)}_handleTouchMoveRotate(A){if(this._pointers.length==1)this._rotateEnd.set(A.pageX,A.pageY);else{let e=this._getSecondPointerPosition(A),i=.5*(A.pageX+e.x),s=.5*(A.pageY+e.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fe*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(A){if(this._pointers.length===1)this._panEnd.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panEnd.set(e,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(A.pageX+t.x)*.5,a=(A.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enablePan&&this._handleTouchMovePan(A)}_handleTouchMoveDollyRotate(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enableRotate&&this._handleTouchMoveRotate(A)}_addPointer(A){this._pointers.push(A.pointerId)}_removePointer(A){delete this._pointerPositions[A.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(A){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId)return!0;return!1}_trackPointer(A){let t=this._pointerPositions[A.pointerId];t===void 0&&(t=new EA,this._pointerPositions[A.pointerId]=t),t.set(A.pageX,A.pageY)}_getSecondPointerPosition(A){let t=A.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(A){let t=A.deltaMode,e={clientX:A.clientX,clientY:A.clientY,deltaY:A.deltaY};switch(t){case 1:e.deltaY*=16;break;case 2:e.deltaY*=100;break}return A.ctrlKey&&!this._controlActive&&(e.deltaY*=10),e}};function K1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Q1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cf),this.state=Pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let A=this._pointers[0],t=this._pointerPositions[A];this._onTouchStart({pointerId:A,pageX:t.x,pageY:t.y});break}}function j1(n){let A;switch(n.button){case 0:A=this.mouseButtons.LEFT;break;case 1:A=this.mouseButtons.MIDDLE;break;case 2:A=this.mouseButtons.RIGHT;break;default:A=-1}switch(A){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pt.DOLLY;break;case ri.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pt.ROTATE}break;case ri.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(eh)}function A_(n){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function t_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(n.preventDefault(),this.dispatchEvent(eh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cf))}function e_(n){this.enabled!==!1&&this._handleKeyDown(n)}function n_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1){this.state=Pt.NONE;break}this._handleTouchStartRotate(n),this.state=Pt.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1){this.state=Pt.NONE;break}this._handleTouchStartPan(n),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pt.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(eh)}function i_(n){switch(this._trackPointer(n),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pt.NONE}}function s_(n){this.enabled!==!1&&n.preventDefault()}function r_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function a_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var we={w:2240,h:1800,trees:[[520,660,26,"#cacc95"],[514,690,26,"#c7c991"],[505,719,26,"#c6c891"],[1077,1295,26,"#94ab65"],[1156,1295,26,"#8c9c5a"],[194,1283,25.8,"#81a257"],[424,788,25.6,"#d0d1a1"],[1806,927,24,"#99b873"],[531,632,23.8,"#a5ac6a"],[287,1737,23.8,"#9bbb77"],[502,635,23,"#c8cb92"],[209,903,23,"#9cba74"],[197,1484,23,"#99b974"],[781,1618,23,"#9bbb76"],[1897,666,22.8,"#9dbb72"],[213,734,22.6,"#98b871"],[199,1042,21,"#97bb72"],[1965,764,20.4,"#9cbd76"],[201,938,20,"#9aa45d"],[182,1150,19.6,"#99b973"],[389,782,19.4,"#cfd0a0"],[1736,1509,19.4,"#99b971"],[550,654,18.4,"#8f9b42"],[1752,1406,18.2,"#a8b165"],[1736,1180,18,"#9bba71"],[30,106,17.2,"#98b96f"],[197,968,17.2,"#a3af61"],[364,786,17,"#d0d29d"],[537,352,16.2,"#9bba76"],[238,315,16,"#99b96e"],[656,366,15.8,"#9abd73"],[1711,802,15.8,"#8f9341"],[20,194,15.6,"#b3bd74"],[1284,1262,15.6,"#a9b164"],[849,1587,15.4,"#b3bb74"],[28,0,15.4,"#739639"],[1817,531,15.4,"#72832f"],[1756,1480,15.4,"#959f46"],[1954,835,15.4,"#9bb971"],[901,1443,15.4,"#b1ba73"],[1926,652,15.2,"#a5b069"],[1267,1561,15.2,"#99bb73"],[1206,924,15,"#a7b968"],[208,1144,15,"#b5bc78"],[1752,1156,15,"#b2b972"],[1584,1190,15,"#8da24f"],[1597,1601,15,"#b2be75"],[1834,881,15,"#9ab974"],[1622,1660,15,"#98b970"],[230,688,15,"#9ab870"],[1971,711,15,"#99bb71"],[1780,1407,15,"#9abb73"],[1356,1497,15,"#99b96f"],[921,506,14.8,"#adb670"],[1492,510,14.8,"#b4bb74"],[1934,617,14.8,"#b4bd76"],[1941,796,14.8,"#b2bb78"],[1792,993,14.8,"#838c40"],[1769,1044,14.8,"#99bc74"],[256,1730,14.8,"#aebc75"],[832,449,14.6,"#b4bc7b"],[1689,465,14.6,"#b5ba74"],[294,1031,14.6,"#b2bb72"],[1837,542,14.6,"#b4be73"],[546,676,14.6,"#b6bc7d"],[1811,850,14.6,"#b4bd77"],[175,1193,14.6,"#97b76f"],[1318,1439,14.6,"#b4bb76"],[1340,1571,14.6,"#afba72"],[716,1636,14.6,"#afbc73"],[1687,1682,14.6,"#b6ba75"],[9,131,14.4,"#97b76f"],[457,377,14.4,"#b3bc75"],[879,486,14.4,"#b4bd74"],[1757,1295,14.4,"#96b86f"],[205,4,14.2,"#b4bd75"],[743,411,14.2,"#b1b972"],[866,1561,14.2,"#98b66f"],[1528,1594,14.2,"#b2bb73"],[774,453,14.2,"#b4b975"],[1525,490,14.2,"#b3ba74"],[292,547,14.2,"#b3ba74"],[174,1332,14.2,"#9ab872"],[187,1383,14.2,"#97b570"],[1778,1447,14.2,"#99bb72"],[1561,1582,14.2,"#b3ba73"],[19,27,14.2,"#b4bc74"],[1741,484,14.2,"#b2b876"],[1584,487,14.2,"#b2ba74"],[1811,488,14.2,"#b2bc75"],[1856,586,14.2,"#b4bb72"],[1786,1010,14.2,"#b1b771"],[180,1120,14.2,"#aeb671"],[1251,1245,14.2,"#96ba6f"],[889,1525,14.2,"#9bba73"],[1384,1591,14.2,"#b2bb73"],[1471,1601,14.2,"#b2bc72"],[1563,1643,14.2,"#b4bb77"],[1852,686,14,"#aeb66f"],[182,1215,14,"#9cba78"],[1709,1341,14,"#93ba6d"],[205,135,14,"#9aba73"],[1893,569,14,"#b2b973"],[1853,637,14,"#b2bc71"],[1791,1314,14,"#b0b96f"],[18,278,14,"#9ab972"],[1903,534,14,"#b6bd76"],[228,590,14,"#b0b870"],[1106,927,14,"#adb967"],[246,1112,14,"#b5bd77"],[823,1555,14,"#9aba74"],[218,54,13.8,"#99b871"],[41,317,13.8,"#9bba73"],[1762,497,13.8,"#98a445"],[185,1021,13.8,"#9cba75"],[1923,587,13.8,"#b5ba76"],[1281,1280,13.8,"#adb66c"],[338,1739,13.8,"#99b975"],[225,168,13.6,"#b2be75"],[218,284,13.6,"#9ab970"],[355,407,13.6,"#98a549"],[1640,500,13.6,"#b5bd78"],[1536,601,13.6,"#92ab49"],[317,925,13.6,"#9db972"],[1255,927,13.6,"#8f9d4f"],[982,1565,13.6,"#b0b76e"],[233,31,13.4,"#b2bc75"],[1831,857,13.4,"#94a549"],[1767,946,13.4,"#b3bb74"],[183,995,13.4,"#9dbb76"],[169,1300,13.4,"#9cbb75"],[494,747,13.4,"#cecf9f"],[223,1211,13.4,"#9ab972"],[221,247,13.2,"#98bb73"],[542,704,13.2,"#98a444"],[248,1241,13.2,"#9aba73"],[491,668,13,"#cacc95"],[1183,923,13,"#b1ba75"],[423,980,13,"#9ab871"],[232,1309,13,"#99ba6f"],[1158,927,13,"#9db572"],[811,496,13,"#98a347"],[1054,824,13,"#b2ba74"],[1306,1197,13,"#b2bb73"],[1754,1312,13,"#7f904b"],[1743,1438,13,"#8d9b45"],[1507,1590,13,"#97a348"],[1720,764,12.8,"#9ea149"],[1449,1595,12.8,"#9aa44a"],[521,390,12.8,"#9ab972"],[1708,474,12.6,"#97a448"],[1674,839,12.6,"#9a9f45"],[1283,1240,12.6,"#99bb6f"],[1772,910,12.6,"#9bbb71"],[1340,1316,12.6,"#99b974"],[598,376,12.6,"#9dbc76"],[694,381,12.6,"#9ab76e"],[1485,1581,12.6,"#92a14a"],[512,431,12.4,"#96a248"],[1123,513,12.4,"#b2b973"],[1677,911,12.4,"#999e40"],[1581,589,12.4,"#a9ac5b"],[1892,623,12.4,"#96a146"],[1792,974,12.4,"#99b86c"],[1263,1281,12.4,"#7b8837"],[908,1552,12.4,"#98b46b"],[1473,502,12.2,"#79934d"],[1266,514,12.2,"#b3b875"],[1898,881,12.2,"#96a244"],[815,810,12,"#67873f"],[1653,943,12,"#9b993e"],[1769,1230,12,"#9abb70"],[1744,1384,12,"#83a25b"],[1324,1404,12,"#99b771"],[1128,753,12,"#b2b972"],[211,770,12,"#98b96f"],[27,164,12,"#91b166"],[958,515,12,"#b4ba77"],[234,554,12,"#9bbb70"],[1882,852,12,"#96a646"],[1493,1187,12,"#b3ba77"],[795,480,11.8,"#b2bb79"],[400,543,11.8,"#b3bb73"],[1760,1119,11.8,"#9bb870"],[510,749,11.6,"#ced0a1"],[1669,971,11.6,"#a1a347"],[1059,1197,11.6,"#98a546"],[1398,505,11.6,"#9ebc77"],[186,1082,11.6,"#9cba72"],[1700,1285,11.6,"#a4b16c"],[1729,1694,11.6,"#97b96f"],[185,223,11.4,"#94b86e"],[1840,571,11.4,"#94a245"],[1560,614,11.4,"#9e9141"],[1695,756,11.2,"#8b854e"],[1332,897,11,"#9cb86e"],[224,1269,11,"#9cba74"],[492,358,11,"#97b264"],[1870,531,11,"#93a241"],[1548,632,11,"#a8ad55"],[1051,945,11,"#b1ba73"],[295,954,11,"#97b46f"],[401,1009,11,"#98b872"],[222,1079,11,"#93b46d"],[749,1631,11,"#9bba6f"],[29,178,10.8,"#95bc5c"],[547,370,10.8,"#94a44b"],[388,808,10.8,"#96a143"],[1046,1037,10.8,"#94a443"],[0,219,10.8,"#97a647"],[953,627,10.8,"#93b46d"],[740,771,10.8,"#7e8335"],[209,1337,10.8,"#99b872"],[979,652,10.6,"#95a148"],[356,805,10.6,"#a1a75c"],[1707,821,10.6,"#a7af57"],[187,1064,10.6,"#9aa15c"],[301,1066,10.6,"#9cb876"],[1006,782,10.6,"#93a14c"],[1145,825,10.6,"#99ba6c"],[1675,856,10.6,"#b1b340"],[1088,927,10.6,"#9ebb70"],[193,1253,10.6,"#98ba70"],[1763,1337,10.4,"#889d4b"],[429,387,10.2,"#b0bc6e"],[1945,750,10.2,"#84943d"],[1792,820,10.2,"#9aba6f"],[175,1315,10.2,"#7e9d52"],[0,163,10.2,"#9ab972"],[19,215,10.2,"#92a449"],[695,582,10.2,"#959f40"],[1762,1325,10.2,"#7c9138"],[555,478,10,"#96a64a"],[630,581,10,"#96a143"],[692,651,10,"#94a341"],[1661,919,10,"#a7ba58"],[1271,924,10,"#709446"],[180,1102,10,"#9eaa53"],[192,1406,10,"#92a53d"],[889,1487,10,"#7ba159"],[601,577,9.8,"#aeb76f"],[1801,810,9.8,"#859d46"],[208,1230,9.8,"#8fa741"],[595,538,9.8,"#98a547"],[819,654,9.8,"#98a443"],[1325,706,9.8,"#98b66c"],[1723,781,9.8,"#b5b440"],[704,810,9.8,"#b2ba71"],[1070,824,9.8,"#9abb6e"],[1146,911,9.8,"#95a047"],[1150,940,9.8,"#949f43"],[1705,967,9.8,"#9ba048"],[252,1150,9.8,"#93a244"],[1706,1378,9.8,"#8e9f47"],[1004,1403,9.8,"#879e5d"],[517,368,9.6,"#96a443"],[758,421,9.6,"#96b968"],[882,580,9.6,"#96a247"],[1071,920,9.6,"#979d49"],[1759,1029,9.6,"#92a859"],[1735,1212,9.6,"#919e48"],[1321,1372,9.6,"#97a546"],[1743,1535,9.6,"#959e43"],[1580,1638,9.6,"#95a044"],[237,0,9.4,"#98a44b"],[26,130,9.4,"#92a548"],[1513,510,9.4,"#97a443"],[1882,538,9.4,"#9dba66"],[220,708,9.4,"#8b9f42"],[652,767,9.4,"#d0d3a0"],[767,780,9.4,"#8eb366"],[1745,1236,9.4,"#979e4e"],[1260,1296,9.4,"#98a648"],[900,1373,9.4,"#95a046"],[1238,1402,9.4,"#88a05d"],[1338,1416,9.4,"#96a146"],[517,349,9.4,"#8c9844"],[38,352,9.4,"#959f47"],[476,393,9.4,"#99a347"],[682,393,9.4,"#92a14a"],[1609,495,9.4,"#91b974"],[1080,514,9.4,"#989f47"],[1158,514,9.4,"#969f45"],[1194,514,9.4,"#97a03e"],[914,580,9.4,"#98a048"],[947,580,9.4,"#97a444"],[978,580,9.4,"#95a344"],[1009,580,9.4,"#99a049"],[1097,580,9.4,"#98a043"],[704,699,9.4,"#97a241"],[1094,825,9.4,"#96bc6d"],[1924,845,9.4,"#7a9a4d"],[1570,874,9.4,"#93b76a"],[1124,937,9.4,"#94b670"],[1758,1061,9.4,"#95a344"],[212,1114,9.4,"#99a347"],[1329,1302,9.4,"#91a952"],[1005,1375,9.4,"#839c56"],[179,1427,9.4,"#96a243"],[198,1431,9.4,"#99a23d"],[888,1461,9.4,"#96a148"],[904,1487,9.4,"#94a044"],[1053,1538,9.4,"#86a162"],[1343,1551,9.4,"#959d43"],[1292,1553,9.4,"#9aa44a"],[1582,1584,9.4,"#99b96f"],[1550,1595,9.4,"#9fb569"],[813,1597,9.4,"#93a349"],[1577,1610,9.4,"#94a049"],[1,13,9.2,"#8f9f44"],[582,370,9.2,"#94a047"],[528,404,9.2,"#94a450"],[278,410,9.2,"#979e47"],[1828,502,9.2,"#94b46e"],[1378,510,9.2,"#95a146"],[1228,511,9.2,"#969f41"],[974,513,9.2,"#96a14b"],[1103,514,9.2,"#93a140"],[940,519,9.2,"#96a23f"],[480,556,9.2,"#94b771"],[254,573,9.2,"#96a145"],[1873,596,9.2,"#99b870"],[1936,667,9.2,"#99b571"],[1963,682,9.2,"#989f4b"],[1246,710,9.2,"#93b569"],[1429,732,9.2,"#8cb561"],[1673,754,9.2,"#b4b73e"],[1514,794,9.2,"#93b66c"],[1576,818,9.2,"#95873c"],[1936,830,9.2,"#96a546"],[1651,860,9.2,"#858737"],[1009,1191,9.2,"#94a13f"],[1304,1239,9.2,"#969e47"],[1783,1291,9.2,"#95a14a"],[1812,1305,9.2,"#9aa349"],[1781,1367,9.2,"#96a047"],[1305,1470,9.2,"#7d9e52"],[886,1503,9.2,"#969f43"],[842,1532,9.2,"#9a9f45"],[807,1577,9.2,"#92a246"],[1407,1589,9.2,"#94a03f"],[1510,1623,9.2,"#989f4b"],[1775,1690,9.2,"#98a047"],[204,25,9,"#95a148"],[244,122,9,"#8fa749"],[234,189,9,"#8ea34a"],[0,192,9,"#9ca44f"],[267,202,9,"#8fa247"],[222,209,9,"#8ba344"],[200,238,9,"#95a04b"],[196,281,9,"#93a249"],[33,294,9,"#99a247"],[476,363,9,"#929f46"],[399,403,9,"#97a147"],[332,405,9,"#99a444"],[1777,491,9,"#9cb56f"],[227,573,9,"#9eaa55"],[1520,595,9,"#b6b545"],[227,609,9,"#94a048"],[1307,705,9,"#b4b778"],[1277,708,9,"#8cb26b"],[1182,727,9,"#96b26a"],[837,815,9,"#9ba342"],[1765,928,9,"#9ca347"],[1597,940,9,"#9db875"],[210,1192,9,"#92a343"],[1698,1231,9,"#99a241"],[936,1234,9,"#809f55"],[172,1236,9,"#93a14d"],[944,1461,9,"#c7d39a"],[1784,1501,9,"#97a046"],[1762,1527,9,"#95a145"],[954,1571,9,"#999e4c"],[1667,1671,9,"#989e49"],[18,47,8.8,"#93a44d"],[234,78,8.8,"#95a046"],[230,102,8.8,"#94a449"],[189,122,8.8,"#939d47"],[209,307,8.8,"#92a44a"],[619,358,8.8,"#91b360"],[427,375,8.8,"#8eb168"],[495,375,8.8,"#90a241"],[419,395,8.8,"#939f43"],[498,397,8.8,"#929d42"],[667,404,8.8,"#99a349"],[303,407,8.8,"#9aa24e"],[1601,447,8.8,"#95b86c"],[1623,479,8.8,"#949c46"],[1856,482,8.8,"#8bb367"],[1653,483,8.8,"#979e49"],[770,485,8.8,"#95b569"],[826,485,8.8,"#8fae66"],[870,521,8.8,"#949d47"],[263,546,8.8,"#98a048"],[321,546,8.8,"#96a047"],[1864,617,8.8,"#93b56a"],[1974,643,8.8,"#94b16b"],[221,669,8.8,"#959f40"],[1794,691,8.8,"#92b566"],[1939,710,8.8,"#95a344"],[619,766,8.8,"#d1d19e"],[1532,766,8.8,"#a69f3f"],[1129,825,8.8,"#adb86d"],[1933,852,8.8,"#939f46"],[1588,905,8.8,"#99b769"],[1050,912,8.8,"#959f4b"],[1754,1098,8.8,"#94a448"],[1503,1139,8.8,"#94b769"],[1046,1160,8.8,"#96b970"],[1602,1164,8.8,"#91b068"],[1337,1246,8.8,"#969f4d"],[1757,1256,8.8,"#929d40"],[1349,1292,8.8,"#969c49"],[1791,1332,8.8,"#939b4b"],[1742,1348,8.8,"#94a542"],[175,1355,8.8,"#92a041"],[900,1425,8.8,"#96a73e"],[1332,1465,8.8,"#99a245"],[1769,1466,8.8,"#94a140"],[1363,1520,8.8,"#96a43e"],[1041,1534,8.8,"#91a368"],[1357,1575,8.8,"#9eb66e"],[882,1583,8.8,"#929d43"],[1426,1608,8.8,"#95a140"],[243,154,8.6,"#989e47"],[630,380,8.6,"#98a043"],[1358,514,8.6,"#979e41"],[789,580,8.6,"#989e41"],[1114,766,8.6,"#91a863"],[844,772,8.6,"#b3b873"],[1653,842,8.6,"#adb442"],[199,870,8.6,"#97a348"],[198,84,8.6,"#919d42"],[19,237,8.6,"#95a049"],[1004,653,8.6,"#a3af66"],[1493,731,8.6,"#878738"],[1159,738,8.6,"#98b368"],[1103,774,8.6,"#a9b56f"],[1093,783,8.6,"#87ac62"],[1555,846,8.6,"#94b267"],[1783,859,8.6,"#716c3c"],[1011,1096,8.6,"#97a144"],[1753,1138,8.6,"#9aa745"],[1010,1162,8.6,"#b0b56f"],[1680,1198,8.6,"#a8b64a"],[1723,1528,8.6,"#93a247"],[0,69,8.4,"#9fa85c"],[309,573,8.4,"#98a246"],[1237,1373,8.4,"#899e58"],[1003,1433,8.4,"#86a054"],[940,1476,8.4,"#839c58"],[263,80,8.4,"#98a249"],[850,581,8.4,"#919c3f"],[1932,635,8.4,"#afb971"],[657,723,8.4,"#889540"],[518,768,8.4,"#97a244"],[1015,769,8.4,"#b0b76a"],[1535,821,8.4,"#90b368"],[1212,941,8.4,"#86aa5f"],[1588,1097,8.4,"#b0ba6d"],[562,369,8.2,"#94b167"],[1457,507,8.2,"#c0c384"],[1790,508,8.2,"#9aa548"],[578,510,8.2,"#909c47"],[1222,616,8.2,"#9b9e46"],[1078,798,8.2,"#86a75d"],[1654,929,8.2,"#b8b344"],[1250,1290,8.2,"#84a45f"],[831,1583,8.2,"#91a943"],[714,394,8,"#98a150"],[815,450,8,"#98af67"],[817,580,8,"#94a246"],[756,581,8,"#979f42"],[1156,607,8,"#9ca246"],[485,682,8,"#c8cb90"],[1421,693,8,"#9fa248"],[636,767,8,"#cecf9f"],[1773,835,8,"#98a44a"],[1010,1067,8,"#b0bb70"],[1322,1124,8,"#9aba6b"],[1046,1191,8,"#94b772"],[1607,1202,8,"#9ab673"],[166,1272,8,"#a1b470"],[25,371,8,"#92a248"],[381,405,8,"#93a743"],[1671,462,8,"#92ad69"],[1591,506,8,"#9bb870"],[1239,580,8,"#98a345"],[1296,581,8,"#93a138"],[1337,581,8,"#949f42"],[1266,615,8,"#9d9c4c"],[683,734,8,"#9abd73"],[1141,746,8,"#97b56d"],[705,796,8,"#cdd2a2"],[1896,855,8,"#86ad61"],[1120,911,8,"#afb571"],[1244,915,8,"#b1b770"],[1605,979,8,"#88a464"],[1011,1034,8,"#b4ba76"],[1451,1121,8,"#97b972"],[1291,1193,8,"#8fad62"],[1470,1198,8,"#90b165"],[1548,1200,8,"#afb672"],[1688,1239,8,"#90a85f"],[1240,1435,8,"#829e5d"],[1763,1507,8,"#97b16c"],[0,253,7.8,"#89b563"],[0,269,7.8,"#799138"],[441,388,7.8,"#939a44"],[1338,513,7.8,"#8eb266"],[1054,581,7.8,"#969e48"],[1191,581,7.8,"#9aa046"],[984,620,7.8,"#979c45"],[1910,628,7.8,"#93b674"],[1587,838,7.8,"#9b9e45"],[1692,1024,7.8,"#95b069"],[1436,1202,7.8,"#8fad61"],[1334,1360,7.8,"#8fb767"],[1337,1383,7.8,"#8cb66a"],[1549,488,7.6,"#94ae65"],[1283,512,7.6,"#93ba6e"],[352,544,7.6,"#99a347"],[1144,580,7.6,"#97a345"],[1862,664,7.6,"#98aa68"],[1399,687,7.6,"#8c8435"],[576,713,7.6,"#9ab477"],[608,765,7.6,"#d0cfa0"],[1011,1127,7.6,"#b3b672"],[1485,1166,7.6,"#91b06c"],[1525,1170,7.6,"#91ac65"],[1783,1171,7.6,"#91b066"],[982,1227,7.6,"#7fa055"],[1248,1268,7.6,"#96b36b"],[219,1300,7.6,"#a4be78"],[1254,1312,7.6,"#9cb870"],[1737,1475,7.6,"#7b9145"],[1335,1488,7.6,"#89b061"],[1426,1592,7.6,"#8fb362"],[1713,1695,7.6,"#91b36b"],[42,182,7.4,"#949c43"],[445,551,7.4,"#abb568"],[1870,557,7.4,"#8faf69"],[1896,608,7.4,"#749341"],[1401,717,7.4,"#9bb872"],[554,804,7.4,"#cecc9e"],[1780,886,7.4,"#90b46e"],[1012,974,7.4,"#abb867"],[1045,1103,7.4,"#9ab777"],[1598,1178,7.4,"#b3b740"],[1399,1204,7.4,"#88ae5f"],[1302,1447,7.4,"#7d9b4e"],[1371,581,7.2,"#969c4a"],[1238,620,7.2,"#a1b86f"],[676,650,7.2,"#afbb71"],[1685,1064,7.2,"#b3b54c"],[176,1173,7.2,"#749850"],[978,1245,7.2,"#889258"],[1495,487,7.2,"#95b369"],[776,502,7.2,"#a0bd75"],[1319,511,7.2,"#96b463"],[1582,604,7.2,"#adb237"],[527,740,7.2,"#8d973a"],[1692,801,7.2,"#98a64e"],[1748,831,7.2,"#b1b840"],[1744,841,7.2,"#9bbd6f"],[1291,920,7.2,"#939f3f"],[1694,1034,7.2,"#aab441"],[1045,1068,7.2,"#96ba72"],[1679,1114,7.2,"#9bb674"],[1472,1142,7.2,"#b3b96e"],[1712,1324,7.2,"#9ca046"],[197,1330,7.2,"#79974f"],[1767,1381,7.2,"#95af63"],[1795,1516,7.2,"#8faf66"],[1345,1530,7.2,"#90a864"],[1613,1638,7.2,"#92ac66"],[1587,1656,7.2,"#94b86a"],[1643,1671,7.2,"#9bb86f"],[203,43,7,"#93b568"],[43,333,7,"#89ab5b"],[857,488,7,"#8cb467"],[1904,494,7,"#8fb566"],[893,509,7,"#95ac69"],[1544,512,7,"#93b863"],[1305,513,7,"#92b56c"],[1823,514,7,"#93a44e"],[277,574,7,"#91b568"],[664,581,7,"#aeb675"],[725,581,7,"#b0b770"],[1249,615,7,"#95b16d"],[773,651,7,"#b1b674"],[801,652,7,"#b2b96a"],[1834,663,7,"#96af6a"],[484,692,7,"#c8cb92"],[1441,701,7,"#988b44"],[824,713,7,"#b0b76c"],[824,739,7,"#afb46a"],[236,747,7,"#bcb270"],[810,758,7,"#b3b96f"],[653,817,7,"#9cb972"],[1770,857,7,"#82a85d"],[1764,983,7,"#8fb36f"],[1011,1002,7,"#b7ba79"],[1044,1004,7,"#98b974"],[1044,1131,7,"#97b870"],[1751,1195,7,"#8db15f"],[1334,1257,7,"#98b569"],[1260,1330,7,"#9db372"],[1760,1362,7,"#95b96b"],[1707,1439,7,"#87ab6a"],[1025,1525,7,"#828f4e"],[1180,1540,7,"#7d914f"],[959,1552,7,"#8db261"],[1327,1589,7,"#92b86a"],[1489,1627,7,"#9ab669"],[1418,1636,7,"#9eb86e"],[23,87,6.6,"#94b467"],[969,621,6.6,"#85843b"],[939,622,6.6,"#85853e"],[1936,695,6.6,"#92b169"],[628,704,6.6,"#99a249"],[761,731,6.6,"#a3a966"],[560,744,6.6,"#93a645"],[555,769,6.6,"#d0d4a2"],[1597,855,6.6,"#878438"],[1864,859,6.6,"#85aa61"],[1891,864,6.6,"#83a056"],[1726,901,6.6,"#84a458"],[1686,1055,6.6,"#96b26d"],[180,1250,6.6,"#99c177"],[1225,1522,6.6,"#778e45"],[1347,1592,6.6,"#9bb070"],[1486,599,6.4,"#999e3e"],[714,748,6.4,"#a29c4c"],[1932,813,6.4,"#8fac61"],[1283,925,6.4,"#a0a961"],[1096,1003,6.4,"#cdd5a4"],[1359,1203,6.4,"#8fb063"],[1285,1296,6.4,"#98a249"],[1699,1312,6.4,"#87a762"],[1773,1319,6.4,"#858f3a"],[1015,1408,6.4,"#b6c68c"],[1227,1408,6.4,"#b4c68d"],[240,758,6.4,"#bbb36a"],[909,769,6.4,"#b7c881"],[401,809,6.4,"#cfd09e"],[571,810,6.4,"#cfce9e"],[1720,908,6.4,"#a9b346"],[451,1161,6.4,"#90a967"],[1751,1544,6.4,"#99b268"],[1127,610,6.2,"#8c8437"],[795,789,6.2,"#9da74e"],[1545,824,6.2,"#939f45"],[1735,870,6.2,"#92b168"],[1699,993,6.2,"#98bb71"],[1097,1015,6.2,"#c8cfa0"],[1680,1105,6.2,"#b4b944"],[976,1235,6.2,"#789d56"],[199,165,6,"#96b266"],[184,179,6,"#93b56d"],[208,221,6,"#96bb69"],[1169,513,6,"#95b26b"],[1205,513,6,"#97b770"],[1140,612,6,"#92af6c"],[1943,738,6,"#aeae5c"],[447,768,6,"#cfd29e"],[854,769,6,"#b8c57e"],[862,769,6,"#bac881"],[870,769,6,"#b9c882"],[878,769,6,"#b9cb86"],[886,769,6,"#b7c983"],[894,769,6,"#b9cb84"],[560,811,6,"#d2d0a1"],[1754,820,6,"#afb746"],[1793,857,6,"#7b8d3c"],[1304,917,6,"#97a443"],[1783,943,6,"#a1b35f"],[1043,974,6,"#99b770"],[209,1074,6,"#a4c379"],[1774,1342,6,"#85903a"],[1016,1379,6,"#bbc78b"],[895,1409,6,"#90b268"],[937,1452,6,"#8da460"],[1291,1456,6,"#838f59"],[951,1481,6,"#b8c78e"],[1715,1492,6,"#97b66e"],[16,66,5.8,"#98ba68"],[504,364,5.8,"#758c4d"],[1138,514,5.8,"#8ea157"],[901,770,5.8,"#b6c782"],[580,810,5.8,"#cfd09f"],[758,821,5.8,"#86913c"],[1580,879,5.8,"#919a44"],[1326,909,5.8,"#9ea95c"],[263,930,5.8,"#94b167"],[1607,934,5.8,"#909341"],[429,1010,5.8,"#99b470"],[445,1060,5.8,"#b8c774"],[470,1080,5.8,"#b0c375"],[228,1152,5.8,"#97b66f"],[443,1164,5.8,"#8ea968"],[1007,1239,5.8,"#89a160"],[163,1285,5.8,"#9cb973"],[1708,1453,5.8,"#9ab775"],[74,1519,5.8,"#b1c38a"],[1207,1528,5.8,"#88925e"],[1052,1557,5.8,"#829050"],[1186,1560,5.8,"#7c8e4a"],[74,43,5.6,"#bac085"],[74,326,5.6,"#b5be86"],[74,404,5.6,"#b9bb82"],[1447,508,5.6,"#9ba445"],[75,560,5.6,"#b8bd85"],[75,570,5.6,"#b7bf89"],[74,589,5.6,"#b3c286"],[74,775,5.6,"#b8bf83"],[74,844,5.6,"#b0bc87"],[74,873,5.6,"#b2bd88"],[74,941,5.6,"#b7bf83"],[74,951,5.6,"#b4be87"],[74,980,5.6,"#b8bf8c"],[456,1065,5.6,"#b1c97d"],[74,1196,5.6,"#b8c08b"],[74,1235,5.6,"#b2c188"],[75,1245,5.6,"#b2bc86"],[1687,1279,5.6,"#a9b473"],[74,1283,5.6,"#b7be89"],[1733,1397,5.6,"#97a54d"],[74,1567,5.6,"#b5c088"],[74,1664,5.6,"#b6be88"],[74,1674,5.6,"#b9bf86"],[75,1713,5.6,"#b5c08c"]],blocks:[{p:[[1711,1660],[1709,1672],[1717,1672],[1724,1680],[1741,1676],[1745,1679],[1742,1683],[1744,1688],[1750,1684],[1751,1673],[1755,1669],[1753,1657],[1743,1656],[1734,1661],[1727,1654],[1722,1653]],h:19.8},{p:[[995,1552],[997,1559],[1011,1565],[1011,1587],[1015,1590],[1131,1589],[1129,1585],[1110,1585],[1104,1580],[1100,1582],[1087,1580],[1079,1585],[1073,1582],[1067,1584],[1060,1575],[1051,1579],[1041,1568],[1042,1560],[1039,1558],[1034,1560],[1022,1554]],h:23.4},{p:[[1252,1549],[1216,1552],[1204,1562],[1196,1561],[1198,1571],[1192,1575],[1190,1582],[1186,1585],[1181,1582],[1176,1585],[1170,1578],[1164,1585],[1160,1582],[1161,1574],[1157,1571],[1152,1581],[1142,1581],[1141,1590],[1187,1588],[1216,1591],[1220,1587],[1220,1565],[1224,1562],[1245,1562],[1249,1559]],h:22.4},{p:[[1171,1559],[1170,1555],[1160,1552],[1163,1546],[1170,1545],[1167,1540],[1136,1543],[1082,1542],[1074,1551],[1066,1555],[1075,1564],[1082,1562],[1088,1566],[1093,1560],[1101,1559],[1110,1567],[1117,1562],[1129,1567],[1140,1563],[1147,1566],[1156,1562],[1164,1568]],h:23.7},{p:[[1833,1680],[1749,1607],[1828,1515],[1912,1588]],h:36.4,box:1},{p:[[1571,1520],[1565,1515],[1556,1515],[1543,1521],[1539,1533],[1535,1536],[1512,1536],[1505,1543],[1505,1560],[1512,1567],[1535,1566],[1542,1562],[1542,1554],[1545,1552],[1541,1547],[1543,1542],[1558,1546],[1574,1538]],h:23.3},{p:[[989,1520],[1003,1526],[1014,1524],[1015,1519],[1025,1512],[1035,1521],[1060,1525],[1070,1532],[1161,1531],[1170,1527],[1190,1533],[1196,1525],[1206,1519],[1212,1520],[1220,1513],[1241,1517],[1238,1509],[1226,1510],[1222,1499],[1209,1499],[1169,1478],[1158,1477],[1149,1469],[1125,1482],[1109,1481],[1091,1469],[1025,1499],[1003,1500],[998,1507],[990,1509]],h:37.5},{p:[[1586,1423],[1583,1422],[1574,1427],[1563,1424],[1554,1428],[1553,1433],[1562,1439],[1576,1431],[1583,1434],[1587,1432]],h:16.6},{p:[[1721,1387],[1716,1388],[1714,1401],[1719,1414],[1724,1412],[1725,1406],[1724,1389]],h:15.7},{p:[[1537,1373],[1535,1376],[1540,1413],[1543,1415],[1542,1424],[1547,1428],[1550,1421],[1547,1403],[1551,1398],[1544,1390],[1544,1376]],h:17.3},{p:[[1667,1334],[1676,1338],[1689,1329],[1694,1330],[1700,1327],[1701,1323],[1697,1320],[1691,1319],[1685,1322],[1672,1318],[1667,1321]],h:17.3},{p:[[1303,1300],[1278,1308],[1270,1325],[1269,1348],[1248,1352],[1248,1364],[1257,1370],[1257,1380],[1249,1387],[1249,1392],[1259,1400],[1271,1398],[1282,1403],[1289,1417],[1288,1429],[1296,1433],[1299,1423],[1311,1414],[1312,1384],[1303,1376],[1310,1369],[1311,1359],[1324,1347],[1328,1335],[1326,1317],[1315,1304]],h:32.1},{p:[[1664,1296],[1665,1308],[1672,1312],[1682,1304],[1688,1307],[1697,1302],[1697,1299],[1688,1295],[1682,1298],[1669,1292]],h:17.1},{p:[[1544,1282],[1530,1289],[1531,1297],[1539,1303],[1535,1306],[1528,1300],[1518,1305],[1514,1312],[1516,1315],[1525,1313],[1531,1322],[1520,1337],[1524,1368],[1532,1371],[1535,1361],[1530,1339],[1535,1331],[1533,1320],[1538,1316],[1569,1319],[1575,1349],[1570,1353],[1562,1352],[1560,1360],[1563,1365],[1579,1372],[1580,1387],[1565,1395],[1568,1406],[1580,1404],[1585,1408],[1588,1421],[1594,1417],[1576,1297],[1563,1284],[1555,1288]],h:27.1},{p:[[1444,1274],[1423,1272],[1392,1298],[1368,1298],[1352,1303],[1355,1322],[1347,1340],[1348,1477],[1351,1479],[1367,1478],[1365,1468],[1381,1461],[1492,1462],[1496,1465],[1495,1470],[1502,1471],[1511,1458],[1511,1430],[1518,1425],[1516,1419],[1497,1420],[1496,1437],[1474,1450],[1410,1450],[1392,1443],[1385,1434],[1385,1420],[1375,1417],[1378,1412],[1375,1397],[1379,1394],[1518,1394],[1503,1379],[1496,1387],[1480,1387],[1477,1368],[1461,1364],[1463,1359],[1475,1358],[1479,1351],[1485,1350],[1477,1344],[1477,1338],[1466,1345],[1451,1345],[1444,1340],[1459,1328],[1467,1330],[1473,1324],[1464,1322],[1458,1315],[1461,1307],[1456,1304],[1454,1286]],h:38},{p:[[1659,1254],[1660,1263],[1666,1267],[1679,1260],[1686,1263],[1693,1260],[1690,1248],[1678,1252],[1665,1248]],h:17.5},{p:[[959,1237],[952,1244],[946,1243],[948,1250],[944,1253],[927,1252],[922,1262],[923,1277],[933,1279],[929,1284],[923,1283],[924,1323],[946,1327],[937,1342],[942,1362],[935,1366],[936,1371],[927,1379],[935,1394],[933,1404],[925,1407],[933,1412],[931,1418],[925,1419],[925,1426],[934,1438],[939,1430],[943,1430],[944,1440],[953,1448],[958,1447],[952,1434],[955,1421],[967,1411],[985,1413],[990,1405],[987,1399],[989,1372],[985,1365],[973,1360],[975,1341],[967,1329],[971,1324],[987,1323],[987,1297],[970,1296],[958,1282],[960,1261],[968,1256],[967,1246]],h:35.6},{p:[[1656,1231],[1662,1236],[1679,1228],[1681,1222],[1688,1222],[1688,1217],[1685,1215],[1674,1219],[1662,1215],[1655,1221]],h:17.3},{p:[[1688,1126],[1690,1129],[1708,1132],[1708,1124],[1704,1122],[1692,1122]],h:15.2},{p:[[1445,1108],[1427,1103],[1401,1103],[1396,1106],[1395,1114],[1373,1119],[1365,1135],[1351,1140],[1351,1159],[1359,1174],[1407,1175],[1404,1157],[1409,1143],[1428,1127],[1442,1127],[1440,1118]],h:28.2},{p:[[973,1094],[968,1103],[969,1121],[955,1132],[952,1146],[961,1159],[961,1168],[968,1166],[972,1176],[986,1180],[995,1172],[992,1156],[997,1143],[988,1132],[1001,1126],[1003,1108],[998,1095]],h:25.8},{p:[[1545,1090],[1543,1093],[1549,1103],[1548,1108],[1560,1120],[1545,1140],[1541,1140],[1529,1126],[1521,1127],[1511,1122],[1508,1123],[1517,1135],[1526,1140],[1543,1157],[1556,1148],[1576,1121],[1576,1117]],h:21.4},{p:[[1467,1058],[1475,1067],[1471,1083],[1477,1085],[1484,1082],[1489,1083],[1494,1087],[1496,1097],[1504,1097],[1508,1089],[1495,1079],[1502,1065],[1492,1066],[1471,1056]],h:18.8},{p:[[1302,1039],[1309,1046],[1334,1057],[1334,1067],[1339,1079],[1351,1083],[1367,1076],[1371,1066],[1371,1057],[1364,1045],[1350,1042],[1343,1046],[1339,1043],[1339,1035],[1335,1031],[1319,1039]],h:22.6},{p:[[1526,1009],[1528,1031],[1543,1038],[1551,1035],[1550,1021],[1553,1012],[1536,1012],[1530,1007]],h:18.2},{p:[[1534,970],[1534,981],[1528,986],[1536,1e3],[1539,998],[1539,983],[1548,974],[1546,971]],h:16.1},{p:[[1342,960],[1328,959],[1305,968],[1299,977],[1317,975],[1335,983]],h:18.2},{p:[[1005,951],[991,960],[968,962],[965,969],[972,974],[972,989],[967,995],[959,990],[959,975],[942,976],[925,967],[925,1009],[941,1014],[951,1022],[957,1034],[967,1036],[965,1041],[959,1042],[956,1059],[972,1074],[985,1074],[997,1058],[996,1044],[990,1038],[1001,1034],[1002,1005],[993,1e3],[982,1001],[977,994],[987,987],[1010,987],[1e3,977],[1007,955]],h:31.2},{p:[[1496,898],[1500,904],[1495,915],[1500,920],[1497,924],[1500,939],[1505,924],[1516,916],[1531,919],[1537,925],[1541,938],[1546,935],[1557,937],[1564,925],[1575,922],[1575,909],[1563,914],[1552,908],[1549,897],[1542,902],[1536,898],[1526,898],[1524,906],[1515,913],[1505,910],[1499,903],[1501,898]],h:22.2},{p:[[1092,885],[1090,891],[1099,894],[1104,899],[1104,905],[1113,903],[1107,894],[1107,888]],h:15.6},{p:[[1063,885],[1062,888],[1068,892],[1067,903],[1072,906],[1081,905],[1083,895],[1075,892],[1069,884]],h:16.1},{p:[[1314,886],[1307,881],[1296,883],[1301,894],[1314,889]],h:15.1},{p:[[1718,870],[1709,877],[1709,885],[1714,890],[1726,887],[1726,881],[1719,883],[1715,880],[1717,876],[1723,875]],h:15.7},{p:[[1265,867],[1267,880],[1277,886],[1284,881],[1291,880],[1288,875],[1288,866],[1298,858],[1307,860],[1312,867],[1312,872],[1319,875],[1329,875],[1335,872],[1341,876],[1347,876],[1356,870],[1353,857],[1347,853],[1335,858],[1327,854],[1314,857],[1309,850],[1299,847],[1287,848],[1287,857],[1282,864],[1268,863]],h:22.3},{p:[[1719,849],[1718,859],[1726,864],[1735,858],[1743,860],[1743,854],[1738,853],[1730,845]],h:16.6},{p:[[1060,853],[1061,862],[1066,867],[1074,869],[1084,858],[1092,867],[1098,869],[1110,863],[1111,857],[1110,853],[1099,846],[1083,851],[1069,845],[1062,848]],h:19.6},{p:[[1526,841],[1520,845],[1520,849],[1530,855],[1532,864],[1527,871],[1520,874],[1520,884],[1527,886],[1531,891],[1533,888],[1530,886],[1529,877],[1538,869],[1548,869],[1548,857],[1544,854],[1541,845]],h:18.6},{p:[[800,845],[800,874],[804,874],[808,867],[814,865],[811,861],[813,853],[835,852],[839,855],[836,866],[843,871],[846,885],[850,885],[849,843],[806,840]],h:20.4},{p:[[1275,837],[1259,839],[1246,835],[1237,842],[1222,836],[1214,842],[1216,855],[1206,860],[1200,849],[1194,846],[1168,849],[1161,845],[1150,848],[1140,844],[1128,853],[1134,867],[1169,865],[1176,869],[1185,864],[1194,870],[1202,868],[1209,878],[1201,884],[1148,884],[1144,891],[1149,894],[1212,894],[1221,891],[1216,880],[1224,875],[1234,882],[1243,880],[1248,872],[1245,861],[1261,855]],h:28.6},{p:[[1872,814],[1875,820],[1885,822],[1891,810],[1877,809]],h:15.3},{p:[[1499,801],[1492,807],[1484,808],[1474,799],[1467,806],[1466,814],[1456,816],[1449,822],[1448,829],[1454,833],[1454,836],[1467,843],[1469,854],[1481,854],[1499,837],[1498,824],[1505,818],[1515,818],[1511,809]],h:23.4},{p:[[1338,788],[1332,794],[1330,801],[1335,807],[1343,810],[1348,802],[1345,795],[1350,790]],h:16.4},{p:[[314,778],[228,779],[204,787],[201,857],[212,861],[214,873],[224,872],[215,854],[215,846],[235,827],[246,825],[257,829],[266,837],[271,849],[268,864],[259,873],[246,878],[228,875],[234,882],[233,888],[240,894],[241,906],[227,926],[254,925],[274,919],[279,928],[295,927],[296,917],[314,905]],h:38},{p:[[992,777],[925,776],[922,779],[922,793],[940,800],[940,814],[955,816],[960,814],[960,807],[951,801],[951,791],[963,784],[968,786],[976,796],[993,796],[995,789]],h:22.1},{p:[[597,777],[590,775],[577,780],[550,780],[548,790],[561,793],[582,793],[587,796]],h:18.4},{p:[[1475,775],[1471,768],[1461,760],[1451,767],[1437,762],[1426,772],[1414,778],[1407,792],[1411,800],[1418,805],[1430,798],[1442,807],[1449,807],[1452,801],[1444,794],[1445,784],[1454,778],[1462,780],[1468,786],[1474,780]],h:22.6},{p:[[666,739],[663,741],[664,763],[674,766],[679,776],[660,780],[651,791],[653,806],[667,817],[687,818],[691,811],[691,797],[686,786],[707,780],[713,772],[713,760],[700,747],[687,747]],h:25.8},{p:[[1403,738],[1399,738],[1394,743],[1382,740],[1379,746],[1399,753]],h:15.5},{p:[[1164,760],[1164,765],[1170,769],[1166,795],[1179,796],[1184,803],[1184,813],[1180,817],[1183,823],[1177,829],[1189,834],[1197,827],[1195,818],[1208,806],[1219,805],[1230,815],[1243,810],[1254,815],[1264,810],[1272,814],[1285,810],[1294,815],[1307,808],[1305,796],[1310,790],[1323,790],[1332,784],[1332,761],[1338,754],[1335,743],[1329,741],[1242,741],[1233,755],[1237,760],[1238,775],[1237,789],[1232,793],[1228,790],[1229,759],[1219,759],[1211,750],[1217,738],[1228,736],[1225,730],[1193,731],[1191,745],[1205,754],[1204,763],[1196,769],[1187,767],[1180,756]],h:38},{p:[[330,751],[336,760],[416,757],[454,759],[462,755],[462,750],[454,747],[423,748],[416,743],[415,729],[402,726],[381,728],[377,745],[373,748],[334,748]],h:24.1},{p:[[1775,797],[1775,701],[1922,701],[1922,797]],h:38.6,box:1},{p:[[645,716],[622,719],[619,701],[610,692],[581,697],[584,720],[577,730],[569,733],[568,756],[579,765],[597,763],[604,751],[599,733],[611,727],[615,730],[614,743],[621,755],[629,758],[644,755],[652,741]],h:27.8},{p:[[640,661],[641,667],[651,671],[640,684],[641,703],[652,710],[674,706],[678,696],[672,680],[674,676],[679,676],[688,686],[703,684],[701,669],[707,664],[715,663],[724,669],[737,663],[745,668],[747,677],[736,687],[736,694],[730,701],[735,722],[743,727],[766,722],[777,743],[784,748],[814,747],[813,736],[820,725],[813,713],[820,703],[822,675],[810,662],[784,656],[772,663],[766,675],[759,677],[750,671],[747,657],[707,656],[696,664],[663,656],[645,656]],h:35.8},{p:[[876,663],[876,666],[891,672],[901,685],[897,697],[899,701],[915,700],[927,687],[941,686],[929,676],[930,667],[937,661],[947,662],[952,669],[951,678],[943,685],[953,687],[962,681],[961,658],[881,656]],h:23.9},{p:[[1103,654],[1106,658],[1106,672],[1109,680],[1120,679],[1114,672],[1114,663],[1125,655],[1136,662],[1137,670],[1153,669],[1154,656],[1146,651],[1110,650]],h:19},{p:[[1050,678],[1085,680],[1098,664],[1101,653],[1082,651],[1078,662],[1066,667],[1058,661],[1057,651],[1049,652]],h:20.2},{p:[[336,625],[323,628],[323,632],[319,635],[319,638],[332,651],[333,663],[328,673],[330,676],[339,673],[339,628]],h:18},{p:[[1523,612],[1521,613],[1520,633],[1522,636],[1531,622]],h:15.1},{p:[[1559,557],[1548,556],[1538,562],[1541,569],[1537,572],[1530,570],[1523,576],[1523,582],[1534,582],[1540,579],[1546,586],[1555,588],[1554,578],[1549,575],[1552,566],[1557,565]],h:18.1},{p:[[330,556],[340,565],[341,572],[345,574],[372,572],[376,568],[374,565],[364,568],[353,557]],h:17.3},{p:[[462,552],[457,557],[457,578],[463,583],[472,582],[478,577],[478,570],[467,560],[466,553]],h:17.4},{p:[[1218,555],[1220,558],[1226,555],[1237,558],[1265,556],[1259,549],[1257,538],[1228,540],[1225,550]],h:18.7},{p:[[1054,541],[1055,555],[1063,558],[1081,557],[1073,549],[1072,539],[1058,538]],h:17},{p:[[1359,555],[1352,550],[1351,540],[1344,537],[1329,539],[1329,549],[1322,557],[1357,558]],h:17.8},{p:[[922,539],[923,548],[917,556],[930,560],[945,557],[938,549],[939,538]],h:17.1},{p:[[723,536],[701,540],[696,537],[690,540],[670,538],[668,542],[678,545],[720,544]],h:16.3},{p:[[946,530],[961,542],[957,556],[966,556],[979,563],[994,558],[984,549],[984,541],[990,532],[984,529],[971,529],[965,533],[959,530]],h:19.7},{p:[[872,538],[875,556],[880,555],[885,558],[897,556],[902,559],[907,557],[900,548],[901,536],[895,530],[886,529],[880,532],[878,537]],h:18.8},{p:[[493,529],[502,544],[509,550],[514,550],[504,534],[497,528]],h:15.3},{p:[[1090,554],[1104,563],[1110,560],[1125,563],[1143,556],[1159,557],[1166,563],[1187,557],[1209,558],[1211,555],[1204,551],[1202,543],[1211,532],[1207,527],[1189,529],[1188,536],[1182,540],[1181,551],[1168,556],[1160,549],[1160,540],[1167,534],[1165,527],[1151,526],[1143,532],[1136,526],[1126,529],[1103,527],[1095,537],[1096,547]],h:26},{p:[[1314,529],[1305,525],[1293,530],[1288,538],[1281,539],[1282,548],[1271,559],[1286,561],[1294,557],[1313,556],[1307,549],[1307,540],[1315,533]],h:19.5},{p:[[712,524],[695,520],[690,523],[682,522],[677,527],[695,531],[700,528],[710,528]],h:15.8},{p:[[806,521],[806,537],[808,538],[818,533],[832,537],[841,533],[830,520]],h:17.5},{p:[[633,511],[630,525],[632,531],[638,535],[647,521]],h:16.1},{p:[[1366,616],[1366,508],[1475,508],[1475,616]],h:34.6,box:1},{p:[[785,567],[783,551],[772,547],[763,535],[763,523],[769,511],[763,507],[755,512],[743,498],[732,511],[721,516],[720,532],[729,531],[734,540],[754,539],[759,547],[755,553],[679,554],[668,551],[659,553],[654,563],[644,565],[633,553],[600,552],[602,561],[608,563],[617,575],[632,567],[673,573],[700,568],[711,575],[721,569],[761,568],[775,574]],h:29.3},{p:[[1560,520],[1560,527],[1570,526],[1581,535],[1576,546],[1560,547],[1564,551],[1606,551],[1616,537],[1627,544],[1657,551],[1677,563],[1681,570],[1689,570],[1692,574],[1689,580],[1703,591],[1708,601],[1709,616],[1704,629],[1729,642],[1740,639],[1753,624],[1759,623],[1778,640],[1779,649],[1792,657],[1808,679],[1820,674],[1817,656],[1832,641],[1835,630],[1852,609],[1826,587],[1813,604],[1781,582],[1776,584],[1779,595],[1788,594],[1792,599],[1786,609],[1694,540],[1698,535],[1706,543],[1715,542],[1723,552],[1757,572],[1767,584],[1773,584],[1764,568],[1734,546],[1727,545],[1691,513],[1702,497],[1678,480],[1670,481],[1655,509],[1642,519],[1640,525],[1625,524],[1617,534],[1611,527],[1614,525],[1612,520],[1612,526],[1606,530],[1597,528],[1595,520],[1586,517]],h:38},{p:[[510,453],[502,458],[501,477],[504,484],[511,490],[510,496],[518,499],[528,498],[535,490],[535,486],[528,488],[520,486],[512,480],[509,467],[517,459],[514,454]],h:18.2},{p:[[729,446],[722,447],[721,456],[714,455],[707,461],[702,458],[698,465],[704,467],[723,462],[724,456],[728,454]],h:15.9},{p:[[49,440],[45,448],[44,470],[45,476],[55,478],[57,475],[53,470],[52,457],[54,448]],h:16.5},{p:[[701,417],[695,427],[699,437],[694,442],[698,446],[698,451],[702,453],[709,440],[703,436],[708,428],[704,418]],h:16.5},{p:[[706,406],[689,407],[675,417],[672,439],[674,450],[683,459],[680,464],[682,467],[691,462],[692,456],[682,452],[683,446],[677,441],[677,428],[693,412],[702,413],[707,410]],h:18},{p:[[556,391],[549,400],[549,441],[559,448],[558,458],[579,476],[580,485],[553,489],[552,496],[559,507],[566,508],[571,493],[582,494],[597,513],[580,525],[581,530],[600,522],[599,517],[607,513],[611,516],[607,528],[611,538],[617,514],[631,508],[628,483],[632,474],[642,464],[663,458],[657,451],[629,460],[620,454],[630,446],[649,443],[651,396],[643,392]],h:37.9},{p:[[207,466],[125,384],[207,303],[288,384]],h:36.2,box:1},{p:[[659,281],[659,284],[666,287],[673,284],[678,287],[686,284],[692,287],[700,284],[706,287],[714,284],[723,287],[728,284],[721,279],[714,282],[708,278],[701,281],[693,278],[686,282],[679,278],[672,283],[665,279]],h:17.1},{p:[[633,280],[635,287],[643,284],[652,287],[657,284],[657,281],[652,279],[643,282],[637,278]],h:15.1},{p:[[604,196],[604,199],[608,201],[615,198],[621,202],[629,199],[638,202],[644,199],[651,203],[658,199],[666,202],[672,198],[679,202],[686,198],[694,202],[700,198],[706,202],[715,199],[722,203],[729,199],[733,201],[740,199],[737,193],[729,196],[724,193],[715,195],[691,193],[686,196],[679,193],[671,196],[666,193],[658,197],[652,193],[644,195],[635,193],[629,197],[623,193],[615,196],[607,193]],h:19.6},{p:[[687,138],[691,142],[701,139],[706,142],[715,140],[720,143],[728,140],[728,137],[723,134],[715,138],[709,134],[701,137],[693,134]],h:16},{p:[[630,137],[635,143],[643,140],[651,143],[657,139],[652,134],[644,137],[635,134]],h:15.4},{p:[[810,121],[808,122],[808,140],[816,141],[816,122]],h:15.3},{p:[[716,49],[716,52],[721,55],[729,52],[738,55],[741,52],[738,47],[729,50],[722,47]],h:15.1}],rounds:[[1667,1532,38.4],[399,1512,74.6]],stalls:[[1431,1542,124,68,0,2],[1308,1496,31.2,19.6,-.3,1],[926,1496,26,18.7,.3,1],[1379,1483,16.5,15.7,1.1,1],[1120,1368,29.3,28.6,.2,1],[1382,1254,61.1,59,-1.5,1],[1455,1243,43.7,41.7,-.2,1],[932,1188,34.7,21,1.5,1],[931,1111,76,21,-1.6,1],[1733,1082,21,21,-1.6,1],[1574,1055,29.5,21.3,.1,1],[742,1044,79.3,58.8,.8,2],[1731,1019,36,36,-1.6,1],[1589,990,15,14,-1.6,1],[1734,933,40.9,39.5,.1,1],[470,929,52.5,37.1,-1.5,1],[673,867,42,12,0,1],[590,878,70,64,-1.6,1],[456,867,65,49,0,1],[744,866,68,50,0,1],[1760,803,19.4,13.5,.2,1],[781,811,37,37,-1.6,1],[901,800,22.8,21,-.5,1],[735,806,41,38,-1.6,1],[629,786,17,12,0,1],[1691,779,19.9,12.8,1.3,1],[480,795,76.3,43.4,-.8,1],[1379,771,22,21,0,1],[982,679,22.4,22,-1.4,1],[258,643,94.6,68.8,-1.5,2],[396,564,22,16,0,1],[459,525,32,31,-1.6,1],[1769,536,124.4,22,.6,2],[129,448,40,9,-1.6,1],[452,424,87.3,37.4,.1,2],[4,306,23,9,-1.6,1]],tents:[[957,276,22,10,-1.6],[933,276,22,9,-1.6],[908,276,22,9,-1.6],[884,275,21,9,-1.6],[860,275,21,9,-1.6],[836,275,21,9,-1.6],[812,276,22,9,-1.6],[957,203,21,9,-1.6],[933,203,20,10,-1.6],[908,203,21,9,-1.6],[884,203,21,9,-1.6],[836,203,20,9,-1.6],[812,203,21,10,-1.6],[860,202,21,9,-1.6],[426,132,20,9,-1.6],[957,131,21,10,-1.6],[933,131,21,10,-1.6],[908,131,21,9,-1.6],[884,131,21,9,-1.6],[860,131,21,9,-1.6],[836,131,21,10,-1.6],[523,131,21,9,-1.6],[499,132,22,10,-1.6],[474,131,21,9,-1.6],[450,131,21,9,-1.6],[402,131,21,10,-1.6],[378,131,21,10,-1.6],[957,58,21,9,-1.6],[933,58,21,10,-1.6],[908,58,21,9,-1.6],[884,58,20,9,-1.6],[860,58,20,10,-1.6],[835,58,20,9,-1.6],[811,58,21.3,9.3,1.5]],parasols:[[985,1340,15.5],[1114,1088,22.3],[1503,979,16.8],[790,956,21.9],[1334,624,13.7],[1055,616,14],[884,616,13.8],[655,615,14],[773,615,13.6],[904,526,10.3],[1003,204,11.7],[1002,130,12.5],[1001,58,12.2],[575,57,12.1]],sails:[[1e3,1456,50.3,-1.4],[1325,1142,40.5,-.6],[1594,1056,40.5,-1.2],[1412,1010,42.1,-1.6],[1227,918,27.2,-1.5],[527,823,27.5,-1.4],[1111,811,55.7,-.5],[877,724,55,-1.6],[862,654,29.2,-1.5],[316,137,34.3,-1.6]],signs:[[1118,1449,30.7],[974,1431,19.6],[1265,1418,21.6],[977,1274,21.2],[1518,1256,35.9],[810,1203,30.1],[919,1157,21.3],[1690,1149,20.6],[1436,1159,31.7],[1351,1117,19.5],[1526,1105,21],[925,1043,30.1],[1313,1007,29.6],[1736,982,19.5],[576,982,30],[947,954,19.6],[1373,960,29.5],[1520,933,15.9],[1562,902,9.1],[1118,890,9],[1050,887,9],[1744,890,14.5],[370,905,31],[1080,882,9.1],[686,901,31.2],[823,882,20.9],[1300,870,9.8],[1275,854,11.2],[1454,851,12.4],[243,851,23.8],[1508,829,9],[1316,799,9.1],[962,795,9.1],[1455,789,9.1],[607,794,15.7],[1664,786,19.5],[1256,772,9],[1311,764,9],[967,740,17.3],[874,736,17.1],[940,671,9.1],[1125,667,9.1],[760,665,9.1],[308,657,22.3],[452,657,22.1],[393,652,30.1],[328,616,9.1],[1500,623,19.5],[647,553,9.1],[1362,544,9],[1214,544,9.2],[1125,544,9.1],[1084,544,9],[949,544,9],[911,544,9],[1569,536,9],[784,528,19.6],[702,436,26.2]],planets:[[576,1310,43.5],[718,1169,31.2],[570,1143,47.3],[425,1110,49.3],[843,1087,36.9],[737,1049,42.1],[789,955,24.5],[694,964,32.9],[590,872,41]],sea:[[[2078,0],[2075,172],[2081,277],[2101,389],[2141,522],[2148,612],[2132,686],[2091,792],[2048,940],[2007,1146],[1989,1334],[1999,1706],[1987,1799],[2239,1799],[2239,0]]],letters:[{p:[[1763,287],[1748,330],[1753,330],[1757,321],[1776,321],[1779,329],[1785,330],[1771,288]],holes:[[[1766,295],[1770,301],[1774,313],[1773,316],[1759,315]]]},{p:[[1722,287],[1721,329],[1741,330],[1741,326],[1729,326],[1726,322],[1726,287]],holes:[]},{p:[[1690,287],[1674,330],[1680,330],[1684,321],[1703,321],[1706,329],[1712,330],[1697,287]],holes:[[[1693,295],[1696,299],[1701,314],[1700,316],[1685,315]]]},{p:[[1660,287],[1660,330],[1665,330],[1665,287]],holes:[]},{p:[[1593,287],[1593,330],[1598,330],[1598,287]],holes:[]},{p:[[1584,287],[1560,287],[1560,330],[1565,329],[1565,312],[1567,310],[1580,310],[1580,306],[1565,305],[1565,293],[1567,291],[1584,291]],holes:[]},{p:[[1461,287],[1446,330],[1451,330],[1455,321],[1474,321],[1478,330],[1483,330],[1469,288]],holes:[[[1465,295],[1472,315],[1458,316],[1457,313],[1461,301]]]},{p:[[1409,287],[1409,291],[1419,291],[1421,293],[1421,330],[1426,330],[1426,294],[1429,291],[1438,291],[1438,287]],holes:[]},{p:[[1372,287],[1371,330],[1377,330],[1376,315],[1378,312],[1383,312],[1394,330],[1400,330],[1391,314],[1391,312],[1398,308],[1401,299],[1398,291],[1390,287]],holes:[[[1377,292],[1391,292],[1395,297],[1394,304],[1389,308],[1378,308]]]},{p:[[1339,287],[1324,330],[1329,330],[1333,321],[1352,321],[1355,330],[1361,330],[1346,287]],holes:[[[1342,295],[1350,313],[1349,316],[1334,315]]]},{p:[[1281,287],[1281,330],[1286,330],[1286,312],[1288,310],[1308,310],[1309,329],[1315,330],[1315,288],[1309,288],[1308,306],[1288,306],[1286,304],[1286,287]],holes:[]},{p:[[1622,287],[1616,290],[1609,298],[1607,304],[1608,316],[1615,326],[1624,330],[1635,330],[1643,326],[1648,319],[1641,319],[1637,324],[1631,326],[1621,324],[1616,320],[1613,313],[1614,300],[1619,294],[1626,291],[1633,291],[1642,298],[1648,297],[1639,288],[1629,286]],holes:[]},{p:[[1527,286],[1518,289],[1510,296],[1507,304],[1507,313],[1511,322],[1518,328],[1524,330],[1535,330],[1547,322],[1551,313],[1551,305],[1548,296],[1542,290]],holes:[[[1525,291],[1533,291],[1539,294],[1544,300],[1544,316],[1540,322],[1535,325],[1527,326],[1521,324],[1515,318],[1513,313],[1514,300],[1520,293]]]},{p:[[1897,284],[1889,290],[1888,297],[1893,297],[1893,294],[1897,289],[1903,288],[1910,293],[1910,301],[1907,307],[1887,326],[1887,328],[1917,329],[1916,325],[1899,325],[1897,323],[1911,310],[1916,298],[1912,287],[1906,284]],holes:[]},{p:[[1859,284],[1854,286],[1849,292],[1847,300],[1847,315],[1851,325],[1854,328],[1865,330],[1873,327],[1877,320],[1879,309],[1878,296],[1874,288],[1870,285]],holes:[[[1860,289],[1868,290],[1873,299],[1872,319],[1865,325],[1858,324],[1855,321],[1852,312],[1854,294]]]},{p:[[1819,284],[1812,289],[1810,297],[1815,297],[1816,293],[1820,289],[1826,288],[1832,293],[1832,302],[1826,311],[1810,325],[1810,329],[1839,329],[1839,325],[1820,324],[1836,306],[1838,293],[1836,289],[1829,284]],holes:[]},{p:[[1943,283],[1937,284],[1931,288],[1927,296],[1926,304],[1929,323],[1932,327],[1940,330],[1951,328],[1957,319],[1956,308],[1951,302],[1939,301],[1933,305],[1931,304],[1932,295],[1939,288],[1945,288],[1951,294],[1955,294],[1952,287]],holes:[[[1937,306],[1945,305],[1951,310],[1952,318],[1948,324],[1938,325],[1933,321],[1932,311]]]},{p:[[1817,150],[1816,197],[1819,211],[1829,227],[1845,239],[1856,243],[1873,245],[1904,243],[1923,234],[1937,219],[1943,203],[1943,150],[1938,145],[1928,145],[1922,153],[1923,189],[1922,202],[1919,209],[1907,221],[1892,226],[1868,226],[1859,224],[1850,219],[1842,211],[1837,197],[1837,151],[1832,145],[1828,144],[1822,145]],holes:[]},{p:[[1675,151],[1670,162],[1670,235],[1674,242],[1683,244],[1688,242],[1691,238],[1691,165],[1693,163],[1770,164],[1775,169],[1776,177],[1769,184],[1700,185],[1700,190],[1708,200],[1715,203],[1745,204],[1781,243],[1789,244],[1795,241],[1797,238],[1796,230],[1773,204],[1786,196],[1792,190],[1796,182],[1796,165],[1787,152],[1779,147],[1768,144],[1690,144],[1682,146]],holes:[]},{p:[[1639,144],[1633,147],[1630,151],[1630,236],[1632,241],[1638,244],[1646,243],[1651,237],[1651,151],[1647,146]],holes:[]},{p:[[1486,155],[1484,160],[1484,228],[1487,235],[1492,240],[1502,244],[1582,244],[1597,238],[1607,227],[1611,217],[1611,208],[1603,193],[1610,183],[1611,170],[1605,156],[1595,148],[1581,144],[1504,144],[1494,147]],holes:[[[1505,164],[1584,164],[1589,169],[1590,176],[1585,183],[1580,185],[1513,185],[1516,194],[1522,200],[1530,203],[1584,204],[1590,212],[1589,219],[1582,225],[1507,225],[1505,223]]]},{p:[[1452,144],[1444,151],[1444,238],[1449,243],[1457,244],[1460,243],[1465,236],[1465,152],[1459,145]],holes:[]},{p:[[1299,149],[1298,238],[1301,242],[1311,244],[1318,239],[1318,179],[1320,176],[1407,242],[1417,244],[1424,239],[1425,157],[1424,150],[1419,145],[1409,145],[1404,150],[1404,211],[1402,213],[1315,146],[1306,144]],holes:[]}],grid:{g:4,w:560,h:450,path:"AAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAABAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAHAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAB8AAAAAAAwAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAH4AAAAPgAAAAAAAAAAgAAAAAAAgAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB+AAAAD4AAAAAAAAAAMAAAAAAAMAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAeAAAAAAAAAADAAAAAAACAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAHgAAAAAAAAAB4AAAAAAAwAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB8AAAAB8AAAAAAAAAAQAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAfPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAHwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAPwAAAAAAAAAAAAAAABwAAAAAAA4AAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAACAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAgAAAAAAAwAAAAAAAADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAIAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAABgAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAMAAAAAAAOAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA/AAAAAAAAAAAAAAAADAAAAAAADgAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAwAAAAAAA4AAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAD8AAAAAAAAAAAAAAAABAAAAAAAMAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAA/AAAAAAAAAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAABAAAAAPwAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAA4AAAAA/AAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAOAAAAAPwAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAf////////8H///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAwAAAAA/AAAAA/////////gAf///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAEAAAAAPgAAAB////////4AAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADwAAAD////////8AAB//z//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAA4AAAB///////4/AAAP/4eA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAMAAAAP//////+GAAAD/8DAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADAAAAD///////jAAAA+/AgB//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAwAAAA///////4AAAAAAAIAf//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAMAAAAH/////+GAAAAAAAGAHv//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAB//////AAAAAAAAAABgf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAf/////wAAAAgAACAAQH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAIA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAQAB//////AAAAAAwAIAGAGH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAQAAAAAAAAAAf/////gAAAAA4wGBDAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAOAAAAAAAAAAH///f/wAAAADwAAAfgAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAADwAAAABAAAAB//zA7AAAAAA4AAABwAAB////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAA+AAAAAQAAAA7w4AAAACAAAGAAAAAAwAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAP4AAAAEAAAAIIEAAAAAgAABAAAAAAYAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAD/AAAABAAAAAABAAAAADxBgAAAAAAACAPg////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA/wAAAAIAAABAAQAAAAAABwEAAAAAAAAB4P////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAP+IAAADAAAAQAGAAAAAAAYBAAAAAAAAAOD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAD/iAAAowAAAODDyAAYAAAABwAAAAwAAABA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAA/8AAAeOAAADx//wYGAAAAA8AAAAPAAAAYf//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAP/AAAAHwAAAAAAA+BgAAAAPAAAADgAAAH////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAD/gAAAD/AAAAAAAPgYAAAADwAAAA4AAOD+f//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAA/4AAAD/4AAAAAAD4HAAAAA8AAAAOAAD7/Hwf/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAG4//AAAAAAAsBwAAAAPAAAADgAA/gQgD///////AAAAAAAAAAAAAAAAAAAH///8P//8AAAAAAAAAAAAAA///wAAAAAAAAOeP/4AAAAAAJAPMAAIHwAAAA4AAPwEQA////////gAAAAAAAAAAAAAAAB//////B/////4AAAAAAAAAAAf//+AAAAA/+Of/h/+AAAAAAAQD/3DvhyAAAAeAAH8A4AH////////wAAAAAAAAAAAAAH///////gP///////AAAAAAAAAf///gAAAAP/B//wf/wAAAAAAEA////4AYAgAxwAB+AOAB/////////wAAAAAAAAAAB/////////4D//wf/////AAAAAAAf///4AAAAD/w//8H/+AAAAAAHAP///8ACAABgEAAfgDgAf//////////gAAAAAAAH///////////B//AD///////8AAAAf///+AAAAA/8P//B//gf////z4D///+AAgAAABgAP4A8AP////////////gAAAH/////////////4/vgAf/////////AA/////wAAAAP/B//w//8P/////+A////AAIAAAAEAD8APwDh///////////////////////////////x4AA////////////////8AAAAD/wf/8P//n//////gP///wAAAAAAAEB+AAfD4P//////////////////////////////8OAAHv///////////////AAAAA/8P//j/////////5D///4AAAAAAADn/hAD/+A////////////////////////////+PwHwABAz///3//////////4AAAAP/B//wf/////////o////AAAAAAAA+B/yAY/AD/////////////////////////4P+B4GDAAAAHwPwf/////////+AAAAD/4f/8H/////////6////wAAEAAAAHAPwAEDwA////////////////////////+cBvAMBAwAAAB4B4H//////////gAAAA/+P//B/////////8H///+AABAAAABgB8AAAwAP////////////////////////CAAwDAQAAAAAGAeB//////////4AAAAP/D//wf////////+A////gAAAAAAAAAfAAAIAB///////////////////////AAAAMAAAAAAgAAADgf5/////////AAAAD/wf/+P////////PgP///4AQAAAAAAADgAACAAcH/////////////////////gAAADAAAAAEYAAAA8H8P////////wAAAA/8P//D////////z4D////AMAAAAAAAA8AABwAOA//////////////////+B/wACAAgAAAAA+AAAADn+B////////8AAAAP/j//wf///////8+A////4CAAAAAAAAEAIAeYDAH///////f/////f////AP8AAAEwAAAAAHAAAAA//gf////////gAAAAAAAAAH////////DAP////kAAAAAAEAAACAD/AABwn////7A+/34fAf5/sAB8AAAB4AAAAABgAAAAP/8P////////4AAAAAHgAAz//////9mwwD/////AAAAAAAAAAAgI/+AAYA///8IAGAwEDgBgAAAAAAAABCAAAAAAAAAAED///////////+AAAAAAoAAD//////+AEMA//B//AAAAAAAAAAAEHfxgAAAH//+AAAAEAAgAAAAAAAAAAAAAAQAAAAAAAAA3///////////wAAAAACAAAf//////gBDAP/gH/gAAACAAAAAAA//4IAAAB///gAAAAAAAAAAAAAAAAAAAEIOIAAAAAEAAY///////////8AAAAAAAAAD//////4kx4D/wA/wAAABgAAAAAAAD8BAAAAf//4AAAAAAAAAAAAAAAAAABDAHvAAAAADAAGEOD/////////AAAAAAAAAAf//////+8+A/8APwACAAYAAAAAAAAfAeAAAP//+AAAgcBhgAwuIIAAACAC5gABAAAAAAYABiBAf////////wAAAAAAAAAD////////PgP/ADgAD8AGDwAAAAAADwHAAAD///5wAYPgf/B8H/HAAAAYAf4AAAAAAAABAADAAD////////8AAAAAAAAAA/////+H//4A/wAwAB/ABg8AAAAAAAAAAHAAP///8AABwD/98A//wAAAD4D/AAAAAAAAAAAAQAA/////////AAAAAAAAAAP////vAZ+OAH8AMAB/4AcfAAAAAAAAAAH8AA///zAAAMAf/nAH3MAAAA+A/wAAAAAAAAAAAAAAP////////4AAAAAAAAAB////ggEHAAA5AAAA/+APvwAAAAAAAAAAAAAB/4AAAAAAAAAAAABAAAAPgP4AAAAAAAAAAAAAAD////////+AAAAAAAAAAf//wYAAAgfAAAAAAf/gH/8AAIAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD4D/AAAAAAAAAAAAIAA/////////gAAAAAAAAAH//4CAAAIBwAAOAAf/8D/DgAH8AAAAAAAAAAD/gAAAAAAAAAAAAAAAAA/A/gADAAAAAAAAADgAf////////4AAAAAAAAAA//+AAAACAMAACAAP//AAgAgAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAAAP5P4AA+AAAAAAAABwAP////////+AAAAAAAAAAP//AAIBAABAfAAAH/4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD/7YAA/4AAAAAADAYIH/////////wAAAAAAAAAD//wBHAYAAQH4AAH/8AAAAAAAAAAAAAAABgAH/gAAAAAAAAAAAAAAAAA//AH///wAAAAAAYOABh////////8AAAAAAAAAA//+AH4BAAEB/IAP//gAAAAAAAAAAAA/vgfAD//7wAdAG/u4HeYeAAAAP/wB///8AAAAAACBgAAP////////AAAAAAAAAAH//AAx4AAAAf/AH//48AAAAAAAAMAAHP/n8///4PIeIN/x/////wAAAD/4A////AAAAAAAAMAAD////////wAAAAAAAAAB//wAAMAAAQH/wH////AAAAAAAAAAwCPj4ePD/sEP/H+f8f/n+f8AAAA/+APD//wAAAAAAAA4AA////////8AAAAAAAAAAf/8AADAAAOD/8B////gAAAAAAAAwICBwMDAwfgeA/B/D+D/w/B4AAAAP/ADgH//AAAAAAAACAAP////////AAAAAAAAAAH//AAAwAX///+Af///4AAAAAAAAICAgICAgID4PgPgfgfgf4HgcAAAAH/wAwA//4AAAAABAAgAD////////wAAAAAAAAAB//gAIeDf////wP///+AAAAAAAACAgICAwICA+B4D4H4H4H+B4HAAAAH/8AAAP/4AAAAAA4AEAAf///////8AAAAAAAAAAf/4Av///////+P////wQAAAAAAAwMCAgMCAgfg+B+B+B+B/gfBwAAAB/8AAAD/4AAAAAAAgAxAH////////AAAAAAAAAAH/+AP/////////////+ODw4HHh4eHhwcHBwcH8fw/4/w/w/8P4+AAAAeAAAAB/8AAAAAAAEAHwB////////wAAAAAAAAAB//gB///f///////////x//H///////f///////////////////8AAAHAAAAA//AAAAAAAAAAgAf///////8AAAAAAAAAAf/4AAA7B/////////////////////////////////4P////////AAABAAAAAP/gAAAAAAAAAAAH////////AAAAAAAAAAH//AAAMQf///////////////////////////////+cB////////wAAAQAAAAD/4AAAAAAAAAAAA////////wAAAAAAAAAB//wAABGH/////98Cf///1////5////n//////T//AAf/H2P///8AAAAAAAAB/+AAAAAAAACAAAD///////8AAAAAAAAAAf/8AAARB/////8AAB///4P///4P///g///5//gf/gAH/gQB////AAABwAAAAf/gAAAAAAAABAAA////////AAAAAAAAAAH//AAAMAf////+AAAP//+B///+B///4P/IAH/8H/4AA/wAAP///4AAA8AAAA//4AAAAAAAAAQAAP///////wAAAAAAAAAB//4AADAH/////AAAD///wf///gf//+H/AAB//B//AR/8AAD/4P/OMP/AAAAP/+AAAAAAAAAAAAD///////8AAAAAAAAAAP/+AAAxB/8D//wAAA///4P///4P///o/wAAf/gf/////gAB/+D/////gAAAB//gAAAAAAAAAAAA////////AAAAAAAAAAD//AAAMQP8Af/8AAAP///j////H///4f8AAH/8P/////8Ad//gf////4AAAAP/4AAAAAAAAAgAAP///////wAAAAAAAAAA//wAADED+AD//gAAD////////9////3/gBj//7//////8f//4P/////AAABz//AAAAEAAAAIAAH///////8AAAAAAAAAAP/8AAAyA/AAf+AAAA///////////////+B///////////////D/////wAAB/f/4AGACAAAADAAD8P/////+AAAAAAAAAAD//gAAIAPgADwAAAAD////8//////////wc//////////////9//z//+ACAfz//ADwBgAAAA4QAeB//////gAAAAAAAAAA//4AAAAD4AAYAAAAAf///wD//7/h/////8DP///////////////8///wPwP8f/8D/A8AAAAMAAHgf/////4AAAAAAAAAAP/+AAAAA8AAEAAAAAH///wAf/gAAP////+AA//H/////////////////P+H/n//////gAAgGAAB4H/////+AAAAAAAAAAD//gAAAAPAAAAAAAAA///8AH/wAAD/////AAP8ABAA//////////////////+//////4AAcBgAAeD//////gAAAAAAAAAA//8AAAADwAAAAAAAAf//gAAACAAAA/AAAAAD+AAAAH//////////////////3//////EAEwQAAPx//////wAAAAAAAAAAP/8AAAAA8AAAAAAAAH//wAAAAAAAABgAAAAA/gAAAA//////////////////9///////gAGAAAB///////8AAAAAAAAAAD/+AAAAAPAAAAAAAAB//4AAAAAAAAAQAAAAAP4AAAAP//////////////////v//////8ABgAAAf///////AAAAAAAAAAAf/AAAAAD4AAAAAAAA//+AAAAAAABAcAAAAAD+AAAAH//////////////////9///////AAYAAAH///////gAAAAAAAAAAH/wAAAAA+AAMAAAAAP//wAAAAAAAwEAAAAAA/gAEAB///////////////////H//////4AAAAAB3//////4AAAAAAAAAAB/8AAAAAPwAHAAAAAD//+AAAAAAAECAAAAAAP4ADAA///////////////////4///////AQAAAAYf/////+AAAAAAAAAAAf/gAAABH+AD8AAAAA///AAAAAAAAAAAAAAAD/ABwD//////////Z/////////P//////weAAAGMD//////gAAAAAAAAAAH/4AABh//4D/z4AAAPx/wAAAAAAAAAAAAAAA/wA8H/////////4AM////////7//////gPAAAD/A//////wAAAAAAAAAAB/+AAAY///z//+AAADwH4AAAAAAAAAAAAAQAf8Af//////////+AAB////////f/////wPgAgABwP/////8AAAAAAAAAAAf/gAAGH//////gAAD8B+AAA+AAAA+AAAGeD//AP///////////4AAf///////7/////4DwAAAAMH//////AAAAAAAAAAAH/4AADh//////4AAB+ANgAYDgAAAfwAAP/5//wDz////////Mf/8AA////////f/////AAAAAABw//////gAAAAAAAAAAB/+AP/wf/////+AAAPAAAAMAwAAAP8AAH///f8A9/////+/HAD//kAH///////7/////wAAAAAAYB/////4AAAAAAAAAAAf/AH/8H//////gAADgAAADgYAAAD/gAD///h/AP/////+BAwAf//gAf//////+f////+AAAAAAGAf////8AAAAAAAAAAAH/wH//B//////4AAAwAAAA4EAAAAP8B94AgAfwH//////gAEAH///gB///////h/////gAAAAAAAH/////AAAAAAAAAAAB/wD//4//////+AAAIAAAAfCAAAAB5gR+AIAH4D//////wEBAB//D8Af//////8f////4AAAAAAAA/////wAAAAAAAAAAAfwA//////////gAACAAAAf/gAAAAAAADgCAB+A//////8BA4Aw9gf4P///////H////+AAAAAAAAP////4AAAAAAAAAAAH8AH/////////4AABgAAAH/4AAAAAAAA4AgAfgP///8P/g4fAYDgD/Hx//////+/////gAAAAAAAH////+AAAAAAAAAAAB+AB/////////+AAH8AAAB//AAAACAAAOAAAH9////+B/8f/+GAMBg/4H//////3////4AAAAAAAB/////gAAAAAAAAAAAfAAP/////gD//gAB/wAAAAf/AAADgAADgAAB/////9Af/////gAAQP8A///////////+AAAAAAAA/////wAAAAAAAAAAAHwAD/////wAf/4AA/wAAAAD/4AAAQAAA4AAAf////8AAA////4AAcB/AB//////v////gAAAAAAY/////8AAAAAAAAAAAA8AACf4f/8AH/+AAHgAAAAA//gAAAAAAOAAAH////+AAAP///+AAHAf4Af/////9////gAAAAAAH//////AAAAAAAAAAAAPAAAD+H//AB//gABwAAAAAH/8AAAAAADgAAB////gAAADAAADgAAAP/AH//////v///wAAAAAAD//////gAAAAAAAAAAAD4AAA/x//wAf/4AAcAAAAAAD/+AAAAAA4AAAf///gADgAAAAAAAAAH/4D//////pn//4AAAAAAAA/////4AAAAAAAAAAAA+AAAf8eAAAAAeAAPAAAAAAAf/wAAAAAOAAAH///4AD4AAAAAAAAAPj/z//////AAe/+AAAAAAAAD////8AAAAAAAAAAAAPgAAB/nAAAAABgAHwACAAAAH/+ABgAADgAAB///8AB8AAAAAAAmADwf/+f////gAAA/gAAAAAAAAf////AAAAAAAAAAAAD8AAAf5wAAAAAYAH8AAAAAAAB/+AYAAA4AAAf//+AA4AAAAAAAeMA4H//j////8AAAP4AAAAAAAAH////wAAAAAAAAAAAA/gIAX/8AAAAAOAB+AAAAAAAAP/wGAAAOAAAH///AAAAAAAMAAPAYeA//wP////AAAD+AAAAAAAAA////4AAAAAAAAAAAAP8BAF//gAAAAAAAPgAAAAAAAD/8BgAABgAAA///gAAAAAADAA/wB/AD/4A////4AAB/gAAAAAAAAP///+AAAAAAAAAAAAD+AYA///gAAAAAADwAAAAAAAAf/gwAAAYAgAH//gAAAAAAAwAP4APgA//AP///+AAAf8AAAAAAAAD////gAAAAAAAAAAAA/gHAP//wAAAAAAAcACAAAAAAAP/8AAAGAIAB//wAUAAAIAMAD+AHwAH/wD///+AAAH/gAAAAAAAA////wAAAAAAAAAAAAP4B4P//4AAAAAAAOAAIAAAAAAB//AAAAAAAAf/4ABgAAAADAA/gHwAA/+Af///AAAD/+AAAAAAAAf///8AAAAAAAAAAAAD+AAAAA+AAAABAADwAAAAAAAAAf/wAAAAAAAP/8AIYAAAAAwAH4D4AAP/gP///gAAAf/gAAAAAAAH///+AAAAAAAAAAAAA/wAAAAPgAAAAAAD8AAAAAAAAAAP+HAAAAAAH/+AMGAIAAAMAD/A8AAH+eH///4AAAH/4AAAAAAAD////gAAAAAAAAAAAAP8AAAAA4AAAAAAA/AAAAAAAYAAB//4AAAAAB//ACDACAAADAAH8+AABnB7///+AAAD/+AAAAAAAD////4AAAAAAAAAAAAD/AAAAAOAAAAAAAPwAAAAAAAAAAP//wAAAAAf/gDAQAgAAAQAAf/gABggP9///gAAA/4AAAAAAAP////8AAAAAAAAAAAAA/wAAAADwAAAAAAH4AAAAAAAAAAAf/+AAAAAP/wDwEAAAAAAAAH/4AAYAD+P//4AAAfMAAAAAAAD/////AAAAAAAAAAAAAP8AAAAA8AAAAAAB8AAAAAAAAAAAB//wAAAA//8A3jAAAAAAAAB//AAMAA/B//+AAAHgAAAAAAAA/////wAAAAAAAAAAAAD/AAAAAPAAAAAAA/AAADwAAAAAAAf/8AAAf///Af/wAAAAAAAAP/wAGAAfwP//wAAAwAAAAAAAAP////8AAAAAAAAAAAAA/wAAAADgAAAAAA/wAAAMAAAAAAAAP/AAAP///4Pz+AAAAAAAAD/+GDAAP+B//+BAAAAAAAAPAAH////+AAAAAAAAAAAAAP8AAAAA4AAAAAAf+AAAAAAAAAAAAB/4EAH///B/8nAAAAAAACD///xwAHnwP//94AAAAAAAAAAB/////gAAAAAAAAAAAAD/AAAAAeAAAAAAPv4AGAAAAAAAAAAf/HAB///AHn5AAAAAAAAB////wAAg+B////ABgAAAAAAAB/////wAAAAAAAAAAAAA/wAAAADgYAAEAHh+AB4AAAAAAAAAH///g///wAAIAAAAAAAAAf///wAAIBgf///4B8AAAAABAAA////8AAAAAAAAAAAAAP8AAAAA8PB4fADwf////gY4AAAAAB///////4AAAABAP/////////4AACAIH//8eAfAAAAAAAAAH////AAAAAAAAAAAAAD/AAAAAP///v4B8H////8P/gAAAAA///////+AAAAA8D/////////+AAAgDA//+AgHgAAAADgAAB////gAAAAAAAAAAAAA/wAAAAD/////h/h/////3/+YxAfP////////gAAAAOA//////////gAAMB4H/+AEDwAAAAAAAAAP///4AAAAAAAAAAAAAP4AAAAAAAAAAAD9/AAAAAAAAAAP/////////8AAMAHwfjjH//////8AAD4OA/+ABg8AAAAAAAAAD///+AAAAAAAAAAAAAD+AAAAAAAAAAAAf/gAAAAAAAAADgB////////gvn/j/fwQA///////AAB/BwH/AAcfAAAAAAAAAA////AAAAAAAAAAAAAA/gAAAAAAAAAAAD/wAAAAAAAAAAwAA////////7//7v/4AAP//////gAGgAMD/wAH+gAAAAAAAAAf///wAAAAAAAAAAAAAP4AAAAAAAAAAAAf4AAAAAAAAAAIAAD///////4AAYAAOAAAAAD///gAD4ADg/8AB/AAAAAAAAAAH///8AAAAAAAAAAAAAH+AAAAAAAAAAAAH8AAAAAAAAAACAAAf//////8AAAAAAAAAAAAf//4AB8AA8H/AAfgAAAAAAAAAD////AAAAAAAAAAAAAB/gAAAAAAAAAAAB+AAAAAAAAAAAgAAD///////AAAAAAAAAAAAH9H4AA5AAPg/wAH4AAAAAAAAAT////gAAAAAAAAAAAAAf4AAAAAAAAAAAAfgAAAAAAAAAAIPgAf//wf//gAAAAAAAAAAAB+B+AA8AAP4P8AB+AAAAAAAAAP////4AAAAAAAAAAAAAH8AAAAAAAAAAAAH4AAAAAAAAAACAQAD//wD//8AAAAAAAAAAAAPgfgB+AAPfD/AAfgAAAACAACH////+AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAgAAA//8Af//AAAAAAAAAAAAD4D4B/AADB5/wAP+AAAAAwgD//////gAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAIAAAH/+AH//wGMABiAAAAAAA+A+B/gQAgPP+DP8AAABgH+A//////wAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAACAAAB//gA//+w/3//8ABgAAAfgfgfwGAIBx/h/+AAAgAB/gP/////8AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAwAAAP/4AP/4AH////gA8ACEP8H8P4BgCAcf9/nAAAAAAPwB/////+AAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAMAAAD/+AD/8AA8fgAAIOAAf/////+AYAgHv//xwAAAAAD+Af/////gAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAADAAAA//gB//AAADgAACAAAAD//////+AOB///wcAAAAAA/gH/////4AAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAwAEAP/8Af/wAAAYAAAgAAAAf//////YH////wHgAAAEAf4D/////+AAAAAAAAAAAAAAeAAAAAAAAAAAAAfgAAAAAAAAAAGAAAD//gP/8AAAGAAAIAAAAH//////BPhz//wD+AAB5gP/B//////AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA//8P//gAADgAAeAAAAA/////wAAAIP/4A/gAA/8H/9//////wAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////wAAAwIf/gAAAAf////4AAAAD/8AHwAAEA/////////8AAAAAAAAAAAAAAfAAAAAAAAAAAAAfgAAAAAAAAAAAAAAD/////8AAAED/75AAAAH////+AAAAA//AB8AAAAH////////+AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA/////+AAAAAwAHAAQAH////PgAAAAP/gAOAAAAA/////////gAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////gAAAAAAAwAAAD////h4AAAAD/4AHgAAAAP////////4AAAAAAAAAAAAAA/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAH/////8AAAAAAAMAAAD////4fAAAAD/+AB8AAAAD////////+AAAAAAAAAAAAAAPgAAAAAAAAAAAAH4AAAAAAAAAAAAAAB//////gAADAAADgAAH////+HwAAAH//gA+AAAAAf////////AAAAAAAAAAAAAAD4AAAAAAAAAAAAB+AAAAAAAAAAAAAAA//+A///AAAAAAA4AAD/////z4AAAB8f4APAAAAAH////////wAAAAAAAAAAAAAA8AAAAAAAAAAAAAfgAAAAAAAAAAAAAAP/+AD//8AAAAAAOAAP//g///+AAAAcD+ADwAAAAB////////8AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4AAfwAAAAAAAAAAD/+AAP/g4AAAAABgAP//gAAH/gAAAAA/AA8AAAAAf////////AAAAAAAAAAAAAADwAAAAAAAAAAAAB+AAP+AAAAAAAAAAB/+AAB/wPAAABAAYBH//wAAD/4AAAAAPgAfgAAAAP////////gAAAAAAAAAAAAAA8AAAAAAAAAAAAAfoAH/gAAAAAAAAAA//AAAP4B9AAA/gHgf//4AAAf/CAGAAHwAH8AAAAD////////4AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4ABw8AAAAAAAAAAf/wAAD+Af/gAf8D+P//8AAAD//4B/AD8AD8AAAAB////////+AAAAAAAAAAAAAAD4AAAAAAAAAAAAD+AAMHAAAAAAAAAAP/4AH8fgB/+4OPh/////AAAAf//AHwA/AA+AAAAA/////////gAAAAAAAAAAAAAA+AAAAAAAAAAAAA/gAAPwAAAAAAAAAH/+AB+H8AD///h//////wAAAH//+A8A/4APgAACA/////////wAAAAAAAAAAAAAAPAAAAAAAAAAAAAH8AAD0AAAAAAAAAD//gAAB/AAD//wf////8AAAIH///4AAf/ADwAABH/////////8AAAAAAAAAAAAAADwAAAAAAAAAAAAB/AAANAAAAAAAAAD//4AAA/wAAD/+H//A/8AAAD//+8eAAD/4AYAAAgf/////////AAAAAAAAAAAAAAA4AAAAAAAAAAAAAfwAABwAAAAAAAAB//+AAAB8AAAB/j/wAP8AAAA//+GIgAAH+ACAAA4D/////////wAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAYAAAAAAAAAf//AAAAOAAAAB//gAD+AAAAf//B8AAAA/gAgAAMA/////////8AAAAAAAAAAAAAAHgAAAAAAAAAAAAA/AAAMAAAAAAAAAZ//wAQADgAAAAP/gAA/AAAAH//wfAAAAP4AIAADAP////////+AAAAAAAAAAAAAAB4AAAAAAAAAAAAAPwAAAAAAAAAAAAGP/8AEAA4AAAAB/wAAfwAIAB7/8EwAgAD+ACAAAQD/////////gAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAAAAAAAAAAHj//ABAAeAAAAAf4AgH4AGAA///B8AeAA/gB/AAAA/////////4AAAAAAAAAAAAAAHAAAAAAAAAAAAAA/gAAAAAAAAAAAD/O/wAQAPgAAAAD+ABh8ABwAf//wbgPAAP4B4QAAAD////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAH6AAAAAAAAAAAD/5H8AEAH4AAAAA/gAAfAAfAf//+G4DwAD/f8CAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAB+AAAAAAAAAAAB/8A/AAD4+AAgAAP4AAPgAD+///fz8A8AP///AAAIAH////////wAAAAAAAAAAAAAAGAAAAAAAAAAAAAAfgAAAAAAAAAAAf+AHwAAEHgAAMAD+AATwAA///////APAD///wAAGAB////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAP4AAAAAAAAAAAf/AB8AAAA4AAAAA/gAA8AAP//////wH4f///8AAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAD/AAAAAAAAAAAP/gAfAAAAOAAAAAf8EAPAAB///3//+D8D////zAAAAf////////gAAAAAAAAAAAAAAHAAAAAAAAAAAAAAfwAAAAAAAAAAH/4AHwAAAHgBACAH/AAjwAAf//////wAAf////wAAAZ////////4AAAAAAAAAAAAAABwAAAAAAAAAAAAAD8AAAAAAAAAAP/6AAwAAAB4AQAAD/4AA8AAP/////3+AAD///8YABAEP///////+AAAAAAAAAAAAAAAcAAAAAAAAAAAAAA/AAAAAAAAAAD/8AAQAAAD/AAAAB/+AIPgAD/////4/gAAP//+AAAABD////////gAAAAAAAAAAAAAAGAAAAAAAAAAAAAAP4AAAAAAAAAB/8AAAAAAA/gAgAAfHwAB4AA/////+P4AAD///AAAAAx////////4AAAAAAAAAAAAAABgAAAAAAAAAAAAAB+AAAAAAAAAB/+AAAAAAAB4AAAAPg+AAfAAf/////z8AAA///wAAAQ/////////8AAAAAAAAAAAAAAAYAAAAAAAAAAAAAAfgAA/AAAAAA/+AAAAAAAAMAAAAHwHwAH4AH///P///gAAP//+AAAA//////////AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAH8AA/oAAAAAP/AAAAAAAADAAAAD4B+AB/AA///h///4AAD///gAAAP/////////wAAAAAAAAAAAAAABwAAAAAAAAAAAAAA/wAPAAAAAAB/gAAAAAAAAwAAAA8APgAP4AP//9////AAB///4AAAB/////////8AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAP4AHwQAAAAAfkAAAAAAAAcAAAAfAB8AD+AAH//////+ABf//8AAAAf/////////AAAAAAAAAAAAAAAPwAAAAAAAAAAAAAD+ABEEAAAAAHwAAAAAAACPAAAAPgAPgAfwAA/////D/AAH///AAAAH/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAB/gAQRAAAAAB4AAAAAAAA/4AAAHwAB8AH+AAH/rH/g/4AB///gAAAB/////////4AAAAAAAAAAAAAAA8AAAAAAAAAAAAAAH8AHgAAAAAAYAAAAAAAAH/AAAB4AAfAA/8AA+AB+wH+AAf//4AAAA/////////+AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAB/AB+AAAAAAEAAAAAAAAAPwAAA8AAD4AH/wAAAAXAB/4AH//+AAAAf/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAPwAf4AAAAAAAAAAAAAAAB4AAAfAAAfAB/+AAAAPAAH+ABf//gAAAP/////////4AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAD+ABgAAAAAAQAAAAQAIAAOAAH/gAAD4AP/gAAADgAA/gAf//4AAAH/////////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAA/gAAAAAAAAAAAAAGADAADgAD/wAAA+AB/4AAAB4AAP/gH//+AAAD////wf////AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAH8AAAAAAAAAAAAABwDwAB4AB/8AAAPwA/+AAAB+AAD/8P///j/AB/////3////wAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAB/wAAAAHAAAAAAAAfAeAA+AAcHAAAH+AP/wB///gAZ//3/////wAP////9////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAP4AAAAD4AAAAAAAHwHgB///+A////////8B///wAC////////8AD////wf////AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAD+AAAAB/AAAAAAAB8B4AD///gP////////7///+IAAP/z/////AD//////////gAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAB/wAAAB/4AAAAAAAeAfxwP//4H/////////////gAAAPwf////QAf////t////4AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAH+AAAB//AAAAAAAHgPwADx//j/////////////+AAAD8D////8AD///93f///+AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAB/8AAB//gAAAAAAB8D4AA4AB/MAAAA/x//gf///gAAAPA///AAAA////d3////gAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAf/wAH//gAAAAAAA/AeAAOAAfyAAAAD4fgQD+AP8BgABwP//wAAAP//8Ht////4AAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAP//AD//wAAAAAAAHwHgAHgAP/AAAAAfP4AAfAAPgYAAOH//8AAAD////8////+AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAD//4D//iAAAAAAAB8D4AH4AH/gAAAAD/+AAHwAB4HAABz///AAAAf//wfv////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAB///H//gAAAAAAAAfA+AD+AB8AAAAAA/+IAAAAAHDwAAP///gAAAD////R////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAA//////gAAAAAAAAHwPgAPgA+AAAAAAH/kAAAAAA5+AMB///4AAAA///B1f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAP/////gAAAAAAAAB8D4AB4AfgAAAAAA/4AAAAAAP/AHgf//+AAAAP//5+X////AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAH/h///wAAAAAAAAAfA8AAOAHwAAAAAAH8QAAAAAD/wDwH///wAAAD///n/////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAB/gH//gAAAAAAAAAHwMAADgD4AAAAAAB/kAAAAAA/gA8D///8AAAB///z3f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAABf4B//gAAAAAAAAAB8AABB4B8AAAAAAAP5AAAAAAA4AGB////AAAA///wdX////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAH8Af/AAAAAAAAAAAYAAAA+A+AAAAAAAB+AIAAAAAGAAA////wAAAf//8HB////gAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAB/AL/AAAAAAAAAAAEAAAD/wfgAAAAAAAP8EgAAAABgYAf///8AAAD/////////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAfwB/gAAGAgAAAAAAAAAA/8HwAAAAAAAD/8IAAAAAYGAH///+AAAA///1cH///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH8A/wAAB/8AAAAAAAAgAP/D4AAAAAAAAfwCAAAAAHnwD////gAAAH//8H7////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAB/wf8AAAH/AAAAAAAAMAAHg8AAAAAAAAD8BgAAAAA/3B/4//4AAAB////5////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAf8B/AAAA8AAAAAAAADgAB4HAAAAAAAAAfiYAAAAAH44/8D/+AAAAf///8H///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH/AfwAAADcAAAAABAA4AAOBgAAAAAAAAH/mAAAAAA8D/+A//wAAAGf////////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAA///8AADwDAAAAAAAAOAAHgQAAAAAAAAA/HwAAAAAHAf/gP/4AAADB//9wf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAH///gAA//wAAAAAAADwAB4IAAAAAAAAAH76AAAAADwH+4H/+AAAAgf//f////8AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAB///4AAP3+AAAAAAAA+AM/+AAAAAAAAAA//gAAAAAeD+AD//gAAAYH/+/f////AAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAP///IAD+HAAAAAAGAPgH//AAAAAAAAAAH4AAAAAABh/AAf/4AAAHD//Bwf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAA///4AAA4AAAAAAB4B4jB8AAAAAAAAAAA8AAAAAAAf/wAH/+AAAB7//19////8AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAH///AAADgAAAAAAfAePgeAAAAAAAAAAADgAAAAAAH/8AB//gAAAj//8H/////AAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAA/4AAAcAAAAAAHwHB4DgAAAAAAAAAAA8AAAAAAB/zAA//4AAAIf///+f///wAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAH/AAH+AAAAAAB8BweA4AAAAAAAAAAAHgAAAAAAf4AAB/+AAABP//39H///8AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAIA/4AAfAAAAAAAfAcHgeAAAAAAAAAAAB4AAAAAAH8AAAf/gAAA///8HV///+AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAHwHB8HwAAAAAAAAAAAfAAAAAAH/AAAH/4AAAP///f5f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAB/8AAAAAAAAAB+D9v//A////////fAH4HgADg//wMAB/+AAAP/////////4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAf//7//4f////////8D/D4PB+//+HgA//gAAB///9nh///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAH9vwf////////////z///n9/////+ff/gAAAf///V3f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAH/gAAAAAAAAD+H/D///////////////////////////gAAAEH//xd3///4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAfB/A///////////+P///n/+B///////4AAACA//+/N///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAH/wAAAAAAAAHwHgH////////4H/h///AP/AP/A////+AAAAAP///8////gAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAB+A4Bn///////+AAwA//AA/gB/AD////gAAAAB////////wAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAfgOAwf///////AAAAH3gAPwAPgAf///4AAAAA////t///8AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAA/+AAAAAAAAHwAAIH///////wAAABwYAB8ADwAD////gAAAAIf//3f///AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAX/yAAAAAAAB4AAAB///////8AAAAYEAAPAA4AAf////AAAAEP//93///wAAAAAAAAAAAAAAAD4AAAAAAAD+AAAAAAAAAAEf/gAAAAAAAeAAAAf///////AAAAGAAADwAOAAH////AAAADj///p///8AAAAAAAAAAAAAAAA/AAAAAAAB/4AAAAAAAAAAD/4AAAAAAAHgAAAH///////wAAADgAAA8ADAAB////gAAAD////8////AAAAAAAAAAAAAAAAPgAAAAAAB/vAAAAAAAAAAAf/AAAAAAAB8AAAB//9//P/8AAAB4EAAPAAAAAP///wAAAAf////////wAAAAAAAAAAAAAAAD4AAAAAAAfn4AAAAAAAAAAD/8AAAAAAAfAAAAf/+P/h//AAAAeDAAD4AAAAD///8AAAAH////////8AAAAAAAAAAAAAAAA8AAAAAAADH+AAAAAAAAAAAP/gAAAAAAHwAACH+9h/4znwAEAHgwAA/AIAAB////AAAAD/////////AAAAAAAAAAAAAAAAOAAAAAAAD//gAAAAAAAAAAB/+AAAAAAB8AAAt/EAf8AA8AAABgYAAP8PAAAf///4AAAh/////////wAAAAAAAAAAAAAAADgAAAAAAA//4AAAAAAAAAAAP/5AAAAAAfAAAAfwAB8AAPAAAA4fAACD/4AAH////AAAP/////////8AAAAAAAAAAAAAAAA4AAAAAAAP/8AAAAAAAAAAAE//wAAAAAHwAAAH8AAOAADwAAAeD4AAAP/wAD////8AAD//////////AAAAAAAAAAAAAAAAOAAAAAAAD/4AAAAAAAAAAAAD/+AAAAAB8AAAB/AADwAB8AgAB4fAAAB/+AA/////AAAw/////////gAAAAAAAAAAAAAAADAAAAAAAB/4QAAAAAAAAAAAAf/4AAAAAfAAAAfgAB8AAHAAAAOAYAAAP/gAN////wAAAAP///////4AAAAAAAAAAAAAAAAgAAAAAAAPw6AAAAAAAAAAAAB//gAAAAHwAAAHwAAOAAAwAAAHwDgAAB+AAAP///8AAAAB///////+AAAAAAAAAAAAAAAAMAAAAAAADAzgAAAAAAAAAAAAP/+EAAAB8AAAB8AADgAAcAAAH4AeAAAfAAAB///+AAAAAf///////gAAAAAAAAAAAAAAADAAAAAAAABzwAAAAAAAAAAAAA///AAAAfAAAAfgAA4AAPAAAB4AH8AAHwAwAP///AAAAAHP//////4AAAAAAAAAAAAAAAAwAAAAAAAAX4AAAAAAAAAAAAAP//4AAAHwAAAHwAAOAABwAAgGAAAAAB4AIAB///gAAAAAA//////+AAAAAAAAAAAAAAAAMAAAAAAAAP4AAAAAAAAAAAAAAP//wAAB8AAAB8AAHwAAcAwIAAAAAAAQAAAAf//4AAAAAAP//////gAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAA///wAA/AAAA/gAB8AAPgICAAAAAAAAAAAAH//+AAAAAAD//////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAD///wBfwAAAP8AAfAAH4CAAAAAAAAAAAAAA///wAAAAAA//////+AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAH///g/8AAAH/AAHwAB/AgAAAAADAAAAAAAP//+AAAAAAf//////gAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAB//////AAAD/wAB8AA/4IAAAAAD4AAAAgAD///gAAAAAP//////4AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAY/////wAAH/+AA/gAf/nAAAAAAAAAAA4AA///wAAAAAP//////+AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAB////+AAH//wA/+AH//4AAAAAAAAAB+AAP//8AAAAAH4//////gAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAD////4Af//+Af/wH//8AAAAAAAAAAfgAD///AAAAAB8P/////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAT////AD///////////gAAAAAAABwPwAA///wAACAAfj/////8AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAEH///wAf//////////4AAAQAAAB4P4AAH//+AAAAAH///////AAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AH///////////oAAEAAAAAH+AAB///8AAAAD///////wAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AB///////////wAADAAAAAAPgAAf///AAAAP///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAfH////////8QAAAwAAAAAAYAAH///4AAAH////////AAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAI/sAHh///+D////AAAAAAAAAAAHAAB///wAAAH////////wAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPyAD4R///Af//4QAAAAAAAAAABwAAf//wAAAAH///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAOAP//wD//8AAAAAAAAAAAAcAAD//8AAAQA////////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAH//8Af//gAAAAAAAAAAADAAB///AAAAAH///////wAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAH///AH//+AAAABAAAAAAAwAAP//9gAAAB///////8AAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAA///wB///gAAAAAAAAAAAeAED///4AAAAH///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAP//8Af//4AAAAAAAAAAAH4YA///+AAAAQ///////wAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAB///gP//4AAAAAAAAAABw+HAP///wAAAcf//////8AAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AACAf//+D//+AAAAcAAAAAAAHhwB///8AAAPv///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAgD///////gAAAAAAAAAAAA8cAf///AAAA////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAA///////4AAAABAAAAAAAHDAH///wAAAB///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA////////gAAAAQAAAAAADwYB///8AAAAP///////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAP///////4AAAAEAAAAAAA8GAf///AAAAD///////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAD///////8AAAAAAAAAAAAPDgH///4AAAA///////8AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAP//////+AAAAAAAAAAAADw8B///+AAAAP///////AAAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAD///////gAAAAAAAQB4AA8PAP///gAAAD///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAIB///gf//8AAAAAAAGAeAAPhgD///4AAAB///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAP//gB//+AAAAAAAB7WPAB4QB///4AAAA////////AAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAH//wAP//wAAAAAAAa4DwAeAA//+AAAAf////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAH//4AB///AAAADAAAGAwAPwAP/4AAAAHH///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAf//gAAAAwAAAAAAH+AD4EAAAADA////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAD//4AAgAMAAAAAAB/wIAAgAAAAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAA//8AAeADAAAAAAAf/eAAIAAAAAB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//4AAP//gH/AAwAAAAAAH//gACAPAAAAP///////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG//+AAD//+x/AAcAAAAAAB//4ADgP4AAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAwx///gAA///8fgADAAAAAAAf/+AD//+AAQB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAD+///4AAP///v4AAAAAAAAAH//gD9//gAAA////////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgA/////AAD/////AAAAAAAAAD//9///g8AAAf///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AP////wAA/////+AAAABiIQB////H/gPAAAP///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AH////wAAH/////AAAAA///4f///g/4AAAAH////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AH////gAAAf////wAEAAD/g4H///wHfwAAAB////////4AAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4A////gAAAA////wARAAAAAAAP//4A/hAAAA////////+AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAH///gAAAAD///8AEAAAAAAAD///Dgn8AAAH////////gAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAP/wAAAAAP/wHwAAADAAAAA///+D//AAAB////////4AAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIwAPgAAAAAA+AA8AAAA4AAAAP//w///wAAAH///////+AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8ABgAAAAAADgAHAAAA/AAAAD/////wMAAAAf///////gAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAA/wAAAA/////wAAAAAH///////4AAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAMAP+AAAAP////wAAAAAB///////+AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAHgH/wAEAD////4AAAAAAP///////gAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAASAAAAAAAAAAAAAAAAB8BQAAAYA////+AAAAAAB///////4AAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAP/8P//AAAAAAgP//////+AAAAAAAAAAAAAADAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAB/8B//gAAAAAED///////gAAAAAAAAAAAAAB8B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAf+AP/4AAAAABB///////4AAAAAAAAAAAAAA/AP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AD/+AAAAAAc///////+AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAf/gAAAAAP////////wAAAAAAAAAAAAAD+A/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAA8AAP/4AAAAAH//f/////8AAAAAAAAAAAAAA/gP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAOcAAB/+AAAAAB/8Af/////AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQAAAD/AAA//gAAAwD/8AB/////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAKAfAAAAAAAAAAAAAAA/gMAAAA/hAA//8AAAMA/8AAH////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABgH4AAAAAAAAAAAAAAP4DAAAAP4YE///AAAAAAAAAA/////AAAAAAAAAAAAAAP4D/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAYB+AAAAAAAAAAAAAAD+BwAAAD+GB///wAAAAAAAAAH////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAGAfwAAAAAAAAAAAAAA/AcAAAA/gAf///AAIAAAAAAA////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABwPwAAAAAAAAAAAAAAPgHAAAAP8AH///wAGAAAAAAAH////AAAAAAAAAAAAAAP4D/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAeH8AAwAAAAAAAAAQAPwAAAAACDADj//+AHgAAAAAAB////wAAAAAAAAAAAAAD+Af/gAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+AAMAAAAAAAAB8Af8AAAAABAdLgP//+P8AAAAAAAP///8AAAAAAAAAAAAAA/gH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gADAAAAAAAAAfgMfAAAAAAQH/wAf////AAAAAAAD////AAAAAAAAAAAAAAP4B//AAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8GBwAAAAAAAAH+HDwAAAAAIAAMAB////wAAAAAAAf///wAAAAAAAAAAAAAD+Af/wAAAAAAAAAAAAAAAAAAAAAAAAAAAA//h78AAAAAAAAB//x8AAABMGAABAAf///8AAAAAAAH///8AAAAAAAAAAAAAA/gH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAf//+AAAAAAAAAAAA////AAAAAAAB////AAAAAAAAAAAAAAP4B//gAAAAAAAAAAAAAAAAAAAAAAAAAAEH////wAAAAAAAAP///gAAAAAAAAAAAD///8AAAAAAAf///wAAAAAAAAAAAAAD+AP/4AAAAAAAAAAAAAAAAAAAAAAAAAABj/////AOGDzgAwH///4AAAAAAAAAAAA//////4AAAAH///+AAAAAAAAAAAAAA/gD/+AAAAAAAAAAAAAAAAAAAAAAAAAEAf//////////////////AAAAAAAAAAEAP/////+AAQAB////gAAAAAAAAAAAAAP4A//wAAAAAAAAAAAAAAAAAAAAAAAABgP///////////////////jwCwAAEAAMAD//////gAAAAf///4AAAAAAAAAAAAAD+AP/8AAAAAAAAAAAAAAAAAAAAAAAAA+H////////////////////+BgAADgACAA//////4AAAAH///+AAAAAAAAAAAAAA/gD//AAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////4AAA/gfgAP//////AAAAB////gAAAAAAAAAAAAAP4A//4AAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////+ARgeD/4AH//////wAAAA////4AAAAAAAAAAAAAD+AH/+AAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8AMNgfPBD//////8AAAAP///+AAAAAAAAAAAAAAxgB//wAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////+B8AHj4////////gAAAD////gAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////gfAB4SP///////4AAAB////4AAAAAAAAAAAAACAAD//gAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////4YNwA+AA8f//////AAAA////+AAAAAAAAAAAAAA/gA//4AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8GGMEf4AOD7N////4AAAP////gAAAAAAAAAAAAAP4AP//AAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////B/Dn/8ADA8AP////AAAP////4AAAAAAAAAAAAAD+AD//wAAAAAAAAAAAAAAAAAA+AAIB/////////////////////////wf5///AAwHAD////4AAH////+AAAAAAAAAAAAAA/gAf/+AAAAAAAAAAAAAAAAAf/gGHx/////////////////////////+P////wAOAZJ/////AAD/////gAAAAAAAAAAAAAP4AH//wAAAAAAAAAAAAAAAf//8D/////////////////////////////////8ABwDt/////4AB/////4AAAAAAAAAAAAAD+AB//+AAAAAAAAAAAAAD/////x//////////////////////////////////gAIA///hj//AA/////+AAAAAAAAAAAAAA/gAP//gAAAAAAAAAAAB/////////////////////////////////////////8ECAH3/gAP/4Af/////gAAAAAAAAAAAAAP4AD//+AAAAAAAAAAH////////////////////////////////////////////BgAwf4AD//AP/////4AAAAAAAAAAAAAD+AAf//wAAAAAAAAB/////////////////////////////////////////////84AEAAAA//4D/////+AAAAAAAAAAAAAA/gAH///AAAAAAAB///////////////////////////////////////////////+AAAAAAP/+A//////gAAAAAAAAAAAAAP4AA///8AAAAAB/////////////////////////////////////////////////wAAAAAH//w//////4AAAAAAAAAAAAAD+AAP////AAAB///////////////////////////////////////////////////GEAAAB7/+P/////+AAAAAAAAAAAAAA/gAB////////////////////////////gAAAAAB/////////////////////////zgAAAcP////////gAAAAAAAAAAAAAP4AAf////////////////////////+AAAAAAAAAAAP///////////////////////+AAAOB////////4AAAAAAAAAAAAAD+AAD///////////////////////gAAAAAAAAAAAAAA///////////////////////wAAGAf///////+AAAAAAAAAAAAAA/gAAf////////////////////8AAAAAAAAAAAAAAAAAH/////////////////////8AABAH////////gAAAAAAAAAAAAAP4AAD///////////////////8AAAAAAAAAAAAAAAAAAAH/////////////////////gwAwD////////4AAAAAAAAAAAAAD+AAAf/////////////////4AAAAAAAAAAAAAAAAAAAAAD/////////////////////8AOx////////+AAAAAAAAAAAAAA/gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAA/////////////////////gH//////////gAAAAAAAAAAAAAP4AAAf//3///////////4AAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////3//////////4AAAAAAAAAAAAAD+AAAD/DAH/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////+AAAAAAAAAAAAAA/gAAAPAAA////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////zEf/Fo/jnu8d/////////////gAAAAAAAAAAAAAP4AAAAwAAP///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////7bT7XKh2WzNTP////////////4AAAAAAAAAAAAAD+AAAAAAADgP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////Ox+Eyid71RWz////////////8AAAAAAAAAAAAAA/gAAAAAAAYB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////9sfNdInebEFof////////////AAAAAAAAAAAAAAPYAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4bXzTSpwwlJG3////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////////8AAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////wAAAAAAAAAAAAAj+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////wAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////////gAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////wAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////wAAAAAAAAAA",lawn:"QA8DA/gOAAH/////////////////////////////////////////////////////////////////////////8AAAAAAAAAAPAwP4HgAD//////////////////////////////////////////////////////////////////////////AAAAAAAAAADweD+B4Ag//////////////////////////////////////////////////////////////////////////gAAAAAAAAAA8DA/geAYf/////////////////////////////////////////////////////////////////////////4AAAAAAAAAAfj4f4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAAAAfwMD+B8CA//////////////////////////////////////////////////////////////////////////gAAAAAAAAAH8DA/gfAAH/////////////////////////////////////////////////////////////////////////4AAAAAAAAIA/h4P4HwAB/////////////////////////////////////////////////////////////////////////+AAAAAAAACAfwMD+B+EAf/////////////////////////////////////////////////////////////////////////gAAAAAAAAgH8Hg/gfhAP/////////////////////////////////////////////////////////////////////////4AAAAAAAAMD/AwP4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAADA/weD+B8AB//4/33/D+/8f//OBAAAAD/Hxzzzzxz/8f/////////////////////////////////////////gAAAAAAAAwJ8Hg/gfgB//8D558wZnOD/wDAAAAAA4B4YYYYYIPgH/////////////////////////////////////////4AAAAAAAAMAfAwP4H8Af/+eeOPNyYzPf+BwAAAAAPA+GGGGGCD4D/////////////////////////////////////////+AAAAAAAAAjHwcD+B/AH//v/DjjMmMn//geRMmRMnwPhhhhhgw/A//////////////////////////////////////////gAAAAAAAAA58DA/gfgB//7/24YwZpJh/4DAAAAAA8B4YYYYcIPgH/////////////////////////////////////////4AAAAAAAAAH/B4P4H4Af/+/5mUM+bCfP+AQAAAAAPAeGGGGGCD4B/////////////////////////////////////////+AAAAAAAAAB/wcD+B/QB5/nuBkTPm433/vGAAAAAD3Hhhhhhxx/cf/////////////////////////////////////////gAAAAAAAAA/8DA/gfHgYH8DvZkz5uMR//////////////////////////////////////////////////////////////4AAAAAAAADH/B4f4Hg4CB/h73bt/b3x//////////////////////////////////////////////////////////////+AAAAAAAAAg/wMD+BwHAgf////////////////////////////////////////////////////////////////////////gAAAAAAAAYB8HA/gcBwYH////////////////////////////////////////////////////////////////////////4AAAAAAAAOAPBwP4Hg+fD/////////////+c973n///7znve8////////////////////////////////////////////+AAAAAAAADgBwMD+B8eD///////////////CGMYQ///8IQxhCH////////////////////////////////////////////gAAAAAAAAwAcHA/gf/gf//////////////whjCEP///CEIYQh////////////////////////////////////////////4AAAAAAAAIAHAwP4H/wH//////////////+c85zn///5znPOc////////////////////////////////////////////+AAAAAAAACABwcD+B/8B//////////////////////////////////////////////////////////////////////////gAAAAAAAAgAcDA/gc/g////n/////////////////////////////////////////////////////////////////////4AAAAAAAAMAHA4P4GD8B/f/x/////////////////////////////////////////////////////////////////////+AAAAAAAAAADweD+BAGAPz/4f/3/3/////v////93/v73/77///+//////////////////////////////////////////gAAAAAAAAAB8DA/gQAAD+Dwf4YYYYYYfzhAAAAAA5x4YYYYYYPPH/////////////////////////////////////////8AAAAAAAAAA/Bwf4EAAA/gAH8EGGGGGH8AwAAAAAOAeGGGGGCD4B//////////////////////////////////////////AAAAAAAAAAPwMD+BgAwP8AB/hhhhhhh/gcAAAAADwPhhhhhhg/A//////////////////////////////////////////wAAAAAAAAAD8Dg/geAPP/AA/4YYYYYYf4HgAAAAA8D4YYYYYYPwP/////////////////////////////////////////8AAAAAAAAAB/A4P4HgD//4AP+GGGGGGH+BwAAAAAPA+GGGGGGD8B//////////////////////////////////////////AAAAAAAAAA/wMD+B4A8/+AD/jjhhhhh/gMAAAAADgPhhhxhxx+Af/////////////////////////////////////////wAAAAAAAAAP8Hh/gfAeD/gAf999//89///mzd27d//////+/+//v///////////h///8Pw/wAAAP/D/AAAAf+H///h///8AAAAAAAAHB/A4P4H4PA/4AH///////////////////////////////////////wH//+D4PwAAAA/wfgAAAB/A///4P///gAAAAAAAAwPwcD+B/sAP+AB///////////////////////////////////////8A///geB4AAAAH4HwAAAAPwP//8D///4AAAAAAAAAD8DA/gfiAD/AAP///////////////////////////////////////AH//4HgeAAAAA+B8AAAAB8D///A///+AAAAAAAAAAfA4P4PgAB/x/h//////////+c55zn///5znOec//////////////wA//+B4HgAAAAHgeAAAAAfA///wP///gAAAAAAAAAHweD+D4AA/5//v//////////CGMYQ///8YQxjCH/////////////8AD//geB4H//8B4HgP//wHwP//8D///4AAAAAAAAAB8DA/g8AAR/////xzjnHP///whjGEP///GEMYxh//////////////AAf/4HgeB///geB4H//+A8D///A////AAAAAAAAAAPB4f4MBAEf////8cYwxh///+c95zn///5znvec//////////////wAD/+B4Hgf//4HgeB///wPA///wP///wAAAAAAAAABwMD8DBwCH/////HOeMY////////////////////////////////8AAP/geB4H//+B4Hgf//4DwP//8D///8AAAAAAAAAAcDg/Ag+AX///////////////////////////////////////////AwB/4HgeB///AeB4H//8B8D///A////AAAAAAAAAAHB4PwMP4D///////////////////////////////////////////wOAP+B4HgQAAAHgeBgAAAfA///wP///4AAAAAAAAABwMD8D+PA8/////nGOcY///vbv+7N//nz777777/+///////////8DwA/geB4EAAAD4HgYAAAHwP//8D///+AAAAAAAAAB+Hh/A/BwMH////xhhnGP/7hAAAAAA7x4YYYYYcPGH///////////A+AH4HgeBgAAB+B4GAAAD8D///A////gAAAAAAAAAnAwPwPwQHA////+c85zz/+AwAAAAAOAeGGGGGCD4D///////////wP4A+B4HgYAAAPgeBwAAB/A///wP///4AAAAAAAAAIweD8D8IHwP///////////geAAAAADwPhhhhhgw+A///////////8D/ADgeB4HgAAB4HgeAAB/wP//8D////AAAAAAAAAGMHg/A/0B8D////xhjnGH/4HgQAAAA8B4YYYYYMPwP///////////A/4AYHgeB//+AeB4H+AA/8D///A////wAAAAAAAAB3AwPwMHgfB////8IY5hh/+AwAAAAAPAeGGGGGCD8B///////////wP/gAB4Hgf//4HgeB//gH/Af//gP///8AAAAAAAAA/4eD8CAgB8/////COGYY//gEAAAAADwHhhhhhxh+Af//////////8D/8AAeB4H//+B4Hgf/8A/4D//4H////AAAAAAAAAP8DA/AgAAf/////x77vP///7u7d+/d////////+//v///////////A//gAHgeB///geB4H//gH+Af/4B////4AAAAAAAAD/B4PwAAHD///////////////////////////////////////////wP/+AB4Hgf//wHgeB//8A/wB/8A////+AAAAAAAAB/weD8CAB5/4488/HOcc8////////////////////////////////8D//wAeB4AAAAD4Hgf//gH+AAAAP////gAAAAAAAAf8DA/AgB//+MOGPwxjDGP////////////////////////////////A//+AHgeAAAAA+B4H//8B/wAAAH////4AAAAAAAAD/B4PwMAA//jDxj8MY5xj////+///////////////////////////wP//4B4HgAAAAfgeB///gP+AAAD/////AAAAAAAAA/wMD8DwAH//9///n////////DGMYw///8YQxjGH/////////////8D///AeB8AAAAP4Hgf//8D/wAAD/////wAAAAAAAAD8HA/A+AA//////7////////whhCEP///CEIYQh//////////////h///4Pg/gAAAH/B8H///h//AAD/////8AAAAAAAAAfAwPwPwAP/jjxj8c45zz///+cYxzn///xzjGMc//////////////+////v+//AAAP/9/3///9///AH//////AAAAAAAAGHwMD8D+AD/4Q8Y/DGOcYf///////////////////////////////////////////////////////////////4AAAAAAADj+Hh+A/4A/+MfHPxzjnHH///////////////////////////////////////////////////////////////+AAAAAAAB//AwPgP/Af/////+/////////////////////////////////////////////////////////////////////gAAAAAAAj/wcD4D/4P//7/////f+////P///////n7/777///+///////////////////////////////////////////4AAAAAAAAP8DA+A//H/+OPGPxzjHHP/3hAAAAAA5x4YYYYcYPuH//////////////////////////////////////////+AAAAAAAAB/A4PgPzB//jDxj8MY5xj/8AwAAAAAOAeGGGGGGD4B///////////////////////////////////////////wAAAAAAAAfwcD4DwAP/948f/Hfee5//geAAAAADwPhhhhhgg/A///////////////////////////////////////////8AAAAAAAAH8DA+A8AB/////////////4HkQAgAI8D4YYYYYIPwP///////////////////////////////////////////AAAAAAAAB/B4PgPAAf////////////+BwAAAAAPA+GGGGGGH8B///////////////////////////////////////////wAAAAAAAAPwMD4DwAH/////////////gMAAAAADgPhhhhhxh+Af//////////Pn5+DwD5//j8DPx+/vz/n/weD4Pg////8AAAAAAAgB8Dg+A8AB/////////////7/mzMmzd5/++++8+8//v//////////z58fAMA+P/gPATwHnx8/x/4DAcBwH////AAAAAAAEAPBwPgPyA///////////////////////////////////////////8+fDxz4/D/xxz84458fP8P8czjOc5////4AAAAAAA4DwOD4CPAAf//////////////////////////////////////////Png8cefwf4+M/MfGeDz+D/PM8zmf////+AAAAAAAHAeDg+ABwAD//////////////////////////////////////////z55PHHn8n+fzPzP/nk8/k//yPP5gP////gAAAAAAB4DAwPgAYAA//////////////////////////////////////////8AeRxz5+J/n8wcj/5xPP5H/4jz8YB////4AAAAAAAcAweD4CGAAH//////////////////////////////////////////AHGcA+fmPx/MDI/+c5z8Z/8Y8/OOP///+AAAAAAAHAEDA/A+AAB//////4AAH////////////////////////////////z5znA/nxz+fzPzP/nOc/Of+PPPnjz////gAAAAAABwBAwPwPgAAf////AAAAAAB//////////////////////////////8+cAxH58A/n4z8z85gDPwD/Hzzz88////4AAAAAAAMAwcH8D4cAP///gAAAAAAAAP/////////////////////////////PmAMY+fAH48c/MeOYAz4A/j8Yw/OP///+AAAAAAAHAMDA/A/AAD//8AAAAAAAAAAD////////////////////////////z5nxGPnj5/APPzgHmfMCfHwDgcAwH////gAAAAAAB4DB4PwPAAB//wAAAAAAAAAAAA///////////////////////////8+Z+Rx55+f8Hz8+D5HxAn58A8PAPD////4AAAAAAAfBwMD8DAAA//gAAAAAAAAAAAAAf//////////////////////////////////////////////////////////+AAAAAAAPwcDg/AgAAP/AAAAAAAAAAAAAAAf//////////////////////////////////////////////////////////gAAAAAADgHA4PwAAAB+AAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////////4AAAAAAAYDwMD8AAAAMAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////+AAAAAAAAAcHh/AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////////////4AAAAAAAGDwOD8AAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////+AAAAAAAAA8Hg/AAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////4AAAAAAAAAweH8AAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////+AAAAAAAAAMDA/AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////gAAAAAAAAHB4PwAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////4AAAAAAAQvweD+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////8AAAAAAAPx8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////AAAAAAAB8PB4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////////////////////////////wAAAAAAAPHwMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////////////8AAAAAAAB/8Hh/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////+AAAAAAAAH/B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////////////gAAAAAAAA/wMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAP8Hg/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////8AAAAAAAABzAwP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////AAAAAAAAAdweCDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////gAAAAAAAAD8DAgwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////////wAAAAAAAAA/AwIYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////4AAAAAAAAAJweCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////8AAAAAAAAAGMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////AAAAAAAAP/jBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AAAAAAAB//////////////AAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////8AAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////gAAAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////+AAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4MHOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+DA4MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/xwMDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcDoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAwAAAAAAAAAAAAAAAAAAAAAAAAAD//wcH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/4AAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/gAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4f/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4eH/4AAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/4AAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AH3YAAAAAAAAAAAAA//8DA/+AAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/mAAAAAAAAAAAAAP//B4f/gAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAD//wMD/4AAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8Hg/+AAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weH/8AAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8DA//AAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//BwP/wAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAYAADAAAAAAACAAAAAAAAAAAAD//wMD/8AAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAQAAAAAAAAAAAAAAAAAAAA/z8Dg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAEAAAAAAAAAAAAAAAAAAAAPh/B4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADi/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA8H8Hg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAP4/AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg//AAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO//AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPwcH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAACAAAAAAAAHwAAAAAAAAAAAAAAAAAA7/8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAMAAAAAAAAAAAAAAAAAAO//A4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAABAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAA4D8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAD//g/gAAAAAAAAAAAAP5/h4f/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAA//wAYAAAAAAAAAAAAD8/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AEAAAAAAAAAAAAA8f8Hg//AAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+ABAAAAAAAAAAAAAOA/B4P/wAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAD//wAYAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQB//8AGAAAAAAAAAAAAA//8Hh//AAAAAAEAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAf//8BAAAAAAAAAAAAAP4/AwP/wAAAAAB//////8AA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAA///AAAAAAAAAAAAAADw/weD/8AAAAAAf//////gAP///////v/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAA4D//P4AAAAAAAAAAAAA4v8DA//AAAAAAH///8AAMAHwAA///+AAHAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYOAD/A8AAAAAAAAAAAAAPh/AwP/gAAAAAB/wH+AABgH4AAH///AAAwAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDAAPgDAAAAAAAAAAAAAD/PwcD/4AAAAAAf4AfgAAYD+AAB///gAAMAAPgAAAAAAAAAAAABgAAAAAgAAAAAAAAAAAAAgADgAADgAAAAAAAAAAAAAAA//8DA/+AAAAAAH4AB4AACB/gAAf//4AADAAD8AAAAAAAAAAAAAIAAAAAAAAGAAGAAAAAAAAAAQAAAwAAAAAAAAAAAAAAAO//B4P/gAAAAAB8AAOAABgf4AAH8AeAAAwAA/gAACAAAAAAAAAAAAAAAAAABwADgAAAAAAAAAEAAAAAAAAAAAAAAAAAAADn/wMD/4AAAAAAfAADgAAYH+AAB8ADgAAMAAP8AAD8AAAAAAAAAAAAAAAACAeAB4AAAAAAAAABAAAAAAAAAAAAAAAAAAAA4D8Dg/+AAAAAAHgAAYAAGB/gAAfAAYAADAAD/AAB/gAAAAAAAAAAAAAAAH4HwA+AAAAAAAAAAYAAAAAAAAAAAAAAAAAAAO//B4f/gAAAAAB4AAGAABgf4AAHwAHAAAwAA/4AA/4AAAAAAAAAAAAAAAA+B+AfgAAAAAAAAAOAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAcAABgAAYH+AAB/AA4AAMAAP+AAP+AAAAAAAAAAAAAAAAPgfgP4AAAAAUAAAPAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAHAAAIAAGB/gAAf8ACAADAAD/wAD/wAAAAAAAAAAAAAAABgD4H+AAAAACAYAAQAAAAAAAAAAAAAAAAAAAPQ/A4P/gAAAAABwAACAABgf4AAH+AAAAAwAA/8AA/8AAAAAAAAAAAAAAAAAAAB/gAAAAAAOAACAAAAAAAAAAAAAAAAAAADtvwMD/4AAAAAAcAAAgAAYH+AAB/AAAAAMAAP/AAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAwAAAAAAAAAAAAAAAAAAA7b8Hg/+AAAAAAHAAAIAAEB/gAAfwAAAADAAD/wAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAIAAAAAAAAAAAAAAAAAAAPN/AwP/gAAAAAB4AAHgABAf8AAH4AAIAA4AA/8AAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AACAAAAAAAAAAAAAAAAAAAD//wcD/4AAAAAAcAAB///wH/wAP+AAD//fgB//AABwAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAAAAAHAAAf/gMB/+AH/gAA//7+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAPA/B4P/gAAAAABwAAP/wBAf/wB/4AAP//f5//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD8/wMD/wAAAAAAcAAD/4AAH/8A/+AAD//7////AAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAIAAB+AAAAAAAAAAAAAAAAAAAA+f8DA/8AAAAAABAAB/+AAB//wf/wAA///f///wAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAPP/h4P/AAAAAAAYAAf/gAAf////8AAf//7///4AAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAADgPwMD/wAAAAAACAAP/4AIH/////gAH///f//+AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/8AAAAAAAwAD/+ACB/////4AD///7///AAA/AAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/AwP/AAAAAAAcAB//gAgf/////AB////f//wAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwOD/wAAAAAAHgA//wAIH//gP/8A///gz//8AAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hg/8AAH+foB/A//8ACB//wB//wH//gCf/+AAAf+AAAAAAAAAAAAAAAAf8AAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAO+/A4P/AAB//wB/////AAgf/4Af/4Af/4Ab//AAAD/wAAAAAAAAAAAAAAAD/gAAAAgAAAB4IAAAAAAAAAAAAAAAAAAAAADnPweD/wAAf/4H/////wAYH/+AD/4AD/8AHf/gAAA/8AAAAAAAAAAAAAAAAf8AAAAAAAAAcDgAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAH/8Bz////+AMB/+AA/+AAf+AAb/wAAAAAAAGAAAAwAAAAAAAAH/gAAAAAAAAHA8AAAAAAAAAAAAAAAAAAAAAPz/A4P/AAD//AYf////wHAf8AAP/AAH/gAGf4AAAAAAAD8AAAeAAAAAAAAA/4AAAAAAAABwDAAAAAAAAAAAAAAAAAAAAAD//wcD/wAB//wGH////+D4D+AAD/wAB/4AB78AAAAAAAh/8AAHgAAAAAAAAEAAAAAAAAAAEAfwAAAAAAAAAAAAAAAAAAAA938Dg/4AAf/+Bj//////+A/AAAf8AAP+AAfcAAAAAAAP//8AB4AA/AAAAAAAABDAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAOc/B4f+AAH//wf///8H//gPgAAH/AAD/wAH4AAAAAAAAf//+AMAP/wAAAAAAABxwAAAAAAAAAAAAAAAAAAAAAAAAAAAAADvvwMD/gAB///////+A//8D4AAD/wAA/8AD/AAAAAAAAD///+AA//8AAAAAAAA8AAAAAAYAAAAAAAAAAAAAAAAAAAAAAAA778Hg/4AA////////AP//A8AAA/8AAP/gA/gAAAAAAAA////wAf//AAAAAAAAPAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAPJ/B4P+AAP///////wD//wPAAAf/AAD/4Af4AAAAAAAAP///+APwfgAAAAAAADwAAAAABwAAAAAAAAAAAAAAAAAAAAAAAD4/wMD/gAD///////8A//8DwAAP/wAA//AP4AAAAAAAAH////gHwB4AAAAAAAA8AAAAAAcAAAAAAAAAAAAAAAAAAAAAAAA//8HB/4AA////////AP//AcAAH/+AAP///8AEAAAAAAP////8B4AOAAAAAAAAPAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAP//A4P+AAf///////wD//wFAAD//wAD///8AA4AAAAAD/+D//AeABgAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAf///////iB//+B4AA//+AB///+ADPAAAAAAf+Af/wHAAQAAAAAAAAMAAAAAAAABgBgAAAAAAAAAAAAAAAAAAA//8Dg/4AA///////wP///geAAP//wA////gB54AAAAAB/AD/8BwAEAAAAAAAAAAAAAAAAAAcAwAAAAAAAAAAAAAAAAAAAP3/A4P+AAP//////4Dv//wHgAH//+Af///gA/mAAAAAAPwAf/AcABAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAD9/weH/gAD//////+Ah//8A8AD///4f///wAf8AAAAAAD8AD/gHgAQAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAA/f8DA/4AD///////gIP//gPwB/////w//4AP/gAAAAAA+AA/4A4AMAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAP3/h4P+AAf//5///4CD//8D+B/////gD/wAF/+AAAAAAfgAP8AHADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAD//wH//+Bx///A///////gAP8AH//gAAAAA/4AL+AA8BwAAAAAAAADAAAAAAAACAAAAAAAAAAAAAAAAAAAAAA//8DA/wAA//4A///4////wH//////wAB+AD//4AAAAAP/AB/g4PA+AAAAAAAAAwAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAP//h4P8AAH/+AP///////+B//////8AAOAB//8AAAAAAP4AfwfB//gAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAD//wMD/AAA//gD////////gf//A//+AABAB///AAAAAAB/AP4P4P/4AAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAA//+HA/wAAH/4Aw///////4D//gH//AAAAA///wAAAAAAfwH8H+D/+AAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAOA/A4P8AAA/+AIP//////+Av/wA//wAAAAf//4AAAAAAH/H/D/wf/wAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAD//wcD/AAAPwgDD///////wH/4AH/4AAAAf//+AAAAAAB///g/+D/8AAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAA7/8Hg/wAAD8OB5///////8B/+AB//AAAAP///gAAAAAAf//wf/wf/gAAAAAAAAAAAAAAAAj//AAAAAAAAAAAAAAAAAAAAOf/A4P8AAB/D/////4D///Af/gAf/gAAAP8AP4AAAAAAf//4P/+D/4AAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAADgPweH/AAA/x/H///4AH//4D/4AH/4AAAH/AA/AAAAAA///+H//w//AAAAv/+AAAAAAAAAAP+YAAAAAAAAAAAAAAAAAAAA7/8DA/wAAf//A///wAAf/+A/+AB/+AAAD/gAHwAAAAAH///D//8H/4AAAP//gAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAP//B4P8AAP//wH//4AAD//wP/wAf/wAAB/wAB+AAAAAAP//g///g/+AAAD//4AAYBwAAAAA/AAAAAAAAAAAAAAAAAAAAAD//weD/AAAP/8B//4AAAf/8B/8AH/8AAAv4AAfgAAAAAD/4Af//8H/wAAA//8AAHAcAAAAAPwAAAAAAAAAAAAAAAAAAAAA9D8DA/wAAB//Af/+AAAD//gf/gD//AAAP+AAD4AAAAAA/8AP///B/8AAAP/+AADwAAAAAAD8AAAAAAAAAAAAAAAAAAAAAOW/B4P8AAAP/wH//AAAAf/4D/4A//4AAD/AAAeAAAAAAP+AD///wP/gAAD/+AAA8ADgAAAAAAAAAAAAAAAAAAAAAAAAAADlPwOD/AAAD/+D//gAAAD/+A//Af/4AAB/wAADgAAAAAH/gA///4B/wAAAAAAAAGAAIAAAAAAAAAAAAAAAAAAAAAAAAAAA83+Hg/wAAB//7//wAAAA//wH////8AAAf8AAA4AAAAAAAAcAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P8ABAf////8AAAAP/8B////+AAAH+AAAOAAAAAAAAPgAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AA4P/////AAAAB//AP///+AAAD/gAADgAAAAAAADwAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7b8Hh/wAfv/////wAAAAf/4B///+AAAB/4AAA4AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO2/A4P8AP/g////8AAAAH/+AH//+AAcA/+AAAOAAAAAAH+AD////gMAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAADgPweD+AD7wH///+AAAAA//gAP/4AAf9//wAAHAAAAAAB/gA////8DgAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAA//8Dg/gAYYA////gAAAAP/wAB/8AAf///+AABwAAAAAAf4Af////gwAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAPB/BwP4AEAAP///4AAAAD/8AAH8AAd////gAAeAAAAAAP4Af////8AAcAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAADwPweH+ABAAD///+AAAAA/+AAAYAAf////4AAPgAAAAAP+D//////AAQAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAA/P8DA/gAAAA////gAAAAP/AAAAAAP/////AAD4AAAAAP/B//////4AIAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAPn/B4P4AACAP///4AAAAD/wAAAAAf/////+AB+AAAAAA/g///////ACAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAADz/wMD+ABhwP////AAAAA/4AAAAAf//////wA/gAAAAAD4P//////4AgAAAAAAAAAAAAAAGA/wAAAAAAAAAAAAAAAAAAAA4D8Dg/gAAfP////wAAAAf+AAAAAf///////Af4AAAAAAcH//////+AIAAAAABAAAAAAAADgP8AAAAAAAAAAAAAAAAAAAAP//B4f4AAD/////8AAAAH+AB4AA//////////+AAAAAAOD///////wAAAAAAAgAAAAAAAAgD+AAAAAAAAAAAAAAAAAAAADgPwMD+AAAfP////AAAAB/4A+AA///////////gAAAAADB///////+AJgAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAA//+HB/gAAHA////4AAAAf+APwA///wH//////4AAAAAPgf///////wBwAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAP//AwP4AAAQP////AAAAP/gD8Af//wAf/////+AAAAAD4P///////+AAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADv/weD+AAAAD////wAAAH/4A/AP//4AD//////AAAAAAEH////////gAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAA4D8HA/gAAAA/////AAAD/+ANgD//+AAf/////wAAAAAAD////////8AAAAAAAAAIAAAAAAAPwAAAAAAAAAAAAAAAAAAAAOf/AwP4AAAYP////4AAB//gAAA///AAH/////8AAAAAAA/////////gcAAAAACAHAAAAAAADwAAAAAAAAAAAAAAAAAAAADv/4cH+AAD/P/////AAA//4AAAP//wAB/////+AAAAAAAf////////4AAAAAAAgCAAAAAAAAwAAAAAAAAAAAAAAAAAAAAA//8DA/gAMf//////4AAf//AAAD//8AAP/////wAAAAAAP/////////AAAAAAAIAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAPZ/B4P4ADD///////wAP//4AAAf//AAD/////+AAAAAAH/////////4AAAAAAGAAAAAAAAwMAAAAAAAAAAAAAAAAAAAAADkPwMD+ADg////////A///+AAAH//wAA/+A///gAAAAAB//////////AAAAAABgAAAAAAAfPAAAAAAAAAAAAAAAAAAAAAA7b8DA/gB8f////////////gAAA3/8AAH+AD//4AAAAAA//////////4H4AAAAcAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAOE/BwP4AOP/////////////AAAH//AAB/AAf/+AAAAAAP/////////8D///gAPAAAAAAAB/+AAAAAAAAAAAAAAAAAAAAADzfwMD8ADA/////////////4AAA//4AA/gAD//gAAAAAAP////////gAf//8AHgAAAAAAAZ/gAAAAAAAAAAAAAAAAAAAAA//8Hg/AAgP/////////////9fAH/+AAP4AA//4AAAAAAD////////wAD///gHAAAAgAAAEH4AAAAAAAAAAAAAAAAAAAAAPh/AwPwAID///////////////4A//wAD+AAH/+AAAAAAAf///////8AAeP58BgAAAIAAAAA+AAAAAAAAAAAAAAAAAAAAAD3fwMD8ACAH///////////////AH/+AB/AAB//gAAAAAAH////////AAHD4PAIAAACAAAAAPwAAAAAAAAAAAAAAAAAAAAA778Hg/AAQA///////////////4Af/wA/wAAP/4AAAAAAB////////4AAgeBwGAAAAgAAAAH+AAAAAAAAAAAAAAAAAAAAAO+/AwPwADAP//////////////+AD/+Af8AAB/+AAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABB/gAAAAAAAAAAAAAAAAAAAADnPweD8AAwD///////////////oAf/+//AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQhwAAAAAAAAAAAAAAAAAAAAA8H8DA/AAMA////////////////AB////4AAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAP3/AwPwACAP///////////////4AP///+AAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAD//weD8AAAH////////////////AB////wAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAA938Dg/AAABj///////////////4AP///+AAA/4AAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAOc/B4fwAADgP///////////////AB////gAAP+AAEAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADvvwMD8ACAwD///////////////4AP///+AAD/gAQAAgAAAAAAAfgAAAAAAAAAAAAAAAAAIA+AAAAAAAAAAAAAAAAAAAAA778Dg/ADgcA////////////////AB////8AA/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAACAPgAAAAAAAAAAAAAAAAAAAAPJ/B4PwAAHAP///////////////4AP////AAP+AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAgH4AAAAAAAAAAAAAAAAAAAAD4/wMD8AABwD///8B//////////7gAf///4AD/gAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAAAAA//8Dh/AAA8A///+AHj/////////8AH////AB/4AAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPwAAPgf///AAAf/////////gA////8A/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAD//weD8AAAEP///gAH3/////////8AD////gf/gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAA//8Hg/AAAA////wAB5//////////wAf//////4AAAAIAAAAAAAH8AAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAP8/AwPwAAAMf//8AAQ//////D///+AB//////+AAAACAAAAAAAB+AAAAAAAAAAAAAAAAAAbABAAAAAAAAAAAAAAAAAAAAD4fwMD8AAACD///AAA/////+AH///wAG//////gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAOAAQAAAAAAAAAAAAAAAAAAAA4n8DA/AAAAg//+AAAP////+AAf//7AAf/////4AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAADAAEAAAAAAAAAAAAAAAAAAAAPB/B4PwAAAcf//AAAH/////AAD///8AD/////+AAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAgADAAAAAAAAAAAAAAAAAAAAD+PwMD8AAAP///gAAB/////gAAf///gAH/////gAAALgAAAAAAAfwAAAAAAAAAAAAAAAAAIAfwAAAAAAAAAAAAAAAAAAAA//8Dg/AAAP///wwAAf////4AAD///+AAf////4AAAD4AAAAAAAH8AAAAAAAAAAAAAAAAADAH4AAAAAAAAAAAAAAAAAAAAP//B4PwAAD///8cAAH////8AAA////wAB////+AAAB+AAAAAAAB/AAAAAAAAAAAAAAAAAAQB+AAAAAAAAAAAAAAAAAAAADv/wMD8AAAD///AAAB/////AAAH////AAA////gAAA/gAAAAAAAfwAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAA4D8Hh/AAAAf//4cAAf////gAAB////8AAH///4AAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAO//A4PwAAAD////wAP////4AAAf////wAAP//+AAAD8AAAAAAAB/AAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAADv/weD8AAAA////8AH////+AAAH/////AAAP//AAAA/AAAAAAAAfwAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAA//8HAfAAAAH////wD/////gAAA/////8AAAP+gAAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAP4/AwHwAHwB////+D/////4AAAP/////4AAA/AAAAD4AAAAAAAA/AAAAAAAAAAAAAAAAAAMA8AAAAAAAAAAAAAAAAAAAADwfweD8AD8A///////////+AAAD//////AAAAAAAAA8AAAAAAAAHwAAAAAAAAAAAAAAAAABAHAAAAAAAAAAAAAAAAAAAAA4v8DA/AAHAf///////////gAAA//////nAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAPB/B4PwAAEP///////////4AAAP//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAD+PwMD8AAA/////////////AAAD///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAA//8Dg/AAAMf///////////4AAA////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAPv/BwPwAADD///////////+AAAP///////78AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAMAAAAAAAAAAAAAAAAAAAADxPwMD8AGAw////////////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgCAAAAAAAAAAAAAAAAAAAAA7P+Hg/ABgMP///////////+AAB//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AgAAAAAAAAAAAAAAAAAAAAO3/AwPwAcHn////////////wAAf//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAADgPwOD8AEf/////////////+AAP//////////3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgCAAAAAAAAAAAAAAAAAAAAA//8Hh/AAD//////////////wAH///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAP//AwPwAB//////////////+AH///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEcAAAAAAAAAAAAAAAAAAAADtvweH8AAf//////////////8H///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAA7b8DA/AAH////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYDgAAAAAAAAAAAAAAAAAAAAOA/AwPwAB////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4AAAAAAAAAAAAAAAAAAAAD//weD8AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgOAAAAAAAAAAAAAAAAAAAAA7/8DA/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAAAAAAAAAAAAAAAAAAAAAO3/BwPwAB////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAADt/wMD8AAf///////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAA4D8Dg/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAP//h4P4AB////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD+AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//+Hh/gAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP4CA////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/PweD+Agf///////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAA/H8HA/gAP////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAOB/AwP4AA//////////3/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAADgfweD+AAH/////////w/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAA/H8DA/gAB/////////8f////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAP+/BwP4AAf////////+H/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//wMD+AAP///////4eD/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAA7b8Dg/gGH//////+ABD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAO2/B4P4Bh//////+AABf/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAADgPwMD+AYf/////8AAA//////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAA8H8Hh/gGH/////8AAAD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAP//AwP4Bgf////8AAAAf////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vweD+AAD////+AAAAH/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7+Hg/gAAf////gAAAA/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAOA/AwP4AAH////wAAAAH/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//w+D+AAA////8AAAAB/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/78Dg/gAAP////AAAAAH////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////gAAAAB////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAADifweD+AAA////4AAAAAP////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4n8DA/gAAP///+AAAAAB////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////AAAAAAH///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vwMD+AAA////wAAAAAA///////////////ngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/gAAf///8AAAAAAP//////////////wwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPd/B4P4AAP////AAAAAAB//////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwMD+AAP////wAAAAAAP//////////////HgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hh/gA/////8AAAAAAD///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO+/AwP4AP////+AAAAAAAf//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3PweD+AD/////gAAAAAAD/////////////4/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8H8DAfgA/////4AAAAAAA/////////////8DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AP////+AAAAAAAP////////////+A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/AB/////gAAAAAAD/////////////gOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAf////8AAAAAAA/////////////ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AH/////gAAAAAAP////////////gBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB/AA/////4AAAAAAD///////////HwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAP/////AAAAAAA///////////g8A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AD/////4AAAAAAP//////////4PAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AA/////wAAAAAAD///////////HwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAfwAP////4QAAAAAB////////////8AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AB////8PAAAAAAf///////////+AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AAf///8H4AAAAAH///////////+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf4AH///+H/AAAAAAf//////////4AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH+AA///+D74AAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAP///hv/gAAAAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf4AD///w//8AAAAHgf/////////4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH+AAf//9///+AAAD+///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAH///////wAAB//////////H4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf8AB////////AAD//////////h8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/AAP///////4AD//////////4fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/wAD////////AD///////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf8AA//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/AAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/4AB////////////////////98AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf+AAP///////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/gAD///////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4cB/8AAf//////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/AAH///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/wAA///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/8AAP//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/gAB/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//jwH/4AAP//////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/+AAB/////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/wAAf///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/8AAB//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB//AAAP////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/4AAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AgH/+AAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//wAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//gAAAAAAAAAAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//8AAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//gAAAAAAAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH//8AAAAAAAAAAAAAAAAAAAD///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///gAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//8AAAAAAAAAAAAAAAAD///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///gAAAAAAAAAAAAAAH/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///8AAAAAAAAAAAAAB///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf///wAAAAAAAAAAAB/////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////AAAAAAAAAAAf//////////+D4PDg2ewcMCf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB////4AAAAAAAAAf////////////Oc5me9js+Zzn////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+GAAAAAAAAf/////////////32fZ/vYbPv85/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///ggAAAAAB///////////////9/nzP72Ww4/Of/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD///4IAAAAD/////////////////f584+9ksHjzn//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+PAAAQA/////////////////3+ffnvZjP+c5///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH////4AAEAf////////////////89zmZ72cz5nOf//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////4ADAP/////////////////g+Dw+9nMHDzn///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////AA4D/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/////4Afj//////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB//////AP////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////+f////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4MB////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}};var me=2240,be=1800,l_=218,wt=n=>n-me/2,bt=n=>n-be/2,Ae=(n,A,t)=>Math.max(A,Math.min(t,n)),Gr=(n,A,t)=>n+(A-n)*t,c_=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,h_=(n,A,t)=>{let e=((A-n+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return n+e*t},Jt=n=>new tt(n),u_=38750,Ui=new L(0,0,40),If={az:.5,po:1,d:.74,spd:.2},nh=n=>n.door?{x:n.door[0],y:n.door[1],door:!0}:n,f_=[{id:"SD",n:"Scena D",k:"xstage",x:1415,y:1150,door:[1415,1205],inf:{kind:"stage",glyph:{t:"L",v:"D"}}},{id:"HP",n:"Hype Play",k:"zone",x:1505,y:1370,door:[1362,1380],inf:{kind:"zone",name:"Hype Play",glyph:{t:"Z",v:"E"}}}],Oi=[[16,{hemiS:"#d4e6ff",hemiG:"#6f6a58",hemi:1.1,sun:2.4,sunC:"#fff4e0",az:238,el:52,tint:"#ffffff",glow:0,night:0}],[19,{hemiS:"#d8dcff",hemiG:"#6b6452",hemi:1,sun:2.1,sunC:"#ffe2b4",az:262,el:30,tint:"#fff6ea",glow:0,night:0}],[20.3,{hemiS:"#ffb995",hemiG:"#4e3c48",hemi:.9,sun:1.7,sunC:"#ff9a58",az:288,el:10,tint:"#ffdcc6",glow:.05,night:.12}],[21.2,{hemiS:"#9a74c8",hemiG:"#2f2848",hemi:.8,sun:.6,sunC:"#ff7a6a",az:298,el:3,tint:"#b6a8e4",glow:.2,night:.55}],[22.2,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:120,el:34,tint:"#b8bce6",glow:.24,night:1}],[28.6,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:60,el:30,tint:"#b8bce6",glow:.24,night:1}],[29.6,{hemiS:"#b49ad2",hemiG:"#3e344c",hemi:.85,sun:.8,sunC:"#ffb38a",az:70,el:6,tint:"#d2c6ea",glow:.12,night:.4}]];function d_(n){n=Ae(n,Oi[0][0],Oi[Oi.length-1][0]);let A=0;for(;A<Oi.length-2&&n>Oi[A+1][0];)A++;let[t,e]=Oi[A],[i,s]=Oi[A+1],r=Ae((n-t)/(i-t),0,1),a={};for(let l in e)a[l]=typeof e[l]=="number"?Gr(e[l],s[l],r):Jt(e[l]).lerp(Jt(s[l]),r);return a}var Dt=(()=>{let n=we.grid,A=r=>{let a=atob(r),l=new Uint8Array(a.length);for(let o=0;o<a.length;o++)l[o]=a.charCodeAt(o);return l},t=A(n.path),e=A(n.lawn),i=n.w*n.h,s=new Uint8Array(i);for(let r=0;r<i;r++){let a=r>>3,l=7-(r&7);s[r]=t[a]>>l&1?1:e[a]>>l&1?2:0}return{w:n.w,h:n.h,s:n.g,cell:s}})(),Rs=(n,A)=>{let t=n/Dt.s|0,e=A/Dt.s|0;return t>=0&&e>=0&&t<Dt.w&&e<Dt.h&&Dt.cell[e*Dt.w+t]>0};function Bf(n,A,t,e){let{w:i,h:s,s:r,cell:a}=Dt,l=i*s,o=(U,F)=>{if(U=Ae(U/r|0,0,i-1),F=Ae(F/r|0,0,s-1),a[F*i+U])return F*i+U;for(let V=1;V<30;V++)for(let I=-V;I<=V;I++)for(let Z=-V;Z<=V;Z++){if(Math.abs(Z)!==V&&Math.abs(I)!==V)continue;let tA=U+Z,K=F+I;if(tA>=0&&K>=0&&tA<i&&K<s&&a[K*i+tA])return K*i+tA}return-1},c=o(n,A),h=o(t,e);if(c<0||h<0)return null;let u=new Float32Array(l).fill(1e9),f=new Int32Array(l).fill(-1),m=new Uint8Array(l),y=h%i,p=h/i|0,d=U=>{let F=Math.abs(U%i-y),V=Math.abs((U/i|0)-p);return F+V+(1.4142-2)*Math.min(F,V)},_=[],S=[],M=(U,F)=>{let V=_.length;for(_.push(U),S.push(F);V>0;){let I=V-1>>1;if(S[I]<=F)break;_[V]=_[I],S[V]=S[I],V=I}_[V]=U,S[V]=F},P=()=>{let U=_[0],F=_.pop(),V=S.pop();if(_.length){let I=0;for(;;){let Z=2*I+1;if(Z>=_.length||(Z+1<_.length&&S[Z+1]<S[Z]&&Z++,S[Z]>=V))break;_[I]=_[Z],S[I]=S[Z],I=Z}_[I]=F,S[I]=V}return U};u[c]=0,M(c,d(c));let T=[1,-1,0,0,1,1,-1,-1],g=[0,0,1,-1,1,-1,1,-1],E=[1,1,1,1,1.4142,1.4142,1.4142,1.4142],H=0;for(;_.length&&H++<4e5;){let U=P();if(m[U])continue;if(m[U]=1,U===h)break;let F=U%i,V=U/i|0;for(let I=0;I<8;I++){let Z=F+T[I],tA=V+g[I];if(Z<0||tA<0||Z>=i||tA>=s)continue;let K=tA*i+Z,dA=a[K];if(!dA||m[K]||I>3&&(!a[V*i+Z]||!a[tA*i+F]))continue;let eA=u[U]+E[I]*(dA===1?1:2.6);eA<u[K]&&(u[K]=eA,f[K]=U,M(K,eA+d(K)))}}if(f[h]<0&&c!==h)return null;let C=[];for(let U=h;U>=0&&(C.push([(U%i+.5)*r,((U/i|0)+.5)*r]),U!==c);U=f[U]);return C.reverse()}function gl(n,A,t){let e=document.createElement("canvas");e.width=n,e.height=A,t(e.getContext("2d"),n,A);let i=new Ei(e);return i.colorSpace=ue,i}var p_=()=>gl(64,64,n=>{let A=n.createRadialGradient(32,32,0,32,32,32);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(.35,"rgba(255,255,255,.85)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,64,64)}),m_=()=>gl(4,128,n=>{let A=n.createLinearGradient(0,128,0,0);A.addColorStop(0,"rgba(255,255,255,.95)"),A.addColorStop(.6,"rgba(255,255,255,.25)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,4,128)}),g_=()=>{let n=gl(64,64,A=>{A.fillStyle="rgba(10,247,10,.92)",A.fillRect(0,0,64,64),A.strokeStyle="rgba(4,60,4,.9)",A.lineWidth=9,A.lineJoin="round",A.beginPath(),A.moveTo(14,44),A.lineTo(32,22),A.lineTo(50,44),A.stroke()});return n.wrapS=n.wrapT=ls,n};function ml(n,A={}){let t=A.size||26,e=`700 ${t}px Geist, "Segoe UI", system-ui, sans-serif`,i=document.createElement("canvas"),s=i.getContext("2d");s.font=e;let r=Math.ceil(s.measureText(n).width),a=r+t*1.3,l=Math.round(t*1.75),o=2;i.width=Math.ceil(a*o),i.height=Math.ceil(l*o),s.scale(o,o),s.font=e,s.fillStyle=A.bg||"rgba(8,8,22,.86)",s.beginPath(),s.roundRect(0,0,a,l,l/2),s.fill(),A.ring&&(s.lineWidth=2.5,s.strokeStyle=A.ring,s.beginPath(),s.roundRect(1.25,1.25,a-2.5,l-2.5,l/2),s.stroke()),s.fillStyle=A.fg||"#fff",s.textBaseline="middle",s.fillText(n,t*.65,l/2+1);let c=new Ei(i);c.colorSpace=ue,c.anisotropy=4;let h=new gs(new wi({map:c,depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1}));return h.center.set(.5,0),h.renderOrder=20,h.userData.px=[a,l],h}function sh(n,A){let t=!1;for(let e=0,i=A.length-1;e<A.length;i=e++){let[s,r]=A[e],[a,l]=A[i];r>n[1]!=l>n[1]&&n[0]<(a-s)*(n[1]-r)/(l-r)+s&&(t=!t)}return t}function ih(n,A,t,e,i,s,r=.74){let a=m=>new EA(m[0],m[1]),l=n.map(a);Fn.isClockWise(l)&&l.reverse();let o=(A||[]).map(m=>{let y=m.map(a);return Fn.isClockWise(y)||y.reverse(),y}),c;try{c=Fn.triangulateShape(l,o)}catch{return}let h=l.concat(...o),u=(m,y,p,d)=>{e.push(wt(m),y,bt(p)),i.push(m/me,1-p/be),s.push(d,d,d)};for(let[m,y,p]of c){let d=h[m],_=h[y],S=h[p];(_.x-d.x)*(S.y-d.y)-(_.y-d.y)*(S.x-d.x)<0?(u(d.x,t,d.y,1),u(_.x,t,_.y,1),u(S.x,t,S.y,1)):(u(d.x,t,d.y,1),u(S.x,t,S.y,1),u(_.x,t,_.y,1))}let f=[n].concat(A||[]);for(let m of f)for(let y=0;y<m.length;y++){let p=m[y],d=m[(y+1)%m.length],_=d[0]-p[0],S=d[1]-p[1],M=Math.hypot(_,S);if(M<.5)continue;let P=S/M,T=-_/M,g=[(p[0]+d[0])/2+P*.8,(p[1]+d[1])/2+T*.8],E=sh(g,n)&&!(A||[]).some(I=>sh(g,I)),H=[p[0],0,p[1]],C=[d[0],0,d[1]],U=[p[0],t,p[1]],F=[d[0],t,d[1]],V=E?[H,U,F,H,F,C]:[H,F,U,H,C,F];for(let I of V)u(I[0],I[1],I[2],I[1]>0?r:r*.8)}}function Lf(n,A,t){let e=new Bt;return e.setAttribute("position",new QA(n,3)),e.setAttribute("uv",new QA(A,2)),t&&e.setAttribute("color",new QA(t,3)),e.computeVertexNormals(),e}function __(n,A={}){let t;try{let x=document.createElement("canvas");if(!(x.getContext("webgl2")||x.getContext("webgl")))return{fail:!0};t=new hl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return{fail:!0}}let e=!!A.reduced,i=A.safeTop||0,s=A.pxMin||l_,r=!!A.interactive;t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setClearColor(0,0),t.shadowMap.enabled=!e,t.shadowMap.type=Ri,t.shadowMap.autoUpdate=!1,t.toneMapping=Pr,t.toneMappingExposure=1.08;let a=t.domElement;a.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",a.setAttribute("aria-hidden","true");let l=new Ar,o=new Ie(32,1,4,3e4),c=new vr(16777215,4473924,1);l.add(c);let h=new br(16777215,2);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-1250,right:1250,top:1050,bottom:-1050,near:10,far:7e3}),h.shadow.bias=-5e-4,h.shadow.normalBias=1.2,l.add(h,h.target);let u=[],f=new Rt;l.add(f);let m=new pe;m.colorSpace=ue;let y=new jt({color:1513004}),p=new jt({color:16777215,emissive:0}),d=new ct(new We(me,30,be),[y,y,p,y,y,y]);d.position.y=-15,d.receiveShadow=!0,f.add(d);let _=new bi(new cr(new We(me,30,be)),new Ai({color:718602,transparent:!0,opacity:.55}));_.position.y=-15,f.add(_);let S=new Er(me,56,5560063,5560063);S.material.transparent=!0,S.material.opacity=.22,S.position.y=.7,S.scale.z=be/me,S.visible=!1,f.add(S);let M=new Rt;f.add(M);let P=new jt({color:16777215,vertexColors:!0,emissive:0}),T=new Float32Array(Dt.w*Dt.h),g=(x,b)=>{let R=1e9,B=1e9,k=-1e9,G=-1e9;for(let[$,J]of x)R=Math.min(R,$),B=Math.min(B,J),k=Math.max(k,$),G=Math.max(G,J);let W=Dt.s;for(let $=Math.max(0,Math.floor(B/W));$<=Math.min(Dt.h-1,Math.floor(G/W));$++)for(let J=Math.max(0,Math.floor(R/W));J<=Math.min(Dt.w-1,Math.floor(k/W));J++){if(!sh([(J+.5)*W,($+.5)*W],x))continue;let AA=$*Dt.w+J;T[AA]<b&&(T[AA]=b),Dt.cell[AA]=0}},E=(x,b,R,B,k)=>{let G=Math.cos(k),W=Math.sin(k),$=R/2,J=B/2;return[[x+G*$-W*J,b+W*$+G*J],[x-G*$-W*J,b-W*$+G*J],[x-G*$+W*J,b-W*$-G*J],[x+G*$+W*J,b+W*$-G*J]]},H=(x,b)=>{let R=x/Dt.s|0,B=b/Dt.s|0,k=0;for(let G=-1;G<=1;G++)for(let W=-1;W<=1;W++){let $=R+W,J=B+G;$>=0&&J>=0&&$<Dt.w&&J<Dt.h&&(k=Math.max(k,T[J*Dt.w+$]))}return k},C=null,U=[1e3/me,1-1e3/be],F=[1240/me,1-540/be],V=(x,b,R,B,k)=>{x.push(wt(B[0]),B[1],bt(B[2])),C&&B.w?b.push(C[0],C[1]):b.push(B[0]/me,1-B[2]/be),R.push(k,k,k)};function I(x,b,R,B,k,G,W,$){let J=k[0]-B[0],AA=k[1]-B[1],aA=k[2]-B[2],Q=G[0]-B[0],uA=G[1]-B[1],cA=G[2]-B[2],DA=AA*cA-aA*uA,kA=aA*Q-J*cA,qA=J*uA-AA*Q,FA=(B[0]+k[0]+G[0])/3-W[0],it=(B[1]+k[1]+G[1])/3-W[1],Tt=(B[2]+k[2]+G[2])/3-W[2];DA*FA+kA*it+qA*Tt>=0?(V(x,b,R,B,$),V(x,b,R,k,$),V(x,b,R,G,$)):(V(x,b,R,B,$),V(x,b,R,G,$),V(x,b,R,k,$))}function Z(x,b,R,B,k,G,W,$,J,AA,aA=1,Q=.78){let uA=E(B,k,G,W,$),cA=[B,(J+AA)/2,k],DA=uA.map(FA=>[FA[0],J,FA[1]]),kA=uA.map(FA=>[FA[0],AA,FA[1]]);I(x,b,R,kA[0],kA[1],kA[2],cA,aA),I(x,b,R,kA[0],kA[2],kA[3],cA,aA);let qA=FA=>Object.assign(FA.slice(),{w:1});for(let FA=0;FA<4;FA++){let it=(FA+1)%4,Tt=FA%2?Q:Q*.88;I(x,b,R,qA(DA[FA]),qA(DA[it]),qA(kA[it]),cA,Tt),I(x,b,R,qA(DA[FA]),qA(kA[it]),qA(kA[FA]),cA,Tt)}}function tA(x,b,R,B,k,G,W,$,J,AA,aA=1){let Q=E(B,k,G,W,$),uA=Math.cos($),cA=Math.sin($),DA=[B+uA*G/2,AA,k+cA*G/2],kA=[B-uA*G/2,AA,k-cA*G/2],qA=Q.map(it=>[it[0],J,it[1]]),FA=[B,J-1,k];I(x,b,R,qA[0],qA[1],kA,FA,aA),I(x,b,R,qA[0],kA,DA,FA,aA),I(x,b,R,qA[3],qA[2],kA,FA,aA*.86),I(x,b,R,qA[3],kA,DA,FA,aA*.86),I(x,b,R,qA[0],qA[3],DA,FA,aA*.78),I(x,b,R,qA[1],qA[2],kA,FA,aA*.78)}let K=23,dA=()=>(K=K*16807%2147483647)/2147483647;{let x=[],b=[],R=[],B=(AA,aA)=>Math.hypot(AA-1120,aA-1500)<170||Math.hypot(AA-1830,aA-592)<120;for(let AA of we.blocks){let aA=AA.p.reduce((uA,cA)=>uA+cA[0],0)/AA.p.length,Q=AA.p.reduce((uA,cA)=>uA+cA[1],0)/AA.p.length;if(!B(aA,Q))if(AA.box){let uA=AA.p[0],cA=AA.p[1],DA=AA.p[3],kA=Math.hypot(cA[0]-uA[0],cA[1]-uA[1]),qA=Math.hypot(DA[0]-uA[0],DA[1]-uA[1]),FA=Math.atan2(cA[1]-uA[1],cA[0]-uA[0]);AA.h=Math.min(AA.h,22),C=F,Z(x,b,R,aA,Q,kA,qA,FA,0,AA.h,1,.74),C=null,Z(x,b,R,aA,Q,kA+3,qA+3,FA,AA.h,AA.h+2.2,.55,.5);let it=Math.min(3,Math.floor(kA*qA/2500));for(let Tt=0;Tt<it;Tt++)Z(x,b,R,aA+(dA()-.5)*kA*.5,Q+(dA()-.5)*qA*.5,8,6,FA,AA.h+2.2,AA.h+7,.9,.62);g(E(aA,Q,kA+3,qA+3,FA),AA.h+2.2)}else{let uA=Math.min(AA.h,15);ih(AA.p,null,uA,x,b,R),g(AA.p,uA)}}for(let[AA,aA,Q,uA,cA,DA]of we.stalls||[]){if(B(AA,aA))continue;let kA=Q/DA,qA=Math.cos(cA),FA=Math.sin(cA),it=10+Math.min(4,uA*.08),Tt=Ae(uA*.3,5,12);for(let rn=0;rn<DA;rn++){let mi=-Q/2+kA*(rn+.5),gi=AA+qA*mi,zi=aA+FA*mi;C=U,Z(x,b,R,gi,zi,kA-3,uA*.8,cA,0,it,.95,.82),C=null,Z(x,b,R,gi,zi,kA-3.6,uA*.82,cA,it*.42,it*.5,.32,.3),tA(x,b,R,gi,zi,kA-1,uA*1.04,cA,it,it+Tt,1)}g(E(AA,aA,Q,uA*1.04,cA),it+Tt)}for(let[AA,aA,Q,uA,cA]of we.tents||[])tA(x,b,R,AA,aA,Q,uA*1.1,cA,.5,Math.min(16,uA*.75),1),g(E(AA,aA,Q,uA*1.1,cA),Math.min(16,uA*.75));for(let[AA,aA,Q]of we.signs){if(H(AA,aA)>0)continue;let uA=[];for(let cA=0;cA<18;cA++){let DA=cA/18*Math.PI*2;uA.push([AA+Math.cos(DA)*Q,aA+Math.sin(DA)*Q])}ih(uA,null,4,x,b,R,.6)}for(let[AA,aA,Q,uA]of we.sails||[])for(let cA=0;cA<4;cA++){let DA=uA+cA*Math.PI/2;Z(x,b,R,AA+Math.cos(DA)*Q*.92,aA+Math.sin(DA)*Q*.92,1.6,1.6,DA,0,15,.7,.7)}let k=new ct(Lf(x,b,R),P);k.castShadow=k.receiveShadow=!0,M.add(k);let G=[],W=[],$=[];for(let AA of we.letters)ih(AA.p,AA.holes,9,G,W,$,.7);let J=new ct(Lf(G,W,$),new un({color:1381660,roughness:.38,metalness:.25,vertexColors:!0}));J.castShadow=!0,M.add(J)}{let x=[];for(let[R,B,k,G]of we.sails||[]){let W=[R,22,B];for(let $=0;$<4;$++){let J=G+$*Math.PI/2,AA=J+Math.PI/4,aA=J+Math.PI/2,Q=[R+Math.cos(J)*k*.95,15,B+Math.sin(J)*k*.95],uA=[R+Math.cos(AA)*k*.42,19,B+Math.sin(AA)*k*.42],cA=[R+Math.cos(aA)*k*.95,15,B+Math.sin(aA)*k*.95];for(let DA of[W,Q,uA,W,uA,cA])x.push(wt(DA[0]),DA[1],bt(DA[2]))}}if(x.length){let R=new Bt;R.setAttribute("position",new QA(x,3)),R.computeVertexNormals();let B=new ct(R,new jt({color:15853263,side:ie}));B.castShadow=!0,M.add(B)}let b=we.parasols||[];if(b.length){let R=new Qe(new Te(.7,.7,1,5).translate(0,.5,0),y,b.length),B=new Qe(new xs(1,.42,8).translate(0,.21,0),new jt,b.length),k=new mt,G=new de,W=new tt;b.forEach(([$,J,AA],aA)=>{k.compose(new L(wt($),0,bt(J)),G.identity(),new L(1,15,1)),R.setMatrixAt(aA,k),k.compose(new L(wt($),15,bt(J)),G.setFromAxisAngle(new L(0,1,0),dA()*3),new L(AA*1.1,AA*1.1,AA*1.1)),B.setMatrixAt(aA,k),B.setColorAt(aA,W.set(aA%2?"#f0dcb4":"#e2c08e"))}),R.castShadow=B.castShadow=!0,M.add(R,B)}}let eA=new jt({flatShading:!0}),hA=new Qe(new Ms(1,1),eA,we.trees.length),fA=new Qe(new Te(.14,.2,1,6).translate(0,.5,0),new jt({color:7031346}),we.trees.length);{let x=new mt,b=new de,R=new Je,B=new tt,k=11,G=()=>(k=k*16807%2147483647)/2147483647;we.trees.forEach(([W,$,J,AA],aA)=>{let Q=J*.9;if(T[($/Dt.s|0)*Dt.w+(W/Dt.s|0)]>0){x.makeScale(0,0,0),fA.setMatrixAt(aA,x),hA.setMatrixAt(aA,x);return}x.compose(new L(wt(W),0,bt($)),b.identity(),new L(J*.9,Q,J*.9)),fA.setMatrixAt(aA,x),R.set(G()*.4,G()*6.28,G()*.4),x.compose(new L(wt(W),Q+J*.82,bt($)),b.setFromEuler(R),new L(J,J*(1+G()*.25),J)),hA.setMatrixAt(aA,x),B.set(AA).offsetHSL((G()-.5)*.03,.1,.1+(G()-.5)*.07),hA.setColorAt(aA,B)}),hA.castShadow=fA.castShadow=!0,hA.receiveShadow=!0,M.add(hA,fA)}we.planets.forEach(([x,b,R])=>{let B=new Ue(R,32,20),k=B.attributes.position,G=B.attributes.uv;for(let $=0;$<k.count;$++)G.setXY($,(x+k.getX($))/me,1-(b+k.getZ($))/be);B.setAttribute("color",new ve(new Float32Array(k.count*3).fill(1),3));let W=new ct(B,P);W.position.set(wt(x),R*.72,bt(b)),W.castShadow=!0,M.add(W)});let zA=(x,b,R)=>{let B=x.attributes.position,k=x.attributes.uv;for(let G=0;G<B.count;G++)k.setXY(G,(b+B.getX(G))/me,1-(R+B.getZ(G))/be);return x.setAttribute("color",new ve(new Float32Array(B.count*3).fill(1),3)),x},et=(x,b,R,B,k,G=24)=>{let W=new ct(zA(new Te(R*.82,R*.82,B,G,1).translate(0,B/2,0),x,b),P),$=new ct(zA(new xs(R,k,G,1).translate(0,B+k/2,0),x,b),P),J=new ct(new Ue(Math.max(2,R*.06),10,8),new un({color:16727967,emissive:16727967,emissiveIntensity:.6}));J.position.y=B+k+1;let AA=new Rt;return AA.add(W,$,J),AA.position.set(wt(x),0,bt(b)),W.castShadow=$.castShadow=!0,W.receiveShadow=!0,M.add(AA),AA};(we.rounds||[]).forEach(([x,b,R])=>{if(g(E(x,b,R*1.6,R*1.6,0),R>55?20+R*.9:R*.8),R>55)et(x,b,R,20,R*.9,32);else if(Math.hypot(x-610,b-483)<40)et(x,b,R,10,R*.8);else{let B=new ct(zA(new Ue(R,32,14,0,Math.PI*2,0,Math.PI/2),x,b),P);B.position.set(wt(x),0,bt(b)),B.castShadow=!0,M.add(B)}});{let x=new ct(zA(new Ue(27,32,20),372,1277),P);x.position.set(wt(372),20,bt(1277)),x.castShadow=!0;let b=new ct(new mr(50,2.6,6,64),new un({color:13481615,roughness:.6}));b.position.copy(x.position),b.rotation.set(Math.PI/2-.32,.12,0),b.castShadow=!0,M.add(x,b)}let sA=new Si({size:5.5,map:null,vertexColors:!0,transparent:!0,opacity:0,blending:Ii,depthWrite:!1,sizeAttenuation:!0});{let{w:x,h:b,s:R,cell:B}=Dt,k=[],G=[],W=[Jt("#ffd9a0"),Jt("#ffc070"),Jt("#ffb6e6"),Jt("#fff1d6")],$=5,J=()=>($=$*16807%2147483647)/2147483647;for(let Q=1;Q<b-1;Q++)for(let uA=1;uA<x-1;uA++){let cA=Q*x+uA;if(B[cA]!==1||B[cA-1]&&B[cA+1]&&B[cA-x]&&B[cA+x]||J()>.2)continue;k.push(wt((uA+.5)*R),8,bt((Q+.5)*R));let DA=W[J()*4|0];G.push(DA.r,DA.g,DA.b)}let AA=new Bt;AA.setAttribute("position",new QA(k,3)),AA.setAttribute("color",new QA(G,3));let aA=new _s(AA,sA);aA.frustumCulled=!1,M.add(aA)}let RA=new je({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},night:{value:1},day:{value:Jt("#55bdf0")},dark:{value:Jt("#163f7a")}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float t, night; uniform vec3 day, dark; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = vP * .025; float w = n(p + vec2(t * .12, t * .05)) * .6 + n(p * 2.7 - vec2(t * .08, t * .17)) * .4;
        vec3 c = mix(day, dark, night) * (.82 + .36 * w);
        float sp = pow(max(0., n(p * 7. + t * .5) - .58) / .42, 5.) * (.45 + .9 * night);
        gl_FragColor = vec4(c + sp * vec3(.85, .92, 1.), .86); }`});we.sea.forEach(x=>{let b=x.map(G=>new EA(G[0],G[1]));Fn.isClockWise(b)&&b.reverse();let R=Fn.triangulateShape(b,[]),B=[];R.forEach(G=>G.forEach(W=>B.push(wt(b[W].x),1.2,bt(b[W].y))));let k=new Bt;k.setAttribute("position",new QA(B,3)),M.add(new ct(k,RA))});let NA=new Rt;M.add(NA);function ZA(x){NA.clear(),we.signs.forEach(([b,R,B])=>{if(B<13||Math.hypot(b-1120,R-1500)<190||Math.hypot(b-1830,R-592)<130)return;let k=gl(96,96,AA=>{AA.save(),AA.beginPath(),AA.arc(48,48,44,0,Math.PI*2),AA.clip(),AA.drawImage(x,b-B*1.08,R-B*1.08,B*2.16,B*2.16,0,0,96,96),AA.restore(),AA.lineWidth=5,AA.strokeStyle="rgba(255,255,255,.95)",AA.beginPath(),AA.arc(48,48,44,0,Math.PI*2),AA.stroke()}),G=new gs(new wi({map:k,transparent:!0})),W=H(b,R),$=Ae(B*2.1,30,60);G.scale.set($,$,1),G.position.set(wt(b),W+22+$*.5,bt(R)),G.userData.size=$,G.userData.base=W,NA.add(G);let J=new ct(new Te(.9,.9,22,5).translate(0,11,0),y);J.position.set(wt(b),W,bt(R)),NA.add(J)})}A.map&&new xr().load(A.map,x=>{m.image=x.image,m.anisotropy=t.capabilities.getMaxAnisotropy(),m.needsUpdate=!0,p.map=p.emissiveMap=m,P.map=P.emissiveMap=m,p.needsUpdate=P.needsUpdate=!0,ZA(x.image),zt(),le=3});let TA=new Rt,jA=new Rt,Lt=new Rt,JA=new Rt,yt=new Rt,vt=new Rt;f.add(TA,jA,Lt,JA,yt,vt);let nt=[],Nt=new Map,kt=[],ge="",WA={pois:[],friends:[],you:null,best:{},live:[]},_e=null,Ht=!1,xe=!0,De=new Me({visible:!1}),ye={},z=(x,b)=>ye[x]||(ye[x]=b()),Ne=(x,b=.8)=>new un({color:Jt(x),roughness:b,metalness:.05}),_t=(x,b,R,B,k=0,G=0,W=0)=>{let $=new ct(new We(x,b,R),B);return $.position.set(k,G+b/2,W),$.castShadow=$.receiveShadow=!0,$};function Ut(x){let b=new Rt,R=x.id==="S1"?1.02:.8;b.scale.setScalar(R);let B=z("stD",()=>Ne("#3a3650",.6)),k=z("stM",()=>new un({color:9475752,roughness:.35,metalness:.75})),G=z("stP",()=>new un({color:14694810,roughness:.5,emissive:14694810,emissiveIntensity:0}));b.add(_t(236,14,124,B,0,0,0)),b.add(_t(244,3,132,G,0,14,0)),b.add(_t(236,100,12,B,0,17,-56));let W=z("stL",()=>new Me({color:16727967,toneMapped:!1}));[30,58,86].forEach(cA=>b.add(_t(220,2.2,1,W,0,cA,-62.6))),b.add(_t(252,2.5,1,W,0,128,-68.6)),b.add(_t(252,2.5,1,W,0,128,68.6)),[-110,110].forEach(cA=>[-56,56].forEach(DA=>b.add(_t(5,124,5,k,cA,0,DA)))),b.add(_t(250,7,136,k,0,124,0));for(let cA=-5;cA<=5;cA++)b.add(_t(2.2,2.2,132,k,cA*22,121,0));let $=document.createElement("canvas");$.width=512,$.height=200;let J=new Ei($);J.colorSpace=ue;let AA=new Me({map:J,toneMapped:!1}),aA=new ct(new ti(160,64),AA);aA.position.set(0,66,-49.5),b.add(aA),[-140,140].forEach(cA=>{b.add(_t(24,92,24,B,cA,0,-30));let DA=new ct(new ti(20,76),AA);DA.position.set(cA,48,-17.8),b.add(DA)});let Q=new Rt;Q.position.set(0,134,-44),b.add(Q);let uA=z("beamT",m_);["#ff3f9f","#ffd34a","#0AF70A","#6ad7ff","#0AF70A","#ff3f9f"].forEach((cA,DA)=>{let kA=new Me({map:uA,color:Jt(cA),transparent:!0,opacity:0,blending:Ii,depthWrite:!1,side:ie,toneMapped:!1}),qA=new ct(new Te(22,1.5,760,16,1,!0).translate(0,380,0),kA),FA=new Rt;FA.position.x=-100+DA*40,FA.add(qA),FA.userData.ph=DA*1.1,Q.add(FA)}),b.rotation.y=Math.atan2(wt(1120)-wt(x.x)||1e-4,bt(900)-bt(x.y));{let cA=b.rotation.y,DA=160*R,kA=72*R,qA=Math.cos(cA),FA=Math.sin(cA);g([[DA,kA],[-DA,kA],[-DA,-kA],[DA,-kA]].map(([it,Tt])=>[x.x+it*qA+Tt*FA,x.y-it*FA+Tt*qA]),131*R)}return{g:b,screen:{cv:$,tex:J,act:void 0,t0:0},beams:Q}}function PA(){TA.clear(),nt.length=0,Nt.clear(),kt.length=0,u.length=0,WA.pois.forEach(x=>{let b=new Rt;b.position.set(wt(x.x),0,bt(x.y)),TA.add(b);let R=null;x.k==="stage"&&(R=Ut(x),b.add(R.g),R.g.traverse(J=>{J.isMesh&&(J.userData.id=x.id,nt.push(J))}));let B=x.k==="stage"?150:30,k=x.k==="stage"?160:60,G=new ct(new Te(B,B,k,10).translate(0,k/2,0),De);G.userData.id=x.id,b.add(G),nt.push(G);let W=ml(x.k==="stage"&&x.sh||x.n,x.k==="stage"?{size:28,ring:"#0AF70A"}:{size:22});W.position.set(wt(x.x),x.k==="stage"?x.id==="S1"?170:135:82,bt(x.y)),W.visible=x.k==="stage",W.userData.id=x.id,TA.add(W),x.k==="stage"&&nt.push(W);let $={p:x,m:R,lab:W,g:b};Nt.set(x.id,$),x.k==="stage"&&kt.push($)}),f_.forEach(x=>{let b=new Rt;b.position.set(wt(x.x),0,bt(x.y)),TA.add(b);let R=x.k==="zone"?110:70,B=new ct(new Te(R,R,50,12).translate(0,25,0),De);B.userData.id=x.id,b.add(B),nt.push(B);let k=ml(x.n,{size:22});k.position.set(wt(x.x),90,bt(x.y)),k.visible=!1,k.userData.id=x.id,TA.add(k),Nt.set(x.id,{p:x,m:null,lab:k,g:b})}),gn.forEach(x=>nt.push(x.head)),OA.forEach(x=>{nt.push(x.lab)}),UA(),zt()}function Zt(x,b){let R=x.m.screen,B=x.p.act||"",k=!!B;if(R.act===B&&!(k&&b-R.t0>90))return;R.t0=b;let G=R.cv.getContext("2d"),W=R.cv.width,$=R.cv.height,J=b*8e-5%1,AA=G.createLinearGradient(0,0,W,$);if(AA.addColorStop(0,`hsl(${J*360|0},90%,${k?52:16}%)`),AA.addColorStop(1,`hsl(${(J*360+140)%360|0},90%,${k?40:10}%)`),G.fillStyle=AA,G.fillRect(0,0,W,$),k){for(let aA=0;aA<9;aA++)G.fillStyle=`rgba(255,255,255,${.05+.05*Math.sin(b*.004+aA)})`,G.fillRect(0,(aA*23+b*.05)%$,W,3);G.fillStyle="rgba(0,0,0,.4)",G.fillRect(0,$*.62,W,$*.38),G.fillStyle="#fff",G.font="800 54px Geist, system-ui, sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillText(B.toUpperCase().slice(0,18),W/2,$*.81)}R.tex.needsUpdate=!0,R.act=B}let YA=p_(),KA=[],D=["#fff1d6","#fff1d6","#fff1d6","#fff1d6","#ffe9c2","#ffd34a","#ff4fa8","#6ad7ff","#3dff6e","#fff1d6"].map(Jt);function v(x){jA.clear(),nA.clear(),jA.add(nA),KA.length=0;let b=x.reduce((k,G)=>k+G.r*G.r,0)||1,R=7,B=()=>(R=R*16807%2147483647)/2147483647;x.forEach(k=>{let G=Math.round(u_*k.r*k.r/b),W=[],$=0;for(;W.length<G&&$++<G*8;){let FA=B()*Math.PI*2,it=k.r*Math.sqrt(B()),Tt=k.x+Math.cos(FA)*it,rn=k.y+Math.sin(FA)*it;Rs(Tt,rn)&&W.push([it,wt(Tt),bt(rn)])}W.sort((FA,it)=>FA[0]-it[0]);let J=W.length,AA=new Float32Array(J*3),aA=new Float32Array(J*3),Q=new Float32Array(J*3),uA=Jt("#3a2f4a");W.forEach((FA,it)=>{AA.set([FA[1],2.5+B()*3,FA[2]],it*3);let Tt=D[B()*D.length|0];aA.set([Tt.r,Tt.g,Tt.b],it*3),Q.set([uA.r,uA.g,uA.b],it*3)});let cA=new Bt;cA.setAttribute("position",new ve(AA,3)),cA.setAttribute("color",new ve(aA.slice(),3));let DA=new Si({size:6.5,map:YA,vertexColors:!0,transparent:!0,depthWrite:!1,alphaTest:.02,sizeAttenuation:!0}),kA=new _s(cA,DA);kA.frustumCulled=!1,cA.setDrawRange(0,0),jA.add(kA);let qA=MA(W.map(FA=>[FA[1],FA[2]]),520);KA.push({z:k,pts:kA,n:J,cn:aA,cd:Q,shown:0,want:0,night:null,ppl:qA})})}let q=7.2,mA=["#f4f1ea","#1d1d24","#ff4fa8","#ffd34a","#3d7bff","#2ee06f","#ff5a3c","#9b5cff","#ffffff","#20b2aa","#f08a24"].map(Jt),lA=new Te(.95,.62,q*.78,6,1).translate(0,q*.39,0),yA=new Ms(.86,0).translate(0,q*.78+.86,0),SA={value:0},iA=x=>(x.onBeforeCompile=b=>{b.uniforms.uT=SA,b.vertexShader=`uniform float uT;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
 transformed.y += max(0., sin(uT * 6.5 + ph)) * .7;
#endif`)},x),rA=iA(new jt({color:16777215})),vA=iA(new jt({color:15251604})),N=new jt({color:16777215}),oA=new jt({color:15251604}),nA=new Rt;jA.add(nA);function MA(x,b){let R=Math.min(b,x.length),B=new Qe(lA,rA,R),k=new Qe(yA,vA,R),G=new mt,W=new de,$=new L(0,1,0),J=3,AA=()=>(J=J*16807%2147483647)/2147483647;for(let aA=0;aA<R;aA++){let[Q,uA]=x[aA],cA=.9+AA()*.2;G.compose(new L(Q,0,uA),W.setFromAxisAngle($,AA()*6.28),new L(cA,cA,cA)),B.setMatrixAt(aA,G),k.setMatrixAt(aA,G),B.setColorAt(aA,mA[AA()*mA.length|0])}return B.count=k.count=0,B.frustumCulled=k.frustumCulled=!1,nA.add(B,k),{b:B,h:k,n:R}}let pA=new Qe(lA,N,1400),xA=new Qe(yA,oA,1400);pA.count=xA.count=0,pA.frustumCulled=xA.frustumCulled=!1,Lt.add(pA,xA);let OA=new Map,st=[],gA=(x,b)=>{let R=Dt.s,B=Ae(x/R|0,0,Dt.w-1),k=Ae(b/R|0,0,Dt.h-1);for(let G=0;G<40;G++){let W=null,$=1e9;for(let J=-G;J<=G;J++)for(let AA=-G;AA<=G;AA++){if(Math.max(Math.abs(AA),Math.abs(J))!==G)continue;let aA=B+AA,Q=k+J;if(aA>=0&&Q>=0&&aA<Dt.w&&Q<Dt.h&&Dt.cell[Q*Dt.w+aA]===1){let uA=AA*AA+J*J;uA<$&&($=uA,W=[(aA+.5)*R,(Q+.5)*R])}}if(W)return W}return[x,b]};function XA(x){let b=OA.get(x.id);if(b)return b;let R=gA(x.x,x.y),B=R[0]-x.x,k=R[1]-x.y,G=Math.hypot(B,k)||1;B/=G,k/=G;let W=[],$=R[0],J=R[1],AA=Math.atan2(k,B);for(let Q=0;Q<44;Q++){let uA=!1;for(let cA of Q?[0,.45,-.45,.9,-.9,1.35,-1.35]:[0,.5,-.5,1,-1,1.6,-1.6,2.1,-2.1,2.6,-2.6,3.14]){let DA=AA+cA,kA=$+Math.cos(DA)*2.9,qA=J+Math.sin(DA)*2.9;if(Rs(kA,qA)){AA=DA,$=kA,J=qA,uA=!0;break}}if(!uA)break;W.push([$,J,Math.atan2(-Math.cos(AA),-Math.sin(AA))])}let aA=ml("\u2026",{size:22});return aA.position.set(wt(x.x),H(x.x,x.y)+15,bt(x.y)),aA.userData.id=x.id,aA.visible=!1,Lt.add(aA),nt.push(aA),b={c:x,slots:W,lab:aA,txt:"",live:!1},OA.set(x.id,b),b}function at(x,b){let R=`${b} min`;if(x.txt===R)return;x.txt=R;let B=b<8?"#0AF70A":b<15?"#FFD60A":"#FF3B3B",k=b<15?"#06200c":"#ffffff",G=ml(R,{size:22,bg:B,fg:k});x.lab.material.map.dispose(),x.lab.material.map=G.material.map,x.lab.userData.px=G.userData.px,x.lab.material.needsUpdate=!0,UA()}let CA="",pt=null;function Kt(){pt&&(Lt.remove(pt),pt.geometry.dispose(),pt=null);let x=[],b=[];if(OA.forEach(W=>{if(!W.live)return;let $=Math.min(W.slots.length,Math.round(Ae(W.hi,0,40)*1.4));if($<2)return;let J=Jt(W.hi<8?"#0AF70A":W.hi<15?"#FFD60A":"#FF3B3B");for(let AA=0;AA<$-1;AA++){let[aA,Q]=W.slots[AA],[uA,cA]=W.slots[AA+1],DA=uA-aA,kA=cA-Q,qA=Math.hypot(DA,kA)||1,FA=-kA/qA*1.7,it=DA/qA*1.7,Tt=[[aA+FA,Q+it],[aA-FA,Q-it],[uA+FA,cA+it],[uA-FA,cA-it]];for(let rn of[0,1,2,1,3,2])x.push(wt(Tt[rn][0]),.9,bt(Tt[rn][1])),b.push(J.r,J.g,J.b)}}),x.length){let W=new Bt;W.setAttribute("position",new QA(x,3)),W.setAttribute("color",new QA(b,3)),pt=new ct(W,new Me({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1,side:ie,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1})),pt.renderOrder=4,Lt.add(pt)}let R=new mt,B=new de,k=new L(0,1,0),G=0;OA.forEach(W=>{if(!W.live)return;let $=Math.min(W.slots.length,Math.round(Ae(W.hi,0,40)*1.4));for(let J=0;J<$&&G<1400;J++,G++){let[AA,aA,Q]=W.slots[J],uA=(J*7+W.c.x)%11,cA=.92+uA%3*.06;R.compose(new L(wt(AA),0,bt(aA)),B.setFromAxisAngle(k,Q+(uA%5-2)*.15),new L(cA,cA,cA)),pA.setMatrixAt(G,R),xA.setMatrixAt(G,R),pA.setColorAt(G,mA[uA])}}),pA.count=xA.count=G,pA.instanceMatrix.needsUpdate=xA.instanceMatrix.needsUpdate=!0,pA.instanceColor&&(pA.instanceColor.needsUpdate=!0)}function mn(x,b){if(st[x])return st[x];let R=b.r*.8,B=new Me({color:16722490,transparent:!0,opacity:.12,depthWrite:!1,side:ie,toneMapped:!1}),k=new bi(new gr(new Ue(R,22,9,0,Math.PI*2,0,Math.PI/2)),new Ai({color:16730709,transparent:!0,opacity:.32,toneMapped:!1})),G=new ct(new Di(R-3,R+3,72),new Me({color:16722490,transparent:!0,opacity:.75,side:ie,toneMapped:!1,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.position.y=2;let W=new Rt;return W.add(new ct(new Ue(R,44,18,0,Math.PI*2,0,Math.PI/2),B),k,G),W.position.set(wt(b.x),0,bt(b.y)),W.visible=!1,JA.add(W),st[x]={g:W,fillM:B,wire:k,ring:G,on:0}}function kr(){if(!_e)return;(!KA.length||KA.length!==_e.zones.length)&&(v(_e.zones),zt()),_e.zones.forEach((R,B)=>{let k=KA[B];k&&(k.want=Math.round(k.n*Ae(R.o,0,1))),mn(B,R).on=R.sig<.32?1:0});let x=new Set;(_e.cols||[]).forEach(R=>{let B=XA(R);B.hi=R.hi,at(B,R.hi),x.add(R.id)}),OA.forEach((R,B)=>{R.live=x.has(B)});let b=[...OA.values()].map(R=>R.live?R.hi:"-").join(",");b!==CA&&(CA=b,Kt()),le=3}let gn=new Map;function Vr(x,b){let R=gn.get(x);if(R)return R;let B=x==="f:you",k=B?64:52,G=new un({color:Jt(b||"#ff4fa8"),emissive:Jt(b||"#ff4fa8"),emissiveIntensity:.45,roughness:.4}),W=new ct(new Ue(B?15:11,20,14),G);W.position.y=k,W.castShadow=!0;let $=new ct(new Te(1.6,1.6,k,8).translate(0,k/2,0),new Me({color:16777215,transparent:!0,opacity:.85})),J=new Rt;if(J.add(W,$),B){let AA=new ct(new Di(16,22,40),new Me({color:Jt(b||"#0AF70A"),transparent:!0,opacity:.9,side:ie,toneMapped:!1,depthWrite:!1}));AA.rotation.x=-Math.PI/2,AA.position.y=1.4,J.add(AA),J.userData.ring=AA}return W.userData.id=x,nt.push(W),yt.add(J),R={g:J,m:G,head:W},gn.set(x,R),R}function tn(){let x=new Set;(WA.friends||[]).forEach(b=>{let R=Vr("f:"+b.id,b.c);R.g.position.set(wt(b.x),H(b.x,b.y),bt(b.y)),R.m.color.set(b.c||"#ff4fa8"),R.m.emissive.set(b.c||"#ff4fa8"),x.add("f:"+b.id)}),WA.you&&(Vr("f:you",WA.you.c||"#0AF70A").g.position.set(wt(WA.you.x),H(WA.you.x,WA.you.y),bt(WA.you.y)),x.add("f:you")),gn.forEach((b,R)=>{b.g.visible=x.has(R)&&!(_A&&R==="f:you")})}let xt=new pl(o,a);xt.enableDamping=!0,xt.dampingFactor=.08,xt.screenSpacePanning=!1,xt.minDistance=60,xt.maxDistance=6e3,xt.maxPolarAngle=1.47,xt.target.copy(Ui),xt.enabled=r,xt.rotateSpeed=.6,xt.zoomSpeed=.9;let oe=1,He=1,Cs=0,Is=0,le=3,Fi=!1,fi=!0,qt=null,$t=null,Bs=!1,_n=!1,Vn=()=>{let x=oe/He,b=Math.tan(ui.degToRad(o.fov/2));return Math.max(be*.72/b,me*.5/(b*x))},en=new si,Wr=(x,b,R,B)=>(en.set(B,R,b),new L().setFromSpherical(en).add(x));function di(x,b,R,B,k,G){$t={t0:performance.now(),ms:e?1:k,fp:o.position.clone(),ft:xt.target.clone(),tp:Wr(x,b,R,B),tt:x.clone(),done:G},ee()}function w(x,b,R,B){$t={t0:performance.now(),ms:e?1:R,fp:o.position.clone(),ft:xt.target.clone(),tp:x.clone(),tt:b.clone(),done:B},ee()}let O=()=>{let x=o.position.clone().sub(xt.target);return Math.atan2(x.x,x.z)},j={az:-.16,po:.94};function Y(){o.aspect=oe/He,o.setViewOffset(oe,He,-Cs*oe/2,-(Is*He/2+i*.5),oe,He),o.updateProjectionMatrix()}let X=!0;function wA(){let x=a.parentElement?a.parentElement.getBoundingClientRect():{width:300,height:200},b=oe,R=He;if(oe=Math.max(1,x.width|0),He=Math.max(1,x.height|0),t.setSize(oe,He,!1),Y(),UA(),le=3,X&&!qt&&(oe!==b||He!==R)){let B=Vn()*.7,k=o.position.clone().sub(xt.target).setLength(B);$t?$t.tp.copy($t.tt).add($t.tp.clone().sub($t.tt).setLength(B)):o.position.copy(xt.target).add(k)}}function UA(){let x=2*Math.tan(ui.degToRad(o.fov/2))/Math.max(1,He)*Ae(oe/900,.62,1);TA.children.forEach(b=>{b.isSprite&&b.scale.set(b.userData.px[0]*x,b.userData.px[1]*x,1)}),Lt.children.forEach(b=>{b.isSprite&&b.scale.set(b.userData.px[0]*x,b.userData.px[1]*x,1)})}let bA=new ResizeObserver(wA),IA=new IntersectionObserver(x=>{fi=x.some(b=>b.isIntersecting),fi&&ee()},{threshold:0}),HA=document.createElement("div");HA.setAttribute("role","group"),HA.setAttribute("aria-label","Mergi pe alei"),HA.style.cssText="position:absolute;right:12px;top:50%;transform:translateY(-50%);display:none;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px);gap:4px;z-index:5;pointer-events:auto";let VA={f:0,b:0,l:0,r:0};[["f","\u2191",2],["l","\u21B6",4],["r","\u21B7",6],["b","\u2193",8]].forEach(([x,b,R])=>{let B=document.createElement("button");B.type="button",B.textContent=b,B.setAttribute("aria-label",{f:"\xCEnainte",b:"\xCEnapoi",l:"\xCEntoarce-te la st\xE2nga",r:"\xCEntoarce-te la dreapta"}[x]),B.style.cssText=`grid-column:${(R-1)%3+1};grid-row:${Math.floor((R-1)/3)+1};width:42px;height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(10,10,28,.78);color:#fff;font:700 20px system-ui;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent`;let k=W=>{W.preventDefault(),VA[x]=1,_A&&_A.auto&&(_A.auto=null,Pn()),ee()},G=()=>{VA[x]=0};B.addEventListener("pointerdown",k),B.addEventListener("pointerup",G),B.addEventListener("pointerleave",G),B.addEventListener("pointercancel",G),HA.appendChild(B)});let dt={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},GA=()=>{let x=document.activeElement;return x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable)},ft=(x,b)=>{if(x.key==="Shift"&&(VA.run=b),!_A||!nn||!fi||GA())return;let R=dt[x.code];R&&(VA[R]=b,b&&(x.preventDefault(),_A.auto&&(_A.auto=null,Pn()),ee()))};addEventListener("keydown",x=>ft(x,1)),addEventListener("keyup",x=>ft(x,0));function Ot(x){_n=!!x,HA.style.display=_n&&nn?"grid":"none",_n||(VA.f=VA.b=VA.l=VA.r=0)}function It(x){x&&(a.parentElement!==x&&x.appendChild(a),HA.parentElement!==x&&(getComputedStyle(x).position==="static"&&(x.style.position="relative"),x.appendChild(HA)),bA.disconnect(),bA.observe(x),IA.disconnect(),IA.observe(a),wA())}It(n);let St=A.night===!1?17:23,te=!1,BA=1;function zt(){let x=d_(St);BA=x.night,c.color.copy(x.hemiS),c.groundColor.copy(x.hemiG),c.intensity=x.hemi,h.intensity=x.sun,h.color.copy(x.sunC);let b=ui.degToRad(x.az),R=ui.degToRad(Math.max(x.el,5));h.position.set(Math.sin(b)*Math.cos(R)*3200,Math.sin(R)*3200,-Math.cos(b)*Math.cos(R)*3200);let B=!xe,k=Jt("#62d8ff");_A&&(x.tint.lerp(Jt("#ffffff"),.5),c.intensity*=1.45,x.glow+=.08),p.color.copy(B?k.clone().lerp(x.tint,.3):x.tint),P.color.copy(B?Jt("#7fe6ff"):x.tint.clone().lerp(Jt("#ffffff"),.45));let G=B?null:m.image?m:null;P.map!==G&&(P.map=G,P.emissiveMap=G,P.needsUpdate=!0);let W=B?.35:x.glow;p.emissive.setRGB(W*.55,W*.5,W*.78),B?P.emissive.setRGB(.05,.22,.3):P.emissive.setRGB(W*.45,W*.42,W*.62),eA.color.set(B?8382975:16777215),eA.emissive.setRGB(B?.05:.025*BA,B?.2:.06*BA,B?.28:.03*BA),RA.uniforms.night.value=BA,t.shadowMap.needsUpdate=!0,sA.opacity=B?0:Ae(BA*1.1,0,1),sA.size=_A?2.4:5.5,sA.map||(sA.map=YA,sA.needsUpdate=!0),[rA,N].forEach($=>$.emissive.setScalar(.14*BA)),u.forEach($=>{$.intensity=BA*2.2}),ye.stP&&(ye.stP.emissiveIntensity=BA*.9),KA.forEach($=>{let J=BA>.35;if($.night===J)return;$.night=J;let AA=$.pts.geometry.attributes.color,aA=$.pts.material;AA.array.set(J?$.cn:$.cd),AA.needsUpdate=!0,aA.blending=J?Ii:li,aA.size=J?9.5:6,aA.opacity=J?1:.85,aA.needsUpdate=!0}),le=3}let lt=new ct(new Di(40,47,56),new Me({color:16777215,transparent:!0,opacity:.95,side:ie,depthWrite:!1,toneMapped:!1}));lt.rotation.x=-Math.PI/2,lt.position.y=2.5,lt.visible=!1,f.add(lt);let ce=null;function Vt(x){if(!x)return null;if(x.startsWith("f:")){let R=x==="f:you"?WA.you:(WA.friends||[]).find(B=>"f:"+B.id===x);return R?{id:x,x:R.x,y:R.y,k:"f",n:R.n}:null}let b=Nt.get(x);return b?b.p:null}let Wn=new Map,xn=x=>{if(!WA.you||!x)return 0;let b=x.id+"@"+Math.round(WA.you.x)+","+Math.round(WA.you.y);if(Wn.has(b))return Wn.get(b);let R=nh(x),B=Bf(WA.you.x,WA.you.y,R.x,R.y),k=0;if(B)for(let W=1;W<B.length;W++)k+=Math.hypot(B[W][0]-B[W-1][0],B[W][1]-B[W-1][1]);else k=Math.hypot(x.x-WA.you.x,x.y-WA.you.y)*1.3;let G=Math.max(1,Math.round(k/s));return Wn.set(b,G),G};function Tn(x){let b=Vt(x);return!b||b.k==="f"?null:Object.assign({street:_n,kind:b.k},b.inf||{},{street:_n,min:xn(b)})}function ot(){if(A.onSelect)try{A.onSelect(ce,Tn(ce))}catch{}}function Ft(x){ce=x||null,ee(),Nt.forEach(R=>{R.p.k!=="stage"&&(R.lab.visible=R.p.id===ce)});let b=Vt(ce);b?(lt.visible=!0,lt.position.set(wt(b.x),(b.k==="stage"||b.k==="zone"?0:H(b.x,b.y))+2.5,bt(b.y)),lt.scale.setScalar(b.k==="stage"?3.4:b.k==="zone"?2.6:b.k==="xstage"?2:b.k==="f"?.8:1.2)):lt.visible=!1,ot()}function ze(x){xe=x!=="holo",S.visible=!xe,_.material.color.set(xe?718602:5560063),zt()}let Mt=new Rt,Et={};{let x=new jt({color:718602}),b=new jt({color:2831958}),R=new jt({color:15713180}),B=new jt({color:15921906}),k=new jt({color:1842212}),G=(uA,cA,DA,kA,qA,FA)=>{let it=new ct(cA,DA);return it.position.set(kA,qA,FA),it.castShadow=!0,uA.add(it),it},W=new Rt;Mt.add(W);let $=uA=>{let cA=new Rt;return cA.position.set(uA*.5,3.55,0),W.add(cA),G(cA,new Ti(.42,2.5,3,8),b,0,-1.65,0),G(cA,new We(.6,.4,1.05),B,0,-3.35,.18),cA},J=uA=>{let cA=new Rt;return cA.position.set(uA*1.12,5.75,0),W.add(cA),G(cA,new Ti(.3,1.7,3,8),x,0,-1,0),G(cA,new Ue(.3,10,8),R,0,-2.15,0),cA};Et.legL=$(-1),Et.legR=$(1),Et.armL=J(-1),Et.armR=J(1);let AA=G(W,new Ti(.92,1.55,4,12),x,0,4.85,0);AA.scale.z=.68,G(W,new Te(.28,.32,.4,10),R,0,6.25,0),G(W,new Ue(.76,18,14),R,0,6.95,0);let aA=G(W,new Ue(.8,18,10,0,Math.PI*2,0,Math.PI/2),k,0,7,-.05);aA.rotation.x=-.25,G(W,new Te(.84,.84,.32,18),x,0,7.48,0),G(W,new We(1.25,.07,.75),x,0,7.36,.72),G(W,new We(1.3,1.5,.55),k,0,5,-.82);let Q=new ct(new lr(1.7,20),new Me({color:0,transparent:!0,opacity:.35,depthWrite:!1}));Q.rotation.x=-Math.PI/2,Q.position.y=.25,Mt.add(Q),Et.body=W,Et.shirt=x,Mt.visible=!1,vt.add(Mt)}let _A=null,nn=r,_l=32;function xl(x,b,R){let B=gA(x,b);Pn(),_A={x:wt(B[0]),z:bt(B[1]),yaw:R,camYaw:0,camPitch:.2,camDist:30,auto:null,phase:0,spd:0,cam:null};let k=WA.you&&WA.you.c||"#0AF70A";Et.shirt.color.set(k),Mt.visible=!0,qt=null,$t=null,X=!1,xt.enabled=!1,Ot(!0),tn(),o.near=1.5,o.updateProjectionMatrix(),zt()}function yl(){_A&&(_A=null,Mt.visible=!1,xt.enabled=nn,Ot(!1),tn(),o.near=4,o.updateProjectionMatrix(),zt())}let rh=()=>[_A.x+me/2,_A.z+be/2];function Xr(x,b){if(!_A)return!1;let R,B=null;if(typeof x=="string"){let J=Vt(x);if(!J)return!1;let AA=nh(J);R=AA.door?[AA.x,AA.y]:gA(J.x,J.y),B=[J.x,J.y]}else R=gA(x[0],x[1]);let[k,G]=rh(),W=ah({x:k,y:G},{x:R[0],y:R[1]}),$=W.getLength();return $<3?(B&&(_A.yaw=Math.atan2(B[0]-k,B[1]-G)),b&&b(),!0):(_A.auto={c:W,len:$,s:0,face:B,after:b},oh(W),A.onMode&&A.onMode("walk"),ee(),!0)}function Nf(x,b){let R=B=>{if(B>=x.length){b&&b();return}Xr(x[B],()=>setTimeout(()=>{_A&&R(B+1)},500))};R(0)}let sn=null,Hf=g_();function Uf(x,b,R,B){let{w:k,s:G,cell:W}=Dt,$=x/G|0,J=b/G|0,AA=R/G|0,aA=B/G|0,Q=Math.abs(AA-$),uA=-Math.abs(aA-J),cA=$<AA?1:-1,DA=J<aA?1:-1,kA=Q+uA;for(let qA=0;qA<4e3;qA++){if(!W[J*k+$])return!1;if($===AA&&J===aA)return!0;let FA=2*kA,it=FA>=uA,Tt=FA<=Q;if(it&&Tt&&(!W[J*k+$+cA]||!W[(J+DA)*k+$]))return!1;it&&(kA+=uA,$+=cA),Tt&&(kA+=Q,J+=DA)}return!1}let Xn=(x,b)=>new L(wt(x),3,bt(b));function ah(x,b){let R=Bf(x.x,x.y,b.x,b.y);if(!R||R.length<2)return new On(Xn(x.x,x.y),Xn(b.x,b.y));let B=[R[0]],k=0;for(;k<R.length-1;){let $=k+1;for(;$+1<R.length&&Uf(R[k][0],R[k][1],R[$+1][0],R[$+1][1]);)$++;B.push(R[$]),k=$}let G=$=>{let J=new ur,AA=Xn(B[0][0],B[0][1]);for(let aA=1;aA<B.length;aA++){let Q=Xn(B[aA][0],B[aA][1]);if($&&aA<B.length-1){let uA=Xn(B[aA-1][0],B[aA-1][1]),cA=Xn(B[aA+1][0],B[aA+1][1]),DA=Math.min(14,uA.distanceTo(Q)/2.5,Q.distanceTo(cA)/2.5),kA=Q.clone().add(uA.clone().sub(Q).setLength(DA)),qA=Q.clone().add(cA.clone().sub(Q).setLength(DA));AA.distanceTo(kA)>.5&&J.add(new On(AA,kA)),J.add(new ys(kA,Q,qA)),AA=qA}else AA.distanceTo(Q)>.5&&J.add(new On(AA,Q)),AA=Q}return J.curves.length||J.add(new On(Xn(B[0][0],B[0][1]),Xn(B[0][0]+1,B[0][1]))),J},W=G(!0);for(let $=0;$<=80;$++){let J=W.getPointAt($/80);if(!Rs(J.x+me/2,J.z+be/2)){W=G(!1);break}}return W}function Pn(){sn&&(vt.remove(sn),sn.geometry.dispose(),sn=null)}function oh(x){Pn();let b=Math.max(24,Math.ceil(x.getLength()/6)),R=[],B=[],k=[],G=0,W=null;for(let J=0;J<=b;J++){let AA=J/b,aA=x.getPointAt(AA),Q=x.getTangentAt(AA);Q.y=0,Q.normalize(),W&&(G+=aA.distanceTo(W)),W=aA;let uA=-Q.z*7,cA=Q.x*7;if(R.push(aA.x+uA,3.2,aA.z+cA,aA.x-uA,3.2,aA.z-cA),B.push(0,G/16,1,G/16),J<b){let DA=J*2;k.push(DA,DA+1,DA+2,DA+1,DA+3,DA+2)}}let $=new Bt;$.setAttribute("position",new QA(R,3)),$.setAttribute("uv",new QA(B,2)),$.setIndex(k),sn=new ct($,new Me({map:Hf,transparent:!0,depthWrite:!1,toneMapped:!1,side:ie,polygonOffset:!0,polygonOffsetFactor:-2})),sn.renderOrder=5,vt.add(sn)}let Yr=new Sr,qr=new EA,Yn=null,vl=0,Of=x=>{for(;x;){if(!x.visible)return!1;x=x.parent}return!0},lh=x=>{let b=a.getBoundingClientRect();qr.set((x.clientX-b.left)/b.width*2-1,-((x.clientY-b.top)/b.height)*2+1),Yr.setFromCamera(qr,o);let R=Yr.intersectObjects(nt,!1).find(B=>Of(B.object));return R?R.object.userData.id:null},Zr=null,Ff=x=>{let b=a.getBoundingClientRect();qr.set((x.clientX-b.left)/b.width*2-1,-((x.clientY-b.top)/b.height)*2+1),Yr.setFromCamera(qr,o);let R=new L;return Yr.ray.intersectPlane(new Ce(new L(0,1,0),0),R)?[R.x+me/2,R.z+be/2]:null};a.addEventListener("pointerdown",x=>{if(Yn=[x.clientX,x.clientY],Zr=[x.clientX,x.clientY],!Bs&&(Bs=!0,A.onTouch))try{A.onTouch()}catch{}ee()}),a.addEventListener("pointermove",x=>{if(!_A||!Yn||!nn)return;let b=x.clientX-Zr[0],R=x.clientY-Zr[1];Zr=[x.clientX,x.clientY],_A.camYaw-=b*.006,_A.camPitch=Ae(_A.camPitch+R*.004,.06,1.15),ee()}),a.addEventListener("pointerup",x=>{if(!Yn||!nn){Yn=null;return}let b=Math.hypot(x.clientX-Yn[0],x.clientY-Yn[1]);if(Yn=null,b>6||!_A&&!xt.enabled)return;let R=performance.now(),B=lh(x);if(!B&&R-vl<320){vl=0,Ft(null),pi.aerial();return}if(vl=R,_A){if(B&&!B.startsWith("f:")){Ft(B),Xr(B,()=>ot());return}let k=Ff(x);k&&k[0]>0&&k[1]>0&&k[0]<me&&k[1]<be&&Xr(k);return}B&&(Ft(B),pi.fly(B))}),a.addEventListener("wheel",x=>{_A&&(_A.camDist=Ae(_A.camDist*(1+x.deltaY*.0012),14,110),x.preventDefault(),ee())},{passive:!1});let ch=0;a.addEventListener("pointermove",x=>{if(!xt.enabled||x.pointerType!=="mouse"||Yn)return;let b=performance.now();b-ch<90||(ch=b,a.style.cursor=lh(x)?"pointer":"grab")}),xt.addEventListener("start",()=>{qt=null,$t=null,X=!1,A.onMode&&!_n&&A.onMode("manual"),ee()}),xt.addEventListener("change",()=>{le=2}),a.addEventListener("wheel",()=>ee(),{passive:!0});function ee(){Fi=!1,le=Math.max(le,2)}let hh=performance.now(),x_=new L,y_=new L(0,1,0),v_=new L(0,95,0),M_=new L(0,22,0);t.setAnimationLoop(x=>{let b=Math.min(.05,(x-hh)/1e3);if(hh=x,Fi||!fi||!a.isConnected)return;let R=!1;if($t){let Q=Ae((x-$t.t0)/$t.ms,0,1),uA=c_(Q);if(o.position.lerpVectors($t.fp,$t.tp,uA),xt.target.lerpVectors($t.ft,$t.tt,uA),R=!0,Q>=1){let cA=$t.done;$t=null,cA&&cA()}}else if(qt){let Q=o.position.clone().sub(xt.target),uA=1-Math.exp(-b*1.8);en.setFromVector3(Q),en.theta+=qt.spd*.22*b,en.phi=Gr(en.phi,qt.po,uA),en.radius=Gr(en.radius,Vn()*qt.d,uA),xt.target.lerp(Ui,uA),o.position.copy(new L().setFromSpherical(en).add(xt.target)),R=!0}if(_A){let Q=_A.x,uA=_A.z;if(_A.auto){let Xt=_A.auto;Xt.s=Math.min(Xt.len,Xt.s+_l*1.25*b);let _i=Xt.s/Xt.len,an=Xt.c.getPointAt(_i),qn=Xt.c.getPointAt(Math.min(1,_i+6/Xt.len));if(_A.x=an.x,_A.z=an.z,Math.hypot(qn.x-an.x,qn.z-an.z)>.2&&(_A.yaw=h_(_A.yaw,Math.atan2(qn.x-an.x,qn.z-an.z),1-Math.exp(-b*10))),sn&&(sn.material.map.offset.y-=b*1.6),Xt.s>=Xt.len){if(_A.auto=null,Pn(),Xt.face){let[Ml,wl]=rh();_A.yaw=Math.atan2(Xt.face[0]-Ml,Xt.face[1]-wl)}A.onMode&&A.onMode("street"),Xt.after&&Xt.after()}}else if(VA.f||VA.b||VA.l||VA.r){_A.yaw+=(VA.l-VA.r)*2.3*b;let Xt=(VA.f-VA.b*.6)*_l*(VA.run?1.8:1)*b,_i=_A.x+Math.sin(_A.yaw)*Xt,an=_A.z+Math.cos(_A.yaw)*Xt,qn=(Ml,wl)=>Rs(Ml+me/2,wl+be/2);qn(_i,an)?(_A.x=_i,_A.z=an):qn(_i,_A.z)?_A.x=_i:qn(_A.x,an)&&(_A.z=an)}let cA=Math.hypot(_A.x-Q,_A.z-uA)/Math.max(b,.001);_A.spd=Gr(_A.spd,cA,1-Math.exp(-b*10));let DA=Ae(_A.spd/_l,0,1.3);_A.phase+=b*(4+_A.spd*.28);let kA=Math.sin(_A.phase)*DA;Et.legL.rotation.x=kA*.75,Et.legR.rotation.x=-kA*.75,Et.armL.rotation.x=-kA*.6,Et.armR.rotation.x=kA*.6,Et.body.position.y=Math.abs(Math.cos(_A.phase))*.22*DA,Mt.position.set(_A.x,0,_A.z),Mt.rotation.y=_A.yaw;let qA=_A.yaw+_A.camYaw,FA=Math.sin(qA),it=Math.cos(qA),Tt=Math.cos(_A.camPitch),rn=Math.sin(_A.camPitch),mi=_A.camDist,gi=0;for(let Xt=3;Xt<=mi+4;Xt+=2)gi=Math.max(gi,H(_A.x-FA*Xt*Tt+me/2,_A.z-it*Xt*Tt+be/2));let zi=Math.max(6+mi*rn,gi+5),zf=new L(_A.x-FA*mi*Tt,zi,_A.z-it*mi*Tt),Gf=new L(_A.x+FA*26,9+Math.max(0,zi-12)*.25,_A.z+it*26);_A.cam||(_A.cam={p:o.position.clone(),t:xt.target.clone()});let uh=1-Math.exp(-b*7);_A.cam.p.lerp(zf,uh),_A.cam.t.lerp(Gf,uh),o.position.copy(_A.cam.p),xt.target.copy(_A.cam.t),o.lookAt(_A.cam.t),R=!0}else sn&&(sn.material.map.offset.y-=b*1.2,R=!0);_A||xt.update();let B=x;kt.forEach(Q=>{Zt(Q,B),Q.m.beams.children.forEach((uA,cA)=>{uA.children[0].material.opacity=BA*(.12+.06*Math.sin(B*.002+cA)),uA.rotation.z=Math.sin(B*7e-4+uA.userData.ph)*.5,uA.rotation.x=-.3+Math.cos(B*6e-4+uA.userData.ph)*.28})}),kt.length&&(R=!0),RA.uniforms.t.value=B/1e3;let k=.5+.5*Math.sin(B*.003);st.forEach(Q=>{Q&&(Q.g.visible=Ht&&Q.on>0,Q.fillM.opacity=.08+.07*k,Q.wire.material.opacity=.2+.18*k)});let G=o.position,W=G.y>700,$=G.y<230;OA.forEach(Q=>{let uA=Math.hypot(Q.lab.position.x-G.x,Q.lab.position.z-G.z);Q.lab.visible=Ht&&Q.live&&(Q.c.id===ce||uA<($?520:1250))}),SA.value=B/1e3,KA.forEach(Q=>{Q.shown!==Q.want&&(Q.shown=Math.round(Gr(Q.shown,Q.want,.12)),Math.abs(Q.shown-Q.want)<3&&(Q.shown=Q.want),R=!0),Q.pts.geometry.setDrawRange(0,Ht&&!$?Q.shown:0);let uA=Ht&&!W?Math.min(Q.ppl.n,Q.shown):0;Q.ppl.b.count=Q.ppl.h.count=uA}),pA.visible=xA.visible=Ht,lt.visible&&(lt.material.opacity=.55+.4*k);let J=o.position,AA=J.y<260;NA.children.forEach(Q=>{if(Q.isSprite){let uA=Math.hypot(Q.position.x-J.x,Q.position.z-J.z),cA=AA?Ae(uA/700,.3,1):1,DA=Q.userData.size;Q.scale.set(DA*cA,DA*cA,1),Q.position.y=(Q.userData.base||0)+22+DA*cA*.5,Q.material.opacity=AA?Ae((uA-40)/120,0,1):1}}),gn.forEach(Q=>{let uA=Math.hypot(Q.g.position.x-J.x,Q.g.position.z-J.z);Q.g.scale.setScalar(_A?.16:AA&&uA<360?.4:1)}),st.forEach(Q=>{if(!Q)return;let uA=Q.g.children[0].geometry.parameters.radius;Math.hypot(Q.g.position.x-J.x,Q.g.position.z-J.z)<uA*1.08&&J.y<uA&&(Q.fillM.opacity=.025,Q.wire.material.opacity=.06)});let aA=gn.get("f:you");if(aA&&aA.g.userData.ring){let Q=1+.35*k;aA.g.userData.ring.scale.set(Q,Q,Q)}(R||le>0)&&(t.render(l,o),le>0&&le--)});let Jr=()=>{qt=null,yl()},pi={fail:!1,twin(x){Ht=!!x,jA.visible=Lt.visible=JA.visible=Ht,ee()},update(x){if(!x)return;WA=x;let b=(x.pois||[]).map(R=>R.id+":"+R.k).join(",");b!==ge&&(ge=b,PA()),(x.pois||[]).forEach(R=>{let B=Nt.get(R.id);B&&(B.p=R)}),tn(),le=Math.max(le,1),t.shadowMap.needsUpdate=!0},twinData(x){_e=x,kr()},hour(x){x!=null&&(St=x,te=!0,zt())},night(x){te||(St=x?23:17,zt())},mode:ze,select:Ft,fly(x){if(x==="360")return Ft(null),Ot(!1),Pn(),Jr(),tn(),pi.cine({az:O(),po:1.02,d:.72,spd:.24}),!0;let b=Vt(x);if(!b)return!1;ee(),Jr(),Ot(!1),tn(),X=!1,A.onMode&&A.onMode("fly"),ce!==x&&Ft(x);let R=b.k==="stage"?900:b.k==="zone"?760:b.k==="xstage"?620:b.k==="f"?430:520;return di(new L(wt(b.x),b.k==="stage"?60:18,bt(b.y)),O(),.98,R,1300,()=>{A.onMode&&A.onMode("focus")}),ot(),!0},aerial(){return ee(),Jr(),Ot(!1),Pn(),tn(),X=!0,A.onMode&&A.onMode("view"),di(Ui.clone(),j.az,j.po,Vn()*.7,1200),ot(),!0},front(x){let b=Vt(x||ce);if(!b)return!1;ee(),qt=null;let R=b.x,B=b.y,k=Nt.get(b.id);if(k&&k.m){let W=k.m.g.rotation.y,$=b.id==="S1"?230:170;R=b.x+Math.sin(W)*$,B=b.y+Math.cos(W)*$}else if(b.door)R=b.door[0],B=b.door[1];else{let W=null,$=-1;for(let J of[22,30,38,48,60])for(let AA=0;AA<24;AA++){let aA=AA/24*Math.PI*2,Q=b.x+Math.cos(aA)*J,uA=b.y+Math.sin(aA)*J;if(!Rs(Q,uA))continue;let cA=0;for(let DA=6;DA<=60;DA+=6)for(let kA of[-8,0,8]){let qA=Q+Math.cos(aA)*DA-Math.sin(aA)*kA,FA=uA+Math.sin(aA)*DA+Math.cos(aA)*kA;Rs(qA,FA)&&H(qA,FA)===0&&cA++}cA-=J*.05,cA>$&&($=cA,W=[Q,uA])}if(W)R=W[0],B=W[1];else{let J=gA(b.x,b.y);R=J[0],B=J[1]}}let G=gA(R,B);return xl(G[0],G[1],Math.atan2(b.x-G[0],b.y-G[1])),k&&k.m&&(_A.camDist=46),A.onMode&&A.onMode("street"),ot(),!0},walk(x){let b=x||ce;if(!b||b==="f:you")return!1;if(!_A){if(!WA.you)return!1;let R=Vt(b);xl(WA.you.x,WA.you.y,R?Math.atan2(R.x-WA.you.x,R.y-WA.you.y):0)}return Xr(b,()=>ot()),ot(),!0},stroll(){if(!WA.you)return!1;let x=[WA.best&&WA.best.food,WA.best&&WA.best.bar,"S1"].filter(b=>b&&Nt.has(b));return _A||xl(WA.you.x,WA.you.y,0),Nf(x,()=>{Ft("S1"),ot()}),ot(),!0},route(){let x=Vt(ce),b=WA.you;if(!x||!b)return!1;ee(),qt=null,yl(),X=!1,A.onMode&&A.onMode("route");let R=ah(b,nh(x));oh(R);let B=new Ke().setFromPoints(R.getPoints(40)),k=B.getCenter(new L),G=B.getSize(new L);return di(new L(k.x,0,k.z),O(),.82,Ae(Math.max(G.x,G.z)*1.9,560,Vn()),1300),!0},cine(x){var b,R,B,k;if(!x||e){qt=null;return}yl(),Pn(),tn(),qt={az:(b=x.az)!=null?b:.6,po:(R=x.po)!=null?R:1.1,d:(B=x.d)!=null?B:.7,spd:(k=x.spd)!=null?k:.2},X=!0,di(Ui.clone(),qt.az,qt.po,Vn()*qt.d,1600),A.onMode&&A.onMode("tour"),ee()},attach(x,b){It(x),nn=!!b,xt.enabled=nn&&!_A,!b&&(_A||!qt)&&(Jr(),Pn(),tn(),pi.cine(If)),HA.style.display=_n&&nn?"grid":"none",ee()},shift(x,b){Cs=x||0,Is=b||0,Y(),le=3},pause(){Fi=!0}};return/[?&]nq3ddebug\b/.test(location.search)&&(window.__nq3d={api:pi,camera:o,ctl:xt,scene:l,renderer:t,q:()=>({n:pA.count,cols:[...OA.values()].map(x=>[x.c.id,x.slots.length,x.live,x.hi])})}),zt(),wA(),o.position.copy(Wr(Ui,j.az,j.po,Vn()*.7)),xt.target.copy(Ui),o.lookAt(Ui),r||pi.cine(If),Ft(null),pi}window.NQHolo={create:__};})();
