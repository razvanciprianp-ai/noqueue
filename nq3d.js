/*! NoQueue 3D, written at Hackstage on 13 Dec 2026. Uses three.js r187 (MIT License, Copyright 2010-2025 three.js authors, https://threejs.org) */
(()=>{var Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ph=0,Hl=1,Dh=2;var di=1,Rh=2,cs=3,Qn=0,Me=1,Kt=2,pi=0,jn=1,mi=2,Ul=3,Ol=4,Ch=5;var gi=100,Ih=101,Bh=102,Lh=103,Nh=104,Hh=200,Uh=201,Oh=202,Fh=203,Fl=204,zl=205,zh=206,Gh=207,kh=208,Vh=209,Wh=210,Xh=211,Yh=212,qh=213,Zh=214,ha=0,ua=1,fa=2,qi=3,da=4,pa=5,ma=6,ga=7,Qa=0,Jh=1,Kh=2,mn=0,Gl=1,kl=2,Vl=3,hr=4,Wl=5,Xl=6,Yl=7;var ql=300,_i=301,hs=302,ja=303,Ao=304,Zi=1e3,dn=1001,_a=1002,re=1003,$h=1004;var ur=1005;var ve=1006,to=1007;var Cn=1008;var Ee=1009,Zl=1010,Jl=1011,us=1012,eo=1013,rn=1014,Ze=1015,an=1016,no=1017,io=1018,xi=1020,Kl=35902,$l=35899,Ql=1021,jl=1022,on=1023,En=1026,In=1027,so=1028,ro=1029,Ai=1030,ao=1031;var oo=1033,fr=33776,dr=33777,pr=33778,mr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,_o=37489,gr=37490,xo=37491,yo=37808,vo=37809,Mo=37810,wo=37811,bo=37812,So=37813,Eo=37814,To=37815,Po=37816,Do=37817,Ro=37818,Co=37819,Io=37820,Bo=37821,Lo=36492,No=36494,Ho=36495,Uo=36283,Oo=36284,_r=36285,Fo=36286;var Is=2300,xa=2301,oa=2302,bl=2303,Sl=2400,El=2401,Tl=2402;var Qh=3200;var xr=0,jh=1,Bn="",se="srgb",Bs="srgb-linear",Ls="linear",wt="srgb";var la=7680;var Au=519,tu=512,eu=513,nu=514,Ac=515,iu=516,su=517,tc=518,ec=519,nc=35044;var ic="300 es",Ve=2e3,Ji=2001;function af(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function of(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ki(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ru(){let n=Ki("canvas");return n.style.display="block",n}var Hc={},$i=null;function Ns(...n){let A="THREE."+n.shift();$i?$i("log",A,...n):console.log(A,...n)}function au(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function XA(...n){n=au(n);let A="THREE."+n.shift();if($i)$i("warn",A,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(A)):console.warn(A,...n)}}function KA(...n){n=au(n);let A="THREE."+n.shift();if($i)$i("error",A,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(A)):console.error(A,...n)}}function Ps(...n){let A=n.join(" ");A in Hc||(Hc[A]=!0,XA(...n))}function ou(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}var lu={[ha]:ha,[fa]:ma,[da]:da,[qi]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:qi},en=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){let e=this._listeners;return e===void 0?!1:e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){let e=this._listeners;if(e===void 0)return;let i=e[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){let t=this._listeners;if(t===void 0)return;let e=t[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uc=1234567,Xi=Math.PI/180,Qi=180/Math.PI;function ti(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]+"-"+fe[A&255]+fe[A>>8&255]+"-"+fe[A>>16&15|64]+fe[A>>24&255]+"-"+fe[t&63|128]+fe[t>>8&255]+"-"+fe[t>>16&255]+fe[t>>24&255]+fe[e&255]+fe[e>>8&255]+fe[e>>16&255]+fe[e>>24&255]).toLowerCase()}function rt(n,A,t){return Math.max(A,Math.min(t,n))}function sc(n,A){return(n%A+A)%A}function lf(n,A,t,e,i){return e+(n-A)*(i-e)/(t-A)}function cf(n,A,t){return n!==A?(t-n)/(A-n):0}function Ds(n,A,t){return(1-t)*n+t*A}function hf(n,A,t,e){return Ds(n,A,1-Math.exp(-t*e))}function uf(n,A=1){return A-Math.abs(sc(n,A*2)-A)}function ff(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*(3-2*n))}function df(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*n*(n*(n*6-15)+10))}function pf(n,A){return n+Math.floor(Math.random()*(A-n+1))}function mf(n,A){return n+Math.random()*(A-n)}function gf(n){return n*(.5-Math.random())}function _f(n){n!==void 0&&(Uc=n);let A=Uc+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function xf(n){return n*Xi}function yf(n){return n*Qi}function vf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wf(n,A,t,e,i){let s=Math.cos,r=Math.sin,a=s(t/2),o=r(t/2),l=s((A+e)/2),c=r((A+e)/2),u=s((A-e)/2),h=r((A-e)/2),f=s((e-A)/2),m=r((e-A)/2);switch(i){case"XYX":n.set(a*c,o*u,o*h,a*l);break;case"YZY":n.set(o*h,a*c,o*u,a*l);break;case"ZXZ":n.set(o*u,o*h,a*c,a*l);break;case"XZX":n.set(a*c,o*m,o*f,a*l);break;case"YXY":n.set(o*f,a*c,o*m,a*l);break;case"ZYZ":n.set(o*m,o*f,a*c,a*l);break;default:XA("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ac(n,A){if(A.constructor===Float32Array)return n;let t=zo(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function oc(n,A){if(A.constructor===Float32Array)return n;let t=zo(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ei={DEG2RAD:Xi,RAD2DEG:Qi,generateUUID:ti,clamp:rt,euclideanModulo:sc,mapLinear:lf,inverseLerp:cf,lerp:Ds,damp:hf,pingpong:uf,smoothstep:ff,smootherstep:df,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:_f,degToRad:xf,radToDeg:yf,isPowerOfTwo:vf,ceilPowerOfTwo:Mf,floorPowerOfTwo:rc,setQuaternionFromProperEuler:wf,normalize:oc,denormalize:ac},dc=class dc{constructor(A=0,t=0){this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=rt(this.x,A.x,t.x),this.y=rt(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=rt(this.x,A,t),this.y=rt(this.y,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(rt(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(rt(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,r=this.y-A.y;return this.x=s*e-r*i+A.x,this.y=s*i+r*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var TA=dc,pe=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,r,a){let o=e[i+0],l=e[i+1],c=e[i+2],u=e[i+3],h=s[r+0],f=s[r+1],m=s[r+2],x=s[r+3];if(u!==x||o!==h||l!==f||c!==m){let p=o*h+l*f+c*m+u*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let d=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);d=Math.sin(d*_)/b,a=Math.sin(a*_)/b,o=o*d+h*a,l=l*d+f*a,c=c*d+m*a,u=u*d+x*a}else{o=o*d+h*a,l=l*d+f*a,c=c*d+m*a,u=u*d+x*a;let _=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=_,l*=_,c*=_,u*=_}}A[t]=o,A[t+1]=l,A[t+2]=c,A[t+3]=u}static multiplyQuaternionsFlat(A,t,e,i,s,r){let a=e[i],o=e[i+1],l=e[i+2],c=e[i+3],u=s[r],h=s[r+1],f=s[r+2],m=s[r+3];return A[t]=a*m+c*u+o*f-l*h,A[t+1]=o*m+c*h+l*u-a*f,A[t+2]=l*m+c*f+a*h-o*u,A[t+3]=c*m-a*u-o*h-l*f,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,o=Math.sin,l=a(e/2),c=a(i/2),u=a(s/2),h=o(e/2),f=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u-h*f*m;break;case"YXZ":this._x=h*c*u+l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u+h*f*m;break;case"ZXY":this._x=h*c*u-l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u-h*f*m;break;case"ZYX":this._x=h*c*u-l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u+h*f*m;break;case"YZX":this._x=h*c*u+l*f*m,this._y=l*f*u+h*c*m,this._z=l*c*m-h*f*u,this._w=l*c*u-h*f*m;break;case"XZY":this._x=h*c*u-l*f*m,this._y=l*f*u-h*c*m,this._z=l*c*m+h*f*u,this._w=l*c*u+h*f*m;break;default:XA("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=e+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-o)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(e>a&&e>u){let f=2*Math.sqrt(1+e-a-u);this._w=(c-o)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-e-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+u-e-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<1e-8?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(rt(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=e*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-e*l,this._z=s*c+r*l+e*o-i*a,this._w=r*c-e*a-i*o-s*l,this._onChangeCallback(),this}slerp(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,a=this.dot(A);a<0&&(e=-e,i=-i,s=-s,r=-r,a=-a);let o=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+e*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+e*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pc=class pc{constructor(A=0,t=0,e=0){this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(Oc.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(Oc.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,r=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*r,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,r=A.y,a=A.z,o=A.w,l=2*(r*i-a*e),c=2*(a*t-s*i),u=2*(s*e-r*t);return this.x=t+o*l+r*u-a*c,this.y=e+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=rt(this.x,A.x,t.x),this.y=rt(this.y,A.y,t.y),this.z=rt(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=rt(this.x,A,t),this.y=rt(this.y,A,t),this.z=rt(this.z,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(rt(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,r=t.x,a=t.y,o=t.z;return this.x=i*o-s*a,this.y=s*r-e*o,this.z=e*a-i*r,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return Qo.copy(this).projectOnVector(A),this.sub(Qo)}reflect(A){return this.sub(Qo.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(rt(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pc.prototype.isVector3=!0;var I=pc,Qo=new I,Oc=new pe,mc=class mc{constructor(A,t,e,i,s,r,a,o,l){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,o,l)}set(A,t,e,i,s,r,a,o,l){let c=this.elements;return c[0]=A,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=e,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[3],o=e[6],l=e[1],c=e[4],u=e[7],h=e[2],f=e[5],m=e[8],x=i[0],p=i[3],d=i[6],_=i[1],b=i[4],v=i[7],P=i[2],T=i[5],g=i[8];return s[0]=r*x+a*_+o*P,s[3]=r*p+a*b+o*T,s[6]=r*d+a*v+o*g,s[1]=l*x+c*_+u*P,s[4]=l*p+c*b+u*T,s[7]=l*d+c*v+u*g,s[2]=h*x+f*_+m*P,s[5]=h*p+f*b+m*T,s[8]=h*d+f*v+m*g,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8];return t*r*c-t*a*l-e*s*c+e*a*o+i*s*l-i*r*o}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],u=c*r-a*l,h=a*o-c*s,f=l*s-r*o,m=t*u+e*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return A[0]=u*x,A[1]=(i*l-c*e)*x,A[2]=(a*e-i*r)*x,A[3]=h*x,A[4]=(c*t-i*o)*x,A[5]=(i*s-a*t)*x,A[6]=f*x,A[7]=(e*o-l*t)*x,A[8]=(r*t-e*s)*x,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(e*o,e*l,-e*(o*r+l*a)+r+A,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(A,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(A,t)),this}rotate(A){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-A)),this}translate(A,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}};mc.prototype.isMatrix3=!0;var nt=mc,jo=new nt,Fc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===wt&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===wt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Ls:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],e=[.3127,.329];return n.define({[Bs]:{primaries:A,whitePoint:e,transfer:Ls,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:A,whitePoint:e,transfer:wt,toXYZ:Fc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:se}}}),n}var dt=bf();function Sn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ei,ya=class{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement=="undefined")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Ei===void 0&&(Ei=Ki("canvas")),Ei.width=A.width,Ei.height=A.height;let i=Ei.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),e=Ei}return e.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let t=Ki("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Sn(s[r]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:A.width,height:A.height}}else return XA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Sf=0,ji=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ti(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?A.set(t.displayWidth,t.displayHeight,0):t!==null?A.set(t.width||0,t.height||0,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Al(i[r].image)):s.push(Al(i[r]))}else s=Al(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function Al(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(XA("Texture: Unable to serialize Texture."),{})}var Ef=0,tl=new I,ae=class n extends en{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=dn,i=dn,s=ve,r=Cn,a=on,o=Ee,l=n.DEFAULT_ANISOTROPY,c=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ti(),this.name="",this.source=new ji(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new TA(0,0),this.repeat=new TA(1,1),this.center=new TA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let t in A){let e=A[t];if(e===void 0){XA(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){XA(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&e&&i.isVector2&&e.isVector2||i&&e&&i.isVector3&&e.isVector3||i&&e&&i.isMatrix3&&e.isMatrix3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==ql)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Zi:A.x=A.x-Math.floor(A.x);break;case dn:A.x=A.x<0?0:1;break;case _a:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Zi:A.y=A.y-Math.floor(A.y);break;case dn:A.y=A.y<0?0:1;break;case _a:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ae.DEFAULT_IMAGE=null;ae.DEFAULT_MAPPING=ql;ae.DEFAULT_ANISOTROPY=1;var gc=class gc{constructor(A=0,t=0,e=0,i=1){this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*t+r[4]*e+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*e+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*e+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*e+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let t=Math.sqrt(1-A.w*A.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/t,this.y=A.y/t,this.z=A.z/t),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,o=A.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],m=o[9],x=o[2],p=o[6],d=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(f+1)/2,P=(d+1)/2,T=(c+h)/4,g=(u+x)/4,S=(m+p)/4;return b>v&&b>P?b<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(b),i=T/e,s=g/e):v>P?v<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),e=T/i,s=S/i):P<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),e=g/s,i=S/s),this.set(e,i,s,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(h-c)/_,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=rt(this.x,A.x,t.x),this.y=rt(this.y,A.y,t.y),this.z=rt(this.z,A.z,t.z),this.w=rt(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=rt(this.x,A,t),this.y=rt(this.y,A,t),this.z=rt(this.z,A,t),this.w=rt(this.w,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(rt(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gc.prototype.isVector4=!0;var Ht=gc,va=class extends en{constructor(A=1,t=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=e.depth,this.scissor=new Ht(0,0,A,t),this.scissorTest=!1,this.viewport=new Ht(0,0,A,t),this.textures=[];let i=e.count;for(let s=0;s<i;s++)this.textures[s]=new ae({width:A,height:t,depth:e.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(A={}){let t={minFilter:ve,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=t,this.textures[i].image.depth=e,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,e=A.textures.length;t<e;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},A.textures[t].image);this.textures[t].source=new ji(i)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let t=A.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends va{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},Hs=class extends ae{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=re,this.minFilter=re,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends ae{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=re,this.minFilter=re,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var $a=class $a{constructor(A,t,e,i,s,r,a,o,l,c,u,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,a,o,l,c,u,h,f,m,x,p)}set(A,t,e,i,s,r,a,o,l,c,u,h,f,m,x,p){let d=this.elements;return d[0]=A,d[4]=t,d[8]=e,d[12]=i,d[1]=s,d[5]=r,d[9]=a,d[13]=o,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=f,d[7]=m,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return this.determinantAffine()===0?(A.set(1,0,0),t.set(0,1,0),e.set(0,0,1),this):(A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let t=this.elements,e=A.elements,i=1/Ti.setFromMatrixColumn(A,0).length(),s=1/Ti.setFromMatrixColumn(A,1).length(),r=1/Ti.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,r=Math.cos(e),a=Math.sin(e),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(A.order==="XYZ"){let h=r*c,f=r*u,m=a*c,x=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=f+m*l,t[5]=h-x*l,t[9]=-a*o,t[2]=x-h*l,t[6]=m+f*l,t[10]=r*o}else if(A.order==="YXZ"){let h=o*c,f=o*u,m=l*c,x=l*u;t[0]=h+x*a,t[4]=m*a-f,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=x+h*a,t[10]=r*o}else if(A.order==="ZXY"){let h=o*c,f=o*u,m=l*c,x=l*u;t[0]=h-x*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=x-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(A.order==="ZYX"){let h=r*c,f=r*u,m=a*c,x=a*u;t[0]=o*c,t[4]=m*l-f,t[8]=h*l+x,t[1]=o*u,t[5]=x*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(A.order==="YZX"){let h=r*o,f=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=x-h*u,t[8]=m*u+f,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*u+m,t[10]=h-x*u}else if(A.order==="XZY"){let h=r*o,f=r*l,m=a*o,x=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+x,t[5]=r*c,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*c,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Tf,A,Pf)}lookAt(A,t,e){let i=this.elements;return Be.subVectors(A,t),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Hn.crossVectors(e,Be),Hn.lengthSq()===0&&(Math.abs(e.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Hn.crossVectors(e,Be)),Hn.normalize(),Dr.crossVectors(Be,Hn),i[0]=Hn.x,i[4]=Dr.x,i[8]=Be.x,i[1]=Hn.y,i[5]=Dr.y,i[9]=Be.y,i[2]=Hn.z,i[6]=Dr.z,i[10]=Be.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],a=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],f=e[13],m=e[2],x=e[6],p=e[10],d=e[14],_=e[3],b=e[7],v=e[11],P=e[15],T=i[0],g=i[4],S=i[8],U=i[12],R=i[1],L=i[5],F=i[9],k=i[13],C=i[2],Y=i[6],j=i[10],J=i[14],uA=i[3],AA=i[7],oA=i[11],cA=i[15];return s[0]=r*T+a*R+o*C+l*uA,s[4]=r*g+a*L+o*Y+l*AA,s[8]=r*S+a*F+o*j+l*oA,s[12]=r*U+a*k+o*J+l*cA,s[1]=c*T+u*R+h*C+f*uA,s[5]=c*g+u*L+h*Y+f*AA,s[9]=c*S+u*F+h*j+f*oA,s[13]=c*U+u*k+h*J+f*cA,s[2]=m*T+x*R+p*C+d*uA,s[6]=m*g+x*L+p*Y+d*AA,s[10]=m*S+x*F+p*j+d*oA,s[14]=m*U+x*k+p*J+d*cA,s[3]=_*T+b*R+v*C+P*uA,s[7]=_*g+b*L+v*Y+P*AA,s[11]=_*S+b*F+v*j+P*oA,s[15]=_*U+b*k+v*J+P*cA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],r=A[1],a=A[5],o=A[9],l=A[13],c=A[2],u=A[6],h=A[10],f=A[14],m=A[3],x=A[7],p=A[11],d=A[15],_=o*f-l*h,b=a*f-l*u,v=a*h-o*u,P=r*f-l*c,T=r*h-o*c,g=r*u-a*c;return t*(x*_-p*b+d*v)-e*(m*_-p*P+d*T)+i*(m*b-x*P+d*g)-s*(m*v-x*T+p*g)}determinantAffine(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[1],r=A[5],a=A[9],o=A[2],l=A[6],c=A[10];return t*(r*c-a*l)-e*(s*c-a*o)+i*(s*l-r*o)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],u=A[9],h=A[10],f=A[11],m=A[12],x=A[13],p=A[14],d=A[15],_=t*a-e*r,b=t*o-i*r,v=t*l-s*r,P=e*o-i*a,T=e*l-s*a,g=i*l-s*o,S=c*x-u*m,U=c*p-h*m,R=c*d-f*m,L=u*p-h*x,F=u*d-f*x,k=h*d-f*p,C=_*k-b*F+v*L+P*R-T*U+g*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/C;return A[0]=(a*k-o*F+l*L)*Y,A[1]=(i*F-e*k-s*L)*Y,A[2]=(x*g-p*T+d*P)*Y,A[3]=(h*T-u*g-f*P)*Y,A[4]=(o*R-r*k-l*U)*Y,A[5]=(t*k-i*R+s*U)*Y,A[6]=(p*v-m*g-d*b)*Y,A[7]=(c*g-h*v+f*b)*Y,A[8]=(r*F-a*R+l*S)*Y,A[9]=(e*R-t*F-s*S)*Y,A[10]=(m*T-x*v+d*_)*Y,A[11]=(u*v-c*T-f*_)*Y,A[12]=(a*U-r*L-o*S)*Y,A[13]=(t*L-e*U+i*S)*Y,A[14]=(x*b-m*P-p*_)*Y,A[15]=(c*P-u*b+h*_)*Y,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,r=A.x,a=A.y,o=A.z,l=s*r,c=s*a;return this.set(l*r+e,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+e,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,r){return this.set(1,e,s,0,A,1,r,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,r=t._y,a=t._z,o=t._w,l=s+s,c=r+r,u=a+a,h=s*l,f=s*c,m=s*u,x=r*c,p=r*u,d=a*u,_=o*l,b=o*c,v=o*u,P=e.x,T=e.y,g=e.z;return i[0]=(1-(x+d))*P,i[1]=(f+v)*P,i[2]=(m-b)*P,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(h+d))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(m+b)*g,i[9]=(p-_)*g,i[10]=(1-(h+x))*g,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let s=this.determinantAffine();if(s===0)return e.set(1,1,1),t.identity(),this;let r=Ti.set(i[0],i[1],i[2]).length(),a=Ti.set(i[4],i[5],i[6]).length(),o=Ti.set(i[8],i[9],i[10]).length();s<0&&(r=-r),je.copy(this);let l=1/r,c=1/a,u=1/o;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=c,je.elements[5]*=c,je.elements[6]*=c,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,t.setFromRotationMatrix(je),e.x=r,e.y=a,e.z=o,this}makePerspective(A,t,e,i,s,r,a=Ve,o=!1){let l=this.elements,c=2*s/(t-A),u=2*s/(e-i),h=(t+A)/(t-A),f=(e+i)/(e-i),m,x;if(o)m=s/(r-s),x=r*s/(r-s);else if(a===Ve)m=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===Ji)m=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(A,t,e,i,s,r,a=Ve,o=!1){let l=this.elements,c=2/(t-A),u=2/(e-i),h=-(t+A)/(t-A),f=-(e+i)/(e-i),m,x;if(o)m=1/(r-s),x=r/(r-s);else if(a===Ve)m=-2/(r-s),x=-(r+s)/(r-s);else if(a===Ji)m=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}};$a.prototype.isMatrix4=!0;var pt=$a,Ti=new I,je=new pt,Tf=new I(0,0,0),Pf=new I(1,1,1),Hn=new I,Dr=new I,Be=new I,Gc=new pt,kc=new pe,We=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:XA("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return Gc.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Gc,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return kc.setFromEuler(this),this.setFromQuaternion(kc,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Df=0,Vc=new I,Pi=new pe,yn=new pt,Rr=new I,gs=new I,Rf=new I,Cf=new pe,Wc=new I(1,0,0),Xc=new I(0,1,0),Yc=new I(0,0,1),qc={type:"added"},If={type:"removed"},Di={type:"childadded",child:null},el={type:"childremoved",child:null},Jt=class n extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new I,t=new We,e=new pe,i=new I(1,1,1);function s(){e.setFromEuler(t,!1)}function r(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new nt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return Pi.setFromAxisAngle(A,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(A,t){return Pi.setFromAxisAngle(A,t),this.quaternion.premultiply(Pi),this}rotateX(A){return this.rotateOnAxis(Wc,A)}rotateY(A){return this.rotateOnAxis(Xc,A)}rotateZ(A){return this.rotateOnAxis(Yc,A)}translateOnAxis(A,t){return Vc.copy(A).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(Wc,A)}translateY(A){return this.translateOnAxis(Xc,A)}translateZ(A){return this.translateOnAxis(Yc,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?Rr.copy(A):Rr.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(gs,Rr,this.up):yn.lookAt(Rr,gs,this.up),this.quaternion.setFromRotationMatrix(yn),i&&(yn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(yn),this.quaternion.premultiply(Pi.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(KA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(qc),Di.child=A,this.dispatchEvent(Di),Di.child=null):KA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(If),el.child=A,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),yn.multiply(A.parent.matrixWorld)),A.applyMatrix4(yn),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(qc),Di.child=A,this.dispatchEvent(Di),Di.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let r=this.children[e].getObjectByProperty(A,t);if(r!==void 0)return r}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,A,Rf),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Cf,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let t=A.x,e=A.y,i=A.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*e-s[8]*i,s[13]+=e-s[1]*t-s[5]*e-s[9]*i,s[14]+=i-s[2]*t-s[6]*e-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t,e=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,e)}}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(A)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(A.shapes,u)}else s(A.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(A.materials,this.material[o]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(A.animations,o))}}if(t){let a=r(A.geometries),o=r(A.materials),l=r(A.textures),c=r(A.images),u=r(A.shapes),h=r(A.skeletons),f=r(A.animations),m=r(A.nodes);a.length>0&&(e.geometries=a),o.length>0&&(e.materials=o),l.length>0&&(e.textures=l),c.length>0&&(e.images=c),u.length>0&&(e.shapes=u),h.length>0&&(e.skeletons=h),f.length>0&&(e.animations=f),m.length>0&&(e.nodes=m)}return e.object=i,e;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new I(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(l&&A.hand){r=!0;for(let x of A.hand.values()){let p=t.getJointPose(x,e),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else o!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new Tt;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function nl(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var QA=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=se){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(A,t,e,i=dt.workingColorSpace){return this.r=A,this.g=t,this.b=e,dt.colorSpaceToWorking(this,i),this}setHSL(A,t,e,i=dt.workingColorSpace){if(A=sc(A,1),t=rt(t,0,1),e=rt(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,r=2*e-s;this.r=nl(r,s,A+1/3),this.g=nl(r,s,A),this.b=nl(r,s,A-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(A,t=se){function e(s){s!==void 0&&parseFloat(s)<1&&XA("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:XA("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);XA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=se){let e=cu[A.toLowerCase()];return e!==void 0?this.setHex(e,t):XA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Sn(A.r),this.g=Sn(A.g),this.b=Sn(A.b),this}copyLinearToSRGB(A){return this.r=Yi(A.r),this.g=Yi(A.g),this.b=Yi(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=se){return dt.workingToColorSpace(de.copy(this),A),Math.round(rt(de.r*255,0,255))*65536+Math.round(rt(de.g*255,0,255))*256+Math.round(rt(de.b*255,0,255))}getHexString(A=se){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=dt.workingColorSpace){dt.workingToColorSpace(de.copy(this),t);let e=de.r,i=de.g,s=de.b,r=Math.max(e,i,s),a=Math.min(e,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=.5?u/(r+a):u/(2-r-a),r){case e:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-e)/u+2;break;case s:o=(e-i)/u+4;break}o/=6}return A.h=o,A.s=l,A.l=c,A}getRGB(A,t=dt.workingColorSpace){return dt.workingToColorSpace(de.copy(this),t),A.r=de.r,A.g=de.g,A.b=de.b,A}getStyle(A=se){dt.workingToColorSpace(de.copy(this),A);let t=de.r,e=de.g,i=de.b;return A!==se?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(Un),this.setHSL(Un.h+A,Un.s+t,Un.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(Un),A.getHSL(Cr);let e=Ds(Un.h,Cr.h,t),i=Ds(Un.s,Cr.s,t),s=Ds(Un.l,Cr.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},de=new QA;QA.NAMES=cu;var Us=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new I,vn=new I,il=new I,Mn=new I,Ri=new I,Ci=new I,Zc=new I,sl=new I,rl=new I,al=new I,ol=new Ht,ll=new Ht,cl=new Ht,fn=class n{constructor(A=new I,t=new I,e=new I){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),An.subVectors(A,t),i.cross(An);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){An.subVectors(i,t),vn.subVectors(e,t),il.subVectors(A,t);let r=An.dot(An),a=An.dot(vn),o=An.dot(il),l=vn.dot(vn),c=vn.dot(il),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(l*o-a*c)*h,m=(r*c-a*o)*h;return s.set(1-f-m,m,f)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(A,t,e,i,s,r,a,o){return this.getBarycoord(A,t,e,i,Mn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Mn.x),o.addScaledVector(r,Mn.y),o.addScaledVector(a,Mn.z),o)}static getInterpolatedAttribute(A,t,e,i,s,r){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(A,t),ll.fromBufferAttribute(A,e),cl.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(ol,s.x),r.addScaledVector(ll,s.y),r.addScaledVector(cl,s.z),r}static isFrontFacing(A,t,e,i){return An.subVectors(e,t),vn.subVectors(A,t),An.cross(vn).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return An.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),An.cross(vn).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,r,a;Ri.subVectors(i,e),Ci.subVectors(s,e),sl.subVectors(A,e);let o=Ri.dot(sl),l=Ci.dot(sl);if(o<=0&&l<=0)return t.copy(e);rl.subVectors(A,i);let c=Ri.dot(rl),u=Ci.dot(rl);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(e).addScaledVector(Ri,r);al.subVectors(A,s);let f=Ri.dot(al),m=Ci.dot(al);if(m>=0&&f<=m)return t.copy(s);let x=f*l-o*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(e).addScaledVector(Ci,a);let p=c*m-f*u;if(p<=0&&u-c>=0&&f-m>=0)return Zc.subVectors(s,i),a=(u-c)/(u-c+(f-m)),t.copy(i).addScaledVector(Zc,a);let d=1/(p+x+h);return r=x*d,a=h*d,t.copy(e).addScaledVector(Ri,r).addScaledVector(Ci,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Xe=class{constructor(A=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(tn.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(tn.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=tn.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,tn):tn.fromBufferAttribute(s,r),tn.applyMatrix4(A.matrixWorld),this.expandByPoint(tn);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ir.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)),Ir.applyMatrix4(A.matrixWorld),this.union(Ir)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,tn),tn.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(_s),Br.subVectors(this.max,_s),Ii.subVectors(A.a,_s),Bi.subVectors(A.b,_s),Li.subVectors(A.c,_s),On.subVectors(Bi,Ii),Fn.subVectors(Li,Bi),si.subVectors(Ii,Li);let t=[0,-On.z,On.y,0,-Fn.z,Fn.y,0,-si.z,si.y,On.z,0,-On.x,Fn.z,0,-Fn.x,si.z,0,-si.x,-On.y,On.x,0,-Fn.y,Fn.x,0,-si.y,si.x,0];return!hl(t,Ii,Bi,Li,Br)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,Ii,Bi,Li,Br))?!1:(Lr.crossVectors(On,Fn),t=[Lr.x,Lr.y,Lr.z],hl(t,Ii,Bi,Li,Br))}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,tn).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(tn).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(wn),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},wn=[new I,new I,new I,new I,new I,new I,new I,new I],tn=new I,Ir=new Xe,Ii=new I,Bi=new I,Li=new I,On=new I,Fn=new I,si=new I,_s=new I,Br=new I,Lr=new I,ri=new I;function hl(n,A,t,e,i){for(let s=0,r=n.length-3;s<=r;s+=3){ri.fromArray(n,s);let a=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),o=A.dot(ri),l=t.dot(ri),c=e.dot(ri);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var qt=new I,Nr=new TA,Lf=0,le=class extends en{constructor(A,t,e=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=nc,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=A!==void 0?zo(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(A),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(A),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(A),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(A),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(A),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):ac(A,this.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):oc(A,this.array)}};var Os=class extends le{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var Fs=class extends le{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var et=class extends le{constructor(A,t,e){super(new Float32Array(A),t,e)}},Nf=new Xe,xs=new I,ul=new I,pn=class{constructor(A=new I,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):Nf.setFromPoints(A).getCenter(e);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;xs.subVectors(A,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(xs,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(ul.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(xs.copy(A.center).add(ul)),this.expandByPoint(xs.copy(A.center).sub(ul))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},Hf=0,ke=new pt,fl=new Jt,Ni=new I,Le=new Xe,ys=new Xe,ie=new I,Pt=class n extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(af(A)?Fs:Os)(A,1):this.index=A,this}setIndirect(A,t=0){return this.indirect=A,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new nt().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return ke.makeRotationFromQuaternion(A),this.applyMatrix4(ke),this}rotateX(A){return ke.makeRotationX(A),this.applyMatrix4(ke),this}rotateY(A){return ke.makeRotationY(A),this.applyMatrix4(ke),this}rotateZ(A){return ke.makeRotationZ(A),this.applyMatrix4(ke),this}translate(A,t,e){return ke.makeTranslation(A,t,e),this.applyMatrix4(ke),this}scale(A,t,e){return ke.makeScale(A,t,e),this.applyMatrix4(ke),this}lookAt(A){return fl.lookAt(A),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];e.push(r.x,r.y,r.z||0)}this.setAttribute("position",new et(e,3))}else{let e=Math.min(A.length,t.count);for(let i=0;i<e;i++){let s=A[i];t.setXYZ(i,s.x,s.y,s.z||0)}A.length>t.count&&XA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){KA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];Le.setFromBufferAttribute(s),this.morphTargetsRelative?(ie.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(ie),ie.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(ie)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&KA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){KA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(A){let e=this.boundingSphere.center;if(Le.setFromBufferAttribute(A),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(ie.addVectors(Le.min,ys.min),Le.expandByPoint(ie),ie.addVectors(Le.max,ys.max),Le.expandByPoint(ie)):(Le.expandByPoint(ys.min),Le.expandByPoint(ys.max))}Le.getCenter(e);let i=0;for(let s=0,r=A.count;s<r;s++)ie.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(ie));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)ie.fromBufferAttribute(a,l),o&&(Ni.fromBufferAttribute(A,l),ie.add(Ni)),i=Math.max(i,e.distanceToSquared(ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&KA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){KA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==e.count)&&(r=new le(new Float32Array(4*e.count),4),this.setAttribute("tangent",r));let a=[],o=[],l=new Uint8Array(e.count);for(let U=0;U<e.count;U++)a[U]=new I,o[U]=new I;let c=new I,u=new I,h=new I,f=new TA,m=new TA,x=new TA,p=new I,d=new I;function _(U,R,L){l[U]=l[R]=l[L]=1,c.fromBufferAttribute(e,U),u.fromBufferAttribute(e,R),h.fromBufferAttribute(e,L),f.fromBufferAttribute(s,U),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,L),u.sub(c),h.sub(c),m.sub(f),x.sub(f);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(F),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(F),a[U].add(p),a[R].add(p),a[L].add(p),o[U].add(d),o[R].add(d),o[L].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:A.count}]);for(let U=0,R=b.length;U<R;++U){let L=b[U],F=L.start,k=L.count;for(let C=F,Y=F+k;C<Y;C+=3)_(A.getX(C+0),A.getX(C+1),A.getX(C+2))}let v=new I,P=new I,T=new I,g=new I;function S(U){T.fromBufferAttribute(i,U),g.copy(T);let R=a[U];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),P.crossVectors(g,R);let F=P.dot(o[U])<0?-1:1;r.setXYZW(U,v.x,v.y,v.z,F)}for(let U=0,R=e.count;U<R;++U)l[U]&&S(U);this._transformed=!0}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==t.count)e=new le(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let h=0,f=e.count;h<f;h++)e.setXYZ(h,0,0,0);let i=new I,s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I;if(A)for(let h=0,f=A.count;h<f;h+=3){let m=A.getX(h+0),x=A.getX(h+1),p=A.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),l.fromBufferAttribute(e,p),a.add(c),o.add(c),l.add(c),e.setXYZ(m,a.x,a.y,a.z),e.setXYZ(x,o.x,o.y,o.z),e.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),e.setXYZ(h+0,c.x,c.y,c.z),e.setXYZ(h+1,c.x,c.y,c.z),e.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)ie.fromBufferAttribute(A,t),ie.normalize(),A.setXYZ(t,ie.x,ie.y,ie.z)}toNonIndexed(){function A(a,o){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(o.length*c),f=0,m=0;for(let x=0,p=o.length;x<p;x++){a.isInterleavedBufferAttribute?f=o[x]*a.data.stride+a.offset:f=o[x]*c;for(let d=0;d<c;d++)h[m++]=l[f++]}return new le(h,c,u)}if(this.index===null)return XA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=A(o,e);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],f=A(h,e);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(A[l]=o[l]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let o in e){let l=e[o];A.data.attributes[o]=l.toJSON(A.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];c.push(f.toJSON(A.data))}c.length>0&&(i[o]=c,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere=a.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone());let i=A.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=A.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=A.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(A,t){this.isInterleavedBuffer=!0,this.array=A,this.stride=t,this.count=A!==void 0?A.length/t:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,t,e){A*=this.stride,e*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=t.array[e+i];return this}set(A,t=0){return this.array.set(A,t),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Jc(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[t]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});let t=Jc(this.array);A.arrayBuffers[t]===void 0&&(A.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let e={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}};function Jc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ti()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xe=new I,zs=class n{constructor(A,t,e,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=t,this.offset=e,this.normalized=i,this._normalizationScale=A!==void 0?zo(A.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let t=0,e=this.data.count;t<e;t++)xe.fromBufferAttribute(this,t),xe.applyMatrix4(A),this.setXYZ(t,xe.x,xe.y,xe.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)xe.fromBufferAttribute(this,t),xe.applyNormalMatrix(A),this.setXYZ(t,xe.x,xe.y,xe.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)xe.fromBufferAttribute(this,t),xe.transformDirection(A),this.setXYZ(t,xe.x,xe.y,xe.z);return this}getComponent(A,t){let e=this.array[A*this.data.stride+this.offset+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[A*this.data.stride+this.offset+t]=e,this}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset]=t,this}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+1]=t,this}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+2]=t,this}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.data.array[A*this.data.stride+this.offset+3]=t,this}getX(A){let t=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(A){let t=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(A){let t=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(A){let t=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(A,t,e){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.data.array[A+0]=t,this.data.array[A+1]=e,this}setXYZ(A,t,e,i){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[A+0]=t,this.data.array[A+1]=e,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){Ns("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new le(new this.array.constructor(t),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new n(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){Ns("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let e=0;e<this.count;e++){let i=e*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):ac(A,this.data.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):oc(A,this.data.array)}},dl=new I,Uf=new I,Of=new nt,Ne=class{constructor(A=new I(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=dl.subVectors(e,t).cross(Uf.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t,e=!0){let i=A.delta(dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/s;return e===!0&&(r<0||r>1)?null:t.copy(A.start).addScaledVector(i,r)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||Of.getNormalMatrix(A),i=this.coplanarPoint(dl).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},Ff=0,Ye=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=jn,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=zl,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new QA(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){XA(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){XA(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector2&&e&&e.isVector2||i&&i.isEuler&&e&&e.isEuler||i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(e.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(e.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(A.textures),r=i(A.images);s.length>0&&(e.textures=s),r.length>0&&(e.images=r)}return e}fromJSON(A,t){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new QA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(e=>new Ne().fromJSON(e))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=t[A.map]||null),A.matcap!==void 0&&(this.matcap=t[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=t[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=t[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=t[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let e=A.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new TA().fromArray(e)}return A.displacementMap!==void 0&&(this.displacementMap=t[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=t[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=t[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=t[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=t[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=t[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=t[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=t[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=t[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=t[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=t[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new TA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=t[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=t[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=t[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=t[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=t[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},li=class extends Ye{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new QA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Hi,vs=new I,Ui=new I,Oi=new I,Fi=new TA,Ms=new TA,hu=new pt,Hr=new I,ws=new I,Ur=new I,Kc=new TA,pl=new TA,$c=new TA,es=class extends Jt{constructor(A=new li){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new wa(t,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new zs(e,3,0,!1)),Hi.setAttribute("uv",new zs(e,2,3,!1))}this.geometry=Hi,this.material=A,this.center=new TA(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,t){A.camera===null&&KA('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),hu.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Oi.z);let e=this.material.rotation,i,s;e!==0&&(s=Math.cos(e),i=Math.sin(e));let r=this.center;Or(Hr.set(-.5,-.5,0),Oi,r,Ui,i,s),Or(ws.set(.5,-.5,0),Oi,r,Ui,i,s),Or(Ur.set(.5,.5,0),Oi,r,Ui,i,s),Kc.set(0,0),pl.set(1,0),$c.set(1,1);let a=A.ray.intersectTriangle(Hr,ws,Ur,!1,vs);if(a===null&&(Or(ws.set(-.5,.5,0),Oi,r,Ui,i,s),pl.set(0,1),a=A.ray.intersectTriangle(Hr,Ur,ws,!1,vs),a===null))return;let o=A.ray.origin.distanceTo(vs);o<A.near||o>A.far||t.push({distance:o,point:vs.clone(),uv:fn.getInterpolation(vs,Hr,ws,Ur,Kc,pl,$c,new TA),face:null,object:this})}copy(A,t){return super.copy(A,t),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}toJSON(A){let t=super.toJSON(A);return t.object.center=this.center.toArray(),t}};function Or(n,A,t,e,i,s){Fi.subVectors(n,t).addScalar(.5).multiply(e),i!==void 0?(Ms.x=s*Fi.x-i*Fi.y,Ms.y=i*Fi.x+s*Fi.y):Ms.copy(Fi),n.copy(A),n.x+=Ms.x,n.y+=Ms.y,n.applyMatrix4(hu)}var bn=new I,ml=new I,Fr=new I,zr=new I,Tn=class{constructor(A=new I,t=new I(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,bn)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=bn.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){ml.copy(A).add(t).multiplyScalar(.5),Fr.copy(t).sub(A).normalize(),zr.copy(this.origin).sub(ml);let s=A.distanceTo(t)*.5,r=-this.direction.dot(Fr),a=zr.dot(this.direction),o=-zr.dot(Fr),l=zr.lengthSq(),c=Math.abs(1-r*r),u,h,f,m;if(c>0)if(u=r*o-a,h=r*a-o,m=s*c,u>=0)if(h>=-m)if(h<=m){let x=1/c;u*=x,h*=x,f=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;else h<=-m?(u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),f=-u*u+h*(h+2*o)+l):h<=m?(u=0,h=Math.min(Math.max(-s,-o),s),f=h*(h+2*o)+l):(u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),f=-u*u+h*(h+2*o)+l);else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*o)+l;return e&&e.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ml).addScaledVector(Fr,h),f}intersectSphere(A,t){if(A.radius<0)return null;bn.subVectors(A.center,this.origin);let e=bn.dot(this.direction),i=bn.dot(bn)-e*e,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=e-r,o=e+r;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(e=(A.min.x-h.x)*l,i=(A.max.x-h.x)*l):(e=(A.max.x-h.x)*l,i=(A.min.x-h.x)*l),c>=0?(s=(A.min.y-h.y)*c,r=(A.max.y-h.y)*c):(s=(A.max.y-h.y)*c,r=(A.min.y-h.y)*c),e>r||s>i||((s>e||isNaN(e))&&(e=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(A.min.z-h.z)*u,o=(A.max.z-h.z)*u):(a=(A.max.z-h.z)*u,o=(A.min.z-h.z)*u),e>o||a>i)||((a>e||e!==e)&&(e=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,bn)!==null}intersectTriangle(A,t,e,i,s){let r=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,u=A.x-r.x,h=A.y-r.y,f=A.z-r.z,m=t.x-r.x,x=t.y-r.y,p=t.z-r.z,d=e.x-r.x,_=e.y-r.y,b=e.z-r.z,v=Math.abs(o),P=Math.abs(l),T=Math.abs(c),g,S,U,R,L,F,k,C,Y,j,J,uA;if(v>=P&&v>=T?(U=o,F=u,Y=m,uA=d,o>=0?(g=l,S=c,R=h,L=f,k=x,C=p,j=_,J=b):(g=c,S=l,R=f,L=h,k=p,C=x,j=b,J=_)):P>=T?(U=l,F=h,Y=x,uA=_,l>=0?(g=c,S=o,R=f,L=u,k=p,C=m,j=b,J=d):(g=o,S=c,R=u,L=f,k=m,C=p,j=d,J=b)):(U=c,F=f,Y=p,uA=b,c>=0?(g=o,S=l,R=u,L=h,k=m,C=x,j=d,J=_):(g=l,S=o,R=h,L=u,k=x,C=m,j=_,J=d)),U===0)return null;let AA=g/U,oA=S/U,cA=1/U,FA=R-AA*F,qA=L-oA*F,rA=k-AA*Y,SA=C-oA*Y,HA=j-AA*uA,kA=J-oA*uA,DA=HA*SA-kA*rA,At=FA*kA-qA*HA,It=rA*qA-SA*FA;if(i){if(DA<0||At<0||It<0)return null}else if((DA<0||At<0||It<0)&&(DA>0||At>0||It>0))return null;let GA=DA+At+It;if(GA===0)return null;let ct=cA*(DA*F+At*Y+It*uA);return(GA>0?ct<0:ct>0)?null:this.at(ct/GA,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class extends Ye{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new QA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Qc=new pt,ai=new Tn,Gr=new pn,jc=new I,kr=new I,Vr=new I,Wr=new I,gl=new I,Xr=new I,Ah=new I,Yr=new I,jA=class extends Jt{constructor(A=new Pt,t=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,t){let e=this.geometry,i=e.attributes.position,s=e.morphAttributes.position,r=e.morphTargetsRelative;t.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(s&&a){Xr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],u=s[o];c!==0&&(gl.fromBufferAttribute(u,A),r?Xr.addScaledVector(gl,c):Xr.addScaledVector(gl.sub(t),c))}t.add(Xr)}return t}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere),Gr.applyMatrix4(s),ai.copy(A.ray).recast(A.near),!(Gr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Gr,jc)===null||ai.origin.distanceToSquared(jc)>(A.far-A.near)**2))&&(Qc.copy(s).invert(),ai.copy(A.ray).applyMatrix4(Qc),!(e.boundingBox!==null&&ai.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,ai)))}_computeIntersections(A,t,e){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){let p=h[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,P=b;v<P;v+=3){let T=a.getX(v),g=a.getX(v+1),S=a.getX(v+2);i=qr(this,d,A,e,l,c,u,T,g,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,d=x;p<d;p+=3){let _=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);i=qr(this,r,A,e,l,c,u,_,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){let p=h[m],d=r[p.materialIndex],_=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,P=b;v<P;v+=3){let T=v,g=v+1,S=v+2;i=qr(this,d,A,e,l,c,u,T,g,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,d=x;p<d;p+=3){let _=p,b=p+1,v=p+2;i=qr(this,r,A,e,l,c,u,_,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function zf(n,A,t,e,i,s,r,a){let o;if(A.side===Me?o=e.intersectTriangle(r,s,i,!0,a):o=e.intersectTriangle(i,s,r,A.side===Qn,a),o===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yr);return l<t.near||l>t.far?null:{distance:l,point:Yr.clone(),object:n}}function qr(n,A,t,e,i,s,r,a,o,l){n.getVertexPosition(a,kr),n.getVertexPosition(o,Vr),n.getVertexPosition(l,Wr);let c=zf(n,A,t,e,kr,Vr,Wr,Ah);if(c){let u=new I;fn.getBarycoord(Ah,kr,Vr,Wr,u),i&&(c.uv=fn.getInterpolatedAttribute(i,a,o,l,u,new TA)),s&&(c.uv1=fn.getInterpolatedAttribute(s,a,o,l,u,new TA)),r&&(c.normal=fn.getInterpolatedAttribute(r,a,o,l,u,new I),c.normal.dot(e.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:o,c:l,normal:new I,materialIndex:0};fn.getNormal(kr,Vr,Wr,h.normal),c.face=h,c.barycoord=u}return c}var Gs=class extends ae{constructor(A=null,t=1,e=1,i,s,r,a,o,l=re,c=re,u,h){super(null,r,a,o,l,c,i,s,u,h),this.isDataTexture=!0,this.image={data:A,width:t,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends le{constructor(A,t,e,i=1){super(A,t,e),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},zi=new pt,th=new pt,Zr=[],eh=new Xe,Gf=new pt,bs=new jA,Ss=new pn,Gn=class extends jA{constructor(A,t,e){super(A,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(e*16),16),this.instanceColor=null,this.morphTexture=null,this.count=e,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<e;i++)this.setMatrixAt(i,Gf)}computeBoundingBox(){let A=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xe),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,zi),eh.copy(A.boundingBox).applyMatrix4(zi),this.boundingBox.union(eh)}computeBoundingSphere(){let A=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,zi),Ss.copy(A.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Ss)}copy(A,t){return super.copy(A,t),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,t){return t.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,t){let e=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e.length+1,r=A*s+1;for(let a=0;a<e.length;a++)e[a]=i[r+a]}raycast(A,t){let e=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(e),A.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zi),th.multiplyMatrices(e,zi),bs.matrixWorld=th,bs.raycast(A,Zr);for(let r=0,a=Zr.length;r<a;r++){let o=Zr[r];o.instanceId=s,o.object=this,t.push(o)}Zr.length=0}}setColorAt(A,t){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,t){return t.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,t){let e=t.morphTargetInfluences,i=e.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(i*this.count),i,this.count,so,Ze));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<e.length;l++)r+=e[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*A;return s[o]=a,s.set(e,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oi=new pn,kf=new TA(.5,.5),Jr=new I,kn=class{constructor(A=new Ne,t=new Ne,e=new Ne,i=new Ne,s=new Ne,r=new Ne){this.planes=[A,t,e,i,s,r]}set(A,t,e,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(t),a[2].copy(e),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=Ve,e=!1){let i=this.planes,s=A.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],x=s[9],p=s[10],d=s[11],_=s[12],b=s[13],v=s[14],P=s[15];if(i[0].setComponents(l-r,f-c,d-m,P-_).normalize(),i[1].setComponents(l+r,f+c,d+m,P+_).normalize(),i[2].setComponents(l+a,f+u,d+x,P+b).normalize(),i[3].setComponents(l-a,f-u,d-x,P-b).normalize(),e)i[4].setComponents(o,h,p,v).normalize(),i[5].setComponents(l-o,f-h,d-p,P-v).normalize();else if(i[4].setComponents(l-o,f-h,d-p,P-v).normalize(),t===Ve)i[5].setComponents(l+o,f+h,d+p,P+v).normalize();else if(t===Ji)i[5].setComponents(o,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),oi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(A){oi.center.set(0,0,0);let t=kf.distanceTo(A.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(A.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(Jr.x=i.normal.x>0?A.max.x:A.min.x,Jr.y=i.normal.y>0?A.max.y:A.min.y,Jr.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nh=new pt,ba=class n{constructor(){this.coordinateSystem=Ve,this._frustums=[],this._count=0}setFromArrayCamera(A){let t=A.cameras,e=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];nh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e[i]===void 0&&(e[i]=new kn),e[i].setFromProjectionMatrix(nh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsObject(A))return!0;return!1}intersectsSprite(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSphere(A))return!0;return!1}intersectsBox(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsBox(A))return!0;return!1}containsPoint(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let t=this._frustums,e=A._frustums;for(let i=0;i<A._count;i++)t[i]===void 0&&(t[i]=new kn),t[i].copy(e[i]);return this._count=A._count,this}clone(){return new n().copy(this)}};var Vn=class extends Ye{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new QA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Sa=new I,Ea=new I,ih=new pt,Es=new Tn,Kr=new pn,_l=new I,sh=new I,Ta=class extends Jt{constructor(A=new Pt,t=new Vn){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[0];for(let i=1,s=t.count;i<s;i++)Sa.fromBufferAttribute(t,i-1),Ea.fromBufferAttribute(t,i),e[i]=e[i-1],e[i]+=Sa.distanceTo(Ea);A.setAttribute("lineDistance",new et(e,1))}else XA("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,A.ray.intersectsSphere(Kr)===!1)return;ih.copy(i).invert(),Es.copy(A.ray).applyMatrix4(ih);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=this.isLineSegments?2:1,c=e.index,h=e.attributes.position;if(c!==null){let f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let x=f,p=m-1;x<p;x+=l){let d=c.getX(x),_=c.getX(x+1),b=$r(this,A,Es,o,d,_,x);b&&t.push(b)}if(this.isLineLoop){let x=c.getX(m-1),p=c.getX(f),d=$r(this,A,Es,o,x,p,m-1);d&&t.push(d)}}else{let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=f,p=m-1;x<p;x+=l){let d=$r(this,A,Es,o,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=$r(this,A,Es,o,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $r(n,A,t,e,i,s,r){let a=n.geometry.attributes.position;if(Sa.fromBufferAttribute(a,i),Ea.fromBufferAttribute(a,s),t.distanceSqToSegment(Sa,Ea,_l,sh)>e)return;_l.applyMatrix4(n.matrixWorld);let l=A.ray.origin.distanceTo(_l);if(!(l<A.near||l>A.far))return{distance:l,point:sh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var rh=new I,ah=new I,ci=class extends Ta{constructor(A,t){super(A,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let t=A.attributes.position,e=[];for(let i=0,s=t.count;i<s;i+=2)rh.fromBufferAttribute(t,i),ah.fromBufferAttribute(t,i+1),e[i]=i===0?0:e[i-1],e[i+1]=e[i]+rh.distanceTo(ah);A.setAttribute("lineDistance",new et(e,1))}else XA("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hi=class extends Ye{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new QA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},oh=new pt,Pl=new Tn,Qr=new pn,jr=new I,ns=class extends Jt{constructor(A=new Pt,t=new hi){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,r=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=s,A.ray.intersectsSphere(Qr)===!1)return;oh.copy(i).invert(),Pl.copy(A.ray).applyMatrix4(oh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=e.index,u=e.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=h,x=f;m<x;m++){let p=l.getX(m);jr.fromBufferAttribute(u,p),lh(jr,p,o,i,A,t,this)}}else{let h=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=h,x=f;m<x;m++)jr.fromBufferAttribute(u,m),lh(jr,m,o,i,A,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function lh(n,A,t,e,i,s,r){let a=Pl.distanceSqToPoint(n);if(a<t){let o=new I;Pl.closestPointToPoint(n,o),o.applyMatrix4(e);let l=i.ray.origin.distanceTo(o);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:A,face:null,faceIndex:null,barycoord:null,object:r})}}var Vs=class extends ae{constructor(A=[],t=_i,e,i,s,r,a,o,l,c){super(A,t,e,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},ui=class extends ae{constructor(A,t,e,i,s,r,a,o,l){super(A,t,e,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends ae{constructor(A,t,e=rn,i,s,r,a=re,o=re,l,c=En,u=1){if(c!==En&&c!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:A,height:t,depth:u};super(h,i,s,r,a,o,c,e,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new ji(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return t.compareFunction=this.compareFunction,t}},Ws=class extends Pn{constructor(A,t=rn,e=_i,i,s,r=re,a=re,o,l=En){let c={width:A,height:A,depth:1},u=[c,c,c,c,c,c];super(A,A,t,e,i,s,r,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},Xs=class extends ae{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},nn=class n extends Pt{constructor(A=1,t=1,e=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,f=0;m("z","y","x",-1,-1,e,t,A,r,s,0),m("z","y","x",1,-1,e,t,-A,r,s,1),m("x","z","y",1,1,A,e,t,i,r,2),m("x","z","y",1,-1,A,e,-t,i,r,3),m("x","y","z",1,-1,A,t,e,i,s,4),m("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2));function m(x,p,d,_,b,v,P,T,g,S,U){let R=v/g,L=P/S,F=v/2,k=P/2,C=T/2,Y=g+1,j=S+1,J=0,uA=0,AA=new I;for(let oA=0;oA<j;oA++){let cA=oA*L-k;for(let FA=0;FA<Y;FA++){let qA=FA*R-F;AA[x]=qA*_,AA[p]=cA*b,AA[d]=C,l.push(AA.x,AA.y,AA.z),AA[x]=0,AA[p]=0,AA[d]=T>0?1:-1,c.push(AA.x,AA.y,AA.z),u.push(FA/g),u.push(1-oA/S),J+=1}}for(let oA=0;oA<S;oA++)for(let cA=0;cA<g;cA++){let FA=h+cA+Y*oA,qA=h+cA+Y*(oA+1),rA=h+(cA+1)+Y*(oA+1),SA=h+(cA+1)+Y*oA;o.push(FA,qA,SA),o.push(qA,rA,SA),uA+=6}a.addGroup(f,uA,U),f+=uA,h+=J}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}},is=class n extends Pt{constructor(A=1,t=1,e=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:A,height:t,capSegments:e,radialSegments:i,heightSegments:s},t=Math.max(0,t),e=Math.max(1,Math.floor(e)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,u=Math.PI/2*A,h=t,f=2*u+h,m=e*2+s,x=i+1,p=new I,d=new I;for(let _=0;_<=m;_++){let b=0,v=0,P=0,T=0;if(_<=e){let U=_/e,R=U*Math.PI/2;v=-c-A*Math.cos(R),P=A*Math.sin(R),T=-A*Math.cos(R),b=U*u}else if(_<=e+s){let U=(_-e)/s;v=-c+U*t,P=A,T=0,b=u+U*h}else{let U=(_-e-s)/e,R=U*Math.PI/2;v=c+A*Math.sin(R),P=A*Math.cos(R),T=A*Math.sin(R),b=u+h+U*u}let g=Math.max(0,Math.min(1,b/f)),S=0;_===0?S=.5/i:_===m&&(S=-.5/i);for(let U=0;U<=i;U++){let R=U/i,L=R*Math.PI*2,F=Math.sin(L),k=Math.cos(L);d.x=-P*k,d.y=v,d.z=P*F,a.push(d.x,d.y,d.z),p.set(-P*k,T,P*F),p.normalize(),o.push(p.x,p.y,p.z),l.push(R+S,g)}if(_>0){let U=(_-1)*x;for(let R=0;R<i;R++){let L=U+R,F=U+R+1,k=_*x+R,C=_*x+R+1;r.push(L,F,k),r.push(F,C,k)}}}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.height,A.capSegments,A.radialSegments,A.heightSegments)}};var me=class n extends Pt{constructor(A=1,t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],f=[],m=0,x=[],p=e/2,d=0;_(),r===!1&&(A>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function _(){let v=new I,P=new I,T=0,g=(t-A)/e;for(let S=0;S<=s;S++){let U=[],R=S/s,L=R*(t-A)+A;for(let F=0;F<=i;F++){let k=F/i,C=k*o+a,Y=Math.sin(C),j=Math.cos(C);P.x=L*Y,P.y=-R*e+p,P.z=L*j,u.push(P.x,P.y,P.z),v.set(Y,g,j).normalize(),h.push(v.x,v.y,v.z),f.push(k,1-R),U.push(m++)}x.push(U)}for(let S=0;S<i;S++)for(let U=0;U<s;U++){let R=x[U][S],L=x[U+1][S],F=x[U+1][S+1],k=x[U][S+1];(A>0||U!==0)&&(c.push(R,L,k),T+=3),(t>0||U!==s-1)&&(c.push(L,F,k),T+=3)}l.addGroup(d,T,0),d+=T}function b(v){let P=m,T=new TA,g=new I,S=0,U=v===!0?A:t,R=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*R,0),h.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let F=0;F<=i;F++){let C=F/i*o+a,Y=Math.cos(C),j=Math.sin(C);g.x=U*j,g.y=p*R,g.z=U*Y,u.push(g.x,g.y,g.z),h.push(0,R,0),T.x=Y*.5+.5,T.y=j*.5*R+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){let k=P+F,C=L+F;v===!0?c.push(C,C+1,k):c.push(C+1,C,k),S+=3}l.addGroup(d,S,v===!0?1:2),d+=S}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},ss=class n extends me{constructor(A=1,t=1,e=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,A,t,e,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:A,height:t,radialSegments:e,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(A){return new n(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Pa=class n extends Pt{constructor(A=[],t=[],e=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:t,radius:e,detail:i};let s=[],r=[];a(i),l(e),c(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new I,v=new I,P=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],b),f(t[T+1],v),f(t[T+2],P),o(b,v,P,_)}function o(_,b,v,P){let T=P+1,g=[];for(let S=0;S<=T;S++){g[S]=[];let U=_.clone().lerp(v,S/T),R=b.clone().lerp(v,S/T),L=T-S;for(let F=0;F<=L;F++)F===0&&S===T?g[S][F]=U:g[S][F]=U.clone().lerp(R,F/L)}for(let S=0;S<T;S++)for(let U=0;U<2*(T-S)-1;U++){let R=Math.floor(U/2);U%2===0?(h(g[S][R+1]),h(g[S+1][R]),h(g[S][R])):(h(g[S][R+1]),h(g[S+1][R+1]),h(g[S+1][R]))}}function l(_){let b=new I;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(_),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function c(){let _=new I;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let v=p(_)/2/Math.PI+.5,P=d(_)/Math.PI+.5;r.push(v,1-P)}m(),u()}function u(){for(let _=0;_<r.length;_+=6){let b=r[_+0],v=r[_+2],P=r[_+4],T=Math.max(b,v,P),g=Math.min(b,v,P);T>.9&&g<.1&&(b<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),P<.2&&(r[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function f(_,b){let v=_*3;b.x=A[v+0],b.y=A[v+1],b.z=A[v+2]}function m(){let _=new I,b=new I,v=new I,P=new I,T=new TA,g=new TA,S=new TA;for(let U=0,R=0;U<s.length;U+=9,R+=6){_.set(s[U+0],s[U+1],s[U+2]),b.set(s[U+3],s[U+4],s[U+5]),v.set(s[U+6],s[U+7],s[U+8]),T.set(r[R+0],r[R+1]),g.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),P.copy(_).add(b).add(v).divideScalar(3);let L=p(P);x(T,R+0,_,L),x(g,R+2,b,L),x(S,R+4,v,L)}}function x(_,b,v,P){P<0&&_.x===1&&(r[b]=_.x-1),v.x===0&&v.z===0&&(r[b]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.vertices,A.indices,A.radius,A.detail)}};var Aa=new I,ta=new I,xl=new I,ea=new fn,Ys=class extends Pt{constructor(A=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:A,thresholdAngle:t},A!==null){let i=Math.pow(10,4),s=Math.cos(Xi*t),r=A.getIndex(),a=A.getAttribute("position"),o=r?r.count:a.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),h=new Map,f=[];for(let m=0;m<o;m+=3){r?(l[0]=r.getX(m),l[1]=r.getX(m+1),l[2]=r.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:p,c:d}=ea;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),ea.getNormal(xl),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let b=(_+1)%3,v=u[_],P=u[b],T=ea[c[_]],g=ea[c[b]],S=`${v}_${P}`,U=`${P}_${v}`,R=h.get(U);R?(xl.dot(R.normal)<=s&&(f.push(T.x,T.y,T.z),f.push(g.x,g.y,g.z)),h.set(U,null)):h.has(S)||h.set(S,{index0:l[_],index1:l[b],normal:xl.clone()})}}for(let m of h.values())if(m){let{index0:x,index1:p}=m;Aa.fromBufferAttribute(a,x),ta.fromBufferAttribute(a,p),f.push(Aa.x,Aa.y,Aa.z),f.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new et(f,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}},Ue=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){XA("Curve: .getPoint() not implemented.")}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=A;r++)e=this.getPoint(r/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){let e=this.getLengths(),i=0,s=e.length,r;t?r=t:r=A*e[s-1];let a=0,o=s-1,l;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),l=e[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,e[i]===r)return i/(s-1);let c=e[i],h=e[i+1]-c,f=(r-c)/h;return(i+f)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new TA:new I);return o.copy(a).sub(r).normalize(),o}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t=!1){let e=new I,i=[],s=[],r=[],a=new I,o=new pt;for(let f=0;f<=A;f++){let m=f/A;i[f]=this.getTangentAt(m,new I)}s[0]=new I,r[0]=new I;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,e.set(1,0,0)),u<=l&&(l=u,e.set(0,1,0)),h<=l&&e.set(0,0,1),a.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=A;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(rt(s[0].dot(s[A]),-1,1));f/=A,i[0].dot(a.crossVectors(s[0],s[A]))>0&&(f=-f);for(let m=1;m<=A;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Ue{constructor(A=0,t=0,e=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=e,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(A,t=new TA){let e=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+A*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,f=l-this.aY;o=h*c-f*u+this.aX,l=h*u+f*c+this.aY}return e.set(o,l)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Da=class extends qs{constructor(A,t,e,i,s,r){super(A,t,e,e,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let n=0,A=0,t=0,e=0;function i(s,r,a,o){n=s,A=a,t=-3*s+3*r-2*a-o,e=2*s-2*r+a+o}return{initCatmullRom:function(s,r,a,o,l){i(r,a,l*(a-s),l*(o-r))},initNonuniformCatmullRom:function(s,r,a,o,l,c,u){let h=(r-s)/l-(a-s)/(l+c)+(a-r)/c,f=(a-r)/c-(o-r)/(c+u)+(o-a)/u;h*=c,f*=c,i(r,a,h,f)},calc:function(s){let r=s*s,a=r*s;return n+A*s+t*r+e*a}}}var ch=new I,hh=new I,yl=new lc,vl=new lc,Ml=new lc,Ra=class extends Ue{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new I){let e=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*A,a=Math.floor(r),o=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let l,c;this.closed||a>0?l=i[(a-1)%s]:(hh.subVectors(i[0],i[1]).add(i[0]),l=hh);let u=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?c=i[(a+2)%s]:(ch.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(c),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),yl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,m,x,p),vl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,m,x,p),Ml.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,m,x,p)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),vl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Ml.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return e.set(yl.calc(o),vl.calc(o),Ml.calc(o)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new I().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function uh(n,A,t,e,i){let s=(e-A)*.5,r=(i-t)*.5,a=n*n,o=n*a;return(2*t-2*e+s+r)*o+(-3*t+3*e-2*s-r)*a+s*n+t}function Vf(n,A){let t=1-n;return t*t*A}function Wf(n,A){return 2*(1-n)*n*A}function Xf(n,A){return n*n*A}function Rs(n,A,t,e){return Vf(n,A)+Wf(n,t)+Xf(n,e)}function Yf(n,A){let t=1-n;return t*t*t*A}function qf(n,A){let t=1-n;return 3*t*t*n*A}function Zf(n,A){return 3*(1-n)*n*n*A}function Jf(n,A){return n*n*n*A}function Cs(n,A,t,e,i){return Yf(n,A)+qf(n,t)+Zf(n,e)+Jf(n,i)}var Ca=class extends Ue{constructor(A=new TA,t=new TA,e=new TA,i=new TA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new TA){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Cs(A,i.x,s.x,r.x,a.x),Cs(A,i.y,s.y,r.y,a.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ia=class extends Ue{constructor(A=new I,t=new I,e=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new I){let e=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return e.set(Cs(A,i.x,s.x,r.x,a.x),Cs(A,i.y,s.y,r.y,a.y),Cs(A,i.z,s.z,r.z,a.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ba=class extends Ue{constructor(A=new TA,t=new TA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new TA){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new TA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Dn=class extends Ue{constructor(A=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new I){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},La=class extends Ue{constructor(A=new TA,t=new TA,e=new TA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new TA){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(Rs(A,i.x,s.x,r.x),Rs(A,i.y,s.y,r.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},rs=class extends Ue{constructor(A=new I,t=new I,e=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new I){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(Rs(A,i.x,s.x,r.x),Rs(A,i.y,s.y,r.y),Rs(A,i.z,s.z,r.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Na=class extends Ue{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new TA){let e=t,i=this.points,s=(i.length-1)*A,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return e.set(uh(a,o.x,l.x,c.x,u.x),uh(a,o.y,l.y,c.y,u.y)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new TA().fromArray(i))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Ra,CubicBezierCurve:Ca,CubicBezierCurve3:Ia,EllipseCurve:qs,LineCurve:Ba,LineCurve3:Dn,QuadraticBezierCurve:La,QuadraticBezierCurve3:rs,SplineCurve:Na}),Zs=class extends Ue{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(t)){let e=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[e](t,A))}return this}getPoint(A,t){let e=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=e){let r=i[s]-e,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],t=0;for(let e=0,i=this.curves.length;e<i;e++)t+=this.curves[e].getLength(),A.push(t);return this.cacheLengths=A,A}getSpacedPoints(A=40){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return this.autoClose&&t.push(t[0]),t}getPoints(A=12){let t=[],e;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?A*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?A*r.points.length:A,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];e&&e.equals(c)||(t.push(c),e=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(A){super.copy(A),this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let t=0,e=this.curves.length;t<e;t++){let i=this.curves[t];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let t=0,e=A.curves.length;t<e;t++){let i=A.curves[t];this.curves.push(new fh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}};function Kf(n,A,t=2){let e=A&&A.length,i=e?A[0]*t:n.length,s=uu(n,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,o,l;if(e&&(s=td(n,A,s,t)),n.length>80*t){a=n[0],o=n[1];let c=a,u=o;for(let h=t;h<i;h+=t){let f=n[h],m=n[h+1];f<a&&(a=f),m<o&&(o=m),f>c&&(c=f),m>u&&(u=m)}l=Math.max(c-a,u-o),l=l!==0?32767/l:0}return Js(s,r,t,a,o,l,0),r}function uu(n,A,t,e,i){let s;if(i===ud(n,A,t,e)>0)for(let r=A;r<t;r+=e)s=dh(r/e|0,n[r],n[r+1],s);else for(let r=t-e;r>=A;r-=e)s=dh(r/e|0,n[r],n[r+1],s);return s&&as(s,s.next)&&($s(s),s=s.next),s}function fi(n,A){if(!n)return n;A||(A=n);let t=n,e;do if(e=!1,!t.steiner&&(as(t,t.next)||Gt(t.prev,t,t.next)===0)){if($s(t),t=A=t.prev,t===t.next)break;e=!0}else t=t.next;while(e||t!==A);return A}function Js(n,A,t,e,i,s,r){if(!n)return;!r&&s&&rd(n,e,i,s);let a=n;for(;n.prev!==n.next;){let o=n.prev,l=n.next;if(s?Qf(n,e,i,s):$f(n)){A.push(o.i,n.i,l.i),$s(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=jf(fi(n),A),Js(n,A,t,e,i,s,2)):r===2&&Ad(n,A,t,e,i,s):Js(fi(n),A,t,e,i,s,1);break}}}function $f(n){let A=n.prev,t=n,e=n.next;if(Gt(A,t,e)>=0)return!1;let i=A.x,s=t.x,r=e.x,a=A.y,o=t.y,l=e.y,c=Math.min(i,s,r),u=Math.min(a,o,l),h=Math.max(i,s,r),f=Math.max(a,o,l),m=e.next;for(;m!==A;){if(m.x>=c&&m.x<=h&&m.y>=u&&m.y<=f&&Ts(i,a,s,o,r,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qf(n,A,t,e){let i=n.prev,s=n,r=n.next;if(Gt(i,s,r)>=0)return!1;let a=i.x,o=s.x,l=r.x,c=i.y,u=s.y,h=r.y,f=Math.min(a,o,l),m=Math.min(c,u,h),x=Math.max(a,o,l),p=Math.max(c,u,h),d=Dl(f,m,A,t,e),_=Dl(x,p,A,t,e),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=d&&v&&v.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==i&&b!==r&&Ts(a,c,o,u,l,h,b.x,b.y)&&Gt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==r&&Ts(a,c,o,u,l,h,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=d;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==i&&b!==r&&Ts(a,c,o,u,l,h,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==i&&v!==r&&Ts(a,c,o,u,l,h,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jf(n,A){let t=n;do{let e=t.prev,i=t.next.next;!as(e,i)&&du(e,t,t.next,i)&&Ks(e,i)&&Ks(i,e)&&(A.push(e.i,t.i,i.i),$s(t),$s(t.next),t=n=i),t=t.next}while(t!==n);return fi(t)}function Ad(n,A,t,e,i,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ld(r,a)){let o=pu(r,a);r=fi(r,r.next),o=fi(o,o.next),Js(r,A,t,e,i,s,0),Js(o,A,t,e,i,s,0);return}a=a.next}r=r.next}while(r!==n)}function td(n,A,t,e){let i=[];for(let s=0,r=A.length;s<r;s++){let a=A[s]*e,o=s<r-1?A[s+1]*e:n.length,l=uu(n,a,o,e,!1);l===l.next&&(l.steiner=!0),i.push(od(l))}i.sort(ed);for(let s=0;s<i.length;s++)t=nd(i[s],t);return t}function ed(n,A){let t=n.x-A.x;if(t===0&&(t=n.y-A.y,t===0)){let e=(n.next.y-n.y)/(n.next.x-n.x),i=(A.next.y-A.y)/(A.next.x-A.x);t=e-i}return t}function nd(n,A){let t=id(n,A);if(!t)return A;let e=pu(t,n);return fi(e,e.next),fi(t,t.next)}function id(n,A){let t=A,e=n.x,i=n.y,s=-1/0,r;if(as(n,t))return t;do{if(as(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=e&&u>s&&(s=u,r=t.x<t.next.x?t:t.next,u===e))return r}t=t.next}while(t!==A);if(!r)return null;let a=r,o=r.x,l=r.y,c=1/0;t=r;do{if(e>=t.x&&t.x>=o&&e!==t.x&&fu(i<l?e:s,i,o,l,i<l?s:e,i,t.x,t.y)){let u=Math.abs(i-t.y)/(e-t.x);Ks(t,n)&&(u<c||u===c&&(t.x>r.x||t.x===r.x&&sd(r,t)))&&(r=t,c=u)}t=t.next}while(t!==a);return r}function sd(n,A){return Gt(n.prev,n,A.prev)<0&&Gt(A.next,n,n.next)<0}function rd(n,A,t,e){let i=n;do i.z===0&&(i.z=Dl(i.x,i.y,A,t,e)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,ad(i)}function ad(n){let A,t=1;do{let e=n,i;n=null;let s=null;for(A=0;e;){A++;let r=e,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let o=t;for(;a>0||o>0&&r;)a!==0&&(o===0||!r||e.z<=r.z)?(i=e,e=e.nextZ,a--):(i=r,r=r.nextZ,o--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;e=r}s.nextZ=null,t*=2}while(A>1);return n}function Dl(n,A,t,e,i){return n=(n-t)*i|0,A=(A-e)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,n|A<<1}function od(n){let A=n,t=n;do(A.x<t.x||A.x===t.x&&A.y<t.y)&&(t=A),A=A.next;while(A!==n);return t}function fu(n,A,t,e,i,s,r,a){return(i-r)*(A-a)>=(n-r)*(s-a)&&(n-r)*(e-a)>=(t-r)*(A-a)&&(t-r)*(s-a)>=(i-r)*(e-a)}function Ts(n,A,t,e,i,s,r,a){return!(n===r&&A===a)&&fu(n,A,t,e,i,s,r,a)}function ld(n,A){return n.next.i!==A.i&&n.prev.i!==A.i&&!cd(n,A)&&(Ks(n,A)&&Ks(A,n)&&hd(n,A)&&(Gt(n.prev,n,A.prev)||Gt(n,A.prev,A))||as(n,A)&&Gt(n.prev,n,n.next)>0&&Gt(A.prev,A,A.next)>0)}function Gt(n,A,t){return(A.y-n.y)*(t.x-A.x)-(A.x-n.x)*(t.y-A.y)}function as(n,A){return n.x===A.x&&n.y===A.y}function du(n,A,t,e){let i=ia(Gt(n,A,t)),s=ia(Gt(n,A,e)),r=ia(Gt(t,e,n)),a=ia(Gt(t,e,A));return!!(i!==s&&r!==a||i===0&&na(n,t,A)||s===0&&na(n,e,A)||r===0&&na(t,n,e)||a===0&&na(t,A,e))}function na(n,A,t){return A.x<=Math.max(n.x,t.x)&&A.x>=Math.min(n.x,t.x)&&A.y<=Math.max(n.y,t.y)&&A.y>=Math.min(n.y,t.y)}function ia(n){return n>0?1:n<0?-1:0}function cd(n,A){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==A.i&&t.next.i!==A.i&&du(t,t.next,n,A))return!0;t=t.next}while(t!==n);return!1}function Ks(n,A){return Gt(n.prev,n,n.next)<0?Gt(n,A,n.next)>=0&&Gt(n,n.prev,A)>=0:Gt(n,A,n.prev)<0||Gt(n,n.next,A)<0}function hd(n,A){let t=n,e=!1,i=(n.x+A.x)/2,s=(n.y+A.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(e=!e),t=t.next;while(t!==n);return e}function pu(n,A){let t=Rl(n.i,n.x,n.y),e=Rl(A.i,A.x,A.y),i=n.next,s=A.prev;return n.next=A,A.prev=n,t.next=i,i.prev=t,e.next=t,t.prev=e,s.next=e,e.prev=s,e}function dh(n,A,t,e){let i=Rl(n,A,t);return e?(i.next=e.next,i.prev=e,e.next.prev=i,e.next=i):(i.prev=i,i.next=i),i}function $s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rl(n,A,t){return{i:n,x:A,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ud(n,A,t,e){let i=0;for(let s=A,r=t-e;s<t;s+=e)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Cl=class{static triangulate(A,t,e=2){return Kf(A,t,e)}},Rn=class n{static area(A){let t=A.length,e=0;for(let i=t-1,s=0;s<t;i=s++)e+=A[i].x*A[s].y-A[s].x*A[i].y;return e*.5}static isClockWise(A){return n.area(A)<0}static triangulateShape(A,t){let e=[],i=[],s=[];ph(A),mh(e,A);let r=A.length;t.forEach(ph);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,mh(e,t[o]);let a=Cl.triangulate(e,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}};function ph(n){let A=n.length;A>2&&n[A-1].equals(n[0])&&n.pop()}function mh(n,A){for(let t=0;t<A.length;t++)n.push(A[t].x),n.push(A[t].y)}var Qs=class n extends Pa{constructor(A=1,t=0){let e=(1+Math.sqrt(5))/2,i=[-1,e,0,1,e,0,-1,-e,0,1,-e,0,0,-1,e,0,1,e,0,-1,-e,0,1,-e,e,0,-1,e,0,1,-e,0,-1,-e,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,t),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:t}}static fromJSON(A){return new n(A.radius,A.detail)}};var Wn=class n extends Pt{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,r=t/2,a=Math.floor(e),o=Math.floor(i),l=a+1,c=o+1,u=A/a,h=t/o,f=[],m=[],x=[],p=[];for(let d=0;d<c;d++){let _=d*h-r;for(let b=0;b<l;b++){let v=b*u-s;m.push(v,-_,0),x.push(0,0,1),p.push(b/a),p.push(1-d/o)}}for(let d=0;d<o;d++)for(let _=0;_<a;_++){let b=_+l*d,v=_+l*(d+1),P=_+1+l*(d+1),T=_+1+l*d;f.push(b,v,T),f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},Xn=class n extends Pt{constructor(A=.5,t=1,e=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:t,thetaSegments:e,phiSegments:i,thetaStart:s,thetaLength:r},e=Math.max(3,e),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=A,h=(t-A)/i,f=new I,m=new TA;for(let x=0;x<=i;x++){for(let p=0;p<=e;p++){let d=s+p/e*r;f.x=u*Math.cos(d),f.y=u*Math.sin(d),o.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}u+=h}for(let x=0;x<i;x++){let p=x*(e+1);for(let d=0;d<e;d++){let _=d+p,b=_,v=_+e+1,P=_+e+2,T=_+1;a.push(b,v,T),a.push(v,P,T)}}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}};var Oe=class n extends Pt{constructor(A=1,t=32,e=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:t,heightSegments:e,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),e=Math.max(2,Math.floor(e));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new I,h=new I,f=[],m=[],x=[],p=[];for(let d=0;d<=e;d++){let _=[],b=d/e,v=r+b*a,P=A*Math.cos(v),T=Math.sqrt(A*A-P*P),g=0;d===0&&r===0?g=.5/t:d===e&&o===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let U=S/t,R=i+U*s;u.x=-T*Math.cos(R),u.y=P,u.z=T*Math.sin(R),m.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),p.push(U+g,1-b),_.push(l++)}c.push(_)}for(let d=0;d<e;d++)for(let _=0;_<t;_++){let b=c[d][_+1],v=c[d][_],P=c[d+1][_],T=c[d+1][_+1];(d!==0||r>0)&&f.push(b,v,T),(d!==e-1||o<Math.PI)&&f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var js=class n extends Pt{constructor(A=1,t=.4,e=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:t,radialSegments:e,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},e=Math.floor(e),i=Math.floor(i);let o=[],l=[],c=[],u=[],h=new I,f=new I,m=new I;for(let x=0;x<=e;x++){let p=r+x/e*a;for(let d=0;d<=i;d++){let _=d/i*s;f.x=(A+t*Math.cos(p))*Math.cos(_),f.y=(A+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),h.x=A*Math.cos(_),h.y=A*Math.sin(_),m.subVectors(f,h).normalize(),c.push(m.x,m.y,m.z),u.push(d/i),u.push(x/e)}}for(let x=1;x<=e;x++)for(let p=1;p<=i;p++){let d=(i+1)*x+p-1,_=(i+1)*(x-1)+p-1,b=(i+1)*(x-1)+p,v=(i+1)*x+p;o.push(d,_,v),o.push(_,b,v)}this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc,A.thetaStart,A.thetaLength)}};var Ar=class extends Pt{constructor(A=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:A},A!==null){let t=[],e=new Set,i=new I,s=new I;if(A.index!==null){let r=A.attributes.position,a=A.index,o=A.groups;o.length===0&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let u=o[l],h=u.start,f=u.count;for(let m=h,x=h+f;m<x;m+=3)for(let p=0;p<3;p++){let d=a.getX(m+p),_=a.getX(m+(p+1)%3);i.fromBufferAttribute(r,d),s.fromBufferAttribute(r,_),gh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let r=A.attributes.position;for(let a=0,o=r.count/3;a<o;a++)for(let l=0;l<3;l++){let c=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(r,c),s.fromBufferAttribute(r,u),gh(i,s,e)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new et(t,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}};function gh(n,A,t){let e=`${n.x},${n.y},${n.z}-${A.x},${A.y},${A.z}`,i=`${A.x},${A.y},${A.z}-${n.x},${n.y},${n.z}`;return t.has(e)===!0||t.has(i)===!0?!1:(t.add(e),t.add(i),!0)}function yi(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];if(_h(i))i.isRenderTargetTexture?(XA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone();else if(Array.isArray(i))if(_h(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();A[t][e]=s}else A[t][e]=i.slice();else A[t][e]=i}}return A}function ge(n){let A={};for(let t=0;t<n.length;t++){let e=yi(n[t]);for(let i in e)A[i]=e[i]}return A}function _h(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fd(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function cc(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dt.workingColorSpace}var mu={clone:yi,merge:ge},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ye{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=yi(A.uniforms),this.uniformsGroups=fd(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}fromJSON(A,t){if(super.fromJSON(A,t),A.uniforms!==void 0)for(let e in A.uniforms){let i=A.uniforms[e];switch(this.uniforms[e]={},i.type){case"t":this.uniforms[e].value=t[i.value]||null;break;case"c":this.uniforms[e].value=new QA().setHex(i.value);break;case"v2":this.uniforms[e].value=new TA().fromArray(i.value);break;case"v3":this.uniforms[e].value=new I().fromArray(i.value);break;case"v4":this.uniforms[e].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[e].value=new nt().fromArray(i.value);break;case"m4":this.uniforms[e].value=new pt().fromArray(i.value);break;default:this.uniforms[e].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let e in A.extensions)this.extensions[e]=A.extensions[e];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},Ha=class extends qe{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends Ye{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new QA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new QA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}};var sn=class extends Ye{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new QA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new QA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=Qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},Ua=class extends Ye{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Oa=class extends Ye{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Gi(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yn=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let r;t:{n:if(!(A<i)){for(let a=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===a)break;if(s=i,i=t[++e],A<i)break A}r=t.length;break t}if(!(A>=s)){let a=t[1];A<a&&(e=2,s=a);for(let o=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===o)break;if(i=s,s=t[--e-1],A>=s)break A}r=e,e=0;break t}break e}for(;e<r;){let a=e+r>>>1;A<t[a]?r=a:e=a+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)t[r]=e[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Yn{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case El:s=A,a=2*t-e;break;case Tl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=A,a=e}if(o===void 0)switch(this.getSettings_().endingEnd){case El:r=A,o=2*e-t;break;case Tl:r=1,o=e+i[1]-i[0];break;default:r=A-1,o=t}let l=(e-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-e),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(e-t)/(i-t),x=m*m,p=x*m,d=-h*p+2*h*x-h*m,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,b=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let P=0;P!==a;++P)s[P]=d*r[c+P]+_*r[l+P]+b*r[o+P]+v*r[u+P];return s}},za=class extends Yn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=(e-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}},Ga=class extends Yn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},ka=class extends Yn{interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(e-t)/(i-t),x=1-m;for(let p=0;p!==a;++p)s[p]=r[l+p]*x+r[o+p]*m;return s}let h=a*2,f=A-1;for(let m=0;m!==a;++m){let x=r[l+m],p=r[o+m],d=f*h+m*2,_=u[d],b=u[d+1],v=A*h+m*2,P=c[v],T=c[v+1],g=gd(e,t,_,P,i);s[m]=gu(g,x,b,T,p)}return s}};function gu(n,A,t,e,i){let s=1-n;return s*s*s*A+3*s*s*n*t+3*s*n*n*e+n*n*n*i}function md(n,A,t,e,i){let s=1-n;return 3*s*s*(t-A)+6*s*n*(e-t)+3*n*n*(i-e)}function gd(n,A,t,e,i){let s=(n-A)/(i-A);for(let r=0;r<8;r++){let a=gu(s,A,t,e,i)-n;if(Math.abs(a)<1e-10)break;let o=md(s,A,t,e,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-a/o))}return s}var Fe=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Gi(t,this.TimeBufferType),this.values=Gi(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:Gi(A.times,Array),values:Gi(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i),sa(A.settings)&&(e.settings={inTangents:Gi(A.settings.inTangents,Array),outTangents:Gi(A.settings.outTangents,Array)})}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new Ga(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new za(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new Fa(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let t=new ka(this.times,this.values,this.getValueSize(),A);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(A){let t;switch(A){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break;case bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return XA("KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A;sa(this.settings)&&(xh(this.settings.inTangents,A),xh(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A;sa(this.settings)&&(yh(this.settings.inTangents,A),yh(this.settings.outTangents,A))}return this}trim(A,t){let e=this.times,i=e.length,s=0,r=i-1;for(;s!==i&&e[s]<A;)++s;for(;r!==-1&&e[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=e.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(KA("KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&(KA("KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let o=e[a];if(typeof o=="number"&&isNaN(o)){KA("KeyframeTrack: Time is not a valid number.",this,a,o),A=!1;break}if(r!==null&&r>o){KA("KeyframeTrack: Out of order keys.",this,a,o,r),A=!1;break}r=o}if(i!==void 0&&of(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){KA("KeyframeTrack: Value is not a valid number.",this,a,l),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===oa,s=A.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=A[a],c=A[a+1];if(l!==c&&(a!==1||l!==A[0]))if(i)o=!0;else{let u=a*e,h=u-e,f=u+e;for(let m=0;m!==e;++m){let x=t[u+m];if(x!==t[h+m]||x!==t[f+m]){o=!0;break}}}if(o){if(a!==r){A[r]=A[a];let u=a*e,h=r*e;for(let f=0;f!==e;++f)t[h+f]=t[u+f]}++r}}if(s>0){A[r]=A[s];for(let a=s*e,o=r*e,l=0;l!==e;++l)t[o+l]=t[a+l];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=t.slice(0,r*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,sa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xh(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]+=A}function yh(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]*=A}Fe.prototype.ValueTypeName="";Fe.prototype.TimeBufferType=Float32Array;Fe.prototype.ValueBufferType=Float32Array;Fe.prototype.DefaultInterpolation=xa;var qn=class extends Fe{constructor(A,t,e){super(A,t,e)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Is;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Fe{constructor(A,t,e,i){super(A,t,e,i)}};Va.prototype.ValueTypeName="color";var Wa=class extends Fe{constructor(A,t,e,i){super(A,t,e,i)}};Wa.prototype.ValueTypeName="number";var Xa=class extends Yn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(e-t)/(i-t),l=A*a;for(let c=l+a;l!==c;l+=4)pe.slerpFlat(s,0,r,l-a,r,l,o);return s}},tr=class extends Fe{constructor(A,t,e,i){super(A,t,e,i)}InterpolantFactoryMethodLinear(A){return new Xa(this.times,this.values,this.getValueSize(),A)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Fe{constructor(A,t,e){super(A,t,e)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Is;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Fe{constructor(A,t,e,i){super(A,t,e,i)}};Ya.prototype.ValueTypeName="vector";var ca={enabled:!1,files:{},add:function(n,A){this.enabled!==!1&&(vh(n)||(this.files[n]=A))},get:function(n){if(this.enabled!==!1&&!vh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vh(n){try{let A=n.slice(n.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var qa=class{constructor(A,t,e){let i=this,s=!1,r=0,a=0,o,l=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new qa,os=class{constructor(A){this.manager=A!==void 0?A:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,Za=class extends os{constructor(A){super(A)}load(A,t,e,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,r=ca.get(`image:${A}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(A),setTimeout(function(){t&&t(r),s.manager.itemEnd(A)},0);else{let u=ki.get(r);u===void 0&&(u=[],ki.set(r,u)),u.push({onLoad:t,onError:i})}return r}let a=Ki("img");function o(){c(),t&&t(this);let u=ki.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}ki.delete(this),s.manager.itemEnd(A)}function l(u){c(),i&&i(u),ca.remove(`image:${A}`);let h=ki.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(u)}ki.delete(this),s.manager.itemError(A),s.manager.itemEnd(A)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ca.add(`image:${A}`,a),s.manager.itemStart(A),a.fetchPriority=this.priority,a.src=A,a}};var er=class extends os{constructor(A){super(A)}load(A,t,e,i){let s=new ae,r=new Za(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(A,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},e,i),s}},nr=class extends Jt{static registerNode(A){this.prototype._lightNode=A}constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new QA(A),this.intensity=t}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends nr{constructor(A,t,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new QA(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}toJSON(A){let t=super.toJSON(A);return t.object.groundColor=this.groundColor.getHex(),t}},wl=new pt,Mh=new I,wh=new I,Ja=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new TA(512,512),this.mapType=Ee,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new TA(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera;Mh.setFromMatrixPosition(A.matrixWorld),t.position.copy(Mh),wh.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(A,t,e,i){wl.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.setFromProjectionMatrix(wl,A.coordinateSystem,A.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;A.coordinateSystem===Ji||A.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(wl)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},ra=new I,aa=new pe,un=new I,sr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(ra,aa,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,un.set(1,1,1)).invert()}updateWorldMatrix(A,t,e=!1){super.updateWorldMatrix(A,t,e),this.matrixWorld.decompose(ra,aa,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zn=new I,bh=new TA,Sh=new TA,ye=class extends sr{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(Xi*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-A/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-A/zn.z)}getViewSize(A,t){return this.getViewBounds(A,bh,Sh),t.subVectors(Sh,bh)}setViewOffset(A,t,e,i,s,r){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(Xi*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/o,t-=r.offsetY*e/l,i*=r.width/o,e*=r.height/l}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends sr{constructor(A=-1,t=1,e=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,r=e+A,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Il=class extends Ja{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends nr{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vi=-90,Wi=1,ls=class extends Jt{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ye(Vi,Wi,A,t);i.layers=this.layers,this.add(i);let s=new ye(Vi,Wi,A,t);s.layers=this.layers,this.add(s);let r=new ye(Vi,Wi,A,t);r.layers=this.layers,this.add(r);let a=new ye(Vi,Wi,A,t);a.layers=this.layers,this.add(a);let o=new ye(Vi,Wi,A,t);o.layers=this.layers,this.add(o);let l=new ye(Vi,Wi,A,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(A===Ve)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(A===Ji)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let l of t)this.add(l),l.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,o,l,c]=this.children,u=A.getRenderTarget(),h=A.getActiveCubeFace(),f=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let x=e.texture.mipmapsAutoUpdate;e.texture.mipmapsAutoUpdate=!1;let p=!1;A.isWebGLRenderer===!0?p=A.state.buffers.depth.getReversed():p=A.reversedDepthBuffer,A.setRenderTarget(e,0,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,s),A.setRenderTarget(e,1,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,r),A.setRenderTarget(e,2,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,a),A.setRenderTarget(e,3,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,o),A.setRenderTarget(e,4,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,l),e.texture.mipmapsAutoUpdate=x,A.setRenderTarget(e,5,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(t,c),A.setRenderTarget(u,h,f),A.xr.enabled=m,e.texture.needsPMREMUpdate=!0}},Ka=class extends ye{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",_d=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",xd="[^"+hc.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",uc),vd=/(WCOD+)?/.source.replace("WCOD",xd),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),bd=new RegExp("^"+yd+vd+Md+wd+"$"),Sd=["material","materials","bones","map"],Bl=class{constructor(A,t,e){let i=e||Nt.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},Nt=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(_d,"")}static parseTrackName(A){let t=bd.exec(A);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);Sd.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=e(a.children);if(o)return o}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){XA("PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let l=t.objectIndex;switch(e){case"materials":if(!A.material){KA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){KA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){KA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let c=0;c<A.length;c++)if(A[c].name===l){l=c;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){KA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){KA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){KA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(l!==void 0){if(A[l]===void 0){KA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[l]}}let r=A[i];if(r===void 0){let l=t.nodeName;KA("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){KA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){KA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Bl;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H1=new Float32Array(1);var Eh=new pt,or=class{constructor(A,t,e=0,i=1/0){this.ray=new Tn(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):KA("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return Eh.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(A,t=!0,e=[]){return Ll(A,this,e,t),e.sort(Th),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)Ll(A[i],this,e,t);return e.sort(Th),e}};function Th(n,A){return n.distance-A.distance}function Ll(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ll(s[r],A,t,!0)}}var Jn=class{constructor(A=1,t=0,e=0){this.radius=A,this.phi=t,this.theta=e}set(A,t,e){return this.radius=A,this.phi=t,this.theta=e,this}copy(A){return this.radius=A.radius,this.phi=A.phi,this.theta=A.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,t,e){return this.radius=Math.sqrt(A*A+t*t+e*e),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(A,e),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _c=class _c{constructor(A,t,e,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,t,e,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,t=0){for(let e=0;e<4;e++)this.elements[e]=A[e+t];return this}set(A,t,e,i){let s=this.elements;return s[0]=A,s[2]=t,s[1]=e,s[3]=i,this}};_c.prototype.isMatrix2=!0;var Nl=_c;var lr=class extends ci{constructor(A=10,t=10,e=4473924,i=8947848){e=new QA(e),i=new QA(i);let s=t/2,r=A/t,a=A/2,o=[],l=[];for(let h=0,f=0,m=-a;h<=t;h++,m+=r){o.push(-a,0,m,a,0,m),o.push(m,0,-a,m,0,a);let x=h===s?e:i;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let c=new Pt;c.setAttribute("position",new et(o,3)),c.setAttribute("color",new et(l,3));let u=new Vn({vertexColors:!0,toneMapped:!1});super(c,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var cr=class extends en{constructor(A,t=null){super(),this.object=A,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(A){this.domElement!==null&&this.disconnect(),this.domElement=A}disconnect(){}dispose(){}update(){}};function fc(n,A,t,e){let i=Ed(e);switch(t){case Ql:return n*A;case so:return n*A/i.components*i.byteLength;case ro:return n*A/i.components*i.byteLength;case Ai:return n*A*2/i.components*i.byteLength;case ao:return n*A*2/i.components*i.byteLength;case jl:return n*A*3/i.components*i.byteLength;case on:return n*A*4/i.components*i.byteLength;case oo:return n*A*4/i.components*i.byteLength;case fr:case dr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case co:case uo:return Math.max(n,16)*Math.max(A,8)/4;case lo:case ho:return Math.max(n,8)*Math.max(A,8)/2;case fo:case po:case go:case _o:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case mo:case gr:case xo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case So:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Do:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case Co:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case Io:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case Lo:case No:case Ho:return Math.ceil(n/4)*Math.ceil(A/4)*16;case Uo:case Oo:return Math.ceil(n/4)*Math.ceil(A/4)*8;case _r:case Fo:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(n){switch(n){case Ee:case Zl:return{byteLength:1,components:1};case us:case Jl:case an:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case rn:case eo:case Ze:return{byteLength:4,components:1};case Kl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?XA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zu(){let n=null,A=!1,t=null,e=null;function i(s,r){e=n.requestAnimationFrame(i),t(s,r)}return{start:function(){A!==!0&&t!==null&&n!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Pd(n){let A=new WeakMap;function t(a,o){let l=a.array,c=a.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(o,h),n.bufferData(o,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function e(a,o,l){let c=o.array,u=o.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,c);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){let m=u[h],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=A.get(a);o&&(n.deleteBuffer(o.buffer),A.delete(a))}function r(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=A.get(a);(!c||c.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=A.get(a);if(l===void 0)A.set(a,t(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(l.buffer,a,o),l.version=a.version}}return{get:i,remove:s,update:r}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Vd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform float backgroundBlurriness;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,ag=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Dd,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Id,alphatest_fragment:Bd,alphatest_pars_fragment:Ld,aomap_fragment:Nd,aomap_pars_fragment:Hd,batching_pars_vertex:Ud,batching_vertex:Od,begin_vertex:Fd,beginnormal_vertex:zd,bsdfs:Gd,iridescence_fragment:kd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:qd,color_fragment:Zd,color_pars_fragment:Jd,color_pars_vertex:Kd,color_vertex:$d,common:Qd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Ap,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:yp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:xp,lights_toon_fragment:vp,lights_toon_pars_fragment:Mp,lights_phong_fragment:wp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Ep,lights_fragment_begin:Tp,lights_fragment_maps:Pp,lights_fragment_end:Dp,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Lp,map_fragment:Np,map_pars_fragment:Hp,map_particle_fragment:Up,map_particle_pars_fragment:Op,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:zp,morphinstance_vertex:Gp,morphcolor_vertex:kp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:Yp,normal_fragment_maps:qp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Am,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:am,roughnessmap_fragment:om,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:xm,tonemapping_fragment:ym,tonemapping_pars_fragment:vm,transmission_fragment:Mm,transmission_pars_fragment:wm,uv_pars_fragment:bm,uv_pars_vertex:Sm,uv_vertex:Em,worldpos_vertex:Tm,background_vert:Pm,background_frag:Dm,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Im,cube_frag:Bm,depth_vert:Lm,depth_frag:Nm,distance_vert:Hm,distance_frag:Um,equirect_vert:Om,equirect_frag:Fm,linedashed_vert:zm,linedashed_frag:Gm,meshbasic_vert:km,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:Ym,meshmatcap_frag:qm,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:$m,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:Ag,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:ag},CA={common:{diffuse:{value:new QA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new TA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new QA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new QA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new QA(16777215)},opacity:{value:1},center:{value:new TA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},_n={basic:{uniforms:ge([CA.common,CA.specularmap,CA.envmap,CA.aomap,CA.lightmap,CA.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ge([CA.common,CA.specularmap,CA.envmap,CA.aomap,CA.lightmap,CA.emissivemap,CA.bumpmap,CA.normalmap,CA.displacementmap,CA.fog,CA.lights,{emissive:{value:new QA(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ge([CA.common,CA.specularmap,CA.envmap,CA.aomap,CA.lightmap,CA.emissivemap,CA.bumpmap,CA.normalmap,CA.displacementmap,CA.fog,CA.lights,{emissive:{value:new QA(0)},specular:{value:new QA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ge([CA.common,CA.envmap,CA.aomap,CA.lightmap,CA.emissivemap,CA.bumpmap,CA.normalmap,CA.displacementmap,CA.roughnessmap,CA.metalnessmap,CA.fog,CA.lights,{emissive:{value:new QA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ge([CA.common,CA.aomap,CA.lightmap,CA.emissivemap,CA.bumpmap,CA.normalmap,CA.displacementmap,CA.gradientmap,CA.fog,CA.lights,{emissive:{value:new QA(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ge([CA.common,CA.bumpmap,CA.normalmap,CA.displacementmap,CA.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ge([CA.points,CA.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ge([CA.common,CA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ge([CA.common,CA.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ge([CA.common,CA.bumpmap,CA.normalmap,CA.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ge([CA.sprite,CA.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ge([CA.common,CA.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ge([CA.lights,CA.fog,{color:{value:new QA(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_n.physical={uniforms:ge([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new TA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new QA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new TA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new QA(0)},specularColor:{value:new QA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new TA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Go={r:0,b:0,g:0},og=new pt,Gu=new nt;Gu.set(-1,0,0,0,1,0,0,0,1);function lg(n,A,t,e,i,s){let r=new QA(0),a=i===!0?0:1,o,l,c=null,u=0,h=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let v=_.backgroundBlurriness>0;b=A.get(b,v)}return b}function m(_){let b=!1,v=f(_);v===null?p(r,a):v&&v.isColor&&(p(v,1),b=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,b){let v=f(b);v&&v.isCubeTexture?(l===void 0&&(l=new jA(new nn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:yi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gu),l.material.toneMapped=dt.getTransfer(v.colorSpace)!==wt,(c!==v||u!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=v,u=v.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new jA(new Wn(2,2),new qe({name:"BackgroundMaterial",uniforms:yi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=dt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||u!==v.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,c=v,u=v.version,h=n.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))}function p(_,b){_.getRGB(Go,cc(n)),t.buffers.color.setClear(Go.r,Go.g,Go.b,b,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,b=1){r.set(_),a=b,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(r,a)},render:m,addToRenderList:x,dispose:d}}function cg(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=h(null),s=i,r=!1;function a(L,F,k,C,Y){let j=!1,J=u(L,C,k,F);s!==J&&(s=J,l(s.object)),j=f(L,C,k,Y),j&&m(L,C,k,Y),Y!==null&&A.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,v(L,F,k,C),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(Y).buffer))}function o(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function u(L,F,k,C){let Y=C.wireframe===!0,j=e[F.id];j===void 0&&(j={},e[F.id]=j);let J=L.isInstancedMesh===!0?L.id:0,uA=j[J];uA===void 0&&(uA={},j[J]=uA);let AA=uA[k.id];AA===void 0&&(AA={},uA[k.id]=AA);let oA=AA[Y];return oA===void 0&&(oA=h(o()),AA[Y]=oA),oA}function h(L){let F=[],k=[],C=[];for(let Y=0;Y<t;Y++)F[Y]=0,k[Y]=0,C[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,F,k,C){let Y=s.attributes,j=F.attributes,J=0,uA=k.getAttributes();for(let AA in uA)if(uA[AA].location>=0){let cA=Y[AA],FA=j[AA];if(FA===void 0&&(AA==="instanceMatrix"&&L.instanceMatrix&&(FA=L.instanceMatrix),AA==="instanceColor"&&L.instanceColor&&(FA=L.instanceColor)),cA===void 0||cA.attribute!==FA||FA&&cA.data!==FA.data)return!0;J++}return s.attributesNum!==J||s.index!==C}function m(L,F,k,C){let Y={},j=F.attributes,J=0,uA=k.getAttributes();for(let AA in uA)if(uA[AA].location>=0){let cA=j[AA];cA===void 0&&(AA==="instanceMatrix"&&L.instanceMatrix&&(cA=L.instanceMatrix),AA==="instanceColor"&&L.instanceColor&&(cA=L.instanceColor));let FA={};FA.attribute=cA,cA&&cA.data&&(FA.data=cA.data),Y[AA]=FA,J++}s.attributes=Y,s.attributesNum=J,s.index=C}function x(){let L=s.newAttributes;for(let F=0,k=L.length;F<k;F++)L[F]=0}function p(L){d(L,0)}function d(L,F){let k=s.newAttributes,C=s.enabledAttributes,Y=s.attributeDivisors;k[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),Y[L]!==F&&(n.vertexAttribDivisor(L,F),Y[L]=F)}function _(){let L=s.newAttributes,F=s.enabledAttributes;for(let k=0,C=F.length;k<C;k++)F[k]!==L[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function b(L,F,k,C,Y,j,J){J===!0?n.vertexAttribIPointer(L,F,k,Y,j):n.vertexAttribPointer(L,F,k,C,Y,j)}function v(L,F,k,C){x();let Y=C.attributes,j=k.getAttributes(),J=F.defaultAttributeValues;for(let uA in j){let AA=j[uA];if(AA.location>=0){let oA=Y[uA];if(oA===void 0&&(uA==="instanceMatrix"&&L.instanceMatrix&&(oA=L.instanceMatrix),uA==="instanceColor"&&L.instanceColor&&(oA=L.instanceColor)),oA!==void 0){let cA=oA.normalized,FA=oA.itemSize,qA=A.get(oA);if(qA===void 0)continue;let rA=qA.buffer,SA=qA.type,HA=qA.bytesPerElement,kA=SA===n.INT||SA===n.UNSIGNED_INT||oA.gpuType===eo;if(oA.isInterleavedBufferAttribute){let DA=oA.data,At=DA.isInterleavedBuffer===!0?DA.stride:DA.itemSize,It=oA.offset;if(DA.isInstancedInterleavedBuffer||DA.isInstancedBufferAttribute){for(let GA=0;GA<AA.locationSize;GA++)d(AA.location+GA,DA.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=DA.meshPerAttribute*DA.count)}else for(let GA=0;GA<AA.locationSize;GA++)p(AA.location+GA);n.bindBuffer(n.ARRAY_BUFFER,rA);for(let GA=0;GA<AA.locationSize;GA++)b(AA.location+GA,FA/AA.locationSize,SA,cA,At*HA,(It+FA/AA.locationSize*GA)*HA,kA)}else{if(oA.isInstancedBufferAttribute){for(let DA=0;DA<AA.locationSize;DA++)d(AA.location+DA,oA.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=oA.meshPerAttribute*oA.count)}else for(let DA=0;DA<AA.locationSize;DA++)p(AA.location+DA);n.bindBuffer(n.ARRAY_BUFFER,rA);for(let DA=0;DA<AA.locationSize;DA++)b(AA.location+DA,FA/AA.locationSize,SA,cA,FA*HA,FA/AA.locationSize*DA*HA,kA)}}else if(J!==void 0){let cA=J[uA];if(cA!==void 0)switch(cA.length){case 2:n.vertexAttrib2fv(AA.location,cA);break;case 3:n.vertexAttrib3fv(AA.location,cA);break;case 4:n.vertexAttrib4fv(AA.location,cA);break;default:n.vertexAttrib1fv(AA.location,cA)}}}}_()}function P(){U();for(let L in e){let F=e[L];for(let k in F){let C=F[k];for(let Y in C){let j=C[Y];for(let J in j)c(j[J].object),delete j[J];delete C[Y]}}delete e[L]}}function T(L){if(e[L.id]===void 0)return;let F=e[L.id];for(let k in F){let C=F[k];for(let Y in C){let j=C[Y];for(let J in j)c(j[J].object),delete j[J];delete C[Y]}}delete e[L.id]}function g(L){for(let F in e){let k=e[F];for(let C in k){let Y=k[C];if(Y[L.id]===void 0)continue;let j=Y[L.id];for(let J in j)c(j[J].object),delete j[J];delete Y[L.id]}}}function S(L){for(let F in e){let k=e[F],C=L.isInstancedMesh===!0?L.id:0,Y=k[C];if(Y!==void 0){for(let j in Y){let J=Y[j];for(let uA in J)c(J[uA].object),delete J[uA];delete Y[j]}delete k[C],Object.keys(k).length===0&&delete e[F]}}}function U(){R(),r=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function hg(n,A,t){let e;function i(o){e=o}function s(o,l){n.drawArrays(e,o,l),t.update(l,e,1)}function r(o,l,c){c!==0&&(n.drawArraysInstanced(e,o,l,c),t.update(l,e,c))}function a(o,l,c){if(c===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,o,0,l,0,c);let h=0;for(let f=0;f<c;f++)h+=l[f];t.update(h,e,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function ug(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let g=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(g){return!(g!==on&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===an&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(g!==Ee&&g!==Ze&&!S&&e.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=o(l);c!==l&&(XA("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&XA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&XA("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:P,samples:T}}function fg(n){let A=this,t=null,e=0,i=!1,s=!1,r=new Ne,a=new nt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||e!==0||i;return i=h,e=u.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!i||m===null||m.length===0||s&&!p)s?c(null):l();else{let _=s?0:e,b=_*4,v=d.clippingState||null;o.value=v,v=c(m,h,b,f);for(let P=0;P!==b;++P)v[P]=t[P];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function c(u,h,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=o.value,m!==!0||p===null){let d=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,v=f;b!==x;++b,v+=4)r.copy(u[b]).applyMatrix4(_,a),r.normal.toArray(p,v),p[v+3]=r.constant}o.value=p,o.needsUpdate=!0}return A.numPlanes=x,A.numIntersection=0,p}}var Mr=class extends He{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new Vs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),s=new qe({name:"CubemapFromEquirect",uniforms:yi(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Me,blending:pi});s.uniforms.tEquirect.value=t;let r=new jA(i,s),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=ve),new ls(1,10,this).update(A,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,t=!0,e=!0,i=!0){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(t,e,i);A.setRenderTarget(s)}},xu=256,dg=3,pg=20,ku=256,Vu=16,mg=3,gg=new I,_g=new QA,Vo=class n{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new jA(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,t=0,e=.1,i=100,s={}){let{size:r=256,position:a=gg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,h=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,x=A.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(A.background=o.getClearColor(_g));let p=new ls(e,i,c);return p.position.copy(a),p.update(o,A),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=f,o.autoClearStencil=m,A.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(A,t){return t>0?1-Math.sqrt(1-A/t):0}_setSize(A){this._cubeSize=Math.max(xu,rc(A))}_fromTexture(A,t){A.mapping===_i||A.mapping===hs?this._setSize(A.image.length===0?xu:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let e=t||this._allocateTarget();return this._textureToCubemap(A),this._applyPMREM(e),e}_allocateTarget(){let A=this._cubeSize,t=yu(A,!1,!1),e=Math.log2(A)-dg;for(let i=0;i<=e;i++)t.texture.mipmaps.push({width:A>>i,height:A>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(A=!1){let t=this._cubeSize,e=this._sourceTarget;return(e===null||e.width!==t||A&&e.depthBuffer===!1)&&(e!==null&&e.dispose(),this._sourceTarget=yu(t,!0,A)),this._sourceTarget}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(A,t,e){let i=this._boxMesh,s=this._cubeCamera;i.material=e,s.renderTarget=A,s.activeMipmapLevel=t;let r=A.width>>t;A.viewport.set(0,0,r,r),s.update(this._renderer,i),A.viewport.set(0,0,A.width,A.height)}_textureToCubemap(A){let t;A.mapping===_i||A.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu()),t=this._equirectMaterial),t.uniforms.envMap.value=A,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=xg(),this._integrationMaterial=yg());let t=this._cubeSize,e=A.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Vu);for(let r=0;r<=e;r++){let a=n.lodToRoughness(r,e);if(r>e-mg)s.roughness.value=a,this._renderCube(A,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(ku*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._renderCube(A,r,this._ggxMaterial)}}}_blur(A,t){this._blurMaterial===null&&(this._blurMaterial=vg());let e=this._blurMaterial,i=e.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(A,0,e),i.envMap.value=A.texture,this._renderCube(s,0,e)}};function yu(n,A,t){return new Mr(n,{minFilter:Cn,generateMipmaps:A,type:an,colorSpace:Bs,depthBuffer:t})}function wr(n,A,t){return new qe({name:n,uniforms:A,vertexShader:at.cube_vert,fragmentShader:t,side:Me,blending:pi,depthTest:!1,depthWrite:!1})}function xg(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function yg(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function vg(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pg}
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
	`)}function vu(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mg(n){let A=new WeakMap,t=new WeakMap,e=null;function i(h,f=!1){return h==null?null:f?r(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===ja||f===Ao)if(A.has(h)){let m=A.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Mr(m.height);return x.fromEquirectangularTexture(n,h),A.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===ja||f===Ao,x=f===_i||f===hs;if(m||x){let p=t.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return e===null&&(e=new Vo(n)),p=m?e.fromEquirectangular(h,p):e.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return m&&_&&_.height>0||x&&_&&o(_)?(e===null&&(e=new Vo(n)),p=m?e.fromEquirectangular(h):e.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function a(h,f){return f===ja?h.mapping=_i:f===Ao&&(h.mapping=hs),h}function o(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=A.get(f);m!==void 0&&(A.delete(f),m.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){A=new WeakMap,t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:u}}function wg(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i=n.getExtension(e);return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&Ps("WebGLRenderer: "+e+" extension not supported."),i}}}function bg(n,A,t,e){let i={},s=new WeakMap,r=new FinalizationRegistry(m=>delete i[m]);function a(m){o(m.target)}function o(m){m.index!==null&&A.remove(m.index);for(let p in m.attributes)A.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],r.unregister(m);let x=s.get(m);x&&(A.remove(x),s.delete(m)),e.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function c(m){let x=m.attributes;for(let p in x)A.update(x[p],n.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,d=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,b=p.count>=65535?Fs:Os,v=new b(Math.ceil(_/3)*6,1),P=v.array;if(x!==null){let g=x.array;d=x.version;for(let S=0,U=0;S<_;S+=3){let R=g[S+0],L=g[S+1],F=g[S+2];P[U++]=R,P[U++]=L,P[U++]=L,P[U++]=F,P[U++]=F,P[U++]=R}}else{d=p.version;for(let g=0,S=0;g<_;g+=3){let U=g+0,R=g+1,L=g+2;P[S++]=U,P[S++]=R,P[S++]=R,P[S++]=L,P[S++]=L,P[S++]=U}}v.version=d;let T=s.get(m);T&&A.remove(T),s.set(m,v)}function h(m){let x=s.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return s.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&o(x)}}return{get:l,update:c,getWireframeAttribute:h,dispose:f}}function Sg(n,A,t){let e;function i(u){e=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function o(u,h){n.drawElements(e,h,s,u*r),t.update(h,e,1)}function l(u,h,f){f!==0&&(n.drawElementsInstanced(e,h,s,u*r,f),t.update(h,e,f))}function c(u,h,f){if(f===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,h,0,s,u,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,e,1)}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Eg(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:KA("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function Tg(n,A,t){let e=new WeakMap,i=new Ht;function s(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=e.get(a);if(h===void 0||h.count!==u){let U=function(){g.dispose(),e.delete(a),a.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,P=1;v>A.maxTextureSize&&(P=Math.ceil(v/A.maxTextureSize),v=A.maxTextureSize);let T=new Float32Array(v*P*4*u),g=new Hs(T,v,P,u);g.type=Ze,g.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let L=p[R],F=d[R],k=_[R],C=v*P*4*R;for(let Y=0;Y<L.count;Y++){let j=Y*S;f===!0&&(i.fromBufferAttribute(L,Y),T[C+j+0]=i.x,T[C+j+1]=i.y,T[C+j+2]=i.z,T[C+j+3]=0),m===!0&&(i.fromBufferAttribute(F,Y),T[C+j+4]=i.x,T[C+j+5]=i.y,T[C+j+6]=i.z,T[C+j+7]=0),x===!0&&(i.fromBufferAttribute(k,Y),T[C+j+8]=i.x,T[C+j+9]=i.y,T[C+j+10]=i.z,T[C+j+11]=k.itemSize===4?i.w:1)}}h={count:u,texture:g,size:new TA(v,P)},e.set(a,h),a.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Pg(n,A,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=A.get(l,u);if(s.get(h)!==c&&(A.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Dg={[Gl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function Rg(n,A,t,e,i,s){let r=new He(A,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,o=null,l=null,c=new Pt;c.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new et([0,2,0,0,2,0],2));let u=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new jA(c,u),f=new rr(-1,1,1,-1,0,1),m=null,x=null,p=!1,d,_=null,b=[],v=!1;this.setSize=function(P,T){r.setSize(P,T),a!==null&&a.setSize(P,T),o!==null&&o.setSize(P,T);for(let g=0;g<b.length;g++){let S=b[g];S.setSize&&S.setSize(P,T)}},this.setEffects=function(P){b=P,v=b.length>0&&b[0].isRenderPass===!0;let T=r.width,g=r.height;b.length>0&&a===null&&(a=new He(T,g,{type:an,depthBuffer:!1,stencilBuffer:!1}),o=new He(T,g,{type:an,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(U=>U.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&l===null&&(l=new Pn(T,g),s===!0&&(l.format=In,l.type=xi)),r.dispose(),r.depthTexture=S?l:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let U=0;U<b.length;U++){let R=b[U];R.setSize&&R.setSize(T,g),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(P,T){if(p||P.toneMapping===mn&&b.length===0)return!1;if(_=T,T!==null){let g=T.width,S=T.height;(r.width!==g||r.height!==S)&&this.setSize(g,S)}return v===!1&&P.setRenderTarget(r),d=P.toneMapping,P.toneMapping=mn,!0},this.hasRenderPass=function(){return v},this.end=function(P,T){P.toneMapping=d,p=!0;let g=r,S=a;for(let U=0;U<b.length;U++){let R=b[U];R.enabled!==!1&&(R.render(P,S,g,T),R.needsSwap!==!1&&(g=S,S=S===a?o:a))}if(m!==P.outputColorSpace||x!==P.toneMapping){m=P.outputColorSpace,x=P.toneMapping,u.defines={},dt.getTransfer(m)===wt&&(u.defines.SRGB_TRANSFER="");let U=Dg[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,P.setRenderTarget(_),P.render(h,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),o!==null&&o.dispose(),c.dispose(),u.dispose()}}var Wu=new ae,Xu=new Pn(1,1),Yu=new Ws(1),qu=new Hs,Zu=new Ma,Ju=new Vs,wu=[],bu=[],Su=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function ds(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=wu[i];if(s===void 0&&(s=new Float32Array(i),wu[i]=s),A!==0){e.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=t,n[r].toArray(s,a)}return s}function $t(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function Qt(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function Xo(n,A){let t=bu[A];t===void 0&&(t=new Int32Array(A),bu[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function Cg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function Ig(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if($t(t,A))return;n.uniform2fv(this.addr,A),Qt(t,A)}}function Bg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if($t(t,A))return;n.uniform3fv(this.addr,A),Qt(t,A)}}function Lg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if($t(t,A))return;n.uniform4fv(this.addr,A),Qt(t,A)}}function Ng(n,A){let t=this.cache,e=A.elements;if(e===void 0){if($t(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),Qt(t,A)}else{if($t(t,e))return;Tu.set(e),n.uniformMatrix2fv(this.addr,!1,Tu),Qt(t,e)}}function Hg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if($t(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),Qt(t,A)}else{if($t(t,e))return;Eu.set(e),n.uniformMatrix3fv(this.addr,!1,Eu),Qt(t,e)}}function Ug(n,A){let t=this.cache,e=A.elements;if(e===void 0){if($t(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),Qt(t,A)}else{if($t(t,e))return;Su.set(e),n.uniformMatrix4fv(this.addr,!1,Su),Qt(t,e)}}function Og(n,A){let t=this.cache;t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function Fg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if($t(t,A))return;n.uniform2iv(this.addr,A),Qt(t,A)}}function zg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if($t(t,A))return;n.uniform3iv(this.addr,A),Qt(t,A)}}function Gg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if($t(t,A))return;n.uniform4iv(this.addr,A),Qt(t,A)}}function kg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function Vg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if($t(t,A))return;n.uniform2uiv(this.addr,A),Qt(t,A)}}function Wg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if($t(t,A))return;n.uniform3uiv(this.addr,A),Qt(t,A)}}function Xg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if($t(t,A))return;n.uniform4uiv(this.addr,A),Qt(t,A)}}function Yo(n){return n.version===0&&(n.compareFunction=ec,n.needsUpdate=!0),n}function Yg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=Yo(Xu):s=Wu,t.setTexture2D(A||s,i)}function qg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||Zu,i)}function Zg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Yo(Yu):s=Ju,t.setTextureCube(A||s,i)}function Jg(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||qu,i)}function Kg(n){switch(n){case 5126:return Cg;case 35664:return Ig;case 35665:return Bg;case 35666:return Lg;case 35674:return Ng;case 35675:return Hg;case 35676:return Ug;case 5124:case 35670:return Og;case 35667:case 35671:return Fg;case 35668:case 35672:return zg;case 35669:case 35673:return Gg;case 5125:return kg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function $g(n,A){n.uniform1fv(this.addr,A)}function Qg(n,A){let t=ds(A,this.size,2);n.uniform2fv(this.addr,t)}function jg(n,A){let t=ds(A,this.size,3);n.uniform3fv(this.addr,t)}function A0(n,A){let t=ds(A,this.size,4);n.uniform4fv(this.addr,t)}function t0(n,A){let t=ds(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e0(n,A){let t=ds(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function n0(n,A){let t=ds(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i0(n,A){n.uniform1iv(this.addr,A)}function s0(n,A){n.uniform2iv(this.addr,A)}function r0(n,A){n.uniform3iv(this.addr,A)}function a0(n,A){n.uniform4iv(this.addr,A)}function o0(n,A){n.uniform1uiv(this.addr,A)}function l0(n,A){n.uniform2uiv(this.addr,A)}function c0(n,A){n.uniform3uiv(this.addr,A)}function h0(n,A){n.uniform4uiv(this.addr,A)}function u0(n,A,t){let e=this.cache,i=A.length,s=Xo(t,i);$t(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Yo(Xu):r=Wu;for(let a=0;a!==i;++a)t.setTexture2D(A[a]||r,s[a])}function f0(n,A,t){let e=this.cache,i=A.length,s=Xo(t,i);$t(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));for(let r=0;r!==i;++r)t.setTexture3D(A[r]||Zu,s[r])}function d0(n,A,t){let e=this.cache,i=A.length,s=Xo(t,i);$t(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yo(Yu):r=Ju;for(let a=0;a!==i;++a)t.setTextureCube(A[a]||r,s[a])}function p0(n,A,t){let e=this.cache,i=A.length,s=Xo(t,i);$t(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));for(let r=0;r!==i;++r)t.setTexture2DArray(A[r]||qu,s[r])}function m0(n){switch(n){case 5126:return $g;case 35664:return Qg;case 35665:return jg;case 35666:return A0;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}var vc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}},Mc=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m0(t.type)}},wc=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,t[a.id],e)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Pu(n,A){n.seq.push(A),n.map[A.id]=A}function g0(n,A,t){let e=n.name,i=e.length;for(xc.lastIndex=0;;){let s=xc.exec(e),r=xc.lastIndex,a=s[1],o=s[2]==="]",l=s[3];if(o&&(a=a|0),l===void 0||l==="["&&r+2===i){Pu(t,l===void 0?new vc(a,n,A):new Mc(a,n,A));break}else{let u=t.map[a];u===void 0&&(u=new wc(a),Pu(t,u)),t=u}}}var fs=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let a=A.getActiveUniform(t,r),o=A.getUniformLocation(t,a.name);g0(a,o,this)}let i=[],s=[];for(let r of this.seq)r.type===A.SAMPLER_2D_SHADOW||r.type===A.SAMPLER_CUBE_SHADOW||r.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=e[a.id];o.needsUpdate!==!1&&a.setValue(A,o.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in t&&e.push(r)}return e}};function Du(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var _0=37297,x0=0;function y0(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let r=i;r<s;r++){let a=r+1;e.push(`${a===A?">":" "} ${a}: ${t[r]}`)}return e.join(`
`)}var Ru=new nt;function v0(n){dt._getMatrix(Ru,dt.workingColorSpace,n);let A=`mat3( ${Ru.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ls:return[A,"LinearTransferOETF"];case wt:return[A,"sRGBTransferOETF"];default:return XA("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function Cu(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),s=(n.getShaderInfoLog(A)||"").trim();if(e&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+y0(n.getShaderSource(A),a)}else return s}function M0(n,A){let t=v0(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w0={[Gl]:"Linear",[kl]:"Reinhard",[Vl]:"Cineon",[hr]:"ACESFilmic",[Xl]:"AgX",[Yl]:"Neutral",[Wl]:"Custom"};function b0(n,A){let t=w0[A];return t===void 0?(XA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ko=new I;function S0(){dt.getLuminanceCoefficients(ko);let n=ko.x.toFixed(4),A=ko.y.toFixed(4),t=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function T0(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function P0(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:a}}return t}function vr(n){return n!==""}function Iu(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function Bu(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(n){return n.replace(D0,R0)}function R0(n,A){let t=at[A];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return bc(t)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(n){return n.replace(C0,I0)}function I0(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Nu(n){let A=`precision ${n.precision} float;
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
#define LOW_PRECISION`),A}var B0={[di]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function L0(n){return B0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N0={[hs]:"ENVMAP_MODE_REFRACTION"};function H0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":N0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U0={[Qa]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function O0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":U0[n.combine]||"ENVMAP_BLENDING_NONE"}function F0(n,A,t,e){let i=n.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,o=L0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=H0(t),u=O0(t),h=E0(t),f=T0(s),m=i.createProgram(),x,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(x=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?at.tonemapping_pars_fragment:"",t.toneMapping!==mn?b0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,M0("linearToOutputTexel",t.outputColorSpace),S0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),r=bc(r),r=Iu(r,t),r=Bu(r,t),a=bc(a),a=Iu(a,t),a=Bu(a,t),r=Lu(r),a=Lu(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+x+r,b=d+p+a,v=Du(i,i.VERTEX_SHADER,_),P=Du(i,i.FRAGMENT_SHADER,b);i.attachShader(m,v),i.attachShader(m,P),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(R){if(n.debug.checkShaderErrors){let L=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(v)||"",k=i.getShaderInfoLog(P)||"",C=L.trim(),Y=F.trim(),j=k.trim(),J=!0,uA=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,v,P);else{let AA=Cu(i,v,"vertex"),oA=Cu(i,P,"fragment");KA("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+AA+`
`+oA)}else C!==""?XA("WebGLProgram: Program Info Log:",C):(Y===""||j==="")&&(uA=!1);uA&&(R.diagnostics={runnable:J,programLog:C,vertexShader:{log:Y,prefix:x},fragmentShader:{log:j,prefix:p}})}i.deleteShader(v),i.deleteShader(P),g=new fs(i,m),S=P0(i,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,_0)),U},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x0++,this.cacheKey=A,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=P,this}var z0=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,t,e){let i=this._getShaderCacheForMaterial(A);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new Ec(A),t.set(A,e)),e}},Ec=class{constructor(A){this.id=z0++,this.code=A,this.usedTimes=0}};function G0(n){return n===Ai||n===gr||n===_r}function k0(n,A,t,e,i,s){let r=new As,a=new Sc,o=new Set,l=[],c=new Map,u=e.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return o.add(g),g===0?"uv":`uv${g}`}function m(g,S,U,R,L,F){let k=R.fog,C=L.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=A.get(g.envMap||Y,j),uA=h[g.type],AA=e.precision;g.precision!==null&&(AA=e.getMaxPrecision(g.precision),AA!==g.precision&&XA("WebGLProgram.getParameters:",g.precision,"not supported, using",AA,"instead."));let oA=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,cA=oA!==void 0?oA.length:0,FA=0;C.morphAttributes.position!==void 0&&(FA=1),C.morphAttributes.normal!==void 0&&(FA=2),C.morphAttributes.color!==void 0&&(FA=3);let qA,rA,SA,HA;if(uA){let wA=_n[uA];qA=wA.vertexShader,rA=wA.fragmentShader}else{qA=g.vertexShader,rA=g.fragmentShader;let wA=a.getVertexShaderStage(g),gt=a.getFragmentShaderStage(g);a.update(g,wA,gt),SA=wA.id,HA=gt.id}let kA=n.getRenderTarget(),DA=n.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,GA=!!g.map,ct=!!g.matcap,mt=!!J,ot=mt&&J.isPMREMTexture===!0,ZA=!!g.aoMap,Dt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,De=!!g.displacementMap,Ot=!!g.emissiveMap,te=!!g.metalnessMap,we=!!g.roughnessMap,Ft=g.anisotropy>0,z=g.clearcoat>0,be=g.diffuseRoughness>0,Rt=g.dispersion>0,St=g.retroreflectivity>0,vA=g.iridescence>0,kt=g.sheen>0,VA=g.transmission>0,YA=Ft&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,y=z&&!!g.clearcoatNormalMap,X=z&&!!g.clearcoatRoughnessMap,dA=be&&!!g.diffuseRoughnessMap,aA=vA&&!!g.iridescenceMap,xA=vA&&!!g.iridescenceThicknessMap,gA=kt&&!!g.sheenColorMap,V=kt&&!!g.sheenRoughnessMap,nA=!!g.specularMap,pA=!!g.specularColorMap,N=!!g.specularIntensityMap,sA=VA&&!!g.transmissionMap,Q=VA&&!!g.thicknessMap,yA=!!g.gradientMap,mA=!!g.alphaMap,fA=g.alphaTest>0,RA=!!g.alphaHash,it=!!g.extensions,hA=mn;g.toneMapped&&(kA===null||kA.isXRRenderTarget===!0)&&(hA=n.toneMapping);let NA=ot?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,$A={shaderID:uA,shaderType:g.type,shaderName:g.name,vertexShader:qA,fragmentShader:rA,defines:g.defines,customVertexShaderID:SA,customFragmentShaderID:HA,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:AA,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,outputColorSpace:kA===null?n.outputColorSpace:kA.isXRRenderTarget===!0?kA.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:GA,matcap:ct,envMap:mt,envMapMode:mt&&J.mapping,envMapPMREM:ot,envMapMaxLod:ot?NA.length-1:null,envMapSize:ot?NA[0].width:null,aoMap:ZA,lightMap:Dt,bumpMap:Vt,normalMap:bt,displacementMap:De,emissiveMap:Ot,normalMapObjectSpace:bt&&g.normalMapType===jh,normalMapTangentSpace:bt&&g.normalMapType===xr,packedNormalMap:bt&&g.normalMapType===xr&&G0(g.normalMap.format),metalnessMap:te,roughnessMap:we,anisotropy:Ft,anisotropyMap:YA,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:be,diffuseRoughnessMap:dA,dispersion:Rt,retroreflection:St,iridescence:vA,iridescenceMap:aA,iridescenceThicknessMap:xA,sheen:kt,sheenColorMap:gA,sheenRoughnessMap:V,specularMap:nA,specularColorMap:pA,specularIntensityMap:N,transmission:VA,transmissionMap:sA,thicknessMap:Q,gradientMap:yA,opaque:g.transparent===!1&&g.blending===jn&&g.alphaToCoverage===!1,alphaMap:mA,alphaTest:fA,alphaHash:RA,combine:g.combine,mapUv:GA&&f(g.map.channel),aoMapUv:ZA&&f(g.aoMap.channel),lightMapUv:Dt&&f(g.lightMap.channel),bumpMapUv:Vt&&f(g.bumpMap.channel),normalMapUv:bt&&f(g.normalMap.channel),displacementMapUv:De&&f(g.displacementMap.channel),emissiveMapUv:Ot&&f(g.emissiveMap.channel),metalnessMapUv:te&&f(g.metalnessMap.channel),roughnessMapUv:we&&f(g.roughnessMap.channel),anisotropyMapUv:YA&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dA&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:aA&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xA&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gA&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(g.sheenRoughnessMap.channel),specularMapUv:nA&&f(g.specularMap.channel),specularColorMapUv:pA&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:sA&&f(g.transmissionMap.channel),thicknessMapUv:Q&&f(g.thicknessMap.channel),alphaMapUv:mA&&f(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(bt||Ft),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(GA||mA),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:DA,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:cA,morphTextureStride:FA,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(wA=>wA.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:hA,decodeVideoTexture:GA&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Kt,flipSided:g.side===Me,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:it&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&g.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $A.vertexUv1s=o.has(1),$A.vertexUv2s=o.has(2),$A.vertexUv3s=o.has(3),o.clear(),$A}function x(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)S.push(U),S.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(S,g),d(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){let S=h[g.type],U;if(S){let R=_n[S];U=mu.clone(R.uniforms)}else U=g.uniforms;return U}function b(g,S){let U=c.get(S);return U!==void 0?++U.usedTimes:(U=new F0(n,S,g,i),l.push(U),c.set(S,U)),U}function v(g){if(--g.usedTimes===0){let S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:P,programs:l,dispose:T}}function V0(){let n=new WeakMap;function A(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function W0(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function Hu(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function Uu(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,x,p,d){let _=n[A];return _===void 0?(_={id:h.id,object:h,geometry:f,material:m,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:d},n[A]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=m,_.materialVariant=r(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=p,_.group=d),A++,_}function o(h,f,m,x,p,d,_){_.reversedDepth===!0&&(p=-p);let b=a(h,f,m,x,p,d);m.transmission>0?e.push(b):m.transparent===!0?i.push(b):t.push(b)}function l(h,f,m,x,p,d){let _=a(h,f,m,x,p,d);m.transmission>0?e.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function c(h,f){t.length>1&&t.sort(h||W0),e.length>1&&e.sort(f||Hu),i.length>1&&i.sort(f||Hu)}function u(){for(let h=A,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:o,unshift:l,finish:u,sort:c}}function X0(){let n=new WeakMap;function A(e,i){let s=n.get(e),r;return s===void 0?(r=new Uu,n.set(e,[r])):i>=s.length?(r=new Uu,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:A,dispose:t}}function Y0(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new QA};break;case"SpotLight":t={position:new I,direction:new I,color:new QA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new QA,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new QA,groundColor:new QA};break;case"RectAreaLight":t={color:new QA,position:new I,halfWidth:new I,halfHeight:new I};break}return n[A.id]=t,t}}}function q0(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new TA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var Z0=0;function J0(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function K0(n){let A=new Y0,t=q0(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)e.probe.push(new I);let i=new I,s=new pt,r=new pt;function a(l){let c=0,u=0,h=0;for(let F=0;F<9;F++)e.probe[F].set(0,0,0);let f=0,m=0,x=0,p=0,d=0,_=0,b=0,v=0,P=0,T=0,g=0,S=0,U=0,R=0;l.sort(J0);for(let F=0,k=l.length;F<k;F++){let C=l[F],Y=C.color,j=C.intensity,J=C.distance,uA=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ai?uA=C.shadow.map.texture:uA=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=Y.r*j,u+=Y.g*j,h+=Y.b*j;else if(C.isLightProbe){for(let AA=0;AA<9;AA++)e.probe[AA].addScaledVector(C.sh.coefficients[AA],j);R++}else if(C.isSunLight){let AA=A.get(C);if(AA.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let oA=C.shadow,cA=t.get(C);cA.shadowIntensity=oA.intensity,cA.shadowBias=oA.bias,cA.shadowNormalBias=oA.normalBias,cA.shadowRadius=oA.radius,cA.shadowMapSize.copy(oA.mapSize).multiply(oA.getFrameExtents()),e.sunShadow[m]=cA,e.sunShadowMap[m]=uA;let FA=oA.getViewportCount();for(let qA=0;qA<FA;qA++)e.sunShadowMatrix[x+qA]=oA.getMatrix(qA),e.sunShadowCascade[x+qA]=oA._cascadeData[qA];x+=FA,m++}e.sun[f]=AA,f++}else if(C.isDirectionalLight){let AA=A.get(C);if(AA.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let oA=C.shadow,cA=t.get(C);cA.shadowIntensity=oA.intensity,cA.shadowBias=oA.bias,cA.shadowNormalBias=oA.normalBias,cA.shadowRadius=oA.radius,cA.shadowMapSize=oA.mapSize,e.directionalShadow[p]=cA,e.directionalShadowMap[p]=uA,e.directionalShadowMatrix[p]=C.shadow.matrix,P++}e.directional[p]=AA,p++}else if(C.isSpotLight){let AA=A.get(C);AA.position.setFromMatrixPosition(C.matrixWorld),AA.color.copy(Y).multiplyScalar(j),AA.distance=J,AA.coneCos=Math.cos(C.angle),AA.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),AA.decay=C.decay,e.spot[_]=AA;let oA=C.shadow;if(C.map&&(e.spotLightMap[S]=C.map,S++,oA.updateMatrices(C),C.castShadow&&U++),e.spotLightMatrix[_]=oA.matrix,C.castShadow){let cA=t.get(C);cA.shadowIntensity=oA.intensity,cA.shadowBias=oA.bias,cA.shadowNormalBias=oA.normalBias,cA.shadowRadius=oA.radius,cA.shadowMapSize=oA.mapSize,e.spotShadow[_]=cA,e.spotShadowMap[_]=uA,g++}_++}else if(C.isRectAreaLight){let AA=A.get(C);AA.color.copy(Y).multiplyScalar(j),AA.halfWidth.set(C.width*.5,0,0),AA.halfHeight.set(0,C.height*.5,0),e.rectArea[b]=AA,b++}else if(C.isPointLight){let AA=A.get(C);if(AA.color.copy(C.color).multiplyScalar(C.intensity),AA.distance=C.distance,AA.decay=C.decay,C.castShadow){let oA=C.shadow,cA=t.get(C);cA.shadowIntensity=oA.intensity,cA.shadowBias=oA.bias,cA.shadowNormalBias=oA.normalBias,cA.shadowRadius=oA.radius,cA.shadowMapSize=oA.mapSize,cA.shadowCameraNear=oA.camera.near,cA.shadowCameraFar=oA.camera.far,e.pointShadow[d]=cA,e.pointShadowMap[d]=uA,e.pointShadowMatrix[d]=C.shadow.matrix,T++}e.point[d]=AA,d++}else if(C.isHemisphereLight){let AA=A.get(C);AA.skyColor.copy(C.color).multiplyScalar(j),AA.groundColor.copy(C.groundColor).multiplyScalar(j),e.hemi[v]=AA,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=CA.LTC_FLOAT_1,e.rectAreaLTC2=CA.LTC_FLOAT_2):(e.rectAreaLTC1=CA.LTC_HALF_1,e.rectAreaLTC2=CA.LTC_HALF_2)),e.ambient[0]=c,e.ambient[1]=u,e.ambient[2]=h;let L=e.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==d||L.spotLength!==_||L.rectAreaLength!==b||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==P||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==S||L.numLightProbes!==R)&&(e.sun.length=f,e.directional.length=p,e.spot.length=_,e.rectArea.length=b,e.point.length=d,e.hemi.length=v,e.sunShadow.length=m,e.sunShadowMap.length=m,e.sunShadowMatrix.length=x,e.sunShadowCascade.length=x,e.directionalShadow.length=P,e.directionalShadowMap.length=P,e.directionalShadowMatrix.length=P,e.pointShadow.length=T,e.pointShadowMap.length=T,e.pointShadowMatrix.length=T,e.spotShadow.length=g,e.spotShadowMap.length=g,e.spotLightMatrix.length=g+S-U,e.spotLightMap.length=S,e.numSpotLightShadowsWithMaps=U,e.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=d,L.spotLength=_,L.rectAreaLength=b,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=P,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=S,L.numLightProbes=R,e.version=Z0++)}function o(l,c){let u=0,h=0,f=0,m=0,x=0,p=0,d=c.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let v=l[_];if(v.isSunLight){let P=e.sun[u];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(d),u++}else if(v.isDirectionalLight){let P=e.directional[h];P.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(d),h++}else if(v.isSpotLight){let P=e.spot[m];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(d),m++}else if(v.isRectAreaLight){let P=e.rectArea[x];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(d),r.identity(),s.copy(v.matrixWorld),s.premultiply(d),r.extractRotation(s),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let P=e.point[f];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(d),f++}else if(v.isHemisphereLight){let P=e.hemi[p];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:a,setupView:o,state:e}}function Ou(n){let A=new K0(n),t=[],e=[],i=[];function s(u){c.camera=u,t.length=0,e.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){e.push(u)}function o(){A.setup(t),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){A.setupView(t,u)}let c={lightsArray:t,shadowsArray:e,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $0(n){let A=new WeakMap;function t(i,s=0){let r=A.get(i),a;return r===void 0?(a=new Ou(n),A.set(i,[a])):s>=r.length?(a=new Ou(n),r.push(a)):a=r[s],a}function e(){A=new WeakMap}return{get:t,dispose:e}}var Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`,A1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],t1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Fu=new pt,yr=new I,yc=new I;function e1(n,A,t){let e=new kn,i=new TA,s=new TA,r=new Ht,a=new Ua,o=new Oa,l={},c=t.maxTextureSize,u={[Qn]:Me,[Me]:Qn,[Kt]:Kt},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new TA},radius:{value:4}},vertexShader:Q0,fragmentShader:j0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jA(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=di;let d=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Rh&&(XA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=di);let U=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=d!==this.type;k&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(Y=>Y.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,Y=T.length;C<Y;C++){let j=T[C],J=j.shadow;if(J===void 0){XA("WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let uA=J.getFrameExtents();i.multiply(uA),s.copy(J.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/uA.x),i.x=s.x*uA.x,J.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/uA.y),i.y=s.y*uA.y,J.mapSize.y=s.y));let AA=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=AA,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===cs){if(j.isPointLight){XA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new He(i.x,i.y,{format:Ai,type:an,minFilter:ve,magFilter:ve,generateMipmaps:!1}),J.map.texture.name=j.name+".shadowMap",J.map.depthTexture=new Pn(i.x,i.y,Ze),J.map.depthTexture.name=j.name+".shadowMapDepth",J.map.depthTexture.format=En,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=re,J.map.depthTexture.magFilter=re}else j.isPointLight?(J.map=new Mr(i.x),J.map.depthTexture=new Ws(i.x,rn)):(J.map=new He(i.x,i.y),J.map.depthTexture=new Pn(i.x,i.y,rn)),J.map.depthTexture.name=j.name+".shadowMap",J.map.depthTexture.format=En,this.type===di?(J.map.depthTexture.compareFunction=AA?tc:Ac,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=re,J.map.depthTexture.magFilter=re);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let oA=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();j.isPointLight!==!0&&J.updateMatrices(j,S);let cA=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let FA=0;FA<oA;FA++){let qA=J.getCamera(FA);if(j.isPointLight){let rA=J.camera,SA=J.matrix,HA=j.distance||rA.far;HA!==rA.far&&(rA.far=HA,rA.updateProjectionMatrix()),yr.setFromMatrixPosition(j.matrixWorld),rA.position.copy(yr),yc.copy(rA.position),yc.add(A1[FA]),rA.up.copy(t1[FA]),rA.lookAt(yc),rA.updateMatrixWorld(),SA.makeTranslation(-yr.x,-yr.y,-yr.z),Fu.multiplyMatrices(rA.projectionMatrix,rA.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Fu,rA.coordinateSystem,rA.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,FA),n.clear();else{FA===0&&(n.setRenderTarget(J.map),n.clear());let rA=J.getViewport(FA);r.set(s.x*rA.x,s.y*rA.y,s.x*rA.z,s.y*rA.w),F.viewport(r)}e=J.getFrustum(FA),v(g,S,qA,j,cA,this.type)}J.isPointLightShadow!==!0&&this.type===cs&&_(J,S),J.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(U,R,L)};function _(T,g){let S=A.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new He(i.x,i.y,{format:Ai,type:an}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,S,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,S,f,x,null)}function b(T,g,S,U){let R=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?o:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,k=g.uuid,C=l[F];C===void 0&&(C={},l[F]=C);let Y=C[k];Y===void 0&&(Y=R.clone(),C[k]=Y,g.addEventListener("dispose",P)),R=Y}if(R.visible=g.visible,R.wireframe=g.wireframe,U===cs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function v(T,g,S,U,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===cs)&&(!T.frustumCulled||T.intersectsFrustum(e))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=A.update(T),Y=T.material;if(Array.isArray(Y)){let j=C.groups;for(let J=0,uA=j.length;J<uA;J++){let AA=j[J],oA=Y[AA.materialIndex];if(oA&&oA.visible){let cA=b(T,oA,U,L);T.onBeforeShadow(n,T,g,S,C,cA,AA),n.renderBufferDirect(S,null,C,cA,T,AA),T.onAfterShadow(n,T,g,S,C,cA,AA)}}}else if(Y.visible){let j=b(T,Y,U,L);T.onBeforeShadow(n,T,g,S,C,j,null),n.renderBufferDirect(S,null,C,j,T,null),T.onAfterShadow(n,T,g,S,C,j,null)}}let k=T.children;for(let C=0,Y=k.length;C<Y;C++)v(k[C],g,S,U,R,L)}function P(T){T.target.removeEventListener("dispose",P);for(let S in l){let U=l[S],R=T.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function n1(n,A){function t(){let N=!1,sA=new Ht,Q=null,yA=new Ht(0,0,0,0);return{setMask:function(mA){Q!==mA&&!N&&(n.colorMask(mA,mA,mA,mA),Q=mA)},setLocked:function(mA){N=mA},setClear:function(mA,fA,RA,it,hA){hA===!0&&(mA*=it,fA*=it,RA*=it),sA.set(mA,fA,RA,it),yA.equals(sA)===!1&&(n.clearColor(mA,fA,RA,it),yA.copy(sA))},reset:function(){N=!1,Q=null,yA.set(-1,0,0,0)}}}function e(){let N=!1,sA=!1,Q=null,yA=null,mA=null;return{setReversed:function(fA){if(sA!==fA){let RA=A.get("EXT_clip_control");fA?RA.clipControlEXT(RA.LOWER_LEFT_EXT,RA.ZERO_TO_ONE_EXT):RA.clipControlEXT(RA.LOWER_LEFT_EXT,RA.NEGATIVE_ONE_TO_ONE_EXT),sA=fA;let it=mA;mA=null,this.setClear(it)}},getReversed:function(){return sA},setTest:function(fA){fA?DA(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(fA){Q!==fA&&!N&&(n.depthMask(fA),Q=fA)},setFunc:function(fA){if(sA&&(fA=lu[fA]),yA!==fA){switch(fA){case ha:n.depthFunc(n.NEVER);break;case ua:n.depthFunc(n.ALWAYS);break;case fa:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case da:n.depthFunc(n.EQUAL);break;case pa:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yA=fA}},setLocked:function(fA){N=fA},setClear:function(fA){mA!==fA&&(mA=fA,sA&&(fA=1-fA),n.clearDepth(fA))},reset:function(){N=!1,Q=null,yA=null,mA=null,sA=!1}}}function i(){let N=!1,sA=null,Q=null,yA=null,mA=null,fA=null,RA=null,it=null,hA=null;return{setTest:function(NA){N||(NA?DA(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(NA){sA!==NA&&!N&&(n.stencilMask(NA),sA=NA)},setFunc:function(NA,$A,wA){(Q!==NA||yA!==$A||mA!==wA)&&(n.stencilFunc(NA,$A,wA),Q=NA,yA=$A,mA=wA)},setOp:function(NA,$A,wA){(fA!==NA||RA!==$A||it!==wA)&&(n.stencilOp(NA,$A,wA),fA=NA,RA=$A,it=wA)},setLocked:function(NA){N=NA},setClear:function(NA){hA!==NA&&(n.clearStencil(NA),hA=NA)},reset:function(){N=!1,sA=null,Q=null,yA=null,mA=null,fA=null,RA=null,it=null,hA=null}}}let s=new t,r=new e,a=new i,o={},l=new WeakMap,c={},u={},h={},f=new WeakMap,m=[],x=null,p=!1,d=null,_=null,b=null,v=null,P=null,T=null,g=null,S=new QA(0,0,0),U=0,R=!1,L=null,F=null,k=null,C=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,uA=0,AA=n.getParameter(n.VERSION);AA.indexOf("WebGL")!==-1?(uA=parseFloat(/^WebGL (\d)/.exec(AA)[1]),J=uA>=1):AA.indexOf("OpenGL ES")!==-1&&(uA=parseFloat(/^OpenGL ES (\d)/.exec(AA)[1]),J=uA>=2);let oA=null,cA={},FA=n.getParameter(n.SCISSOR_BOX),qA=n.getParameter(n.VIEWPORT),rA=new Ht().fromArray(FA),SA=new Ht().fromArray(qA);function HA(N,sA,Q,yA){let mA=new Uint8Array(4),fA=n.createTexture();n.bindTexture(N,fA),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let RA=0;RA<Q;RA++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(sA,0,n.RGBA,1,1,yA,0,n.RGBA,n.UNSIGNED_BYTE,mA):n.texImage2D(sA+RA,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mA);return fA}let kA={};kA[n.TEXTURE_2D]=HA(n.TEXTURE_2D,n.TEXTURE_2D,1),kA[n.TEXTURE_CUBE_MAP]=HA(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kA[n.TEXTURE_2D_ARRAY]=HA(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kA[n.TEXTURE_3D]=HA(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),DA(n.DEPTH_TEST),r.setFunc(qi),Vt(!1),bt(Hl),DA(n.CULL_FACE),ZA(pi);function DA(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function At(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function It(N,sA){return h[N]!==sA?(n.bindFramebuffer(N,sA),h[N]=sA,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=sA),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=sA),!0):!1}function GA(N,sA){let Q=m,yA=!1;if(N){Q=f.get(sA),Q===void 0&&(Q=[],f.set(sA,Q));let mA=N.textures;if(Q.length!==mA.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let fA=0,RA=mA.length;fA<RA;fA++)Q[fA]=n.COLOR_ATTACHMENT0+fA;Q.length=mA.length,yA=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,yA=!0);yA&&n.drawBuffers(Q)}function ct(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let mt={[gi]:n.FUNC_ADD,[Ih]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};mt[Lh]=n.MIN,mt[Nh]=n.MAX;let ot={[Hh]:n.ZERO,[Uh]:n.ONE,[Oh]:n.SRC_COLOR,[Fl]:n.SRC_ALPHA,[Wh]:n.SRC_ALPHA_SATURATE,[kh]:n.DST_COLOR,[zh]:n.DST_ALPHA,[Fh]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[Vh]:n.ONE_MINUS_DST_COLOR,[Gh]:n.ONE_MINUS_DST_ALPHA,[Xh]:n.CONSTANT_COLOR,[Yh]:n.ONE_MINUS_CONSTANT_COLOR,[qh]:n.CONSTANT_ALPHA,[Zh]:n.ONE_MINUS_CONSTANT_ALPHA};function ZA(N,sA,Q,yA,mA,fA,RA,it,hA,NA){if(N===pi){p===!0&&(At(n.BLEND),p=!1);return}if(p===!1&&(DA(n.BLEND),p=!0),N!==Ch){if(N!==d||NA!==R){if((_!==gi||P!==gi)&&(n.blendEquation(n.FUNC_ADD),_=gi,P=gi),NA)switch(N){case jn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.ONE,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:KA("WebGLState: Invalid blending: ",N);break}else switch(N){case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ul:KA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:KA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:KA("WebGLState: Invalid blending: ",N);break}b=null,v=null,T=null,g=null,S.set(0,0,0),U=0,d=N,R=NA}return}mA=mA||sA,fA=fA||Q,RA=RA||yA,(sA!==_||mA!==P)&&(n.blendEquationSeparate(mt[sA],mt[mA]),_=sA,P=mA),(Q!==b||yA!==v||fA!==T||RA!==g)&&(n.blendFuncSeparate(ot[Q],ot[yA],ot[fA],ot[RA]),b=Q,v=yA,T=fA,g=RA),(it.equals(S)===!1||hA!==U)&&(n.blendColor(it.r,it.g,it.b,hA),S.copy(it),U=hA),d=N,R=!1}function Dt(N,sA){N.side===Kt?At(n.CULL_FACE):DA(n.CULL_FACE);let Q=N.side===Me;sA&&(Q=!Q),Vt(Q),N.blending===jn&&N.transparent===!1?ZA(pi):ZA(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);let yA=N.stencilWrite;a.setTest(yA),yA&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?DA(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function bt(N){N!==Ph?(DA(n.CULL_FACE),N!==F&&(N===Hl?n.cullFace(n.BACK):N===Dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),F=N}function De(N){N!==k&&(J&&n.lineWidth(N),k=N)}function Ot(N,sA,Q){N?(DA(n.POLYGON_OFFSET_FILL),(C!==sA||Y!==Q)&&(C=sA,Y=Q,r.getReversed()&&(sA=-sA,Q=-Q),n.polygonOffset(sA,Q))):At(n.POLYGON_OFFSET_FILL)}function te(N){N?DA(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function we(N){N===void 0&&(N=n.TEXTURE0+j-1),oA!==N&&(n.activeTexture(N),oA=N)}function Ft(N,sA,Q){Q===void 0&&(oA===null?Q=n.TEXTURE0+j-1:Q=oA);let yA=cA[Q];yA===void 0&&(yA={type:void 0,texture:void 0},cA[Q]=yA),(yA.type!==N||yA.texture!==sA)&&(oA!==Q&&(n.activeTexture(Q),oA=Q),n.bindTexture(N,sA||kA[N]),yA.type=N,yA.texture=sA)}function z(){let N=cA[oA];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(N){KA("WebGLState:",N)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(N){KA("WebGLState:",N)}}function St(){try{n.texSubImage2D(...arguments)}catch(N){KA("WebGLState:",N)}}function vA(){try{n.texSubImage3D(...arguments)}catch(N){KA("WebGLState:",N)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){KA("WebGLState:",N)}}function VA(){try{n.compressedTexSubImage3D(...arguments)}catch(N){KA("WebGLState:",N)}}function YA(){try{n.texStorage2D(...arguments)}catch(N){KA("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){KA("WebGLState:",N)}}function y(){try{n.texImage2D(...arguments)}catch(N){KA("WebGLState:",N)}}function X(){try{n.texImage3D(...arguments)}catch(N){KA("WebGLState:",N)}}function dA(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function aA(N,sA){u[N]!==sA&&(n.pixelStorei(N,sA),u[N]=sA)}function xA(N){rA.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),rA.copy(N))}function gA(N){SA.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),SA.copy(N))}function V(N,sA){let Q=l.get(sA);Q===void 0&&(Q=new WeakMap,l.set(sA,Q));let yA=Q.get(N);yA===void 0&&(yA=n.getUniformBlockIndex(sA,N.name),n.uniformBlockBinding(sA,yA,yA),Q.set(N,yA))}function nA(N,sA,Q){let mA=l.get(sA).get(N);o[mA]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,mA,Q),o[mA]=Q)}function pA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},oA=null,cA={},h={},o={},f=new WeakMap,m=[],x=null,p=!1,d=null,_=null,b=null,v=null,P=null,T=null,g=null,S=new QA(0,0,0),U=0,R=!1,L=null,F=null,k=null,C=null,Y=null,rA.set(0,0,n.canvas.width,n.canvas.height),SA.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:DA,disable:At,bindFramebuffer:It,drawBuffers:GA,useProgram:ct,setBlending:ZA,setMaterial:Dt,setFlipSided:Vt,setCullFace:bt,setLineWidth:De,setPolygonOffset:Ot,setScissorTest:te,activeTexture:we,bindTexture:Ft,unbindTexture:z,compressedTexImage2D:be,compressedTexImage3D:Rt,texImage2D:y,texImage3D:X,pixelStorei:aA,getParameter:dA,updateUBOMapping:V,uniformBlockBinding:nA,texStorage2D:YA,texStorage3D:D,texSubImage2D:St,texSubImage3D:vA,compressedTexSubImage2D:kt,compressedTexSubImage3D:VA,scissor:xA,viewport:gA,reset:pA}}function i1(n,A,t,e,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new TA,c=new WeakMap,u=new Set,h,f=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,y){return p?new OffscreenCanvas(D,y):Ki("canvas")}function _(D,y,X){let dA=1,aA=YA(D);if((aA.width>X||aA.height>X)&&(dA=X/Math.max(aA.width,aA.height)),dA<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let xA=Math.floor(dA*aA.width),gA=Math.floor(dA*aA.height);h===void 0&&(h=d(xA,gA));let V=y?d(xA,gA):h;return V.width=xA,V.height=gA,V.getContext("2d").drawImage(D,0,0,xA,gA),XA("WebGLRenderer: Texture has been resized from ("+aA.width+"x"+aA.height+") to ("+xA+"x"+gA+")."),V}else return"data"in D&&XA("WebGLRenderer: Image in DataTexture is too big ("+aA.width+"x"+aA.height+")."),D;return D}function b(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,y,X,dA,aA,xA=!1){if(D!==null){if(n[D]!==void 0)return n[D];XA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let gA;dA&&(gA=A.get("EXT_texture_norm16"),gA||XA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=y;if(y===n.RED&&(X===n.FLOAT&&(V=n.R32F),X===n.HALF_FLOAT&&(V=n.R16F),X===n.UNSIGNED_BYTE&&(V=n.R8),X===n.UNSIGNED_SHORT&&gA&&(V=gA.R16_EXT),X===n.SHORT&&gA&&(V=gA.R16_SNORM_EXT)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(V=n.R8UI),X===n.UNSIGNED_SHORT&&(V=n.R16UI),X===n.UNSIGNED_INT&&(V=n.R32UI),X===n.BYTE&&(V=n.R8I),X===n.SHORT&&(V=n.R16I),X===n.INT&&(V=n.R32I)),y===n.RG&&(X===n.FLOAT&&(V=n.RG32F),X===n.HALF_FLOAT&&(V=n.RG16F),X===n.UNSIGNED_BYTE&&(V=n.RG8),X===n.UNSIGNED_SHORT&&gA&&(V=gA.RG16_EXT),X===n.SHORT&&gA&&(V=gA.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(V=n.RG8UI),X===n.UNSIGNED_SHORT&&(V=n.RG16UI),X===n.UNSIGNED_INT&&(V=n.RG32UI),X===n.BYTE&&(V=n.RG8I),X===n.SHORT&&(V=n.RG16I),X===n.INT&&(V=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(V=n.RGB8UI),X===n.UNSIGNED_SHORT&&(V=n.RGB16UI),X===n.UNSIGNED_INT&&(V=n.RGB32UI),X===n.BYTE&&(V=n.RGB8I),X===n.SHORT&&(V=n.RGB16I),X===n.INT&&(V=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),X===n.UNSIGNED_INT&&(V=n.RGBA32UI),X===n.BYTE&&(V=n.RGBA8I),X===n.SHORT&&(V=n.RGBA16I),X===n.INT&&(V=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_SHORT&&gA&&(V=gA.RGB16_EXT),X===n.SHORT&&gA&&(V=gA.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),y===n.RGBA){let nA=xA?Ls:dt.getTransfer(aA);X===n.FLOAT&&(V=n.RGBA32F),X===n.HALF_FLOAT&&(V=n.RGBA16F),X===n.UNSIGNED_BYTE&&(V=nA===wt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&gA&&(V=gA.RGBA16_EXT),X===n.SHORT&&gA&&(V=gA.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&A.get("EXT_color_buffer_float"),V}function g(D,y){let X;return D?y===null||y===rn||y===xi?X=n.DEPTH24_STENCIL8:y===Ze?X=n.DEPTH32F_STENCIL8:y===us&&(X=n.DEPTH24_STENCIL8,XA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===rn||y===xi?X=n.DEPTH_COMPONENT24:y===Ze?X=n.DEPTH_COMPONENT32F:y===us&&(X=n.DEPTH_COMPONENT16),X}function S(D,y){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==re&&D.minFilter!==ve?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function U(D){let y=new WeakRef(D);e.get(D).__ref=y,m.add(y),x.register(D,y,y)}function R(D){let y=e.get(D).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function L(D){k(D.target)}function F(D){C(D.target)}function k(D){D.removeEventListener("dispose",L),R(D),j(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function C(D){D.removeEventListener("dispose",F),R(D),uA(D)}function Y(){for(let D of m){let y=D.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):k(y))}m.clear(),u.clear()}function j(D){let y=e.get(D);if(y.__webglInit===void 0)return;let X=D.source,dA=f.get(X);if(dA){let aA=dA[y.__cacheKey];aA.usedTimes--,aA.usedTimes===0&&J(D),Object.keys(dA).length===0&&f.delete(X)}e.remove(D)}function J(D){let y=e.get(D);n.deleteTexture(y.__webglTexture);let X=D.source,dA=f.get(X);delete dA[y.__cacheKey],r.memory.textures--}function uA(D){let y=e.get(D);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&k(X),D.isWebGLCubeRenderTarget)for(let aA=0;aA<6;aA++){if(Array.isArray(y.__webglFramebuffer[aA]))for(let xA=0;xA<y.__webglFramebuffer[aA].length;xA++)n.deleteFramebuffer(y.__webglFramebuffer[aA][xA]);else n.deleteFramebuffer(y.__webglFramebuffer[aA]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[aA])}else{if(Array.isArray(y.__webglFramebuffer))for(let aA=0;aA<y.__webglFramebuffer.length;aA++)n.deleteFramebuffer(y.__webglFramebuffer[aA]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let aA=0;aA<y.__webglColorRenderbuffer.length;aA++)y.__webglColorRenderbuffer[aA]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[aA]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let dA=D.textures;for(let aA=0,xA=dA.length;aA<xA;aA++){let gA=e.get(dA[aA]);gA.__webglTexture&&(n.deleteTexture(gA.__webglTexture),r.memory.textures--),e.remove(dA[aA])}e.remove(D)}let AA=0;function oA(){AA=0}function cA(){return AA}function FA(D){AA=D}function qA(){let D=AA;return D>=i.maxTextures&&XA("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),AA+=1,D}function rA(D){let y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.mipmapsAutoUpdate),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function SA(D,y){let X=e.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let dA=D.image;if(dA===null)XA("WebGLRenderer: Texture marked for update but no image data found.");else if(dA.complete===!1)XA("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(X,D,y);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function HA(D,y){let X=e.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Dt(X,D,y);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function kA(D,y){let X=e.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Dt(X,D,y);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function DA(D,y){let X=e.get(D);if(D.version>0&&X.__version!==D.version){Vt(X,D,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}let At={[Zi]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},It={[re]:n.NEAREST,[$h]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[ve]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[Cn]:n.LINEAR_MIPMAP_LINEAR},GA={[tu]:n.NEVER,[ec]:n.ALWAYS,[eu]:n.LESS,[Ac]:n.LEQUAL,[nu]:n.EQUAL,[tc]:n.GEQUAL,[iu]:n.GREATER,[su]:n.NOTEQUAL};function ct(D,y){if(y.type===Ze&&A.has("OES_texture_float_linear")===!1&&(y.magFilter===ve||y.magFilter===to||y.magFilter===ur||y.magFilter===Cn||y.minFilter===ve||y.minFilter===to||y.minFilter===ur||y.minFilter===Cn)&&XA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,At[y.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,At[y.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,At[y.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,It[y.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,It[y.minFilter]),y.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,GA[y.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===re||y.minFilter!==ur&&y.minFilter!==Cn||y.type===Ze&&A.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||e.get(y).__currentAnisotropy){let X=A.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),e.get(y).__currentAnisotropy=y.anisotropy}}}function mt(D,y){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",L),U(y));let dA=y.source,aA=f.get(dA);aA===void 0&&(aA={},f.set(dA,aA));let xA=rA(y);if(xA!==D.__cacheKey){aA[xA]===void 0&&(aA[xA]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),aA[xA].usedTimes++;let gA=aA[D.__cacheKey];gA!==void 0&&(aA[D.__cacheKey].usedTimes--,gA.usedTimes===0&&J(y)),D.__cacheKey=xA,D.__webglTexture=aA[xA].texture}return X}function ot(D,y,X){return Math.floor(Math.floor(D/X)/y)}function ZA(D,y,X,dA){let xA=D.updateRanges;if(xA.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,dA,y.data);else{xA.sort((N,sA)=>N.start-sA.start);let gA=0;for(let N=1;N<xA.length;N++){let sA=xA[gA],Q=xA[N],yA=sA.start+sA.count,mA=ot(Q.start,y.width,4),fA=ot(sA.start,y.width,4);Q.start<=yA+1&&mA===fA&&ot(Q.start+Q.count-1,y.width,4)===mA?sA.count=Math.max(sA.count,Q.start+Q.count-sA.start):(++gA,xA[gA]=Q)}xA.length=gA+1;let V=t.getParameter(n.UNPACK_ROW_LENGTH),nA=t.getParameter(n.UNPACK_SKIP_PIXELS),pA=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let N=0,sA=xA.length;N<sA;N++){let Q=xA[N],yA=Math.floor(Q.start/4),mA=Math.ceil(Q.count/4),fA=yA%y.width,RA=Math.floor(yA/y.width),it=mA,hA=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fA),t.pixelStorei(n.UNPACK_SKIP_ROWS,RA),t.texSubImage2D(n.TEXTURE_2D,0,fA,RA,it,hA,X,dA,y.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,V),t.pixelStorei(n.UNPACK_SKIP_PIXELS,nA),t.pixelStorei(n.UNPACK_SKIP_ROWS,pA)}}function Dt(D,y,X){let dA=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(dA=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(dA=n.TEXTURE_3D);let aA=mt(D,y),xA=y.source;t.bindTexture(dA,D.__webglTexture,n.TEXTURE0+X);let gA=e.get(xA);if(xA.version!==gA.__version||aA===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&y.image instanceof ImageBitmap)===!1){let hA=dt.getPrimaries(dt.workingColorSpace),NA=y.colorSpace===Bn?null:dt.getPrimaries(y.colorSpace),$A=y.colorSpace===Bn||hA===NA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$A)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let nA=_(y.image,!1,i.maxTextureSize);nA=VA(y,nA);let pA=s.convert(y.format,y.colorSpace),N=s.convert(y.type),sA=T(y.internalFormat,pA,N,y.normalized,y.colorSpace,y.isVideoTexture);ct(dA,y);let Q,yA=y.mipmaps,mA=y.isVideoTexture!==!0,fA=gA.__version===void 0||aA===!0,RA=xA.dataReady,it=S(y,nA);if(y.isDepthTexture)sA=g(y.format===In,y.type),fA&&(mA?t.texStorage2D(n.TEXTURE_2D,1,sA,nA.width,nA.height):t.texImage2D(n.TEXTURE_2D,0,sA,nA.width,nA.height,0,pA,N,null));else if(y.isDataTexture)if(yA.length>0){mA&&fA&&t.texStorage2D(n.TEXTURE_2D,it,sA,yA[0].width,yA[0].height);for(let hA=0,NA=yA.length;hA<NA;hA++)Q=yA[hA],mA?RA&&t.texSubImage2D(n.TEXTURE_2D,hA,0,0,Q.width,Q.height,pA,N,Q.data):t.texImage2D(n.TEXTURE_2D,hA,sA,Q.width,Q.height,0,pA,N,Q.data);y.generateMipmaps=!1}else mA?(fA&&t.texStorage2D(n.TEXTURE_2D,it,sA,nA.width,nA.height),RA&&ZA(y,nA,pA,N)):t.texImage2D(n.TEXTURE_2D,0,sA,nA.width,nA.height,0,pA,N,nA.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){mA&&fA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,sA,yA[0].width,yA[0].height,nA.depth);for(let hA=0,NA=yA.length;hA<NA;hA++)if(Q=yA[hA],y.format!==on)if(pA!==null)if(mA){if(RA)if(y.layerUpdates.size>0){let $A=fc(Q.width,Q.height,y.format,y.type);for(let wA of y.layerUpdates){let gt=Q.data.subarray(wA*$A/Q.data.BYTES_PER_ELEMENT,(wA+1)*$A/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,hA,0,0,wA,Q.width,Q.height,1,pA,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,hA,0,0,0,Q.width,Q.height,nA.depth,pA,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,hA,sA,Q.width,Q.height,nA.depth,0,Q.data,0,0);else XA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mA?RA&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,hA,0,0,0,Q.width,Q.height,nA.depth,pA,N,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,hA,sA,Q.width,Q.height,nA.depth,0,pA,N,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{mA&&fA&&t.texStorage2D(n.TEXTURE_2D,it,sA,yA[0].width,yA[0].height);for(let hA=0,NA=yA.length;hA<NA;hA++)Q=yA[hA],y.format!==on?pA!==null?mA?RA&&t.compressedTexSubImage2D(n.TEXTURE_2D,hA,0,0,Q.width,Q.height,pA,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,hA,sA,Q.width,Q.height,0,Q.data):XA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mA?RA&&t.texSubImage2D(n.TEXTURE_2D,hA,0,0,Q.width,Q.height,pA,N,Q.data):t.texImage2D(n.TEXTURE_2D,hA,sA,Q.width,Q.height,0,pA,N,Q.data)}else if(y.isDataArrayTexture)if(mA){if(fA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,sA,nA.width,nA.height,nA.depth),RA)if(y.layerUpdates.size>0){let hA=fc(nA.width,nA.height,y.format,y.type);for(let NA of y.layerUpdates){let $A=nA.data.subarray(NA*hA/nA.data.BYTES_PER_ELEMENT,(NA+1)*hA/nA.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,NA,nA.width,nA.height,1,pA,N,$A)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nA.width,nA.height,nA.depth,pA,N,nA.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,sA,nA.width,nA.height,nA.depth,0,pA,N,nA.data);else if(y.isData3DTexture)mA?(fA&&t.texStorage3D(n.TEXTURE_3D,it,sA,nA.width,nA.height,nA.depth),RA&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nA.width,nA.height,nA.depth,pA,N,nA.data)):t.texImage3D(n.TEXTURE_3D,0,sA,nA.width,nA.height,nA.depth,0,pA,N,nA.data);else if(y.isFramebufferTexture){if(fA)if(mA)t.texStorage2D(n.TEXTURE_2D,it,sA,nA.width,nA.height);else{let hA=nA.width,NA=nA.height;for(let $A=0;$A<it;$A++)t.texImage2D(n.TEXTURE_2D,$A,sA,hA,NA,0,pA,N,null),hA>>=1,NA>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let hA=n.canvas;if(hA.hasAttribute("layoutsubtree")||hA.setAttribute("layoutsubtree","true"),nA.parentNode!==hA){hA.appendChild(nA),u.add(y),hA.onpaint=NA=>{let $A=NA.changedElements;for(let wA of u)$A.includes(wA.image)&&(wA.needsUpdate=!0)},hA.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nA);else{let $A=n.RGBA,wA=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$A,wA,gt,nA)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(yA.length>0){if(mA&&fA){let hA=YA(yA[0]);t.texStorage2D(n.TEXTURE_2D,it,sA,hA.width,hA.height)}for(let hA=0,NA=yA.length;hA<NA;hA++)Q=yA[hA],mA?RA&&t.texSubImage2D(n.TEXTURE_2D,hA,0,0,pA,N,Q):t.texImage2D(n.TEXTURE_2D,hA,sA,pA,N,Q);y.generateMipmaps=!1}else if(mA){if(fA){let hA=YA(nA);t.texStorage2D(n.TEXTURE_2D,it,sA,hA.width,hA.height)}RA&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pA,N,nA)}else t.texImage2D(n.TEXTURE_2D,0,sA,pA,N,nA);b(y)&&y.mipmapsAutoUpdate===!0&&v(dA),gA.__version=xA.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Vt(D,y,X){if(y.image.length!==6)return;let dA=mt(D,y),aA=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let xA=e.get(aA);if(aA.version!==xA.__version||dA===!0){t.activeTexture(n.TEXTURE0+X);let gA=dt.getPrimaries(dt.workingColorSpace),V=y.colorSpace===Bn?null:dt.getPrimaries(y.colorSpace),nA=y.colorSpace===Bn||gA===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nA);let pA=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,sA=[];for(let wA=0;wA<6;wA++)!pA&&!N?sA[wA]=_(y.image[wA],!0,i.maxCubemapSize):sA[wA]=N?y.image[wA].image:y.image[wA],sA[wA]=VA(y,sA[wA]);let Q=sA[0],yA=s.convert(y.format,y.colorSpace),mA=s.convert(y.type),fA=T(y.internalFormat,yA,mA,y.normalized,y.colorSpace),RA=y.isVideoTexture!==!0,it=xA.__version===void 0||dA===!0,hA=aA.dataReady,NA=S(y,Q);ct(n.TEXTURE_CUBE_MAP,y);let $A;if(y.isDepthTexture){if(fA=g(y.format===In,y.type),it)if(RA)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fA,Q.width,Q.height);else for(let wA=0;wA<6;wA++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,fA,Q.width,Q.height,0,yA,mA,null)}else if(pA){RA&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,NA,fA,Q.width,Q.height);for(let wA=0;wA<6;wA++){$A=sA[wA].mipmaps;for(let gt=0;gt<$A.length;gt++){let zt=$A[gt];y.format!==on?yA!==null?RA?hA&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt,0,0,zt.width,zt.height,yA,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt,fA,zt.width,zt.height,0,zt.data):XA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):RA?hA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt,0,0,zt.width,zt.height,yA,mA,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt,fA,zt.width,zt.height,0,yA,mA,zt.data)}}}else{if($A=y.mipmaps,RA&&it){$A.length>0&&NA++;let wA=YA(sA[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,NA,fA,wA.width,wA.height)}for(let wA=0;wA<6;wA++)if(N){RA?hA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,0,0,sA[wA].width,sA[wA].height,yA,mA,sA[wA].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,fA,sA[wA].width,sA[wA].height,0,yA,mA,sA[wA].data);for(let gt=0;gt<$A.length;gt++){let ln=$A[gt].image[wA].image;RA?hA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt+1,0,0,ln.width,ln.height,yA,mA,ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt+1,fA,ln.width,ln.height,0,yA,mA,ln.data)}}else{RA?hA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,0,0,yA,mA,sA[wA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,fA,yA,mA,sA[wA]);for(let gt=0;gt<$A.length;gt++){let zt=$A[gt];RA?hA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt+1,0,0,yA,mA,zt.image[wA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wA,gt+1,fA,yA,mA,zt.image[wA])}}}b(y)&&y.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),xA.__version=aA.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function bt(D,y,X,dA,aA,xA){let gA=s.convert(X.format,X.colorSpace),V=s.convert(X.type),nA=T(X.internalFormat,gA,V,X.normalized,X.colorSpace),pA=e.get(y),N=e.get(X);if(N.__renderTarget=y,!pA.__hasExternalTextures){let sA=Math.max(1,y.width>>xA),Q=Math.max(1,y.height>>xA);aA===n.TEXTURE_3D||aA===n.TEXTURE_2D_ARRAY?t.texImage3D(aA,xA,nA,sA,Q,y.depth,0,gA,V,null):t.texImage2D(aA,xA,nA,sA,Q,0,gA,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),vA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dA,aA,N.__webglTexture,0,St(y)):(aA===n.TEXTURE_2D||aA>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&aA<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dA,aA,N.__webglTexture,xA),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(D,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),y.depthBuffer){let dA=y.depthTexture,aA=dA&&dA.isDepthTexture?dA.type:null,xA=g(y.stencilBuffer,aA),gA=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vA(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(y),xA,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(y),xA,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xA,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gA,n.RENDERBUFFER,D)}else{let dA=y.textures;for(let aA=0;aA<dA.length;aA++){let xA=dA[aA],gA=s.convert(xA.format,xA.colorSpace),V=s.convert(xA.type),nA=T(xA.internalFormat,gA,V,xA.normalized,xA.colorSpace);vA(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(y),nA,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(y),nA,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,nA,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(D,y,X){let dA=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let aA=e.get(y.depthTexture);aA.__renderTarget=y;let xA=dA?y.depthTexture.image[0]:y.depthTexture.image;(!aA.__webglTexture||xA.width!==y.width||xA.height!==y.height)&&(xA.width=y.width,xA.height=y.height,y.depthTexture.needsUpdate=!0),dA?DA(y.depthTexture,0):SA(y.depthTexture,0);let gA=aA.__webglTexture,V=St(y),nA=dA?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pA=y.depthTexture.format===In?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===En)vA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pA,nA,gA,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,pA,nA,gA,0);else if(y.depthTexture.format===In)vA(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pA,nA,gA,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,pA,nA,gA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(D){let y=e.get(D),X=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){let dA=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),dA){let aA=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,dA.removeEventListener("dispose",aA)};dA.addEventListener("dispose",aA),y.__depthDisposeCallback=aA}y.__boundDepthTexture=dA}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let dA=0;dA<6;dA++)Ot(y.__webglFramebuffer[dA],D,dA);else D.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],D,0):Ot(y.__webglFramebuffer,D,0);else if(X){y.__webglDepthbuffer=[];for(let dA=0;dA<6;dA++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[dA]),y.__webglDepthbuffer[dA]===void 0)y.__webglDepthbuffer[dA]=n.createRenderbuffer(),De(y.__webglDepthbuffer[dA],D,!1);else{let aA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xA=y.__webglDepthbuffer[dA];n.bindRenderbuffer(n.RENDERBUFFER,xA),n.framebufferRenderbuffer(n.FRAMEBUFFER,aA,n.RENDERBUFFER,xA)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),De(y.__webglDepthbuffer,D,!1);else{let aA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xA=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xA),n.framebufferRenderbuffer(n.FRAMEBUFFER,aA,n.RENDERBUFFER,xA)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(D,y,X){let dA=e.get(D);y!==void 0&&bt(dA.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&te(D)}function Ft(D){let y=D.texture,X=e.get(D),dA=e.get(y);D.addEventListener("dispose",F),U(D);let aA=D.textures,xA=D.isWebGLCubeRenderTarget===!0,gA=aA.length>1;if(gA||(dA.__webglTexture===void 0&&(dA.__webglTexture=n.createTexture()),dA.__version=y.version,r.memory.textures++),xA){X.__webglFramebuffer=[];for(let V=0;V<6;V++)if(y.mipmaps.length>0){X.__webglFramebuffer[V]=[];for(let nA=0;nA<y.mipmaps.length;nA++)X.__webglFramebuffer[V][nA]=n.createFramebuffer()}else X.__webglFramebuffer[V]=n.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let V=0;V<y.mipmaps.length;V++)X.__webglFramebuffer[V]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(gA)for(let V=0,nA=aA.length;V<nA;V++){let pA=e.get(aA[V]);pA.__webglTexture===void 0&&(pA.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&vA(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let V=0;V<aA.length;V++){let nA=aA[V];X.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[V]);let pA=s.convert(nA.format,nA.colorSpace),N=s.convert(nA.type),sA=T(nA.internalFormat,pA,N,nA.normalized,nA.colorSpace,D.isXRRenderTarget===!0),Q=St(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,sA,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,X.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),De(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xA){t.bindTexture(n.TEXTURE_CUBE_MAP,dA.__webglTexture),ct(n.TEXTURE_CUBE_MAP,y);for(let V=0;V<6;V++)if(y.mipmaps.length>0)for(let nA=0;nA<y.mipmaps.length;nA++)bt(X.__webglFramebuffer[V][nA],D,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,nA);else bt(X.__webglFramebuffer[V],D,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);b(y)?v(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(gA){for(let V=0,nA=aA.length;V<nA;V++){let pA=aA[V],N=e.get(pA),sA=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(sA=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(sA,N.__webglTexture),ct(sA,pA),bt(X.__webglFramebuffer,D,pA,n.COLOR_ATTACHMENT0+V,sA,0),b(pA)&&v(sA)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(V=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,dA.__webglTexture),ct(V,y),y.mipmaps.length>0)for(let nA=0;nA<y.mipmaps.length;nA++)bt(X.__webglFramebuffer[nA],D,y,n.COLOR_ATTACHMENT0,V,nA);else bt(X.__webglFramebuffer,D,y,n.COLOR_ATTACHMENT0,V,0);b(y)?v(V):y.mipmaps.length>0&&n.texParameteri(V,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&te(D)}function z(D){let y=D.textures;for(let X=0,dA=y.length;X<dA;X++){let aA=y[X];if(b(aA)&&aA.mipmapsAutoUpdate===!0){let xA=P(D),gA=e.get(aA).__webglTexture;t.bindTexture(xA,gA),v(xA),t.unbindTexture()}}}let be=[];function Rt(D){if(D.samples>0){if(vA(D)===!1){let y=D.textures,X=D.width,dA=D.height,aA=n.COLOR_BUFFER_BIT,xA=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gA=e.get(D),V=y.length>1;if(V)for(let pA=0;pA<y.length;pA++)t.bindFramebuffer(n.FRAMEBUFFER,gA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,gA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,gA.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,gA.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,gA.__webglFramebuffer);for(let pA=0;pA<y.length;pA++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(aA|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(aA|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gA.__webglColorRenderbuffer[pA]);let N=e.get(y[pA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,X,dA,0,0,X,dA,aA,n.NEAREST),o===!0&&(be.length=0,be.push(n.COLOR_ATTACHMENT0+pA),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&be.push(xA),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let pA=0;pA<y.length;pA++){t.bindFramebuffer(n.FRAMEBUFFER,gA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pA,n.RENDERBUFFER,gA.__webglColorRenderbuffer[pA]);let N=e.get(y[pA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,gA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pA,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,gA.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let y=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function St(D){return Math.min(i.maxSamples,D.samples)}function vA(D){let y=e.get(D);return D.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function kt(D){let y=r.render.frame;c.get(D)!==y&&(c.set(D,y),D.update())}function VA(D,y){let X=D.colorSpace,dA=D.format,aA=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Bs&&X!==Bn&&(dt.getTransfer(X)===wt?(dA!==on||aA!==Ee)&&XA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):KA("WebGLTextures: Unsupported texture color space:",X)),y}function YA(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=qA,this.resetTextureUnits=oA,this.getTextureUnits=cA,this.setTextureUnits=FA,this.setTexture2D=SA,this.setTexture2DArray=HA,this.setTexture3D=kA,this.setTextureCube=DA,this.rebindTextures=we,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vA,this.dispose=Y}function s1(n,A){function t(e,i=Bn){let s,r=dt.getTransfer(i);if(e===Ee)return n.UNSIGNED_BYTE;if(e===no)return n.UNSIGNED_SHORT_4_4_4_4;if(e===io)return n.UNSIGNED_SHORT_5_5_5_1;if(e===Kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(e===Zl)return n.BYTE;if(e===Jl)return n.SHORT;if(e===us)return n.UNSIGNED_SHORT;if(e===eo)return n.INT;if(e===rn)return n.UNSIGNED_INT;if(e===Ze)return n.FLOAT;if(e===an)return n.HALF_FLOAT;if(e===Ql)return n.ALPHA;if(e===jl)return n.RGB;if(e===on)return n.RGBA;if(e===En)return n.DEPTH_COMPONENT;if(e===In)return n.DEPTH_STENCIL;if(e===so)return n.RED;if(e===ro)return n.RED_INTEGER;if(e===Ai)return n.RG;if(e===ao)return n.RG_INTEGER;if(e===oo)return n.RGBA_INTEGER;if(e===fr||e===dr||e===pr||e===mr)if(r===wt)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===dr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===lo||e===co||e===ho||e===uo)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===fo||e===po||e===mo||e===go||e===_o||e===gr||e===xo)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===fo||e===po)return r===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===mo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(e===go)return s.COMPRESSED_R11_EAC;if(e===_o)return s.COMPRESSED_SIGNED_R11_EAC;if(e===gr)return s.COMPRESSED_RG11_EAC;if(e===xo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===yo||e===vo||e===Mo||e===wo||e===bo||e===So||e===Eo||e===To||e===Po||e===Do||e===Ro||e===Co||e===Io||e===Bo)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===yo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===vo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Mo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===wo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===bo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===So)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Eo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===To)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Po)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Do)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Ro)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Co)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Io)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Bo)return r===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===Lo||e===No||e===Ho)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===Lo)return r===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===No)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===Uo||e===Oo||e===_r||e===Fo)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===Uo)return s.COMPRESSED_RED_RGTC1_EXT;if(e===Oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===_r)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===xi?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){let e=new Xs(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=e}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new qe({vertexShader:r1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jA(new Wn(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends en{constructor(A,t){super();let e=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,f=null,m=null,x=typeof XRWebGLBinding!="undefined",p=new Tc,d={},_=t.getContextAttributes(),b=null,v=null,P=[],T=[],g=new TA,S=null,U=null,R=new ye;R.viewport=new Ht;let L=new ye;L.viewport=new Ht;let F=[R,L],k=new Ka,C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rA){let SA=P[rA];return SA===void 0&&(SA=new ts,P[rA]=SA),SA.getTargetRaySpace()},this.getControllerGrip=function(rA){let SA=P[rA];return SA===void 0&&(SA=new ts,P[rA]=SA),SA.getGripSpace()},this.getHand=function(rA){let SA=P[rA];return SA===void 0&&(SA=new ts,P[rA]=SA),SA.getHandSpace()};function j(rA){let SA=T.indexOf(rA.inputSource);if(SA===-1)return;let HA=P[SA];HA!==void 0&&(HA.update(rA.inputSource,rA.frame,l||r),HA.dispatchEvent({type:rA.type,data:rA.inputSource}))}function J(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",uA);for(let rA=0;rA<P.length;rA++){let SA=T[rA];SA!==null&&(T[rA]=null,P[rA].disconnect(SA))}C=null,Y=null,p.reset();for(let rA in d)delete d[rA];if(A.setRenderTarget(b),f=null,h=null,u=null,i=null,v=null,qA.stop(),e.isPresenting=!1,A.setPixelRatio(S),A.setSize(g.width,g.height,!1),U!==null){let rA=U.camera;rA.fov=U.fov,rA.zoom=U.zoom,rA.updateProjectionMatrix(),U=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rA){s=rA,e.isPresenting===!0&&XA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rA){a=rA,e.isPresenting===!0&&XA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(rA){l=rA},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(rA){if(i=rA,i!==null){if(b=A.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",J),i.addEventListener("inputsourceschange",uA),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=A.getPixelRatio(),A.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let HA=null,kA=null,DA=null;_.depth&&(DA=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,HA=_.stencil?In:En,kA=_.stencil?xi:rn);let At={colorFormat:t.RGBA8,depthFormat:DA,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(At),i.updateRenderState({layers:[h]}),A.setPixelRatio(1),A.setSize(h.textureWidth,h.textureHeight,!1),v=new He(h.textureWidth,h.textureHeight,{format:on,type:Ee,depthTexture:new Pn(h.textureWidth,h.textureHeight,kA,void 0,void 0,void 0,void 0,void 0,void 0,HA),stencilBuffer:_.stencil,colorSpace:A.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let HA={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,HA),i.updateRenderState({baseLayer:f}),A.setPixelRatio(1),A.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new He(f.framebufferWidth,f.framebufferHeight,{format:on,type:Ee,colorSpace:A.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),qA.setContext(i),qA.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function uA(rA){for(let SA=0;SA<rA.removed.length;SA++){let HA=rA.removed[SA],kA=T.indexOf(HA);kA>=0&&(T[kA]=null,P[kA].disconnect(HA))}for(let SA=0;SA<rA.added.length;SA++){let HA=rA.added[SA],kA=T.indexOf(HA);if(kA===-1){for(let At=0;At<P.length;At++)if(At>=T.length){T.push(HA),kA=At;break}else if(T[At]===null){T[At]=HA,kA=At;break}if(kA===-1)break}let DA=P[kA];DA&&DA.connect(HA)}}function AA(rA,SA){SA===null?rA.matrixWorld.copy(rA.matrix):rA.matrixWorld.multiplyMatrices(SA.matrixWorld,rA.matrix),rA.matrixWorldInverse.copy(rA.matrixWorld).invert()}this.updateCamera=function(rA){if(i===null)return;let SA=rA.near,HA=rA.far;p.texture!==null&&(p.depthNear>0&&(SA=p.depthNear),p.depthFar>0&&(HA=p.depthFar)),k.near=L.near=R.near=SA,k.far=L.far=R.far=HA,(C!==k.near||Y!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,Y=k.far),k.layers.mask=rA.layers.mask|6,R.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let kA=rA.parent,DA=k.cameras;AA(k,kA);for(let At=0;At<DA.length;At++)AA(DA[At],kA);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&rA.isPerspectiveCamera&&(U={camera:rA,fov:rA.fov,zoom:rA.zoom}),oA(rA,k,kA)};function oA(rA,SA,HA){HA===null?rA.matrix.copy(SA.matrixWorld):(rA.matrix.copy(HA.matrixWorld),rA.matrix.invert(),rA.matrix.multiply(SA.matrixWorld)),rA.matrix.decompose(rA.position,rA.quaternion,rA.scale),rA.updateMatrixWorld(!0),rA.projectionMatrix.copy(SA.projectionMatrix),rA.projectionMatrixInverse.copy(SA.projectionMatrixInverse),rA.isPerspectiveCamera&&(rA.fov=Qi*2*Math.atan(1/rA.projectionMatrix.elements[5]),rA.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(rA){o=rA,h!==null&&(h.fixedFoveation=rA),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rA)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(rA){return d[rA]};let cA=null;function FA(rA,SA){if(c=SA.getViewerPose(l||r),m=SA,c!==null){let HA=c.views;f!==null&&(A.setRenderTargetFramebuffer(v,f.framebuffer),A.setRenderTarget(v));let kA=!1;HA.length!==k.cameras.length&&(k.cameras.length=0,kA=!0);for(let GA=0;GA<HA.length;GA++){let ct=HA[GA],mt=null;if(f!==null)mt=f.getViewport(ct);else{let ZA=u.getViewSubImage(h,ct);mt=ZA.viewport,GA===0&&(A.setRenderTargetTextures(v,ZA.colorTexture,ZA.depthStencilTexture),A.setRenderTarget(v))}let ot=F[GA];ot===void 0&&(ot=new ye,ot.layers.enable(GA),ot.viewport=new Ht,F[GA]=ot),ot.matrix.fromArray(ct.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ct.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(mt.x,mt.y,mt.width,mt.height),GA===0&&(k.matrix.copy(ot.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kA===!0&&k.cameras.push(ot)}let DA=i.enabledFeatures;if(DA&&DA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=e.getBinding();let GA=u.getDepthInformation(HA[0]);GA&&GA.isValid&&GA.texture&&p.init(GA,i.renderState)}if(DA&&DA.includes("camera-access")&&x){A.state.unbindTexture(),u=e.getBinding();for(let GA=0;GA<HA.length;GA++){let ct=HA[GA].camera;if(ct){let mt=d[ct];mt||(mt=new Xs,d[ct]=mt);let ot=u.getCameraImage(ct);mt.sourceTexture=ot}}}}for(let HA=0;HA<P.length;HA++){let kA=T[HA],DA=P[HA];kA!==null&&DA!==void 0&&DA.update(kA,SA,l||r)}cA&&cA(rA,SA),SA.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:SA}),m=null}let qA=new zu;qA.setAnimationLoop(FA),this.setAnimationLoop=function(rA){cA=rA},this.dispose=function(){}}},o1=new pt,Ku=new nt;Ku.set(-1,0,0,0,1,0,0,0,1);function l1(n,A){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function e(p,d){d.color.getRGB(p.fogColor.value,cc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,_,b,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(p,d):d.isMeshLambertMaterial?(s(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,v)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),x(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?o(p,d,_,b):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Me&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Me&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=A.get(d),b=_.envMap,v=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ku),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function o(p,d,_,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Me&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let _=A.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function c1(n,A,t,e){let i={},s={};function r(_,b){let v=b.program;e.uniformBlockBinding(_,v,i[_.id])}function a(_,b){let v=i[_.id];v===void 0&&(m(_),v=o(_),i[_.id]=v,_.addEventListener("dispose",p));let P=b.program;e.updateUBOMapping(_,P);let T=A.render.frame;s[_.id]!==T&&(l(_),s[_.id]=T)}function o(_){let b=n.createBuffer(),v=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=i[_.id],v=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,g=v.length;T<g;T++){let S=v[T];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)c(S[U],T,U,P);else c(S,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,b,v,P){if(h(_,b,v,P)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let U=0;U<g.length;U++){let R=g[U],L=x(R,!0);u(R,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function u(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function h(_,b,v,P){let T=_.value,g=b+"_"+v;if(Array.isArray(T)){P[g]===void 0&&(P[g]=[]);let S=P[g],U=!1;for(let R=0;R<T.length;R++)f(T[R],S,R)===!0&&(U=!0);return U}return f(T,P,g)}function f(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let P=b[v];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function m(_){let b=_.uniforms,v=0,P=16;for(let g=0,S=b.length;g<S;g++){let U=Array.isArray(b[g])?b[g]:[b[g]];for(let R=0,L=U.length;R<L;R++){let F=U[R],k=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(b[g])||Array.isArray(F.value),Y=v;for(let J=0,uA=k.length;J<uA;J++){let AA=k[J],oA=x(AA,C),cA=v%P,FA=cA%oA.boundary,qA=cA+FA;v+=FA,qA!==0&&P-qA<oA.storage&&(v+=P-qA),J===0&&(Y=v),v+=oA.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((v-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let T=v%P;return T>0&&(v+=P-T),_.__size=v,_.__cache={},this}function x(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?XA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):XA("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function d(){for(let _ in i)n.deleteBuffer(i[_]);i={},s={}}return{bind:r,update:a,dispose:d}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function u1(){return gn===null&&(gn=new Gs(h1,16,16,Ai,an),gn.name="DFG_LUT",gn.minFilter=ve,gn.magFilter=ve,gn.wrapS=dn,gn.wrapT=dn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var Wo=class{constructor(A={}){let{canvas:t=ru(),context:e=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ee}=A;this.isWebGLRenderer=!0;let m;if(e!==null){if(typeof WebGLRenderingContext!="undefined"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=e.getContextAttributes().alpha}else m=r;let x=f,p=new Set([oo,ao,ro]),d=new Set([Ee,rn,us,xi,no,io]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},P=null,T=null,g=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,k=null,C=null,Y=null;this._outputColorSpace=se;let j=0,J=0,uA=null,AA=-1,oA=null,cA=new Ht,FA=new Ht,qA=null,rA=new QA(0),SA=0,HA=t.width,kA=t.height,DA=1,At=null,It=null,GA=new Ht(0,0,HA,kA),ct=new Ht(0,0,HA,kA),mt=!1,ot=new kn,ZA=new ba,Dt=!1,Vt=!1,bt=new pt,De=new I,Ot=new Ht,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ft(){return uA===null?DA:1}let z=e;function be(M,O){return t.getContext(M,O)}let Rt,St,vA,kt,VA,YA,D,y,X,dA,aA,xA,gA,V,nA,pA,N,sA,Q,yA,mA,fA,RA;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",NA,!1),t.addEventListener("webglcontextrestored",$A,!1),t.addEventListener("webglcontextcreationerror",wA,!1),z===null){let O="webgl2";if(z=be(O,M),z===null)throw be(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(M){throw t.removeEventListener("webglcontextlost",NA,!1),t.removeEventListener("webglcontextrestored",$A,!1),t.removeEventListener("webglcontextcreationerror",wA,!1),KA("WebGLRenderer: "+M.message),M}function it(){Rt=new wg(z),Rt.init(),mA=new s1(z,Rt),St=new ug(z,Rt,A,mA),vA=new n1(z,Rt),St.reversedDepthBuffer&&h&&vA.buffers.depth.setReversed(!0),k=z.createFramebuffer(),C=z.createFramebuffer(),Y=z.createFramebuffer(),kt=new Eg(z),VA=new V0,YA=new i1(z,Rt,vA,VA,St,mA,kt),D=new Mg(R),y=new Pd(z),fA=new cg(z,y),X=new bg(z,y,kt,fA),dA=new Pg(z,X,y,fA,kt),sA=new Tg(z,St,YA),nA=new fg(VA),aA=new k0(R,D,Rt,St,fA,nA),xA=new l1(R,VA),gA=new X0,V=new $0(Rt),N=new lg(R,D,vA,dA,m,o),pA=new e1(R,dA,St),RA=new c1(z,kt,St,vA),Q=new hg(z,Rt,kt),yA=new Sg(z,Rt,kt),kt.programs=aA.programs,R.capabilities=St,R.extensions=Rt,R.properties=VA,R.renderLists=gA,R.shadowMap=pA,R.state=vA,R.info=kt}x!==Ee&&(U=new Rg(x,t.width,t.height,a,i,s));let hA=new Pc(R,z);this.xr=hA,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=Rt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Rt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return DA},this.setPixelRatio=function(M){M!==void 0&&(DA=M,this.setSize(HA,kA,!1))},this.getSize=function(M){return M.set(HA,kA)},this.setSize=function(M,O,$=!0){if(hA.isPresenting){XA("WebGLRenderer: Can't change size while VR device is presenting.");return}HA=M,kA=O,t.width=Math.floor(M*DA),t.height=Math.floor(O*DA),$===!0&&(t.style.width=M+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(HA*DA,kA*DA).floor()},this.setDrawingBufferSize=function(M,O,$){HA=M,kA=O,DA=$,t.width=Math.floor(M*$),t.height=Math.floor(O*$),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(x===Ee){KA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){XA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(cA)},this.getViewport=function(M){return M.copy(GA)},this.setViewport=function(M,O,$,W){M.isVector4?GA.set(M.x,M.y,M.z,M.w):GA.set(M,O,$,W),vA.viewport(cA.copy(GA).multiplyScalar(Ft()).round())},this.getScissor=function(M){return M.copy(ct)},this.setScissor=function(M,O,$,W){M.isVector4?ct.set(M.x,M.y,M.z,M.w):ct.set(M,O,$,W),vA.scissor(FA.copy(ct).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(M){vA.setScissorTest(mt=M)},this.setOpaqueSort=function(M){At=M},this.setTransparentSort=function(M){It=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,$=!0){let W=0;if(M){let q=!1;if(uA!==null){let MA=uA.texture.format;q=p.has(MA)}if(q){let MA=uA.texture.type,IA=d.has(MA),bA=N.getClearColor(),_A=N.getClearAlpha(),BA=bA.r,tt=bA.g,ht=bA.b;IA?(_[0]=BA,_[1]=tt,_[2]=ht,_[3]=_A,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=BA,b[1]=tt,b[2]=ht,b[3]=_A,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",NA,!1),t.removeEventListener("webglcontextrestored",$A,!1),t.removeEventListener("webglcontextcreationerror",wA,!1),N.dispose(),gA.dispose(),V.dispose(),YA.dispose(),VA.dispose(),D.dispose(),dA.dispose(),X.dispose(),fA.dispose(),RA.dispose(),aA.dispose(),hA.dispose(),hA.removeEventListener("sessionstart",Je),hA.removeEventListener("sessionend",wi),cn.stop()};function NA(M){M.preventDefault(),Ns("WebGLRenderer: Context Lost."),L=!0}function $A(){Ns("WebGLRenderer: Context Restored."),L=!1;let M=kt.autoReset,O=pA.enabled,$=pA.autoUpdate,W=pA.needsUpdate,q=pA.type;it(),kt.autoReset=M,pA.enabled=O,pA.autoUpdate=$,pA.needsUpdate=W,pA.type=q}function wA(M){KA("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function gt(M){let O=M.target;O.removeEventListener("dispose",gt),zt(O)}function zt(M){ln(M),VA.remove(M)}function ln(M){let O=VA.get(M).programs;O!==void 0&&(O.forEach(function($){aA.releaseProgram($)}),M.isShaderMaterial&&aA.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,$,W,q,MA){O===null&&(O=te);let IA=q.isMesh&&q.matrixWorld.determinantAffine()<0,bA=Pr(M,O,$,W,q);vA.setMaterial(W,IA);let _A=$.index,BA=1;if(W.wireframe===!0){if(_A=X.getWireframeAttribute($),_A===void 0)return;BA=2}let tt=$.drawRange,ht=$.attributes.position,LA=tt.start*BA,lt=(tt.start+tt.count)*BA;MA!==null&&(LA=Math.max(LA,MA.start*BA),lt=Math.min(lt,(MA.start+MA.count)*BA)),_A!==null?(LA=Math.max(LA,0),lt=Math.min(lt,_A.count)):ht!=null&&(LA=Math.max(LA,0),lt=Math.min(lt,ht.count));let Ct=lt-LA;if(Ct<0||Ct===1/0)return;fA.setup(q,W,bA,$,_A);let vt,Mt=Q;if(_A!==null&&(vt=y.get(_A),Mt=yA,Mt.setIndex(vt)),q.isMesh)W.wireframe===!0?(vA.setLineWidth(W.wireframeLinewidth*Ft()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(q.isLine){let Zt=W.linewidth;Zt===void 0&&(Zt=1),vA.setLineWidth(Zt*Ft()),q.isLineSegments?Mt.setMode(z.LINES):q.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else q.isPoints?Mt.setMode(z.POINTS):q.isSprite&&Mt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zt=q._multiDrawStarts,OA=q._multiDrawCounts,ee=q._multiDrawCount,ut=_A?y.get(_A).bytesPerElement:1,$e=VA.get(W).currentProgram.getUniforms();for(let ne=0;ne<ee;ne++)$e.setValue(z,"_gl_DrawID",ne),Mt.render(Zt[ne]/ut,OA[ne])}else if(q.isInstancedMesh)Mt.renderInstances(LA,Ct,q.count);else if($.isInstancedBufferGeometry){let Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,OA=Math.min($.instanceCount,Zt);Mt.renderInstances(LA,Ct,OA)}else Mt.render(LA,Ct)};function Mi(M,O,$,W){F!==null&&M.isNodeMaterial&&F.setObject(W,M),Dt===!0&&nA.setState(M,$,!1),M.transparent===!0&&M.side===Kt&&M.forceSinglePass===!1?(M.side=Me,M.needsUpdate=!0,Nn(M,O,W),M.side=Qn,M.needsUpdate=!0,Nn(M,O,W),M.side=Kt):Nn(M,O,W)}this.compile=function(M,O,$=null){$===null&&($=M),F!==null&&F.renderStart(M,O,$),T=V.get($),T.init(O),S.push(T),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),M!==$&&M.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Vt=this.localClippingEnabled,Dt=nA.init(this.clippingPlanes,Vt),Dt===!0&&nA.setGlobalState(this.clippingPlanes,O),F!==null&&pA.render(T.state.shadowsArray,$,O);let W=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let MA=q.material;if(MA)if(Array.isArray(MA))for(let IA=0;IA<MA.length;IA++){let bA=MA[IA];Mi(bA,$,O,q),W.add(bA)}else Mi(MA,$,O,q),W.add(MA)}),T=S.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(M,O,$=null){let W=this.compile(M,O,$);return new Promise(q=>{function MA(){if(W.forEach(function(IA){let _A=VA.get(IA).currentProgram;(_A===void 0||_A.isReady())&&W.delete(IA)}),W.size===0){q(M);return}setTimeout(MA,10)}Rt.get("KHR_parallel_shader_compile")!==null?MA():setTimeout(MA,10)})};let Ln=null;function Sr(M){Ln&&Ln(M)}function Je(){cn.stop()}function wi(){cn.start()}let cn=new zu;cn.setAnimationLoop(Sr),typeof self!="undefined"&&cn.setContext(self),this.setAnimationLoop=function(M){Ln=M,hA.setAnimationLoop(M),M===null?cn.stop():cn.start()},hA.addEventListener("sessionstart",Je),hA.addEventListener("sessionend",wi),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){KA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(M,O);let $=hA.enabled===!0&&hA.isPresenting===!0,W=U!==null&&(uA===null||$)&&U.begin(R,uA);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),hA.enabled===!0&&hA.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(hA.cameraAutoUpdate===!0&&hA.updateCamera(O),O=hA.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,O,uA),T=V.get(M,S.length),T.init(O),T.state.textureUnits=YA.getTextureUnits(),S.push(T),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ZA.setFromArrayCamera(O):ot.setFromProjectionMatrix(bt,Ve,O.reversedDepth),Vt=this.localClippingEnabled,Dt=nA.init(this.clippingPlanes,Vt),P=gA.get(M,g.length),P.init(),g.push(P),this.info.render.frame++,hA.enabled===!0&&hA.isPresenting===!0){let IA=R.xr.getDepthSensingMesh();IA!==null&&bi(IA,O,-1/0,R.sortObjects)}bi(M,O,0,R.sortObjects),P.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&P.sort(At,It),we=hA.enabled===!1||hA.isPresenting===!1||hA.hasDepthSensing()===!1,we&&N.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&nA.beginShadows();let q=T.state.shadowsArray;if(pA.render(q,M,O),Dt===!0&&nA.endShadows(),(W&&U.hasRenderPass())===!1){let IA=P.opaque,bA=P.transmissive;if(T.setupLights(),O.isArrayCamera){let _A=O.cameras;if(bA.length>0)for(let BA=0,tt=_A.length;BA<tt;BA++){let ht=_A[BA];Ke(IA,bA,M,ht)}we&&N.render(M);for(let BA=0,tt=_A.length;BA<tt;BA++){let ht=_A[BA];ps(P,M,ht,ht.viewport)}}else bA.length>0&&Ke(IA,bA,M,O),we&&N.render(M),ps(P,M,O)}uA!==null&&J===0&&(YA.updateMultisampleRenderTarget(uA),YA.updateRenderTargetMipmap(uA)),W&&U.end(R),M.isScene===!0&&M.onAfterRender(R,M,O),fA.resetDefaultState(),AA=-1,oA=null,S.pop(),S.length>0?(T=S[S.length-1],YA.setTextureUnits(T.state.textureUnits),Dt===!0&&nA.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,F!==null&&F.renderEnd()};function bi(M,O,$,W){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let IA=O.isArrayCamera?ZA:ot;if(!M.frustumCulled||M.intersectsFrustum(IA)){W&&Ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(bt);let bA=dA.update(M),_A=M.material;_A.visible&&P.push(M,bA,_A,$,Ot.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let IA=O.isArrayCamera?ZA:ot;if(!M.frustumCulled||M.intersectsFrustum(IA)){let bA=dA.update(M),_A=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ot.copy(M.boundingSphere.center)):(bA.boundingSphere===null&&bA.computeBoundingSphere(),Ot.copy(bA.boundingSphere.center)),Ot.applyMatrix4(M.matrixWorld).applyMatrix4(bt)),Array.isArray(_A)){let BA=bA.groups;for(let tt=0,ht=BA.length;tt<ht;tt++){let LA=BA[tt],lt=_A[LA.materialIndex];lt&&lt.visible&&P.push(M,bA,lt,$,Ot.z,LA,O)}}else _A.visible&&P.push(M,bA,_A,$,Ot.z,null,O)}}}let MA=M.children;for(let IA=0,bA=MA.length;IA<bA;IA++)bi(MA[IA],O,$,W)}function ps(M,O,$,W){let{opaque:q,transmissive:MA,transparent:IA}=M;T.setupLightsView($),Dt===!0&&nA.setGlobalState(R.clippingPlanes,$),W&&vA.viewport(cA.copy(W)),q.length>0&&Wt(q,O,$),MA.length>0&&Wt(MA,O,$),IA.length>0&&Wt(IA,O,$),vA.buffers.depth.setTest(!0),vA.buffers.depth.setMask(!0),vA.buffers.color.setMask(!0),vA.setPolygonOffset(!1)}function Ke(M,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let LA=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new He(1,1,{generateMipmaps:!0,type:LA?an:Ee,minFilter:Cn,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let MA=T.state.transmissionRenderTarget[W.id],IA=W.viewport||cA;MA.setSize(IA.z*R.transmissionResolutionScale,IA.w*R.transmissionResolutionScale);let bA=R.getRenderTarget(),_A=R.getActiveCubeFace(),BA=R.getActiveMipmapLevel();R.setRenderTarget(MA),R.getClearColor(rA),SA=R.getClearAlpha(),SA<1&&R.setClearColor(16777215,.5),R.clear(),we&&N.render($);let tt=R.toneMapping;R.toneMapping=mn;let ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),Dt===!0&&nA.setGlobalState(R.clippingPlanes,W),Wt(M,$,W),YA.updateMultisampleRenderTarget(MA),YA.updateRenderTargetMipmap(MA),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let LA=!1;for(let lt=0,Ct=O.length;lt<Ct;lt++){let vt=O[lt],{object:Mt,geometry:Zt,material:OA,group:ee}=vt;if(OA.side===Kt&&Mt.layers.test(W.layers)){let ut=OA.side;OA.side=Me,OA.needsUpdate=!0,Er(Mt,$,W,Zt,OA,ee),OA.side=ut,OA.needsUpdate=!0,LA=!0}}LA===!0&&(YA.updateMultisampleRenderTarget(MA),YA.updateRenderTargetMipmap(MA))}R.setRenderTarget(bA,_A,BA),R.setClearColor(rA,SA),ht!==void 0&&(W.viewport=ht),R.toneMapping=tt}function Wt(M,O,$){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,MA=M.length;q<MA;q++){let IA=M[q],{object:bA,geometry:_A,group:BA}=IA,tt=IA.material;tt.allowOverride===!0&&W!==null&&(tt=W),bA.layers.test($.layers)&&Er(bA,O,$,_A,tt,BA)}}function Er(M,O,$,W,q,MA){F!==null&&q.isNodeMaterial&&F.setObject(M,q),M.onBeforeRender(R,O,$,W,q,MA),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(R,O,$,W,M,MA),q.transparent===!0&&q.side===Kt&&q.forceSinglePass===!1?(q.side=Me,q.needsUpdate=!0,R.renderBufferDirect($,O,W,q,M,MA),q.side=Qn,q.needsUpdate=!0,R.renderBufferDirect($,O,W,q,M,MA),q.side=Kt):R.renderBufferDirect($,O,W,q,M,MA),M.onAfterRender(R,O,$,W,q,MA)}function Tr(M){let O=0;for(let $ of M)$.texture!==null&&O++;return O}function Nn(M,O,$){O.isScene!==!0&&(O=te);let W=VA.get(M),q=T.state.lights,MA=T.state.shadowsArray,IA=q.state.version,bA=aA.getParameters(M,q.state,MA,O,$,T.state.lightProbeGridArray),_A=aA.getProgramCacheKey(bA),BA=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=D.get(M.envMap||W.environment,tt),W.envMapRotation=W.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,BA===void 0&&(M.addEventListener("dispose",gt),BA=new Map,W.programs=BA,W.programVariants=new Map);let ht=BA.get(_A);if(ht!==void 0){if(W.currentProgram===ht&&W.lightsStateVersion===IA)return Si(M,bA),ht}else bA.uniforms=aA.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,$,bA),M.onBeforeCompile(bA,R),ht=aA.acquireProgram(bA,_A),BA.set(_A,ht),W.uniforms=bA.uniforms;let LA=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(LA.clippingPlanes=nA.uniform),Si(M,bA),W.needsLights=xn(M),W.lightsStateVersion=IA,W.needsLights&&(LA.ambientLightColor.value=q.state.ambient,LA.lightProbe.value=q.state.probe,LA.sunLights.value=q.state.sun,LA.sunLightShadows.value=q.state.sunShadow,LA.directionalLights.value=q.state.directional,LA.directionalLightShadows.value=q.state.directionalShadow,LA.spotLights.value=q.state.spot,LA.spotLightShadows.value=q.state.spotShadow,LA.rectAreaLights.value=q.state.rectArea,LA.ltc_1.value=q.state.rectAreaLTC1,LA.ltc_2.value=q.state.rectAreaLTC2,LA.pointLights.value=q.state.point,LA.pointLightShadows.value=q.state.pointShadow,LA.hemisphereLights.value=q.state.hemi,LA.sunShadowMatrix.value=q.state.sunShadowMatrix,LA.sunShadowCascade.value=q.state.sunShadowCascade,LA.directionalShadowMatrix.value=q.state.directionalShadowMatrix,LA.spotLightMatrix.value=q.state.spotLightMatrix,LA.spotLightMap.value=q.state.spotLightMap,LA.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Tr(T.state.lightProbeGridArray),W.currentProgram=ht,W.uniformsList=null,ht}function hn(M,O,$,W,q){let MA=VA.get(M),IA=MA.currentProgram.id+","+W+","+q,bA=MA.programVariants.get(IA);return bA===void 0?(bA=Nn(M,O,$),MA.programVariants.set(IA,bA)):(MA.currentProgram=bA,MA.uniformsList=null,MA.outputColorSpace=W,MA.toneMapping=q),bA}function ms(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=fs.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Si(M,O){let $=VA.get(M);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Pr(M,O,$,W,q){O.isScene!==!0&&(O=te),YA.resetTextureUnits();let MA=O.fog,IA=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,bA=uA===null?R.outputColorSpace:uA.isXRRenderTarget===!0?uA.texture.colorSpace:dt.workingColorSpace,_A=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,BA=D.get(W.envMap||IA,_A),tt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),LA=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,Ct=!!$.morphAttributes.color,vt=mn;W.toneMapped&&(uA===null||uA.isXRRenderTarget===!0)&&(vt=R.toneMapping);let Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Zt=Mt!==void 0?Mt.length:0,OA=VA.get(W),ee=T.state.lights;if(Dt===!0&&(Vt===!0||M!==oA)){let Lt=M===oA&&W.id===AA;nA.setState(W,M,Lt)}let ut=!1,$e=!1;W.version===OA.__version?OA.needsLights&&OA.lightsStateVersion!==ee.state.version||q.isBatchedMesh&&OA.batching===!1||!q.isBatchedMesh&&OA.batching===!0||q.isBatchedMesh&&OA.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&OA.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&OA.instancing===!1||!q.isInstancedMesh&&OA.instancing===!0||q.isSkinnedMesh&&OA.skinning===!1||!q.isSkinnedMesh&&OA.skinning===!0||q.isInstancedMesh&&OA.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&OA.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&OA.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&OA.instancingMorph===!1&&q.morphTexture!==null||OA.envMap!==BA||W.fog===!0&&OA.fog!==MA||OA.numClippingPlanes!==void 0&&(OA.numClippingPlanes!==nA.numPlanes||OA.numIntersection!==nA.numIntersection)||OA.vertexAlphas!==tt||OA.vertexTangents!==ht||OA.morphTargets!==LA||OA.morphNormals!==lt||OA.morphColors!==Ct||OA.morphTargetsCount!==Zt||OA.numLightProbeGrids!==Tr(T.state.lightProbeGridArray)?ut=!0:(OA.outputColorSpace!==bA||OA.toneMapping!==vt)&&($e=!0):(ut=!0,OA.__version=W.version);let ne=OA.currentProgram;(ut===!0||$e===!0)&&(ne=$e===!0?hn(W,O,q,bA,vt):Nn(W,O,q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,ne,OA));let ii=!1,Qe=!1,Bt=!1,ft=ne.getUniforms(),Xt=OA.uniforms;if(vA.useProgram(ne.program)&&(ii=!0,Qe=!0,Bt=!0),W.id!==AA&&(AA=W.id,Qe=!0),ii||oA!==M){vA.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",M.projectionMatrix),ft.setValue(z,"viewMatrix",M.matrixWorldInverse);let Yt=ft.map.cameraPosition;Yt!==void 0&&Yt.setValue(z,De.setFromMatrixPosition(M.matrixWorld)),St.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ft.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),oA!==M&&(oA=M,Qe=!0,Bt=!0)}if(OA.needsLights&&(ee.state.sunShadowMap.length>0&&ft.setValue(z,"sunShadowMap",ee.state.sunShadowMap,YA),ee.state.directionalShadowMap.length>0&&ft.setValue(z,"directionalShadowMap",ee.state.directionalShadowMap,YA),ee.state.spotShadowMap.length>0&&ft.setValue(z,"spotShadowMap",ee.state.spotShadowMap,YA),ee.state.pointShadowMap.length>0&&ft.setValue(z,"pointShadowMap",ee.state.pointShadowMap,YA)),q.isSkinnedMesh){ft.setOptional(z,q,"bindMatrix"),ft.setOptional(z,q,"bindMatrixInverse");let Lt=q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(z,"boneTexture",Lt.boneTexture,YA))}q.isBatchedMesh&&(ft.setOptional(z,q,"batchingTexture"),ft.setValue(z,"batchingTexture",q._matricesTexture,YA),ft.setOptional(z,q,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",q._indirectTexture,YA),ft.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",q._colorsTexture,YA));let Ce=$.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&sA.update(q,$,ne),(Qe||OA.receiveShadow!==q.receiveShadow)&&(OA.receiveShadow=q.receiveShadow,ft.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Xt.envMapIntensity.value=O.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=u1()),Qe){if(ft.setValue(z,"toneMappingExposure",R.toneMappingExposure),OA.needsLights&&Ge(Xt,Bt),MA&&W.fog===!0&&xA.refreshFogUniforms(Xt,MA),xA.refreshMaterialUniforms(Xt,W,DA,kA,T.state.transmissionRenderTarget[M.id]),OA.needsLights&&OA.numLightProbeGrids>0){let Lt=v,Yt=0;for(let _e of T.state.lightProbeGridArray)_e.texture!==null&&(Lt.textures[Yt]=_e.texture,Lt.min[Yt]=_e.boundingBox.min,Lt.max[Yt]=_e.boundingBox.max,Lt.resolution[Yt]=_e.resolution,Yt++);for(let _e in Lt)Lt[_e].length=Yt;Xt.probesSH.value=Lt.textures,Xt.probesMin.value=Lt.min,Xt.probesMax.value=Lt.max,Xt.probesResolution.value=Lt.resolution}fs.upload(z,ms(OA),Xt,YA)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fs.upload(z,ms(OA),Xt,YA),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ft.setValue(z,"center",q.center),ft.setValue(z,"modelViewMatrix",q.modelViewMatrix),ft.setValue(z,"normalMatrix",q.normalMatrix),ft.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Lt=W.uniformsGroups;for(let Yt=0,_e=Lt.length;Yt<_e;Yt++){let Ie=Lt[Yt];RA.update(Ie,ne),RA.bind(Ie,ne)}}return ne}function Ge(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function xn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return uA},this.setRenderTargetTextures=function(M,O,$){let W=VA.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),VA.get(M.texture).__webglTexture=O,VA.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let $=VA.get(M);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,$=0){uA=M,j=O,J=$;let W=null,q=!1,MA=!1;if(M){let bA=VA.get(M);if(bA.__useDefaultFramebuffer!==void 0){vA.bindFramebuffer(z.FRAMEBUFFER,bA.__webglFramebuffer),cA.copy(M.viewport),FA.copy(M.scissor),qA=M.scissorTest,vA.viewport(cA),vA.scissor(FA),vA.setScissorTest(qA),AA=-1;return}else if(bA.__webglFramebuffer===void 0)YA.setupRenderTarget(M);else if(bA.__hasExternalTextures)YA.rebindTextures(M,VA.get(M.texture).__webglTexture,VA.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let tt=M.depthTexture;if(bA.__boundDepthTexture!==tt){if(tt!==null&&VA.has(tt)&&(M.width!==tt.image.width||M.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");YA.setupDepthRenderbuffer(M)}}let _A=M.texture;(_A.isData3DTexture||_A.isDataArrayTexture||_A.isCompressedArrayTexture)&&(MA=!0);let BA=VA.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(BA[O])?W=BA[O][$]:W=BA[O],q=!0):M.samples>0&&YA.useMultisampledRTT(M)===!1?W=VA.get(M).__webglMultisampledFramebuffer:Array.isArray(BA)?W=BA[$]:W=BA,cA.copy(M.viewport),FA.copy(M.scissor),qA=M.scissorTest}else cA.copy(GA).multiplyScalar(DA).floor(),FA.copy(ct).multiplyScalar(DA).floor(),qA=mt;if($!==0&&(W=k),vA.bindFramebuffer(z.FRAMEBUFFER,W)&&vA.drawBuffers(M,W),vA.viewport(cA),vA.scissor(FA),vA.setScissorTest(qA),q){let bA=VA.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,bA.__webglTexture,$)}else if(MA){let bA=O;for(let _A=0;_A<M.textures.length;_A++){let BA=VA.get(M.textures[_A]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+_A,BA.__webglTexture,$,bA)}}else if(M!==null&&$!==0){let bA=VA.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bA.__webglTexture,$)}AA=-1};function Re(M){let O=VA.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=St.textureFormatReadable(M.format),O.__typeReadable=St.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,$,W,q,MA,IA,bA=0){if(!(M&&M.isWebGLRenderTarget)){KA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _A=VA.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&IA!==void 0&&(_A=_A[IA],Array.isArray(_A)&&(_A=_A[0])),_A){vA.bindFramebuffer(z.FRAMEBUFFER,_A);try{let BA=M.textures[bA],tt=BA.format,ht=BA.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bA);let LA=Re(BA);if(LA.__formatReadable===!1){KA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(LA.__typeReadable===!1){KA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-W&&$>=0&&$<=M.height-q&&z.readPixels(O,$,W,q,mA.convert(tt),mA.convert(ht),MA)}finally{let BA=uA!==null?VA.get(uA).__webglFramebuffer:null;vA.bindFramebuffer(z.FRAMEBUFFER,BA)}}},this.readRenderTargetPixelsAsync=async function(M,O,$,W,q,MA,IA,bA=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _A=VA.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&IA!==void 0&&(_A=_A[IA],Array.isArray(_A)&&(_A=_A[0])),_A)if(O>=0&&O<=M.width-W&&$>=0&&$<=M.height-q){vA.bindFramebuffer(z.FRAMEBUFFER,_A);let BA=M.textures[bA],tt=BA.format,ht=BA.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bA);let LA=Re(BA);if(LA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(LA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,MA.byteLength,z.STREAM_READ),z.readPixels(O,$,W,q,mA.convert(tt),mA.convert(ht),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ct=uA!==null?VA.get(uA).__webglFramebuffer:null;vA.bindFramebuffer(z.FRAMEBUFFER,Ct);let vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ou(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,MA),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(lt),z.deleteSync(vt),MA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,$=0){let W=Math.pow(2,-$),q=Math.floor(M.image.width*W),MA=Math.floor(M.image.height*W),IA=O!==null?O.x:0,bA=O!==null?O.y:0;YA.setTexture2D(M,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,IA,bA,q,MA),vA.unbindTexture()},this.copyTextureToTexture=function(M,O,$=null,W=null,q=0,MA=0){let IA,bA,_A,BA,tt,ht,LA,lt,Ct,vt=M.isCompressedTexture?M.mipmaps[MA]:M.image;if($!==null)IA=$.max.x-$.min.x,bA=$.max.y-$.min.y,_A=$.isBox3?$.max.z-$.min.z:1,BA=$.min.x,tt=$.min.y,ht=$.isBox3?$.min.z:0;else{let ft=Math.pow(2,-q);IA=Math.floor(vt.width*ft),bA=Math.floor(vt.height*ft),M.isDataArrayTexture?_A=vt.depth:M.isData3DTexture?_A=Math.floor(vt.depth*ft):_A=1,BA=0,tt=0,ht=0}W!==null?(LA=W.x,lt=W.y,Ct=W.z):(LA=0,lt=0,Ct=0);let Mt=mA.convert(O.format),Zt=mA.convert(O.type),OA;O.isData3DTexture?(YA.setTexture3D(O,0),OA=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(YA.setTexture2DArray(O,0),OA=z.TEXTURE_2D_ARRAY):(YA.setTexture2D(O,0),OA=z.TEXTURE_2D),vA.activeTexture(z.TEXTURE0),vA.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),vA.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vA.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let ee=vA.getParameter(z.UNPACK_ROW_LENGTH),ut=vA.getParameter(z.UNPACK_IMAGE_HEIGHT),$e=vA.getParameter(z.UNPACK_SKIP_PIXELS),ne=vA.getParameter(z.UNPACK_SKIP_ROWS),ii=vA.getParameter(z.UNPACK_SKIP_IMAGES);vA.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),vA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),vA.pixelStorei(z.UNPACK_SKIP_PIXELS,BA),vA.pixelStorei(z.UNPACK_SKIP_ROWS,tt),vA.pixelStorei(z.UNPACK_SKIP_IMAGES,ht);let Qe=M.isDataArrayTexture||M.isData3DTexture,Bt=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let ft=VA.get(M),Xt=VA.get(O),Ce=VA.get(ft.__renderTarget),Lt=VA.get(Xt.__renderTarget);vA.bindFramebuffer(z.READ_FRAMEBUFFER,Ce.__webglFramebuffer),vA.bindFramebuffer(z.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Yt=0;Yt<_A;Yt++)Qe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,VA.get(M).__webglTexture,q,ht+Yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,VA.get(O).__webglTexture,MA,Ct+Yt)),z.blitFramebuffer(BA,tt,BA+IA,tt+bA,LA,lt,LA+IA,lt+bA,z.DEPTH_BUFFER_BIT,z.NEAREST);vA.bindFramebuffer(z.READ_FRAMEBUFFER,null),vA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||VA.has(M)){let ft=VA.get(M),Xt=VA.get(O);vA.bindFramebuffer(z.READ_FRAMEBUFFER,C),vA.bindFramebuffer(z.DRAW_FRAMEBUFFER,Y);for(let Ce=0;Ce<_A;Ce++)Qe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.__webglTexture,q,ht+Ce):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,q),Bt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,MA,Ct+Ce):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,MA),q!==0?z.blitFramebuffer(BA,tt,BA+IA,tt+bA,LA,lt,LA+IA,lt+bA,z.COLOR_BUFFER_BIT,z.NEAREST):Bt?z.copyTexSubImage3D(OA,MA,LA,lt,Ct+Ce,BA,tt,IA,bA):z.copyTexSubImage2D(OA,MA,LA,lt,BA,tt,IA,bA);vA.bindFramebuffer(z.READ_FRAMEBUFFER,null),vA.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Bt?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(OA,MA,LA,lt,Ct,IA,bA,_A,Mt,Zt,vt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(OA,MA,LA,lt,Ct,IA,bA,_A,Mt,vt.data):z.texSubImage3D(OA,MA,LA,lt,Ct,IA,bA,_A,Mt,Zt,vt):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,MA,LA,lt,IA,bA,Mt,Zt,vt.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,MA,LA,lt,vt.width,vt.height,Mt,vt.data):z.texSubImage2D(z.TEXTURE_2D,MA,LA,lt,IA,bA,Mt,Zt,vt);vA.pixelStorei(z.UNPACK_ROW_LENGTH,ee),vA.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),vA.pixelStorei(z.UNPACK_SKIP_PIXELS,$e),vA.pixelStorei(z.UNPACK_SKIP_ROWS,ne),vA.pixelStorei(z.UNPACK_SKIP_IMAGES,ii),MA===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(OA),vA.unbindTexture()},this.initRenderTarget=function(M){VA.get(M).__webglFramebuffer===void 0&&YA.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?YA.setTextureCube(M,0):M.isData3DTexture?YA.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?YA.setTexture2DArray(M,0):YA.setTexture2D(M,0),vA.unbindTexture()},this.resetState=function(){j=0,J=0,uA=null,vA.reset(),fA.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(A),t.unpackColorSpace=dt._getUnpackColorSpace()}};var $u={type:"change"},Rc={type:"start"},ju={type:"end"},qo=new Tn,Qu=new Ne,d1=Math.cos(70*ei.DEG2RAD),jt=new I,Te=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,Zo=class extends cr{constructor(A,t=null){super(A,t),this.state=_t.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:$n.ROTATE,TWO:$n.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new pe,this._lastTargetPosition=new I,this._quat=new pe().setFromUnitVectors(A.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jn,this._sphericalDelta=new Jn,this._scale=1,this._panOffset=new I,this._rotateStart=new TA,this._rotateEnd=new TA,this._rotateDelta=new TA,this._panStart=new TA,this._panEnd=new TA,this._panDelta=new TA,this._dollyStart=new TA,this._dollyEnd=new TA,this._dollyDelta=new TA,this._dollyDirection=new I,this._mouse=new TA,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m1.bind(this),this._onPointerDown=p1.bind(this),this._onPointerUp=g1.bind(this),this._onContextMenu=b1.bind(this),this._onMouseWheel=y1.bind(this),this._onKeyDown=v1.bind(this),this._onTouchStart=M1.bind(this),this._onTouchMove=w1.bind(this),this._onMouseDown=_1.bind(this),this._onMouseMove=x1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=E1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(A){this._cursorStyle=A,A==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(A){super.connect(A),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(A){A.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=A}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($u),this.update(),this.state=_t.NONE}pan(A,t){this._pan(A,t),this.update()}dollyIn(A){this._dollyIn(A),this.update()}dollyOut(A){this._dollyOut(A),this.update()}rotateLeft(A){this._rotateLeft(A),this.update()}rotateUp(A){this._rotateUp(A),this.update()}update(A=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(A)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let e=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(e)&&isFinite(i)&&(e<-Math.PI?e+=Te:e>Math.PI&&(e-=Te),i<-Math.PI?i+=Te:i>Math.PI&&(i-=Te),e<=i?this._spherical.theta=Math.max(e,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(e+i)/2?Math.max(e,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=jt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<d1?this.object.lookAt(this.target):(Qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Qu,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent($u),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(A){return A!==null?Te/60*this.autoRotateSpeed*A:Te/60/60*this.autoRotateSpeed}_getZoomScale(A){let t=Math.abs(A*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(A){this._sphericalDelta.theta-=A}_rotateUp(A){this._sphericalDelta.phi-=A}_panLeft(A,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-A),this._panOffset.add(jt)}_panUp(A,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(A),this._panOffset.add(jt)}_pan(A,t){let e=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;jt.copy(i).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*A*s/e.clientHeight,this.object.matrix),this._panUp(2*t*s/e.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(A*(this.object.right-this.object.left)/this.object.zoom/e.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/e.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(A){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=A:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(A,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let e=this.domElement.getBoundingClientRect(),i=A-e.left,s=t-e.top,r=e.width,a=e.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(A){return Math.max(this.minDistance,Math.min(this.maxDistance,A))}_handleMouseDownRotate(A){this._rotateStart.set(A.clientX,A.clientY)}_handleMouseDownDolly(A){this._updateZoomParameters(A.clientX,A.clientY),this._dollyStart.set(A.clientX,A.clientY)}_handleMouseDownPan(A){this._panStart.set(A.clientX,A.clientY)}_handleMouseMoveRotate(A){this._rotateEnd.set(A.clientX,A.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Te*this._rotateDelta.x/t.clientHeight),this._rotateUp(Te*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(A){this._dollyEnd.set(A.clientX,A.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(A){this._panEnd.set(A.clientX,A.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(A){this._updateZoomParameters(A.clientX,A.clientY),A.deltaY<0?this._dollyIn(this._getZoomScale(A.deltaY)):A.deltaY>0&&this._dollyOut(this._getZoomScale(A.deltaY)),this.update()}_handleKeyDown(A){let t=!1;switch(A.code){case this.keys.UP:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(Te*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateUp(-Te*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(Te*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:A.ctrlKey||A.metaKey||A.shiftKey?this.enableRotate&&this._rotateLeft(-Te*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(A.preventDefault(),this.update())}_handleTouchStartRotate(A){if(this._pointers.length===1)this._rotateStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._rotateStart.set(e,i)}}_handleTouchStartPan(A){if(this._pointers.length===1)this._panStart.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panStart.set(e,i)}}_handleTouchStartDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enablePan&&this._handleTouchStartPan(A)}_handleTouchStartDollyRotate(A){this.enableZoom&&this._handleTouchStartDolly(A),this.enableRotate&&this._handleTouchStartRotate(A)}_handleTouchMoveRotate(A){if(this._pointers.length==1)this._rotateEnd.set(A.pageX,A.pageY);else{let e=this._getSecondPointerPosition(A),i=.5*(A.pageX+e.x),s=.5*(A.pageY+e.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Te*this._rotateDelta.x/t.clientHeight),this._rotateUp(Te*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(A){if(this._pointers.length===1)this._panEnd.set(A.pageX,A.pageY);else{let t=this._getSecondPointerPosition(A),e=.5*(A.pageX+t.x),i=.5*(A.pageY+t.y);this._panEnd.set(e,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(A){let t=this._getSecondPointerPosition(A),e=A.pageX-t.x,i=A.pageY-t.y,s=Math.sqrt(e*e+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(A.pageX+t.x)*.5,a=(A.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enablePan&&this._handleTouchMovePan(A)}_handleTouchMoveDollyRotate(A){this.enableZoom&&this._handleTouchMoveDolly(A),this.enableRotate&&this._handleTouchMoveRotate(A)}_addPointer(A){this._pointers.push(A.pointerId)}_removePointer(A){delete this._pointerPositions[A.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(A){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==A.pointerId)return!0;return!1}_trackPointer(A){let t=this._pointerPositions[A.pointerId];t===void 0&&(t=new TA,this._pointerPositions[A.pointerId]=t),t.set(A.pageX,A.pageY)}_getSecondPointerPosition(A){let t=A.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(A){let t=A.deltaMode,e={clientX:A.clientX,clientY:A.clientY,deltaY:A.deltaY};switch(t){case 1:e.deltaY*=16;break;case 2:e.deltaY*=100;break}return A.ctrlKey&&!this._controlActive&&(e.deltaY*=10),e}};function p1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function m1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function g1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ju),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let A=this._pointers[0],t=this._pointerPositions[A];this._onTouchStart({pointerId:A,pageX:t.x,pageY:t.y});break}}function _1(n){let A;switch(n.button){case 0:A=this.mouseButtons.LEFT;break;case 1:A=this.mouseButtons.MIDDLE;break;case 2:A=this.mouseButtons.RIGHT;break;default:A=-1}switch(A){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_t.DOLLY;break;case Kn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_t.ROTATE}break;case Kn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Rc)}function x1(n){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function y1(n){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(n.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ju))}function v1(n){this.enabled!==!1&&this._handleKeyDown(n)}function M1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case $n.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(n),this.state=_t.TOUCH_ROTATE;break;case $n.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(n),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case $n.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_t.TOUCH_DOLLY_PAN;break;case $n.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Rc)}function w1(n){switch(this._trackPointer(n),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_t.NONE}}function b1(n){this.enabled!==!1&&n.preventDefault()}function S1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var he={w:2240,h:1800,trees:[[520,660,26,"#cacc95"],[514,690,26,"#c7c991"],[505,719,26,"#c6c891"],[1077,1295,26,"#94ab65"],[1156,1295,26,"#8c9c5a"],[194,1283,25.8,"#81a257"],[424,788,25.6,"#d0d1a1"],[1806,927,24,"#99b873"],[531,632,23.8,"#a5ac6a"],[287,1737,23.8,"#9bbb77"],[502,635,23,"#c8cb92"],[209,903,23,"#9cba74"],[197,1484,23,"#99b974"],[781,1618,23,"#9bbb76"],[1897,666,22.8,"#9dbb72"],[213,734,22.6,"#98b871"],[199,1042,21,"#97bb72"],[1965,764,20.4,"#9cbd76"],[201,938,20,"#9aa45d"],[182,1150,19.6,"#99b973"],[389,782,19.4,"#cfd0a0"],[1736,1509,19.4,"#99b971"],[550,654,18.4,"#8f9b42"],[1752,1406,18.2,"#a8b165"],[1736,1180,18,"#9bba71"],[30,106,17.2,"#98b96f"],[197,968,17.2,"#a3af61"],[364,786,17,"#d0d29d"],[537,352,16.2,"#9bba76"],[238,315,16,"#99b96e"],[656,366,15.8,"#9abd73"],[1711,802,15.8,"#8f9341"],[20,194,15.6,"#b3bd74"],[1284,1262,15.6,"#a9b164"],[849,1587,15.4,"#b3bb74"],[28,0,15.4,"#739639"],[1817,531,15.4,"#72832f"],[1756,1480,15.4,"#959f46"],[1954,835,15.4,"#9bb971"],[901,1443,15.4,"#b1ba73"],[1926,652,15.2,"#a5b069"],[1267,1561,15.2,"#99bb73"],[1206,924,15,"#a7b968"],[208,1144,15,"#b5bc78"],[1752,1156,15,"#b2b972"],[1584,1190,15,"#8da24f"],[1597,1601,15,"#b2be75"],[1834,881,15,"#9ab974"],[1622,1660,15,"#98b970"],[230,688,15,"#9ab870"],[1971,711,15,"#99bb71"],[1780,1407,15,"#9abb73"],[1356,1497,15,"#99b96f"],[921,506,14.8,"#adb670"],[1492,510,14.8,"#b4bb74"],[1934,617,14.8,"#b4bd76"],[1941,796,14.8,"#b2bb78"],[1792,993,14.8,"#838c40"],[1769,1044,14.8,"#99bc74"],[256,1730,14.8,"#aebc75"],[832,449,14.6,"#b4bc7b"],[1689,465,14.6,"#b5ba74"],[294,1031,14.6,"#b2bb72"],[1837,542,14.6,"#b4be73"],[546,676,14.6,"#b6bc7d"],[1811,850,14.6,"#b4bd77"],[175,1193,14.6,"#97b76f"],[1318,1439,14.6,"#b4bb76"],[1340,1571,14.6,"#afba72"],[716,1636,14.6,"#afbc73"],[1687,1682,14.6,"#b6ba75"],[9,131,14.4,"#97b76f"],[457,377,14.4,"#b3bc75"],[879,486,14.4,"#b4bd74"],[1757,1295,14.4,"#96b86f"],[205,4,14.2,"#b4bd75"],[743,411,14.2,"#b1b972"],[866,1561,14.2,"#98b66f"],[1528,1594,14.2,"#b2bb73"],[774,453,14.2,"#b4b975"],[1525,490,14.2,"#b3ba74"],[292,547,14.2,"#b3ba74"],[174,1332,14.2,"#9ab872"],[187,1383,14.2,"#97b570"],[1778,1447,14.2,"#99bb72"],[1561,1582,14.2,"#b3ba73"],[19,27,14.2,"#b4bc74"],[1741,484,14.2,"#b2b876"],[1584,487,14.2,"#b2ba74"],[1811,488,14.2,"#b2bc75"],[1856,586,14.2,"#b4bb72"],[1786,1010,14.2,"#b1b771"],[180,1120,14.2,"#aeb671"],[1251,1245,14.2,"#96ba6f"],[889,1525,14.2,"#9bba73"],[1384,1591,14.2,"#b2bb73"],[1471,1601,14.2,"#b2bc72"],[1563,1643,14.2,"#b4bb77"],[1852,686,14,"#aeb66f"],[182,1215,14,"#9cba78"],[1709,1341,14,"#93ba6d"],[205,135,14,"#9aba73"],[1893,569,14,"#b2b973"],[1853,637,14,"#b2bc71"],[1791,1314,14,"#b0b96f"],[18,278,14,"#9ab972"],[1903,534,14,"#b6bd76"],[228,590,14,"#b0b870"],[1106,927,14,"#adb967"],[246,1112,14,"#b5bd77"],[823,1555,14,"#9aba74"],[218,54,13.8,"#99b871"],[41,317,13.8,"#9bba73"],[1762,497,13.8,"#98a445"],[185,1021,13.8,"#9cba75"],[1923,587,13.8,"#b5ba76"],[1281,1280,13.8,"#adb66c"],[338,1739,13.8,"#99b975"],[225,168,13.6,"#b2be75"],[218,284,13.6,"#9ab970"],[355,407,13.6,"#98a549"],[1640,500,13.6,"#b5bd78"],[1536,601,13.6,"#92ab49"],[317,925,13.6,"#9db972"],[1255,927,13.6,"#8f9d4f"],[982,1565,13.6,"#b0b76e"],[233,31,13.4,"#b2bc75"],[1831,857,13.4,"#94a549"],[1767,946,13.4,"#b3bb74"],[183,995,13.4,"#9dbb76"],[169,1300,13.4,"#9cbb75"],[494,747,13.4,"#cecf9f"],[223,1211,13.4,"#9ab972"],[221,247,13.2,"#98bb73"],[542,704,13.2,"#98a444"],[248,1241,13.2,"#9aba73"],[491,668,13,"#cacc95"],[1183,923,13,"#b1ba75"],[423,980,13,"#9ab871"],[232,1309,13,"#99ba6f"],[1158,927,13,"#9db572"],[811,496,13,"#98a347"],[1054,824,13,"#b2ba74"],[1306,1197,13,"#b2bb73"],[1754,1312,13,"#7f904b"],[1743,1438,13,"#8d9b45"],[1507,1590,13,"#97a348"],[1720,764,12.8,"#9ea149"],[1449,1595,12.8,"#9aa44a"],[521,390,12.8,"#9ab972"],[1708,474,12.6,"#97a448"],[1674,839,12.6,"#9a9f45"],[1283,1240,12.6,"#99bb6f"],[1772,910,12.6,"#9bbb71"],[1340,1316,12.6,"#99b974"],[598,376,12.6,"#9dbc76"],[694,381,12.6,"#9ab76e"],[1485,1581,12.6,"#92a14a"],[512,431,12.4,"#96a248"],[1123,513,12.4,"#b2b973"],[1677,911,12.4,"#999e40"],[1581,589,12.4,"#a9ac5b"],[1892,623,12.4,"#96a146"],[1792,974,12.4,"#99b86c"],[1263,1281,12.4,"#7b8837"],[908,1552,12.4,"#98b46b"],[1473,502,12.2,"#79934d"],[1266,514,12.2,"#b3b875"],[1898,881,12.2,"#96a244"],[815,810,12,"#67873f"],[1653,943,12,"#9b993e"],[1769,1230,12,"#9abb70"],[1744,1384,12,"#83a25b"],[1324,1404,12,"#99b771"],[1128,753,12,"#b2b972"],[211,770,12,"#98b96f"],[27,164,12,"#91b166"],[958,515,12,"#b4ba77"],[234,554,12,"#9bbb70"],[1882,852,12,"#96a646"],[1493,1187,12,"#b3ba77"],[795,480,11.8,"#b2bb79"],[400,543,11.8,"#b3bb73"],[1760,1119,11.8,"#9bb870"],[510,749,11.6,"#ced0a1"],[1669,971,11.6,"#a1a347"],[1059,1197,11.6,"#98a546"],[1398,505,11.6,"#9ebc77"],[186,1082,11.6,"#9cba72"],[1700,1285,11.6,"#a4b16c"],[1729,1694,11.6,"#97b96f"],[185,223,11.4,"#94b86e"],[1840,571,11.4,"#94a245"],[1560,614,11.4,"#9e9141"],[1695,756,11.2,"#8b854e"],[1332,897,11,"#9cb86e"],[224,1269,11,"#9cba74"],[492,358,11,"#97b264"],[1870,531,11,"#93a241"],[1548,632,11,"#a8ad55"],[1051,945,11,"#b1ba73"],[295,954,11,"#97b46f"],[401,1009,11,"#98b872"],[222,1079,11,"#93b46d"],[749,1631,11,"#9bba6f"],[29,178,10.8,"#95bc5c"],[547,370,10.8,"#94a44b"],[388,808,10.8,"#96a143"],[1046,1037,10.8,"#94a443"],[0,219,10.8,"#97a647"],[953,627,10.8,"#93b46d"],[740,771,10.8,"#7e8335"],[209,1337,10.8,"#99b872"],[979,652,10.6,"#95a148"],[356,805,10.6,"#a1a75c"],[1707,821,10.6,"#a7af57"],[187,1064,10.6,"#9aa15c"],[301,1066,10.6,"#9cb876"],[1006,782,10.6,"#93a14c"],[1145,825,10.6,"#99ba6c"],[1675,856,10.6,"#b1b340"],[1088,927,10.6,"#9ebb70"],[193,1253,10.6,"#98ba70"],[1763,1337,10.4,"#889d4b"],[429,387,10.2,"#b0bc6e"],[1945,750,10.2,"#84943d"],[1792,820,10.2,"#9aba6f"],[175,1315,10.2,"#7e9d52"],[0,163,10.2,"#9ab972"],[19,215,10.2,"#92a449"],[695,582,10.2,"#959f40"],[1762,1325,10.2,"#7c9138"],[555,478,10,"#96a64a"],[630,581,10,"#96a143"],[692,651,10,"#94a341"],[1661,919,10,"#a7ba58"],[1271,924,10,"#709446"],[180,1102,10,"#9eaa53"],[192,1406,10,"#92a53d"],[889,1487,10,"#7ba159"],[601,577,9.8,"#aeb76f"],[1801,810,9.8,"#859d46"],[208,1230,9.8,"#8fa741"],[595,538,9.8,"#98a547"],[819,654,9.8,"#98a443"],[1325,706,9.8,"#98b66c"],[1723,781,9.8,"#b5b440"],[704,810,9.8,"#b2ba71"],[1070,824,9.8,"#9abb6e"],[1146,911,9.8,"#95a047"],[1150,940,9.8,"#949f43"],[1705,967,9.8,"#9ba048"],[252,1150,9.8,"#93a244"],[1706,1378,9.8,"#8e9f47"],[1004,1403,9.8,"#879e5d"],[517,368,9.6,"#96a443"],[758,421,9.6,"#96b968"],[882,580,9.6,"#96a247"],[1071,920,9.6,"#979d49"],[1759,1029,9.6,"#92a859"],[1735,1212,9.6,"#919e48"],[1321,1372,9.6,"#97a546"],[1743,1535,9.6,"#959e43"],[1580,1638,9.6,"#95a044"],[237,0,9.4,"#98a44b"],[26,130,9.4,"#92a548"],[1513,510,9.4,"#97a443"],[1882,538,9.4,"#9dba66"],[220,708,9.4,"#8b9f42"],[652,767,9.4,"#d0d3a0"],[767,780,9.4,"#8eb366"],[1745,1236,9.4,"#979e4e"],[1260,1296,9.4,"#98a648"],[900,1373,9.4,"#95a046"],[1238,1402,9.4,"#88a05d"],[1338,1416,9.4,"#96a146"],[517,349,9.4,"#8c9844"],[38,352,9.4,"#959f47"],[476,393,9.4,"#99a347"],[682,393,9.4,"#92a14a"],[1609,495,9.4,"#91b974"],[1080,514,9.4,"#989f47"],[1158,514,9.4,"#969f45"],[1194,514,9.4,"#97a03e"],[914,580,9.4,"#98a048"],[947,580,9.4,"#97a444"],[978,580,9.4,"#95a344"],[1009,580,9.4,"#99a049"],[1097,580,9.4,"#98a043"],[704,699,9.4,"#97a241"],[1094,825,9.4,"#96bc6d"],[1924,845,9.4,"#7a9a4d"],[1570,874,9.4,"#93b76a"],[1124,937,9.4,"#94b670"],[1758,1061,9.4,"#95a344"],[212,1114,9.4,"#99a347"],[1329,1302,9.4,"#91a952"],[1005,1375,9.4,"#839c56"],[179,1427,9.4,"#96a243"],[198,1431,9.4,"#99a23d"],[888,1461,9.4,"#96a148"],[904,1487,9.4,"#94a044"],[1053,1538,9.4,"#86a162"],[1343,1551,9.4,"#959d43"],[1292,1553,9.4,"#9aa44a"],[1582,1584,9.4,"#99b96f"],[1550,1595,9.4,"#9fb569"],[813,1597,9.4,"#93a349"],[1577,1610,9.4,"#94a049"],[1,13,9.2,"#8f9f44"],[582,370,9.2,"#94a047"],[528,404,9.2,"#94a450"],[278,410,9.2,"#979e47"],[1828,502,9.2,"#94b46e"],[1378,510,9.2,"#95a146"],[1228,511,9.2,"#969f41"],[974,513,9.2,"#96a14b"],[1103,514,9.2,"#93a140"],[940,519,9.2,"#96a23f"],[480,556,9.2,"#94b771"],[254,573,9.2,"#96a145"],[1873,596,9.2,"#99b870"],[1936,667,9.2,"#99b571"],[1963,682,9.2,"#989f4b"],[1246,710,9.2,"#93b569"],[1429,732,9.2,"#8cb561"],[1673,754,9.2,"#b4b73e"],[1514,794,9.2,"#93b66c"],[1576,818,9.2,"#95873c"],[1936,830,9.2,"#96a546"],[1651,860,9.2,"#858737"],[1009,1191,9.2,"#94a13f"],[1304,1239,9.2,"#969e47"],[1783,1291,9.2,"#95a14a"],[1812,1305,9.2,"#9aa349"],[1781,1367,9.2,"#96a047"],[1305,1470,9.2,"#7d9e52"],[886,1503,9.2,"#969f43"],[842,1532,9.2,"#9a9f45"],[807,1577,9.2,"#92a246"],[1407,1589,9.2,"#94a03f"],[1510,1623,9.2,"#989f4b"],[1775,1690,9.2,"#98a047"],[204,25,9,"#95a148"],[244,122,9,"#8fa749"],[234,189,9,"#8ea34a"],[0,192,9,"#9ca44f"],[267,202,9,"#8fa247"],[222,209,9,"#8ba344"],[200,238,9,"#95a04b"],[196,281,9,"#93a249"],[33,294,9,"#99a247"],[476,363,9,"#929f46"],[399,403,9,"#97a147"],[332,405,9,"#99a444"],[1777,491,9,"#9cb56f"],[227,573,9,"#9eaa55"],[1520,595,9,"#b6b545"],[227,609,9,"#94a048"],[1307,705,9,"#b4b778"],[1277,708,9,"#8cb26b"],[1182,727,9,"#96b26a"],[837,815,9,"#9ba342"],[1765,928,9,"#9ca347"],[1597,940,9,"#9db875"],[210,1192,9,"#92a343"],[1698,1231,9,"#99a241"],[936,1234,9,"#809f55"],[172,1236,9,"#93a14d"],[944,1461,9,"#c7d39a"],[1784,1501,9,"#97a046"],[1762,1527,9,"#95a145"],[954,1571,9,"#999e4c"],[1667,1671,9,"#989e49"],[18,47,8.8,"#93a44d"],[234,78,8.8,"#95a046"],[230,102,8.8,"#94a449"],[189,122,8.8,"#939d47"],[209,307,8.8,"#92a44a"],[619,358,8.8,"#91b360"],[427,375,8.8,"#8eb168"],[495,375,8.8,"#90a241"],[419,395,8.8,"#939f43"],[498,397,8.8,"#929d42"],[667,404,8.8,"#99a349"],[303,407,8.8,"#9aa24e"],[1601,447,8.8,"#95b86c"],[1623,479,8.8,"#949c46"],[1856,482,8.8,"#8bb367"],[1653,483,8.8,"#979e49"],[770,485,8.8,"#95b569"],[826,485,8.8,"#8fae66"],[870,521,8.8,"#949d47"],[263,546,8.8,"#98a048"],[321,546,8.8,"#96a047"],[1864,617,8.8,"#93b56a"],[1974,643,8.8,"#94b16b"],[221,669,8.8,"#959f40"],[1794,691,8.8,"#92b566"],[1939,710,8.8,"#95a344"],[619,766,8.8,"#d1d19e"],[1532,766,8.8,"#a69f3f"],[1129,825,8.8,"#adb86d"],[1933,852,8.8,"#939f46"],[1588,905,8.8,"#99b769"],[1050,912,8.8,"#959f4b"],[1754,1098,8.8,"#94a448"],[1503,1139,8.8,"#94b769"],[1046,1160,8.8,"#96b970"],[1602,1164,8.8,"#91b068"],[1337,1246,8.8,"#969f4d"],[1757,1256,8.8,"#929d40"],[1349,1292,8.8,"#969c49"],[1791,1332,8.8,"#939b4b"],[1742,1348,8.8,"#94a542"],[175,1355,8.8,"#92a041"],[900,1425,8.8,"#96a73e"],[1332,1465,8.8,"#99a245"],[1769,1466,8.8,"#94a140"],[1363,1520,8.8,"#96a43e"],[1041,1534,8.8,"#91a368"],[1357,1575,8.8,"#9eb66e"],[882,1583,8.8,"#929d43"],[1426,1608,8.8,"#95a140"],[243,154,8.6,"#989e47"],[630,380,8.6,"#98a043"],[1358,514,8.6,"#979e41"],[789,580,8.6,"#989e41"],[1114,766,8.6,"#91a863"],[844,772,8.6,"#b3b873"],[1653,842,8.6,"#adb442"],[199,870,8.6,"#97a348"],[198,84,8.6,"#919d42"],[19,237,8.6,"#95a049"],[1004,653,8.6,"#a3af66"],[1493,731,8.6,"#878738"],[1159,738,8.6,"#98b368"],[1103,774,8.6,"#a9b56f"],[1093,783,8.6,"#87ac62"],[1555,846,8.6,"#94b267"],[1783,859,8.6,"#716c3c"],[1011,1096,8.6,"#97a144"],[1753,1138,8.6,"#9aa745"],[1010,1162,8.6,"#b0b56f"],[1680,1198,8.6,"#a8b64a"],[1723,1528,8.6,"#93a247"],[0,69,8.4,"#9fa85c"],[309,573,8.4,"#98a246"],[1237,1373,8.4,"#899e58"],[1003,1433,8.4,"#86a054"],[940,1476,8.4,"#839c58"],[263,80,8.4,"#98a249"],[850,581,8.4,"#919c3f"],[1932,635,8.4,"#afb971"],[657,723,8.4,"#889540"],[518,768,8.4,"#97a244"],[1015,769,8.4,"#b0b76a"],[1535,821,8.4,"#90b368"],[1212,941,8.4,"#86aa5f"],[1588,1097,8.4,"#b0ba6d"],[562,369,8.2,"#94b167"],[1457,507,8.2,"#c0c384"],[1790,508,8.2,"#9aa548"],[578,510,8.2,"#909c47"],[1222,616,8.2,"#9b9e46"],[1078,798,8.2,"#86a75d"],[1654,929,8.2,"#b8b344"],[1250,1290,8.2,"#84a45f"],[831,1583,8.2,"#91a943"],[714,394,8,"#98a150"],[815,450,8,"#98af67"],[817,580,8,"#94a246"],[756,581,8,"#979f42"],[1156,607,8,"#9ca246"],[485,682,8,"#c8cb90"],[1421,693,8,"#9fa248"],[636,767,8,"#cecf9f"],[1773,835,8,"#98a44a"],[1010,1067,8,"#b0bb70"],[1322,1124,8,"#9aba6b"],[1046,1191,8,"#94b772"],[1607,1202,8,"#9ab673"],[166,1272,8,"#a1b470"],[25,371,8,"#92a248"],[381,405,8,"#93a743"],[1671,462,8,"#92ad69"],[1591,506,8,"#9bb870"],[1239,580,8,"#98a345"],[1296,581,8,"#93a138"],[1337,581,8,"#949f42"],[1266,615,8,"#9d9c4c"],[683,734,8,"#9abd73"],[1141,746,8,"#97b56d"],[705,796,8,"#cdd2a2"],[1896,855,8,"#86ad61"],[1120,911,8,"#afb571"],[1244,915,8,"#b1b770"],[1605,979,8,"#88a464"],[1011,1034,8,"#b4ba76"],[1451,1121,8,"#97b972"],[1291,1193,8,"#8fad62"],[1470,1198,8,"#90b165"],[1548,1200,8,"#afb672"],[1688,1239,8,"#90a85f"],[1240,1435,8,"#829e5d"],[1763,1507,8,"#97b16c"],[0,253,7.8,"#89b563"],[0,269,7.8,"#799138"],[441,388,7.8,"#939a44"],[1338,513,7.8,"#8eb266"],[1054,581,7.8,"#969e48"],[1191,581,7.8,"#9aa046"],[984,620,7.8,"#979c45"],[1910,628,7.8,"#93b674"],[1587,838,7.8,"#9b9e45"],[1692,1024,7.8,"#95b069"],[1436,1202,7.8,"#8fad61"],[1334,1360,7.8,"#8fb767"],[1337,1383,7.8,"#8cb66a"],[1549,488,7.6,"#94ae65"],[1283,512,7.6,"#93ba6e"],[352,544,7.6,"#99a347"],[1144,580,7.6,"#97a345"],[1862,664,7.6,"#98aa68"],[1399,687,7.6,"#8c8435"],[576,713,7.6,"#9ab477"],[608,765,7.6,"#d0cfa0"],[1011,1127,7.6,"#b3b672"],[1485,1166,7.6,"#91b06c"],[1525,1170,7.6,"#91ac65"],[1783,1171,7.6,"#91b066"],[982,1227,7.6,"#7fa055"],[1248,1268,7.6,"#96b36b"],[219,1300,7.6,"#a4be78"],[1254,1312,7.6,"#9cb870"],[1737,1475,7.6,"#7b9145"],[1335,1488,7.6,"#89b061"],[1426,1592,7.6,"#8fb362"],[1713,1695,7.6,"#91b36b"],[42,182,7.4,"#949c43"],[445,551,7.4,"#abb568"],[1870,557,7.4,"#8faf69"],[1896,608,7.4,"#749341"],[1401,717,7.4,"#9bb872"],[554,804,7.4,"#cecc9e"],[1780,886,7.4,"#90b46e"],[1012,974,7.4,"#abb867"],[1045,1103,7.4,"#9ab777"],[1598,1178,7.4,"#b3b740"],[1399,1204,7.4,"#88ae5f"],[1302,1447,7.4,"#7d9b4e"],[1371,581,7.2,"#969c4a"],[1238,620,7.2,"#a1b86f"],[676,650,7.2,"#afbb71"],[1685,1064,7.2,"#b3b54c"],[176,1173,7.2,"#749850"],[978,1245,7.2,"#889258"],[1495,487,7.2,"#95b369"],[776,502,7.2,"#a0bd75"],[1319,511,7.2,"#96b463"],[1582,604,7.2,"#adb237"],[527,740,7.2,"#8d973a"],[1692,801,7.2,"#98a64e"],[1748,831,7.2,"#b1b840"],[1744,841,7.2,"#9bbd6f"],[1291,920,7.2,"#939f3f"],[1694,1034,7.2,"#aab441"],[1045,1068,7.2,"#96ba72"],[1679,1114,7.2,"#9bb674"],[1472,1142,7.2,"#b3b96e"],[1712,1324,7.2,"#9ca046"],[197,1330,7.2,"#79974f"],[1767,1381,7.2,"#95af63"],[1795,1516,7.2,"#8faf66"],[1345,1530,7.2,"#90a864"],[1613,1638,7.2,"#92ac66"],[1587,1656,7.2,"#94b86a"],[1643,1671,7.2,"#9bb86f"],[203,43,7,"#93b568"],[43,333,7,"#89ab5b"],[857,488,7,"#8cb467"],[1904,494,7,"#8fb566"],[893,509,7,"#95ac69"],[1544,512,7,"#93b863"],[1305,513,7,"#92b56c"],[1823,514,7,"#93a44e"],[277,574,7,"#91b568"],[664,581,7,"#aeb675"],[725,581,7,"#b0b770"],[1249,615,7,"#95b16d"],[773,651,7,"#b1b674"],[801,652,7,"#b2b96a"],[1834,663,7,"#96af6a"],[484,692,7,"#c8cb92"],[1441,701,7,"#988b44"],[824,713,7,"#b0b76c"],[824,739,7,"#afb46a"],[236,747,7,"#bcb270"],[810,758,7,"#b3b96f"],[653,817,7,"#9cb972"],[1770,857,7,"#82a85d"],[1764,983,7,"#8fb36f"],[1011,1002,7,"#b7ba79"],[1044,1004,7,"#98b974"],[1044,1131,7,"#97b870"],[1751,1195,7,"#8db15f"],[1334,1257,7,"#98b569"],[1260,1330,7,"#9db372"],[1760,1362,7,"#95b96b"],[1707,1439,7,"#87ab6a"],[1025,1525,7,"#828f4e"],[1180,1540,7,"#7d914f"],[959,1552,7,"#8db261"],[1327,1589,7,"#92b86a"],[1489,1627,7,"#9ab669"],[1418,1636,7,"#9eb86e"],[23,87,6.6,"#94b467"],[969,621,6.6,"#85843b"],[939,622,6.6,"#85853e"],[1936,695,6.6,"#92b169"],[628,704,6.6,"#99a249"],[761,731,6.6,"#a3a966"],[560,744,6.6,"#93a645"],[555,769,6.6,"#d0d4a2"],[1597,855,6.6,"#878438"],[1864,859,6.6,"#85aa61"],[1891,864,6.6,"#83a056"],[1726,901,6.6,"#84a458"],[1686,1055,6.6,"#96b26d"],[180,1250,6.6,"#99c177"],[1225,1522,6.6,"#778e45"],[1347,1592,6.6,"#9bb070"],[1486,599,6.4,"#999e3e"],[714,748,6.4,"#a29c4c"],[1932,813,6.4,"#8fac61"],[1283,925,6.4,"#a0a961"],[1096,1003,6.4,"#cdd5a4"],[1359,1203,6.4,"#8fb063"],[1285,1296,6.4,"#98a249"],[1699,1312,6.4,"#87a762"],[1773,1319,6.4,"#858f3a"],[1015,1408,6.4,"#b6c68c"],[1227,1408,6.4,"#b4c68d"],[240,758,6.4,"#bbb36a"],[909,769,6.4,"#b7c881"],[401,809,6.4,"#cfd09e"],[571,810,6.4,"#cfce9e"],[1720,908,6.4,"#a9b346"],[451,1161,6.4,"#90a967"],[1751,1544,6.4,"#99b268"],[1127,610,6.2,"#8c8437"],[795,789,6.2,"#9da74e"],[1545,824,6.2,"#939f45"],[1735,870,6.2,"#92b168"],[1699,993,6.2,"#98bb71"],[1097,1015,6.2,"#c8cfa0"],[1680,1105,6.2,"#b4b944"],[976,1235,6.2,"#789d56"],[199,165,6,"#96b266"],[184,179,6,"#93b56d"],[208,221,6,"#96bb69"],[1169,513,6,"#95b26b"],[1205,513,6,"#97b770"],[1140,612,6,"#92af6c"],[1943,738,6,"#aeae5c"],[447,768,6,"#cfd29e"],[854,769,6,"#b8c57e"],[862,769,6,"#bac881"],[870,769,6,"#b9c882"],[878,769,6,"#b9cb86"],[886,769,6,"#b7c983"],[894,769,6,"#b9cb84"],[560,811,6,"#d2d0a1"],[1754,820,6,"#afb746"],[1793,857,6,"#7b8d3c"],[1304,917,6,"#97a443"],[1783,943,6,"#a1b35f"],[1043,974,6,"#99b770"],[209,1074,6,"#a4c379"],[1774,1342,6,"#85903a"],[1016,1379,6,"#bbc78b"],[895,1409,6,"#90b268"],[937,1452,6,"#8da460"],[1291,1456,6,"#838f59"],[951,1481,6,"#b8c78e"],[1715,1492,6,"#97b66e"],[16,66,5.8,"#98ba68"],[504,364,5.8,"#758c4d"],[1138,514,5.8,"#8ea157"],[901,770,5.8,"#b6c782"],[580,810,5.8,"#cfd09f"],[758,821,5.8,"#86913c"],[1580,879,5.8,"#919a44"],[1326,909,5.8,"#9ea95c"],[263,930,5.8,"#94b167"],[1607,934,5.8,"#909341"],[429,1010,5.8,"#99b470"],[445,1060,5.8,"#b8c774"],[470,1080,5.8,"#b0c375"],[228,1152,5.8,"#97b66f"],[443,1164,5.8,"#8ea968"],[1007,1239,5.8,"#89a160"],[163,1285,5.8,"#9cb973"],[1708,1453,5.8,"#9ab775"],[74,1519,5.8,"#b1c38a"],[1207,1528,5.8,"#88925e"],[1052,1557,5.8,"#829050"],[1186,1560,5.8,"#7c8e4a"],[74,43,5.6,"#bac085"],[74,326,5.6,"#b5be86"],[74,404,5.6,"#b9bb82"],[1447,508,5.6,"#9ba445"],[75,560,5.6,"#b8bd85"],[75,570,5.6,"#b7bf89"],[74,589,5.6,"#b3c286"],[74,775,5.6,"#b8bf83"],[74,844,5.6,"#b0bc87"],[74,873,5.6,"#b2bd88"],[74,941,5.6,"#b7bf83"],[74,951,5.6,"#b4be87"],[74,980,5.6,"#b8bf8c"],[456,1065,5.6,"#b1c97d"],[74,1196,5.6,"#b8c08b"],[74,1235,5.6,"#b2c188"],[75,1245,5.6,"#b2bc86"],[1687,1279,5.6,"#a9b473"],[74,1283,5.6,"#b7be89"],[1733,1397,5.6,"#97a54d"],[74,1567,5.6,"#b5c088"],[74,1664,5.6,"#b6be88"],[74,1674,5.6,"#b9bf86"],[75,1713,5.6,"#b5c08c"]],blocks:[{p:[[1711,1660],[1709,1672],[1717,1672],[1724,1680],[1741,1676],[1745,1679],[1742,1683],[1744,1688],[1750,1684],[1751,1673],[1755,1669],[1753,1657],[1743,1656],[1734,1661],[1727,1654],[1722,1653]],h:19.8},{p:[[995,1552],[997,1559],[1011,1565],[1011,1587],[1015,1590],[1131,1589],[1129,1585],[1110,1585],[1104,1580],[1100,1582],[1087,1580],[1079,1585],[1073,1582],[1067,1584],[1060,1575],[1051,1579],[1041,1568],[1042,1560],[1039,1558],[1034,1560],[1022,1554]],h:23.4},{p:[[1252,1549],[1216,1552],[1204,1562],[1196,1561],[1198,1571],[1192,1575],[1190,1582],[1186,1585],[1181,1582],[1176,1585],[1170,1578],[1164,1585],[1160,1582],[1161,1574],[1157,1571],[1152,1581],[1142,1581],[1141,1590],[1187,1588],[1216,1591],[1220,1587],[1220,1565],[1224,1562],[1245,1562],[1249,1559]],h:22.4},{p:[[1171,1559],[1170,1555],[1160,1552],[1163,1546],[1170,1545],[1167,1540],[1136,1543],[1082,1542],[1074,1551],[1066,1555],[1075,1564],[1082,1562],[1088,1566],[1093,1560],[1101,1559],[1110,1567],[1117,1562],[1129,1567],[1140,1563],[1147,1566],[1156,1562],[1164,1568]],h:23.7},{p:[[1833,1680],[1749,1607],[1828,1515],[1912,1588]],h:36.4,box:1},{p:[[1571,1520],[1565,1515],[1556,1515],[1543,1521],[1539,1533],[1535,1536],[1512,1536],[1505,1543],[1505,1560],[1512,1567],[1535,1566],[1542,1562],[1542,1554],[1545,1552],[1541,1547],[1543,1542],[1558,1546],[1574,1538]],h:23.3},{p:[[989,1520],[1003,1526],[1014,1524],[1015,1519],[1025,1512],[1035,1521],[1060,1525],[1070,1532],[1161,1531],[1170,1527],[1190,1533],[1196,1525],[1206,1519],[1212,1520],[1220,1513],[1241,1517],[1238,1509],[1226,1510],[1222,1499],[1209,1499],[1169,1478],[1158,1477],[1149,1469],[1125,1482],[1109,1481],[1091,1469],[1025,1499],[1003,1500],[998,1507],[990,1509]],h:37.5},{p:[[1586,1423],[1583,1422],[1574,1427],[1563,1424],[1554,1428],[1553,1433],[1562,1439],[1576,1431],[1583,1434],[1587,1432]],h:16.6},{p:[[1721,1387],[1716,1388],[1714,1401],[1719,1414],[1724,1412],[1725,1406],[1724,1389]],h:15.7},{p:[[1537,1373],[1535,1376],[1540,1413],[1543,1415],[1542,1424],[1547,1428],[1550,1421],[1547,1403],[1551,1398],[1544,1390],[1544,1376]],h:17.3},{p:[[1667,1334],[1676,1338],[1689,1329],[1694,1330],[1700,1327],[1701,1323],[1697,1320],[1691,1319],[1685,1322],[1672,1318],[1667,1321]],h:17.3},{p:[[1303,1300],[1278,1308],[1270,1325],[1269,1348],[1248,1352],[1248,1364],[1257,1370],[1257,1380],[1249,1387],[1249,1392],[1259,1400],[1271,1398],[1282,1403],[1289,1417],[1288,1429],[1296,1433],[1299,1423],[1311,1414],[1312,1384],[1303,1376],[1310,1369],[1311,1359],[1324,1347],[1328,1335],[1326,1317],[1315,1304]],h:32.1},{p:[[1664,1296],[1665,1308],[1672,1312],[1682,1304],[1688,1307],[1697,1302],[1697,1299],[1688,1295],[1682,1298],[1669,1292]],h:17.1},{p:[[1544,1282],[1530,1289],[1531,1297],[1539,1303],[1535,1306],[1528,1300],[1518,1305],[1514,1312],[1516,1315],[1525,1313],[1531,1322],[1520,1337],[1524,1368],[1532,1371],[1535,1361],[1530,1339],[1535,1331],[1533,1320],[1538,1316],[1569,1319],[1575,1349],[1570,1353],[1562,1352],[1560,1360],[1563,1365],[1579,1372],[1580,1387],[1565,1395],[1568,1406],[1580,1404],[1585,1408],[1588,1421],[1594,1417],[1576,1297],[1563,1284],[1555,1288]],h:27.1},{p:[[1444,1274],[1423,1272],[1392,1298],[1368,1298],[1352,1303],[1355,1322],[1347,1340],[1348,1477],[1351,1479],[1367,1478],[1365,1468],[1381,1461],[1492,1462],[1496,1465],[1495,1470],[1502,1471],[1511,1458],[1511,1430],[1518,1425],[1516,1419],[1497,1420],[1496,1437],[1474,1450],[1410,1450],[1392,1443],[1385,1434],[1385,1420],[1375,1417],[1378,1412],[1375,1397],[1379,1394],[1518,1394],[1503,1379],[1496,1387],[1480,1387],[1477,1368],[1461,1364],[1463,1359],[1475,1358],[1479,1351],[1485,1350],[1477,1344],[1477,1338],[1466,1345],[1451,1345],[1444,1340],[1459,1328],[1467,1330],[1473,1324],[1464,1322],[1458,1315],[1461,1307],[1456,1304],[1454,1286]],h:38},{p:[[1659,1254],[1660,1263],[1666,1267],[1679,1260],[1686,1263],[1693,1260],[1690,1248],[1678,1252],[1665,1248]],h:17.5},{p:[[959,1237],[952,1244],[946,1243],[948,1250],[944,1253],[927,1252],[922,1262],[923,1277],[933,1279],[929,1284],[923,1283],[924,1323],[946,1327],[937,1342],[942,1362],[935,1366],[936,1371],[927,1379],[935,1394],[933,1404],[925,1407],[933,1412],[931,1418],[925,1419],[925,1426],[934,1438],[939,1430],[943,1430],[944,1440],[953,1448],[958,1447],[952,1434],[955,1421],[967,1411],[985,1413],[990,1405],[987,1399],[989,1372],[985,1365],[973,1360],[975,1341],[967,1329],[971,1324],[987,1323],[987,1297],[970,1296],[958,1282],[960,1261],[968,1256],[967,1246]],h:35.6},{p:[[1656,1231],[1662,1236],[1679,1228],[1681,1222],[1688,1222],[1688,1217],[1685,1215],[1674,1219],[1662,1215],[1655,1221]],h:17.3},{p:[[1688,1126],[1690,1129],[1708,1132],[1708,1124],[1704,1122],[1692,1122]],h:15.2},{p:[[1445,1108],[1427,1103],[1401,1103],[1396,1106],[1395,1114],[1373,1119],[1365,1135],[1351,1140],[1351,1159],[1359,1174],[1407,1175],[1404,1157],[1409,1143],[1428,1127],[1442,1127],[1440,1118]],h:28.2},{p:[[973,1094],[968,1103],[969,1121],[955,1132],[952,1146],[961,1159],[961,1168],[968,1166],[972,1176],[986,1180],[995,1172],[992,1156],[997,1143],[988,1132],[1001,1126],[1003,1108],[998,1095]],h:25.8},{p:[[1545,1090],[1543,1093],[1549,1103],[1548,1108],[1560,1120],[1545,1140],[1541,1140],[1529,1126],[1521,1127],[1511,1122],[1508,1123],[1517,1135],[1526,1140],[1543,1157],[1556,1148],[1576,1121],[1576,1117]],h:21.4},{p:[[1467,1058],[1475,1067],[1471,1083],[1477,1085],[1484,1082],[1489,1083],[1494,1087],[1496,1097],[1504,1097],[1508,1089],[1495,1079],[1502,1065],[1492,1066],[1471,1056]],h:18.8},{p:[[1302,1039],[1309,1046],[1334,1057],[1334,1067],[1339,1079],[1351,1083],[1367,1076],[1371,1066],[1371,1057],[1364,1045],[1350,1042],[1343,1046],[1339,1043],[1339,1035],[1335,1031],[1319,1039]],h:22.6},{p:[[1526,1009],[1528,1031],[1543,1038],[1551,1035],[1550,1021],[1553,1012],[1536,1012],[1530,1007]],h:18.2},{p:[[1534,970],[1534,981],[1528,986],[1536,1e3],[1539,998],[1539,983],[1548,974],[1546,971]],h:16.1},{p:[[1342,960],[1328,959],[1305,968],[1299,977],[1317,975],[1335,983]],h:18.2},{p:[[1005,951],[991,960],[968,962],[965,969],[972,974],[972,989],[967,995],[959,990],[959,975],[942,976],[925,967],[925,1009],[941,1014],[951,1022],[957,1034],[967,1036],[965,1041],[959,1042],[956,1059],[972,1074],[985,1074],[997,1058],[996,1044],[990,1038],[1001,1034],[1002,1005],[993,1e3],[982,1001],[977,994],[987,987],[1010,987],[1e3,977],[1007,955]],h:31.2},{p:[[1496,898],[1500,904],[1495,915],[1500,920],[1497,924],[1500,939],[1505,924],[1516,916],[1531,919],[1537,925],[1541,938],[1546,935],[1557,937],[1564,925],[1575,922],[1575,909],[1563,914],[1552,908],[1549,897],[1542,902],[1536,898],[1526,898],[1524,906],[1515,913],[1505,910],[1499,903],[1501,898]],h:22.2},{p:[[1092,885],[1090,891],[1099,894],[1104,899],[1104,905],[1113,903],[1107,894],[1107,888]],h:15.6},{p:[[1063,885],[1062,888],[1068,892],[1067,903],[1072,906],[1081,905],[1083,895],[1075,892],[1069,884]],h:16.1},{p:[[1314,886],[1307,881],[1296,883],[1301,894],[1314,889]],h:15.1},{p:[[1718,870],[1709,877],[1709,885],[1714,890],[1726,887],[1726,881],[1719,883],[1715,880],[1717,876],[1723,875]],h:15.7},{p:[[1265,867],[1267,880],[1277,886],[1284,881],[1291,880],[1288,875],[1288,866],[1298,858],[1307,860],[1312,867],[1312,872],[1319,875],[1329,875],[1335,872],[1341,876],[1347,876],[1356,870],[1353,857],[1347,853],[1335,858],[1327,854],[1314,857],[1309,850],[1299,847],[1287,848],[1287,857],[1282,864],[1268,863]],h:22.3},{p:[[1719,849],[1718,859],[1726,864],[1735,858],[1743,860],[1743,854],[1738,853],[1730,845]],h:16.6},{p:[[1060,853],[1061,862],[1066,867],[1074,869],[1084,858],[1092,867],[1098,869],[1110,863],[1111,857],[1110,853],[1099,846],[1083,851],[1069,845],[1062,848]],h:19.6},{p:[[1526,841],[1520,845],[1520,849],[1530,855],[1532,864],[1527,871],[1520,874],[1520,884],[1527,886],[1531,891],[1533,888],[1530,886],[1529,877],[1538,869],[1548,869],[1548,857],[1544,854],[1541,845]],h:18.6},{p:[[800,845],[800,874],[804,874],[808,867],[814,865],[811,861],[813,853],[835,852],[839,855],[836,866],[843,871],[846,885],[850,885],[849,843],[806,840]],h:20.4},{p:[[1275,837],[1259,839],[1246,835],[1237,842],[1222,836],[1214,842],[1216,855],[1206,860],[1200,849],[1194,846],[1168,849],[1161,845],[1150,848],[1140,844],[1128,853],[1134,867],[1169,865],[1176,869],[1185,864],[1194,870],[1202,868],[1209,878],[1201,884],[1148,884],[1144,891],[1149,894],[1212,894],[1221,891],[1216,880],[1224,875],[1234,882],[1243,880],[1248,872],[1245,861],[1261,855]],h:28.6},{p:[[1872,814],[1875,820],[1885,822],[1891,810],[1877,809]],h:15.3},{p:[[1499,801],[1492,807],[1484,808],[1474,799],[1467,806],[1466,814],[1456,816],[1449,822],[1448,829],[1454,833],[1454,836],[1467,843],[1469,854],[1481,854],[1499,837],[1498,824],[1505,818],[1515,818],[1511,809]],h:23.4},{p:[[1338,788],[1332,794],[1330,801],[1335,807],[1343,810],[1348,802],[1345,795],[1350,790]],h:16.4},{p:[[314,778],[228,779],[204,787],[201,857],[212,861],[214,873],[224,872],[215,854],[215,846],[235,827],[246,825],[257,829],[266,837],[271,849],[268,864],[259,873],[246,878],[228,875],[234,882],[233,888],[240,894],[241,906],[227,926],[254,925],[274,919],[279,928],[295,927],[296,917],[314,905]],h:38},{p:[[992,777],[925,776],[922,779],[922,793],[940,800],[940,814],[955,816],[960,814],[960,807],[951,801],[951,791],[963,784],[968,786],[976,796],[993,796],[995,789]],h:22.1},{p:[[597,777],[590,775],[577,780],[550,780],[548,790],[561,793],[582,793],[587,796]],h:18.4},{p:[[1475,775],[1471,768],[1461,760],[1451,767],[1437,762],[1426,772],[1414,778],[1407,792],[1411,800],[1418,805],[1430,798],[1442,807],[1449,807],[1452,801],[1444,794],[1445,784],[1454,778],[1462,780],[1468,786],[1474,780]],h:22.6},{p:[[666,739],[663,741],[664,763],[674,766],[679,776],[660,780],[651,791],[653,806],[667,817],[687,818],[691,811],[691,797],[686,786],[707,780],[713,772],[713,760],[700,747],[687,747]],h:25.8},{p:[[1403,738],[1399,738],[1394,743],[1382,740],[1379,746],[1399,753]],h:15.5},{p:[[1164,760],[1164,765],[1170,769],[1166,795],[1179,796],[1184,803],[1184,813],[1180,817],[1183,823],[1177,829],[1189,834],[1197,827],[1195,818],[1208,806],[1219,805],[1230,815],[1243,810],[1254,815],[1264,810],[1272,814],[1285,810],[1294,815],[1307,808],[1305,796],[1310,790],[1323,790],[1332,784],[1332,761],[1338,754],[1335,743],[1329,741],[1242,741],[1233,755],[1237,760],[1238,775],[1237,789],[1232,793],[1228,790],[1229,759],[1219,759],[1211,750],[1217,738],[1228,736],[1225,730],[1193,731],[1191,745],[1205,754],[1204,763],[1196,769],[1187,767],[1180,756]],h:38},{p:[[330,751],[336,760],[416,757],[454,759],[462,755],[462,750],[454,747],[423,748],[416,743],[415,729],[402,726],[381,728],[377,745],[373,748],[334,748]],h:24.1},{p:[[1775,797],[1775,701],[1922,701],[1922,797]],h:38.6,box:1},{p:[[645,716],[622,719],[619,701],[610,692],[581,697],[584,720],[577,730],[569,733],[568,756],[579,765],[597,763],[604,751],[599,733],[611,727],[615,730],[614,743],[621,755],[629,758],[644,755],[652,741]],h:27.8},{p:[[640,661],[641,667],[651,671],[640,684],[641,703],[652,710],[674,706],[678,696],[672,680],[674,676],[679,676],[688,686],[703,684],[701,669],[707,664],[715,663],[724,669],[737,663],[745,668],[747,677],[736,687],[736,694],[730,701],[735,722],[743,727],[766,722],[777,743],[784,748],[814,747],[813,736],[820,725],[813,713],[820,703],[822,675],[810,662],[784,656],[772,663],[766,675],[759,677],[750,671],[747,657],[707,656],[696,664],[663,656],[645,656]],h:35.8},{p:[[876,663],[876,666],[891,672],[901,685],[897,697],[899,701],[915,700],[927,687],[941,686],[929,676],[930,667],[937,661],[947,662],[952,669],[951,678],[943,685],[953,687],[962,681],[961,658],[881,656]],h:23.9},{p:[[1103,654],[1106,658],[1106,672],[1109,680],[1120,679],[1114,672],[1114,663],[1125,655],[1136,662],[1137,670],[1153,669],[1154,656],[1146,651],[1110,650]],h:19},{p:[[1050,678],[1085,680],[1098,664],[1101,653],[1082,651],[1078,662],[1066,667],[1058,661],[1057,651],[1049,652]],h:20.2},{p:[[336,625],[323,628],[323,632],[319,635],[319,638],[332,651],[333,663],[328,673],[330,676],[339,673],[339,628]],h:18},{p:[[1523,612],[1521,613],[1520,633],[1522,636],[1531,622]],h:15.1},{p:[[1559,557],[1548,556],[1538,562],[1541,569],[1537,572],[1530,570],[1523,576],[1523,582],[1534,582],[1540,579],[1546,586],[1555,588],[1554,578],[1549,575],[1552,566],[1557,565]],h:18.1},{p:[[330,556],[340,565],[341,572],[345,574],[372,572],[376,568],[374,565],[364,568],[353,557]],h:17.3},{p:[[462,552],[457,557],[457,578],[463,583],[472,582],[478,577],[478,570],[467,560],[466,553]],h:17.4},{p:[[1218,555],[1220,558],[1226,555],[1237,558],[1265,556],[1259,549],[1257,538],[1228,540],[1225,550]],h:18.7},{p:[[1054,541],[1055,555],[1063,558],[1081,557],[1073,549],[1072,539],[1058,538]],h:17},{p:[[1359,555],[1352,550],[1351,540],[1344,537],[1329,539],[1329,549],[1322,557],[1357,558]],h:17.8},{p:[[922,539],[923,548],[917,556],[930,560],[945,557],[938,549],[939,538]],h:17.1},{p:[[723,536],[701,540],[696,537],[690,540],[670,538],[668,542],[678,545],[720,544]],h:16.3},{p:[[946,530],[961,542],[957,556],[966,556],[979,563],[994,558],[984,549],[984,541],[990,532],[984,529],[971,529],[965,533],[959,530]],h:19.7},{p:[[872,538],[875,556],[880,555],[885,558],[897,556],[902,559],[907,557],[900,548],[901,536],[895,530],[886,529],[880,532],[878,537]],h:18.8},{p:[[493,529],[502,544],[509,550],[514,550],[504,534],[497,528]],h:15.3},{p:[[1090,554],[1104,563],[1110,560],[1125,563],[1143,556],[1159,557],[1166,563],[1187,557],[1209,558],[1211,555],[1204,551],[1202,543],[1211,532],[1207,527],[1189,529],[1188,536],[1182,540],[1181,551],[1168,556],[1160,549],[1160,540],[1167,534],[1165,527],[1151,526],[1143,532],[1136,526],[1126,529],[1103,527],[1095,537],[1096,547]],h:26},{p:[[1314,529],[1305,525],[1293,530],[1288,538],[1281,539],[1282,548],[1271,559],[1286,561],[1294,557],[1313,556],[1307,549],[1307,540],[1315,533]],h:19.5},{p:[[712,524],[695,520],[690,523],[682,522],[677,527],[695,531],[700,528],[710,528]],h:15.8},{p:[[806,521],[806,537],[808,538],[818,533],[832,537],[841,533],[830,520]],h:17.5},{p:[[633,511],[630,525],[632,531],[638,535],[647,521]],h:16.1},{p:[[1366,616],[1366,508],[1475,508],[1475,616]],h:34.6,box:1},{p:[[785,567],[783,551],[772,547],[763,535],[763,523],[769,511],[763,507],[755,512],[743,498],[732,511],[721,516],[720,532],[729,531],[734,540],[754,539],[759,547],[755,553],[679,554],[668,551],[659,553],[654,563],[644,565],[633,553],[600,552],[602,561],[608,563],[617,575],[632,567],[673,573],[700,568],[711,575],[721,569],[761,568],[775,574]],h:29.3},{p:[[1560,520],[1560,527],[1570,526],[1581,535],[1576,546],[1560,547],[1564,551],[1606,551],[1616,537],[1627,544],[1657,551],[1677,563],[1681,570],[1689,570],[1692,574],[1689,580],[1703,591],[1708,601],[1709,616],[1704,629],[1729,642],[1740,639],[1753,624],[1759,623],[1778,640],[1779,649],[1792,657],[1808,679],[1820,674],[1817,656],[1832,641],[1835,630],[1852,609],[1826,587],[1813,604],[1781,582],[1776,584],[1779,595],[1788,594],[1792,599],[1786,609],[1694,540],[1698,535],[1706,543],[1715,542],[1723,552],[1757,572],[1767,584],[1773,584],[1764,568],[1734,546],[1727,545],[1691,513],[1702,497],[1678,480],[1670,481],[1655,509],[1642,519],[1640,525],[1625,524],[1617,534],[1611,527],[1614,525],[1612,520],[1612,526],[1606,530],[1597,528],[1595,520],[1586,517]],h:38},{p:[[510,453],[502,458],[501,477],[504,484],[511,490],[510,496],[518,499],[528,498],[535,490],[535,486],[528,488],[520,486],[512,480],[509,467],[517,459],[514,454]],h:18.2},{p:[[729,446],[722,447],[721,456],[714,455],[707,461],[702,458],[698,465],[704,467],[723,462],[724,456],[728,454]],h:15.9},{p:[[49,440],[45,448],[44,470],[45,476],[55,478],[57,475],[53,470],[52,457],[54,448]],h:16.5},{p:[[701,417],[695,427],[699,437],[694,442],[698,446],[698,451],[702,453],[709,440],[703,436],[708,428],[704,418]],h:16.5},{p:[[706,406],[689,407],[675,417],[672,439],[674,450],[683,459],[680,464],[682,467],[691,462],[692,456],[682,452],[683,446],[677,441],[677,428],[693,412],[702,413],[707,410]],h:18},{p:[[556,391],[549,400],[549,441],[559,448],[558,458],[579,476],[580,485],[553,489],[552,496],[559,507],[566,508],[571,493],[582,494],[597,513],[580,525],[581,530],[600,522],[599,517],[607,513],[611,516],[607,528],[611,538],[617,514],[631,508],[628,483],[632,474],[642,464],[663,458],[657,451],[629,460],[620,454],[630,446],[649,443],[651,396],[643,392]],h:37.9},{p:[[207,466],[125,384],[207,303],[288,384]],h:36.2,box:1},{p:[[659,281],[659,284],[666,287],[673,284],[678,287],[686,284],[692,287],[700,284],[706,287],[714,284],[723,287],[728,284],[721,279],[714,282],[708,278],[701,281],[693,278],[686,282],[679,278],[672,283],[665,279]],h:17.1},{p:[[633,280],[635,287],[643,284],[652,287],[657,284],[657,281],[652,279],[643,282],[637,278]],h:15.1},{p:[[604,196],[604,199],[608,201],[615,198],[621,202],[629,199],[638,202],[644,199],[651,203],[658,199],[666,202],[672,198],[679,202],[686,198],[694,202],[700,198],[706,202],[715,199],[722,203],[729,199],[733,201],[740,199],[737,193],[729,196],[724,193],[715,195],[691,193],[686,196],[679,193],[671,196],[666,193],[658,197],[652,193],[644,195],[635,193],[629,197],[623,193],[615,196],[607,193]],h:19.6},{p:[[687,138],[691,142],[701,139],[706,142],[715,140],[720,143],[728,140],[728,137],[723,134],[715,138],[709,134],[701,137],[693,134]],h:16},{p:[[630,137],[635,143],[643,140],[651,143],[657,139],[652,134],[644,137],[635,134]],h:15.4},{p:[[810,121],[808,122],[808,140],[816,141],[816,122]],h:15.3},{p:[[716,49],[716,52],[721,55],[729,52],[738,55],[741,52],[738,47],[729,50],[722,47]],h:15.1}],rounds:[[1667,1532,38.4],[399,1512,74.6]],stalls:[[1431,1542,124,68,0,2],[1308,1496,31.2,19.6,-.3,1],[926,1496,26,18.7,.3,1],[1379,1483,16.5,15.7,1.1,1],[1120,1368,29.3,28.6,.2,1],[1382,1254,61.1,59,-1.5,1],[1455,1243,43.7,41.7,-.2,1],[932,1188,34.7,21,1.5,1],[931,1111,76,21,-1.6,1],[1733,1082,21,21,-1.6,1],[1574,1055,29.5,21.3,.1,1],[742,1044,79.3,58.8,.8,2],[1731,1019,36,36,-1.6,1],[1589,990,15,14,-1.6,1],[1734,933,40.9,39.5,.1,1],[470,929,52.5,37.1,-1.5,1],[673,867,42,12,0,1],[590,878,70,64,-1.6,1],[456,867,65,49,0,1],[744,866,68,50,0,1],[1760,803,19.4,13.5,.2,1],[781,811,37,37,-1.6,1],[901,800,22.8,21,-.5,1],[735,806,41,38,-1.6,1],[629,786,17,12,0,1],[1691,779,19.9,12.8,1.3,1],[480,795,76.3,43.4,-.8,1],[1379,771,22,21,0,1],[982,679,22.4,22,-1.4,1],[258,643,94.6,68.8,-1.5,2],[396,564,22,16,0,1],[459,525,32,31,-1.6,1],[1769,536,124.4,22,.6,2],[129,448,40,9,-1.6,1],[452,424,87.3,37.4,.1,2],[4,306,23,9,-1.6,1]],tents:[[957,276,22,10,-1.6],[933,276,22,9,-1.6],[908,276,22,9,-1.6],[884,275,21,9,-1.6],[860,275,21,9,-1.6],[836,275,21,9,-1.6],[812,276,22,9,-1.6],[957,203,21,9,-1.6],[933,203,20,10,-1.6],[908,203,21,9,-1.6],[884,203,21,9,-1.6],[836,203,20,9,-1.6],[812,203,21,10,-1.6],[860,202,21,9,-1.6],[426,132,20,9,-1.6],[957,131,21,10,-1.6],[933,131,21,10,-1.6],[908,131,21,9,-1.6],[884,131,21,9,-1.6],[860,131,21,9,-1.6],[836,131,21,10,-1.6],[523,131,21,9,-1.6],[499,132,22,10,-1.6],[474,131,21,9,-1.6],[450,131,21,9,-1.6],[402,131,21,10,-1.6],[378,131,21,10,-1.6],[957,58,21,9,-1.6],[933,58,21,10,-1.6],[908,58,21,9,-1.6],[884,58,20,9,-1.6],[860,58,20,10,-1.6],[835,58,20,9,-1.6],[811,58,21.3,9.3,1.5]],parasols:[[985,1340,15.5],[1114,1088,22.3],[1503,979,16.8],[790,956,21.9],[1334,624,13.7],[1055,616,14],[884,616,13.8],[655,615,14],[773,615,13.6],[904,526,10.3],[1003,204,11.7],[1002,130,12.5],[1001,58,12.2],[575,57,12.1]],sails:[[1e3,1456,50.3,-1.4],[1325,1142,40.5,-.6],[1594,1056,40.5,-1.2],[1412,1010,42.1,-1.6],[1227,918,27.2,-1.5],[527,823,27.5,-1.4],[1111,811,55.7,-.5],[877,724,55,-1.6],[862,654,29.2,-1.5],[316,137,34.3,-1.6]],signs:[[1118,1449,30.7],[974,1431,19.6],[1265,1418,21.6],[977,1274,21.2],[1518,1256,35.9],[810,1203,30.1],[919,1157,21.3],[1690,1149,20.6],[1436,1159,31.7],[1351,1117,19.5],[1526,1105,21],[925,1043,30.1],[1313,1007,29.6],[1736,982,19.5],[576,982,30],[947,954,19.6],[1373,960,29.5],[1520,933,15.9],[1562,902,9.1],[1118,890,9],[1050,887,9],[1744,890,14.5],[370,905,31],[1080,882,9.1],[686,901,31.2],[823,882,20.9],[1300,870,9.8],[1275,854,11.2],[1454,851,12.4],[243,851,23.8],[1508,829,9],[1316,799,9.1],[962,795,9.1],[1455,789,9.1],[607,794,15.7],[1664,786,19.5],[1256,772,9],[1311,764,9],[967,740,17.3],[874,736,17.1],[940,671,9.1],[1125,667,9.1],[760,665,9.1],[308,657,22.3],[452,657,22.1],[393,652,30.1],[328,616,9.1],[1500,623,19.5],[647,553,9.1],[1362,544,9],[1214,544,9.2],[1125,544,9.1],[1084,544,9],[949,544,9],[911,544,9],[1569,536,9],[784,528,19.6],[702,436,26.2]],planets:[[576,1310,43.5],[718,1169,31.2],[570,1143,47.3],[425,1110,49.3],[843,1087,36.9],[737,1049,42.1],[789,955,24.5],[694,964,32.9],[590,872,41]],sea:[[[2078,0],[2075,172],[2081,277],[2101,389],[2141,522],[2148,612],[2132,686],[2091,792],[2048,940],[2007,1146],[1989,1334],[1999,1706],[1987,1799],[2239,1799],[2239,0]]],letters:[{p:[[1763,287],[1748,330],[1753,330],[1757,321],[1776,321],[1779,329],[1785,330],[1771,288]],holes:[[[1766,295],[1770,301],[1774,313],[1773,316],[1759,315]]]},{p:[[1722,287],[1721,329],[1741,330],[1741,326],[1729,326],[1726,322],[1726,287]],holes:[]},{p:[[1690,287],[1674,330],[1680,330],[1684,321],[1703,321],[1706,329],[1712,330],[1697,287]],holes:[[[1693,295],[1696,299],[1701,314],[1700,316],[1685,315]]]},{p:[[1660,287],[1660,330],[1665,330],[1665,287]],holes:[]},{p:[[1593,287],[1593,330],[1598,330],[1598,287]],holes:[]},{p:[[1584,287],[1560,287],[1560,330],[1565,329],[1565,312],[1567,310],[1580,310],[1580,306],[1565,305],[1565,293],[1567,291],[1584,291]],holes:[]},{p:[[1461,287],[1446,330],[1451,330],[1455,321],[1474,321],[1478,330],[1483,330],[1469,288]],holes:[[[1465,295],[1472,315],[1458,316],[1457,313],[1461,301]]]},{p:[[1409,287],[1409,291],[1419,291],[1421,293],[1421,330],[1426,330],[1426,294],[1429,291],[1438,291],[1438,287]],holes:[]},{p:[[1372,287],[1371,330],[1377,330],[1376,315],[1378,312],[1383,312],[1394,330],[1400,330],[1391,314],[1391,312],[1398,308],[1401,299],[1398,291],[1390,287]],holes:[[[1377,292],[1391,292],[1395,297],[1394,304],[1389,308],[1378,308]]]},{p:[[1339,287],[1324,330],[1329,330],[1333,321],[1352,321],[1355,330],[1361,330],[1346,287]],holes:[[[1342,295],[1350,313],[1349,316],[1334,315]]]},{p:[[1281,287],[1281,330],[1286,330],[1286,312],[1288,310],[1308,310],[1309,329],[1315,330],[1315,288],[1309,288],[1308,306],[1288,306],[1286,304],[1286,287]],holes:[]},{p:[[1622,287],[1616,290],[1609,298],[1607,304],[1608,316],[1615,326],[1624,330],[1635,330],[1643,326],[1648,319],[1641,319],[1637,324],[1631,326],[1621,324],[1616,320],[1613,313],[1614,300],[1619,294],[1626,291],[1633,291],[1642,298],[1648,297],[1639,288],[1629,286]],holes:[]},{p:[[1527,286],[1518,289],[1510,296],[1507,304],[1507,313],[1511,322],[1518,328],[1524,330],[1535,330],[1547,322],[1551,313],[1551,305],[1548,296],[1542,290]],holes:[[[1525,291],[1533,291],[1539,294],[1544,300],[1544,316],[1540,322],[1535,325],[1527,326],[1521,324],[1515,318],[1513,313],[1514,300],[1520,293]]]},{p:[[1897,284],[1889,290],[1888,297],[1893,297],[1893,294],[1897,289],[1903,288],[1910,293],[1910,301],[1907,307],[1887,326],[1887,328],[1917,329],[1916,325],[1899,325],[1897,323],[1911,310],[1916,298],[1912,287],[1906,284]],holes:[]},{p:[[1859,284],[1854,286],[1849,292],[1847,300],[1847,315],[1851,325],[1854,328],[1865,330],[1873,327],[1877,320],[1879,309],[1878,296],[1874,288],[1870,285]],holes:[[[1860,289],[1868,290],[1873,299],[1872,319],[1865,325],[1858,324],[1855,321],[1852,312],[1854,294]]]},{p:[[1819,284],[1812,289],[1810,297],[1815,297],[1816,293],[1820,289],[1826,288],[1832,293],[1832,302],[1826,311],[1810,325],[1810,329],[1839,329],[1839,325],[1820,324],[1836,306],[1838,293],[1836,289],[1829,284]],holes:[]},{p:[[1943,283],[1937,284],[1931,288],[1927,296],[1926,304],[1929,323],[1932,327],[1940,330],[1951,328],[1957,319],[1956,308],[1951,302],[1939,301],[1933,305],[1931,304],[1932,295],[1939,288],[1945,288],[1951,294],[1955,294],[1952,287]],holes:[[[1937,306],[1945,305],[1951,310],[1952,318],[1948,324],[1938,325],[1933,321],[1932,311]]]},{p:[[1817,150],[1816,197],[1819,211],[1829,227],[1845,239],[1856,243],[1873,245],[1904,243],[1923,234],[1937,219],[1943,203],[1943,150],[1938,145],[1928,145],[1922,153],[1923,189],[1922,202],[1919,209],[1907,221],[1892,226],[1868,226],[1859,224],[1850,219],[1842,211],[1837,197],[1837,151],[1832,145],[1828,144],[1822,145]],holes:[]},{p:[[1675,151],[1670,162],[1670,235],[1674,242],[1683,244],[1688,242],[1691,238],[1691,165],[1693,163],[1770,164],[1775,169],[1776,177],[1769,184],[1700,185],[1700,190],[1708,200],[1715,203],[1745,204],[1781,243],[1789,244],[1795,241],[1797,238],[1796,230],[1773,204],[1786,196],[1792,190],[1796,182],[1796,165],[1787,152],[1779,147],[1768,144],[1690,144],[1682,146]],holes:[]},{p:[[1639,144],[1633,147],[1630,151],[1630,236],[1632,241],[1638,244],[1646,243],[1651,237],[1651,151],[1647,146]],holes:[]},{p:[[1486,155],[1484,160],[1484,228],[1487,235],[1492,240],[1502,244],[1582,244],[1597,238],[1607,227],[1611,217],[1611,208],[1603,193],[1610,183],[1611,170],[1605,156],[1595,148],[1581,144],[1504,144],[1494,147]],holes:[[[1505,164],[1584,164],[1589,169],[1590,176],[1585,183],[1580,185],[1513,185],[1516,194],[1522,200],[1530,203],[1584,204],[1590,212],[1589,219],[1582,225],[1507,225],[1505,223]]]},{p:[[1452,144],[1444,151],[1444,238],[1449,243],[1457,244],[1460,243],[1465,236],[1465,152],[1459,145]],holes:[]},{p:[[1299,149],[1298,238],[1301,242],[1311,244],[1318,239],[1318,179],[1320,176],[1407,242],[1417,244],[1424,239],[1425,157],[1424,150],[1419,145],[1409,145],[1404,150],[1404,211],[1402,213],[1315,146],[1306,144]],holes:[]}],grid:{g:4,w:560,h:450,path:"AAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAABAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAHAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAB8AAAAAAAwAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAH4AAAAPgAAAAAAAAAAgAAAAAAAgAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB+AAAAD4AAAAAAAAAAMAAAAAAAMAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAeAAAAAAAAAADAAAAAAACAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAHgAAAAAAAAAB4AAAAAAAwAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAAAB8AAAAB8AAAAAAAAAAQAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAfAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAHwAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAfPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAHwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf8AAAAAAAAAAAAB8AAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAPwAAAAAAAAAAAAAAABwAAAAAAA4AAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAcAAAAAAAOAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAA/AAAAAAAAAAAAAAAACAAAAAAADAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAgAAAAAAAwAAAAAAAADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAIAAAAAAAIAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAPwAAAAAAAAAAAAAAABgAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAMAAAAAAAOAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA/AAAAAAAAAAAAAAAADAAAAAAADgAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAPwAAAAAAAAAAAAAAAAwAAAAAAA4AAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAD8AAAAAAAAAAAAAAAABAAAAAAAMAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAA/AAAAAAAAAAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAABAAAAAPwAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAAAf////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAA4AAAAA/AAAAAAD//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAOAAAAAPwAAAAAP////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAADgAAAAD8AAAAAf////////8H///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAwAAAAA/AAAAA/////////gAf///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAEAAAAAPgAAAB////////4AAH////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADwAAAD////////8AAB//z//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAA4AAAB///////4/AAAP/4eA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAMAAAAP//////+GAAAD/8DAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAADAAAAD///////jAAAA+/AgB//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAwAAAA///////4AAAAAAAIAf//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAMAAAAH/////+GAAAAAAAGAHv//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAB//////AAAAAAAAAABgf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAf/////wAAAAgAACAAQH///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAH/////8AAAAAAAAAAIA////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAQAB//////AAAAAAwAIAGAGH//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAQAAAAAAAAAAf/////gAAAAA4wGBDAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAAAOAAAAAAAAAAH///f/wAAAADwAAAfgAAP///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAADwAAAABAAAAB//zA7AAAAAA4AAABwAAB////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAA+AAAAAQAAAA7w4AAAACAAAGAAAAAAwAH////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAP4AAAAEAAAAIIEAAAAAgAABAAAAAAYAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAAD/AAAABAAAAAABAAAAADxBgAAAAAAACAPg////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAA/wAAAAIAAABAAQAAAAAABwEAAAAAAAAB4P////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8AAAAAP+IAAADAAAAQAGAAAAAAAYBAAAAAAAAAOD/////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAD/iAAAowAAAODDyAAYAAAABwAAAAwAAABA//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/4AAAAA/8AAAeOAAADx//wYGAAAAA8AAAAPAAAAYf//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAP/AAAAHwAAAAAAA+BgAAAAPAAAADgAAAH////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAD/gAAAD/AAAAAAAPgYAAAADwAAAA4AAOD+f//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAA/4AAAD/4AAAAAAD4HAAAAA8AAAAOAAD7/Hwf/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAG4//AAAAAAAsBwAAAAPAAAADgAA/gQgD///////AAAAAAAAAAAAAAAAAAAH///8P//8AAAAAAAAAAAAAA///wAAAAAAAAOeP/4AAAAAAJAPMAAIHwAAAA4AAPwEQA////////gAAAAAAAAAAAAAAAB//////B/////4AAAAAAAAAAAf//+AAAAA/+Of/h/+AAAAAAAQD/3DvhyAAAAeAAH8A4AH////////wAAAAAAAAAAAAAH///////gP///////AAAAAAAAAf///gAAAAP/B//wf/wAAAAAAEA////4AYAgAxwAB+AOAB/////////wAAAAAAAAAAB/////////4D//wf/////AAAAAAAf///4AAAAD/w//8H/+AAAAAAHAP///8ACAABgEAAfgDgAf//////////gAAAAAAAH///////////B//AD///////8AAAAf///+AAAAA/8P//B//gf////z4D///+AAgAAABgAP4A8AP////////////gAAAH/////////////4/vgAf/////////AA/////wAAAAP/B//w//8P/////+A////AAIAAAAEAD8APwDh///////////////////////////////x4AA////////////////8AAAAD/wf/8P//n//////gP///wAAAAAAAEB+AAfD4P//////////////////////////////8OAAHv///////////////AAAAA/8P//j/////////5D///4AAAAAAADn/hAD/+A////////////////////////////+PwHwABAz///3//////////4AAAAP/B//wf/////////o////AAAAAAAA+B/yAY/AD/////////////////////////4P+B4GDAAAAHwPwf/////////+AAAAD/4f/8H/////////6////wAAEAAAAHAPwAEDwA////////////////////////+cBvAMBAwAAAB4B4H//////////gAAAA/+P//B/////////8H///+AABAAAABgB8AAAwAP////////////////////////CAAwDAQAAAAAGAeB//////////4AAAAP/D//wf////////+A////gAAAAAAAAAfAAAIAB///////////////////////AAAAMAAAAAAgAAADgf5/////////AAAAD/wf/+P////////PgP///4AQAAAAAAADgAACAAcH/////////////////////gAAADAAAAAEYAAAA8H8P////////wAAAA/8P//D////////z4D////AMAAAAAAAA8AABwAOA//////////////////+B/wACAAgAAAAA+AAAADn+B////////8AAAAP/j//wf///////8+A////4CAAAAAAAAEAIAeYDAH///////f/////f////AP8AAAEwAAAAAHAAAAA//gf////////gAAAAAAAAAH////////DAP////kAAAAAAEAAACAD/AABwn////7A+/34fAf5/sAB8AAAB4AAAAABgAAAAP/8P////////4AAAAAHgAAz//////9mwwD/////AAAAAAAAAAAgI/+AAYA///8IAGAwEDgBgAAAAAAAABCAAAAAAAAAAED///////////+AAAAAAoAAD//////+AEMA//B//AAAAAAAAAAAEHfxgAAAH//+AAAAEAAgAAAAAAAAAAAAAAQAAAAAAAAA3///////////wAAAAACAAAf//////gBDAP/gH/gAAACAAAAAAA//4IAAAB///gAAAAAAAAAAAAAAAAAAAEIOIAAAAAEAAY///////////8AAAAAAAAAD//////4kx4D/wA/wAAABgAAAAAAAD8BAAAAf//4AAAAAAAAAAAAAAAAAABDAHvAAAAADAAGEOD/////////AAAAAAAAAAf//////+8+A/8APwACAAYAAAAAAAAfAeAAAP//+AAAgcBhgAwuIIAAACAC5gABAAAAAAYABiBAf////////wAAAAAAAAAD////////PgP/ADgAD8AGDwAAAAAADwHAAAD///5wAYPgf/B8H/HAAAAYAf4AAAAAAAABAADAAD////////8AAAAAAAAAA/////+H//4A/wAwAB/ABg8AAAAAAAAAAHAAP///8AABwD/98A//wAAAD4D/AAAAAAAAAAAAQAA/////////AAAAAAAAAAP////vAZ+OAH8AMAB/4AcfAAAAAAAAAAH8AA///zAAAMAf/nAH3MAAAA+A/wAAAAAAAAAAAAAAP////////4AAAAAAAAAB////ggEHAAA5AAAA/+APvwAAAAAAAAAAAAAB/4AAAAAAAAAAAABAAAAPgP4AAAAAAAAAAAAAAD////////+AAAAAAAAAAf//wYAAAgfAAAAAAf/gH/8AAIAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD4D/AAAAAAAAAAAAIAA/////////gAAAAAAAAAH//4CAAAIBwAAOAAf/8D/DgAH8AAAAAAAAAAD/gAAAAAAAAAAAAAAAAA/A/gADAAAAAAAAADgAf////////4AAAAAAAAAA//+AAAACAMAACAAP//AAgAgAAAAAAAAAAAAA/4AAAAAAAAAAAAAAAAAP5P4AA+AAAAAAAABwAP////////+AAAAAAAAAAP//AAIBAABAfAAAH/4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAD/7YAA/4AAAAAADAYIH/////////wAAAAAAAAAD//wBHAYAAQH4AAH/8AAAAAAAAAAAAAAABgAH/gAAAAAAAAAAAAAAAAA//AH///wAAAAAAYOABh////////8AAAAAAAAAA//+AH4BAAEB/IAP//gAAAAAAAAAAAA/vgfAD//7wAdAG/u4HeYeAAAAP/wB///8AAAAAACBgAAP////////AAAAAAAAAAH//AAx4AAAAf/AH//48AAAAAAAAMAAHP/n8///4PIeIN/x/////wAAAD/4A////AAAAAAAAMAAD////////wAAAAAAAAAB//wAAMAAAQH/wH////AAAAAAAAAAwCPj4ePD/sEP/H+f8f/n+f8AAAA/+APD//wAAAAAAAA4AA////////8AAAAAAAAAAf/8AADAAAOD/8B////gAAAAAAAAwICBwMDAwfgeA/B/D+D/w/B4AAAAP/ADgH//AAAAAAAACAAP////////AAAAAAAAAAH//AAAwAX///+Af///4AAAAAAAAICAgICAgID4PgPgfgfgf4HgcAAAAH/wAwA//4AAAAABAAgAD////////wAAAAAAAAAB//gAIeDf////wP///+AAAAAAAACAgICAwICA+B4D4H4H4H+B4HAAAAH/8AAAP/4AAAAAA4AEAAf///////8AAAAAAAAAAf/4Av///////+P////wQAAAAAAAwMCAgMCAgfg+B+B+B+B/gfBwAAAB/8AAAD/4AAAAAAAgAxAH////////AAAAAAAAAAH/+AP/////////////+ODw4HHh4eHhwcHBwcH8fw/4/w/w/8P4+AAAAeAAAAB/8AAAAAAAEAHwB////////wAAAAAAAAAB//gB///f///////////x//H///////f///////////////////8AAAHAAAAA//AAAAAAAAAAgAf///////8AAAAAAAAAAf/4AAA7B/////////////////////////////////4P////////AAABAAAAAP/gAAAAAAAAAAAH////////AAAAAAAAAAH//AAAMQf///////////////////////////////+cB////////wAAAQAAAAD/4AAAAAAAAAAAA////////wAAAAAAAAAB//wAABGH/////98Cf///1////5////n//////T//AAf/H2P///8AAAAAAAAB/+AAAAAAAACAAAD///////8AAAAAAAAAAf/8AAARB/////8AAB///4P///4P///g///5//gf/gAH/gQB////AAABwAAAAf/gAAAAAAAABAAA////////AAAAAAAAAAH//AAAMAf////+AAAP//+B///+B///4P/IAH/8H/4AA/wAAP///4AAA8AAAA//4AAAAAAAAAQAAP///////wAAAAAAAAAB//4AADAH/////AAAD///wf///gf//+H/AAB//B//AR/8AAD/4P/OMP/AAAAP/+AAAAAAAAAAAAD///////8AAAAAAAAAAP/+AAAxB/8D//wAAA///4P///4P///o/wAAf/gf/////gAB/+D/////gAAAB//gAAAAAAAAAAAA////////AAAAAAAAAAD//AAAMQP8Af/8AAAP///j////H///4f8AAH/8P/////8Ad//gf////4AAAAP/4AAAAAAAAAgAAP///////wAAAAAAAAAA//wAADED+AD//gAAD////////9////3/gBj//7//////8f//4P/////AAABz//AAAAEAAAAIAAH///////8AAAAAAAAAAP/8AAAyA/AAf+AAAA///////////////+B///////////////D/////wAAB/f/4AGACAAAADAAD8P/////+AAAAAAAAAAD//gAAIAPgADwAAAAD////8//////////wc//////////////9//z//+ACAfz//ADwBgAAAA4QAeB//////gAAAAAAAAAA//4AAAAD4AAYAAAAAf///wD//7/h/////8DP///////////////8///wPwP8f/8D/A8AAAAMAAHgf/////4AAAAAAAAAAP/+AAAAA8AAEAAAAAH///wAf/gAAP////+AA//H/////////////////P+H/n//////gAAgGAAB4H/////+AAAAAAAAAAD//gAAAAPAAAAAAAAA///8AH/wAAD/////AAP8ABAA//////////////////+//////4AAcBgAAeD//////gAAAAAAAAAA//8AAAADwAAAAAAAAf//gAAACAAAA/AAAAAD+AAAAH//////////////////3//////EAEwQAAPx//////wAAAAAAAAAAP/8AAAAA8AAAAAAAAH//wAAAAAAAABgAAAAA/gAAAA//////////////////9///////gAGAAAB///////8AAAAAAAAAAD/+AAAAAPAAAAAAAAB//4AAAAAAAAAQAAAAAP4AAAAP//////////////////v//////8ABgAAAf///////AAAAAAAAAAAf/AAAAAD4AAAAAAAA//+AAAAAAABAcAAAAAD+AAAAH//////////////////9///////AAYAAAH///////gAAAAAAAAAAH/wAAAAA+AAMAAAAAP//wAAAAAAAwEAAAAAA/gAEAB///////////////////H//////4AAAAAB3//////4AAAAAAAAAAB/8AAAAAPwAHAAAAAD//+AAAAAAAECAAAAAAP4ADAA///////////////////4///////AQAAAAYf/////+AAAAAAAAAAAf/gAAABH+AD8AAAAA///AAAAAAAAAAAAAAAD/ABwD//////////Z/////////P//////weAAAGMD//////gAAAAAAAAAAH/4AABh//4D/z4AAAPx/wAAAAAAAAAAAAAAA/wA8H/////////4AM////////7//////gPAAAD/A//////wAAAAAAAAAAB/+AAAY///z//+AAADwH4AAAAAAAAAAAAAQAf8Af//////////+AAB////////f/////wPgAgABwP/////8AAAAAAAAAAAf/gAAGH//////gAAD8B+AAA+AAAA+AAAGeD//AP///////////4AAf///////7/////4DwAAAAMH//////AAAAAAAAAAAH/4AADh//////4AAB+ANgAYDgAAAfwAAP/5//wDz////////Mf/8AA////////f/////AAAAAABw//////gAAAAAAAAAAB/+AP/wf/////+AAAPAAAAMAwAAAP8AAH///f8A9/////+/HAD//kAH///////7/////wAAAAAAYB/////4AAAAAAAAAAAf/AH/8H//////gAADgAAADgYAAAD/gAD///h/AP/////+BAwAf//gAf//////+f////+AAAAAAGAf////8AAAAAAAAAAAH/wH//B//////4AAAwAAAA4EAAAAP8B94AgAfwH//////gAEAH///gB///////h/////gAAAAAAAH/////AAAAAAAAAAAB/wD//4//////+AAAIAAAAfCAAAAB5gR+AIAH4D//////wEBAB//D8Af//////8f////4AAAAAAAA/////wAAAAAAAAAAAfwA//////////gAACAAAAf/gAAAAAAADgCAB+A//////8BA4Aw9gf4P///////H////+AAAAAAAAP////4AAAAAAAAAAAH8AH/////////4AABgAAAH/4AAAAAAAA4AgAfgP///8P/g4fAYDgD/Hx//////+/////gAAAAAAAH////+AAAAAAAAAAAB+AB/////////+AAH8AAAB//AAAACAAAOAAAH9////+B/8f/+GAMBg/4H//////3////4AAAAAAAB/////gAAAAAAAAAAAfAAP/////gD//gAB/wAAAAf/AAADgAADgAAB/////9Af/////gAAQP8A///////////+AAAAAAAA/////wAAAAAAAAAAAHwAD/////wAf/4AA/wAAAAD/4AAAQAAA4AAAf////8AAA////4AAcB/AB//////v////gAAAAAAY/////8AAAAAAAAAAAA8AACf4f/8AH/+AAHgAAAAA//gAAAAAAOAAAH////+AAAP///+AAHAf4Af/////9////gAAAAAAH//////AAAAAAAAAAAAPAAAD+H//AB//gABwAAAAAH/8AAAAAADgAAB////gAAADAAADgAAAP/AH//////v///wAAAAAAD//////gAAAAAAAAAAAD4AAA/x//wAf/4AAcAAAAAAD/+AAAAAA4AAAf///gADgAAAAAAAAAH/4D//////pn//4AAAAAAAA/////4AAAAAAAAAAAA+AAAf8eAAAAAeAAPAAAAAAAf/wAAAAAOAAAH///4AD4AAAAAAAAAPj/z//////AAe/+AAAAAAAAD////8AAAAAAAAAAAAPgAAB/nAAAAABgAHwACAAAAH/+ABgAADgAAB///8AB8AAAAAAAmADwf/+f////gAAA/gAAAAAAAAf////AAAAAAAAAAAAD8AAAf5wAAAAAYAH8AAAAAAAB/+AYAAA4AAAf//+AA4AAAAAAAeMA4H//j////8AAAP4AAAAAAAAH////wAAAAAAAAAAAA/gIAX/8AAAAAOAB+AAAAAAAAP/wGAAAOAAAH///AAAAAAAMAAPAYeA//wP////AAAD+AAAAAAAAA////4AAAAAAAAAAAAP8BAF//gAAAAAAAPgAAAAAAAD/8BgAABgAAA///gAAAAAADAA/wB/AD/4A////4AAB/gAAAAAAAAP///+AAAAAAAAAAAAD+AYA///gAAAAAADwAAAAAAAAf/gwAAAYAgAH//gAAAAAAAwAP4APgA//AP///+AAAf8AAAAAAAAD////gAAAAAAAAAAAA/gHAP//wAAAAAAAcACAAAAAAAP/8AAAGAIAB//wAUAAAIAMAD+AHwAH/wD///+AAAH/gAAAAAAAA////wAAAAAAAAAAAAP4B4P//4AAAAAAAOAAIAAAAAAB//AAAAAAAAf/4ABgAAAADAA/gHwAA/+Af///AAAD/+AAAAAAAAf///8AAAAAAAAAAAAD+AAAAA+AAAABAADwAAAAAAAAAf/wAAAAAAAP/8AIYAAAAAwAH4D4AAP/gP///gAAAf/gAAAAAAAH///+AAAAAAAAAAAAA/wAAAAPgAAAAAAD8AAAAAAAAAAP+HAAAAAAH/+AMGAIAAAMAD/A8AAH+eH///4AAAH/4AAAAAAAD////gAAAAAAAAAAAAP8AAAAA4AAAAAAA/AAAAAAAYAAB//4AAAAAB//ACDACAAADAAH8+AABnB7///+AAAD/+AAAAAAAD////4AAAAAAAAAAAAD/AAAAAOAAAAAAAPwAAAAAAAAAAP//wAAAAAf/gDAQAgAAAQAAf/gABggP9///gAAA/4AAAAAAAP////8AAAAAAAAAAAAA/wAAAADwAAAAAAH4AAAAAAAAAAAf/+AAAAAP/wDwEAAAAAAAAH/4AAYAD+P//4AAAfMAAAAAAAD/////AAAAAAAAAAAAAP8AAAAA8AAAAAAB8AAAAAAAAAAAB//wAAAA//8A3jAAAAAAAAB//AAMAA/B//+AAAHgAAAAAAAA/////wAAAAAAAAAAAAD/AAAAAPAAAAAAA/AAADwAAAAAAAf/8AAAf///Af/wAAAAAAAAP/wAGAAfwP//wAAAwAAAAAAAAP////8AAAAAAAAAAAAA/wAAAADgAAAAAA/wAAAMAAAAAAAAP/AAAP///4Pz+AAAAAAAAD/+GDAAP+B//+BAAAAAAAAPAAH////+AAAAAAAAAAAAAP8AAAAA4AAAAAAf+AAAAAAAAAAAAB/4EAH///B/8nAAAAAAACD///xwAHnwP//94AAAAAAAAAAB/////gAAAAAAAAAAAAD/AAAAAeAAAAAAPv4AGAAAAAAAAAAf/HAB///AHn5AAAAAAAAB////wAAg+B////ABgAAAAAAAB/////wAAAAAAAAAAAAA/wAAAADgYAAEAHh+AB4AAAAAAAAAH///g///wAAIAAAAAAAAAf///wAAIBgf///4B8AAAAABAAA////8AAAAAAAAAAAAAP8AAAAA8PB4fADwf////gY4AAAAAB///////4AAAABAP/////////4AACAIH//8eAfAAAAAAAAAH////AAAAAAAAAAAAAD/AAAAAP///v4B8H////8P/gAAAAA///////+AAAAA8D/////////+AAAgDA//+AgHgAAAADgAAB////gAAAAAAAAAAAAA/wAAAAD/////h/h/////3/+YxAfP////////gAAAAOA//////////gAAMB4H/+AEDwAAAAAAAAAP///4AAAAAAAAAAAAAP4AAAAAAAAAAAD9/AAAAAAAAAAP/////////8AAMAHwfjjH//////8AAD4OA/+ABg8AAAAAAAAAD///+AAAAAAAAAAAAAD+AAAAAAAAAAAAf/gAAAAAAAAADgB////////gvn/j/fwQA///////AAB/BwH/AAcfAAAAAAAAAA////AAAAAAAAAAAAAA/gAAAAAAAAAAAD/wAAAAAAAAAAwAA////////7//7v/4AAP//////gAGgAMD/wAH+gAAAAAAAAAf///wAAAAAAAAAAAAAP4AAAAAAAAAAAAf4AAAAAAAAAAIAAD///////4AAYAAOAAAAAD///gAD4ADg/8AB/AAAAAAAAAAH///8AAAAAAAAAAAAAH+AAAAAAAAAAAAH8AAAAAAAAAACAAAf//////8AAAAAAAAAAAAf//4AB8AA8H/AAfgAAAAAAAAAD////AAAAAAAAAAAAAB/gAAAAAAAAAAAB+AAAAAAAAAAAgAAD///////AAAAAAAAAAAAH9H4AA5AAPg/wAH4AAAAAAAAAT////gAAAAAAAAAAAAAf4AAAAAAAAAAAAfgAAAAAAAAAAIPgAf//wf//gAAAAAAAAAAAB+B+AA8AAP4P8AB+AAAAAAAAAP////4AAAAAAAAAAAAAH8AAAAAAAAAAAAH4AAAAAAAAAACAQAD//wD//8AAAAAAAAAAAAPgfgB+AAPfD/AAfgAAAACAACH////+AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAgAAA//8Af//AAAAAAAAAAAAD4D4B/AADB5/wAP+AAAAAwgD//////gAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAIAAAH/+AH//wGMABiAAAAAAA+A+B/gQAgPP+DP8AAABgH+A//////wAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAACAAAB//gA//+w/3//8ABgAAAfgfgfwGAIBx/h/+AAAgAB/gP/////8AAAAAAAAAAAAAB+AAAAAAAAAAAAB+AAAAAAAAAAAwAAAP/4AP/4AH////gA8ACEP8H8P4BgCAcf9/nAAAAAAPwB/////+AAAAAAAAAAAAAAfgAAAAAAAAAAAAfgAAAAAAAAAAMAAAD/+AD/8AA8fgAAIOAAf/////+AYAgHv//xwAAAAAD+Af/////gAAAAAAAAAAAAAH4AAAAAAAAAAAAH4AAAAAAAAAADAAAA//gB//AAADgAACAAAAD//////+AOB///wcAAAAAA/gH/////4AAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAwAEAP/8Af/wAAAYAAAgAAAAf//////YH////wHgAAAEAf4D/////+AAAAAAAAAAAAAAeAAAAAAAAAAAAAfgAAAAAAAAAAGAAAD//gP/8AAAGAAAIAAAAH//////BPhz//wD+AAB5gP/B//////AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA//8P//gAADgAAeAAAAA/////wAAAIP/4A/gAA/8H/9//////wAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////wAAAwIf/gAAAAf////4AAAAD/8AHwAAEA/////////8AAAAAAAAAAAAAAfAAAAAAAAAAAAAfgAAAAAAAAAAAAAAD/////8AAAED/75AAAAH////+AAAAA//AB8AAAAH////////+AAAAAAAAAAAAAAHgAAAAAAAAAAAAH4AAAAAAAAAAAAAAA/////+AAAAAwAHAAQAH////PgAAAAP/gAOAAAAA/////////gAAAAAAAAAAAAAB8AAAAAAAAAAAAB+AAAAAAAAAAAAAAAP/////gAAAAAAAwAAAD////h4AAAAD/4AHgAAAAP////////4AAAAAAAAAAAAAA/AAAAAAAAAAAAAfgAAAAAAAAAAAAAAH/////8AAAAAAAMAAAD////4fAAAAD/+AB8AAAAD////////+AAAAAAAAAAAAAAPgAAAAAAAAAAAAH4AAAAAAAAAAAAAAB//////gAADAAADgAAH////+HwAAAH//gA+AAAAAf////////AAAAAAAAAAAAAAD4AAAAAAAAAAAAB+AAAAAAAAAAAAAAA//+A///AAAAAAA4AAD/////z4AAAB8f4APAAAAAH////////wAAAAAAAAAAAAAA8AAAAAAAAAAAAAfgAAAAAAAAAAAAAAP/+AD//8AAAAAAOAAP//g///+AAAAcD+ADwAAAAB////////8AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4AAfwAAAAAAAAAAD/+AAP/g4AAAAABgAP//gAAH/gAAAAA/AA8AAAAAf////////AAAAAAAAAAAAAADwAAAAAAAAAAAAB+AAP+AAAAAAAAAAB/+AAB/wPAAABAAYBH//wAAD/4AAAAAPgAfgAAAAP////////gAAAAAAAAAAAAAA8AAAAAAAAAAAAAfoAH/gAAAAAAAAAA//AAAP4B9AAA/gHgf//4AAAf/CAGAAHwAH8AAAAD////////4AAAAAAAAAAAAAAPAAAAAAAAAAAAAH4ABw8AAAAAAAAAAf/wAAD+Af/gAf8D+P//8AAAD//4B/AD8AD8AAAAB////////+AAAAAAAAAAAAAAD4AAAAAAAAAAAAD+AAMHAAAAAAAAAAP/4AH8fgB/+4OPh/////AAAAf//AHwA/AA+AAAAA/////////gAAAAAAAAAAAAAA+AAAAAAAAAAAAA/gAAPwAAAAAAAAAH/+AB+H8AD///h//////wAAAH//+A8A/4APgAACA/////////wAAAAAAAAAAAAAAPAAAAAAAAAAAAAH8AAD0AAAAAAAAAD//gAAB/AAD//wf////8AAAIH///4AAf/ADwAABH/////////8AAAAAAAAAAAAAADwAAAAAAAAAAAAB/AAANAAAAAAAAAD//4AAA/wAAD/+H//A/8AAAD//+8eAAD/4AYAAAgf/////////AAAAAAAAAAAAAAA4AAAAAAAAAAAAAfwAABwAAAAAAAAB//+AAAB8AAAB/j/wAP8AAAA//+GIgAAH+ACAAA4D/////////wAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAYAAAAAAAAAf//AAAAOAAAAB//gAD+AAAAf//B8AAAA/gAgAAMA/////////8AAAAAAAAAAAAAAHgAAAAAAAAAAAAA/AAAMAAAAAAAAAZ//wAQADgAAAAP/gAA/AAAAH//wfAAAAP4AIAADAP////////+AAAAAAAAAAAAAAB4AAAAAAAAAAAAAPwAAAAAAAAAAAAGP/8AEAA4AAAAB/wAAfwAIAB7/8EwAgAD+ACAAAQD/////////gAAAAAAAAAAAAAAeAAAAAAAAAAAAAD8AAAAAAAAAAAAHj//ABAAeAAAAAf4AgH4AGAA///B8AeAA/gB/AAAA/////////4AAAAAAAAAAAAAAHAAAAAAAAAAAAAA/gAAAAAAAAAAAD/O/wAQAPgAAAAD+ABh8ABwAf//wbgPAAP4B4QAAAD////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAH6AAAAAAAAAAAD/5H8AEAH4AAAAA/gAAfAAfAf//+G4DwAD/f8CAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAB+AAAAAAAAAAAB/8A/AAD4+AAgAAP4AAPgAD+///fz8A8AP///AAAIAH////////wAAAAAAAAAAAAAAGAAAAAAAAAAAAAAfgAAAAAAAAAAAf+AHwAAEHgAAMAD+AATwAA///////APAD///wAAGAB////////8AAAAAAAAAAAAAABgAAAAAAAAAAAAAP4AAAAAAAAAAAf/AB8AAAA4AAAAA/gAA8AAP//////wH4f///8AAAAA/////////AAAAAAAAAAAAAAAYAAAAAAAAAAAAAD/AAAAAAAAAAAP/gAfAAAAOAAAAAf8EAPAAB///3//+D8D////zAAAAf////////gAAAAAAAAAAAAAAHAAAAAAAAAAAAAAfwAAAAAAAAAAH/4AHwAAAHgBACAH/AAjwAAf//////wAAf////wAAAZ////////4AAAAAAAAAAAAAABwAAAAAAAAAAAAAD8AAAAAAAAAAP/6AAwAAAB4AQAAD/4AA8AAP/////3+AAD///8YABAEP///////+AAAAAAAAAAAAAAAcAAAAAAAAAAAAAA/AAAAAAAAAAD/8AAQAAAD/AAAAB/+AIPgAD/////4/gAAP//+AAAABD////////gAAAAAAAAAAAAAAGAAAAAAAAAAAAAAP4AAAAAAAAAB/8AAAAAAA/gAgAAfHwAB4AA/////+P4AAD///AAAAAx////////4AAAAAAAAAAAAAABgAAAAAAAAAAAAAB+AAAAAAAAAB/+AAAAAAAB4AAAAPg+AAfAAf/////z8AAA///wAAAQ/////////8AAAAAAAAAAAAAAAYAAAAAAAAAAAAAAfgAA/AAAAAA/+AAAAAAAAMAAAAHwHwAH4AH///P///gAAP//+AAAA//////////AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAH8AA/oAAAAAP/AAAAAAAADAAAAD4B+AB/AA///h///4AAD///gAAAP/////////wAAAAAAAAAAAAAABwAAAAAAAAAAAAAA/wAPAAAAAAB/gAAAAAAAAwAAAA8APgAP4AP//9////AAB///4AAAB/////////8AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAP4AHwQAAAAAfkAAAAAAAAcAAAAfAB8AD+AAH//////+ABf//8AAAAf/////////AAAAAAAAAAAAAAAPwAAAAAAAAAAAAAD+ABEEAAAAAHwAAAAAAACPAAAAPgAPgAfwAA/////D/AAH///AAAAH/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAB/gAQRAAAAAB4AAAAAAAA/4AAAHwAB8AH+AAH/rH/g/4AB///gAAAB/////////4AAAAAAAAAAAAAAA8AAAAAAAAAAAAAAH8AHgAAAAAAYAAAAAAAAH/AAAB4AAfAA/8AA+AB+wH+AAf//4AAAA/////////+AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAB/AB+AAAAAAEAAAAAAAAAPwAAA8AAD4AH/wAAAAXAB/4AH//+AAAAf/////////gAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAPwAf4AAAAAAAAAAAAAAAB4AAAfAAAfAB/+AAAAPAAH+ABf//gAAAP/////////4AAAAAAAAAAAAAAA+AAAAAAAAAAAAAAD+ABgAAAAAAQAAAAQAIAAOAAH/gAAD4AP/gAAADgAA/gAf//4AAAH/////////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAA/gAAAAAAAAAAAAAGADAADgAD/wAAA+AB/4AAAB4AAP/gH//+AAAD////wf////AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAH8AAAAAAAAAAAAABwDwAB4AB/8AAAPwA/+AAAB+AAD/8P///j/AB/////3////wAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAB/wAAAAHAAAAAAAAfAeAA+AAcHAAAH+AP/wB///gAZ//3/////wAP////9////8AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAP4AAAAD4AAAAAAAHwHgB///+A////////8B///wAC////////8AD////wf////AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAD+AAAAB/AAAAAAAB8B4AD///gP////////7///+IAAP/z/////AD//////////gAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAB/wAAAB/4AAAAAAAeAfxwP//4H/////////////gAAAPwf////QAf////t////4AAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAH+AAAB//AAAAAAAHgPwADx//j/////////////+AAAD8D////8AD///93f///+AAAAAAAAAAAAAAADwAAAAAAAAAAAAAAB/8AAB//gAAAAAAB8D4AA4AB/MAAAA/x//gf///gAAAPA///AAAA////d3////gAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAf/wAH//gAAAAAAA/AeAAOAAfyAAAAD4fgQD+AP8BgABwP//wAAAP//8Ht////4AAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAP//AD//wAAAAAAAHwHgAHgAP/AAAAAfP4AAfAAPgYAAOH//8AAAD////8////+AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAD//4D//iAAAAAAAB8D4AH4AH/gAAAAD/+AAHwAB4HAABz///AAAAf//wfv////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAB///H//gAAAAAAAAfA+AD+AB8AAAAAA/+IAAAAAHDwAAP///gAAAD////R////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAA//////gAAAAAAAAHwPgAPgA+AAAAAAH/kAAAAAA5+AMB///4AAAA///B1f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAP/////gAAAAAAAAB8D4AB4AfgAAAAAA/4AAAAAAP/AHgf//+AAAAP//5+X////AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAH/h///wAAAAAAAAAfA8AAOAHwAAAAAAH8QAAAAAD/wDwH///wAAAD///n/////wAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAB/gH//gAAAAAAAAAHwMAADgD4AAAAAAB/kAAAAAA/gA8D///8AAAB///z3f///8AAAAAAAAAAAAAAAHgAAAAAAAAAAAAABf4B//gAAAAAAAAAB8AABB4B8AAAAAAAP5AAAAAAA4AGB////AAAA///wdX////AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAH8Af/AAAAAAAAAAAYAAAA+A+AAAAAAAB+AIAAAAAGAAA////wAAAf//8HB////gAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAB/AL/AAAAAAAAAAAEAAAD/wfgAAAAAAAP8EgAAAABgYAf///8AAAD/////////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAfwB/gAAGAgAAAAAAAAAA/8HwAAAAAAAD/8IAAAAAYGAH///+AAAA///1cH///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH8A/wAAB/8AAAAAAAAgAP/D4AAAAAAAAfwCAAAAAHnwD////gAAAH//8H7////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAB/wf8AAAH/AAAAAAAAMAAHg8AAAAAAAAD8BgAAAAA/3B/4//4AAAB////5////4AAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAf8B/AAAA8AAAAAAAADgAB4HAAAAAAAAAfiYAAAAAH44/8D/+AAAAf///8H///+AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAH/AfwAAADcAAAAABAA4AAOBgAAAAAAAAH/mAAAAAA8D/+A//wAAAGf////////gAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAA///8AADwDAAAAAAAAOAAHgQAAAAAAAAA/HwAAAAAHAf/gP/4AAADB//9wf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAH///gAA//wAAAAAAADwAB4IAAAAAAAAAH76AAAAADwH+4H/+AAAAgf//f////8AAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAB///4AAP3+AAAAAAAA+AM/+AAAAAAAAAA//gAAAAAeD+AD//gAAAYH/+/f////AAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAP///IAD+HAAAAAAGAPgH//AAAAAAAAAAH4AAAAAABh/AAf/4AAAHD//Bwf///wAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAA///4AAA4AAAAAAB4B4jB8AAAAAAAAAAA8AAAAAAAf/wAH/+AAAB7//19////8AAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAH///AAADgAAAAAAfAePgeAAAAAAAAAAADgAAAAAAH/8AB//gAAAj//8H/////AAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAA/4AAAcAAAAAAHwHB4DgAAAAAAAAAAA8AAAAAAB/zAA//4AAAIf///+f///wAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAH/AAH+AAAAAAB8BweA4AAAAAAAAAAAHgAAAAAAf4AAB/+AAABP//39H///8AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAIA/4AAfAAAAAAAfAcHgeAAAAAAAAAAAB4AAAAAAH8AAAf/gAAA///8HV///+AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAHwHB8HwAAAAAAAAAAAfAAAAAAH/AAAH/4AAAP///f5f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAB/8AAAAAAAAAB+D9v//A////////fAH4HgADg//wMAB/+AAAP/////////4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAH/gAAAAAAAAAf//7//4f////////8D/D4PB+//+HgA//gAAB///9nh///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAH9vwf////////////z///n9/////+ff/gAAAf///V3f///gAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAH/gAAAAAAAAD+H/D///////////////////////////gAAAEH//xd3///4AAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAA/+AAAAAAAAAfB/A///////////+P///n/+B///////4AAACA//+/N///+AAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAH/wAAAAAAAAHwHgH////////4H/h///AP/AP/A////+AAAAAP///8////gAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAB+A4Bn///////+AAwA//AA/gB/AD////gAAAAB////////wAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAfgOAwf///////AAAAH3gAPwAPgAf///4AAAAA////t///8AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAA/+AAAAAAAAHwAAIH///////wAAABwYAB8ADwAD////gAAAAIf//3f///AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAX/yAAAAAAAB4AAAB///////8AAAAYEAAPAA4AAf////AAAAEP//93///wAAAAAAAAAAAAAAAD4AAAAAAAD+AAAAAAAAAAEf/gAAAAAAAeAAAAf///////AAAAGAAADwAOAAH////AAAADj///p///8AAAAAAAAAAAAAAAA/AAAAAAAB/4AAAAAAAAAAD/4AAAAAAAHgAAAH///////wAAADgAAA8ADAAB////gAAAD////8////AAAAAAAAAAAAAAAAPgAAAAAAB/vAAAAAAAAAAAf/AAAAAAAB8AAAB//9//P/8AAAB4EAAPAAAAAP///wAAAAf////////wAAAAAAAAAAAAAAAD4AAAAAAAfn4AAAAAAAAAAD/8AAAAAAAfAAAAf/+P/h//AAAAeDAAD4AAAAD///8AAAAH////////8AAAAAAAAAAAAAAAA8AAAAAAADH+AAAAAAAAAAAP/gAAAAAAHwAACH+9h/4znwAEAHgwAA/AIAAB////AAAAD/////////AAAAAAAAAAAAAAAAOAAAAAAAD//gAAAAAAAAAAB/+AAAAAAB8AAAt/EAf8AA8AAABgYAAP8PAAAf///4AAAh/////////wAAAAAAAAAAAAAAADgAAAAAAA//4AAAAAAAAAAAP/5AAAAAAfAAAAfwAB8AAPAAAA4fAACD/4AAH////AAAP/////////8AAAAAAAAAAAAAAAA4AAAAAAAP/8AAAAAAAAAAAE//wAAAAAHwAAAH8AAOAADwAAAeD4AAAP/wAD////8AAD//////////AAAAAAAAAAAAAAAAOAAAAAAAD/4AAAAAAAAAAAAD/+AAAAAB8AAAB/AADwAB8AgAB4fAAAB/+AA/////AAAw/////////gAAAAAAAAAAAAAAADAAAAAAAB/4QAAAAAAAAAAAAf/4AAAAAfAAAAfgAB8AAHAAAAOAYAAAP/gAN////wAAAAP///////4AAAAAAAAAAAAAAAAgAAAAAAAPw6AAAAAAAAAAAAB//gAAAAHwAAAHwAAOAAAwAAAHwDgAAB+AAAP///8AAAAB///////+AAAAAAAAAAAAAAAAMAAAAAAADAzgAAAAAAAAAAAAP/+EAAAB8AAAB8AADgAAcAAAH4AeAAAfAAAB///+AAAAAf///////gAAAAAAAAAAAAAAADAAAAAAAABzwAAAAAAAAAAAAA///AAAAfAAAAfgAA4AAPAAAB4AH8AAHwAwAP///AAAAAHP//////4AAAAAAAAAAAAAAAAwAAAAAAAAX4AAAAAAAAAAAAAP//4AAAHwAAAHwAAOAABwAAgGAAAAAB4AIAB///gAAAAAA//////+AAAAAAAAAAAAAAAAMAAAAAAAAP4AAAAAAAAAAAAAAP//wAAB8AAAB8AAHwAAcAwIAAAAAAAQAAAAf//4AAAAAAP//////gAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAA///wAA/AAAA/gAB8AAPgICAAAAAAAAAAAAH//+AAAAAAD//////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAD///wBfwAAAP8AAfAAH4CAAAAAAAAAAAAAA///wAAAAAA//////+AAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAH///g/8AAAH/AAHwAB/AgAAAAADAAAAAAAP//+AAAAAAf//////gAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAB//////AAAD/wAB8AA/4IAAAAAD4AAAAgAD///gAAAAAP//////4AAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAY/////wAAH/+AA/gAf/nAAAAAAAAAAA4AA///wAAAAAP//////+AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAB////+AAH//wA/+AH//4AAAAAAAAAB+AAP//8AAAAAH4//////gAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAD////4Af//+Af/wH//8AAAAAAAAAAfgAD///AAAAAB8P/////4AAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAT////AD///////////gAAAAAAABwPwAA///wAACAAfj/////8AAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAEH///wAf//////////4AAAQAAAB4P4AAH//+AAAAAH///////AAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//4AH///////////oAAEAAAAAH+AAB///8AAAAD///////wAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/+AB///////////wAADAAAAAAPgAAf///AAAAP///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/wAfH////////8QAAAwAAAAAAYAAH///4AAAH////////AAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAI/sAHh///+D////AAAAAAAAAAAHAAB///wAAAH////////wAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPyAD4R///Af//4QAAAAAAAAAABwAAf//wAAAAH///////8AAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAOAP//wD//8AAAAAAAAAAAAcAAD//8AAAQA////////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAH//8Af//gAAAAAAAAAAADAAB///AAAAAH///////wAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAH///AH//+AAAABAAAAAAAwAAP//9gAAAB///////8AAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAA///wB///gAAAAAAAAAAAeAED///4AAAAH///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAP//8Af//4AAAAAAAAAAAH4YA///+AAAAQ///////wAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAB///gP//4AAAAAAAAAABw+HAP///wAAAcf//////8AAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AACAf//+D//+AAAAcAAAAAAAHhwB///8AAAPv///////AAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAgD///////gAAAAAAAAAAAA8cAf///AAAA////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAA///////4AAAABAAAAAAAHDAH///wAAAB///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAA////////gAAAAQAAAAAADwYB///8AAAAP///////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAP///////4AAAAEAAAAAAA8GAf///AAAAD///////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAD///////8AAAAAAAAAAAAPDgH///4AAAA///////8AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAP//////+AAAAAAAAAAAADw8B///+AAAAP///////AAAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAD///////gAAAAAAAQB4AA8PAP///gAAAD///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAIB///gf//8AAAAAAAGAeAAPhgD///4AAAB///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAP//gB//+AAAAAAAB7WPAB4QB///4AAAA////////AAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAH//wAP//wAAAAAAAa4DwAeAA//+AAAAf////////wAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAH//4AB///AAAADAAAGAwAPwAP/4AAAAHH///////8AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAf//gAAAAwAAAAAAH+AD4EAAAADA////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAD//4AAgAMAAAAAAB/wIAAgAAAAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAA//8AAeADAAAAAAAf/eAAIAAAAAB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//4AAP//gH/AAwAAAAAAH//gACAPAAAAP///////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG//+AAD//+x/AAcAAAAAAB//4ADgP4AAAH///////wAAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAwx///gAA///8fgADAAAAAAAf/+AD//+AAQB///////8AAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAD+///4AAP///v4AAAAAAAAAH//gD9//gAAA////////AAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgA/////AAD/////AAAAAAAAAD//9///g8AAAf///////wAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AP////wAA/////+AAAABiIQB////H/gPAAAP///////8AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AH////wAAH/////AAAAA///4f///g/4AAAAH////////AAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AH////gAAAf////wAEAAD/g4H///wHfwAAAB////////4AAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4A////gAAAA////wARAAAAAAAP//4A/hAAAA////////+AAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAH///gAAAAD///8AEAAAAAAAD///Dgn8AAAH////////gAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAP/wAAAAAP/wHwAAADAAAAA///+D//AAAB////////4AAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIwAPgAAAAAA+AA8AAAA4AAAAP//w///wAAAH///////+AAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8ABgAAAAAADgAHAAAA/AAAAD/////wMAAAAf///////gAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAA/wAAAA/////wAAAAAH///////4AAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAMAP+AAAAP////wAAAAAB///////+AAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAHgH/wAEAD////4AAAAAAP///////gAAAAAAAAAAAAAAAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAASAAAAAAAAAAAAAAAAB8BQAAAYA////+AAAAAAB///////4AAAAAAAAAAAAAAAAf/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAP/8P//AAAAAAgP//////+AAAAAAAAAAAAAADAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAB/8B//gAAAAAED///////gAAAAAAAAAAAAAB8B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAf+AP/4AAAAABB///////4AAAAAAAAAAAAAA/AP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AD/+AAAAAAc///////+AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wAf/gAAAAAP////////wAAAAAAAAAAAAAD+A/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAA8AAP/4AAAAAH//f/////8AAAAAAAAAAAAAA/gP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAOcAAB/+AAAAAB/8Af/////AAAAAAAAAAAAAAP4D/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQAAAD/AAA//gAAAwD/8AB/////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAKAfAAAAAAAAAAAAAAA/gMAAAA/hAA//8AAAMA/8AAH////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABgH4AAAAAAAAAAAAAAP4DAAAAP4YE///AAAAAAAAAA/////AAAAAAAAAAAAAAP4D/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAYB+AAAAAAAAAAAAAAD+BwAAAD+GB///wAAAAAAAAAH////wAAAAAAAAAAAAAD+A//AAAAAAAAAAAAAAAAAAAAAAAAAAAAGAfwAAAAAAAAAAAAAA/AcAAAA/gAf///AAIAAAAAAA////8AAAAAAAAAAAAAA/gP/wAAAAAAAAAAAAAAAAAAAAAAAAAAABwPwAAAAAAAAAAAAAAPgHAAAAP8AH///wAGAAAAAAAH////AAAAAAAAAAAAAAP4D/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAeH8AAwAAAAAAAAAQAPwAAAAACDADj//+AHgAAAAAAB////wAAAAAAAAAAAAAD+Af/gAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+AAMAAAAAAAAB8Af8AAAAABAdLgP//+P8AAAAAAAP///8AAAAAAAAAAAAAA/gH/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gADAAAAAAAAAfgMfAAAAAAQH/wAf////AAAAAAAD////AAAAAAAAAAAAAAP4B//AAAAAAAAAAAAAAAAAAAAAAAAAAAAD/8GBwAAAAAAAAH+HDwAAAAAIAAMAB////wAAAAAAAf///wAAAAAAAAAAAAAD+Af/wAAAAAAAAAAAAAAAAAAAAAAAAAAAA//h78AAAAAAAAB//x8AAABMGAABAAf///8AAAAAAAH///8AAAAAAAAAAAAAA/gH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAf//+AAAAAAAAAAAA////AAAAAAAB////AAAAAAAAAAAAAAP4B//gAAAAAAAAAAAAAAAAAAAAAAAAAAEH////wAAAAAAAAP///gAAAAAAAAAAAD///8AAAAAAAf///wAAAAAAAAAAAAAD+AP/4AAAAAAAAAAAAAAAAAAAAAAAAAABj/////AOGDzgAwH///4AAAAAAAAAAAA//////4AAAAH///+AAAAAAAAAAAAAA/gD/+AAAAAAAAAAAAAAAAAAAAAAAAAEAf//////////////////AAAAAAAAAAEAP/////+AAQAB////gAAAAAAAAAAAAAP4A//wAAAAAAAAAAAAAAAAAAAAAAAABgP///////////////////jwCwAAEAAMAD//////gAAAAf///4AAAAAAAAAAAAAD+AP/8AAAAAAAAAAAAAAAAAAAAAAAAA+H////////////////////+BgAADgACAA//////4AAAAH///+AAAAAAAAAAAAAA/gD//AAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////4AAA/gfgAP//////AAAAB////gAAAAAAAAAAAAAP4A//4AAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////+ARgeD/4AH//////wAAAA////4AAAAAAAAAAAAAD+AH/+AAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8AMNgfPBD//////8AAAAP///+AAAAAAAAAAAAAAxgB//wAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////+B8AHj4////////gAAAD////gAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////gfAB4SP///////4AAAB////4AAAAAAAAAAAAACAAD//gAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////4YNwA+AA8f//////AAAA////+AAAAAAAAAAAAAA/gA//4AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////8GGMEf4AOD7N////4AAAP////gAAAAAAAAAAAAAP4AP//AAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////B/Dn/8ADA8AP////AAAP////4AAAAAAAAAAAAAD+AD//wAAAAAAAAAAAAAAAAAA+AAIB/////////////////////////wf5///AAwHAD////4AAH////+AAAAAAAAAAAAAA/gAf/+AAAAAAAAAAAAAAAAAf/gGHx/////////////////////////+P////wAOAZJ/////AAD/////gAAAAAAAAAAAAAP4AH//wAAAAAAAAAAAAAAAf//8D/////////////////////////////////8ABwDt/////4AB/////4AAAAAAAAAAAAAD+AB//+AAAAAAAAAAAAAD/////x//////////////////////////////////gAIA///hj//AA/////+AAAAAAAAAAAAAA/gAP//gAAAAAAAAAAAB/////////////////////////////////////////8ECAH3/gAP/4Af/////gAAAAAAAAAAAAAP4AD//+AAAAAAAAAAH////////////////////////////////////////////BgAwf4AD//AP/////4AAAAAAAAAAAAAD+AAf//wAAAAAAAAB/////////////////////////////////////////////84AEAAAA//4D/////+AAAAAAAAAAAAAA/gAH///AAAAAAAB///////////////////////////////////////////////+AAAAAAP/+A//////gAAAAAAAAAAAAAP4AA///8AAAAAB/////////////////////////////////////////////////wAAAAAH//w//////4AAAAAAAAAAAAAD+AAP////AAAB///////////////////////////////////////////////////GEAAAB7/+P/////+AAAAAAAAAAAAAA/gAB////////////////////////////gAAAAAB/////////////////////////zgAAAcP////////gAAAAAAAAAAAAAP4AAf////////////////////////+AAAAAAAAAAAP///////////////////////+AAAOB////////4AAAAAAAAAAAAAD+AAD///////////////////////gAAAAAAAAAAAAAA///////////////////////wAAGAf///////+AAAAAAAAAAAAAA/gAAf////////////////////8AAAAAAAAAAAAAAAAAH/////////////////////8AABAH////////gAAAAAAAAAAAAAP4AAD///////////////////8AAAAAAAAAAAAAAAAAAAH/////////////////////gwAwD////////4AAAAAAAAAAAAAD+AAAf/////////////////4AAAAAAAAAAAAAAAAAAAAAD/////////////////////8AOx////////+AAAAAAAAAAAAAA/gAAD////////////////4AAAAAAAAAAAAAAAAAAAAAAAA/////////////////////gH//////////gAAAAAAAAAAAAAP4AAAf//3///////////4AAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////3//////////4AAAAAAAAAAAAAD+AAAD/DAH/////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////+AAAAAAAAAAAAAA/gAAAPAAA////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////zEf/Fo/jnu8d/////////////gAAAAAAAAAAAAAP4AAAAwAAP///////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////7bT7XKh2WzNTP////////////4AAAAAAAAAAAAAD+AAAAAAADgP////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////Ox+Eyid71RWz////////////8AAAAAAAAAAAAAA/gAAAAAAAYB//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////9sfNdInebEFof////////////AAAAAAAAAAAAAAPYAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///4bXzTSpwwlJG3////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////////////////8AAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////wAAAAAAAAAAAAAj+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////8AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////wAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////////////////////gAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////4AAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////+AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////////////////wAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////////////////8AAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////AAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////wAAAAAAAAAA",lawn:"QA8DA/gOAAH/////////////////////////////////////////////////////////////////////////8AAAAAAAAAAPAwP4HgAD//////////////////////////////////////////////////////////////////////////AAAAAAAAAADweD+B4Ag//////////////////////////////////////////////////////////////////////////gAAAAAAAAAA8DA/geAYf/////////////////////////////////////////////////////////////////////////4AAAAAAAAAAfj4f4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAAAAfwMD+B8CA//////////////////////////////////////////////////////////////////////////gAAAAAAAAAH8DA/gfAAH/////////////////////////////////////////////////////////////////////////4AAAAAAAAIA/h4P4HwAB/////////////////////////////////////////////////////////////////////////+AAAAAAAACAfwMD+B+EAf/////////////////////////////////////////////////////////////////////////gAAAAAAAAgH8Hg/gfhAP/////////////////////////////////////////////////////////////////////////4AAAAAAAAMD/AwP4HwAD/////////////////////////////////////////////////////////////////////////+AAAAAAAADA/weD+B8AB//4/33/D+/8f//OBAAAAD/Hxzzzzxz/8f/////////////////////////////////////////gAAAAAAAAwJ8Hg/gfgB//8D558wZnOD/wDAAAAAA4B4YYYYYIPgH/////////////////////////////////////////4AAAAAAAAMAfAwP4H8Af/+eeOPNyYzPf+BwAAAAAPA+GGGGGCD4D/////////////////////////////////////////+AAAAAAAAAjHwcD+B/AH//v/DjjMmMn//geRMmRMnwPhhhhhgw/A//////////////////////////////////////////gAAAAAAAAA58DA/gfgB//7/24YwZpJh/4DAAAAAA8B4YYYYcIPgH/////////////////////////////////////////4AAAAAAAAAH/B4P4H4Af/+/5mUM+bCfP+AQAAAAAPAeGGGGGCD4B/////////////////////////////////////////+AAAAAAAAAB/wcD+B/QB5/nuBkTPm433/vGAAAAAD3Hhhhhhxx/cf/////////////////////////////////////////gAAAAAAAAA/8DA/gfHgYH8DvZkz5uMR//////////////////////////////////////////////////////////////4AAAAAAAADH/B4f4Hg4CB/h73bt/b3x//////////////////////////////////////////////////////////////+AAAAAAAAAg/wMD+BwHAgf////////////////////////////////////////////////////////////////////////gAAAAAAAAYB8HA/gcBwYH////////////////////////////////////////////////////////////////////////4AAAAAAAAOAPBwP4Hg+fD/////////////+c973n///7znve8////////////////////////////////////////////+AAAAAAAADgBwMD+B8eD///////////////CGMYQ///8IQxhCH////////////////////////////////////////////gAAAAAAAAwAcHA/gf/gf//////////////whjCEP///CEIYQh////////////////////////////////////////////4AAAAAAAAIAHAwP4H/wH//////////////+c85zn///5znPOc////////////////////////////////////////////+AAAAAAAACABwcD+B/8B//////////////////////////////////////////////////////////////////////////gAAAAAAAAgAcDA/gc/g////n/////////////////////////////////////////////////////////////////////4AAAAAAAAMAHA4P4GD8B/f/x/////////////////////////////////////////////////////////////////////+AAAAAAAAAADweD+BAGAPz/4f/3/3/////v////93/v73/77///+//////////////////////////////////////////gAAAAAAAAAB8DA/gQAAD+Dwf4YYYYYYfzhAAAAAA5x4YYYYYYPPH/////////////////////////////////////////8AAAAAAAAAA/Bwf4EAAA/gAH8EGGGGGH8AwAAAAAOAeGGGGGCD4B//////////////////////////////////////////AAAAAAAAAAPwMD+BgAwP8AB/hhhhhhh/gcAAAAADwPhhhhhhg/A//////////////////////////////////////////wAAAAAAAAAD8Dg/geAPP/AA/4YYYYYYf4HgAAAAA8D4YYYYYYPwP/////////////////////////////////////////8AAAAAAAAAB/A4P4HgD//4AP+GGGGGGH+BwAAAAAPA+GGGGGGD8B//////////////////////////////////////////AAAAAAAAAA/wMD+B4A8/+AD/jjhhhhh/gMAAAAADgPhhhxhxx+Af/////////////////////////////////////////wAAAAAAAAAP8Hh/gfAeD/gAf999//89///mzd27d//////+/+//v///////////h///8Pw/wAAAP/D/AAAAf+H///h///8AAAAAAAAHB/A4P4H4PA/4AH///////////////////////////////////////wH//+D4PwAAAA/wfgAAAB/A///4P///gAAAAAAAAwPwcD+B/sAP+AB///////////////////////////////////////8A///geB4AAAAH4HwAAAAPwP//8D///4AAAAAAAAAD8DA/gfiAD/AAP///////////////////////////////////////AH//4HgeAAAAA+B8AAAAB8D///A///+AAAAAAAAAAfA4P4PgAB/x/h//////////+c55zn///5znOec//////////////wA//+B4HgAAAAHgeAAAAAfA///wP///gAAAAAAAAAHweD+D4AA/5//v//////////CGMYQ///8YQxjCH/////////////8AD//geB4H//8B4HgP//wHwP//8D///4AAAAAAAAAB8DA/g8AAR/////xzjnHP///whjGEP///GEMYxh//////////////AAf/4HgeB///geB4H//+A8D///A////AAAAAAAAAAPB4f4MBAEf////8cYwxh///+c95zn///5znvec//////////////wAD/+B4Hgf//4HgeB///wPA///wP///wAAAAAAAAABwMD8DBwCH/////HOeMY////////////////////////////////8AAP/geB4H//+B4Hgf//4DwP//8D///8AAAAAAAAAAcDg/Ag+AX///////////////////////////////////////////AwB/4HgeB///AeB4H//8B8D///A////AAAAAAAAAAHB4PwMP4D///////////////////////////////////////////wOAP+B4HgQAAAHgeBgAAAfA///wP///4AAAAAAAAABwMD8D+PA8/////nGOcY///vbv+7N//nz777777/+///////////8DwA/geB4EAAAD4HgYAAAHwP//8D///+AAAAAAAAAB+Hh/A/BwMH////xhhnGP/7hAAAAAA7x4YYYYYcPGH///////////A+AH4HgeBgAAB+B4GAAAD8D///A////gAAAAAAAAAnAwPwPwQHA////+c85zz/+AwAAAAAOAeGGGGGCD4D///////////wP4A+B4HgYAAAPgeBwAAB/A///wP///4AAAAAAAAAIweD8D8IHwP///////////geAAAAADwPhhhhhgw+A///////////8D/ADgeB4HgAAB4HgeAAB/wP//8D////AAAAAAAAAGMHg/A/0B8D////xhjnGH/4HgQAAAA8B4YYYYYMPwP///////////A/4AYHgeB//+AeB4H+AA/8D///A////wAAAAAAAAB3AwPwMHgfB////8IY5hh/+AwAAAAAPAeGGGGGCD8B///////////wP/gAB4Hgf//4HgeB//gH/Af//gP///8AAAAAAAAA/4eD8CAgB8/////COGYY//gEAAAAADwHhhhhhxh+Af//////////8D/8AAeB4H//+B4Hgf/8A/4D//4H////AAAAAAAAAP8DA/AgAAf/////x77vP///7u7d+/d////////+//v///////////A//gAHgeB///geB4H//gH+Af/4B////4AAAAAAAAD/B4PwAAHD///////////////////////////////////////////wP/+AB4Hgf//wHgeB//8A/wB/8A////+AAAAAAAAB/weD8CAB5/4488/HOcc8////////////////////////////////8D//wAeB4AAAAD4Hgf//gH+AAAAP////gAAAAAAAAf8DA/AgB//+MOGPwxjDGP////////////////////////////////A//+AHgeAAAAA+B4H//8B/wAAAH////4AAAAAAAAD/B4PwMAA//jDxj8MY5xj////+///////////////////////////wP//4B4HgAAAAfgeB///gP+AAAD/////AAAAAAAAA/wMD8DwAH//9///n////////DGMYw///8YQxjGH/////////////8D///AeB8AAAAP4Hgf//8D/wAAD/////wAAAAAAAAD8HA/A+AA//////7////////whhCEP///CEIYQh//////////////h///4Pg/gAAAH/B8H///h//AAD/////8AAAAAAAAAfAwPwPwAP/jjxj8c45zz///+cYxzn///xzjGMc//////////////+////v+//AAAP/9/3///9///AH//////AAAAAAAAGHwMD8D+AD/4Q8Y/DGOcYf///////////////////////////////////////////////////////////////4AAAAAAADj+Hh+A/4A/+MfHPxzjnHH///////////////////////////////////////////////////////////////+AAAAAAAB//AwPgP/Af/////+/////////////////////////////////////////////////////////////////////gAAAAAAAj/wcD4D/4P//7/////f+////P///////n7/777///+///////////////////////////////////////////4AAAAAAAAP8DA+A//H/+OPGPxzjHHP/3hAAAAAA5x4YYYYcYPuH//////////////////////////////////////////+AAAAAAAAB/A4PgPzB//jDxj8MY5xj/8AwAAAAAOAeGGGGGGD4B///////////////////////////////////////////wAAAAAAAAfwcD4DwAP/948f/Hfee5//geAAAAADwPhhhhhgg/A///////////////////////////////////////////8AAAAAAAAH8DA+A8AB/////////////4HkQAgAI8D4YYYYYIPwP///////////////////////////////////////////AAAAAAAAB/B4PgPAAf////////////+BwAAAAAPA+GGGGGGH8B///////////////////////////////////////////wAAAAAAAAPwMD4DwAH/////////////gMAAAAADgPhhhhhxh+Af//////////Pn5+DwD5//j8DPx+/vz/n/weD4Pg////8AAAAAAAgB8Dg+A8AB/////////////7/mzMmzd5/++++8+8//v//////////z58fAMA+P/gPATwHnx8/x/4DAcBwH////AAAAAAAEAPBwPgPyA///////////////////////////////////////////8+fDxz4/D/xxz84458fP8P8czjOc5////4AAAAAAA4DwOD4CPAAf//////////////////////////////////////////Png8cefwf4+M/MfGeDz+D/PM8zmf////+AAAAAAAHAeDg+ABwAD//////////////////////////////////////////z55PHHn8n+fzPzP/nk8/k//yPP5gP////gAAAAAAB4DAwPgAYAA//////////////////////////////////////////8AeRxz5+J/n8wcj/5xPP5H/4jz8YB////4AAAAAAAcAweD4CGAAH//////////////////////////////////////////AHGcA+fmPx/MDI/+c5z8Z/8Y8/OOP///+AAAAAAAHAEDA/A+AAB//////4AAH////////////////////////////////z5znA/nxz+fzPzP/nOc/Of+PPPnjz////gAAAAAABwBAwPwPgAAf////AAAAAAB//////////////////////////////8+cAxH58A/n4z8z85gDPwD/Hzzz88////4AAAAAAAMAwcH8D4cAP///gAAAAAAAAP/////////////////////////////PmAMY+fAH48c/MeOYAz4A/j8Yw/OP///+AAAAAAAHAMDA/A/AAD//8AAAAAAAAAAD////////////////////////////z5nxGPnj5/APPzgHmfMCfHwDgcAwH////gAAAAAAB4DB4PwPAAB//wAAAAAAAAAAAA///////////////////////////8+Z+Rx55+f8Hz8+D5HxAn58A8PAPD////4AAAAAAAfBwMD8DAAA//gAAAAAAAAAAAAAf//////////////////////////////////////////////////////////+AAAAAAAPwcDg/AgAAP/AAAAAAAAAAAAAAAf//////////////////////////////////////////////////////////gAAAAAADgHA4PwAAAB+AAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////////4AAAAAAAYDwMD8AAAAMAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////+AAAAAAAAAcHh/AAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////////////4AAAAAAAGDwOD8AAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////+AAAAAAAAA8Hg/AAAAAAAAAAAAAAAAAAAAAAAAAH//////////////////////////////////////////////////////gAAAAAAAAHAwPwAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////4AAAAAAAAAweH8AAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////+AAAAAAAAAMDA/AAAAAAAAAAAAAAAAAAAAAAAAAAAf////////////////////////////////////////////////////gAAAAAAAAHB4PwAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////4AAAAAAAQvweD+AAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////8AAAAAAAPx8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////////////AAAAAAAB8PB4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////////////////////////////////////wAAAAAAAPHwMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////////////////////////8AAAAAAAB/8Hh/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH////////////////////////////////////////////////+AAAAAAAAH/B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////////////gAAAAAAAA/wMD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////////////////////////wAAAAAAAAP8Hg/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////8AAAAAAAABzAwP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////////////////////////////////////////AAAAAAAAAdweCDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////gAAAAAAAAD8DAgwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////////////////////////////////////////wAAAAAAAAA/AwIYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////4AAAAAAAAAJweCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////////////////////////////////////////8AAAAAAAAAGMDAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////AAAAAAAAP/jBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////////////4AAAAAAAB//////////////AAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////////////8AAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////gAAAAAAAAAAAAAAAA/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////////+AAAAAAAAAAAAAAAAAAAAf//////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///////gAAAAAAAAAAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4MHOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+DA4MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/xwMDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcDoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAwAAAAAAAAAAAAAAAAAAAAAAAAAD//wcH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/4AAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/gAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/4AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP+AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/AAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/wAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4f/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4eH/4AAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DA/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//weH/4AAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AH3YAAAAAAAAAAAAA//8DA/+AAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/mAAAAAAAAAAAAAP//B4f/gAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAD//wMD/4AAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Dg/+AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//A4P/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8Hg/+AAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//AwP/gAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAD//weH/8AAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA//8DA//AAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAP//BwP/wAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAYAADAAAAAAACAAAAAAAAAAAAD//wMD/8AAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAQAAAAAAAAAAAAAAAAAAAA/z8Dg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAEAAAAAAAAAAAAAAAAAAAAPh/B4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADi/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAA8H8Hg//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAP4/AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg//AAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO//AwP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgPwcH/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAACAAAAAAAAHwAAAAAAAAAAAAAAAAAA7/8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAMAAAAAAAAAAAAAAAAAAO//A4P/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAABAAAAAAAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAA4D8DA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAD//g/gAAAAAAAAAAAAP5/h4f/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAA//wAYAAAAAAAAAAAAD8/wMD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/4AEAAAAAAAAAAAAA8f8Hg//AAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+ABAAAAAAAAAAAAAOA/B4P/wAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAD//wAYAAAAAAAAAAAAD//wOD/8AAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQB//8AGAAAAAAAAAAAAA//8Hh//AAAAAAEAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAf//8BAAAAAAAAAAAAAP4/AwP/wAAAAAB//////8AA/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAA///AAAAAAAAAAAAAADw/weD/8AAAAAAf//////gAP///////v/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAA4D//P4AAAAAAAAAAAAA4v8DA//AAAAAAH///8AAMAHwAA///+AAHAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYOAD/A8AAAAAAAAAAAAAPh/AwP/gAAAAAB/wH+AABgH4AAH///AAAwAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPDAAPgDAAAAAAAAAAAAAD/PwcD/4AAAAAAf4AfgAAYD+AAB///gAAMAAPgAAAAAAAAAAAABgAAAAAgAAAAAAAAAAAAAgADgAADgAAAAAAAAAAAAAAA//8DA/+AAAAAAH4AB4AACB/gAAf//4AADAAD8AAAAAAAAAAAAAIAAAAAAAAGAAGAAAAAAAAAAQAAAwAAAAAAAAAAAAAAAO//B4P/gAAAAAB8AAOAABgf4AAH8AeAAAwAA/gAACAAAAAAAAAAAAAAAAAABwADgAAAAAAAAAEAAAAAAAAAAAAAAAAAAADn/wMD/4AAAAAAfAADgAAYH+AAB8ADgAAMAAP8AAD8AAAAAAAAAAAAAAAACAeAB4AAAAAAAAABAAAAAAAAAAAAAAAAAAAA4D8Dg/+AAAAAAHgAAYAAGB/gAAfAAYAADAAD/AAB/gAAAAAAAAAAAAAAAH4HwA+AAAAAAAAAAYAAAAAAAAAAAAAAAAAAAO//B4f/gAAAAAB4AAGAABgf4AAHwAHAAAwAA/4AA/4AAAAAAAAAAAAAAAA+B+AfgAAAAAAAAAOAAAAAAAAAAAAAAAAAAAD//wMD/4AAAAAAcAABgAAYH+AAB/AA4AAMAAP+AAP+AAAAAAAAAAAAAAAAPgfgP4AAAAAUAAAPAAAAAAAAAAAAAAAAAAAA//8Hg/+AAAAAAHAAAIAAGB/gAAf8ACAADAAD/wAD/wAAAAAAAAAAAAAAABgD4H+AAAAACAYAAQAAAAAAAAAAAAAAAAAAAPQ/A4P/gAAAAABwAACAABgf4AAH+AAAAAwAA/8AA/8AAAAAAAAAAAAAAAAAAAB/gAAAAAAOAACAAAAAAAAAAAAAAAAAAADtvwMD/4AAAAAAcAAAgAAYH+AAB/AAAAAMAAP/AAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAwAAAAAAAAAAAAAAAAAAA7b8Hg/+AAAAAAHAAAIAAEB/gAAfwAAAADAAD/wAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAIAAAAAAAAAAAAAAAAAAAPN/AwP/gAAAAAB4AAHgABAf8AAH4AAIAA4AA/8AAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AACAAAAAAAAAAAAAAAAAAAD//wcD/4AAAAAAcAAB///wH/wAP+AAD//fgB//AABwAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAAAAAHAAAf/gMB/+AH/gAA//7+B//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAPA/B4P/gAAAAABwAAP/wBAf/wB/4AAP//f5//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD8/wMD/wAAAAAAcAAD/4AAH/8A/+AAD//7////AAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAIAAB+AAAAAAAAAAAAAAAAAAAA+f8DA/8AAAAAABAAB/+AAB//wf/wAA///f///wAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAPP/h4P/AAAAAAAYAAf/gAAf////8AAf//7///4AAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAADgPwMD/wAAAAAACAAP/4AIH/////gAH///f//+AAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hh/8AAAAAAAwAD/+ACB/////4AD///7///AAA/AAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/AwP/AAAAAAAcAB//gAgf/////AB////f//wAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwOD/wAAAAAAHgA//wAIH//gP/8A///gz//8AAH/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hg/8AAH+foB/A//8ACB//wB//wH//gCf/+AAAf+AAAAAAAAAAAAAAAAf8AAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAO+/A4P/AAB//wB/////AAgf/4Af/4Af/4Ab//AAAD/wAAAAAAAAAAAAAAAD/gAAAAgAAAB4IAAAAAAAAAAAAAAAAAAAAADnPweD/wAAf/4H/////wAYH/+AD/4AD/8AHf/gAAA/8AAAAAAAAAAAAAAAAf8AAAAAAAAAcDgAAAAAAAAAAAAAAAAAAAAA8H8DA/8AAH/8Bz////+AMB/+AA/+AAf+AAb/wAAAAAAAGAAAAwAAAAAAAAH/gAAAAAAAAHA8AAAAAAAAAAAAAAAAAAAAAPz/A4P/AAD//AYf////wHAf8AAP/AAH/gAGf4AAAAAAAD8AAAeAAAAAAAAA/4AAAAAAAABwDAAAAAAAAAAAAAAAAAAAAAD//wcD/wAB//wGH////+D4D+AAD/wAB/4AB78AAAAAAAh/8AAHgAAAAAAAAEAAAAAAAAAAEAfwAAAAAAAAAAAAAAAAAAAA938Dg/4AAf/+Bj//////+A/AAAf8AAP+AAfcAAAAAAAP//8AB4AA/AAAAAAAABDAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAOc/B4f+AAH//wf///8H//gPgAAH/AAD/wAH4AAAAAAAAf//+AMAP/wAAAAAAABxwAAAAAAAAAAAAAAAAAAAAAAAAAAAAADvvwMD/gAB///////+A//8D4AAD/wAA/8AD/AAAAAAAAD///+AA//8AAAAAAAA8AAAAAAYAAAAAAAAAAAAAAAAAAAAAAAA778Hg/4AA////////AP//A8AAA/8AAP/gA/gAAAAAAAA////wAf//AAAAAAAAPAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAPJ/B4P+AAP///////wD//wPAAAf/AAD/4Af4AAAAAAAAP///+APwfgAAAAAAADwAAAAABwAAAAAAAAAAAAAAAAAAAAAAAD4/wMD/gAD///////8A//8DwAAP/wAA//AP4AAAAAAAAH////gHwB4AAAAAAAA8AAAAAAcAAAAAAAAAAAAAAAAAAAAAAAA//8HB/4AA////////AP//AcAAH/+AAP///8AEAAAAAAP////8B4AOAAAAAAAAPAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAP//A4P+AAf///////wD//wFAAD//wAD///8AA4AAAAAD/+D//AeABgAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAD//weD/gAf///////iB//+B4AA//+AB///+ADPAAAAAAf+Af/wHAAQAAAAAAAAMAAAAAAAABgBgAAAAAAAAAAAAAAAAAAA//8Dg/4AA///////wP///geAAP//wA////gB54AAAAAB/AD/8BwAEAAAAAAAAAAAAAAAAAAcAwAAAAAAAAAAAAAAAAAAAP3/A4P+AAP//////4Dv//wHgAH//+Af///gA/mAAAAAAPwAf/AcABAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAD9/weH/gAD//////+Ah//8A8AD///4f///wAf8AAAAAAD8AD/gHgAQAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAA/f8DA/4AD///////gIP//gPwB/////w//4AP/gAAAAAA+AA/4A4AMAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAP3/h4P+AAf//5///4CD//8D+B/////gD/wAF/+AAAAAAfgAP8AHADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD/gAD//wH//+Bx///A///////gAP8AH//gAAAAA/4AL+AA8BwAAAAAAAADAAAAAAAACAAAAAAAAAAAAAAAAAAAAAA//8DA/wAA//4A///4////wH//////wAB+AD//4AAAAAP/AB/g4PA+AAAAAAAAAwAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAP//h4P8AAH/+AP///////+B//////8AAOAB//8AAAAAAP4AfwfB//gAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAD//wMD/AAA//gD////////gf//A//+AABAB///AAAAAAB/AP4P4P/4AAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAA//+HA/wAAH/4Aw///////4D//gH//AAAAA///wAAAAAAfwH8H+D/+AAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAOA/A4P8AAA/+AIP//////+Av/wA//wAAAAf//4AAAAAAH/H/D/wf/wAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAD//wcD/AAAPwgDD///////wH/4AH/4AAAAf//+AAAAAAB///g/+D/8AAAAAAAAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAAA7/8Hg/wAAD8OB5///////8B/+AB//AAAAP///gAAAAAAf//wf/wf/gAAAAAAAAAAAAAAAAj//AAAAAAAAAAAAAAAAAAAAOf/A4P8AAB/D/////4D///Af/gAf/gAAAP8AP4AAAAAAf//4P/+D/4AAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAADgPweH/AAA/x/H///4AH//4D/4AH/4AAAH/AA/AAAAAA///+H//w//AAAAv/+AAAAAAAAAAP+YAAAAAAAAAAAAAAAAAAAA7/8DA/wAAf//A///wAAf/+A/+AB/+AAAD/gAHwAAAAAH///D//8H/4AAAP//gAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAP//B4P8AAP//wH//4AAD//wP/wAf/wAAB/wAB+AAAAAAP//g///g/+AAAD//4AAYBwAAAAA/AAAAAAAAAAAAAAAAAAAAAD//weD/AAAP/8B//4AAAf/8B/8AH/8AAAv4AAfgAAAAAD/4Af//8H/wAAA//8AAHAcAAAAAPwAAAAAAAAAAAAAAAAAAAAA9D8DA/wAAB//Af/+AAAD//gf/gD//AAAP+AAD4AAAAAA/8AP///B/8AAAP/+AADwAAAAAAD8AAAAAAAAAAAAAAAAAAAAAOW/B4P8AAAP/wH//AAAAf/4D/4A//4AAD/AAAeAAAAAAP+AD///wP/gAAD/+AAA8ADgAAAAAAAAAAAAAAAAAAAAAAAAAADlPwOD/AAAD/+D//gAAAD/+A//Af/4AAB/wAADgAAAAAH/gA///4B/wAAAAAAAAGAAIAAAAAAAAAAAAAAAAAAAAAAAAAAA83+Hg/wAAB//7//wAAAA//wH////8AAAf8AAA4AAAAAAAAcAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//B4P8ABAf////8AAAAP/8B////+AAAH+AAAOAAAAAAAAPgAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wOD/AA4P/////AAAAB//AP///+AAAD/gAADgAAAAAAADwAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7b8Hh/wAfv/////wAAAAf/4B///+AAAB/4AAA4AAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO2/A4P8AP/g////8AAAAH/+AH//+AAcA/+AAAOAAAAAAH+AD////gMAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAADgPweD+AD7wH///+AAAAA//gAP/4AAf9//wAAHAAAAAAB/gA////8DgAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAA//8Dg/gAYYA////gAAAAP/wAB/8AAf///+AABwAAAAAAf4Af////gwAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAPB/BwP4AEAAP///4AAAAD/8AAH8AAd////gAAeAAAAAAP4Af////8AAcAAAAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAADwPweH+ABAAD///+AAAAA/+AAAYAAf////4AAPgAAAAAP+D//////AAQAAAAAAAAAAAAAAAf4AAAAAAAAAAAAAAAAAAAAA/P8DA/gAAAA////gAAAAP/AAAAAAP/////AAD4AAAAAP/B//////4AIAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAPn/B4P4AACAP///4AAAAD/wAAAAAf/////+AB+AAAAAA/g///////ACAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAADz/wMD+ABhwP////AAAAA/4AAAAAf//////wA/gAAAAAD4P//////4AgAAAAAAAAAAAAAAGA/wAAAAAAAAAAAAAAAAAAAA4D8Dg/gAAfP////wAAAAf+AAAAAf///////Af4AAAAAAcH//////+AIAAAAABAAAAAAAADgP8AAAAAAAAAAAAAAAAAAAAP//B4f4AAD/////8AAAAH+AB4AA//////////+AAAAAAOD///////wAAAAAAAgAAAAAAAAgD+AAAAAAAAAAAAAAAAAAAADgPwMD+AAAfP////AAAAB/4A+AA///////////gAAAAADB///////+AJgAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAA//+HB/gAAHA////4AAAAf+APwA///wH//////4AAAAAPgf///////wBwAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAP//AwP4AAAQP////AAAAP/gD8Af//wAf/////+AAAAAD4P///////+AAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADv/weD+AAAAD////wAAAH/4A/AP//4AD//////AAAAAAEH////////gAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAA4D8HA/gAAAA/////AAAD/+ANgD//+AAf/////wAAAAAAD////////8AAAAAAAAAIAAAAAAAPwAAAAAAAAAAAAAAAAAAAAOf/AwP4AAAYP////4AAB//gAAA///AAH/////8AAAAAAA/////////gcAAAAACAHAAAAAAADwAAAAAAAAAAAAAAAAAAAADv/4cH+AAD/P/////AAA//4AAAP//wAB/////+AAAAAAAf////////4AAAAAAAgCAAAAAAAAwAAAAAAAAAAAAAAAAAAAAA//8DA/gAMf//////4AAf//AAAD//8AAP/////wAAAAAAP/////////AAAAAAAIAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAPZ/B4P4ADD///////wAP//4AAAf//AAD/////+AAAAAAH/////////4AAAAAAGAAAAAAAAwMAAAAAAAAAAAAAAAAAAAAADkPwMD+ADg////////A///+AAAH//wAA/+A///gAAAAAB//////////AAAAAABgAAAAAAAfPAAAAAAAAAAAAAAAAAAAAAA7b8DA/gB8f////////////gAAA3/8AAH+AD//4AAAAAA//////////4H4AAAAcAAAAAAAH/wAAAAAAAAAAAAAAAAAAAAAOE/BwP4AOP/////////////AAAH//AAB/AAf/+AAAAAAP/////////8D///gAPAAAAAAAB/+AAAAAAAAAAAAAAAAAAAAADzfwMD8ADA/////////////4AAA//4AA/gAD//gAAAAAAP////////gAf//8AHgAAAAAAAZ/gAAAAAAAAAAAAAAAAAAAAA//8Hg/AAgP/////////////9fAH/+AAP4AA//4AAAAAAD////////wAD///gHAAAAgAAAEH4AAAAAAAAAAAAAAAAAAAAAPh/AwPwAID///////////////4A//wAD+AAH/+AAAAAAAf///////8AAeP58BgAAAIAAAAA+AAAAAAAAAAAAAAAAAAAAAD3fwMD8ACAH///////////////AH/+AB/AAB//gAAAAAAH////////AAHD4PAIAAACAAAAAPwAAAAAAAAAAAAAAAAAAAAA778Hg/AAQA///////////////4Af/wA/wAAP/4AAAAAAB////////4AAgeBwGAAAAgAAAAH+AAAAAAAAAAAAAAAAAAAAAO+/AwPwADAP//////////////+AD/+Af8AAB/+AAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABB/gAAAAAAAAAAAAAAAAAAAADnPweD8AAwD///////////////oAf/+//AAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQhwAAAAAAAAAAAAAAAAAAAAA8H8DA/AAMA////////////////AB////4AAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAP3/AwPwACAP///////////////4AP///+AAAf8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAD//weD8AAAH////////////////AB////wAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAA938Dg/AAABj///////////////4AP///+AAA/4AAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAOc/B4fwAADgP///////////////AB////gAAP+AAEAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAADvvwMD8ACAwD///////////////4AP///+AAD/gAQAAgAAAAAAAfgAAAAAAAAAAAAAAAAAIA+AAAAAAAAAAAAAAAAAAAAA778Dg/ADgcA////////////////AB////8AA/4AAAAAAAAAAAAH4AAAAAAAAAAAAAAAAACAPgAAAAAAAAAAAAAAAAAAAAPJ/B4PwAAHAP///////////////4AP////AAP+AAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAgH4AAAAAAAAAAAAAAAAAAAAD4/wMD8AABwD///8B//////////7gAf///4AD/gAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAAAAA//8Dh/AAA8A///+AHj/////////8AH////AB/4AAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwPwAAPgf///AAAf/////////gA////8A/+AAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAD//weD8AAAEP///gAH3/////////8AD////gf/gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAA//8Hg/AAAA////wAB5//////////wAf//////4AAAAIAAAAAAAH8AAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAP8/AwPwAAAMf//8AAQ//////D///+AB//////+AAAACAAAAAAAB+AAAAAAAAAAAAAAAAAAbABAAAAAAAAAAAAAAAAAAAAD4fwMD8AAACD///AAA/////+AH///wAG//////gAAAAgAAAAAAAfgAAAAAAAAAAAAAAAAAOAAQAAAAAAAAAAAAAAAAAAAA4n8DA/AAAAg//+AAAP////+AAf//7AAf/////4AAAAAAAAAAAAH8AAAAAAAAAAAAAAAAADAAEAAAAAAAAAAAAAAAAAAAAPB/B4PwAAAcf//AAAH/////AAD///8AD/////+AAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAgADAAAAAAAAAAAAAAAAAAAAD+PwMD8AAAP///gAAB/////gAAf///gAH/////gAAALgAAAAAAAfwAAAAAAAAAAAAAAAAAIAfwAAAAAAAAAAAAAAAAAAAA//8Dg/AAAP///wwAAf////4AAD///+AAf////4AAAD4AAAAAAAH8AAAAAAAAAAAAAAAAADAH4AAAAAAAAAAAAAAAAAAAAP//B4PwAAD///8cAAH////8AAA////wAB////+AAAB+AAAAAAAB/AAAAAAAAAAAAAAAAAAQB+AAAAAAAAAAAAAAAAAAAADv/wMD8AAAD///AAAB/////AAAH////AAA////gAAA/gAAAAAAAfwAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAA4D8Hh/AAAAf//4cAAf////gAAB////8AAH///4AAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAO//A4PwAAAD////wAP////4AAAf////wAAP//+AAAD8AAAAAAAB/AAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAADv/weD8AAAA////8AH////+AAAH/////AAAP//AAAA/AAAAAAAAfwAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAA//8HAfAAAAH////wD/////gAAA/////8AAAP+gAAAPwAAAAAAAH8AAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAP4/AwHwAHwB////+D/////4AAAP/////4AAA/AAAAD4AAAAAAAA/AAAAAAAAAAAAAAAAAAMA8AAAAAAAAAAAAAAAAAAAADwfweD8AD8A///////////+AAAD//////AAAAAAAAA8AAAAAAAAHwAAAAAAAAAAAAAAAAABAHAAAAAAAAAAAAAAAAAAAAA4v8DA/AAHAf///////////gAAA//////nAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAPB/B4PwAAEP///////////4AAAP//////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAD+PwMD8AAA/////////////AAAD///////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAA//8Dg/AAAMf///////////4AAA////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAPv/BwPwAADD///////////+AAAP///////78AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAMAAAAAAAAAAAAAAAAAAAADxPwMD8AGAw////////////wAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgCAAAAAAAAAAAAAAAAAAAAA7P+Hg/ABgMP///////////+AAB//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AgAAAAAAAAAAAAAAAAAAAAO3/AwPwAcHn////////////wAAf//////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAIAAAAAAAAAAAAAAAAAAAADgPwOD8AEf/////////////+AAP//////////3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgCAAAAAAAAAAAAAAAAAAAAA//8Hh/AAD//////////////wAH///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAP//AwPwAB//////////////+AH///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEcAAAAAAAAAAAAAAAAAAAADtvweH8AAf//////////////8H///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAA7b8DA/AAH////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYDgAAAAAAAAAAAAAAAAAAAAOA/AwPwAB////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA4AAAAAAAAAAAAAAAAAAAAD//weD8AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgOAAAAAAAAAAAAAAAAAAAAA7/8DA/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAAAAAAAAAAAAAAAAAAAAAO3/BwPwAB////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAADt/wMD8AAf///////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAA4D8Dg/AAH///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAP//h4P4AB////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMD+AAf///////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//+Hh/gAD///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwP4CA////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/PweD+Agf///////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAA/H8HA/gAP////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAOB/AwP4AA//////////3/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAADgfweD+AAH/////////w/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAA/H8DA/gAB/////////8f////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAP+/BwP4AAf////////+H/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//wMD+AAP///////4eD/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAA7b8Dg/gGH//////+ABD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAO2/B4P4Bh//////+AABf/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAADgPwMD+AYf/////8AAA//////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAA8H8Hh/gGH/////8AAAD/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAP//AwP4Bgf////8AAAAf////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vweD+AAD////+AAAAH/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7+Hg/gAAf////gAAAA/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAOA/AwP4AAH////wAAAAH/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAD//w+D+AAA////8AAAAB/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/78Dg/gAAP////AAAAAH////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////gAAAAB////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAADifweD+AAA////4AAAAAP////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4n8DA/gAAP///+AAAAAB////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPx/B4P4AAD////AAAAAAH///////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/vwMD+AAA////wAAAAAA///////////////ngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8Hg/gAAf///8AAAAAAP//////////////wwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPd/B4P4AAP////AAAAAAB//////////////8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3fwMD+AAP////wAAAAAAP//////////////HgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA778Hh/gA/////8AAAAAAD///////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO+/AwP4AP////+AAAAAAAf//////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD3PweD+AD/////gAAAAAAD/////////////4/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8H8DAfgA/////4AAAAAAA/////////////8DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AP////+AAAAAAAP////////////+A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/AB/////gAAAAAAD/////////////gOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAf////8AAAAAAA/////////////ADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AH/////gAAAAAAP////////////gBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB/AA/////4AAAAAAD///////////HwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAfwAP/////AAAAAAA///////////g8A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH8AD/////4AAAAAAP//////////4PAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AA/////wAAAAAAD///////////HwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAfwAP////4QAAAAAB////////////8AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH8AB////8PAAAAAAf///////////+AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/AAf///8H4AAAAAH///////////+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf4AH///+H/AAAAAAf//////////4AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH+AA///+D74AAAAAA//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAP///hv/gAAAAAD//////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf4AD///w//8AAAAHgf/////////4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH+AAf//9///+AAAD+///////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB/gAH///////wAAB//////////H4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf8AB////////AAD//////////h8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/AAP///////4AD//////////4fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/wAD////////AD///////////PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf8AA//////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/AAH/////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/4AB////////////////////98AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf+AAP///////////////////4OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/gAD///////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4cB/8AAf//////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/AAH///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/wAA///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/8AAP//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/gAB/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//jwH/4AAP//////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/+AAB/////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/wAAf///////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH/8AAB//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wIB//AAAP////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/4AAA///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AgH/+AAAD/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//wAAAA///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//gAAAAAAAAAAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//8AAAAAAAAAAAAAAAAAAAAAAAf//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//gAAAAAAAAAAAAAAAAAAAAD/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH//8AAAAAAAAAAAAAAAAAAAD///////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///gAAAAAAAAAAAAAAAAAD/////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//8AAAAAAAAAAAAAAAAD///////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///gAAAAAAAAAAAAAAH/////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB///8AAAAAAAAAAAAAB///////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf///wAAAAAAAAAAAB/////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////AAAAAAAAAAAf//////////+D4PDg2ewcMCf///////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB////4AAAAAAAAAf////////////Oc5me9js+Zzn////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+GAAAAAAAAf/////////////32fZ/vYbPv85/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///ggAAAAAB///////////////9/nzP72Ww4/Of/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcD///4IAAAAD/////////////////f584+9ksHjzn//////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//+PAAAQA/////////////////3+ffnvZjP+c5///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH////4AAEAf////////////////89zmZ72cz5nOf//////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////4ADAP/////////////////g+Dw+9nMHDzn///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////AA4D/////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//BwH/////4Afj//////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB//////AP////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf/////+f////////////////////////////////////////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wMB/////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8HAf/////////////////////////////////////////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH//////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wcB//////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8DAf//////////////////////////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AwH///////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//4MB////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}};var Pe=2240,ze=1800,P1=218,xt=n=>n-Pe/2,yt=n=>n-ze/2,Ae=(n,A,t)=>Math.max(A,Math.min(t,n)),br=(n,A,t)=>n+(A-n)*t,Af=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,oe=n=>new QA(n),D1=38750,ni=new I(0,0,40),tf={az:.5,po:1,d:.74,spd:.2},Jo=n=>n.door?{x:n.door[0],y:n.door[1]}:n,R1=[{id:"SD",n:"Scena D",k:"xstage",x:1415,y:1150,door:[1415,1205],inf:{kind:"stage",glyph:{t:"L",v:"D"}}},{id:"HP",n:"Hype Play",k:"zone",x:1505,y:1370,door:[1362,1380],inf:{kind:"zone",name:"Hype Play",glyph:{t:"Z",v:"E"}}}],vi=[[16,{hemiS:"#d4e6ff",hemiG:"#6f6a58",hemi:1.1,sun:2.4,sunC:"#fff4e0",az:238,el:52,tint:"#ffffff",glow:0,night:0}],[19,{hemiS:"#d8dcff",hemiG:"#6b6452",hemi:1,sun:2.1,sunC:"#ffe2b4",az:262,el:30,tint:"#fff6ea",glow:0,night:0}],[20.3,{hemiS:"#ffb995",hemiG:"#4e3c48",hemi:.9,sun:1.7,sunC:"#ff9a58",az:288,el:10,tint:"#ffdcc6",glow:.05,night:.12}],[21.2,{hemiS:"#9a74c8",hemiG:"#2f2848",hemi:.8,sun:.6,sunC:"#ff7a6a",az:298,el:3,tint:"#b6a8e4",glow:.2,night:.55}],[22.2,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:120,el:34,tint:"#b8bce6",glow:.24,night:1}],[28.6,{hemiS:"#7476c8",hemiG:"#232046",hemi:.95,sun:.22,sunC:"#9aaaff",az:60,el:30,tint:"#b8bce6",glow:.24,night:1}],[29.6,{hemiS:"#b49ad2",hemiG:"#3e344c",hemi:.85,sun:.8,sunC:"#ffb38a",az:70,el:6,tint:"#d2c6ea",glow:.12,night:.4}]];function C1(n){n=Ae(n,vi[0][0],vi[vi.length-1][0]);let A=0;for(;A<vi.length-2&&n>vi[A+1][0];)A++;let[t,e]=vi[A],[i,s]=vi[A+1],r=Ae((n-t)/(i-t),0,1),a={};for(let o in e)a[o]=typeof e[o]=="number"?br(e[o],s[o],r):oe(e[o]).lerp(oe(s[o]),r);return a}var Ut=(()=>{let n=he.grid,A=r=>{let a=atob(r),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o},t=A(n.path),e=A(n.lawn),i=n.w*n.h,s=new Uint8Array(i);for(let r=0;r<i;r++){let a=r>>3,o=7-(r&7);s[r]=t[a]>>o&1?1:e[a]>>o&1?2:0}return{w:n.w,h:n.h,s:n.g,cell:s}})(),ef=(n,A)=>{let t=n/Ut.s|0,e=A/Ut.s|0;return t>=0&&e>=0&&t<Ut.w&&e<Ut.h&&Ut.cell[e*Ut.w+t]>0};function nf(n,A,t,e){let{w:i,h:s,s:r,cell:a}=Ut,o=i*s,l=(L,F)=>{if(L=Ae(L/r|0,0,i-1),F=Ae(F/r|0,0,s-1),a[F*i+L])return F*i+L;for(let k=1;k<30;k++)for(let C=-k;C<=k;C++)for(let Y=-k;Y<=k;Y++){if(Math.abs(Y)!==k&&Math.abs(C)!==k)continue;let j=L+Y,J=F+C;if(j>=0&&J>=0&&j<i&&J<s&&a[J*i+j])return J*i+j}return-1},c=l(n,A),u=l(t,e);if(c<0||u<0)return null;let h=new Float32Array(o).fill(1e9),f=new Int32Array(o).fill(-1),m=new Uint8Array(o),x=u%i,p=u/i|0,d=L=>{let F=Math.abs(L%i-x),k=Math.abs((L/i|0)-p);return F+k+(1.4142-2)*Math.min(F,k)},_=[],b=[],v=(L,F)=>{let k=_.length;for(_.push(L),b.push(F);k>0;){let C=k-1>>1;if(b[C]<=F)break;_[k]=_[C],b[k]=b[C],k=C}_[k]=L,b[k]=F},P=()=>{let L=_[0],F=_.pop(),k=b.pop();if(_.length){let C=0;for(;;){let Y=2*C+1;if(Y>=_.length||(Y+1<_.length&&b[Y+1]<b[Y]&&Y++,b[Y]>=k))break;_[C]=_[Y],b[C]=b[Y],C=Y}_[C]=F,b[C]=k}return L};h[c]=0,v(c,d(c));let T=[1,-1,0,0,1,1,-1,-1],g=[0,0,1,-1,1,-1,1,-1],S=[1,1,1,1,1.4142,1.4142,1.4142,1.4142],U=0;for(;_.length&&U++<4e5;){let L=P();if(m[L])continue;if(m[L]=1,L===u)break;let F=L%i,k=L/i|0;for(let C=0;C<8;C++){let Y=F+T[C],j=k+g[C];if(Y<0||j<0||Y>=i||j>=s)continue;let J=j*i+Y,uA=a[J];if(!uA||m[J]||C>3&&(!a[k*i+Y]||!a[j*i+F]))continue;let AA=h[L]+S[C]*(uA===1?1:2.6);AA<h[J]&&(h[J]=AA,f[J]=L,v(J,AA+d(J)))}}if(f[u]<0&&c!==u)return null;let R=[];for(let L=u;L>=0&&(R.push([(L%i+.5)*r,((L/i|0)+.5)*r]),L!==c);L=f[L]);return R.reverse()}function Ko(n,A,t){let e=document.createElement("canvas");e.width=n,e.height=A,t(e.getContext("2d"),n,A);let i=new ui(e);return i.colorSpace=se,i}var I1=()=>Ko(64,64,n=>{let A=n.createRadialGradient(32,32,0,32,32,32);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(.35,"rgba(255,255,255,.85)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,64,64)}),B1=()=>Ko(4,128,n=>{let A=n.createLinearGradient(0,128,0,0);A.addColorStop(0,"rgba(255,255,255,.95)"),A.addColorStop(.6,"rgba(255,255,255,.25)"),A.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=A,n.fillRect(0,0,4,128)}),L1=()=>{let n=Ko(64,64,A=>{A.fillStyle="rgba(10,247,10,.92)",A.fillRect(0,0,64,64),A.strokeStyle="rgba(4,60,4,.9)",A.lineWidth=9,A.lineJoin="round",A.beginPath(),A.moveTo(14,44),A.lineTo(32,22),A.lineTo(50,44),A.stroke()});return n.wrapS=n.wrapT=Zi,n};function sf(n,A={}){let t=A.size||26,e=`700 ${t}px Geist, "Segoe UI", system-ui, sans-serif`,i=document.createElement("canvas"),s=i.getContext("2d");s.font=e;let r=Math.ceil(s.measureText(n).width),a=r+t*1.3,o=Math.round(t*1.75),l=2;i.width=Math.ceil(a*l),i.height=Math.ceil(o*l),s.scale(l,l),s.font=e,s.fillStyle=A.bg||"rgba(8,8,22,.86)",s.beginPath(),s.roundRect(0,0,a,o,o/2),s.fill(),A.ring&&(s.lineWidth=2.5,s.strokeStyle=A.ring,s.beginPath(),s.roundRect(1.25,1.25,a-2.5,o-2.5,o/2),s.stroke()),s.fillStyle=A.fg||"#fff",s.textBaseline="middle",s.fillText(n,t*.65,o/2+1);let c=new ui(i);c.colorSpace=se,c.anisotropy=4;let u=new es(new li({map:c,depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1}));return u.center.set(.5,0),u.renderOrder=20,u.userData.px=[a,o],u}function Ic(n,A){let t=!1;for(let e=0,i=A.length-1;e<A.length;i=e++){let[s,r]=A[e],[a,o]=A[i];r>n[1]!=o>n[1]&&n[0]<(a-s)*(n[1]-r)/(o-r)+s&&(t=!t)}return t}function Cc(n,A,t,e,i,s,r=.74){let a=m=>new TA(m[0],m[1]),o=n.map(a);Rn.isClockWise(o)&&o.reverse();let l=(A||[]).map(m=>{let x=m.map(a);return Rn.isClockWise(x)||x.reverse(),x}),c;try{c=Rn.triangulateShape(o,l)}catch{return}let u=o.concat(...l),h=(m,x,p,d)=>{e.push(xt(m),x,yt(p)),i.push(m/Pe,1-p/ze),s.push(d,d,d)};for(let[m,x,p]of c){let d=u[m],_=u[x],b=u[p];(_.x-d.x)*(b.y-d.y)-(_.y-d.y)*(b.x-d.x)<0?(h(d.x,t,d.y,1),h(_.x,t,_.y,1),h(b.x,t,b.y,1)):(h(d.x,t,d.y,1),h(b.x,t,b.y,1),h(_.x,t,_.y,1))}let f=[n].concat(A||[]);for(let m of f)for(let x=0;x<m.length;x++){let p=m[x],d=m[(x+1)%m.length],_=d[0]-p[0],b=d[1]-p[1],v=Math.hypot(_,b);if(v<.5)continue;let P=b/v,T=-_/v,g=[(p[0]+d[0])/2+P*.8,(p[1]+d[1])/2+T*.8],S=Ic(g,n)&&!(A||[]).some(C=>Ic(g,C)),U=[p[0],0,p[1]],R=[d[0],0,d[1]],L=[p[0],t,p[1]],F=[d[0],t,d[1]],k=S?[U,L,F,U,F,R]:[U,F,L,U,R,F];for(let C of k)h(C[0],C[1],C[2],C[1]>0?r:r*.8)}}function rf(n,A,t){let e=new Pt;return e.setAttribute("position",new et(n,3)),e.setAttribute("uv",new et(A,2)),t&&e.setAttribute("color",new et(t,3)),e.computeVertexNormals(),e}function N1(n,A={}){let t;try{let w=document.createElement("canvas");if(!(w.getContext("webgl2")||w.getContext("webgl")))return{fail:!0};t=new Wo({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return{fail:!0}}let e=!!A.reduced,i=A.safeTop||0,s=A.pxMin||P1,r=!!A.interactive;t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setClearColor(0,0),t.shadowMap.enabled=!e,t.shadowMap.type=di,t.shadowMap.autoUpdate=!1,t.toneMapping=hr,t.toneMappingExposure=1.08;let a=t.domElement;a.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",a.setAttribute("aria-hidden","true");let o=new Us,l=new ye(32,1,4,3e4),c=new ir(16777215,4473924,1);o.add(c);let u=new ar(16777215,2);u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-1250,right:1250,top:1050,bottom:-1050,near:10,far:7e3}),u.shadow.bias=-5e-4,u.shadow.normalBias=1.2,o.add(u,u.target);let h=[],f=new Tt;o.add(f);let m=new ae;m.colorSpace=se;let x=new sn({color:1513004}),p=new sn({color:16777215,emissive:0}),d=new jA(new nn(Pe,30,ze),[x,x,p,x,x,x]);d.position.y=-15,d.receiveShadow=!0,f.add(d);let _=new ci(new Ys(new nn(Pe,30,ze)),new Vn({color:718602,transparent:!0,opacity:.55}));_.position.y=-15,f.add(_);let b=new lr(Pe,56,5560063,5560063);b.material.transparent=!0,b.material.opacity=.22,b.position.y=.7,b.scale.z=ze/Pe,b.visible=!1,f.add(b);let v=new Tt;f.add(v);let P=new sn({color:16777215,vertexColors:!0,emissive:0}),T=new Float32Array(Ut.w*Ut.h),g=(w,E)=>{let B=1e9,H=1e9,Z=-1e9,K=-1e9;for(let[iA,G]of w)B=Math.min(B,iA),H=Math.min(H,G),Z=Math.max(Z,iA),K=Math.max(K,G);let eA=Ut.s;for(let iA=Math.max(0,Math.floor(H/eA));iA<=Math.min(Ut.h-1,Math.floor(K/eA));iA++)for(let G=Math.max(0,Math.floor(B/eA));G<=Math.min(Ut.w-1,Math.floor(Z/eA));G++){if(!Ic([(G+.5)*eA,(iA+.5)*eA],w))continue;let tA=iA*Ut.w+G;T[tA]<E&&(T[tA]=E),Ut.cell[tA]=0}},S=(w,E,B,H,Z)=>{let K=Math.cos(Z),eA=Math.sin(Z),iA=B/2,G=H/2;return[[w+K*iA-eA*G,E+eA*iA+K*G],[w-K*iA-eA*G,E-eA*iA+K*G],[w-K*iA+eA*G,E-eA*iA-K*G],[w+K*iA+eA*G,E+eA*iA-K*G]]},U=(w,E)=>{let B=w/Ut.s|0,H=E/Ut.s|0,Z=0;for(let K=-1;K<=1;K++)for(let eA=-1;eA<=1;eA++){let iA=B+eA,G=H+K;iA>=0&&G>=0&&iA<Ut.w&&G<Ut.h&&(Z=Math.max(Z,T[G*Ut.w+iA]))}return Z},R=(w,E,B,H,Z)=>{w.push(xt(H[0]),H[1],yt(H[2])),E.push(H[0]/Pe,1-H[2]/ze),B.push(Z,Z,Z)};function L(w,E,B,H,Z,K,eA,iA){let G=Z[0]-H[0],tA=Z[1]-H[1],lA=Z[2]-H[2],PA=K[0]-H[0],zA=K[1]-H[1],EA=K[2]-H[2],UA=tA*EA-lA*zA,JA=lA*PA-G*EA,WA=G*zA-tA*PA,st=(H[0]+Z[0]+K[0])/3-eA[0],Et=(H[1]+Z[1]+K[1])/3-eA[1],ue=(H[2]+Z[2]+K[2])/3-eA[2];UA*st+JA*Et+WA*ue>=0?(R(w,E,B,H,iA),R(w,E,B,Z,iA),R(w,E,B,K,iA)):(R(w,E,B,H,iA),R(w,E,B,K,iA),R(w,E,B,Z,iA))}function F(w,E,B,H,Z,K,eA,iA,G,tA,lA=1,PA=.78){let zA=S(H,Z,K,eA,iA),EA=[H,(G+tA)/2,Z],UA=zA.map(WA=>[WA[0],G,WA[1]]),JA=zA.map(WA=>[WA[0],tA,WA[1]]);L(w,E,B,JA[0],JA[1],JA[2],EA,lA),L(w,E,B,JA[0],JA[2],JA[3],EA,lA);for(let WA=0;WA<4;WA++){let st=(WA+1)%4,Et=WA%2?PA:PA*.88;L(w,E,B,UA[WA],UA[st],JA[st],EA,Et),L(w,E,B,UA[WA],JA[st],JA[WA],EA,Et)}}function k(w,E,B,H,Z,K,eA,iA,G,tA,lA=1){let PA=S(H,Z,K,eA,iA),zA=Math.cos(iA),EA=Math.sin(iA),UA=[H+zA*K/2,tA,Z+EA*K/2],JA=[H-zA*K/2,tA,Z-EA*K/2],WA=PA.map(Et=>[Et[0],G,Et[1]]),st=[H,G-1,Z];L(w,E,B,WA[0],WA[1],JA,st,lA),L(w,E,B,WA[0],JA,UA,st,lA),L(w,E,B,WA[3],WA[2],JA,st,lA*.86),L(w,E,B,WA[3],JA,UA,st,lA*.86),L(w,E,B,WA[0],WA[3],UA,st,lA*.78),L(w,E,B,WA[1],WA[2],JA,st,lA*.78)}let C=23,Y=()=>(C=C*16807%2147483647)/2147483647;{let w=[],E=[],B=[],H=(tA,lA)=>Math.hypot(tA-1120,lA-1500)<170||Math.hypot(tA-1830,lA-592)<120;for(let tA of he.blocks){let lA=tA.p.reduce((zA,EA)=>zA+EA[0],0)/tA.p.length,PA=tA.p.reduce((zA,EA)=>zA+EA[1],0)/tA.p.length;if(!H(lA,PA))if(tA.box){let zA=tA.p[0],EA=tA.p[1],UA=tA.p[3],JA=Math.hypot(EA[0]-zA[0],EA[1]-zA[1]),WA=Math.hypot(UA[0]-zA[0],UA[1]-zA[1]),st=Math.atan2(EA[1]-zA[1],EA[0]-zA[0]);F(w,E,B,lA,PA,JA,WA,st,0,tA.h,1,.74),F(w,E,B,lA,PA,JA+3,WA+3,st,tA.h,tA.h+2.2,.55,.5);let Et=Math.min(3,Math.floor(JA*WA/2500));for(let ue=0;ue<Et;ue++)F(w,E,B,lA+(Y()-.5)*JA*.5,PA+(Y()-.5)*WA*.5,8,6,st,tA.h+2.2,tA.h+7,.9,.62);g(S(lA,PA,JA+3,WA+3,st),tA.h+2.2)}else Cc(tA.p,null,tA.h,w,E,B),g(tA.p,tA.h)}for(let[tA,lA,PA,zA,EA,UA]of he.stalls||[]){if(H(tA,lA))continue;let JA=PA/UA,WA=Math.cos(EA),st=Math.sin(EA),Et=10+Math.min(4,zA*.08),ue=Ae(zA*.3,5,12);for(let $o=0;$o<UA;$o++){let Bc=-PA/2+JA*($o+.5),Lc=tA+WA*Bc,Nc=lA+st*Bc;F(w,E,B,Lc,Nc,JA-3,zA*.8,EA,0,Et,.95,.82),k(w,E,B,Lc,Nc,JA-1,zA*1.04,EA,Et,Et+ue,1)}g(S(tA,lA,PA,zA*1.04,EA),Et+ue)}for(let[tA,lA,PA,zA,EA]of he.tents||[])k(w,E,B,tA,lA,PA,zA*1.1,EA,.5,Math.min(16,zA*.75),1),g(S(tA,lA,PA,zA*1.1,EA),Math.min(16,zA*.75));for(let[tA,lA,PA]of he.signs){if(U(tA,lA)>0)continue;let zA=[];for(let EA=0;EA<18;EA++){let UA=EA/18*Math.PI*2;zA.push([tA+Math.cos(UA)*PA,lA+Math.sin(UA)*PA])}Cc(zA,null,4,w,E,B,.6)}for(let[tA,lA,PA,zA]of he.sails||[])for(let EA=0;EA<4;EA++){let UA=zA+EA*Math.PI/2;F(w,E,B,tA+Math.cos(UA)*PA*.92,lA+Math.sin(UA)*PA*.92,1.6,1.6,UA,0,15,.7,.7)}let Z=new jA(rf(w,E,B),P);Z.castShadow=Z.receiveShadow=!0,v.add(Z);let K=[],eA=[],iA=[];for(let tA of he.letters)Cc(tA.p,tA.holes,9,K,eA,iA,.7);let G=new jA(rf(K,eA,iA),new Se({color:1381660,roughness:.38,metalness:.25,vertexColors:!0}));G.castShadow=!0,v.add(G)}{let w=[];for(let[B,H,Z,K]of he.sails||[]){let eA=[B,22,H];for(let iA=0;iA<4;iA++){let G=K+iA*Math.PI/2,tA=G+Math.PI/4,lA=G+Math.PI/2,PA=[B+Math.cos(G)*Z*.95,15,H+Math.sin(G)*Z*.95],zA=[B+Math.cos(tA)*Z*.42,19,H+Math.sin(tA)*Z*.42],EA=[B+Math.cos(lA)*Z*.95,15,H+Math.sin(lA)*Z*.95];for(let UA of[eA,PA,zA,eA,zA,EA])w.push(xt(UA[0]),UA[1],yt(UA[2]))}}if(w.length){let B=new Pt;B.setAttribute("position",new et(w,3)),B.computeVertexNormals();let H=new jA(B,new sn({color:15853263,side:Kt}));H.castShadow=!0,v.add(H)}let E=he.parasols||[];if(E.length){let B=new Gn(new me(.7,.7,1,5).translate(0,.5,0),x,E.length),H=new Gn(new ss(1,.42,8).translate(0,.21,0),new sn,E.length),Z=new pt,K=new pe,eA=new QA;E.forEach(([iA,G,tA],lA)=>{Z.compose(new I(xt(iA),0,yt(G)),K.identity(),new I(1,15,1)),B.setMatrixAt(lA,Z),Z.compose(new I(xt(iA),15,yt(G)),K.setFromAxisAngle(new I(0,1,0),Y()*3),new I(tA*1.1,tA*1.1,tA*1.1)),H.setMatrixAt(lA,Z),H.setColorAt(lA,eA.set(lA%2?"#f0dcb4":"#e2c08e"))}),B.castShadow=H.castShadow=!0,v.add(B,H)}}let j=new sn({flatShading:!0}),J=new Gn(new Qs(1,1),j,he.trees.length),uA=new Gn(new me(.14,.2,1,6).translate(0,.5,0),new sn({color:7031346}),he.trees.length);{let w=new pt,E=new pe,B=new We,H=new QA,Z=11,K=()=>(Z=Z*16807%2147483647)/2147483647;he.trees.forEach(([eA,iA,G,tA],lA)=>{let PA=G*.9;if(T[(iA/Ut.s|0)*Ut.w+(eA/Ut.s|0)]>0){w.makeScale(0,0,0),uA.setMatrixAt(lA,w),J.setMatrixAt(lA,w);return}w.compose(new I(xt(eA),0,yt(iA)),E.identity(),new I(G*.9,PA,G*.9)),uA.setMatrixAt(lA,w),B.set(K()*.4,K()*6.28,K()*.4),w.compose(new I(xt(eA),PA+G*.82,yt(iA)),E.setFromEuler(B),new I(G,G*(1+K()*.25),G)),J.setMatrixAt(lA,w),H.set(tA).offsetHSL((K()-.5)*.03,.1,.1+(K()-.5)*.07),J.setColorAt(lA,H)}),J.castShadow=uA.castShadow=!0,J.receiveShadow=!0,v.add(J,uA)}he.planets.forEach(([w,E,B])=>{let H=new Oe(B,32,20),Z=H.attributes.position,K=H.attributes.uv;for(let iA=0;iA<Z.count;iA++)K.setXY(iA,(w+Z.getX(iA))/Pe,1-(E+Z.getZ(iA))/ze);H.setAttribute("color",new le(new Float32Array(Z.count*3).fill(1),3));let eA=new jA(H,P);eA.position.set(xt(w),B*.72,yt(E)),eA.castShadow=!0,v.add(eA)});let AA=(w,E,B)=>{let H=w.attributes.position,Z=w.attributes.uv;for(let K=0;K<H.count;K++)Z.setXY(K,(E+H.getX(K))/Pe,1-(B+H.getZ(K))/ze);return w.setAttribute("color",new le(new Float32Array(H.count*3).fill(1),3)),w},oA=(w,E,B,H,Z,K=24)=>{let eA=new jA(AA(new me(B*.82,B*.82,H,K,1).translate(0,H/2,0),w,E),P),iA=new jA(AA(new ss(B,Z,K,1).translate(0,H+Z/2,0),w,E),P),G=new jA(new Oe(Math.max(2,B*.06),10,8),new Se({color:16727967,emissive:16727967,emissiveIntensity:.6}));G.position.y=H+Z+1;let tA=new Tt;return tA.add(eA,iA,G),tA.position.set(xt(w),0,yt(E)),eA.castShadow=iA.castShadow=!0,eA.receiveShadow=!0,v.add(tA),tA};(he.rounds||[]).forEach(([w,E,B])=>{if(g(S(w,E,B*1.6,B*1.6,0),B>55?20+B*.9:B*.8),B>55)oA(w,E,B,20,B*.9,32);else if(Math.hypot(w-610,E-483)<40)oA(w,E,B,10,B*.8);else{let H=new jA(AA(new Oe(B,32,14,0,Math.PI*2,0,Math.PI/2),w,E),P);H.position.set(xt(w),0,yt(E)),H.castShadow=!0,v.add(H)}});{let w=new jA(AA(new Oe(27,32,20),372,1277),P);w.position.set(xt(372),20,yt(1277)),w.castShadow=!0;let E=new jA(new js(50,2.6,6,64),new Se({color:13481615,roughness:.6}));E.position.copy(w.position),E.rotation.set(Math.PI/2-.32,.12,0),E.castShadow=!0,v.add(w,E)}let cA=new hi({size:5.5,map:null,vertexColors:!0,transparent:!0,opacity:0,blending:mi,depthWrite:!1,sizeAttenuation:!0});{let{w,h:E,s:B,cell:H}=Ut,Z=[],K=[],eA=[oe("#ffd9a0"),oe("#ffc070"),oe("#ffb6e6"),oe("#fff1d6")],iA=5,G=()=>(iA=iA*16807%2147483647)/2147483647;for(let PA=1;PA<E-1;PA++)for(let zA=1;zA<w-1;zA++){let EA=PA*w+zA;if(H[EA]!==1||H[EA-1]&&H[EA+1]&&H[EA-w]&&H[EA+w]||G()>.2)continue;Z.push(xt((zA+.5)*B),8,yt((PA+.5)*B));let UA=eA[G()*4|0];K.push(UA.r,UA.g,UA.b)}let tA=new Pt;tA.setAttribute("position",new et(Z,3)),tA.setAttribute("color",new et(K,3));let lA=new ns(tA,cA);lA.frustumCulled=!1,v.add(lA)}let FA=new qe({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},night:{value:1},day:{value:oe("#55bdf0")},dark:{value:oe("#163f7a")}},vertexShader:"varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float t, night; uniform vec3 day, dark; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = vP * .025; float w = n(p + vec2(t * .12, t * .05)) * .6 + n(p * 2.7 - vec2(t * .08, t * .17)) * .4;
        vec3 c = mix(day, dark, night) * (.82 + .36 * w);
        float sp = pow(max(0., n(p * 7. + t * .5) - .58) / .42, 5.) * (.45 + .9 * night);
        gl_FragColor = vec4(c + sp * vec3(.85, .92, 1.), .86); }`});he.sea.forEach(w=>{let E=w.map(K=>new TA(K[0],K[1]));Rn.isClockWise(E)&&E.reverse();let B=Rn.triangulateShape(E,[]),H=[];B.forEach(K=>K.forEach(eA=>H.push(xt(E[eA].x),1.2,yt(E[eA].y))));let Z=new Pt;Z.setAttribute("position",new et(H,3)),v.add(new jA(Z,FA))});let qA=new Tt;v.add(qA);function rA(w){qA.clear(),he.signs.forEach(([E,B,H])=>{if(H<13||Math.hypot(E-1120,B-1500)<190||Math.hypot(E-1830,B-592)<130)return;let Z=Ko(96,96,tA=>{tA.save(),tA.beginPath(),tA.arc(48,48,44,0,Math.PI*2),tA.clip(),tA.drawImage(w,E-H*1.08,B-H*1.08,H*2.16,H*2.16,0,0,96,96),tA.restore(),tA.lineWidth=5,tA.strokeStyle="rgba(255,255,255,.95)",tA.beginPath(),tA.arc(48,48,44,0,Math.PI*2),tA.stroke()}),K=new es(new li({map:Z,transparent:!0})),eA=U(E,B),iA=Ae(H*2.1,30,60);K.scale.set(iA,iA,1),K.position.set(xt(E),eA+22+iA*.5,yt(B)),K.userData.size=iA,K.userData.base=eA,qA.add(K);let G=new jA(new me(.9,.9,22,5).translate(0,11,0),x);G.position.set(xt(E),eA,yt(B)),qA.add(G)})}A.map&&new er().load(A.map,w=>{m.image=w.image,m.anisotropy=t.capabilities.getMaxAnisotropy(),m.needsUpdate=!0,p.map=p.emissiveMap=m,P.map=P.emissiveMap=m,p.needsUpdate=P.needsUpdate=!0,rA(w.image),xn(),Q=3});let SA=new Tt,HA=new Tt,kA=new Tt,DA=new Tt,At=new Tt,It=new Tt;f.add(SA,HA,kA,DA,At,It);let GA=[],ct=new Map,mt=[],ot="",ZA={pois:[],friends:[],you:null,best:{},live:[]},Dt=null,Vt=!1,bt=!0,De=new ce({visible:!1}),Ot={},te=(w,E)=>Ot[w]||(Ot[w]=E()),we=(w,E=.8)=>new Se({color:oe(w),roughness:E,metalness:.05}),Ft=(w,E,B,H,Z=0,K=0,eA=0)=>{let iA=new jA(new nn(w,E,B),H);return iA.position.set(Z,K+E/2,eA),iA.castShadow=iA.receiveShadow=!0,iA};function z(w){let E=new Tt,B=w.id==="S1"?1.02:.8;E.scale.setScalar(B);let H=te("stD",()=>we("#3a3650",.6)),Z=te("stM",()=>new Se({color:9475752,roughness:.35,metalness:.75})),K=te("stP",()=>new Se({color:14694810,roughness:.5,emissive:14694810,emissiveIntensity:0}));E.add(Ft(236,14,124,H,0,0,0)),E.add(Ft(244,3,132,K,0,14,0)),E.add(Ft(236,100,12,H,0,17,-56));let eA=te("stL",()=>new ce({color:16727967,toneMapped:!1}));[30,58,86].forEach(EA=>E.add(Ft(220,2.2,1,eA,0,EA,-62.6))),E.add(Ft(252,2.5,1,eA,0,128,-68.6)),E.add(Ft(252,2.5,1,eA,0,128,68.6)),[-110,110].forEach(EA=>[-56,56].forEach(UA=>E.add(Ft(5,124,5,Z,EA,0,UA)))),E.add(Ft(250,7,136,Z,0,124,0));for(let EA=-5;EA<=5;EA++)E.add(Ft(2.2,2.2,132,Z,EA*22,121,0));let iA=document.createElement("canvas");iA.width=512,iA.height=200;let G=new ui(iA);G.colorSpace=se;let tA=new ce({map:G,toneMapped:!1}),lA=new jA(new Wn(160,64),tA);lA.position.set(0,66,-49.5),E.add(lA),[-140,140].forEach(EA=>{E.add(Ft(24,92,24,H,EA,0,-30));let UA=new jA(new Wn(20,76),tA);UA.position.set(EA,48,-17.8),E.add(UA)});let PA=new Tt;PA.position.set(0,134,-44),E.add(PA);let zA=te("beamT",B1);["#ff3f9f","#ffd34a","#0AF70A","#6ad7ff","#0AF70A","#ff3f9f"].forEach((EA,UA)=>{let JA=new ce({map:zA,color:oe(EA),transparent:!0,opacity:0,blending:mi,depthWrite:!1,side:Kt,toneMapped:!1}),WA=new jA(new me(22,1.5,760,16,1,!0).translate(0,380,0),JA),st=new Tt;st.position.x=-100+UA*40,st.add(WA),st.userData.ph=UA*1.1,PA.add(st)}),E.rotation.y=Math.atan2(xt(1120)-xt(w.x)||1e-4,yt(900)-yt(w.y));{let EA=E.rotation.y,UA=160*B,JA=72*B,WA=Math.cos(EA),st=Math.sin(EA);g([[UA,JA],[-UA,JA],[-UA,-JA],[UA,-JA]].map(([Et,ue])=>[w.x+Et*WA+ue*st,w.y-Et*st+ue*WA]),131*B)}return{g:E,screen:{cv:iA,tex:G,act:void 0,t0:0},beams:PA}}function be(){SA.clear(),GA.length=0,ct.clear(),mt.length=0,h.length=0,ZA.pois.forEach(w=>{let E=new Tt;E.position.set(xt(w.x),0,yt(w.y)),SA.add(E);let B=null;w.k==="stage"&&(B=z(w),E.add(B.g),B.g.traverse(G=>{G.isMesh&&(G.userData.id=w.id,GA.push(G))}));let H=w.k==="stage"?150:30,Z=w.k==="stage"?160:60,K=new jA(new me(H,H,Z,10).translate(0,Z/2,0),De);K.userData.id=w.id,E.add(K),GA.push(K);let eA=sf(w.k==="stage"&&w.sh||w.n,w.k==="stage"?{size:28,ring:"#0AF70A"}:{size:22});eA.position.set(xt(w.x),w.k==="stage"?w.id==="S1"?170:135:82,yt(w.y)),eA.visible=w.k==="stage",eA.userData.id=w.id,SA.add(eA),w.k==="stage"&&GA.push(eA);let iA={p:w,m:B,lab:eA,g:E};ct.set(w.id,iA),w.k==="stage"&&mt.push(iA)}),R1.forEach(w=>{let E=new Tt;E.position.set(xt(w.x),0,yt(w.y)),SA.add(E);let B=w.k==="zone"?110:70,H=new jA(new me(B,B,50,12).translate(0,25,0),De);H.userData.id=w.id,E.add(H),GA.push(H);let Z=sf(w.n,{size:22});Z.position.set(xt(w.x),90,yt(w.y)),Z.visible=!1,Z.userData.id=w.id,SA.add(Z),ct.set(w.id,{p:w,m:null,lab:Z,g:E})}),aA.forEach(w=>GA.push(w.head)),YA.forEach(w=>{GA.push(w.mesh,w.cap)}),cn(),xn()}function Rt(w,E){let B=w.m.screen,H=w.p.act||"",Z=!!H;if(B.act===H&&!(Z&&E-B.t0>90))return;B.t0=E;let K=B.cv.getContext("2d"),eA=B.cv.width,iA=B.cv.height,G=E*8e-5%1,tA=K.createLinearGradient(0,0,eA,iA);if(tA.addColorStop(0,`hsl(${G*360|0},90%,${Z?52:16}%)`),tA.addColorStop(1,`hsl(${(G*360+140)%360|0},90%,${Z?40:10}%)`),K.fillStyle=tA,K.fillRect(0,0,eA,iA),Z){for(let lA=0;lA<9;lA++)K.fillStyle=`rgba(255,255,255,${.05+.05*Math.sin(E*.004+lA)})`,K.fillRect(0,(lA*23+E*.05)%iA,eA,3);K.fillStyle="rgba(0,0,0,.4)",K.fillRect(0,iA*.62,eA,iA*.38),K.fillStyle="#fff",K.font="800 54px Geist, system-ui, sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillText(H.toUpperCase().slice(0,18),eA/2,iA*.81)}B.tex.needsUpdate=!0,B.act=H}let St=I1(),vA=[],kt=["#fff1d6","#fff1d6","#fff1d6","#fff1d6","#ffe9c2","#ffd34a","#ff4fa8","#6ad7ff","#3dff6e","#fff1d6"].map(oe);function VA(w){HA.clear(),vA.length=0;let E=w.reduce((Z,K)=>Z+K.r*K.r,0)||1,B=7,H=()=>(B=B*16807%2147483647)/2147483647;w.forEach(Z=>{let K=Math.round(D1*Z.r*Z.r/E),eA=[],iA=0;for(;eA.length<K&&iA++<K*8;){let WA=H()*Math.PI*2,st=Z.r*Math.sqrt(H()),Et=Z.x+Math.cos(WA)*st,ue=Z.y+Math.sin(WA)*st;ef(Et,ue)&&eA.push([st,xt(Et),yt(ue)])}eA.sort((WA,st)=>WA[0]-st[0]);let G=eA.length,tA=new Float32Array(G*3),lA=new Float32Array(G*3),PA=new Float32Array(G*3),zA=oe("#3a2f4a");eA.forEach((WA,st)=>{tA.set([WA[1],2.5+H()*3,WA[2]],st*3);let Et=kt[H()*kt.length|0];lA.set([Et.r,Et.g,Et.b],st*3),PA.set([zA.r,zA.g,zA.b],st*3)});let EA=new Pt;EA.setAttribute("position",new le(tA,3)),EA.setAttribute("color",new le(lA.slice(),3));let UA=new hi({size:6.5,map:St,vertexColors:!0,transparent:!0,depthWrite:!1,alphaTest:.02,sizeAttenuation:!0}),JA=new ns(EA,UA);JA.frustumCulled=!1,EA.setDrawRange(0,0),HA.add(JA),vA.push({z:Z,pts:JA,n:G,cn:lA,cd:PA,shown:0,want:0,night:null})})}let YA=new Map,D=[];function y(w){let E=YA.get(w.id);if(E)return E;let B=new ce({color:3072111,transparent:!0,opacity:.9,toneMapped:!1}),H=new jA(new me(6.5,6.5,1,18,1).translate(0,.5,0),B),Z=new jA(new Oe(9,16,10),B),K=new jA(new Xn(9,15,28),new ce({color:16777215,transparent:!0,opacity:0,side:Kt,depthWrite:!1,toneMapped:!1}));K.rotation.x=-Math.PI/2,K.position.y=1.5;let eA=new Tt;return eA.add(H,Z,K),eA.position.set(xt(w.x),U(w.x,w.y),yt(w.y)),kA.add(eA),H.userData.id=Z.userData.id=w.id,GA.push(H,Z),E={g:eA,mesh:H,cap:Z,halo:K,m:B,cur:0,target:null,live:!1},YA.set(w.id,E),E}function X(w,E){if(D[w])return D[w];let B=E.r*.8,H=new ce({color:16722490,transparent:!0,opacity:.12,depthWrite:!1,side:Kt,toneMapped:!1}),Z=new ci(new Ar(new Oe(B,22,9,0,Math.PI*2,0,Math.PI/2)),new Vn({color:16730709,transparent:!0,opacity:.32,toneMapped:!1})),K=new jA(new Xn(B-3,B+3,72),new ce({color:16722490,transparent:!0,opacity:.75,side:Kt,toneMapped:!1,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.y=2;let eA=new Tt;return eA.add(new jA(new Oe(B,44,18,0,Math.PI*2,0,Math.PI/2),H),Z,K),eA.position.set(xt(E.x),0,yt(E.y)),eA.visible=!1,DA.add(eA),D[w]={g:eA,fillM:H,wire:Z,ring:K,on:0}}function dA(){if(!Dt)return;(!vA.length||vA.length!==Dt.zones.length)&&(VA(Dt.zones),xn()),Dt.zones.forEach((E,B)=>{let H=vA[B];H&&(H.want=Math.round(H.n*Ae(E.o,0,1))),X(B,E).on=E.sig<.32?1:0});let w=new Set;(Dt.cols||[]).forEach(E=>{let B=y(E);B.target=12+Ae(E.hi,0,40)*6.2,B.m.color.set(E.hi<8?3072111:E.hi<15?16766474:16726843),w.add(E.id)}),YA.forEach((E,B)=>{E.live=w.has(B)}),Q=3}let aA=new Map;function xA(w,E){let B=aA.get(w);if(B)return B;let H=w==="f:you",Z=H?64:52,K=new Se({color:oe(E||"#ff4fa8"),emissive:oe(E||"#ff4fa8"),emissiveIntensity:.45,roughness:.4}),eA=new jA(new Oe(H?15:11,20,14),K);eA.position.y=Z,eA.castShadow=!0;let iA=new jA(new me(1.6,1.6,Z,8).translate(0,Z/2,0),new ce({color:16777215,transparent:!0,opacity:.85})),G=new Tt;if(G.add(eA,iA),H){let tA=new jA(new Xn(16,22,40),new ce({color:oe(E||"#0AF70A"),transparent:!0,opacity:.9,side:Kt,toneMapped:!1,depthWrite:!1}));tA.rotation.x=-Math.PI/2,tA.position.y=1.4,G.add(tA),G.userData.ring=tA}return eA.userData.id=w,GA.push(eA),At.add(G),B={g:G,m:K,head:eA},aA.set(w,B),B}function gA(){let w=new Set;(ZA.friends||[]).forEach(E=>{let B=xA("f:"+E.id,E.c);B.g.position.set(xt(E.x),U(E.x,E.y),yt(E.y)),B.m.color.set(E.c||"#ff4fa8"),B.m.emissive.set(E.c||"#ff4fa8"),w.add("f:"+E.id)}),ZA.you&&(xA("f:you",ZA.you.c||"#0AF70A").g.position.set(xt(ZA.you.x),U(ZA.you.x,ZA.you.y),yt(ZA.you.y)),w.add("f:you")),aA.forEach((E,B)=>{E.g.visible=w.has(B)&&!(NA&&B==="f:you")})}let V=new Zo(l,a);V.enableDamping=!0,V.dampingFactor=.08,V.screenSpacePanning=!1,V.minDistance=60,V.maxDistance=6e3,V.maxPolarAngle=1.47,V.target.copy(ni),V.enabled=r,V.rotateSpeed=.6,V.zoomSpeed=.9;let nA=1,pA=1,N=0,sA=0,Q=3,yA=!1,mA=!0,fA=null,RA=null,it=!1,hA=!1,NA=null,$A=()=>{let w=nA/pA,E=Math.tan(ei.degToRad(l.fov/2));return Math.max(ze*.72/E,Pe*.5/(E*w))},wA=new Jn,gt=(w,E,B,H)=>(wA.set(H,B,E),new I().setFromSpherical(wA).add(w));function zt(w,E,B,H,Z,K){RA={t0:performance.now(),ms:e?1:Z,fp:l.position.clone(),ft:V.target.clone(),tp:gt(w,E,B,H),tt:w.clone(),done:K},Bt()}function ln(w,E,B,H){RA={t0:performance.now(),ms:e?1:B,fp:l.position.clone(),ft:V.target.clone(),tp:w.clone(),tt:E.clone(),done:H},Bt()}let Mi=()=>{let w=l.position.clone().sub(V.target);return Math.atan2(w.x,w.z)},Ln={az:-.16,po:.94};function Sr(){l.aspect=nA/pA,l.setViewOffset(nA,pA,-N*nA/2,-(sA*pA/2+i*.5),nA,pA),l.updateProjectionMatrix()}let Je=!0;function wi(){let w=a.parentElement?a.parentElement.getBoundingClientRect():{width:300,height:200},E=nA,B=pA;if(nA=Math.max(1,w.width|0),pA=Math.max(1,w.height|0),t.setSize(nA,pA,!1),Sr(),cn(),Q=3,Je&&!fA&&(nA!==E||pA!==B)){let H=$A()*.7,Z=l.position.clone().sub(V.target).setLength(H);RA?RA.tp.copy(RA.tt).add(RA.tp.clone().sub(RA.tt).setLength(H)):l.position.copy(V.target).add(Z)}}function cn(){let w=2*Math.tan(ei.degToRad(l.fov/2))/Math.max(1,pA)*Ae(nA/900,.62,1);SA.children.forEach(E=>{E.isSprite&&E.scale.set(E.userData.px[0]*w,E.userData.px[1]*w,1)})}let bi=new ResizeObserver(wi),ps=new IntersectionObserver(w=>{mA=w.some(E=>E.isIntersecting),mA&&Bt()},{threshold:0}),Ke=document.createElement("div");Ke.setAttribute("role","group"),Ke.setAttribute("aria-label","Mergi pe alei"),Ke.style.cssText="position:absolute;right:12px;top:50%;transform:translateY(-50%);display:none;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px);gap:4px;z-index:5;pointer-events:auto";let Wt={f:0,b:0,l:0,r:0};[["f","\u2191",2],["l","\u21B6",4],["r","\u21B7",6],["b","\u2193",8]].forEach(([w,E,B])=>{let H=document.createElement("button");H.type="button",H.textContent=E,H.setAttribute("aria-label",{f:"\xCEnainte",b:"\xCEnapoi",l:"\xCEntoarce-te la st\xE2nga",r:"\xCEntoarce-te la dreapta"}[w]),H.style.cssText=`grid-column:${(B-1)%3+1};grid-row:${Math.floor((B-1)/3)+1};width:42px;height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(10,10,28,.78);color:#fff;font:700 20px system-ui;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent`;let Z=eA=>{eA.preventDefault(),Wt[w]=1,Bt()},K=()=>{Wt[w]=0};H.addEventListener("pointerdown",Z),H.addEventListener("pointerup",K),H.addEventListener("pointerleave",K),H.addEventListener("pointercancel",K),Ke.appendChild(H)});let Er={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"},Tr=()=>{let w=document.activeElement;return w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.isContentEditable)},Nn=(w,E)=>{if(!hA||!V.enabled||!mA||Tr())return;let B=Er[w.code];B&&(Wt[B]=E,E&&(w.preventDefault(),Bt()))};addEventListener("keydown",w=>Nn(w,1)),addEventListener("keyup",w=>Nn(w,0));function hn(w){hA=!!w,Ke.style.display=hA&&V.enabled?"grid":"none",V.maxPolarAngle=hA?1.56:1.47,V.minDistance=hA?20:60,hA||(Wt.f=Wt.b=Wt.l=Wt.r=0)}function ms(w){w&&(a.parentElement!==w&&w.appendChild(a),Ke.parentElement!==w&&(getComputedStyle(w).position==="static"&&(w.style.position="relative"),w.appendChild(Ke)),bi.disconnect(),bi.observe(w),ps.disconnect(),ps.observe(a),wi())}ms(n);let Si=A.night===!1?17:23,Pr=!1,Ge=1;function xn(){let w=C1(Si);Ge=w.night,c.color.copy(w.hemiS),c.groundColor.copy(w.hemiG),c.intensity=w.hemi,u.intensity=w.sun,u.color.copy(w.sunC);let E=ei.degToRad(w.az),B=ei.degToRad(Math.max(w.el,5));u.position.set(Math.sin(E)*Math.cos(B)*3200,Math.sin(B)*3200,-Math.cos(E)*Math.cos(B)*3200);let H=!bt,Z=oe("#62d8ff");p.color.copy(H?Z.clone().lerp(w.tint,.3):w.tint),P.color.copy(H?oe("#7fe6ff"):w.tint.clone().lerp(oe("#ffffff"),.45));let K=H?null:m.image?m:null;P.map!==K&&(P.map=K,P.emissiveMap=K,P.needsUpdate=!0);let eA=H?.35:w.glow;p.emissive.setRGB(eA*.55,eA*.5,eA*.78),H?P.emissive.setRGB(.05,.22,.3):P.emissive.setRGB(eA*.45,eA*.42,eA*.62),j.color.set(H?8382975:16777215),j.emissive.setRGB(H?.05:.025*Ge,H?.2:.06*Ge,H?.28:.03*Ge),FA.uniforms.night.value=Ge,t.shadowMap.needsUpdate=!0,cA.opacity=H?0:Ae(Ge*1.1,0,1),cA.map||(cA.map=St,cA.needsUpdate=!0),h.forEach(iA=>{iA.intensity=Ge*2.2}),Ot.stP&&(Ot.stP.emissiveIntensity=Ge*.9),vA.forEach(iA=>{let G=Ge>.35;if(iA.night===G)return;iA.night=G;let tA=iA.pts.geometry.attributes.color,lA=iA.pts.material;tA.array.set(G?iA.cn:iA.cd),tA.needsUpdate=!0,lA.blending=G?mi:jn,lA.size=G?9.5:6,lA.opacity=G?1:.85,lA.needsUpdate=!0}),Q=3}let Re=new jA(new Xn(40,47,56),new ce({color:16777215,transparent:!0,opacity:.95,side:Kt,depthWrite:!1,toneMapped:!1}));Re.rotation.x=-Math.PI/2,Re.position.y=2.5,Re.visible=!1,f.add(Re);let M=null;function O(w){if(!w)return null;if(w.startsWith("f:")){let B=w==="f:you"?ZA.you:(ZA.friends||[]).find(H=>"f:"+H.id===w);return B?{id:w,x:B.x,y:B.y,k:"f",n:B.n}:null}let E=ct.get(w);return E?E.p:null}let $=new Map,W=w=>{if(!ZA.you||!w)return 0;let E=w.id+"@"+Math.round(ZA.you.x)+","+Math.round(ZA.you.y);if($.has(E))return $.get(E);let B=Jo(w),H=nf(ZA.you.x,ZA.you.y,B.x,B.y),Z=0;if(H)for(let eA=1;eA<H.length;eA++)Z+=Math.hypot(H[eA][0]-H[eA-1][0],H[eA][1]-H[eA-1][1]);else Z=Math.hypot(w.x-ZA.you.x,w.y-ZA.you.y)*1.3;let K=Math.max(1,Math.round(Z/s));return $.set(E,K),K};function q(w){let E=O(w);return!E||E.k==="f"?null:Object.assign({street:hA,kind:E.k},E.inf||{},{street:hA,min:W(E)})}function MA(){if(A.onSelect)try{A.onSelect(M,q(M))}catch{}}function IA(w){M=w||null,Bt(),ct.forEach(B=>{B.p.k!=="stage"&&(B.lab.visible=B.p.id===M)}),YA.forEach((B,H)=>{B.halo.material.opacity=H===M?.9:0});let E=O(M);E?(Re.visible=!0,Re.position.set(xt(E.x),(E.k==="stage"||E.k==="zone"?0:U(E.x,E.y))+2.5,yt(E.y)),Re.scale.setScalar(E.k==="stage"?3.4:E.k==="zone"?2.6:E.k==="xstage"?2:E.k==="f"?.8:1.2)):Re.visible=!1,MA()}function bA(w){bt=w!=="holo",b.visible=!bt,_.material.color.set(bt?718602:5560063),xn()}let _A=new Tt;{let w=new Se({color:718602,roughness:.5,emissive:718602,emissiveIntensity:.25}),E=new Se({color:15910560,roughness:.7}),B=new Se({color:1776422,roughness:.8}),H=new jA(new is(6,10,4,12),w);H.position.y=19;let Z=new jA(new Oe(6,18,14),E);Z.position.y=34;let K=new jA(new me(6.6,6.6,3,18),w);K.position.y=38.5;let eA=new jA(new me(9,9,.8,18),w);eA.position.y=37.2;let iA=new jA(new is(2.2,7,3,8),B),G=iA.clone();iA.position.set(-2.8,6,0),G.position.set(2.8,6,0);let tA=new jA(new nn(8,9,4),B);tA.position.set(0,21,-6),[H,Z,K,eA,iA,G,tA].forEach(lA=>_A.add(lA)),_A.userData={m:w,legL:iA,legR:G},_A.visible=!1,It.add(_A)}let BA=null,tt=L1();function ht(w,E,B,H){let{w:Z,s:K,cell:eA}=Ut,iA=w/K|0,G=E/K|0,tA=B/K|0,lA=H/K|0,PA=Math.abs(tA-iA),zA=-Math.abs(lA-G),EA=iA<tA?1:-1,UA=G<lA?1:-1,JA=PA+zA;for(let WA=0;WA<4e3;WA++){if(!eA[G*Z+iA])return!1;if(iA===tA&&G===lA)return!0;let st=2*JA,Et=st>=zA,ue=st<=PA;if(Et&&ue&&(!eA[G*Z+iA+EA]||!eA[(G+UA)*Z+iA]))return!1;Et&&(JA+=zA,iA+=EA),ue&&(JA+=PA,G+=UA)}return!1}let LA=(w,E)=>new I(xt(w),3,yt(E));function lt(w,E){let B=nf(w.x,w.y,E.x,E.y);if(!B||B.length<2)return new Dn(LA(w.x,w.y),LA(E.x,E.y));let H=[B[0]],Z=0;for(;Z<B.length-1;){let iA=Z+1;for(;iA+1<B.length&&ht(B[Z][0],B[Z][1],B[iA+1][0],B[iA+1][1]);)iA++;H.push(B[iA]),Z=iA}let K=iA=>{let G=new Zs,tA=LA(H[0][0],H[0][1]);for(let lA=1;lA<H.length;lA++){let PA=LA(H[lA][0],H[lA][1]);if(iA&&lA<H.length-1){let zA=LA(H[lA-1][0],H[lA-1][1]),EA=LA(H[lA+1][0],H[lA+1][1]),UA=Math.min(14,zA.distanceTo(PA)/2.5,PA.distanceTo(EA)/2.5),JA=PA.clone().add(zA.clone().sub(PA).setLength(UA)),WA=PA.clone().add(EA.clone().sub(PA).setLength(UA));tA.distanceTo(JA)>.5&&G.add(new Dn(tA,JA)),G.add(new rs(JA,PA,WA)),tA=WA}else tA.distanceTo(PA)>.5&&G.add(new Dn(tA,PA)),tA=PA}return G.curves.length||G.add(new Dn(LA(H[0][0],H[0][1]),LA(H[0][0]+1,H[0][1]))),G},eA=K(!0);for(let iA=0;iA<=80;iA++){let G=eA.getPointAt(iA/80);if(!ef(G.x+Pe/2,G.z+ze/2)){eA=K(!1);break}}return eA}function Ct(){BA&&(It.remove(BA),BA.geometry.dispose(),BA=null)}function vt(w){Ct();let E=Math.max(24,Math.ceil(w.getLength()/6)),B=[],H=[],Z=[],K=0,eA=null;for(let G=0;G<=E;G++){let tA=G/E,lA=w.getPointAt(tA),PA=w.getTangentAt(tA);PA.y=0,PA.normalize(),eA&&(K+=lA.distanceTo(eA)),eA=lA;let zA=-PA.z*7,EA=PA.x*7;if(B.push(lA.x+zA,3.2,lA.z+EA,lA.x-zA,3.2,lA.z-EA),H.push(0,K/16,1,K/16),G<E){let UA=G*2;Z.push(UA,UA+1,UA+2,UA+1,UA+3,UA+2)}}let iA=new Pt;iA.setAttribute("position",new et(B,3)),iA.setAttribute("uv",new et(H,2)),iA.setIndex(Z),BA=new jA(iA,new ce({map:tt,transparent:!0,depthWrite:!1,toneMapped:!1,side:Kt,polygonOffset:!0,polygonOffsetFactor:-2})),BA.renderOrder=5,It.add(BA)}function Mt(w,E){if(!w.length)return!1;let B=ZA.you&&ZA.you.c||"#0AF70A";return _A.visible=!0,_A.userData.m.color.set(B),_A.userData.m.emissive.set(B),NA={legs:w,i:0,t0:performance.now(),after:E},fA=null,RA=null,Je=!1,hn(!1),vt(w[0].c),gA(),A.onMode&&A.onMode("walk"),Bt(),!0}function Zt(w){let E=[],B=ZA.you;return B&&w.forEach(H=>{let Z=O(H);if(!Z)return;let K=lt(B,Jo(Z));E.push({c:K,id:H,ms:e?1:Ae(K.getLength()/.09,3500,12e3)}),B=Jo(Z)}),E}let OA=new or,ee=new TA,ut=null,$e=0,ne=w=>{for(;w;){if(!w.visible)return!1;w=w.parent}return!0},ii=w=>{let E=a.getBoundingClientRect();ee.set((w.clientX-E.left)/E.width*2-1,-((w.clientY-E.top)/E.height)*2+1),OA.setFromCamera(ee,l);let B=OA.intersectObjects(GA,!1).find(H=>ne(H.object));return B?B.object.userData.id:null};a.addEventListener("pointerdown",w=>{if(ut=[w.clientX,w.clientY],!it&&(it=!0,A.onTouch))try{A.onTouch()}catch{}Bt()}),a.addEventListener("pointerup",w=>{if(!ut||!V.enabled)return;let E=Math.hypot(w.clientX-ut[0],w.clientY-ut[1]);if(ut=null,E>6)return;let B=performance.now(),H=ii(w);if(!H&&B-$e<320){$e=0,IA(null),Ie.aerial();return}if($e=B,!!H){if(hA&&!H.startsWith("f:")){IA(H),Ie.walk(H);return}IA(H),Ie.fly(H)}});let Qe=0;a.addEventListener("pointermove",w=>{if(!V.enabled||w.pointerType!=="mouse"||ut)return;let E=performance.now();E-Qe<90||(Qe=E,a.style.cursor=ii(w)?"pointer":"grab")}),V.addEventListener("start",()=>{fA=null,RA=null,Je=!1,A.onMode&&!hA&&A.onMode("manual"),Bt()}),V.addEventListener("change",()=>{Q=2}),a.addEventListener("wheel",()=>Bt(),{passive:!0});function Bt(){yA=!1,Q=Math.max(Q,2)}let ft=performance.now(),Xt=new I,Ce=new I(0,1,0),Lt=new I(0,95,0),Yt=new I(0,22,0);t.setAnimationLoop(w=>{let E=Math.min(.05,(w-ft)/1e3);if(ft=w,yA||!mA||!a.isConnected)return;let B=!1;if(RA){let G=Ae((w-RA.t0)/RA.ms,0,1),tA=Af(G);if(l.position.lerpVectors(RA.fp,RA.tp,tA),V.target.lerpVectors(RA.ft,RA.tt,tA),B=!0,G>=1){let lA=RA.done;RA=null,lA&&lA()}}else if(fA){let G=l.position.clone().sub(V.target),tA=1-Math.exp(-E*1.8);wA.setFromVector3(G),wA.theta+=fA.spd*.22*E,wA.phi=br(wA.phi,fA.po,tA),wA.radius=br(wA.radius,$A()*fA.d,tA),V.target.lerp(ni,tA),l.position.copy(new I().setFromSpherical(wA).add(V.target)),B=!0}if(NA){let G=NA.legs[NA.i],tA=Ae((w-NA.t0)/G.ms,0,1),lA=Af(tA),PA=G.c.getPointAt(lA),zA=G.c.getPointAt(Ae(lA+.015,0,1)),EA=Math.sin(w*.014);_A.position.set(PA.x,Math.abs(EA)*1.6,PA.z),_A.userData.legL.rotation.x=EA*.6,_A.userData.legR.rotation.x=-EA*.6;let UA=zA.clone().sub(PA);if(UA.y=0,UA.lengthSq()>1e-6?(UA.normalize(),_A.rotation.y=Math.atan2(UA.x,UA.z)):UA.set(Math.sin(_A.rotation.y),0,Math.cos(_A.rotation.y)),Xt.copy(PA).addScaledVector(UA,-150).add(Lt),l.position.lerp(Xt,1-Math.exp(-E*4)),V.target.lerp(PA.clone().addScaledVector(UA,40).add(Yt),1-Math.exp(-E*6)),B=!0,BA&&(BA.material.map.offset.y-=E*1.6),tA>=1)if(NA.i++,NA.t0=w,NA.i<NA.legs.length)vt(NA.legs[NA.i].c);else{let JA=NA.after;NA=null,_A.visible=!1,gA(),A.onMode&&A.onMode("focus"),JA&&JA()}}else BA&&(BA.material.map.offset.y-=E*1.2,B=!0);if(hA&&(Wt.f||Wt.b||Wt.l||Wt.r)){let G=V.target.clone().sub(l.position),tA=(Wt.l-Wt.r)*1.5*E;tA&&(G.applyAxisAngle(Ce,tA),V.target.copy(l.position).add(G));let lA=(Wt.f-Wt.b)*150*E;if(lA){let PA=new I(G.x,0,G.z).normalize().multiplyScalar(lA),zA=l.position.x+PA.x,EA=l.position.z+PA.z;Math.abs(zA)<Pe/2-20&&Math.abs(EA)<ze/2-20&&(l.position.x=zA,l.position.z=EA,V.target.x+=PA.x,V.target.z+=PA.z)}B=!0}V.update();let H=w;mt.forEach(G=>{Rt(G,H),G.m.beams.children.forEach((tA,lA)=>{tA.children[0].material.opacity=Ge*(.12+.06*Math.sin(H*.002+lA)),tA.rotation.z=Math.sin(H*7e-4+tA.userData.ph)*.5,tA.rotation.x=-.3+Math.cos(H*6e-4+tA.userData.ph)*.28})}),mt.length&&(B=!0),FA.uniforms.t.value=H/1e3;let Z=.5+.5*Math.sin(H*.003);D.forEach(G=>{G&&(G.g.visible=Vt&&G.on>0,G.fillM.opacity=.08+.07*Z,G.wire.material.opacity=.2+.18*Z)}),YA.forEach(G=>{G.g.visible=Vt&&G.live,G.target!=null&&(G.cur=br(G.cur,G.target,.08),G.mesh.scale.y=Math.max(1,G.cur),G.cap.position.y=G.cur)}),vA.forEach(G=>{G.shown!==G.want&&(G.shown=Math.round(br(G.shown,G.want,.12)),Math.abs(G.shown-G.want)<3&&(G.shown=G.want),B=!0),G.pts.geometry.setDrawRange(0,Vt?G.shown:0)}),Re.visible&&(Re.material.opacity=.55+.4*Z);let K=l.position,eA=K.y<260;qA.children.forEach(G=>{if(G.isSprite){let tA=Math.hypot(G.position.x-K.x,G.position.z-K.z),lA=eA?Ae(tA/700,.3,1):1,PA=G.userData.size;G.scale.set(PA*lA,PA*lA,1),G.position.y=(G.userData.base||0)+22+PA*lA*.5,G.material.opacity=eA?Ae((tA-40)/120,0,1):1}}),aA.forEach(G=>{let tA=Math.hypot(G.g.position.x-K.x,G.g.position.z-K.z);G.g.scale.setScalar(eA&&tA<360?.4:1)}),D.forEach(G=>{if(!G)return;let tA=G.g.children[0].geometry.parameters.radius;Math.hypot(G.g.position.x-K.x,G.g.position.z-K.z)<tA*1.08&&K.y<tA&&(G.fillM.opacity=.025,G.wire.material.opacity=.06)});let iA=aA.get("f:you");if(iA&&iA.g.userData.ring){let G=1+.35*Z;iA.g.userData.ring.scale.set(G,G,G)}(B||Q>0)&&(t.render(o,l),Q>0&&Q--)});let _e=()=>{fA=null,NA=null,_A.visible=!1},Ie={fail:!1,twin(w){Vt=!!w,HA.visible=kA.visible=DA.visible=Vt,Bt()},update(w){if(!w)return;ZA=w;let E=(w.pois||[]).map(B=>B.id+":"+B.k).join(",");E!==ot&&(ot=E,be()),(w.pois||[]).forEach(B=>{let H=ct.get(B.id);H&&(H.p=B)}),gA(),Q=Math.max(Q,1),t.shadowMap.needsUpdate=!0},twinData(w){Dt=w,dA()},hour(w){w!=null&&(Si=w,Pr=!0,xn())},night(w){Pr||(Si=w?23:17,xn())},mode:bA,select:IA,fly(w){if(w==="360")return IA(null),hn(!1),Ct(),_e(),gA(),Ie.cine({az:Mi(),po:1.02,d:.72,spd:.24}),!0;let E=O(w);if(!E)return!1;Bt(),_e(),hn(!1),gA(),Je=!1,A.onMode&&A.onMode("fly"),M!==w&&IA(w);let B=E.k==="stage"?900:E.k==="zone"?760:E.k==="xstage"?620:E.k==="f"?430:520;return zt(new I(xt(E.x),E.k==="stage"?60:18,yt(E.y)),Mi(),.98,B,1300,()=>{A.onMode&&A.onMode("focus")}),MA(),!0},aerial(){return Bt(),_e(),hn(!1),Ct(),gA(),Je=!0,A.onMode&&A.onMode("view"),zt(ni.clone(),Ln.az,Ln.po,$A()*.7,1200),MA(),!0},front(w){let E=O(w||M);if(!E)return!1;Bt(),_e(),gA();let B=ct.get(E.id),H=new I(xt(E.x),E.k==="stage"?70:24,yt(E.y)),Z;B&&B.m?Z=new I(Math.sin(B.m.g.rotation.y),0,Math.cos(B.m.g.rotation.y)):(Z=(ZA.you?new I(xt(ZA.you.x),0,yt(ZA.you.y)):ni.clone()).sub(new I(H.x,0,H.z)),Z.lengthSq()<1&&Z.set(0,0,1),Z.normalize());let K=E.k==="stage"?600:330,eA=E.k==="stage"?105:74,iA=new I(Ae(H.x+Z.x*K,-Pe/2+30,Pe/2-30),eA,Ae(H.z+Z.z*K,-ze/2+30,ze/2-30));return hn(!0),Je=!1,A.onMode&&A.onMode("street"),ln(iA,H,1500),MA(),!0},walk(w){let E=w||M;return!E||!ZA.you||E==="f:you"?!1:Mt(Zt([E]),()=>{Ie.front(E)})},stroll(){if(!ZA.you)return!1;let w=[ZA.best&&ZA.best.food,ZA.best&&ZA.best.bar,"S1"].filter(E=>E&&ct.has(E));return Mt(Zt(w),()=>{IA("S1"),Ie.front("S1")})},route(){let w=O(M),E=ZA.you;if(!w||!E)return!1;Bt(),fA=null,Je=!1,hn(!1),A.onMode&&A.onMode("route");let B=lt(E,Jo(w));vt(B);let H=new Xe().setFromPoints(B.getPoints(40)),Z=H.getCenter(new I),K=H.getSize(new I);return zt(new I(Z.x,0,Z.z),Mi(),.82,Ae(Math.max(K.x,K.z)*1.9,560,$A()),1300),!0},cine(w){var E,B,H,Z;if(!w||e){fA=null;return}hn(!1),NA=null,_A.visible=!1,Ct(),gA(),fA={az:(E=w.az)!=null?E:.6,po:(B=w.po)!=null?B:1.1,d:(H=w.d)!=null?H:.7,spd:(Z=w.spd)!=null?Z:.2},Je=!0,zt(ni.clone(),fA.az,fA.po,$A()*fA.d,1600),A.onMode&&A.onMode("tour"),Bt()},attach(w,E){ms(w),V.enabled=!!E,!E&&!fA&&(_e(),hn(!1),Ct(),gA(),Ie.cine(tf)),Ke.style.display=hA&&V.enabled?"grid":"none",Bt()},shift(w,E){N=w||0,sA=E||0,Sr(),Q=3},pause(){yA=!0}};return/[?&]nq3ddebug\b/.test(location.search)&&(window.__nq3d={api:Ie,camera:l,ctl:V}),xn(),wi(),l.position.copy(gt(ni,Ln.az,Ln.po,$A()*.7)),V.target.copy(ni),l.lookAt(ni),r||Ie.cine(tf),IA(null),Ie}window.NQHolo={create:N1};})();
