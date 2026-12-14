(()=>{var sp=0,cu=1,rp=2;var Xs=1,ap=2,Or=3,Ti=0,jt=1,Kt=2,Qi=0,Br=1,tn=2,hu=3,uu=4,op=5;var js=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,fu=204,du=205,gp=206,bp=207,xp=208,vp=209,yp=210,_p=211,Mp=212,Sp=213,wp=214,dl=0,pl=1,ml=2,wr=3,gl=4,bl=5,xl=6,vl=7,so=0,Tp=1,Ep=2,Ei=0,ro=1,ao=2,oo=3,Ks=4,lo=5,co=6,ho=7,Kh="attached",Ap="detached",pu=300,Ys=301,zr=302,Hr=303,Wl=304,Vn=1e3,Cn=1001,Tr=1002,kt=1003,ql=1004;var Js=1005;var $t=1006,Gr=1007;var $n=1008;var kn=1009,mu=1010,gu=1011,Vr=1012,Xl=1013,di=1014,qn=1015,Bt=1016,jl=1017,Kl=1018,Zs=1020,bu=35902,xu=35899,vu=1021,yu=1022,Qn=1023,Vi=1026,es=1027,Yl=1028,Jl=1029,ys=1030,Zl=1031;var $l=1033,uo=33776,fo=33777,po=33778,mo=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,go=37490,lc=37491,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,bc=37816,xc=37817,vc=37818,yc=37819,_c=37820,Mc=37821,Sc=36492,wc=36494,Tc=36495,Ec=36283,Ac=36284,bo=36285,Rc=36286;var Fs=2300,Ns=2301,ul=2302,Yh=2303,Jh=2400,Zh=2401,$h=2402,Rp=2500;var _u=0,xo=1,Wr=2,Cp=3200;var qr=0,Pp=1,Xn="",We="srgb",Pn="srgb-linear",Aa="linear",ct="srgb";var fl=7680;var Ip=519,Lp=512,Dp=513,Fp=514,Mu=515,Np=516,kp=517,Su=518,wu=519,Tu=35044;var Eu="300 es",Jn=2e3,Er=2001;function Vg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Wg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ar(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Up(){let r=Ar("canvas");return r.style.display="block",r}var hd={},Rr=null;function Ra(...r){let e="THREE."+r.shift();Rr?Rr("log",e,...r):console.log(e,...r)}function Op(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=Op(r);let e="THREE."+r.shift();if(Rr)Rr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ze(...r){r=Op(r);let e="THREE."+r.shift();if(Rr)Rr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Ds(...r){let e=r.join(" ");e in hd||(hd[e]=!0,Pe(...r))}function Bp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var zp={[dl]:dl,[ml]:xl,[gl]:gl,[wr]:bl,[pl]:pl,[xl]:ml,[vl]:vl,[bl]:wr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Sa=Math.PI/180,ks=180/Math.PI;function Ai(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function $e(r,e,t){return Math.max(e,Math.min(t,r))}function Au(r,e){return(r%e+e)%e}function qg(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Xg(r,e,t){return r!==e?(t-r)/(e-r):0}function wa(r,e,t){return(1-t)*r+t*e}function jg(r,e,t,n){return wa(r,e,1-Math.exp(-t*n))}function Kg(r,e=1){return e-Math.abs(Au(r,e*2)-e)}function Yg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Jg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Zg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function $g(r,e){return r+Math.random()*(e-r)}function Qg(r){return r*(.5-Math.random())}function e0(r){r!==void 0&&(ud=r);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t0(r){return r*Sa}function n0(r){return r*ks}function i0(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function s0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ru(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function r0(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Cc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(r,e){if(e.constructor===Float32Array)return r;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Pu(r,e){if(e.constructor===Float32Array)return r;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Yt={DEG2RAD:Sa,RAD2DEG:ks,generateUUID:Ai,clamp:$e,euclideanModulo:Au,mapLinear:qg,inverseLerp:Xg,lerp:wa,damp:jg,pingpong:Kg,smoothstep:Yg,smootherstep:Jg,randInt:Zg,randFloat:$g,randFloatSpread:Qg,seededRandom:e0,degToRad:t0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:r0,normalize:Pu,denormalize:Cu},ku=class ku{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ku.prototype.isVector2=!0;var se=ku,ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],p=s[a+2],b=s[a+3];if(u!==b||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*b;m<0&&(f=-f,d=-d,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+b*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+b*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;var P=Uu,yh=new P,fd=new ht,Ou=class Ou{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],b=i[0],m=i[3],g=i[6],_=i[1],y=i[4],x=i[7],w=i[2],M=i[5],v=i[8];return s[0]=a*b+o*_+l*w,s[3]=a*m+o*y+l*M,s[6]=a*g+o*x+l*v,s[1]=c*b+h*_+u*w,s[4]=c*m+h*y+u*M,s[7]=c*g+h*x+u*v,s[2]=f*b+d*_+p*w,s[5]=f*m+d*y+p*M,s[8]=f*g+d*x+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*l)*b,e[5]=(i*s-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;var He=Ou,_h=new He,dd=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let r={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Pn]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),r}var Oe=a0();function Gi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Sr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var rr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Ar("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o0=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Mh(i[a].image)):s.push(Mh(i[a]))}else s=Mh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?yl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var l0=0,Sh=new P,Ut=class r extends _i{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Cn,i=Cn,s=$t,a=$n,o=Qn,l=kn,c=r.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ai(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=pu;Ut.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,w=(g+1)/2,M=(h+f)/4,v=(u+b)/4,S=(p+m)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=M/n,s=v/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=S/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=v/s,i=S/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-b)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var et=Bu,_l=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ut({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vl=class Vl{constructor(e,t,n,i,s,a,o,l,c,h,u,f,d,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,f,d,p,b,m)}set(e,t,n,i,s,a,o,l,c,h,u,f,d,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ar.setFromMatrixColumn(e,0).length(),s=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,h0)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),as.crossVectors(n,Hn),as.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),as.crossVectors(n,Hn)),as.normalize(),No.crossVectors(Hn,as),i[0]=as.x,i[4]=No.x,i[8]=Hn.x,i[1]=as.y,i[5]=No.y,i[9]=Hn.y,i[2]=as.z,i[6]=No.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],b=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],w=n[15],M=i[0],v=i[4],S=i[8],R=i[12],A=i[1],C=i[5],D=i[9],N=i[13],L=i[2],U=i[6],B=i[10],O=i[14],J=i[3],H=i[7],j=i[11],ee=i[15];return s[0]=a*M+o*A+l*L+c*J,s[4]=a*v+o*C+l*U+c*H,s[8]=a*S+o*D+l*B+c*j,s[12]=a*R+o*N+l*O+c*ee,s[1]=h*M+u*A+f*L+d*J,s[5]=h*v+u*C+f*U+d*H,s[9]=h*S+u*D+f*B+d*j,s[13]=h*R+u*N+f*O+d*ee,s[2]=p*M+b*A+m*L+g*J,s[6]=p*v+b*C+m*U+g*H,s[10]=p*S+b*D+m*B+g*j,s[14]=p*R+b*N+m*O+g*ee,s[3]=_*M+y*A+x*L+w*J,s[7]=_*v+y*C+x*U+w*H,s[11]=_*S+y*D+x*B+w*j,s[15]=_*R+y*N+x*O+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],b=e[7],m=e[11],g=e[15],_=l*d-c*f,y=o*d-c*u,x=o*f-l*u,w=a*d-c*h,M=a*f-l*h,v=a*u-o*h;return t*(b*_-m*y+g*x)-n*(p*_-m*w+g*M)+i*(p*y-b*w+g*v)-s*(p*x-b*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],b=e[13],m=e[14],g=e[15],_=t*o-n*a,y=t*l-i*a,x=t*c-s*a,w=n*l-i*o,M=n*c-s*o,v=i*c-s*l,S=h*b-u*p,R=h*m-f*p,A=h*g-d*p,C=u*m-f*b,D=u*g-d*b,N=f*g-d*m,L=_*N-y*D+x*C+w*A-M*R+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*N-l*D+c*C)*U,e[1]=(i*D-n*N-s*C)*U,e[2]=(b*v-m*M+g*w)*U,e[3]=(f*M-u*v-d*w)*U,e[4]=(l*A-a*N-c*R)*U,e[5]=(t*N-i*A+s*R)*U,e[6]=(m*x-p*v-g*y)*U,e[7]=(h*v-f*x+d*y)*U,e[8]=(a*D-o*A+c*S)*U,e[9]=(n*A-t*D-s*S)*U,e[10]=(p*M-b*x+g*_)*U,e[11]=(u*x-h*M-d*_)*U,e[12]=(o*R-a*C-l*S)*U,e[13]=(t*C-n*R+i*S)*U,e[14]=(b*y-p*w-m*_)*U,e[15]=(h*w-u*y+f*_)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,b=a*h,m=a*u,g=o*u,_=l*c,y=l*h,x=l*u,w=n.x,M=n.y,v=n.z;return i[0]=(1-(b+g))*w,i[1]=(d+x)*w,i[2]=(p-y)*w,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(f+g))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(p+y)*v,i[9]=(m-_)*v,i[10]=(1-(f+b))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(i[0],i[1],i[2]).length(),o=ar.set(i[4],i[5],i[6]).length(),l=ar.set(i[8],i[9],i[10]).length();s<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Jn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,b;if(l)p=s/(a-s),b=a*s/(a-s);else if(o===Jn)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Er)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,b;if(l)p=1/(a-s),b=a/(a-s);else if(o===Jn)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===Er)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vl.prototype.isMatrix4=!0;var be=Vl,ar=new P,si=new be,c0=new P(0,0,0),h0=new P(1,1,1),as=new P,No=new P,Hn=new P,md=new be,gd=new ht,Qt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,bd=new P,or=new ht,Ni=new be,ko=new P,ha=new P,f0=new P,d0=new ht,xd=new P(1,0,0),vd=new P(0,1,0),yd=new P(0,0,1),_d={type:"added"},p0={type:"removed"},lr={type:"childadded",child:null},wh={type:"childremoved",child:null},dt=class r extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Qt,n=new ht,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new He}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ha,ko,this.up):Ni.lookAt(ko,ha,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),or.setFromRotationMatrix(Ni),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),lr.child=e,this.dispatchEvent(lr),lr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p0),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,f0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dt.DEFAULT_UP=new P(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Th(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Oe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Oe.workingColorSpace){if(e=Au(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Th(a,s,e+1/3),this.g=Th(a,s,e),this.b=Th(a,s,e-1/3)}return Oe.colorSpaceToWorking(this,i),this}setStyle(e,t=We){function n(s){s!==void 0&&parseFloat(s)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return Oe.workingToColorSpace(Mn.copy(this),e),Math.round($e(Mn.r*255,0,255))*65536+Math.round($e(Mn.g*255,0,255))*256+Math.round($e(Mn.b*255,0,255))}getHexString(e=We){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,s=Mn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=We){Oe.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==We?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Uo);let n=wa(os.h,Uo.h,t),i=wa(os.s,Uo.s,t),s=wa(os.l,Uo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ie;ie.NAMES=Hp;var Ia=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new P,ki=new P,Eh=new P,Ui=new P,cr=new P,hr=new P,Md=new P,Ah=new P,Rh=new P,Ch=new P,Ph=new et,Ih=new et,Lh=new et,Hi=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ri.subVectors(i,t),ki.subVectors(n,t),Eh.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(ki),l=ri.dot(Eh),c=ki.dot(ki),h=ki.dot(Eh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ph,s.x),a.addScaledVector(Ih,s.y),a.addScaledVector(Lh,s.z),a}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),ki.subVectors(e,t),ri.cross(ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ri.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;cr.subVectors(i,n),hr.subVectors(s,n),Ah.subVectors(e,n);let l=cr.dot(Ah),c=hr.dot(Ah);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,i);let h=cr.dot(Rh),u=hr.dot(Rh);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(cr,a);Ch.subVectors(e,s);let d=cr.dot(Ch),p=hr.dot(Ch);if(p>=0&&d<=p)return t.copy(s);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Md.subVectors(s,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Md,o);let g=1/(m+b+f);return a=b*g,o=f*g,t.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Bo.subVectors(this.max,ua),ur.subVectors(e.a,ua),fr.subVectors(e.b,ua),dr.subVectors(e.c,ua),ls.subVectors(fr,ur),cs.subVectors(dr,fr),Cs.subVectors(ur,dr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return!Dh(t,ur,fr,dr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,ur,fr,dr,Bo))?!1:(zo.crossVectors(ls,cs),t=[zo.x,zo.y,zo.z],Dh(t,ur,fr,dr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new P,new P,new P,new P,new P,new P,new P,new P],ai=new P,Oo=new gn,ur=new P,fr=new P,dr=new P,ls=new P,cs=new P,Cs=new P,ua=new P,Bo=new P,zo=new P,Ps=new P;function Dh(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ps.fromArray(r,s);let o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new P,Ho=new se,g0=0,Ke=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}};var Us=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},b0=new gn,fa=new P,Fh=new P,Ln=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):b0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(Fh)),this.expandByPoint(fa.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},x0=0,Yn=new be,Nh=new dt,pr=new P,Gn=new gn,da=new gn,hn=new P,Ve=class r extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vg(e)?La:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Gn.min,da.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,da.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(da.min),Gn.expandByPoint(da.max))}Gn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),hn.add(pr)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,f=new P,d=new se,p=new se,b=new se,m=new P,g=new P;function _(R,A,C){c[R]=c[A]=c[C]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),b.fromBufferAttribute(s,C),u.sub(h),f.sub(h),p.sub(d),b.sub(d);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[C].add(m),l[R].add(g),l[A].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){let C=y[R],D=C.start,N=C.count;for(let L=D,U=D+N;L<U;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new P,w=new P,M=new P,v=new P;function S(R){M.fromBufferAttribute(i,R),v.copy(M);let A=o[R];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),w.crossVectors(v,A);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sd(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Ai()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Rn=new P,fs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.data.array)}},kh=new P,v0=new P,y0=new He,oi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kh.subVectors(n,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y0.getNormalMatrix(e),i=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,bn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Br,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lr=class extends bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,pa=new P,gr=new P,br=new P,xr=new se,ma=new se,Gp=new be,Go=new P,ga=new P,Vo=new P,wd=new se,Uh=new se,Td=new se,Da=class extends dt{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Ve;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Os(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new fs(n,3,0,!1)),mr.setAttribute("uv",new fs(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-br.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Wo(Go.set(-.5,-.5,0),br,a,gr,i,s),Wo(ga.set(.5,-.5,0),br,a,gr,i,s),Wo(Vo.set(.5,.5,0),br,a,gr,i,s),wd.set(0,0),Uh.set(1,0),Td.set(1,1);let o=e.ray.intersectTriangle(Go,ga,Vo,!1,pa);if(o===null&&(Wo(ga.set(-.5,.5,0),br,a,gr,i,s),Uh.set(0,1),o=e.ray.intersectTriangle(Go,Vo,ga,!1,pa),o===null))return;let l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:Hi.getInterpolation(pa,Go,ga,Vo,wd,Uh,Td,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Wo(r,e,t,n,i,s){xr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(ma.x=s*xr.x-i*xr.y,ma.y=i*xr.x+s*xr.y):ma.copy(xr),r.copy(e),r.x+=ma.x,r.y+=ma.y,r.applyMatrix4(Gp)}var Bi=new P,Oh=new P,qo=new P,Xo=new P,Bs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oh.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Oh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(qo),o=Xo.dot(this.direction),l=-Xo.dot(qo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Oh).addScaledVector(qo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,x=Math.abs(l),w=Math.abs(c),M=Math.abs(h),v,S,R,A,C,D,N,L,U,B,O,J;if(x>=w&&x>=M?(R=l,D=u,U=p,J=g,l>=0?(v=c,S=h,A=f,C=d,N=b,L=m,B=_,O=y):(v=h,S=c,A=d,C=f,N=m,L=b,B=y,O=_)):w>=M?(R=c,D=f,U=b,J=_,c>=0?(v=h,S=l,A=d,C=u,N=m,L=p,B=y,O=g):(v=l,S=h,A=u,C=d,N=p,L=m,B=g,O=y)):(R=h,D=d,U=m,J=y,h>=0?(v=l,S=c,A=u,C=f,N=p,L=b,B=g,O=_):(v=c,S=l,A=f,C=u,N=b,L=p,B=_,O=g)),R===0)return null;let H=v/R,j=S/R,ee=1/R,ye=A-H*D,we=C-j*D,q=N-H*U,ne=L-j*U,de=B-H*J,Se=O-j*J,oe=de*ne-Se*q,Le=ye*Se-we*de,yt=q*we-ne*ye;if(i){if(oe<0||Le<0||yt<0)return null}else if((oe<0||Le<0||yt<0)&&(oe>0||Le>0||yt>0))return null;let Ce=oe+Le+yt;if(Ce===0)return null;let Ye=ee*(oe*D+Le*U+yt*J);return(Ce>0?Ye<0:Ye>0)?null:this.at(Ye/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=so,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ed=new be,Is=new Bs,jo=new Ln,Ad=new P,Ko=new P,Yo=new P,Jo=new P,Bh=new P,Zo=new P,Rd=new P,$o=new P,Me=class extends dt{constructor(e=new Ve,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Bh.fromBufferAttribute(u,e),a?Zo.addScaledVector(Bh,h):Zo.addScaledVector(Bh.sub(t),h))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(jo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(jo,Ad)===null||Is.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Ed.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let M=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);i=Qo(this,g,e,n,c,h,u,M,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=Qo(this,a,e,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,w=y;x<w;x+=3){let M=x,v=x+1,S=x+2;i=Qo(this,g,e,n,c,h,u,M,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=p,g=b;m<g;m+=3){let _=m,y=m+1,x=m+2;i=Qo(this,a,e,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function M0(r,e,t,n,i,s,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Ti,o),l===null)return null;$o.copy(o),$o.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:r}}function Qo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Ko),r.getVertexPosition(l,Yo),r.getVertexPosition(c,Jo);let h=M0(r,e,t,n,Ko,Yo,Jo,Rd);if(h){let u=new P;Hi.getBarycoord(Rd,Ko,Yo,Jo,u),i&&(h.uv=Hi.getInterpolatedAttribute(i,o,l,c,u,new se)),s&&(h.uv1=Hi.getInterpolatedAttribute(s,o,l,c,u,new se)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Hi.getNormal(Ko,Yo,Jo,f.normal),h.face=f,h.barycoord=u}return h}var ba=new et,Cd=new et,Pd=new et,S0=new et,Id=new be,el=new P,zh=new Ln,Ld=new be,Hh=new Bs,zs=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(i),e.ray.intersectsSphere(zh)!==!1&&(Ld.copy(i).invert(),Hh.copy(e.ray).applyMatrix4(Ld),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Cd.fromBufferAttribute(i.attributes.skinIndex,e),Pd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ba.copy(t),t.set(0,0,0,0)):(ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),ba.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Pd.getComponent(s);if(a!==0){let o=Cd.getComponent(s);Id.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(S0.copy(ba).applyMatrix4(Id),a)}}return t.isVector4&&(t.w=ba.w),t.applyMatrix4(this.bindMatrixInverse)}},Wi=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends Ut{constructor(e=null,t=1,n=1,i,s,a,o,l,c=kt,h=kt,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dd=new be,w0=new be,Hs=class r{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:w0;Dd.multiplyMatrices(o,t[s]),Dd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dr(t,e,e,Qn,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Pe("Skeleton: No bone found with UUID:",s),a=new Wi),this.bones.push(a),this.boneInverses.push(new be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},qi=class extends Ke{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new be,Fd=new be,tl=[],Nd=new gn,T0=new be,xa=new Me,va=new Ln,Xt=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Nd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),va.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,vr),Fd.multiplyMatrices(n,vr),xa.matrixWorld=Fd,xa.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(i*this.count),i,this.count,Yl,qn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new Ln,E0=new se(.5,.5),nl=new P,ds=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,a=new oi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],b=s[9],m=s[10],g=s[11],_=s[12],y=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-a,d-h,g-p,w-_).normalize(),i[1].setComponents(c+a,d+h,g+p,w+_).normalize(),i[2].setComponents(c+o,d+u,g+b,w+y).normalize(),i[3].setComponents(c-o,d-u,g-b,w-y).normalize(),n)i[4].setComponents(l,f,m,x).normalize(),i[5].setComponents(c-l,d-f,g-m,w-x).normalize();else if(i[4].setComponents(c-l,d-f,g-m,w-x).normalize(),t===Jn)i[5].setComponents(c+l,d+f,g+m,w+x).normalize();else if(t===Er)i[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=E0.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nl.x=i.normal.x>0?e.max.x:e.min.x,nl.y=i.normal.y>0?e.max.y:e.min.y,nl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kd=new be,Sl=class r{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];kd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ds),n[i].setFromProjectionMatrix(kd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ds),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var ps=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new P,Tl=new P,Ud=new be,ya=new Bs,il=new Ln,Gh=new P,Od=new P,Xi=class extends dt{constructor(e=new Ve,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)wl.fromBufferAttribute(t,i-1),Tl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wl.distanceTo(Tl);e.setAttribute("lineDistance",new De(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=s,e.ray.intersectsSphere(il)===!1)return;Ud.copy(i).invert(),ya.copy(e.ray).applyMatrix4(Ud);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=h.getX(b),_=h.getX(b+1),y=sl(this,e,ya,l,g,_,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(d),g=sl(this,e,ya,l,b,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=d,m=p-1;b<m;b+=c){let g=sl(this,e,ya,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=sl(this,e,ya,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sl(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(wl.fromBufferAttribute(o,i),Tl.fromBufferAttribute(o,s),t.distanceSqToSegment(wl,Tl,Gh,Od)>n)return;Gh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:Od.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Bd=new P,zd=new P,Fa=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Bd.fromBufferAttribute(t,i),zd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bd.distanceTo(zd);e.setAttribute("lineDistance",new De(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zn=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new be,Qh=new Bs,rl=new Ln,al=new P,Wn=class extends dt{constructor(e=new Ve,t=new Zn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;Hd.copy(i).invert(),Qh.copy(e.ray).applyMatrix4(Hd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,b=d;p<b;p++){let m=c.getX(p);al.fromBufferAttribute(u,m),Gd(al,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,b=d;p<b;p++)al.fromBufferAttribute(u,p),Gd(al,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Gd(r,e,t,n,i,s,a){let o=Qh.distanceSqToPoint(r);if(o<t){let l=new P;Qh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends Ut{constructor(e=[],t=Ys,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends Ut{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Ut{constructor(e,t,n=di,i,s,a,o=kt,l=kt,c,h=Vi,u=1){if(h!==Vi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ua=class extends ji{constructor(e,t=di,n=Ys,i,s,a=kt,o=kt,l,c=Vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},it=class r extends Ve{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2));function p(b,m,g,_,y,x,w,M,v,S,R){let A=x/v,C=w/S,D=x/2,N=w/2,L=M/2,U=v+1,B=S+1,O=0,J=0,H=new P;for(let j=0;j<B;j++){let ee=j*C-N;for(let ye=0;ye<U;ye++){let we=ye*A-D;H[b]=we*_,H[m]=ee*y,H[g]=L,c.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[g]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(ye/v),u.push(1-j/S),O+=1}}for(let j=0;j<S;j++)for(let ee=0;ee<v;ee++){let ye=f+ee+U*j,we=f+ee+U*(j+1),q=f+(ee+1)+U*(j+1),ne=f+(ee+1)+U*j;l.push(ye,we,ne),l.push(we,q,ne),J+=6}o.addGroup(d,J,R),d+=J,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ba=class r extends Ve{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class r extends Ve{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,b=[],m=n/2,g=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function _(){let x=new P,w=new P,M=0,v=(t-e)/n;for(let S=0;S<=s;S++){let R=[],A=S/s,C=A*(t-e)+e;for(let D=0;D<=i;D++){let N=D/i,L=N*l+o,U=Math.sin(L),B=Math.cos(L);w.x=C*U,w.y=-A*n+m,w.z=C*B,u.push(w.x,w.y,w.z),x.set(U,v,B).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-A),R.push(p++)}b.push(R)}for(let S=0;S<i;S++)for(let R=0;R<s;R++){let A=b[R][S],C=b[R+1][S],D=b[R+1][S+1],N=b[R][S+1];(e>0||R!==0)&&(h.push(A,C,N),M+=3),(t>0||R!==s-1)&&(h.push(C,D,N),M+=3)}c.addGroup(g,M,0),g+=M}function y(x){let w=p,M=new se,v=new P,S=0,R=x===!0?e:t,A=x===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=i;D++){let L=D/i*l+o,U=Math.cos(L),B=Math.sin(L);v.x=R*B,v.y=m*A,v.z=R*U,u.push(v.x,v.y,v.z),f.push(0,A,0),M.x=U*.5+.5,M.y=B*.5*A+.5,d.push(M.x,M.y),p++}for(let D=0;D<i;D++){let N=w+D,L=C+D;x===!0?h.push(L,L+1,N):h.push(L+1,L,N),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class r extends It{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class r extends Ve{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new P,x=new P,w=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],x),d(t[M+2],w),l(y,x,w,_)}function l(_,y,x,w){let M=w+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let R=_.clone().lerp(x,S/M),A=y.clone().lerp(x,S/M),C=M-S;for(let D=0;D<=C;D++)D===0&&S===M?v[S][D]=R:v[S][D]=R.clone().lerp(A,D/C)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(_){let y=new P;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let _=new P;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(x,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],x=a[_+2],w=a[_+4],M=Math.max(y,x,w),v=Math.min(y,x,w);M>.9&&v<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let _=new P,y=new P,x=new P,w=new P,M=new se,v=new se,S=new se;for(let R=0,A=0;R<s.length;R+=9,A+=6){_.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),x.set(s[R+6],s[R+7],s[R+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(_).add(y).add(x).divideScalar(3);let C=m(w);b(M,A+0,_,C),b(v,A+2,y,C),b(S,A+4,x,C)}}function b(_,y,x,w){w<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new se:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],a=[],o=new P,l=new be;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos($e(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends Dn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Ha{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Vd=new P,Wd=new P,Vh=new Iu,Wh=new Iu,qh=new Iu,Al=class extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Wd.subVectors(i[0],i[1]).add(i[0]),c=Wd);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Vd.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Vh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,b,m),Wh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,b,m),qh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Wh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),qh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Vh.calc(l),Wh.calc(l),qh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function A0(r,e){let t=1-r;return t*t*e}function R0(r,e){return 2*(1-r)*r*e}function C0(r,e){return r*r*e}function Ta(r,e,t,n){return A0(r,e)+R0(r,t)+C0(r,n)}function P0(r,e){let t=1-r;return t*t*t*e}function I0(r,e){let t=1-r;return 3*t*t*r*e}function L0(r,e){return 3*(1-r)*r*r*e}function D0(r,e){return r*r*r*e}function Ea(r,e,t,n,i){return P0(r,e)+I0(r,t)+L0(r,n)+D0(r,i)}var Rl=class extends Dn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ea(e,i.x,s.x,a.x,o.x),Ea(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends Dn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ea(e,i.x,s.x,a.x,o.x),Ea(e,i.y,s.y,a.y,o.y),Ea(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends Dn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Dn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Dn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ta(e,i.x,s.x,a.x),Ta(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends Dn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ta(e,i.x,s.x,a.x),Ta(e,i.y,s.y,a.y),Ta(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(qd(o,l.x,c.x,h.x,u.x),qd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},F0=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Al,CubicBezierCurve:Rl,CubicBezierCurve3:Cl,EllipseCurve:Ha,LineCurve:Pl,LineCurve3:Il,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Vs,SplineCurve:Dl});function N0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Vp(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=z0(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let f=t;f<i;f+=t){let d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ga(s,a,t,o,l,c,0),a}function Vp(r,e,t,n,i){let s;if(i===Z0(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Xd(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Xd(a/n|0,r[a],r[a+1],s);return s&&Fr(s,s.next)&&(Wa(s),s=s.next),s}function Ws(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ga(r,e,t,n,i,s,a){if(!r)return;!a&&s&&q0(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?U0(r,n,i,s):k0(r)){e.push(l.i,r.i,c.i),Wa(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=O0(Ws(r),e),Ga(r,e,t,n,i,s,2)):a===2&&B0(r,e,t,n,i,s):Ga(Ws(r),e,t,n,i,s,1);break}}}function k0(r){let e=r.prev,t=r,n=r.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&_a(i,o,s,l,a,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U0(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Pt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),b=Math.max(o,l,c),m=Math.max(h,u,f),g=eu(d,p,e,t,n),_=eu(b,m,e,t,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&_a(o,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=b&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&_a(o,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&_a(o,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=b&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&_a(o,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&qp(n,t,t.next,i)&&Va(n,i)&&Va(i,n)&&(e.push(n.i,t.i,i.i),Wa(t),Wa(t.next),t=r=i),t=t.next}while(t!==r);return Ws(t)}function B0(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K0(a,o)){let l=Xp(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Ga(a,e,t,n,i,s,0),Ga(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function z0(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=Vp(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(j0(c))}i.sort(H0);for(let s=0;s<i.length;s++)t=G0(i[s],t);return t}function H0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function G0(r,e){let t=V0(r,e);if(!t)return e;let n=Xp(t,r);return Ws(n,n.next),Ws(t,t.next)}function V0(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Fr(r,t))return t;do{if(Fr(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wp(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Va(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&W0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function W0(r,e){return Pt(r.prev,r,e.prev)<0&&Pt(e.next,r,r.next)<0}function q0(r,e,t,n){let i=r;do i.z===0&&(i.z=eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,X0(i)}function X0(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function eu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function j0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Wp(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function _a(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Wp(r,e,t,n,i,s,a,o)}function K0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Y0(r,e)&&(Va(r,e)&&Va(e,r)&&J0(r,e)&&(Pt(r.prev,r,e.prev)||Pt(r,e.prev,e))||Fr(r,e)&&Pt(r.prev,r,r.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fr(r,e){return r.x===e.x&&r.y===e.y}function qp(r,e,t,n){let i=ll(Pt(r,e,t)),s=ll(Pt(r,e,n)),a=ll(Pt(t,n,r)),o=ll(Pt(t,n,e));return!!(i!==s&&a!==o||i===0&&ol(r,t,e)||s===0&&ol(r,n,e)||a===0&&ol(t,r,n)||o===0&&ol(t,e,n))}function ol(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ll(r){return r>0?1:r<0?-1:0}function Y0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&qp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Va(r,e){return Pt(r.prev,r,r.next)<0?Pt(r,e,r.next)>=0&&Pt(r,r.prev,e)>=0:Pt(r,e,r.prev)<0||Pt(r,r.next,e)<0}function J0(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Xp(r,e){let t=tu(r.i,r.x,r.y),n=tu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xd(r,e,t,n){let i=tu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Wa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function tu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z0(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var nu=class{static triangulate(e,t,n=2){return N0(e,t,n)}},qa=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];jd(e),Kd(n,e);let a=e.length;t.forEach(jd);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Kd(n,t[l]);let o=nu.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function jd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Kd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Xa=class r extends za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var ja=class r extends za{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},en=class r extends Ve{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let x=y*u-s;p.push(x,-_,0),b.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,x=_+c*(g+1),w=_+1+c*(g+1),M=_+1+c*g;d.push(y,x,M),d.push(x,w,M)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ka=class r extends Ve{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new P,p=new se;for(let b=0;b<=i;b++){for(let m=0;m<=n;m++){let g=s+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let b=0;b<i;b++){let m=b*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,x=_+n+1,w=_+n+2,M=_+1;o.push(y,x,M),o.push(x,w,M)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mi=class r extends Ve{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,x=a+y*o,w=e*Math.cos(x),M=Math.sqrt(e*e-w*w),v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let R=S/t,A=i+R*s;u.x=-M*Math.cos(A),u.y=w,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(R+v,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],w=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&d.push(y,x,M),(g!==n-1||l<Math.PI)&&d.push(x,w,M)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ya=class r extends Ve{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new P,d=new P,p=new P;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=i;g++){let _=g/i*s;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=i;m++){let g=(i+1)*b+m-1,_=(i+1)*(b-1)+m-1,y=(i+1)*(b-1)+m,x=(i+1)*b+m;l.push(g,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ja=class r extends Ve{constructor(e=new Vs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new se,h=new P,u=[],f=[],d=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function b(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),g()}function m(y){h=e.getPointAt(y/t,h);let x=a.normals[y],w=a.binormals[y];for(let M=0;M<=i;M++){let v=M/i*Math.PI*2,S=Math.sin(v),R=-Math.cos(v);l.x=R*x.x+S*w.x,l.y=R*x.y+S*w.y,l.z=R*x.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let w=(i+1)*(y-1)+(x-1),M=(i+1)*y+(x-1),v=(i+1)*y+x,S=(i+1)*(y-1)+x;p.push(w,M,S),p.push(M,v,S)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)c.x=y/t,c.y=x/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new F0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function $s(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Yd(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Yd(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(r){let e={};for(let t=0;t<r.length;t++){let n=$s(r[t]);for(let i in n)e[i]=n[i]}return e}function Yd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function $0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Lu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}var pi={clone:$s,merge:Sn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nr=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Be{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ms=class extends bn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ie(16777215),this.specular=new ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=so,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Za=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=so,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fl=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ma(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function tb(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function nb(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:s=e,o=2*t-n;break;case $h:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:a=e,l=2*n-t;break;case $h:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),b=p*p,m=b*p,g=-f*m+2*f*b-f*p,_=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*b+.5*p,x=d*m-d*b;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+_*a[c+w]+y*a[l+w]+x*a[u+w];return s}},Ul=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Ol=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Si{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),b=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*b+a[l+m]*p;return s}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],y=u[g+1],x=e*f+p*2,w=h[x],M=h[x+1],v=sb(n,t,_,w,i);s[p]=jp(v,b,y,M,m)}return s}};function jp(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function ib(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function sb(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=jp(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=ib(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ma(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break;case Yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ma(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ma(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Wg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ul,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[f+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ma(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function $d(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ns;var Ki=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Fs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};$a.prototype.ValueTypeName="color";var ci=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};ci.prototype.ValueTypeName="number";var zl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)ht.slerpFlat(s,0,a,c-o,a,c,l);return s}},hi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};wi.prototype.ValueTypeName="vector";var qs=class{constructor(e="",t=-1,n=[],i=Rp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ab(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=tb(l);l=Jd(l,1,h),c=Jd(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ci(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function rb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ci;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return $a;case"quaternion":return hi;case"bool":case"boolean":return Ki;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function ab(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rb(r.type);if(r.times===void 0){let n=[],i=[];nb(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Ma(r.settings)&&(t.settings={inTangents:us(r.settings.inTangents,Float32Array),outTangents:us(r.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Qd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Qd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Qd(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kr=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new kr,Nn=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},gs=class extends Nn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=zi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,b=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:y,value:x})=>{if(y)g.close();else{b+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let M=0,v=h.length;M<v;M++){let S=h[M];S.onProgress&&S.onProgress(w)}g.enqueue(x),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let h=zi[e];delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=new WeakMap,Hl=class extends Nn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=yr.get(a);u===void 0&&(u=[],yr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ar("img");function l(){h(),t&&t(this);let u=yr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}yr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),yi.remove(`image:${e}`);let f=yr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}yr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ji=class extends Nn{constructor(e){super(e)}load(e,t,n,i){let s=new Ut,a=new Hl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},bs=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new be,ep=new P,tp=new P,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new P,hl=new ht,vi=new P,eo=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cl,hl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new P,np=new se,ip=new se,Nt=class extends eo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends Ur{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ui=class extends bs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends Ur{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends bs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends eo{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},au=class extends Ur{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},to=class extends bs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jh=new WeakMap,no=class extends Nn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{jh.has(a)===!0?(i&&i(jh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),jh.set(l,c),yi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=-90,Mr=1,vs=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(_r,Mr,e,t);i.layers=this.layers,this.add(i);let s=new Nt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let a=new Nt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Nt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let l=new Nt(_r,Mr,e,t);l.layers=this.layers,this.add(l);let c=new Nt(_r,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},io=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ob.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ob(){this._document.hidden===!1&&this.reset()}var Du="\\[\\]\\.:\\/",lb=new RegExp("["+Du+"]","g"),Fu="[^"+Du+"]",cb="[^"+Du.replace("\\.","")+"]",hb=/((?:WC+[\/:])*)/.source.replace("WC",Fu),ub=/(WCOD+)?/.source.replace("WCOD",cb),fb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),pb=new RegExp("^"+hb+ub+fb+db+"$"),mb=["material","materials","bones","map"],ou=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lb,"")}static parseTrackName(e){let t=pb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);mb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=ou;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vS=new Float32Array(1);var zu=class zu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};zu.prototype.isMatrix2=!0;var lu=zu;function Nu(r,e,t,n){let i=gb(n);switch(t){case vu:return r*e;case Yl:return r*e/i.components*i.byteLength;case Jl:return r*e/i.components*i.byteLength;case ys:return r*e*2/i.components*i.byteLength;case Zl:return r*e*2/i.components*i.byteLength;case yu:return r*e*3/i.components*i.byteLength;case Qn:return r*e*4/i.components*i.byteLength;case $l:return r*e*4/i.components*i.byteLength;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(r,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(r,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case rc:case go:case lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Tc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(r/4)*Math.ceil(e/4)*8;case bo:case Rc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gb(r){switch(r){case kn:case mu:return{byteLength:1,components:1};case Vr:case gu:case Bt:return{byteLength:2,components:1};case jl:case Kl:return{byteLength:2,components:4};case di:case Xl:case qn:return{byteLength:4,components:1};case bu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function xb(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],b=u[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let b=u[d];r.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var vb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yb=`#ifdef USE_ALPHAHASH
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
#endif`,_b=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tb=`#ifdef USE_AOMAP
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
#endif`,Eb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ab=`#ifdef USE_BATCHING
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
#endif`,Rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lb=`#ifdef USE_IRIDESCENCE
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
#endif`,Db=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gb=`#define PI 3.141592653589793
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
} // validated`,Vb=`vec3 transformedNormal = objectNormal;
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
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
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
#endif`,gx=`uniform sampler2D dfgLUT;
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
}`,bx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Fv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Wv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:vb,alphahash_pars_fragment:yb,alphamap_fragment:_b,alphamap_pars_fragment:Mb,alphatest_fragment:Sb,alphatest_pars_fragment:wb,aomap_fragment:Tb,aomap_pars_fragment:Eb,batching_pars_vertex:Ab,batching_vertex:Rb,begin_vertex:Cb,beginnormal_vertex:Pb,bsdfs:Ib,iridescence_fragment:Lb,bumpmap_pars_fragment:Db,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Nb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Ub,color_fragment:Ob,color_pars_fragment:Bb,color_pars_vertex:zb,color_vertex:Hb,common:Gb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:Wb,displacementmap_vertex:qb,emissivemap_fragment:Xb,emissivemap_pars_fragment:jb,colorspace_fragment:Kb,colorspace_pars_fragment:Yb,envmap_fragment:Jb,envmap_common_pars_fragment:Zb,envmap_pars_fragment:$b,envmap_pars_vertex:Qb,envmap_physical_pars_fragment:hx,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ax,lights_lambert_fragment:ox,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:fx,lights_phong_fragment:dx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:bx,lights_fragment_maps:xx,lights_fragment_end:vx,lightprobes_pars_fragment:yx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:wx,map_fragment:Tx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Px,morphinstance_vertex:Ix,morphcolor_vertex:Lx,morphnormal_vertex:Dx,morphtarget_pars_vertex:Fx,morphtarget_vertex:Nx,normal_fragment_begin:kx,normal_fragment_maps:Ux,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:zx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:qx,opaque_fragment:Xx,packing:jx,premultiplied_alpha_fragment:Kx,project_vertex:Yx,dithering_fragment:Jx,dithering_pars_fragment:Zx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:tv,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:av,skinnormal_vertex:ov,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:fv,transmission_pars_fragment:dv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:bv,background_vert:xv,background_frag:vv,backgroundCube_vert:yv,backgroundCube_frag:_v,cube_vert:Mv,cube_frag:Sv,depth_vert:wv,depth_frag:Tv,distance_vert:Ev,distance_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Pv,linedashed_frag:Iv,meshbasic_vert:Lv,meshbasic_frag:Dv,meshlambert_vert:Fv,meshlambert_frag:Nv,meshmatcap_vert:kv,meshmatcap_frag:Uv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:Gv,meshphysical_frag:Vv,meshtoon_vert:Wv,meshtoon_frag:qv,points_vert:Xv,points_frag:jv,shadow_vert:Kv,shadow_frag:Yv,sprite_vert:Jv,sprite_frag:Zv},ve={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ci={basic:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Sn([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Sn([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Sn([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Sn([ve.common,ve.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Sn([ve.lights,ve.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ci.physical={uniforms:Sn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Pc={r:0,b:0,g:0},$v=new be,bm=new He;bm.set(-1,0,0,0,1,0,0,0,1);function Qv(r,e,t,n,i,s){let a=new ie(0),o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let x=_.backgroundBlurriness>0;y=e.get(y,x)}return y}function p(_){let y=!1,x=d(_);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(_,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new Me(new it(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:$s(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=Oe.getTransfer(x.colorSpace)!==ct,(h!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new en(2,2),new gt({name:"BackgroundMaterial",uniforms:$s(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Pc,Lu(r)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:b,dispose:g}}function ey(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(C,D,N,L,U){let B=!1,O=u(C,L,N,D);s!==O&&(s=O,c(s.object)),B=d(C,L,N,U),B&&p(C,L,N,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(C,D,N,L),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function u(C,D,N,L){let U=L.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let O=C.isInstancedMesh===!0?C.id:0,J=B[O];J===void 0&&(J={},B[O]=J);let H=J[N.id];H===void 0&&(H={},J[N.id]=H);let j=H[U];return j===void 0&&(j=f(l()),H[U]=j),j}function f(C){let D=[],N=[],L=[];for(let U=0;U<t;U++)D[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,D,N,L){let U=s.attributes,B=D.attributes,O=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let ee=U[H],ye=B[H];if(ye===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ye=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ye=C.instanceColor)),ee===void 0||ee.attribute!==ye||ye&&ee.data!==ye.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function p(C,D,N,L){let U={},B=D.attributes,O=0,J=N.getAttributes();for(let H in J)if(J[H].location>=0){let ee=B[H];ee===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor));let ye={};ye.attribute=ee,ee&&ee.data&&(ye.data=ee.data),U[H]=ye,O++}s.attributes=U,s.attributesNum=O,s.index=L}function b(){let C=s.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){let N=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;N[C]=1,L[C]===0&&(r.enableVertexAttribArray(C),L[C]=1),U[C]!==D&&(r.vertexAttribDivisor(C,D),U[C]=D)}function _(){let C=s.newAttributes,D=s.enabledAttributes;for(let N=0,L=D.length;N<L;N++)D[N]!==C[N]&&(r.disableVertexAttribArray(N),D[N]=0)}function y(C,D,N,L,U,B,O){O===!0?r.vertexAttribIPointer(C,D,N,U,B):r.vertexAttribPointer(C,D,N,L,U,B)}function x(C,D,N,L){b();let U=L.attributes,B=N.getAttributes(),O=D.defaultAttributeValues;for(let J in B){let H=B[J];if(H.location>=0){let j=U[J];if(j===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ee=j.normalized,ye=j.itemSize,we=e.get(j);if(we===void 0)continue;let q=we.buffer,ne=we.type,de=we.bytesPerElement,Se=ne===r.INT||ne===r.UNSIGNED_INT||j.gpuType===Xl;if(j.isInterleavedBufferAttribute){let oe=j.data,Le=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,yt=j.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ce=0;Ce<H.locationSize;Ce++)g(H.location+Ce,oe.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)m(H.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,q);for(let Ce=0;Ce<H.locationSize;Ce++)y(H.location+Ce,ye/H.locationSize,ne,ee,Le*de,(yt+ye/H.locationSize*Ce)*de,Se)}else{if(j.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)g(H.location+oe,j.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe);r.bindBuffer(r.ARRAY_BUFFER,q);for(let oe=0;oe<H.locationSize;oe++)y(H.location+oe,ye/H.locationSize,ne,ee,ye*de,ye/H.locationSize*oe*de,Se)}}else if(O!==void 0){let ee=O[J];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(H.location,ee);break;case 3:r.vertexAttrib3fv(H.location,ee);break;case 4:r.vertexAttrib4fv(H.location,ee);break;default:r.vertexAttrib1fv(H.location,ee)}}}}_()}function w(){R();for(let C in n){let D=n[C];for(let N in D){let L=D[N];for(let U in L){let B=L[U];for(let O in B)h(B[O].object),delete B[O];delete L[U]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let N in D){let L=D[N];for(let U in L){let B=L[U];for(let O in B)h(B[O].object),delete B[O];delete L[U]}}delete n[C.id]}function v(C){for(let D in n){let N=n[D];for(let L in N){let U=N[L];if(U[C.id]===void 0)continue;let B=U[C.id];for(let O in B)h(B[O].object),delete B[O];delete U[C.id]}}}function S(C){for(let D in n){let N=n[D],L=C.isInstancedMesh===!0?C.id:0,U=N[L];if(U!==void 0){for(let B in U){let O=U[B];for(let J in O)h(O[J].object),delete O[J];delete U[B]}delete N[L],Object.keys(N).length===0&&delete n[D]}}}function R(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function ty(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ny(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Qn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==qn&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:M}}function iy(r){let e=this,t=null,n=0,i=!1,s=!1,a=new oi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,y=_*4,x=g.clippingState||null;l.value=x,x=h(p,f,y,d);for(let w=0;w!==y;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=d+b*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=d;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Qs=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ka(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qi});s.uniforms.tEquirect.value=t;let a=new Me(i,s),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=$t),new vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Yp=256,sy=3,ry=20,xm=256,vm=16,ay=3,oy=new P,ly=new ie,jr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Me(new it(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=oy}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(ly));let m=new vs(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yp,Ru(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===zr?this._setSize(e.image.length===0?Yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jp(e,!1,!1),n=Math.log2(e)-sy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cy(),this._integrationMaterial=hy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vm);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-ay)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uy());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function Jp(r,e,t){return new Qs(r,{minFilter:$n,generateMipmaps:e,type:Bt,colorSpace:Pn,depthBuffer:t})}function _o(r,e,t){return new gt({name:r,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:jt,blending:Qi,depthTest:!1,depthWrite:!1})}function cy(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function hy(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function uy(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ry}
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
	`)}function Zp(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fy(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Hr||d===Wl)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new Qs(p.height);return b.fromEquirectangularTexture(r,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Hr||d===Wl,b=d===Ys||d===zr;if(p||b){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new jr(r)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||b&&_&&l(_)?(n===null&&(n=new jr(r)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Hr?f.mapping=Ys:d===Wl&&(f.mapping=zr),f}function l(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function dy(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("WebGLRenderer: "+n+" extension not supported."),i}}}function py(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let b=s.get(p);b&&(e.remove(b),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],r.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=b!==null?b.array.length:m.array.length/3-1,y=m.count>=65535?La:Us,x=new y(Math.ceil(_/3)*6,1),w=x.array;if(b!==null){let v=b.array;g=b.version;for(let S=0,R=0;S<_;S+=3){let A=v[S+0],C=v[S+1],D=v[S+2];w[R++]=A,w[R++]=C,w[R++]=C,w[R++]=D,w[R++]=D,w[R++]=A}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let R=v+0,A=v+1,C=v+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=C,w[S++]=C,w[S++]=R}}x.version=g;let M=s.get(p);M&&e.remove(M),s.set(p,x)}function f(p){let b=s.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in i){let b=i[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function my(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function by(r,e,t){let n=new WeakMap,i=new et;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*w*4*u),v=new Ca(M,x,w,u);v.type=qn,v.needsUpdate=!0;let S=y*4;for(let A=0;A<u;A++){let C=m[A],D=g[A],N=_[A],L=x*w*4*A;for(let U=0;U<C.count;U++){let B=U*S;d===!0&&(i.fromBufferAttribute(C,U),M[L+B+0]=i.x,M[L+B+1]=i.y,M[L+B+2]=i.z,M[L+B+3]=0),p===!0&&(i.fromBufferAttribute(D,U),M[L+B+4]=i.x,M[L+B+5]=i.y,M[L+B+6]=i.z,M[L+B+7]=0),b===!0&&(i.fromBufferAttribute(N,U),M[L+B+8]=i.x,M[L+B+9]=i.y,M[L+B+10]=i.z,M[L+B+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new se(x,w)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function xy(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vy={[ro]:"LINEAR_TONE_MAPPING",[ao]:"REINHARD_TONE_MAPPING",[oo]:"CINEON_TONE_MAPPING",[Ks]:"ACES_FILMIC_TONE_MAPPING",[co]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[lo]:"CUSTOM_TONE_MAPPING"};function yy(r,e,t,n,i,s){let a=new Ot(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let u=new Nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,u),d=new Zi(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,_=null,y=[],x=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),l!==null&&l.setSize(w,M);for(let v=0;v<y.length;v++){let S=y[v];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;let M=a.width,v=a.height;y.length>0&&o===null&&(o=new Ot(M,v,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(M,v,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ji(M,v),s===!0&&(c.format=es,c.type=Zs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){let A=y[R];A.setSize&&A.setSize(M,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,M){if(m||w.toneMapping===Ei&&y.length===0)return!1;if(_=M,M!==null){let v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return x},this.end=function(w,M){w.toneMapping=g,m=!0;let v=a,S=o;for(let R=0;R<y.length;R++){let A=y[R];A.enabled!==!1&&(A.render(w,S,v,M),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==w.outputColorSpace||b!==w.toneMapping){p=w.outputColorSpace,b=w.toneMapping,u.defines={},Oe.getTransfer(p)===ct&&(u.defines.SRGB_TRANSFER="");let R=vy[b];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ym=new Ut,_m=new ji(1,1),Mm=new Ua(1),Sm=new Ca,wm=new Ml,Tm=new ka,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Kr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Qp[i];if(s===void 0&&(s=new Float32Array(i),Qp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function nn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function sn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Dc(r,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function _y(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function My(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2fv(this.addr,e),sn(t,e)}}function Sy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;r.uniform3fv(this.addr,e),sn(t,e)}}function wy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4fv(this.addr,e),sn(t,e)}}function Ty(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;im.set(n),r.uniformMatrix2fv(this.addr,!1,im),sn(t,n)}}function Ey(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;nm.set(n),r.uniformMatrix3fv(this.addr,!1,nm),sn(t,n)}}function Ay(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;tm.set(n),r.uniformMatrix4fv(this.addr,!1,tm),sn(t,n)}}function Ry(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Cy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2iv(this.addr,e),sn(t,e)}}function Py(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;r.uniform3iv(this.addr,e),sn(t,e)}}function Iy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4iv(this.addr,e),sn(t,e)}}function Ly(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;r.uniform2uiv(this.addr,e),sn(t,e)}}function Fy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;r.uniform3uiv(this.addr,e),sn(t,e)}}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;r.uniform4uiv(this.addr,e),sn(t,e)}}function Fc(r){return r.version===0&&(r.compareFunction=wu,r.needsUpdate=!0),r}function ky(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Fc(_m):s=ym,t.setTexture2D(e||s,i)}function Uy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||wm,i)}function Oy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Fc(Mm):s=Tm,t.setTextureCube(e||s,i)}function By(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sm,i)}function zy(r){switch(r){case 5126:return _y;case 35664:return My;case 35665:return Sy;case 35666:return wy;case 35674:return Ty;case 35675:return Ey;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Fy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}function Hy(r,e){r.uniform1fv(this.addr,e)}function Gy(r,e){let t=Kr(e,this.size,2);r.uniform2fv(this.addr,t)}function Vy(r,e){let t=Kr(e,this.size,3);r.uniform3fv(this.addr,t)}function Wy(r,e){let t=Kr(e,this.size,4);r.uniform4fv(this.addr,t)}function qy(r,e){let t=Kr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Xy(r,e){let t=Kr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jy(r,e){let t=Kr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ky(r,e){r.uniform1iv(this.addr,e)}function Yy(r,e){r.uniform2iv(this.addr,e)}function Jy(r,e){r.uniform3iv(this.addr,e)}function Zy(r,e){r.uniform4iv(this.addr,e)}function $y(r,e){r.uniform1uiv(this.addr,e)}function Qy(r,e){r.uniform2uiv(this.addr,e)}function e_(r,e){r.uniform3uiv(this.addr,e)}function t_(r,e){r.uniform4uiv(this.addr,e)}function n_(r,e,t){let n=this.cache,i=e.length,s=Dc(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Fc(_m):a=ym;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function i_(r,e,t){let n=this.cache,i=e.length,s=Dc(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||wm,s[a])}function s_(r,e,t){let n=this.cache,i=e.length,s=Dc(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Fc(Mm):a=Tm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function r_(r,e,t){let n=this.cache,i=e.length,s=Dc(t,i);nn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Sm,s[a])}function a_(r){switch(r){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return qy;case 35675:return Xy;case 35676:return jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Yy;case 35668:case 35672:return Jy;case 35669:case 35673:return Zy;case 5125:return $y;case 36294:return Qy;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zy(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function sm(r,e){r.seq.push(e),r.map[e.id]=e}function o_(r,e,t){let n=r.name,i=n.length;for(Hu.lastIndex=0;;){let s=Hu.exec(n),a=Hu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){sm(t,c===void 0?new Vu(o,r,e):new Wu(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new qu(o),sm(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o_(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function rm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var l_=37297,c_=0;function h_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var am=new He;function u_(r){Oe._getMatrix(am,Oe.workingColorSpace,r);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(Oe.getTransfer(r)){case Aa:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function om(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+h_(r.getShaderSource(e),o)}else return s}function f_(r,e){let t=u_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[ro]:"Linear",[ao]:"Reinhard",[oo]:"Cineon",[Ks]:"ACESFilmic",[co]:"AgX",[ho]:"Neutral",[lo]:"Custom"};function p_(r,e){let t=d_[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new P;function m_(){Oe.getLuminanceCoefficients(Ic);let r=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function b_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function yo(r){return r!==""}function lm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(r){return r.replace(v_,y_)}function y_(r,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(r){return r.replace(__,M_)}function M_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function um(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S_={[Xs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function w_(r){return S_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[zr]:"ENVMAP_MODE_REFRACTION"};function E_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A_={[so]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function R_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":A_[r.combine]||"ENVMAP_BLENDING_NONE"}function C_(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=w_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(t),u=R_(t),f=g_(t),d=b_(s),p=i.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(b=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ei?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Xu(a),a=lm(a,t),a=cm(a,t),o=Xu(o),o=lm(o,t),o=cm(o,t),a=hm(a),o=hm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+b+a,y=g+m+o,x=rm(i,i.VERTEX_SHADER,_),w=rm(i,i.FRAGMENT_SHADER,y);i.attachShader(p,x),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(A){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(x)||"",N=i.getShaderInfoLog(w)||"",L=C.trim(),U=D.trim(),B=N.trim(),O=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,x,w);else{let H=om(i,x,"vertex"),j=om(i,w,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+H+`
`+j)}else L!==""?Pe("WebGLProgram: Program Info Log:",L):(U===""||B==="")&&(J=!1);J&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:U,prefix:b},fragmentShader:{log:B,prefix:m}})}i.deleteShader(x),i.deleteShader(w),v=new Xr(i,p),S=x_(i,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,l_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}var P_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(r){return r===ys||r===go||r===bo}function L_(r,e,t,n,i,s){let a=new Pa,o=new ju,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,R,A,C,D){let N=A.fog,L=C.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,B),J=f[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=j!==void 0?j.length:0,ye=0;L.morphAttributes.position!==void 0&&(ye=1),L.morphAttributes.normal!==void 0&&(ye=2),L.morphAttributes.color!==void 0&&(ye=3);let we,q,ne,de;if(J){let xe=Ci[J];we=xe.vertexShader,q=xe.fragmentShader}else{we=v.vertexShader,q=v.fragmentShader;let xe=o.getVertexShaderStage(v),mt=o.getFragmentShaderStage(v);o.update(v,xe,mt),ne=xe.id,de=mt.id}let Se=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),Le=C.isInstancedMesh===!0,yt=C.isBatchedMesh===!0,Ce=!!v.map,Ye=!!v.matcap,rt=!!O,Xe=rt&&O.isPMREMTexture===!0,Vt=!!v.aoMap,Dt=!!v.lightMap,xn=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,dn=!!v.displacementMap,Ft=!!v.emissiveMap,Tn=!!v.metalnessMap,pn=!!v.roughnessMap,En=v.anisotropy>0,z=v.clearcoat>0,Zt=v.diffuseRoughness>0,pt=v.dispersion>0,St=v.retroreflectivity>0,pe=v.iridescence>0,At=v.sheen>0,Fe=v.transmission>0,Ue=En&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,T=z&&!!v.clearcoatNormalMap,G=z&&!!v.clearcoatRoughnessMap,te=Zt&&!!v.diffuseRoughnessMap,$=pe&&!!v.iridescenceMap,le=pe&&!!v.iridescenceThicknessMap,me=At&&!!v.sheenColorMap,Y=At&&!!v.sheenRoughnessMap,Z=!!v.specularMap,he=!!v.specularColorMap,F=!!v.specularIntensityMap,Q=Fe&&!!v.transmissionMap,K=Fe&&!!v.thicknessMap,ue=!!v.gradientMap,ae=!!v.alphaMap,ce=v.alphaTest>0,Ie=!!v.alphaHash,Je=!!v.extensions,re=Ei;v.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(re=r.toneMapping);let Ne=Xe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,je={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:q,defines:v.defines,customVertexShaderID:ne,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:yt,batchingColor:yt&&C._colorsTexture!==null,instancing:Le,instancingColor:Le&&C.instanceColor!==null,instancingMorph:Le&&C.morphTexture!==null,outputColorSpace:Se===null?r.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:Ye,envMap:rt,envMapMode:rt&&O.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ne.length-1:null,envMapSize:Xe?Ne[0].width:null,aoMap:Vt,lightMap:Dt,bumpMap:xn,normalMap:Et,displacementMap:dn,emissiveMap:Ft,normalMapObjectSpace:Et&&v.normalMapType===Pp,normalMapTangentSpace:Et&&v.normalMapType===qr,packedNormalMap:Et&&v.normalMapType===qr&&I_(v.normalMap.format),metalnessMap:Tn,roughnessMap:pn,anisotropy:En,anisotropyMap:Ue,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Zt,diffuseRoughnessMap:te,dispersion:pt,retroreflection:St,iridescence:pe,iridescenceMap:$,iridescenceThicknessMap:le,sheen:At,sheenColorMap:me,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:he,specularIntensityMap:F,transmission:Fe,transmissionMap:Q,thicknessMap:K,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Br&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ie,combine:v.combine,mapUv:Ce&&d(v.map.channel),aoMapUv:Vt&&d(v.aoMap.channel),lightMapUv:Dt&&d(v.lightMap.channel),bumpMapUv:xn&&d(v.bumpMap.channel),normalMapUv:Et&&d(v.normalMap.channel),displacementMapUv:dn&&d(v.displacementMap.channel),emissiveMapUv:Ft&&d(v.emissiveMap.channel),metalnessMapUv:Tn&&d(v.metalnessMap.channel),roughnessMapUv:pn&&d(v.roughnessMap.channel),anisotropyMapUv:Ue&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:he&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:ae&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||En),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ce||ae),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:re,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&Oe.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kt,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],R;if(S){let A=Ci[S];R=pi.clone(A.uniforms)}else R=v.uniforms;return R}function y(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new C_(r,S,v,i),c.push(R),h.set(S,R)),R}function x(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:M}}function D_(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function F_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function fm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,b,m,g){let _=r[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:g},r[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,b,m,g,_){_.reversedDepth===!0&&(m=-m);let y=o(f,d,p,b,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function c(f,d,p,b,m,g){let _=o(f,d,p,b,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||F_),n.length>1&&n.sort(d||fm),i.length>1&&i.sort(d||fm)}function u(){for(let f=e,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function N_(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new dm,r.set(n,[a])):i>=s.length?(a=new dm,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function k_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ie};break;case"SpotLight":t={position:new P,direction:new P,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function U_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var O_=0;function B_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function z_(r){let e=new k_,t=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,s=new be,a=new be;function o(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,b=0,m=0,g=0,_=0,y=0,x=0,w=0,M=0,v=0,S=0,R=0,A=0;c.sort(B_);for(let D=0,N=c.length;D<N;D++){let L=c[D],U=L.color,B=L.intensity,O=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ys?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],B);A++}else if(L.isSunLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ee=t.get(L);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=J;let ye=j.getViewportCount();for(let we=0;we<ye;we++)n.sunShadowMatrix[b+we]=j.getMatrix(we),n.sunShadowCascade[b+we]=j._cascadeData[we];b+=ye,p++}n.sun[d]=H,d++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ee=t.get(L);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=H,m++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(U).multiplyScalar(B),H.distance=O,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[_]=H;let j=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,j.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=j.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=J,v++}_++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(U).multiplyScalar(B),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=H,y++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let j=L.shadow,ee=t.get(L);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(B),H.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[x]=H,x++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==y||C.hemiLength!==x||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=y,C.hemiLength=x,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=A,n.version=O_++)}function l(c,h){let u=0,f=0,d=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let x=c[_];if(x.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),f++}else if(x.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function pm(r){let e=new z_(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H_(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new pm(r),e.set(i,[o])):s>=a.length?(o=new pm(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,W_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],q_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],mm=new be,vo=new P,Gu=new P;function X_(r,e,t){let n=new ds,i=new se,s=new se,a=new et,o=new Fl,l=new Nl,c={},h=t.maxTextureSize,u={[Ti]:jt,[jt]:Ti,[Kt]:Kt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:G_,fragmentShader:V_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Me(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===ap&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=M.length;L<U;L++){let B=M[L],O=B.shadow;if(O===void 0){Pe("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let J=O.getFrameExtents();i.multiply(J),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,O.mapSize.y=s.y));let H=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Or){if(B.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ot(i.x,i.y,{format:ys,type:Bt,minFilter:$t,magFilter:$t,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new ji(i.x,i.y,qn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Vi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=kt,O.map.depthTexture.magFilter=kt}else B.isPointLight?(O.map=new Qs(i.x),O.map.depthTexture=new Ua(i.x,di)):(O.map=new Ot(i.x,i.y),O.map.depthTexture=new ji(i.x,i.y,di)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Vi,this.type===Xs?(O.map.depthTexture.compareFunction=H?Su:Mu,O.map.depthTexture.minFilter=$t,O.map.depthTexture.magFilter=$t):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=kt,O.map.depthTexture.magFilter=kt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,S);let ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ye=0;ye<j;ye++){let we=O.getCamera(ye);if(B.isPointLight){let q=O.camera,ne=O.matrix,de=B.distance||q.far;de!==q.far&&(q.far=de,q.updateProjectionMatrix()),vo.setFromMatrixPosition(B.matrixWorld),q.position.copy(vo),Gu.copy(q.position),Gu.add(W_[ye]),q.up.copy(q_[ye]),q.lookAt(Gu),q.updateMatrixWorld(),ne.makeTranslation(-vo.x,-vo.y,-vo.z),mm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(mm,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,ye),r.clear();else{ye===0&&(r.setRenderTarget(O.map),r.clear());let q=O.getViewport(ye);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),D.viewport(a)}n=O.getFrustum(ye),x(v,S,we,B,ee,this.type)}O.isPointLightShadow!==!0&&this.type===Or&&_(O,S),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(R,A,C)};function _(M,v){let S=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ot(i.x,i.y,{format:ys,type:Bt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,S,d,b,null)}function y(M,v,S,R){let A=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=A.uuid,N=v.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let U=L[N];U===void 0&&(U=A.clone(),L[N]=U,v.addEventListener("dispose",w)),A=U}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Or?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=r.properties.get(A);D.light=S}return A}function x(M,v,S,R,A,C){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Or)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),U=M.material;if(Array.isArray(U)){let B=L.groups;for(let O=0,J=B.length;O<J;O++){let H=B[O],j=U[H.materialIndex];if(j&&j.visible){let ee=y(M,j,R,C);M.onBeforeShadow(r,M,v,S,L,ee,H),r.renderBufferDirect(S,null,L,ee,M,H),M.onAfterShadow(r,M,v,S,L,ee,H)}}}else if(U.visible){let B=y(M,U,R,C);M.onBeforeShadow(r,M,v,S,L,B,null),r.renderBufferDirect(S,null,L,B,M,null),M.onAfterShadow(r,M,v,S,L,B,null)}}let N=M.children;for(let L=0,U=N.length;L<U;L++)x(N[L],v,S,R,A,C)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function j_(r,e){function t(){let F=!1,Q=new et,K=null,ue=new et(0,0,0,0);return{setMask:function(ae){K!==ae&&!F&&(r.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){F=ae},setClear:function(ae,ce,Ie,Je,re){re===!0&&(ae*=Je,ce*=Je,Ie*=Je),Q.set(ae,ce,Ie,Je),ue.equals(Q)===!1&&(r.clearColor(ae,ce,Ie,Je),ue.copy(Q))},reset:function(){F=!1,K=null,ue.set(-1,0,0,0)}}}function n(){let F=!1,Q=!1,K=null,ue=null,ae=null;return{setReversed:function(ce){if(Q!==ce){let Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;let Je=ae;ae=null,this.setClear(Je)}},getReversed:function(){return Q},setTest:function(ce){ce?oe(r.DEPTH_TEST):Le(r.DEPTH_TEST)},setMask:function(ce){K!==ce&&!F&&(r.depthMask(ce),K=ce)},setFunc:function(ce){if(Q&&(ce=zp[ce]),ue!==ce){switch(ce){case dl:r.depthFunc(r.NEVER);break;case pl:r.depthFunc(r.ALWAYS);break;case ml:r.depthFunc(r.LESS);break;case wr:r.depthFunc(r.LEQUAL);break;case gl:r.depthFunc(r.EQUAL);break;case bl:r.depthFunc(r.GEQUAL);break;case xl:r.depthFunc(r.GREATER);break;case vl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ue=ce}},setLocked:function(ce){F=ce},setClear:function(ce){ae!==ce&&(ae=ce,Q&&(ce=1-ce),r.clearDepth(ce))},reset:function(){F=!1,K=null,ue=null,ae=null,Q=!1}}}function i(){let F=!1,Q=null,K=null,ue=null,ae=null,ce=null,Ie=null,Je=null,re=null;return{setTest:function(Ne){F||(Ne?oe(r.STENCIL_TEST):Le(r.STENCIL_TEST))},setMask:function(Ne){Q!==Ne&&!F&&(r.stencilMask(Ne),Q=Ne)},setFunc:function(Ne,je,xe){(K!==Ne||ue!==je||ae!==xe)&&(r.stencilFunc(Ne,je,xe),K=Ne,ue=je,ae=xe)},setOp:function(Ne,je,xe){(ce!==Ne||Ie!==je||Je!==xe)&&(r.stencilOp(Ne,je,xe),ce=Ne,Ie=je,Je=xe)},setLocked:function(Ne){F=Ne},setClear:function(Ne){re!==Ne&&(r.clearStencil(Ne),re=Ne)},reset:function(){F=!1,Q=null,K=null,ue=null,ae=null,ce=null,Ie=null,Je=null,re=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,y=null,x=null,w=null,M=null,v=null,S=new ie(0,0,0),R=0,A=!1,C=null,D=null,N=null,L=null,U=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=J>=2);let j=null,ee={},ye=r.getParameter(r.SCISSOR_BOX),we=r.getParameter(r.VIEWPORT),q=new et().fromArray(ye),ne=new et().fromArray(we);function de(F,Q,K,ue){let ae=new Uint8Array(4),ce=r.createTexture();r.bindTexture(F,ce),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ie=0;Ie<K;Ie++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,ue,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(Q+Ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return ce}let Se={};Se[r.TEXTURE_2D]=de(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=de(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=de(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=de(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(r.DEPTH_TEST),a.setFunc(wr),xn(!1),Et(cu),oe(r.CULL_FACE),Vt(Qi);function oe(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Le(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function yt(F,Q){return f[F]!==Q?(r.bindFramebuffer(F,Q),f[F]=Q,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=Q),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ce(F,Q){let K=p,ue=!1;if(F){K=d.get(Q),K===void 0&&(K=[],d.set(Q,K));let ae=F.textures;if(K.length!==ae.length||K[0]!==r.COLOR_ATTACHMENT0){for(let ce=0,Ie=ae.length;ce<Ie;ce++)K[ce]=r.COLOR_ATTACHMENT0+ce;K.length=ae.length,ue=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,ue=!0);ue&&r.drawBuffers(K)}function Ye(F){return b!==F?(r.useProgram(F),b=F,!0):!1}let rt={[js]:r.FUNC_ADD,[lp]:r.FUNC_SUBTRACT,[cp]:r.FUNC_REVERSE_SUBTRACT};rt[hp]=r.MIN,rt[up]=r.MAX;let Xe={[fp]:r.ZERO,[dp]:r.ONE,[pp]:r.SRC_COLOR,[fu]:r.SRC_ALPHA,[yp]:r.SRC_ALPHA_SATURATE,[xp]:r.DST_COLOR,[gp]:r.DST_ALPHA,[mp]:r.ONE_MINUS_SRC_COLOR,[du]:r.ONE_MINUS_SRC_ALPHA,[vp]:r.ONE_MINUS_DST_COLOR,[bp]:r.ONE_MINUS_DST_ALPHA,[_p]:r.CONSTANT_COLOR,[Mp]:r.ONE_MINUS_CONSTANT_COLOR,[Sp]:r.CONSTANT_ALPHA,[wp]:r.ONE_MINUS_CONSTANT_ALPHA};function Vt(F,Q,K,ue,ae,ce,Ie,Je,re,Ne){if(F===Qi){m===!0&&(Le(r.BLEND),m=!1);return}if(m===!1&&(oe(r.BLEND),m=!0),F!==op){if(F!==g||Ne!==A){if((_!==js||w!==js)&&(r.blendEquation(r.FUNC_ADD),_=js,w=js),Ne)switch(F){case Br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tn:r.blendFunc(r.ONE,r.ONE);break;case hu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ze("WebGLState: Invalid blending: ",F);break}else switch(F){case Br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",F);break}y=null,x=null,M=null,v=null,S.set(0,0,0),R=0,g=F,A=Ne}return}ae=ae||Q,ce=ce||K,Ie=Ie||ue,(Q!==_||ae!==w)&&(r.blendEquationSeparate(rt[Q],rt[ae]),_=Q,w=ae),(K!==y||ue!==x||ce!==M||Ie!==v)&&(r.blendFuncSeparate(Xe[K],Xe[ue],Xe[ce],Xe[Ie]),y=K,x=ue,M=ce,v=Ie),(Je.equals(S)===!1||re!==R)&&(r.blendColor(Je.r,Je.g,Je.b,re),S.copy(Je),R=re),g=F,A=!1}function Dt(F,Q){F.side===Kt?Le(r.CULL_FACE):oe(r.CULL_FACE);let K=F.side===jt;Q&&(K=!K),xn(K),F.blending===Br&&F.transparent===!1?Vt(Qi):Vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let ue=F.stencilWrite;o.setTest(ue),ue&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Le(r.SAMPLE_ALPHA_TO_COVERAGE)}function xn(F){C!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),C=F)}function Et(F){F!==sp?(oe(r.CULL_FACE),F!==D&&(F===cu?r.cullFace(r.BACK):F===rp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Le(r.CULL_FACE),D=F}function dn(F){F!==N&&(O&&r.lineWidth(F),N=F)}function Ft(F,Q,K){F?(oe(r.POLYGON_OFFSET_FILL),(L!==Q||U!==K)&&(L=Q,U=K,a.getReversed()&&(Q=-Q,K=-K),r.polygonOffset(Q,K))):Le(r.POLYGON_OFFSET_FILL)}function Tn(F){F?oe(r.SCISSOR_TEST):Le(r.SCISSOR_TEST)}function pn(F){F===void 0&&(F=r.TEXTURE0+B-1),j!==F&&(r.activeTexture(F),j=F)}function En(F,Q,K){K===void 0&&(j===null?K=r.TEXTURE0+B-1:K=j);let ue=ee[K];ue===void 0&&(ue={type:void 0,texture:void 0},ee[K]=ue),(ue.type!==F||ue.texture!==Q)&&(j!==K&&(r.activeTexture(K),j=K),r.bindTexture(F,Q||Se[F]),ue.type=F,ue.texture=Q)}function z(){let F=ee[j];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Zt(){try{r.compressedTexImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function pt(){try{r.compressedTexImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function St(){try{r.texSubImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function pe(){try{r.texSubImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function At(){try{r.compressedTexSubImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function Ue(){try{r.texStorage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function I(){try{r.texStorage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function T(){try{r.texImage2D(...arguments)}catch(F){ze("WebGLState:",F)}}function G(){try{r.texImage3D(...arguments)}catch(F){ze("WebGLState:",F)}}function te(F){return u[F]!==void 0?u[F]:r.getParameter(F)}function $(F,Q){u[F]!==Q&&(r.pixelStorei(F,Q),u[F]=Q)}function le(F){q.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function me(F){ne.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function Y(F,Q){let K=c.get(Q);K===void 0&&(K=new WeakMap,c.set(Q,K));let ue=K.get(F);ue===void 0&&(ue=r.getUniformBlockIndex(Q,F.name),r.uniformBlockBinding(Q,ue,ue),K.set(F,ue))}function Z(F,Q,K){let ae=c.get(Q).get(F);l[ae]!==K&&(r.bindBufferBase(r.UNIFORM_BUFFER,ae,K),l[ae]=K)}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ee={},f={},l={},d=new WeakMap,p=[],b=null,m=!1,g=null,_=null,y=null,x=null,w=null,M=null,v=null,S=new ie(0,0,0),R=0,A=!1,C=null,D=null,N=null,L=null,U=null,q.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Le,bindFramebuffer:yt,drawBuffers:Ce,useProgram:Ye,setBlending:Vt,setMaterial:Dt,setFlipSided:xn,setCullFace:Et,setLineWidth:dn,setPolygonOffset:Ft,setScissorTest:Tn,activeTexture:pn,bindTexture:En,unbindTexture:z,compressedTexImage2D:Zt,compressedTexImage3D:pt,texImage2D:T,texImage3D:G,pixelStorei:$,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ue,texStorage3D:I,texSubImage2D:St,texSubImage3D:pe,compressedTexSubImage2D:At,compressedTexSubImage3D:Fe,scissor:le,viewport:me,reset:he}}function K_(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Ar("canvas")}function _(I,T,G){let te=1,$=Ue(I);if(($.width>G||$.height>G)&&(te=G/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(te*$.width),me=Math.floor(te*$.height);f===void 0&&(f=g(le,me));let Y=T?g(le,me):f;return Y.width=le,Y.height=me,Y.getContext("2d").drawImage(I,0,0,le,me),Pe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+le+"x"+me+")."),Y}else return"data"in I&&Pe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){r.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,T,G,te,$,le=!1){if(I!==null){if(r[I]!==void 0)return r[I];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===r.RED&&(G===r.FLOAT&&(Y=r.R32F),G===r.HALF_FLOAT&&(Y=r.R16F),G===r.UNSIGNED_BYTE&&(Y=r.R8),G===r.UNSIGNED_SHORT&&me&&(Y=me.R16_EXT),G===r.SHORT&&me&&(Y=me.R16_SNORM_EXT)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.R8UI),G===r.UNSIGNED_SHORT&&(Y=r.R16UI),G===r.UNSIGNED_INT&&(Y=r.R32UI),G===r.BYTE&&(Y=r.R8I),G===r.SHORT&&(Y=r.R16I),G===r.INT&&(Y=r.R32I)),T===r.RG&&(G===r.FLOAT&&(Y=r.RG32F),G===r.HALF_FLOAT&&(Y=r.RG16F),G===r.UNSIGNED_BYTE&&(Y=r.RG8),G===r.UNSIGNED_SHORT&&me&&(Y=me.RG16_EXT),G===r.SHORT&&me&&(Y=me.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RG8UI),G===r.UNSIGNED_SHORT&&(Y=r.RG16UI),G===r.UNSIGNED_INT&&(Y=r.RG32UI),G===r.BYTE&&(Y=r.RG8I),G===r.SHORT&&(Y=r.RG16I),G===r.INT&&(Y=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),G===r.UNSIGNED_INT&&(Y=r.RGB32UI),G===r.BYTE&&(Y=r.RGB8I),G===r.SHORT&&(Y=r.RGB16I),G===r.INT&&(Y=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),G===r.UNSIGNED_INT&&(Y=r.RGBA32UI),G===r.BYTE&&(Y=r.RGBA8I),G===r.SHORT&&(Y=r.RGBA16I),G===r.INT&&(Y=r.RGBA32I)),T===r.RGB&&(G===r.UNSIGNED_SHORT&&me&&(Y=me.RGB16_EXT),G===r.SHORT&&me&&(Y=me.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),T===r.RGBA){let Z=le?Aa:Oe.getTransfer($);G===r.FLOAT&&(Y=r.RGBA32F),G===r.HALF_FLOAT&&(Y=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Y=Z===ct?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&me&&(Y=me.RGBA16_EXT),G===r.SHORT&&me&&(Y=me.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(I,T){let G;return I?T===null||T===di||T===Zs?G=r.DEPTH24_STENCIL8:T===qn?G=r.DEPTH32F_STENCIL8:T===Vr&&(G=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===di||T===Zs?G=r.DEPTH_COMPONENT24:T===qn?G=r.DEPTH_COMPONENT32F:T===Vr&&(G=r.DEPTH_COMPONENT16),G}function S(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==$t?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),b.register(I,T,T)}function A(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function C(I){N(I.target)}function D(I){L(I.target)}function N(I){I.removeEventListener("dispose",C),A(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),A(I),J(I)}function U(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):N(T))}p.clear(),u.clear()}function B(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,te=d.get(G);if(te){let $=te[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(I),Object.keys(te).length===0&&d.delete(G)}n.remove(I)}function O(I){let T=n.get(I);r.deleteTexture(T.__webglTexture);let G=I.source,te=d.get(G);delete te[T.__cacheKey],a.memory.textures--}function J(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&N(G),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let le=0;le<T.__webglFramebuffer[$].length;le++)r.deleteFramebuffer(T.__webglFramebuffer[$][le]);else r.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)r.deleteFramebuffer(T.__webglFramebuffer[$]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=I.textures;for(let $=0,le=te.length;$<le;$++){let me=n.get(te[$]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(te[$])}n.remove(I)}let H=0;function j(){H=0}function ee(){return H}function ye(I){H=I}function we(){let I=H;return I>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,I}function q(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ne(I,T){let G=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let te=I.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function de(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Dt(G,I,T);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function Se(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Dt(G,I,T);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function oe(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){xn(G,I,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}let Le={[Vn]:r.REPEAT,[Cn]:r.CLAMP_TO_EDGE,[Tr]:r.MIRRORED_REPEAT},yt={[kt]:r.NEAREST,[ql]:r.NEAREST_MIPMAP_NEAREST,[Js]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[Gr]:r.LINEAR_MIPMAP_NEAREST,[$n]:r.LINEAR_MIPMAP_LINEAR},Ce={[Lp]:r.NEVER,[wu]:r.ALWAYS,[Dp]:r.LESS,[Mu]:r.LEQUAL,[Fp]:r.EQUAL,[Su]:r.GEQUAL,[Np]:r.GREATER,[kp]:r.NOTEQUAL};function Ye(I,T){if(T.type===qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===$t||T.magFilter===Gr||T.magFilter===Js||T.magFilter===$n||T.minFilter===$t||T.minFilter===Gr||T.minFilter===Js||T.minFilter===$n)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Le[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Le[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Le[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,yt[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==Js&&T.minFilter!==$n||T.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),R(T));let te=T.source,$=d.get(te);$===void 0&&($={},d.set(te,$));let le=q(T);if(le!==I.__cacheKey){$[le]===void 0&&($[le]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),$[le].usedTimes++;let me=$[I.__cacheKey];me!==void 0&&($[I.__cacheKey].usedTimes--,me.usedTimes===0&&O(T)),I.__cacheKey=le,I.__webglTexture=$[le].texture}return G}function Xe(I,T,G){return Math.floor(Math.floor(I/G)/T)}function Vt(I,T,G,te){let le=I.updateRanges;if(le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,G,te,T.data);else{le.sort((F,Q)=>F.start-Q.start);let me=0;for(let F=1;F<le.length;F++){let Q=le[me],K=le[F],ue=Q.start+Q.count,ae=Xe(K.start,T.width,4),ce=Xe(Q.start,T.width,4);K.start<=ue+1&&ae===ce&&Xe(K.start+K.count-1,T.width,4)===ae?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++me,le[me]=K)}le.length=me+1;let Y=t.getParameter(r.UNPACK_ROW_LENGTH),Z=t.getParameter(r.UNPACK_SKIP_PIXELS),he=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let F=0,Q=le.length;F<Q;F++){let K=le[F],ue=Math.floor(K.start/4),ae=Math.ceil(K.count/4),ce=ue%T.width,Ie=Math.floor(ue/T.width),Je=ae,re=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(r.TEXTURE_2D,0,ce,Ie,Je,re,G,te,T.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(r.UNPACK_SKIP_ROWS,he)}}function Dt(I,T,G){let te=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=r.TEXTURE_3D);let $=rt(I,T),le=T.source;t.bindTexture(te,I.__webglTexture,r.TEXTURE0+G);let me=n.get(le);if(le.version!==me.__version||$===!0){if(t.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let re=Oe.getPrimaries(Oe.workingColorSpace),Ne=T.colorSpace===Xn?null:Oe.getPrimaries(T.colorSpace),je=T.colorSpace===Xn||re===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=_(T.image,!1,i.maxTextureSize);Z=Fe(T,Z);let he=s.convert(T.format,T.colorSpace),F=s.convert(T.type),Q=M(T.internalFormat,he,F,T.normalized,T.colorSpace,T.isVideoTexture);Ye(te,T);let K,ue=T.mipmaps,ae=T.isVideoTexture!==!0,ce=me.__version===void 0||$===!0,Ie=le.dataReady,Je=S(T,Z);if(T.isDepthTexture)Q=v(T.format===es,T.type),ce&&(ae?t.texStorage2D(r.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(r.TEXTURE_2D,0,Q,Z.width,Z.height,0,he,F,null));else if(T.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(r.TEXTURE_2D,Je,Q,ue[0].width,ue[0].height);for(let re=0,Ne=ue.length;re<Ne;re++)K=ue[re],ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,K.width,K.height,he,F,K.data):t.texImage2D(r.TEXTURE_2D,re,Q,K.width,K.height,0,he,F,K.data);T.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(r.TEXTURE_2D,Je,Q,Z.width,Z.height),Ie&&Vt(T,Z,he,F)):t.texImage2D(r.TEXTURE_2D,0,Q,Z.width,Z.height,0,he,F,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,Q,ue[0].width,ue[0].height,Z.depth);for(let re=0,Ne=ue.length;re<Ne;re++)if(K=ue[re],T.format!==Qn)if(he!==null)if(ae){if(Ie)if(T.layerUpdates.size>0){let je=Nu(K.width,K.height,T.format,T.type);for(let xe of T.layerUpdates){let mt=K.data.subarray(xe*je/K.data.BYTES_PER_ELEMENT,(xe+1)*je/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,xe,K.width,K.height,1,he,mt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Z.depth,he,K.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,Z.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Z.depth,he,F,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,Z.depth,0,he,F,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(r.TEXTURE_2D,Je,Q,ue[0].width,ue[0].height);for(let re=0,Ne=ue.length;re<Ne;re++)K=ue[re],T.format!==Qn?he!==null?ae?Ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,re,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(r.TEXTURE_2D,re,Q,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,K.width,K.height,he,F,K.data):t.texImage2D(r.TEXTURE_2D,re,Q,K.width,K.height,0,he,F,K.data)}else if(T.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,Q,Z.width,Z.height,Z.depth),Ie)if(T.layerUpdates.size>0){let re=Nu(Z.width,Z.height,T.format,T.type);for(let Ne of T.layerUpdates){let je=Z.data.subarray(Ne*re/Z.data.BYTES_PER_ELEMENT,(Ne+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ne,Z.width,Z.height,1,he,F,je)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,F,Z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,he,F,Z.data);else if(T.isData3DTexture)ae?(ce&&t.texStorage3D(r.TEXTURE_3D,Je,Q,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,F,Z.data)):t.texImage3D(r.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,he,F,Z.data);else if(T.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(r.TEXTURE_2D,Je,Q,Z.width,Z.height);else{let re=Z.width,Ne=Z.height;for(let je=0;je<Je;je++)t.texImage2D(r.TEXTURE_2D,je,Q,re,Ne,0,he,F,null),re>>=1,Ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let re=r.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),u.add(T),re.onpaint=Ne=>{let je=Ne.changedElements;for(let xe of u)je.includes(xe.image)&&(xe.needsUpdate=!0)},re.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{let je=r.RGBA,xe=r.RGBA,mt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,je,xe,mt,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){let re=Ue(ue[0]);t.texStorage2D(r.TEXTURE_2D,Je,Q,re.width,re.height)}for(let re=0,Ne=ue.length;re<Ne;re++)K=ue[re],ae?Ie&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,he,F,K):t.texImage2D(r.TEXTURE_2D,re,Q,he,F,K);T.generateMipmaps=!1}else if(ae){if(ce){let re=Ue(Z);t.texStorage2D(r.TEXTURE_2D,Je,Q,re.width,re.height)}Ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,F,Z)}else t.texImage2D(r.TEXTURE_2D,0,Q,he,F,Z);y(T)&&T.mipmapsAutoUpdate===!0&&x(te),me.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xn(I,T,G){if(T.image.length!==6)return;let te=rt(I,T),$=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+G);let le=n.get($);if($.version!==le.__version||te===!0){t.activeTexture(r.TEXTURE0+G);let me=Oe.getPrimaries(Oe.workingColorSpace),Y=T.colorSpace===Xn?null:Oe.getPrimaries(T.colorSpace),Z=T.colorSpace===Xn||me===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!he&&!F?Q[xe]=_(T.image[xe],!0,i.maxCubemapSize):Q[xe]=F?T.image[xe].image:T.image[xe],Q[xe]=Fe(T,Q[xe]);let K=Q[0],ue=s.convert(T.format,T.colorSpace),ae=s.convert(T.type),ce=M(T.internalFormat,ue,ae,T.normalized,T.colorSpace),Ie=T.isVideoTexture!==!0,Je=le.__version===void 0||te===!0,re=$.dataReady,Ne=S(T,K);Ye(r.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(ce=v(T.format===es,T.type),Je)if(Ie)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ce,K.width,K.height);else for(let xe=0;xe<6;xe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,K.width,K.height,0,ue,ae,null)}else if(he){Ie&&Je&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,ce,K.width,K.height);for(let xe=0;xe<6;xe++){je=Q[xe].mipmaps;for(let mt=0;mt<je.length;mt++){let ln=je[mt];T.format!==Qn?ue!==null?Ie?re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt,0,0,ln.width,ln.height,ue,ln.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt,ce,ln.width,ln.height,0,ln.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt,0,0,ln.width,ln.height,ue,ae,ln.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt,ce,ln.width,ln.height,0,ue,ae,ln.data)}}}else{if(je=T.mipmaps,Ie&&Je){je.length>0&&Ne++;let xe=Ue(Q[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(F){Ie?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,ue,ae,Q[xe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,Q[xe].width,Q[xe].height,0,ue,ae,Q[xe].data);for(let mt=0;mt<je.length;mt++){let ss=je[mt].image[xe].image;Ie?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt+1,0,0,ss.width,ss.height,ue,ae,ss.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt+1,ce,ss.width,ss.height,0,ue,ae,ss.data)}}else{Ie?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue,ae,Q[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,ue,ae,Q[xe]);for(let mt=0;mt<je.length;mt++){let ln=je[mt];Ie?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt+1,0,0,ue,ae,ln.image[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,mt+1,ce,ue,ae,ln.image[xe])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),le.__version=$.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Et(I,T,G,te,$,le){let me=s.convert(G.format,G.colorSpace),Y=s.convert(G.type),Z=M(G.internalFormat,me,Y,G.normalized,G.colorSpace),he=n.get(T),F=n.get(G);if(F.__renderTarget=T,!he.__hasExternalTextures){let Q=Math.max(1,T.width>>le),K=Math.max(1,T.height>>le);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?t.texImage3D($,le,Z,Q,K,T.depth,0,me,Y,null):t.texImage2D($,le,Z,Q,K,0,me,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),pe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,$,F.__webglTexture,0,St(T)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,$,F.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function dn(I,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let te=T.depthTexture,$=te&&te.isDepthTexture?te.type:null,le=v(T.stencilBuffer,$),me=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St(T),le,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,St(T),le,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,le,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,I)}else{let te=T.textures;for(let $=0;$<te.length;$++){let le=te[$],me=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),Z=M(le.internalFormat,me,Y,le.normalized,le.colorSpace);pe(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St(T),Z,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,St(T),Z,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Z,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ft(I,T,G){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(T.depthTexture);$.__renderTarget=T;let le=te?T.depthTexture.image[0]:T.depthTexture.image;(!$.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),te?oe(T.depthTexture,0):ne(T.depthTexture,0);let me=$.__webglTexture,Y=St(T),Z=te?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,he=T.depthTexture.format===es?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vi)pe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,Z,me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,he,Z,me,0);else if(T.depthTexture.format===es)pe(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,Z,me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,he,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=te}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Ft(T.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],I,0):Ft(T.__webglFramebuffer,I,0);else if(G){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=r.createRenderbuffer(),dn(T.__webglDepthbuffer[te],I,!1);else{let $=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[te];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),dn(T.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function pn(I,T,G){let te=n.get(I);T!==void 0&&Et(te.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Tn(I)}function En(I){let T=I.texture,G=n.get(I),te=n.get(T);I.addEventListener("dispose",D),R(I);let $=I.textures,le=I.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=T.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let Z=0;Z<T.mipmaps.length;Z++)G.__webglFramebuffer[Y][Z]=r.createFramebuffer()}else G.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)G.__webglFramebuffer[Y]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(me)for(let Y=0,Z=$.length;Y<Z;Y++){let he=n.get($[Y]);he.__webglTexture===void 0&&(he.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&pe(I)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];G.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let he=s.convert(Z.format,Z.colorSpace),F=s.convert(Z.type),Q=M(Z.internalFormat,he,F,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),K=St(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,Q,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),dn(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),Ye(r.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Et(G.__webglFramebuffer[Y][Z],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Et(G.__webglFramebuffer[Y],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(T)?x(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Y=0,Z=$.length;Y<Z;Y++){let he=$[Y],F=n.get(he),Q=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,F.__webglTexture),Ye(Q,he),Et(G.__webglFramebuffer,I,he,r.COLOR_ATTACHMENT0+Y,Q,0),y(he)&&x(Q)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Ye(Y,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Et(G.__webglFramebuffer[Z],I,T,r.COLOR_ATTACHMENT0,Y,Z);else Et(G.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,Y,0);y(T)?x(Y):T.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Tn(I)}function z(I){let T=I.textures;for(let G=0,te=T.length;G<te;G++){let $=T[G];if(y($)&&$.mipmapsAutoUpdate===!0){let le=w(I),me=n.get($).__webglTexture;t.bindTexture(le,me),x(le),t.unbindTexture()}}}let Zt=[];function pt(I){if(I.samples>0){if(pe(I)===!1){let T=I.textures,G=I.width,te=I.height,$=r.COLOR_BUFFER_BIT,le=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=n.get(I),Y=T.length>1;if(Y)for(let he=0;he<T.length;he++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let he=0;he<T.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[he]);let F=n.get(T[he]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,G,te,0,0,G,te,$,r.NEAREST),l===!0&&(Zt.length=0,Zt.push(r.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Zt.push(le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<T.length;he++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,me.__webglColorRenderbuffer[he]);let F=n.get(T[he]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function St(I){return Math.min(i.maxSamples,I.samples)}function pe(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function At(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Fe(I,T){let G=I.colorSpace,te=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Pn&&G!==Xn&&(Oe.getTransfer(G)===ct?(te!==Qn||$!==kn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),T}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=j,this.getTextureUnits=ee,this.setTextureUnits=ye,this.setTexture2D=ne,this.setTexture2DArray=de,this.setTexture3D=Se,this.setTextureCube=oe,this.rebindTextures=pn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe,this.dispose=U}function Y_(r,e){function t(n,i=Xn){let s,a=Oe.getTransfer(i);if(n===kn)return r.UNSIGNED_BYTE;if(n===jl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return r.BYTE;if(n===gu)return r.SHORT;if(n===Vr)return r.UNSIGNED_SHORT;if(n===Xl)return r.INT;if(n===di)return r.UNSIGNED_INT;if(n===qn)return r.FLOAT;if(n===Bt)return r.HALF_FLOAT;if(n===vu)return r.ALPHA;if(n===yu)return r.RGB;if(n===Qn)return r.RGBA;if(n===Vi)return r.DEPTH_COMPONENT;if(n===es)return r.DEPTH_STENCIL;if(n===Yl)return r.RED;if(n===Jl)return r.RED_INTEGER;if(n===ys)return r.RG;if(n===Zl)return r.RG_INTEGER;if(n===$l)return r.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===go||n===lc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ic||n===sc)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return s.COMPRESSED_R11_EAC;if(n===oc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===go)return s.COMPRESSED_RG11_EAC;if(n===lc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===bc||n===xc||n===vc||n===yc||n===_c||n===Mc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sc)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===bo||n===Rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:J_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends _i{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",m=new Yu,g={},_=t.getContextAttributes(),y=null,x=null,w=[],M=[],v=new se,S=null,R=null,A=new Nt;A.viewport=new et;let C=new Nt;C.viewport=new et;let D=[A,C],N=new Gl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=w[q];return ne===void 0&&(ne=new Pr,w[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=w[q];return ne===void 0&&(ne=new Pr,w[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=w[q];return ne===void 0&&(ne=new Pr,w[q]=ne),ne.getHandSpace()};function B(q){let ne=M.indexOf(q.inputSource);if(ne===-1)return;let de=w[ne];de!==void 0&&(de.update(q.inputSource,q.frame,c||a),de.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",J);for(let q=0;q<w.length;q++){let ne=M[q];ne!==null&&(M[q]=null,w[q].disconnect(ne))}L=null,U=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(y),d=null,f=null,u=null,i=null,x=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Se=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?es:Vi,Se=_.stencil?Zs:di);let Le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Ot(f.textureWidth,f.textureHeight,{format:Qn,type:kn,depthTexture:new ji(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ot(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),we.setContext(i),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(q){for(let ne=0;ne<q.removed.length;ne++){let de=q.removed[ne],Se=M.indexOf(de);Se>=0&&(M[Se]=null,w[Se].disconnect(de))}for(let ne=0;ne<q.added.length;ne++){let de=q.added[ne],Se=M.indexOf(de);if(Se===-1){for(let Le=0;Le<w.length;Le++)if(Le>=M.length){M.push(de),Se=Le;break}else if(M[Le]===null){M[Le]=de,Se=Le;break}if(Se===-1)break}let oe=w[Se];oe&&oe.connect(de)}}function H(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ne=q.near,de=q.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(de=m.depthFar)),N.near=C.near=A.near=ne,N.far=C.far=A.far=de,(L!==N.near||U!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=q.layers.mask|6,A.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Se=q.parent,oe=N.cameras;H(N,Se);for(let Le=0;Le<oe.length;Le++)H(oe[Le],Se);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),j(q,N,Se)};function j(q,ne,de){de===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(q){return g[q]};let ee=null;function ye(q,ne){if(h=ne.getViewerPose(c||a),p=ne,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Se=!1;de.length!==N.cameras.length&&(N.cameras.length=0,Se=!0);for(let Ce=0;Ce<de.length;Ce++){let Ye=de[Ce],rt=null;if(d!==null)rt=d.getViewport(Ye);else{let Vt=u.getViewSubImage(f,Ye);rt=Vt.viewport,Ce===0&&(e.setRenderTargetTextures(x,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(x))}let Xe=D[Ce];Xe===void 0&&(Xe=new Nt,Xe.layers.enable(Ce),Xe.viewport=new et,D[Ce]=Xe),Xe.matrix.fromArray(Ye.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ye.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(rt.x,rt.y,rt.width,rt.height),Ce===0&&(N.matrix.copy(Xe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Se===!0&&N.cameras.push(Xe)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ce=u.getDepthInformation(de[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,i.renderState)}if(oe&&oe.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<de.length;Ce++){let Ye=de[Ce].camera;if(Ye){let rt=g[Ye];rt||(rt=new Oa,g[Ye]=rt);let Xe=u.getCameraImage(Ye);rt.sourceTexture=Xe}}}}for(let de=0;de<w.length;de++){let Se=M[de],oe=w[de];Se!==null&&oe!==void 0&&oe.update(Se,ne,c||a)}ee&&ee(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}let we=new gm;we.setAnimationLoop(ye),this.setAnimationLoop=function(q){ee=q},this.dispose=function(){}}},$_=new be,Em=new He;Em.set(-1,0,0,0,1,0,0,0,1);function Q_(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lu(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),b(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function eM(r,e,t,n){let i={},s={};function a(_,y){let x=y.program;n.uniformBlockBinding(_,x,i[_.id])}function o(_,y){let x=i[_.id];x===void 0&&(p(_),x=l(_),i[_.id]=x,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let M=e.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let y=r.createBuffer(),x=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,x,w),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(_){let y=i[_.id],x=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,v=x.length;M<v;M++){let S=x[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,w);else h(S,M,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,y,x,w){if(f(_,y,x,w)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){let A=v[R],C=b(A,!0);u(A,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function u(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function f(_,y,x,w){let M=_.value,v=y+"_"+x;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let S=w[v],R=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(R=!0);return R}return d(M,w,v)}function d(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{let w=y[x];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let y=_.uniforms,x=0,w=16;for(let v=0,S=y.length;v<S;v++){let R=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,C=R.length;A<C;A++){let D=R[A],N=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(y[v])||Array.isArray(D.value),U=x;for(let O=0,J=N.length;O<J;O++){let H=N[O],j=b(H,L),ee=x%w,ye=ee%j.boundary,we=ee+ye;x+=ye,we!==0&&w-we<j.storage&&(x+=w-we),O===0&&(U=x),x+=j.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((x-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let M=x%w;return M>0&&(x+=w-M),_.__size=x,_.__cache={},this}function b(_,y){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){let y=_.target;y.removeEventListener("dispose",m),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function g(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:g}}var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function nM(){return Ri===null&&(Ri=new Dr(tM,16,16,ys,Bt),Ri.name="DFG_LUT",Ri.minFilter=$t,Ri.magFilter=$t,Ri.wrapS=Cn,Ri.wrapT=Cn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Lc=class{constructor(e={}){let{canvas:t=Up(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,m=new Set([$l,Zl,Jl]),g=new Set([kn,di,Vr,Zs,jl,Kl]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,M=null,v=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,D=null,N=null,L=null,U=null;this._outputColorSpace=We;let B=0,O=0,J=null,H=-1,j=null,ee=new et,ye=new et,we=null,q=new ie(0),ne=0,de=t.width,Se=t.height,oe=1,Le=null,yt=null,Ce=new et(0,0,de,Se),Ye=new et(0,0,de,Se),rt=!1,Xe=new ds,Vt=new Sl,Dt=!1,xn=!1,Et=new be,dn=new P,Ft=new et,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function En(){return J===null?oe:1}let z=n;function Zt(E,k){return t.getContext(E,k)}let pt,St,pe,At,Fe,Ue,I,T,G,te,$,le,me,Y,Z,he,F,Q,K,ue,ae,ce,Ie;try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let k="webgl2";if(z=Zt(k,E),z===null)throw Zt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+E.message),E}function Je(){pt=new dy(z),pt.init(),ae=new Y_(z,pt),St=new ny(z,pt,e,ae),pe=new j_(z,pt),St.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),N=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),At=new gy(z),Fe=new D_,Ue=new K_(z,pt,pe,Fe,St,ae,At),I=new fy(A),T=new xb(z),ce=new ey(z,T),G=new py(z,T,At,ce),te=new xy(z,G,T,ce,At),Q=new by(z,St,Ue),Z=new iy(Fe),$=new L_(A,I,pt,St,ce,Z),le=new Q_(A,Fe),me=new N_,Y=new H_(pt),F=new Qv(A,I,pe,te,p,l),he=new X_(A,te,St),Ie=new eM(z,At,St,pe),K=new ty(z,pt,At),ue=new my(z,pt,At),At.programs=$.programs,A.capabilities=St,A.extensions=pt,A.properties=Fe,A.renderLists=me,A.shadowMap=he,A.state=pe,A.info=At}b!==kn&&(R=new yy(b,t.width,t.height,o,i,s));let re=new Ju(A,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(E){E!==void 0&&(oe=E,this.setSize(de,Se,!1))},this.getSize=function(E){return E.set(de,Se)},this.setSize=function(E,k,X=!0){if(re.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,Se=k,t.width=Math.floor(E*oe),t.height=Math.floor(k*oe),X===!0&&(t.style.width=E+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(de*oe,Se*oe).floor()},this.setDrawingBufferSize=function(E,k,X){de=E,Se=k,oe=X,t.width=Math.floor(E*X),t.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(b===kn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(Ce)},this.setViewport=function(E,k,X,V){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,k,X,V),pe.viewport(ee.copy(Ce).multiplyScalar(En()).round())},this.getScissor=function(E){return E.copy(Ye)},this.setScissor=function(E,k,X,V){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,k,X,V),pe.scissor(ye.copy(Ye).multiplyScalar(En()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){pe.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,X=!0){let V=0;if(E){let W=!1;if(J!==null){let ge=J.texture.format;W=m.has(ge)}if(W){let ge=J.texture.type,Te=g.has(ge),fe=F.getClearColor(),_e=F.getClearAlpha(),Re=fe.r,Ge=fe.g,tt=fe.b;Te?(_[0]=Re,_[1]=Ge,_[2]=tt,_[3]=_e,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=Re,y[1]=Ge,y[2]=tt,y[3]=_e,z.clearBufferiv(z.COLOR,0,y))}else V|=z.COLOR_BUFFER_BIT}k&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),F.dispose(),me.dispose(),Y.dispose(),Ue.dispose(),Fe.dispose(),I.dispose(),te.dispose(),G.dispose(),ce.dispose(),Ie.dispose(),$.dispose(),re.dispose(),re.removeEventListener("sessionstart",ed),re.removeEventListener("sessionend",td),Es.stop()};function Ne(E){E.preventDefault(),Ra("WebGLRenderer: Context Lost."),C=!0}function je(){Ra("WebGLRenderer: Context Restored."),C=!1;let E=At.autoReset,k=he.enabled,X=he.autoUpdate,V=he.needsUpdate,W=he.type;Je(),At.autoReset=E,he.enabled=k,he.autoUpdate=X,he.needsUpdate=V,he.type=W}function xe(E){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let k=E.target;k.removeEventListener("dispose",mt),ln(k)}function ln(E){ss(E),Fe.remove(E)}function ss(E){let k=Fe.get(E).programs;k!==void 0&&(k.forEach(function(X){$.releaseProgram(X)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,V,W,ge){k===null&&(k=Tn);let Te=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=zg(E,k,X,V,W);pe.setMaterial(V,Te);let _e=X.index,Re=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;Re=2}let Ge=X.drawRange,tt=X.attributes.position,Ee=Ge.start*Re,nt=(Ge.start+Ge.count)*Re;ge!==null&&(Ee=Math.max(Ee,ge.start*Re),nt=Math.min(nt,(ge.start+ge.count)*Re)),_e!==null?(Ee=Math.max(Ee,0),nt=Math.min(nt,_e.count)):tt!=null&&(Ee=Math.max(Ee,0),nt=Math.min(nt,tt.count));let Wt=nt-Ee;if(Wt<0||Wt===1/0)return;ce.setup(W,V,fe,X,_e);let wt,_t=K;if(_e!==null&&(wt=T.get(_e),_t=ue,_t.setIndex(wt)),W.isMesh)V.wireframe===!0?(pe.setLineWidth(V.wireframeLinewidth*En()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(W.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),pe.setLineWidth(vn*En()),W.isLineSegments?_t.setMode(z.LINES):W.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else W.isPoints?_t.setMode(z.POINTS):W.isSprite&&_t.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let vn=W._multiDrawStarts,Ae=W._multiDrawCounts,An=W._multiDrawCount,ut=_e?T.get(_e).bytesPerElement:1,As=Fe.get(V).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)As.setValue(z,"_gl_DrawID",yn),_t.render(vn[yn]/ut,Ae[yn])}else if(W.isInstancedMesh)_t.renderInstances(Ee,Wt,W.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,vn);_t.renderInstances(Ee,Wt,Ae)}else _t.render(Ee,Wt)};function Qf(E,k,X,V){D!==null&&E.isNodeMaterial&&D.setObject(V,E),Dt===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=jt,E.needsUpdate=!0,ca(E,k,V),E.side=Ti,E.needsUpdate=!0,ca(E,k,V),E.side=Kt):ca(E,k,V)}this.compile=function(E,k,X=null){X===null&&(X=E),D!==null&&D.renderStart(E,k,X),M=Y.get(X),M.init(k),S.push(M),X.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),E!==X&&E.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),xn=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,xn),Dt===!0&&Z.setGlobalState(this.clippingPlanes,k),D!==null&&he.render(M.state.shadowsArray,X,k);let V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let fe=ge[Te];Qf(fe,X,k,W),V.add(fe)}else Qf(ge,X,k,W),V.add(ge)}),M=S.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(E,k,X=null){let V=this.compile(E,k,X);return new Promise(W=>{function ge(){if(V.forEach(function(Te){let _e=Fe.get(Te).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Te)}),V.size===0){W(E);return}setTimeout(ge,10)}pt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let xh=null;function Og(E){xh&&xh(E)}function ed(){Es.stop()}function td(){Es.start()}let Es=new gm;Es.setAnimationLoop(Og),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(E){xh=E,re.setAnimationLoop(E),E===null?Es.stop():Es.start()},re.addEventListener("sessionstart",ed),re.addEventListener("sessionend",td),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,k);let X=re.enabled===!0&&re.isPresenting===!0,V=R!==null&&(J===null||X)&&R.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,k,J),M=Y.get(E,S.length),M.init(k),M.state.textureUnits=Ue.getTextureUnits(),S.push(M),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Vt.setFromArrayCamera(k):Xe.setFromProjectionMatrix(Et,Jn,k.reversedDepth),xn=this.localClippingEnabled,Dt=Z.init(this.clippingPlanes,xn),w=me.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=A.xr.getDepthSensingMesh();Te!==null&&vh(Te,k,-1/0,A.sortObjects)}vh(E,k,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Le,yt),pn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,pn&&F.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&Z.beginShadows();let W=M.state.shadowsArray;if(he.render(W,E,k),Dt===!0&&Z.endShadows(),(V&&R.hasRenderPass())===!1){let Te=w.opaque,fe=w.transmissive;if(M.setupLights(),k.isArrayCamera){let _e=k.cameras;if(fe.length>0)for(let Re=0,Ge=_e.length;Re<Ge;Re++){let tt=_e[Re];id(Te,fe,E,tt)}pn&&F.render(E);for(let Re=0,Ge=_e.length;Re<Ge;Re++){let tt=_e[Re];nd(w,E,tt,tt.viewport)}}else fe.length>0&&id(Te,fe,E,k),pn&&F.render(E),nd(w,E,k)}J!==null&&O===0&&(Ue.updateMultisampleRenderTarget(J),Ue.updateRenderTargetMipmap(J)),V&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,k),ce.resetDefaultState(),H=-1,j=null,S.pop(),S.length>0?(M=S[S.length-1],Ue.setTextureUnits(M.state.textureUnits),Dt===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,D!==null&&D.renderEnd()};function vh(E,k,X,V){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Te=k.isArrayCamera?Vt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Te)){V&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);let fe=te.update(E),_e=E.material;_e.visible&&w.push(E,fe,_e,X,Ft.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=k.isArrayCamera?Vt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Te)){let fe=te.update(E),_e=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ft.copy(fe.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(_e)){let Re=fe.groups;for(let Ge=0,tt=Re.length;Ge<tt;Ge++){let Ee=Re[Ge],nt=_e[Ee.materialIndex];nt&&nt.visible&&w.push(E,fe,nt,X,Ft.z,Ee,k)}}else _e.visible&&w.push(E,fe,_e,X,Ft.z,null,k)}}}let ge=E.children;for(let Te=0,fe=ge.length;Te<fe;Te++)vh(ge[Te],k,X,V)}function nd(E,k,X,V){let{opaque:W,transmissive:ge,transparent:Te}=E;M.setupLightsView(X),Dt===!0&&Z.setGlobalState(A.clippingPlanes,X),V&&pe.viewport(ee.copy(V)),W.length>0&&Do(W,k,X),ge.length>0&&Do(ge,k,X),Te.length>0&&Do(Te,k,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function id(E,k,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ee=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new Ot(1,1,{generateMipmaps:!0,type:Ee?Bt:kn,minFilter:$n,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let ge=M.state.transmissionRenderTarget[V.id],Te=V.viewport||ee;ge.setSize(Te.z*A.transmissionResolutionScale,Te.w*A.transmissionResolutionScale);let fe=A.getRenderTarget(),_e=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(q),ne=A.getClearAlpha(),ne<1&&A.setClearColor(16777215,.5),A.clear(),pn&&F.render(X);let Ge=A.toneMapping;A.toneMapping=Ei;let tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Dt===!0&&Z.setGlobalState(A.clippingPlanes,V),Do(E,X,V),Ue.updateMultisampleRenderTarget(ge),Ue.updateRenderTargetMipmap(ge),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let nt=0,Wt=k.length;nt<Wt;nt++){let wt=k[nt],{object:_t,geometry:vn,material:Ae,group:An}=wt;if(Ae.side===Kt&&_t.layers.test(V.layers)){let ut=Ae.side;Ae.side=jt,Ae.needsUpdate=!0,sd(_t,X,V,vn,Ae,An),Ae.side=ut,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ue.updateMultisampleRenderTarget(ge),Ue.updateRenderTargetMipmap(ge))}A.setRenderTarget(fe,_e,Re),A.setClearColor(q,ne),tt!==void 0&&(V.viewport=tt),A.toneMapping=Ge}function Do(E,k,X){let V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,ge=E.length;W<ge;W++){let Te=E[W],{object:fe,geometry:_e,group:Re}=Te,Ge=Te.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),fe.layers.test(X.layers)&&sd(fe,k,X,_e,Ge,Re)}}function sd(E,k,X,V,W,ge){D!==null&&W.isNodeMaterial&&D.setObject(E,W),E.onBeforeRender(A,k,X,V,W,ge),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,k,X,V,E,ge),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=jt,W.needsUpdate=!0,A.renderBufferDirect(X,k,V,W,E,ge),W.side=Ti,W.needsUpdate=!0,A.renderBufferDirect(X,k,V,W,E,ge),W.side=Kt):A.renderBufferDirect(X,k,V,W,E,ge),E.onAfterRender(A,k,X,V,W,ge)}function rd(E){let k=0;for(let X of E)X.texture!==null&&k++;return k}function ca(E,k,X){k.isScene!==!0&&(k=Tn);let V=Fe.get(E),W=M.state.lights,ge=M.state.shadowsArray,Te=W.state.version,fe=$.getParameters(E,W.state,ge,k,X,M.state.lightProbeGridArray),_e=$.getProgramCacheKey(fe),Re=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=I.get(E.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Re===void 0&&(E.addEventListener("dispose",mt),Re=new Map,V.programs=Re,V.programVariants=new Map);let tt=Re.get(_e);if(tt!==void 0){if(V.currentProgram===tt&&V.lightsStateVersion===Te)return od(E,fe),tt}else fe.uniforms=$.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,X,fe),E.onBeforeCompile(fe,A),tt=$.acquireProgram(fe,_e),Re.set(_e,tt),V.uniforms=fe.uniforms;let Ee=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),od(E,fe),V.needsLights=Gg(E),V.lightsStateVersion=Te,V.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.lightProbe.value=W.state.probe,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=rd(M.state.lightProbeGridArray),V.currentProgram=tt,V.uniformsList=null,tt}function Bg(E,k,X,V,W){let ge=Fe.get(E),Te=ge.currentProgram.id+","+V+","+W,fe=ge.programVariants.get(Te);return fe===void 0?(fe=ca(E,k,X),ge.programVariants.set(Te,fe)):(ge.currentProgram=fe,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=W),fe}function ad(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function od(E,k){let X=Fe.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function zg(E,k,X,V,W){k.isScene!==!0&&(k=Tn),Ue.resetTextureUnits();let ge=k.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,fe=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Oe.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Re=I.get(V.envMap||Te,_e),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,Wt=!!X.morphAttributes.color,wt=Ei;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(wt=A.toneMapping);let _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=_t!==void 0?_t.length:0,Ae=Fe.get(V),An=M.state.lights;if(Dt===!0&&(xn===!0||E!==j)){let Ct=E===j&&V.id===H;Z.setState(V,E,Ct)}let ut=!1,As=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==An.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Re||V.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==tt||Ae.morphTargets!==Ee||Ae.morphNormals!==nt||Ae.morphColors!==Wt||Ae.morphTargetsCount!==vn||Ae.numLightProbeGrids!==rd(M.state.lightProbeGridArray)?ut=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==wt)&&(As=!0):(ut=!0,Ae.__version=V.version);let yn=Ae.currentProgram;(ut===!0||As===!0)&&(yn=As===!0?Bg(V,k,W,fe,wt):ca(V,k,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,yn,Ae));let Fo=!1,rs=!1,Rs=!1,at=yn.getUniforms(),mn=Ae.uniforms;if(pe.useProgram(yn.program)&&(Fo=!0,rs=!0,Rs=!0),V.id!==H&&(H=V.id,rs=!0),Fo||j!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(z,"projectionMatrix",E.projectionMatrix),at.setValue(z,"viewMatrix",E.matrixWorldInverse);let cn=at.map.cameraPosition;cn!==void 0&&cn.setValue(z,dn.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&at.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&at.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,rs=!0,Rs=!0)}if(Ae.needsLights&&(An.state.sunShadowMap.length>0&&at.setValue(z,"sunShadowMap",An.state.sunShadowMap,Ue),An.state.directionalShadowMap.length>0&&at.setValue(z,"directionalShadowMap",An.state.directionalShadowMap,Ue),An.state.spotShadowMap.length>0&&at.setValue(z,"spotShadowMap",An.state.spotShadowMap,Ue),An.state.pointShadowMap.length>0&&at.setValue(z,"pointShadowMap",An.state.pointShadowMap,Ue)),W.isSkinnedMesh){at.setOptional(z,W,"bindMatrix"),at.setOptional(z,W,"bindMatrixInverse");let Ct=W.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),at.setValue(z,"boneTexture",Ct.boneTexture,Ue))}W.isBatchedMesh&&(at.setOptional(z,W,"batchingTexture"),at.setValue(z,"batchingTexture",W._matricesTexture,Ue),at.setOptional(z,W,"batchingIdTexture"),at.setValue(z,"batchingIdTexture",W._indirectTexture,Ue),at.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(z,"batchingColorTexture",W._colorsTexture,Ue));let ii=X.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&Q.update(W,X,yn),(rs||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,at.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=nM()),rs){if(at.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&Hg(mn,Rs),ge&&V.fog===!0&&le.refreshFogUniforms(mn,ge),le.refreshMaterialUniforms(mn,V,oe,Se,M.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Ct=x,cn=0;for(let Fi of M.state.lightProbeGridArray)Fi.texture!==null&&(Ct.textures[cn]=Fi.texture,Ct.min[cn]=Fi.boundingBox.min,Ct.max[cn]=Fi.boundingBox.max,Ct.resolution[cn]=Fi.resolution,cn++);for(let Fi in Ct)Ct[Fi].length=cn;mn.probesSH.value=Ct.textures,mn.probesMin.value=Ct.min,mn.probesMax.value=Ct.max,mn.probesResolution.value=Ct.resolution}Xr.upload(z,ad(Ae),mn,Ue)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xr.upload(z,ad(Ae),mn,Ue),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&at.setValue(z,"center",W.center),at.setValue(z,"modelViewMatrix",W.modelViewMatrix),at.setValue(z,"normalMatrix",W.normalMatrix),at.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ct=V.uniformsGroups;for(let cn=0,Fi=Ct.length;cn<Fi;cn++){let cd=Ct[cn];Ie.update(cd,yn),Ie.bind(cd,yn)}}return yn}function Hg(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Gg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,k,X){let V=Fe.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=k,Fe.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let X=Fe.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,X=0){J=E,B=k,O=X;let V=null,W=!1,ge=!1;if(E){let fe=Fe.get(E);if(fe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,fe.__webglFramebuffer),ee.copy(E.viewport),ye.copy(E.scissor),we=E.scissorTest,pe.viewport(ee),pe.scissor(ye),pe.setScissorTest(we),H=-1;return}else if(fe.__webglFramebuffer===void 0)Ue.setupRenderTarget(E);else if(fe.__hasExternalTextures)Ue.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(fe.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(E)}}let _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ge=!0);let Re=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Re[k])?V=Re[k][X]:V=Re[k],W=!0):E.samples>0&&Ue.useMultisampledRTT(E)===!1?V=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Re)?V=Re[X]:V=Re,ee.copy(E.viewport),ye.copy(E.scissor),we=E.scissorTest}else ee.copy(Ce).multiplyScalar(oe).floor(),ye.copy(Ye).multiplyScalar(oe).floor(),we=rt;if(X!==0&&(V=N),pe.bindFramebuffer(z.FRAMEBUFFER,V)&&pe.drawBuffers(E,V),pe.viewport(ee),pe.scissor(ye),pe.setScissorTest(we),W){let fe=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,X)}else if(ge){let fe=k;for(let _e=0;_e<E.textures.length;_e++){let Re=Fe.get(E.textures[_e]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+_e,Re.__webglTexture,X,fe)}}else if(E!==null&&X!==0){let fe=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,X)}H=-1};function ld(E){let k=Fe.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=St.textureFormatReadable(E.format),k.__typeReadable=St.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,X,V,W,ge,Te,fe=0){if(!(E&&E.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te],Array.isArray(_e)&&(_e=_e[0])),_e){pe.bindFramebuffer(z.FRAMEBUFFER,_e);try{let Re=E.textures[fe],Ge=Re.format,tt=Re.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Ee=ld(Re);if(Ee.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-V&&X>=0&&X<=E.height-W&&z.readPixels(k,X,V,W,ae.convert(Ge),ae.convert(tt),ge)}finally{let Re=J!==null?Fe.get(J).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,V,W,ge,Te,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te],Array.isArray(_e)&&(_e=_e[0])),_e)if(k>=0&&k<=E.width-V&&X>=0&&X<=E.height-W){pe.bindFramebuffer(z.FRAMEBUFFER,_e);let Re=E.textures[fe],Ge=Re.format,tt=Re.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Ee=ld(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(k,X,V,W,ae.convert(Ge),ae.convert(tt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Wt=J!==null?Fe.get(J).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Wt);let wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bp(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(nt),z.deleteSync(wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,X=0){let V=Math.pow(2,-X),W=Math.floor(E.image.width*V),ge=Math.floor(E.image.height*V),Te=k!==null?k.x:0,fe=k!==null?k.y:0;Ue.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Te,fe,W,ge),pe.unbindTexture()},this.copyTextureToTexture=function(E,k,X=null,V=null,W=0,ge=0){let Te,fe,_e,Re,Ge,tt,Ee,nt,Wt,wt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(X!==null)Te=X.max.x-X.min.x,fe=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Re=X.min.x,Ge=X.min.y,tt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-W);Te=Math.floor(wt.width*at),fe=Math.floor(wt.height*at),E.isDataArrayTexture?_e=wt.depth:E.isData3DTexture?_e=Math.floor(wt.depth*at):_e=1,Re=0,Ge=0,tt=0}V!==null?(Ee=V.x,nt=V.y,Wt=V.z):(Ee=0,nt=0,Wt=0);let _t=ae.convert(k.format),vn=ae.convert(k.type),Ae;k.isData3DTexture?(Ue.setTexture3D(k,0),Ae=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ue.setTexture2DArray(k,0),Ae=z.TEXTURE_2D_ARRAY):(Ue.setTexture2D(k,0),Ae=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let An=pe.getParameter(z.UNPACK_ROW_LENGTH),ut=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),As=pe.getParameter(z.UNPACK_SKIP_PIXELS),yn=pe.getParameter(z.UNPACK_SKIP_ROWS),Fo=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Re),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);let rs=E.isDataArrayTexture||E.isData3DTexture,Rs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let at=Fe.get(E),mn=Fe.get(k),ii=Fe.get(at.__renderTarget),Ct=Fe.get(mn.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let cn=0;cn<_e;cn++)rs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,W,tt+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,ge,Wt+cn)),z.blitFramebuffer(Re,Ge,Re+Te,Ge+fe,Ee,nt,Ee+Te,nt+fe,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Fe.has(E)){let at=Fe.get(E),mn=Fe.get(k);pe.bindFramebuffer(z.READ_FRAMEBUFFER,L),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let ii=0;ii<_e;ii++)rs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,W,tt+ii):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,at.__webglTexture,W),Rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mn.__webglTexture,ge,Wt+ii):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mn.__webglTexture,ge),W!==0?z.blitFramebuffer(Re,Ge,Re+Te,Ge+fe,Ee,nt,Ee+Te,nt+fe,z.COLOR_BUFFER_BIT,z.NEAREST):Rs?z.copyTexSubImage3D(Ae,ge,Ee,nt,Wt+ii,Re,Ge,Te,fe):z.copyTexSubImage2D(Ae,ge,Ee,nt,Re,Ge,Te,fe);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ae,ge,Ee,nt,Wt,Te,fe,_e,_t,vn,wt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ge,Ee,nt,Wt,Te,fe,_e,_t,wt.data):z.texSubImage3D(Ae,ge,Ee,nt,Wt,Te,fe,_e,_t,vn,wt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Ee,nt,Te,fe,_t,vn,wt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Ee,nt,wt.width,wt.height,_t,wt.data):z.texSubImage2D(z.TEXTURE_2D,ge,Ee,nt,Te,fe,_t,vn,wt);pe.pixelStorei(z.UNPACK_ROW_LENGTH,An),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,As),pe.pixelStorei(z.UNPACK_SKIP_ROWS,yn),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Fo),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),pe.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ue.setTextureCube(E,0):E.isData3DTexture?Ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ue.setTexture2DArray(E,0):Ue.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){B=0,O=0,J=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Oe._getUnpackColorSpace()}};var Yr=class r extends Me{constructor(){let e=r.SkyShader,t=new gt({name:e.name,uniforms:pi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:jt,depthWrite:!1});super(new it(1,1,1),t),this.isSky=!0}};Yr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var er={title:"Chauffeur",subtitle:"Luxury Driving Simulator",version:"1.1.0",audio:!1,traffic:!1,saveKey:"chauffeur_sim_save_v1"},bt={GRID:160,CITY_N:8,CITY_HALF:640,ROAD_W:18,SIDEWALK:5,CURB_H:.15,RING_R:760,RING_W:24,BOUND:1040,LAKE:{x:860,z:860,r:135,level:-.7},COAST_Z:-905,COAST_X:960,LANE_IN:2.25,LANE_OUT:6.5};bt.ROAD_HALF=bt.ROAD_W/2;bt.ROADS=Array.from({length:bt.CITY_N+1},(r,e)=>-bt.CITY_HALF+e*bt.GRID);var Am={x:-6.5,z:-250,yaw:0},wn={maybach2021:{id:"maybach2021",name:"Mercedes-Maybach S-Class",year:2021,badge:"Default",blurb:"Two-tone V12 flagship. Whisper-quiet, endlessly smooth.",loader:"fbx",url:"models/maybach2021/maybach2021.fbx",texPath:"models/maybach2021/textures/",texPack:"models/maybach2021/textures.js",rotY:0,hide:[],wheels:{spin:["desirefxme_024","desirefxme_025","MM_Rim_Main_Max","M_Rim_Main_Max","M_Rim_Main_Max1","M_Rim_Main_Max2","MM_RimBadge_Max","M_RimBadge_Max","M_RimBadge_Max1","M_RimBadge_Max2"],steerOnly:["desirefxme_026","desirefxme_027"],tire:["desirefxme_024","desirefxme_025"]},twoTone:!0,defaultPaint:{primary:"onyx",secondary:"champagne"},defaultRim:"silver",seat:{x:.4,y:1.13,z:-.15},stats:{mass:2350,peakTorque:900,hp:621,redline:6400,idle:700,gears:[5.35,3.24,2.25,1.64,1.21,1,.87,.72,.6],reverse:4.8,final:2.65,topSpeed:250,dragArea:.7,cgHeight:.56,frontShare:.53,mu:1.05,steerMax:.62,awdFront:.4,tank:76,zeroTo100:4.5}},maybach2022:{id:"maybach2022",name:"Mercedes-Maybach S-Class",year:2022,badge:"Test car",blurb:"Alternate model for testing. Slightly lighter, sharper steering.",loader:"gltf",url:"models/maybach2022/maybach2022.glb",rotY:Math.PI/2,hide:["Object_6","Object_7"],wheels:{spin:["Object_37","Object_38","Object_29","Object_34","Object_56","Object_57"],steerOnly:["Object_58","Object_59"],tire:["Object_37","Object_38"]},twoTone:!1,defaultPaint:{primary:"obsidian"},defaultRim:"silver",seat:{x:.4,y:1.15,z:-.1},stats:{mass:2280,peakTorque:830,hp:563,redline:6300,idle:700,gears:[5.35,3.24,2.25,1.64,1.21,1,.87,.72,.6],reverse:4.8,final:2.65,topSpeed:250,dragArea:.68,cgHeight:.55,frontShare:.52,mu:1.07,steerMax:.64,awdFront:.4,tank:76,zeroTo100:4.7}}},Zu="maybach2021",_s={onyx:{name:"Onyx Black",color:"#0c0b0c",metal:.3,rough:.26,cc:1,cost:0},obsidian:{name:"Obsidian Black",color:"#121418",metal:.4,rough:.28,cc:1,cost:0},champagne:{name:"Kalahari Champagne",color:"#9a8a68",metal:.75,rough:.3,cc:1,cost:0},bordeaux:{name:"Rubellite Bordeaux",color:"#3a0710",metal:.6,rough:.3,cc:1,cost:1500},diamond:{name:"Diamond White",color:"#e7e6e1",metal:.25,rough:.3,cc:1,cost:1500},selenite:{name:"Selenite Grey",color:"#5b5e62",metal:.7,rough:.32,cc:1,cost:1500},nautical:{name:"Nautical Blue",color:"#0e1d36",metal:.65,rough:.3,cc:1,cost:2e3},emerald:{name:"Emerald Green",color:"#0b2a1f",metal:.65,rough:.3,cc:1,cost:2e3},silverarrow:{name:"Iridium Silver",color:"#a5a8ab",metal:.85,rough:.28,cc:1,cost:2500},sunset:{name:"Hyacinth Red",color:"#6e0b14",metal:.6,rough:.28,cc:1,cost:2500},gold:{name:"Liquid Gold",color:"#c9a24a",metal:1,rough:.18,cc:1,tokens:5},rosegold:{name:"Rose Gold",color:"#b7786a",metal:1,rough:.2,cc:1,tokens:5},matte:{name:"Matte Obsidian",color:"#151515",metal:.2,rough:.75,cc:0,tokens:6},chrome:{name:"Mirror Chrome",color:"#d8d8d8",metal:1,rough:.04,cc:.5,tokens:10}},tr={silver:{name:"Polished Silver",color:"#b9bbbe",metal:1,rough:.18,cost:0},black:{name:"Gloss Black",color:"#0d0d0e",metal:.6,rough:.2,cost:800},gunmetal:{name:"Gunmetal",color:"#3d3f43",metal:1,rough:.3,cost:800},gold:{name:"Brushed Gold",color:"#b08d45",metal:1,rough:.25,cost:1200}},Jr={none:{name:"None",color:null,tokens:0},ice:{name:"Ice White",color:"#cfe8ff",tokens:8},amber:{name:"Champagne Amber",color:"#ffb35c",tokens:8},violet:{name:"Royal Violet",color:"#9b5cff",tokens:8}},Nc={engine:{name:"Engine Tune",icon:"\u2699",desc:"+7% torque per stage",max:5,base:3e3,growth:1.75,level:[1,2,4,6,9]},grip:{name:"Performance Tyres",icon:"\u25CE",desc:"+5% grip per stage",max:5,base:2200,growth:1.7,level:[1,2,3,5,8]},brakes:{name:"Ceramic Brakes",icon:"\u25C9",desc:"+10% stopping power",max:4,base:1800,growth:1.7,level:[1,2,4,6]},suspension:{name:"Air Body Control",icon:"\u224B",desc:"Less body roll, sharper turn-in",max:4,base:2e3,growth:1.7,level:[1,3,5,7]},tank:{name:"Extended Tank",icon:"\u26FD",desc:"+12 L fuel capacity",max:3,base:1500,growth:1.8,level:[1,2,4]}},kc={license:{name:"Chauffeur Licence",icon:"\u2605",desc:"+10% job pay and +5% driving cash per tier",max:5,base:4e3,growth:2,level:[2,4,6,9,12]}},Un={startCash:750,cashPerMetre:.035,fuelPrice:1.85,towFee:250,roadsideFuel:220,repairPerHit:0,nearMiss:30,tokenCash:150};function $u(r,e){return Math.round(r.base*Math.pow(r.growth,e)/50)*50}function Uc(r){return Math.round(300*Math.pow(r-1,1.55))}function On(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Rm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let p=Rm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Rm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Ke(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let b=h.getComponent(f,p);o.setComponent(f+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Qu(r,e){if(e===_u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Wr||e===xo){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Wr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Cm(r){let e=new Map,t=new Map,n=r.clone();return Pm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Pm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Pm(r.children[n],e.children[n],t)}var Oc=class extends Nn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new of(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Bc(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bc(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _f(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=fi.extractUrlBase(e);a=fi.resolveURL(c,this.path)}else a=fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new gs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nm){try{a[Qe.KHR_BINARY_GLTF]=new Mf(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new rf;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Sf(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new wf;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Tf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function iM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Lt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sf=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $i(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xs(h),c.distance=u;break;case"spot":c=new ui(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},rf=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let i=[];e.color=new ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,We))}return Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(s,s)}return Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},cf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},hf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},df=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ie().setRGB(s[0],s[1],s[2],Pn),Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ie().setRGB(s[0],s[1],s[2],Pn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,We)),Promise.all(i)}},gf=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},bf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},xf=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},vf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},yf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},_f=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let b=new be,m=new P,g=new ht,_=new P(1,1,1),y=new Xt(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&_.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,b.compose(m,g,_));let x=null;for(let w in l)if(w==="_COLOR_0"){let M=l[w];y.instanceColor=new qi(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){let v=y.geometry;x=new Ve,x.name=v.name;for(let S in v.attributes)x.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)x.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)x.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),y.geometry=x}let M=l[w];x.setAttribute(w,new qi(M.array,M.itemSize,M.normalized))}dt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Nm="glTF",Mo=12,Im={JSON:1313821514,BIN:5130562},Mf=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Mo,s=new DataView(e,Mo),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Im.JSON){let c=new Uint8Array(e,Mo+a,o);this.content=n.decode(c)}else if(l===Im.BIN){let c=Mo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Af[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Af[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Zr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],m=l[p];m!==void 0&&(b.normalized=m)}u(d)},o,c,Pn,f)})})}},wf=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Tf=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},zc=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,b=p-c,m=-2*d+3*f,g=d-f,_=1-m,y=g-f+u;for(let x=0;x!==o;x++){let w=a[b+x+o],M=a[b+x+l]*h,v=a[p+x+o],S=a[p+x]*h;s[x]=_*w+y*M+m*v+g*S}return s}},sM=new ht,Ef=class extends zc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return sM.fromArray(s).normalize().toArray(s),s}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lm={9728:kt,9729:$t,9984:ql,9985:Gr,9986:Js,9987:$n},Dm={33071:Cn,33648:Tr,10497:Vn},ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rM={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Fs},tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),r.DefaultMaterial}function nr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function lM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cM(r){let e,t=r.extensions&&r.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nf(t.attributes):e=r.indices+":"+nf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+nf(r.targets[n]);return e}function nf(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Rf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uM=new be,Cf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new Ji(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new no(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return nr(s,o,i),Ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(fi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ef[i.type],o=Zr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ke(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=ef[i.type],c=Zr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,b,m;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,y=t.cache.get(_);y||(b=new c(o,g*d,i.count*d/h),y=new Os(b,d/h),t.cache.add(_,y)),m=new fs(y,l,f%d/h,p)}else o===null?b=new c(i.count*l):b=new c(o,f,i.count*l),m=new Ke(b,l,p);if(i.sparse!==void 0){let g=ef.SCALAR,_=Zr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new _(a[1],y,i.sparse.count*g),M=new c(a[2],x,i.sparse.count*l);o!==null&&(m=new Ke(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=w.length;v<S;v++){let R=w[v];if(m.setX(R,M[v*l]),l>=2&&m.setY(R,M[v*l+1]),l>=3&&m.setZ(R,M[v*l+2]),l>=4&&m.setW(R,M[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Lm[f.magFilter]||$t,h.minFilter=Lm[f.minFilter]||$n,h.wrapS=Dm[f.wrapS]||Vn,h.wrapT=Dm[f.wrapT]||Vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==$t,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let g=new Ut(m);g.needsUpdate=!0,d(g)}),t.load(fi.resolveURL(f,s.path),b,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Ii(f,a),f.userData.mimeType=a.mimeType||hM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Zn,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ps,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Be}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=i[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,We)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);let h=s.alphaMode||tf.OPAQUE;if(h===tf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===tf.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new se(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Tt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Tt){let u=s.emissiveFactor;o.emissive=new ie().setRGB(u[0],u[1],u[2],Pn)}return s.emissiveTexture!==void 0&&a!==Tt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,We)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Ii(u,s),t.associations.set(u,{materials:e}),s.extensions&&nr(i,u,s),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Fm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cM(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Fm(new Ve,c,t),c.mode===ei.TRIANGLE_STRIP?f=f.then(d=>Qu(d,xo)):c.mode===ei.TRIANGLE_FAN&&(f=f.then(d=>Qu(d,Wr))),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?aM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],m=a[d],g,_=c[d];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0){let y=s.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&x?new zs(b,_):new Me(b,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ei.LINES)g=new Fa(b,_);else if(m.mode===ei.LINE_STRIP)g=new Xi(b,_);else if(m.mode===ei.LINE_LOOP)g=new Na(b,_);else if(m.mode===ei.POINTS)g=new Wn(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&lM(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Ii(g,s),m.extensions&&nr(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&nr(i,u[0],s),u[0];let f=new ot;s.extensions&&nr(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(Yt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new be;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hs(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],b=d.target,m=b.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],b=u[3],m=u[4],g=[];for(let y=0,x=f.length;y<x;y++){let w=f[y],M=d[y],v=p[y],S=b[y],R=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,M,v,S,R);if(A)for(let C=0;C<A.length;C++)g.push(A[C])}let _=new qs(s,void 0,g);return Ii(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Wi:c.length>1?h=new ot:c.length===1?h=c[0]:h=new dt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Ii(h,s),s.extensions&&nr(n,h,s),s.matrix!==void 0){let u=new be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ot;n.name&&(s.name=i.createUniqueName(n.name)),Ii(s,n),n.extensions&&nr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?s.add(Cm(f)):s.add(f)}let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof bn||f instanceof Ut)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ms[s.path]===Ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ms[s.path]){case Ms.weights:h=ci;break;case Ms.rotation:h=hi;break;case Ms.translation:case Ms.scale:h=wi;break;default:n.itemSize===1?h=ci:h=wi;break}let u=i.interpolation!==void 0?rM[i.interpolation]:Ns,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let b=new h(l[d]+"."+Ms[s.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Rf(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof hi?Ef:zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fM(r,e,t){let n=e.attributes,i=new gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=Rf(Zr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let b=Rf(Zr[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Fm(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Af[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Oe.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Oe.workingColorSpace}" not supported.`),Ii(r,e),fM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?oM(r,e.targets,t):r})}var ti=Uint8Array,$r=Uint16Array,dM=Int32Array,km=new ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Um=new ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pM=new ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Om=function(r,e){for(var t=new $r(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new dM(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Bm=Om(km,2),zm=Bm.b,mM=Bm.r;zm[28]=258,mM[258]=28;var Hm=Om(Um,0),gM=Hm.b,lT=Hm.r,Lf=new $r(32768);for(ft=0;ft<32768;++ft)ts=(ft&43690)>>1|(ft&21845)<<1,ts=(ts&52428)>>2|(ts&13107)<<2,ts=(ts&61680)>>4|(ts&3855)<<4,Lf[ft]=((ts&65280)>>8|(ts&255)<<8)>>1;var ts,ft,So=(function(r,e,t){for(var n=r.length,i=0,s=new $r(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new $r(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new $r(1<<e);var l=15-e;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=e-r[i],u=a[r[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Lf[u]>>l]=c}else for(o=new $r(n),i=0;i<n;++i)r[i]&&(o[i]=Lf[a[r[i]-1]++]>>15-r[i]);return o}),wo=new ti(288);for(ft=0;ft<144;++ft)wo[ft]=8;var ft;for(ft=144;ft<256;++ft)wo[ft]=9;var ft;for(ft=256;ft<280;++ft)wo[ft]=7;var ft;for(ft=280;ft<288;++ft)wo[ft]=8;var ft,Gm=new ti(32);for(ft=0;ft<32;++ft)Gm[ft]=5;var ft;var bM=So(wo,9,1);var xM=So(Gm,5,1),Pf=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},mi=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},If=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},vM=function(r){return(r+7)/8|0},yM=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new ti(r.subarray(e,t))};var _M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],gi=function(r,e,t){var n=new Error(e||_M[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,gi),!t)throw n;return n},MM=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new ti(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ti(i*3));var c=function(Ce){var Ye=t.length;if(Ce>Ye){var rt=new ti(Math.max(Ye*2,Ce));rt.set(t),t=rt}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,b=e.m,m=e.n,g=i*8;do{if(!d){h=mi(r,u,1);var _=mi(r,u+1,3);if(u+=3,_)if(_==1)d=bM,p=xM,b=9,m=5;else if(_==2){var M=mi(r,u,31)+257,v=mi(r,u+10,15)+4,S=M+mi(r,u+5,31)+1;u+=14;for(var R=new ti(S),A=new ti(19),C=0;C<v;++C)A[pM[C]]=mi(r,u+C*3,7);u+=v*3;for(var D=Pf(A),N=(1<<D)-1,L=So(A,D,1),C=0;C<S;){var U=L[mi(r,u,N)];u+=U&15;var y=U>>4;if(y<16)R[C++]=y;else{var B=0,O=0;for(y==16?(O=3+mi(r,u,3),u+=2,B=R[C-1]):y==17?(O=3+mi(r,u,7),u+=3):y==18&&(O=11+mi(r,u,127),u+=7);O--;)R[C++]=B}}var J=R.subarray(0,M),H=R.subarray(M);b=Pf(J),m=Pf(H),d=So(J,b,1),p=So(H,m,1)}else gi(1);else{var y=vM(u)+4,x=r[y-4]|r[y-3]<<8,w=y+x;if(w>i){l&&gi(0);break}o&&c(f+x),t.set(r.subarray(y,w),f),e.b=f+=x,e.p=u=w*8,e.f=h;continue}if(u>g){l&&gi(0);break}}o&&c(f+131072);for(var j=(1<<b)-1,ee=(1<<m)-1,ye=u;;ye=u){var B=d[If(r,u)&j],we=B>>4;if(u+=B&15,u>g){l&&gi(0);break}if(B||gi(2),we<256)t[f++]=we;else if(we==256){ye=u,d=null;break}else{var q=we-254;if(we>264){var C=we-257,ne=km[C];q=mi(r,u,(1<<ne)-1)+zm[C],u+=ne}var de=p[If(r,u)&ee],Se=de>>4;de||gi(3),u+=de&15;var H=gM[Se];if(Se>3){var ne=Um[Se];H+=If(r,u)&(1<<ne)-1,u+=ne}if(u>g){l&&gi(0);break}o&&c(f+131072);var oe=f+q;if(f<H){var Le=s-H,yt=Math.min(H,oe);for(Le+f<0&&gi(3);f<yt;++f)t[f]=n[Le+f]}for(;f<oe;++f)t[f]=t[f-H]}}e.l=d,e.p=ye,e.b=f,e.f=h,d&&(h=1,e.m=b,e.d=p,e.n=m)}while(!h);return f!=t.length&&a?yM(t,0,f):t.subarray(0,f)};var SM=new ti(0);var wM=function(r,e){return((r[0]&15)!=8||r[0]>>4>7||(r[0]<<8|r[1])%31)&&gi(6,"invalid zlib data"),(r[1]>>5&1)==+!e&&gi(6,"invalid zlib data: "+(r[1]&32?"need":"unexpected")+" dictionary"),(r[1]>>3&4)+2};function Vm(r,e){return MM(r.subarray(wM(r,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var TM=typeof TextDecoder<"u"&&new TextDecoder,EM=0;try{TM.decode(SM,{stream:!0}),EM=1}catch{}function Wm(r,e,t){let n=t.length-r-1;if(e>=t[n])return n-1;if(e<=t[r])return r;let i=r,s=n,a=Math.floor((i+s)/2);for(;e<t[a]||e>=t[a+1];)e<t[a]?s=a:i=a,a=Math.floor((i+s)/2);return a}function AM(r,e,t,n){let i=[],s=[],a=[];i[0]=1;for(let o=1;o<=t;++o){s[o]=e-n[r+1-o],a[o]=n[r+o]-e;let l=0;for(let c=0;c<o;++c){let h=a[c+1],u=s[o-c],f=i[c]/(h+u);i[c]=l+h*f,l=u*f}i[o]=l}return i}function qm(r,e,t,n){let i=Wm(r,n,e),s=AM(i,n,r,e),a=new et(0,0,0,0);for(let o=0;o<=r;++o){let l=t[i-r+o],c=s[o],h=l.w*c;a.x+=l.x*h,a.y+=l.y*h,a.z+=l.z*h,a.w+=l.w*c}return a}function RM(r,e,t,n,i){let s=[];for(let u=0;u<=t;++u)s[u]=0;let a=[];for(let u=0;u<=n;++u)a[u]=s.slice(0);let o=[];for(let u=0;u<=t;++u)o[u]=s.slice(0);o[0][0]=1;let l=s.slice(0),c=s.slice(0);for(let u=1;u<=t;++u){l[u]=e-i[r+1-u],c[u]=i[r+u]-e;let f=0;for(let d=0;d<u;++d){let p=c[d+1],b=l[u-d];o[u][d]=p+b;let m=o[d][u-1]/o[u][d];o[d][u]=f+p*m,f=b*m}o[u][u]=f}for(let u=0;u<=t;++u)a[0][u]=o[u][t];for(let u=0;u<=t;++u){let f=0,d=1,p=[];for(let b=0;b<=t;++b)p[b]=s.slice(0);p[0][0]=1;for(let b=1;b<=n;++b){let m=0,g=u-b,_=t-b;u>=b&&(p[d][0]=p[f][0]/o[_+1][g],m=p[d][0]*o[g][_]);let y=g>=-1?1:-g,x=u-1<=_?b-1:t-u;for(let M=y;M<=x;++M)p[d][M]=(p[f][M]-p[f][M-1])/o[_+1][g+M],m+=p[d][M]*o[g+M][_];u<=_&&(p[d][b]=-p[f][b-1]/o[_+1][u],m+=p[d][b]*o[u][_]),a[b][u]=m;let w=f;f=d,d=w}}let h=t;for(let u=1;u<=n;++u){for(let f=0;f<=t;++f)a[u][f]*=h;h*=t-u}return a}function CM(r,e,t,n,i){let s=i<r?i:r,a=[],o=Wm(r,n,e),l=RM(o,n,r,s,e),c=[];for(let h=0;h<t.length;++h){let u=t[h].clone(),f=u.w;u.x*=f,u.y*=f,u.z*=f,c[h]=u}for(let h=0;h<=s;++h){let u=c[o-r].clone().multiplyScalar(l[h][0]);for(let f=1;f<=r;++f)u.add(c[o-r+f].clone().multiplyScalar(l[h][f]));a[h]=u}for(let h=s+1;h<=i+1;++h)a[h]=new et(0,0,0);return a}function PM(r,e){let t=1;for(let i=2;i<=r;++i)t*=i;let n=1;for(let i=2;i<=e;++i)n*=i;for(let i=2;i<=r-e;++i)n*=i;return t/n}function IM(r){let e=r.length,t=[],n=[];for(let s=0;s<e;++s){let a=r[s];t[s]=new P(a.x,a.y,a.z),n[s]=a.w}let i=[];for(let s=0;s<e;++s){let a=t[s].clone();for(let o=1;o<=s;++o)a.sub(i[s-o].clone().multiplyScalar(PM(s,o)*n[o]));i[s]=a.divideScalar(n[0])}return i}function Xm(r,e,t,n,i){let s=CM(r,e,t,n,i);return IM(s)}var Hc=class extends Dn{constructor(e,t,n,i,s){super();let a=t?t.length-1:0,o=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=i||0,this.endKnot=s||a;for(let l=0;l<o;++l){let c=n[l];this.controlPoints[l]=new et(c.x,c.y,c.z,c.w)}}getPoint(e,t=new P){let n=t,i=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=qm(this.degree,this.knots,this.controlPoints,i);return s.w!==1&&s.divideScalar(s.w),n.set(s.x,s.y,s.z)}getTangent(e,t=new P){let n=t,i=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=Xm(this.degree,this.knots,this.controlPoints,i,1);return n.copy(s[1]).normalize(),n}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new et(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var qe,zt,rn,Vc=class extends Nn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,n,i){let s=this,a=s.path===""?fi.extractUrlBase(e):s.path,o=new gs(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(s.path),o.setResponseType("arraybuffer"),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(l){try{t(s.parse(l,a))}catch(c){i?i(c):console.error(c),s.manager.itemError(e)}},n,i)}parse(e,t){if(DM(e))qe=new zf().parse(e);else{let i=Ym(e);if(!FM(i))throw new Error("THREE.FBXLoader: Unknown format.");if(jm(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+jm(i));qe=new Bf().parse(i)}let n=new Ji(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return n.setPriority(this.priority),n.setCache(this.cache),new kf(n,this.manager,this.trimAnimationClips).parse(qe)}},kf=class{constructor(e,t,n){this.textureLoader=e,this.manager=t,this.trimAnimationClips=n}parse(){zt=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),i=this.parseDeformers(),s=new Uf().parse(i);return this.parseScene(i,s,n),rn}parseConnections(){let e=new Map;return"Connections"in qe&&qe.Connections.connections.forEach(function(n){let i=n[0],s=n[1],a=n[2];e.has(i)||e.set(i,{parents:[],children:[]});let o={ID:s,relationship:a};e.get(i).parents.push(o),e.has(s)||e.set(s,{parents:[],children:[]});let l={ID:i,relationship:a};e.get(s).children.push(l)}),e}parseImages(){let e={},t={};if("Video"in qe.Objects){let n=qe.Objects.Video;for(let i in n){let s=n[i],a=parseInt(i);if(e[a]=s.RelativeFilename||s.Filename,"Content"in s){let o=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,l=typeof s.Content=="string"&&s.Content!=="";if(o||l){let c=this.parseImage(n[i]);t[s.RelativeFilename||s.Filename]=c}}}}for(let n in e){let i=e[n];t[i]!==void 0?e[n]=t[i]:e[n]=e[n].split("\\").pop()}return e}parseImage(e){let t=e.Content,n=e.RelativeFilename||e.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase(),s;switch(i){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let a=new Uint8Array(t);return URL.createObjectURL(new Blob([a],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in qe.Objects){let n=qe.Objects.Texture;for(let i in n){let s=this.parseTexture(n[i],e);t.set(parseInt(i),s)}}return t}parseTexture(e,t){let n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;let i=e.WrapModeU,s=e.WrapModeV,a=i!==void 0?i.value:0,o=s!==void 0?s.value:0;if(n.wrapS=a===0?Vn:Cn,n.wrapT=o===0?Vn:Cn,"Scaling"in e){let l=e.Scaling.value;n.repeat.x=l[0],n.repeat.y=l[1]}if("Translation"in e){let l=e.Translation.value;n.offset.x=l[0],n.offset.y=l[1]}return n}loadTexture(e,t){let n=e.FileName.split(".").pop().toLowerCase(),i=this.manager.getHandler(`.${n}`);i===null&&(i=this.textureLoader);let s=i.path;s||i.setPath(this.textureLoader.path);let a=zt.get(e.id).children,o;if(a!==void 0&&a.length>0&&t[a[0].ID]!==void 0&&(o=t[a[0].ID],(o.indexOf("blob:")===0||o.indexOf("data:")===0)&&i.setPath(void 0)),o===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Ut;let l=i.load(o);return i.setPath(s),l}parseMaterials(e){let t=new Map;if("Material"in qe.Objects){let n=qe.Objects.Material;for(let i in n){let s=this.parseMaterial(n[i],e);s!==null&&t.set(parseInt(i),s)}}return t}parseMaterial(e,t){let n=e.id,i=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!zt.has(n))return null;let a=this.parseParameters(e,t,n),o;switch(s.toLowerCase()){case"phong":o=new ms;break;case"lambert":o=new Za;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),o=new ms;break}return o.setValues(a),o.name=i,o}parseParameters(e,t,n){let i={};e.BumpFactor&&(i.bumpScale=e.BumpFactor.value),e.Diffuse?i.color=Oe.colorSpaceToWorking(new ie().fromArray(e.Diffuse.value),We):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(i.color=Oe.colorSpaceToWorking(new ie().fromArray(e.DiffuseColor.value),We)),e.DisplacementFactor&&(i.displacementScale=e.DisplacementFactor.value),e.Emissive?i.emissive=Oe.colorSpaceToWorking(new ie().fromArray(e.Emissive.value),We):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(i.emissive=Oe.colorSpaceToWorking(new ie().fromArray(e.EmissiveColor.value),We)),e.EmissiveFactor&&(i.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),i.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(i.opacity===1||i.opacity===0)&&(i.opacity=e.Opacity?parseFloat(e.Opacity.value):null,i.opacity===null&&(i.opacity=1)),i.opacity<1&&(i.transparent=!0),e.ReflectionFactor&&(i.reflectivity=e.ReflectionFactor.value),e.Shininess&&(i.shininess=e.Shininess.value),e.Specular?i.specular=Oe.colorSpaceToWorking(new ie().fromArray(e.Specular.value),We):e.SpecularColor&&e.SpecularColor.type==="Color"&&(i.specular=Oe.colorSpaceToWorking(new ie().fromArray(e.SpecularColor.value),We));let s=this;return zt.get(n).children.forEach(function(a){let o=a.relationship;switch(o){case"Bump":i.bumpMap=s.getTexture(t,a.ID);break;case"Maya|TEX_ao_map":i.aoMap=s.getTexture(t,a.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=s.getTexture(t,a.ID),i.map!==void 0&&(i.map.colorSpace=We);break;case"DisplacementColor":i.displacementMap=s.getTexture(t,a.ID);break;case"EmissiveColor":i.emissiveMap=s.getTexture(t,a.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=We);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=s.getTexture(t,a.ID);break;case"ReflectionColor":i.envMap=s.getTexture(t,a.ID),i.envMap!==void 0&&(i.envMap.mapping=Hr,i.envMap.colorSpace=We);break;case"SpecularColor":i.specularMap=s.getTexture(t,a.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=We);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=s.getTexture(t,a.ID),i.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",o);break}}),i}getTexture(e,t){return"LayeredTexture"in qe.Objects&&t in qe.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=zt.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in qe.Objects){let n=qe.Objects.Deformer;for(let i in n){let s=n[i],a=zt.get(parseInt(i));if(s.attrType==="Skin"){let o=this.parseSkeleton(a,n);o.ID=i,a.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),o.geometryID=a.parents[0].ID,e[i]=o}else if(s.attrType==="BlendShape"){let o={id:i};o.rawTargets=this.parseMorphTargets(a,n),o.id=i,a.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[i]=o}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let n=[];return e.children.forEach(function(i){let s=t[i.ID];if(s.attrType!=="Cluster")return;let a={ID:i.ID,indices:[],weights:[],transformLink:new be().fromArray(s.TransformLink.a)};"Indexes"in s&&(a.indices=s.Indexes.a,a.weights=s.Weights.a),n.push(a)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){let n=[];for(let i=0;i<e.children.length;i++){let s=e.children[i],a=t[s.ID],o={name:a.attrName,initialWeight:a.DeformPercent,id:a.id,fullWeights:a.FullWeights.a};if(a.attrType!=="BlendShapeChannel")return;o.geoID=zt.get(parseInt(s.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,n.push(o)}return n}parseScene(e,t,n){rn=new ot;let i=this.parseModels(e.skeletons,t,n),s=qe.Objects.Model,a=this;i.forEach(function(u){let f=s[u.ID];a.setLookAtProperties(u,f),zt.get(u.ID).parents.forEach(function(p){let b=i.get(p.ID);b!==void 0&&b.add(u)}),u.parent===null&&rn.add(u)}),this.addGlobalSceneSettings(),rn.traverse(function(u){if(u.userData.transformData){u.parent&&(u.userData.transformData.parentMatrix=u.parent.matrix,u.userData.transformData.parentMatrixWorld=u.parent.matrixWorld);let f=Km(u.userData.transformData);u.applyMatrix4(f),u.updateWorldMatrix()}});let o=this.parsePoseNodes(),l=new Set;for(let u in e.skeletons)e.skeletons[u].rawBones.forEach(function(f,d){let p=e.skeletons[u].bones[d];p&&l.add(p.ID)});let c=new be;rn.traverse(function(u){if(u.isBone&&u.ID!==void 0&&!l.has(u.ID)){let f=o[u.ID];f!==void 0&&(u.parent?(c.copy(u.parent.matrixWorld).invert(),c.multiply(f)):c.copy(f),c.decompose(u.position,u.quaternion,u.scale),u.updateMatrix(),u.matrixWorld.copy(f))}}),this.bindSkeleton(e.skeletons,t,i);let h=new Of(this.trimAnimationClips).parse();rn.children.length===1&&rn.children[0].isGroup&&(rn.children[0].animations=h,Object.assign(rn.children[0].userData,rn.userData),rn=rn.children[0]),rn.animations=h,"GlobalSettings"in qe&&"UpAxis"in qe.GlobalSettings&&qe.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),rn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,n){let i=new Map,s=qe.Objects.Model;for(let a in s){let o=parseInt(a),l=s[a],c=zt.get(o),h=this.buildSkeleton(c,e,o,l.attrName);if(!h){switch(l.attrType){case"Camera":h=this.createCamera(c);break;case"Light":h=this.createLight(c);break;case"Mesh":h=this.createMesh(c,t,n);break;case"NurbsCurve":h=this.createCurve(c,t);break;case"LimbNode":case"Root":h=new Wi;break;default:h=new ot;break}h.name=l.attrName?lt.sanitizeNodeName(l.attrName):"",h.userData.originalName=l.attrName,h.ID=o}this.getTransformData(h,l),i.set(o,h)}return i}buildSkeleton(e,t,n,i){let s=null;return e.parents.forEach(function(a){for(let o in t){let l=t[o];l.rawBones.forEach(function(c,h){if(c.ID===a.ID){let u=s;s=new Wi,s.matrixWorld.copy(c.transformLink),s.name=i?lt.sanitizeNodeName(i):"",s.userData.originalName=i,s.ID=n,l.bones[h]=s,u!==null&&s.add(u)}})}}),s}createCamera(e){let t,n;if(e.children.forEach(function(i){let s=qe.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)t=new dt;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let s=1;n.NearPlane!==void 0&&(s=n.NearPlane.value/1e3);let a=1e3;n.FarPlane!==void 0&&(a=n.FarPlane.value/1e3);let o=window.innerWidth,l=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(o=n.AspectWidth.value,l=n.AspectHeight.value);let c=o/l,h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);let u=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:t=new Nt(h,c,s,a),u!==null&&t.setFocalLength(u);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new dt;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),t=new dt;break}}return t}createLight(e){let t,n;if(e.children.forEach(function(i){let s=qe.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)t=new dt;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let s=16777215;n.Color!==void 0&&(s=Oe.colorSpaceToWorking(new ie().fromArray(n.Color.value),We));let a=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(a=0);let o=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?o=0:o=n.FarAttenuationEnd.value);let l=1;switch(i){case 0:t=new xs(s,a,o,l);break;case 1:t=new $i(s,a);break;case 2:let c=Math.PI/3,h=0;n.OuterAngle!==void 0?(c=Yt.degToRad(n.OuterAngle.value),n.InnerAngle!==void 0&&(h=1-n.InnerAngle.value/n.OuterAngle.value,h=Math.max(0,h))):n.InnerAngle!==void 0&&(c=Yt.degToRad(n.InnerAngle.value)),t=new ui(s,a,o,c,h,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),t=new xs(s,a);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let i,s=null,a=null,o=[];if(e.children.forEach(function(l){t.has(l.ID)&&(s=t.get(l.ID)),n.has(l.ID)&&o.push(n.get(l.ID))}),o.length>1?a=o:o.length>0?a=o[0]:(a=new ms({name:Nn.DEFAULT_MATERIAL_NAME,color:13421772}),o.push(a)),"color"in s.attributes&&o.forEach(function(l){l.vertexColors=!0}),s.groups.length>0){let l=!1;for(let c=0,h=s.groups.length;c<h;c++){let u=s.groups[c];(u.materialIndex<0||u.materialIndex>=o.length)&&(u.materialIndex=o.length,l=!0)}if(l){let c=new ms;o.push(c)}}return s.FBX_Deformer?(i=new zs(s,a),i.normalizeSkinWeights()):i=new Me(s,a),i}createCurve(e,t){let n=e.children.reduce(function(s,a){return t.has(a.ID)&&(s=t.get(a.ID)),s},null),i=new ps({name:Nn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new Xi(n,i)}getTransformData(e,t){let n={};"InheritType"in t&&(n.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?n.eulerOrder=To(t.RotationOrder.value):n.eulerOrder=To(0),"Lcl_Translation"in t&&(n.translation=t.Lcl_Translation.value),"PreRotation"in t&&(n.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(n.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(n.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(n.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(n.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(n.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(n.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){"LookAtProperty"in t&&zt.get(e.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){let s=qe.Objects.Model[i.ID];if("Lcl_Translation"in s){let a=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(a),rn.add(e.target)):e.lookAt(new P().fromArray(a))}}})}bindSkeleton(e,t,n){for(let i in e){let s=e[i],a=[];for(let l=0,c=s.bones.length;l<c;l++){let h=new be;s.bones[l]&&s.rawBones[l]&&h.copy(s.rawBones[l].transformLink).invert(),a.push(h)}zt.get(parseInt(s.ID)).parents.forEach(function(l){if(t.has(l.ID)){let c=l.ID;zt.get(c).parents.forEach(function(u){if(n.has(u.ID)){let f=n.get(u.ID);f.updateMatrixWorld(!0),f.bind(new Hs(s.bones,a),f.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in qe.Objects){let t=qe.Objects.Pose;for(let n in t)if(t[n].attrType==="BindPose"&&t[n].NbPoseNodes>0){let i=t[n].PoseNode;Array.isArray(i)?i.forEach(function(s){e[s.Node]=new be().fromArray(s.Matrix.a)}):e[i.Node]=new be().fromArray(i.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in qe){if("AmbientColor"in qe.GlobalSettings){let e=qe.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],i=e[2];if(t!==0||n!==0||i!==0){let s=new ie().setRGB(t,n,i,We);rn.add(new to(s,1))}}"UnitScaleFactor"in qe.GlobalSettings&&(rn.userData.unitScaleFactor=qe.GlobalSettings.UnitScaleFactor.value)}}},Uf=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in qe.Objects){let n=qe.Objects.Geometry;for(let i in n){let s=zt.get(parseInt(i)),a=this.parseGeometry(s,n[i],e);t.set(parseInt(i),a)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,n){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,n);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){let i=n.skeletons,s=[],a=e.parents.map(function(u){return qe.Objects.Model[u.ID]});if(a.length===0)return;let o=e.children.reduce(function(u,f){return i[f.ID]!==void 0&&(u=i[f.ID]),u},null);e.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&s.push(n.morphTargets[u.ID])});let l=a[0],c={};"RotationOrder"in l&&(c.eulerOrder=To(l.RotationOrder.value)),"InheritType"in l&&(c.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(c.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(c.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(c.scale=l.GeometricScaling.value);let h=Km(c);return this.genGeometry(t,o,s,h)}genGeometry(e,t,n,i){let s=new Ve;e.attrName&&(s.name=e.attrName);let a=this.parseGeoNode(e,t),o=this.genBuffers(a),l=new De(o.vertex,3);if(l.applyMatrix4(i),s.setAttribute("position",l),o.colors.length>0&&s.setAttribute("color",new De(o.colors,3)),t&&(s.setAttribute("skinIndex",new Us(o.weightsIndices,4)),s.setAttribute("skinWeight",new De(o.vertexWeights,4)),s.FBX_Deformer=t),o.normal.length>0){let c=new He().getNormalMatrix(i),h=new De(o.normal,3);h.applyNormalMatrix(c),s.setAttribute("normal",h)}if(o.uvs.forEach(function(c,h){let u=h===0?"uv":`uv${h}`;s.setAttribute(u,new De(o.uvs[h],2))}),a.material&&a.material.mappingType!=="AllSame"){let c=o.materialIndex[0],h=0;if(o.materialIndex.forEach(function(u,f){u!==c&&(s.addGroup(h,f-h,c),c=u,h=f)}),s.groups.length>0){let u=s.groups[s.groups.length-1],f=u.start+u.count;f!==o.materialIndex.length&&s.addGroup(f,o.materialIndex.length-f,c)}s.groups.length===0&&s.addGroup(0,o.materialIndex.length,o.materialIndex[0])}return this.addMorphTargets(s,e,n,i),s}parseGeoNode(e,t){let n={};if(n.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],n.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let i=0;for(;e.LayerElementUV[i];)e.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[i])),i++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(i,s){i.indices.forEach(function(a,o){n.weightTable[a]===void 0&&(n.weightTable[a]=[]),n.weightTable[a].push({id:s,weight:i.weights[o]})})})),n}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,i=0,s=!1,a=[],o=[],l=[],c=[],h=[],u=[],f=this;return e.vertexIndices.forEach(function(d,p){let b,m=!1;d<0&&(d=d^-1,m=!0);let g=[],_=[];if(a.push(d*3,d*3+1,d*3+2),e.color){let y=Gc(p,n,d,e.color);l.push(y[0],y[1],y[2])}if(e.skeleton){if(e.weightTable[d]!==void 0&&e.weightTable[d].forEach(function(y){_.push(y.weight),g.push(y.id)}),_.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let y=[0,0,0,0],x=[0,0,0,0];_.forEach(function(w,M){let v=w,S=g[M];x.forEach(function(R,A,C){if(v>R){C[A]=v,v=R;let D=y[A];y[A]=S,S=D}})}),g=y,_=x}for(;_.length<4;)_.push(0),g.push(0);for(let y=0;y<4;++y)h.push(_[y]),u.push(g[y])}if(e.normal){let y=Gc(p,n,d,e.normal);o.push(y[0],y[1],y[2])}e.material&&e.material.mappingType!=="AllSame"&&(b=Gc(p,n,d,e.material)[0],b<0&&(f.negativeMaterialIndices=!0,b=0)),e.uv&&e.uv.forEach(function(y,x){let w=Gc(p,n,d,y);c[x]===void 0&&(c[x]=[]),c[x].push(w[0]),c[x].push(w[1])}),i++,m&&(f.genFace(t,e,a,b,o,l,c,h,u,i),n++,i=0,a=[],o=[],l=[],c=[],h=[],u=[])}),t}getNormalNewell(e){let t=new P(0,0,0);for(let n=0;n<e.length;n++){let i=e[n],s=e[(n+1)%e.length];t.x+=(i.y-s.y)*(i.z+s.z),t.y+=(i.z-s.z)*(i.x+s.x),t.z+=(i.x-s.x)*(i.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),i=(Math.abs(t.z)>.5?new P(0,1,0):new P(0,0,1)).cross(t).normalize(),s=t.clone().cross(i).normalize();return{normal:t,tangent:i,bitangent:s}}flattenVertex(e,t,n){return new se(e.dot(t),e.dot(n))}genFace(e,t,n,i,s,a,o,l,c,h){let u;if(h>3){let f=[],d=t.baseVertexPositions||t.vertexPositions;for(let g=0;g<n.length;g+=3)f.push(new P(d[n[g]],d[n[g+1]],d[n[g+2]]));let{tangent:p,bitangent:b}=this.getNormalTangentAndBitangent(f),m=[];for(let g of f)m.push(this.flattenVertex(g,p,b));u=qa.triangulateShape(m,[])}else u=[[0,1,2]];for(let[f,d,p]of u)e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[p*3]]),e.vertex.push(t.vertexPositions[n[p*3+1]]),e.vertex.push(t.vertexPositions[n[p*3+2]]),t.skeleton&&(e.vertexWeights.push(l[f*4]),e.vertexWeights.push(l[f*4+1]),e.vertexWeights.push(l[f*4+2]),e.vertexWeights.push(l[f*4+3]),e.vertexWeights.push(l[d*4]),e.vertexWeights.push(l[d*4+1]),e.vertexWeights.push(l[d*4+2]),e.vertexWeights.push(l[d*4+3]),e.vertexWeights.push(l[p*4]),e.vertexWeights.push(l[p*4+1]),e.vertexWeights.push(l[p*4+2]),e.vertexWeights.push(l[p*4+3]),e.weightsIndices.push(c[f*4]),e.weightsIndices.push(c[f*4+1]),e.weightsIndices.push(c[f*4+2]),e.weightsIndices.push(c[f*4+3]),e.weightsIndices.push(c[d*4]),e.weightsIndices.push(c[d*4+1]),e.weightsIndices.push(c[d*4+2]),e.weightsIndices.push(c[d*4+3]),e.weightsIndices.push(c[p*4]),e.weightsIndices.push(c[p*4+1]),e.weightsIndices.push(c[p*4+2]),e.weightsIndices.push(c[p*4+3])),t.color&&(e.colors.push(a[f*3]),e.colors.push(a[f*3+1]),e.colors.push(a[f*3+2]),e.colors.push(a[d*3]),e.colors.push(a[d*3+1]),e.colors.push(a[d*3+2]),e.colors.push(a[p*3]),e.colors.push(a[p*3+1]),e.colors.push(a[p*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(i),e.materialIndex.push(i),e.materialIndex.push(i)),t.normal&&(e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2]),e.normal.push(s[d*3]),e.normal.push(s[d*3+1]),e.normal.push(s[d*3+2]),e.normal.push(s[p*3]),e.normal.push(s[p*3+1]),e.normal.push(s[p*3+2])),t.uv&&t.uv.forEach(function(b,m){e.uvs[m]===void 0&&(e.uvs[m]=[]),e.uvs[m].push(o[m][f*2]),e.uvs[m].push(o[m][f*2+1]),e.uvs[m].push(o[m][d*2]),e.uvs[m].push(o[m][d*2+1]),e.uvs[m].push(o[m][p*2]),e.uvs[m].push(o[m][p*2+1])})}addMorphTargets(e,t,n,i){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=i.clone().setPosition(0,0,0),a=this;n.forEach(function(o){o.rawTargets.forEach(function(l){let c=qe.Objects.Geometry[l.geoID];c!==void 0&&a.genMorphGeometry(e,t,c,s,l.name)})})}genMorphGeometry(e,t,n,i,s){let a=t.Vertices!==void 0?t.Vertices.a:[],o=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],l=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],h=e.attributes.position.count*3,u=new Float32Array(h);for(let b=0;b<c.length;b++){let m=c[b]*3;u[m]=l[b*3],u[m+1]=l[b*3+1],u[m+2]=l[b*3+2]}let f={vertexIndices:o,vertexPositions:u,baseVertexPositions:a},d=this.genBuffers(f),p=new De(d.vertex,3);p.name=s||n.attrName,p.applyMatrix4(i),e.morphAttributes.position.push(p)}parseNormals(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Normals.a,s=[];return n==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:i,indices:s,mappingType:t,referenceType:n}}parseUVs(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.UV.a,s=[];return n==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:i,indices:s,mappingType:t,referenceType:n}}parseVertexColors(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Colors.a,s=[];n==="IndexToDirect"&&(s=e.ColorIndex.a);for(let a=0,o=new ie;a<i.length;a+=4)o.fromArray(i,a),Oe.colorSpaceToWorking(o,We),o.toArray(i,a);return{dataSize:4,buffer:i,indices:s,mappingType:t,referenceType:n}}parseMaterialIndices(e){let t=e.MappingInformationType,n=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};let i=e.Materials.a,s=[];for(let a=0;a<i.length;++a)s.push(a);return{dataSize:1,buffer:i,indices:s,mappingType:t,referenceType:n}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new Ve;let n=t-1,i=e.KnotVector.a,s=[],a=e.Points.a;for(let u=0,f=a.length;u<f;u+=4)s.push(new et().fromArray(a,u));let o,l;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){o=n,l=i.length-1-o;for(let u=0;u<n;++u)s.push(s[u])}let h=new Hc(n,i,s,o,l).getPoints(s.length*12);return new Ve().setFromPoints(h)}},Of=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let n in t){let i=t[n],s=this.addClip(i);e.push(s)}return e}parseClips(){if(qe.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=qe.Objects.AnimationCurveNode,t=new Map;for(let n in e){let i=e[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:i.id,attr:i.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=qe.Objects.AnimationCurve;for(let n in t){let i={id:t[n].id,times:t[n].KeyTime.a.map(Df),values:t[n].KeyValueFloat.a},s=zt.get(i.id);if(s!==void 0){let a=s.parents[0].ID,o=s.parents[0].relationship;o.match(/X/)?e.get(a).curves.x=i:o.match(/Y/)?e.get(a).curves.y=i:o.match(/Z/)?e.get(a).curves.z=i:o.match(/DeformPercent/)&&e.has(a)&&(e.get(a).curves.morph=i)}}}parseAnimationLayers(e){let t=qe.Objects.AnimationLayer,n=new Map;for(let i in t){let s=[],a=zt.get(parseInt(i));a!==void 0&&(a.children.forEach(function(l,c){if(e.has(l.ID)){let h=e.get(l.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(s[c]===void 0){let u=zt.get(l.ID).parents.filter(function(d){return d.relationship!==void 0});if(u.length===0)return;let f=u[0].ID;if(f!==void 0){let d=qe.Objects.Model[f.toString()];if(d===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}let p={modelName:d.attrName?lt.sanitizeNodeName(d.attrName):"",ID:d.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};rn.traverse(function(b){b.ID===d.id&&(p.transform=b.matrix,b.userData.transformData&&(p.eulerOrder=b.userData.transformData.eulerOrder,b.userData.transformData.rotation&&(p.initialRotation=b.userData.transformData.rotation)))}),p.transform||(p.transform=new be),"PreRotation"in d&&(p.preRotation=d.PreRotation.value),"PostRotation"in d&&(p.postRotation=d.PostRotation.value),s[c]=p}}s[c]&&(s[c][h.attr]=h)}else if(h.curves.morph!==void 0){if(s[c]===void 0){let u=zt.get(l.ID).parents.filter(function(_){return _.relationship!==void 0});if(u.length===0)return;let f=u[0].ID,d=zt.get(f).parents[0].ID,p=zt.get(d).parents[0].ID,b=zt.get(p).parents[0].ID,m=qe.Objects.Model[b],g={modelName:m.attrName?lt.sanitizeNodeName(m.attrName):"",morphName:qe.Objects.Deformer[f].attrName};s[c]=g}s[c][h.attr]=h}}}),n.set(parseInt(i),s))}return n}parseAnimStacks(e){let t=qe.Objects.AnimationStack,n={};for(let i in t){let s=zt.get(parseInt(i)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let a=e.get(s[0].ID),o=t[i];n[i]={name:o.attrName,layer:a,localStart:o.LocalStart!==void 0?Df(Number(o.LocalStart.value)):0,localStop:o.LocalStop!==void 0?Df(Number(o.LocalStop.value)):0}}return n}addClip(e){let t=[],n=this;return e.layer.forEach(function(i){t=t.concat(n.generateTracks(i))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new qs(e.name,-1,t)}trimTracks(e,t,n){let i=Math.fround(t),s=Math.fround(n),a=[];for(let o=0;o<e.length;o++){let l=e[o],c=l.getValueSize(),h=[],u=[];for(let f=0;f<l.times.length;f++){let d=l.times[f];if(!(d<i||d>s)){h.push(d-i);for(let p=0;p<c;p++)u.push(l.values[f*c+p])}}h.length!==0&&(l.times=new Float32Array(h),l.values=new Float32Array(u),a.push(l))}return a}generateTracks(e){let t=[],n=new P,i=new P;if(e.transform&&e.transform.decompose(n,new ht,i),n=n.toArray(),i=i.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,n,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,i,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,n,i){let s=this.getTimesForAllAxes(t),a=this.getKeyframeTrackValues(s,t,n);return new wi(e+"."+i,s,a)}generateRotationTrack(e,t,n,i,s,a){let o,l;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let d=this.getTimesForAllAxes(t);if(d.length>0){let p=a||[0,0,0],b=this.synchronizeCurve(t.x,d,p[0]),m=this.synchronizeCurve(t.y,d,p[1]),g=this.synchronizeCurve(t.z,d,p[2]),_=this.interpolateRotations(b,m,g,s);o=_[0],l=_[1]}}let c=To(0);n!==void 0&&(n=n.map(Yt.degToRad),n.push(c),n=new Qt().fromArray(n),n=new ht().setFromEuler(n)),i!==void 0&&(i=i.map(Yt.degToRad),i.push(c),i=new Qt().fromArray(i),i=new ht().setFromEuler(i).invert());let h=new ht,u=new Qt,f=[];if(!(!l||!o)){for(let d=0;d<l.length;d+=3)u.set(l[d],l[d+1],l[d+2],s),h.setFromEuler(u),n!==void 0&&h.premultiply(n),i!==void 0&&h.multiply(i),d>2&&new ht().fromArray(f,(d-3)/3*4).dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),h.toArray(f,d/3*4);return new hi(e+".quaternion",o,f)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,n=t.values.map(function(s){return s/100}),i=rn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new ci(e.modelName+".morphTargetInfluences["+i+"]",t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(n,i){return n-i}),t.length>1){let n=1,i=t[0];for(let s=1;s<t.length;s++){let a=t[s];a!==i&&(t[n]=a,i=a,n++)}t=t.slice(0,n)}return t}getKeyframeTrackValues(e,t,n){let i=n,s=[],a=-1,o=-1,l=-1;return e.forEach(function(c){if(t.x&&(a=t.x.times.indexOf(c)),t.y&&(o=t.y.times.indexOf(c)),t.z&&(l=t.z.times.indexOf(c)),a!==-1){let h=t.x.values[a];s.push(h),i[0]=h}else s.push(i[0]);if(o!==-1){let h=t.y.values[o];s.push(h),i[1]=h}else s.push(i[1]);if(l!==-1){let h=t.z.values[l];s.push(h),i[2]=h}else s.push(i[2])}),s}synchronizeCurve(e,t,n){if(e===void 0)return{times:t,values:t.map(()=>n)};if(e.times.length===t.length)return e;let i=[];for(let s=0;s<t.length;s++)i.push(this.sampleCurveValue(e,t[s],n));return{times:t,values:i}}sampleCurveValue(e,t,n){let i=e.times,s=e.values;if(t<=i[0])return s[0];if(t>=i[i.length-1])return s[s.length-1];for(let a=0;a<i.length-1;a++)if(t>=i[a]&&t<=i[a+1]){if(i[a]===t)return s[a];let o=(t-i[a])/(i[a+1]-i[a]);return s[a]*(1-o)+s[a+1]*o}return n}interpolateRotations(e,t,n,i){let s=[],a=[];s.push(e.times[0]),a.push(Yt.degToRad(e.values[0])),a.push(Yt.degToRad(t.values[0])),a.push(Yt.degToRad(n.values[0]));for(let o=1;o<e.values.length;o++){let l=[e.values[o-1],t.values[o-1],n.values[o-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;let c=l.map(Yt.degToRad),h=[e.values[o],t.values[o],n.values[o]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;let u=h.map(Yt.degToRad),f=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],d=[Math.abs(f[0]),Math.abs(f[1]),Math.abs(f[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){let b=Math.max(...d)/180,m=new Qt(...c,i),g=new Qt(...u,i),_=new ht().setFromEuler(m),y=new ht().setFromEuler(g);_.dot(y)<0&&y.set(-y.x,-y.y,-y.z,-y.w);let x=e.times[o-1],w=e.times[o]-x,M=new ht,v=new Qt;for(let S=0;S<1;S+=1/b)M.copy(_.clone().slerp(y.clone(),S)),s.push(x+S*w),v.setFromQuaternion(M,i),a.push(v.x),a.push(v.y),a.push(v.z)}else s.push(e.times[o]),a.push(Yt.degToRad(e.values[o])),a.push(Yt.degToRad(t.values[o])),a.push(Yt.degToRad(n.values[o]))}return[s,a]}},Bf=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=new qc,this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,n=e.split(/[\r\n]+/);return n.forEach(function(i,s){let a=i.match(/^[\s\t]*;/),o=i.match(/^[\s\t]*$/);if(a||o)return;let l=i.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(t.currentIndent-1)+"}}");l?t.parseNodeBegin(i,l):c?t.parseNodeProperty(i,c,n[++s]):h?t.popStack():i.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(e,t){let n=t[1].trim().replace(/^"/,"").replace(/"$/,""),i=t[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),s={name:n},a=this.parseNodeAttr(i),o=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,s):n in o?(n==="PoseNode"?o.PoseNode.push(s):o[n].id!==void 0&&(o[n]={},o[n][o[n].id]=o[n]),a.id!==""&&(o[n][a.id]=s)):typeof a.id=="number"?(o[n]={},o[n][a.id]=s):n!=="Properties70"&&(n==="PoseNode"?o[n]=[s]:o[n]=s),typeof a.id=="number"&&(s.id=a.id),a.name!==""&&(s.attrName=a.name),a.type!==""&&(s.attrType=a.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n="",i="";return e.length>1&&(n=e[1].replace(/^(\w+)::/,""),i=e[2]),{id:t,name:n,type:i}}parseNodeProperty(e,t,n){let i=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&s===","&&(s=n.replace(/"/g,"").replace(/,$/,"").trim());let a=this.getCurrentNode();if(a.name==="Properties70"){this.parseNodeSpecialProperty(e,i,s);return}if(i==="C"){let l=s.split(",").slice(1),c=parseInt(l[0]),h=parseInt(l[1]),u=s.split(",").slice(3);u=u.map(function(f){return f.trim().replace(/^"/,"")}),i="connections",s=[c,h],kM(s,u),a[i]===void 0&&(a[i]=[])}i==="Node"&&(a.id=s),i in a&&Array.isArray(a[i])?a[i].push(s):i!=="a"?a[i]=s:a.a=s,this.setCurrentProp(a,i),i==="a"&&s.slice(-1)!==","&&(a.a=Nf(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Nf(t.a))}parseNodeSpecialProperty(e,t,n){let i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=i[0],a=i[1],o=i[2],l=i[3],c=i[4];switch(a){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=Nf(c);break}this.getPrevNode()[s]={type:a,type2:o,flag:l,value:c},this.setCurrentProp(this.getPrevNode(),s)}},zf=class{parse(e){let t=new Wc(e);t.skip(23);let n=t.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);let i=new qc;for(;!this.endOfContent(t);){let s=this.parseNode(t,n);s!==null&&i.add(s.name,s)}return i}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let n={},i=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let a=e.getUint8(),o=e.getString(a);if(i===0)return null;let l=[];for(let f=0;f<s;f++)l.push(this.parseProperty(e));let c=l.length>0?l[0]:"",h=l.length>1?l[1]:"",u=l.length>2?l[2]:"";for(n.singleProperty=s===1&&e.getOffset()===i;i>e.getOffset();){let f=this.parseNode(e,t);f!==null&&this.parseSubNode(o,n,f)}return n.propertyList=l,typeof c=="number"&&(n.id=c),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),o!==""&&(n.name=o),n}parseSubNode(e,t,n){if(n.singleProperty===!0){let i=n.propertyList[0];Array.isArray(i)?(t[n.name]=n,n.a=i):t[n.name]=i}else if(e==="Connections"&&n.name==="C"){let i=[];n.propertyList.forEach(function(s,a){a!==0&&i.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(s){t[s]=n[s]});else if(e==="Properties70"&&n.name==="P"){let i=n.propertyList[0],s=n.propertyList[1],a=n.propertyList[2],o=n.propertyList[3],l;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?l=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:l=n.propertyList[4],t[i]={type:s,type2:a,flag:o,value:l}}else t[n.name]===void 0?typeof n.id=="number"?(t[n.name]={},t[n.name][n.id]=n):t[n.name]=n:n.name==="PoseNode"?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){let t=e.getString(1),n;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return n=e.getUint32(),e.getArrayBuffer(n);case"S":return n=e.getUint32(),e.getString(n);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let i=e.getUint32(),s=e.getUint32(),a=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(i);case"d":return e.getFloat64Array(i);case"f":return e.getFloat32Array(i);case"i":return e.getInt32Array(i);case"l":return e.getInt64Array(i)}let o=Vm(new Uint8Array(e.getArrayBuffer(a))),l=new Wc(o.buffer);switch(t){case"b":case"c":return l.getBooleanArray(i);case"d":return l.getFloat64Array(i);case"f":return l.getFloat32Array(i);case"i":return l.getInt32Array(i);case"l":return l.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},Wc=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,t,i)),this._textDecoder.decode(n)}},qc=class{add(e,t){this[e]=t}};function DM(r){let e="Kaydara FBX Binary  \0";return r.byteLength>=e.length&&e===Ym(r,0,e.length)}function FM(r){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function n(i){let s=r[i-1];return r=r.slice(t+i),t++,s}for(let i=0;i<e.length;++i)if(n(1)===e[i])return!1;return!0}function jm(r){let e=/FBXVersion: (\d+)/,t=r.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Df(r){return r/46186158e3}var NM=[];function Gc(r,e,t,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=r;break;case"ByPolygon":i=e;break;case"ByVertice":i=t;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);let s=i*n.dataSize,a=s+n.dataSize;return UM(NM,n.buffer,s,a)}var Ff=new Qt,Qr=new P;function Km(r){let e=new be,t=new be,n=new be,i=new be,s=new be,a=new be,o=new be,l=new be,c=new be,h=new be,u=new be,f=new be,d=r.inheritType?r.inheritType:0;r.translation&&e.setPosition(Qr.fromArray(r.translation));let p=To(0);if(r.preRotation){let C=r.preRotation.map(Yt.degToRad);C.push(p),t.makeRotationFromEuler(Ff.fromArray(C))}if(r.rotation){let C=r.rotation.map(Yt.degToRad);C.push(r.eulerOrder||p),n.makeRotationFromEuler(Ff.fromArray(C))}if(r.postRotation){let C=r.postRotation.map(Yt.degToRad);C.push(p),i.makeRotationFromEuler(Ff.fromArray(C)),i.invert()}r.scale&&s.scale(Qr.fromArray(r.scale)),r.scalingOffset&&o.setPosition(Qr.fromArray(r.scalingOffset)),r.scalingPivot&&a.setPosition(Qr.fromArray(r.scalingPivot)),r.rotationOffset&&l.setPosition(Qr.fromArray(r.rotationOffset)),r.rotationPivot&&c.setPosition(Qr.fromArray(r.rotationPivot)),r.parentMatrixWorld&&(u.copy(r.parentMatrix),h.copy(r.parentMatrixWorld));let b=t.clone().multiply(n).multiply(i),m=new be;m.extractRotation(h);let g=new be;g.copyPosition(h);let _=g.clone().invert().multiply(h),y=m.clone().invert().multiply(_),x=s,w=new be;if(d===0)w.copy(m).multiply(b).multiply(y).multiply(x);else if(d===1)w.copy(m).multiply(y).multiply(b).multiply(x);else{let D=new be().scale(new P().setFromMatrixScale(u)).clone().invert(),N=y.clone().multiply(D);w.copy(m).multiply(b).multiply(N).multiply(x)}let M=c.clone().invert(),v=a.clone().invert(),S=e.clone().multiply(l).multiply(c).multiply(t).multiply(n).multiply(i).multiply(M).multiply(o).multiply(a).multiply(s).multiply(v),R=new be().copyPosition(S),A=h.clone().multiply(R);return f.copyPosition(A),S=f.clone().multiply(w),S.premultiply(h.invert()),S}function To(r){r=r||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return r===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[r]}function Nf(r){return r.split(",").map(function(t){return parseFloat(t)})}function Ym(r,e,t){return e===void 0&&(e=0),t===void 0&&(t=r.byteLength),new TextDecoder().decode(new Uint8Array(r,e,t))}function kM(r,e){for(let t=0,n=r.length,i=e.length;t<i;t++,n++)r[n]=e[t]}function UM(r,e,t,n){for(let i=t,s=0;i<n;i++,s++)r[s]=e[i];return r}var Jm=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(g){s=g.instance,s.exports.__wasm_call_ctors()});function o(g){for(var _=new Uint8Array(g.length),y=0;y<g.length;++y){var x=g.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var w=0,y=0;y<g.length;++y)_[w++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,w)}function l(g,_,y,x,w,M,v){var S=g.exports.sbrk,R=x+3&-4,A=S(R*w),C=S(M.length),D=new Uint8Array(g.exports.memory.buffer);D.set(M,C);var N=_(A,x,w,C,M.length);if(N==0&&v&&v(A,R,w),y.set(D.subarray(A,A+x*w)),S(A-S(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(g){var _={object:new Worker(g),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function p(g){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),w=u.length;w<g;++w)u[w]=d(x);for(var w=g;w<u.length;++w)u[w].object.postMessage({});u.length=g,URL.revokeObjectURL(x)}function b(g,_,y,x,w){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(S,R){var A=new Uint8Array(y),C=++f;M.pending+=g,M.requests[C]={resolve:S,reject:R},M.object.postMessage({id:C,count:g,size:_,source:A,mode:x,filter:w},[A.buffer])})}function m(g){var _=g.data;self.ready.then(function(y){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);l(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,_,y,x,w){l(s,s.exports.meshopt_decodeVertexBuffer,g,_,y,x,s.exports[c[w]])},decodeIndexBuffer:function(g,_,y,x){l(s,s.exports.meshopt_decodeIndexBuffer,g,_,y,x)},decodeIndexSequence:function(g,_,y,x){l(s,s.exports.meshopt_decodeIndexSequence,g,_,y,x)},decodeGltfBuffer:function(g,_,y,x,w,M){l(s,s.exports[h[w]],g,_,y,x,s.exports[c[M]])},decodeGltfBufferAsync:function(g,_,y,x,w){return u.length>0?b(g,_,y,h[x],c[w]):a.then(function(){var M=new Uint8Array(g*_);return l(s,s.exports[h[x]],M,g,_,y,s.exports[c[w]]),M})}}})();var Xc=window.__ASSETS=window.__ASSETS||{},Hf=new Map;function Gf(r){if(Hf.has(r))return Hf.get(r);let e=new Promise((t,n)=>{let i=document.createElement("script");i.src=r,i.async=!0,i.onload=()=>t(),i.onerror=()=>n(new Error("Could not load "+r)),document.head.appendChild(i)});return Hf.set(r,e),e}function OM(r){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(r).buffer;let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function Zm(r,e=()=>{}){let t=0,n=setInterval(()=>{t=Math.min(.92,t+(.95-t)*.06),e(t)},120);try{Xc[r]||await Gf(r+".js");let i=Xc[r];if(!i)throw new Error("Asset missing: "+r);let s=typeof i=="string"?OM(i):i;return Xc[r]=s,e(1),s}finally{clearInterval(n)}}function $m(r){return Xc[r]||r}var BM="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",zM=new Ji,Vf=new Map;function Qm(r,e=!0){let t=r+e;if(Vf.has(t))return Vf.get(t);let n=zM.load($m(r));return n.colorSpace=e?We:Xn,n.anisotropy=4,n.flipY=!0,Vf.set(t,n),n}function HM(){let r=t=>new un(t),e=t=>new Be(t);return{pianoBlack:r({name:"pianoBlack",color:328965,metalness:.1,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),chrome:e({name:"chrome",color:15132390,metalness:1,roughness:.06}),mirror:e({name:"mirror",color:13620182,metalness:1,roughness:.02}),blackChrome:e({name:"blackChrome",color:1776413,metalness:1,roughness:.15}),aluminium:e({name:"aluminium",color:10132122,metalness:1,roughness:.3}),chassis:e({name:"chassis",color:657930,metalness:.2,roughness:.85}),satinBlack:e({name:"satinBlack",color:526344,metalness:.1,roughness:.55}),roughPlastic:e({name:"roughPlastic",color:723723,metalness:0,roughness:.8}),tire:e({name:"tire",color:1118481,metalness:0,roughness:.92}),disc:e({name:"disc",color:5592405,metalness:1,roughness:.35}),caliper:e({name:"caliper",color:2763306,metalness:.5,roughness:.35}),clearGlass:r({name:"clearGlass",color:16777215,metalness:0,roughness:0,transparent:!0,opacity:.12,depthWrite:!1,envMapIntensity:1.5}),tintGlass:r({name:"tintGlass",color:658446,metalness:.2,roughness:.02,transparent:!0,opacity:.72,depthWrite:!1,envMapIntensity:1.6}),brake:r({name:"brakeGlass",color:5898240,metalness:0,roughness:.15,transparent:!0,opacity:.85,emissive:16715792,emissiveIntensity:.15,clearcoat:1}),headlight:e({name:"headlight",color:16053492,metalness:.3,roughness:.2,emissive:16774368,emissiveIntensity:.25}),rimDark:e({name:"rimDark",color:1118481,metalness:.8,roughness:.25})}}function eg(r){return new un({name:r,color:1118481,metalness:.6,roughness:.3,clearcoat:1,clearcoatRoughness:.03})}function Wf(r,e){let t=_s[e]||_s.onyx;r.color.set(t.color),r.metalness=t.metal,r.roughness=t.rough,r.clearcoat=t.cc,r.needsUpdate=!0}function ng(r,e){let t=tr[e]||tr.silver;r.color.set(t.color),r.metalness=t.metal,r.roughness=t.rough}function GM(r,e,t,n){let i=(o,l={})=>new Be(Object.assign({map:Qm(n.texPath+o),metalness:.1,roughness:.55},l)),s=t._cache,a=o=>{let l=o.name;if(s[l])return s[l];let c;switch(l){case"M:phong4SG1":c=t.paintPrimary;break;case"M:phong6SG1":c=t.paintSecondary;break;case"M:phong5SG1":c=e.pianoBlack;break;case"M:phong7SG1":c=e.chrome;break;case"M:phong20SG1":c=e.mirror;break;case"M:phong16SG1":c=e.blackChrome;break;case"M:phong8SG1":c=e.chassis;break;case"M:phong9SG1":c=e.satinBlack;break;case"M:phong10SG1":c=e.pianoBlack;break;case"M:phong12SG1":c=e.roughPlastic;break;case"M:phong3SG1":c=t.brake;break;case"M:phong2SG1":c=e.clearGlass;break;case"M:phong13SG1":c=e.tintGlass;break;case"M:phong21SG1":case"rim_1":c=e.rimDark;break;case"M:phong22SG1":c=t.rim;break;case"Material #2125663091":c=e.tire;break;case"Material #2125663092":c=e.disc;break;case"Material #2125663093":c=e.caliper;break;case"M:phong18SG1":c=i("Car_MercedesBenz_MaybachSClass_2021_InteriorTiledSimple_D.png",{roughness:.7});break;case"M:phong1SG1":c=i("Badge_D.png",{alphaTest:.5,metalness:.7,roughness:.25});break;case"M:phong19SG1":c=i("Car_MercedesBenz_MaybachSClass_2021_LBucket_SetB_D.png",{roughness:.3}),t.tailBucket=c;break;case"M:phong23SG1":c=i("RimBadge_D.png",{alphaTest:.5,metalness:.8,roughness:.2});break;case"M:phong17SG1":c=i("GrilleA_D.png",{alphaTest:.4,metalness:.9,roughness:.2});break;case"M:phong11SG1":c=i("Car_MercedesBenz_MaybachSClass_2021_LBucket_SetA_D.png",{roughness:.25,metalness:.3,emissiveMap:Qm(n.texPath+"LBucket_Emissive.png"),emissive:16773852,emissiveIntensity:.4}),t.headlightMats.push(c);break;case"M:phong14SG1":c=i("Interior_D.png",{alphaTest:.5,roughness:.65});break;case"M:phong15SG1":c=i("Engine_D.png",{alphaTest:.5,roughness:.6});break;default:c=new Be({color:o.color?o.color.clone():3355443,roughness:.5,metalness:.2,transparent:o.transparent,opacity:o.opacity})}return s[l]=c,c};r.material=Array.isArray(r.material)?r.material.map(a):a(r.material)}function VM(r,e,t){let n=t._cache,i=s=>{let a=s.name;if(n[a])return n[a];let o;switch(a){case"Car_Paint_With_Flakes":case"Car_Paint":o=t.paintPrimary;break;case"Car_paint":o=e.pianoBlack;break;case"Car_chrome":o=e.chrome;break;case"Car_plastic_dark":o=e.satinBlack;break;case"Glass":o=e.tintGlass;break;case"Red_car_lights_glass":case"Material.001":o=t.brake;break;case"Car_Paint.001":o=t.headlight,t.headlightMats.push(o);break;case"Material.006":o=e.aluminium;break;case"Material_2125663092":o=e.disc;break;case"Material_2125663093":o=e.caliper;break;default:o=s,o.isMeshStandardMaterial&&(o.envMapIntensity=1)}return n[a]=o,o};r.material=Array.isArray(r.material)?r.material.map(i):i(r.material)}function WM(r){let e=new Ve;for(let t of Object.keys(r.attributes)){let n=r.attributes[t],i=n.count,s=n.itemSize,a=new Float32Array(i*s);for(let o=0;o<i;o++)a[o*s]=n.getX(o),s>1&&(a[o*s+1]=n.getY(o)),s>2&&(a[o*s+2]=n.getZ(o)),s>3&&(a[o*s+3]=n.getW(o));e.setAttribute(t,new Ke(a,s))}r.index&&e.setIndex(r.index.clone());for(let t of r.groups)e.addGroup(t.start,t.count,t.materialIndex);return e}function tg(r){let e=r.groups;if(e.length<=1)return r;let t=[...new Set(e.map(c=>c.materialIndex))].sort((c,h)=>c-h);if(t.length===e.length)return r;if(r.index){let c=r.index.array,h=new c.constructor(c.length),u=0,f=[];for(let d of t){let p=u;for(let b of e)b.materialIndex===d&&(h.set(c.subarray(b.start,b.start+b.count),u),u+=b.count);f.push({start:p,count:u-p,materialIndex:d})}return r.setIndex(new Ke(h.subarray(0,u),1)),r.clearGroups(),f.forEach(d=>r.addGroup(d.start,d.count,d.materialIndex)),r}let n=Object.keys(r.attributes),i=e.reduce((c,h)=>c+h.count,0),s={};for(let c of n){let h=r.attributes[c];s[c]=new Float32Array(i*h.itemSize)}let a=0,o=[];for(let c of t){let h=a;for(let u of e)if(u.materialIndex===c){for(let f of n){let d=r.attributes[f],p=d.itemSize;if(d.isInterleavedBufferAttribute||d.normalized||!(d.array instanceof Float32Array))for(let b=0;b<u.count;b++)for(let m=0;m<p;m++)s[f][(a+b)*p+m]=d.getComponent?d.getComponent(u.start+b,m):[d.getX,d.getY,d.getZ,d.getW][m].call(d,u.start+b);else s[f].set(d.array.subarray(u.start*p,(u.start+u.count)*p),a*p)}a+=u.count}o.push({start:h,count:a-h,materialIndex:c})}let l=new Ve;for(let c of n)l.setAttribute(c,new Ke(s[c],r.attributes[c].itemSize));return o.forEach(c=>l.addGroup(c.start,c.count,c.materialIndex)),r.dispose(),l}function qM(r,e){r.updateWorldMatrix(!0,!1);let t=WM(r.geometry);t.index&&(t=t.toNonIndexed()),t.applyMatrix4(r.matrixWorld);let n=t.attributes.position,i=Object.keys(t.attributes),s=t.groups.length?t.groups:[{start:0,count:n.count,materialIndex:0}],a={},o=new P;for(let c of s){let h=Math.floor(c.start/3),u=Math.floor((c.start+c.count)/3);for(let f=h;f<u;f++){let d=f*3;o.set((n.getX(d)+n.getX(d+1)+n.getX(d+2))/3,(n.getY(d)+n.getY(d+1)+n.getY(d+2))/3,(n.getZ(d)+n.getZ(d+1)+n.getZ(d+2))/3);let p=e(o),b=a[p];b||(b=a[p]={data:{},groups:[],verts:0},i.forEach(g=>b.data[g]=[]));for(let g of i){let _=t.attributes[g],y=_.itemSize,x=_.array;for(let w=0;w<3*y;w++)b.data[g].push(x[d*y+w])}let m=b.groups[b.groups.length-1];m&&m.materialIndex===c.materialIndex&&m.start+m.count===b.verts?m.count+=3:b.groups.push({start:b.verts,count:3,materialIndex:c.materialIndex}),b.verts+=3}}let l={};for(let c of Object.keys(a)){let h=a[c],u=new Ve;for(let f of i)u.setAttribute(f,new De(h.data[f],t.attributes[f].itemSize));Array.isArray(r.material)&&h.groups.forEach(f=>u.addGroup(f.start,f.count,f.materialIndex)),l[c]=u}return t.dispose(),l}async function ig(r,e=()=>{}){let t=new kr;t.setURLModifier(s=>/\.(png|jpe?g|tga|bmp|dds|tiff?|psd)$/i.test(s)&&!s.startsWith("data:")?BM:s),r.texPack&&await Gf(r.texPack);let n=await Zm(r.url,e);await new Promise(s=>setTimeout(s,30));let i;if(r.loader==="fbx")i=new Vc(t).parse(n,"");else{let s=new Oc(t);s.setMeshoptDecoder(Jm),i=(await s.parseAsync(n,"")).scene}return e(1),XM(i,r)}function XM(r,e){let t=HM(),n={_cache:{},paintPrimary:eg("paintPrimary"),paintSecondary:eg("paintSecondary"),rim:new Be({name:"rim",color:12303291,metalness:1,roughness:.18}),brake:t.brake.clone(),headlight:t.headlight.clone(),headlightMats:[]},i=new ot;i.add(r),i.rotation.y=e.rotY||0;let s=new Set(e.hide||[]),a=new Set([...e.wheels.spin,...e.wheels.steerOnly]),o=new Set(e.wheels.tire),l=new Set(e.wheels.spin),c=[],h=[];r.traverse(R=>{if(R.isMesh){if(s.has(R.name)){c.push(R);return}e.loader==="fbx"?GM(R,t,n,e):VM(R,t,n),R.castShadow=!0,R.receiveShadow=!0,Array.isArray(R.material)&&R.geometry.groups.length>R.material.length&&(R.geometry=tg(R.geometry)),a.has(R.name)&&h.push(R)}}),c.forEach(R=>R.parent.remove(R)),i.updateMatrixWorld(!0);let u=new gn;h.filter(R=>o.has(R.name)).forEach(R=>u.expandByObject(R,!0));let f=u.getCenter(new P);i.position.set(-f.x,-u.min.y,-f.z),i.updateMatrixWorld(!0);let d=R=>(R.z>0?"F":"R")+(R.x>0?"L":"R"),p={FL:[],FR:[],RL:[],RR:[]};for(let R of h){let A=qM(R,d);for(let C of Object.keys(A)){let D=R.material;o.has(R.name)&&(D=Array.isArray(D)?D.map(()=>t.tire):t.tire),p[C].push({geom:A[C],mat:D,spin:l.has(R.name),tire:o.has(R.name)})}R.parent.remove(R),R.geometry.dispose()}let b=new ot;b.name=e.id,b.rotation.order="YXZ";let m=.55,g=new ot;g.position.y=m,g.rotation.order="YXZ";let _=new ot;_.position.y=-m,_.add(i),g.add(_),b.add(g);let y={};for(let R of Object.keys(p)){let A=new gn;p[R].filter(B=>B.tire).forEach(B=>{B.geom.computeBoundingBox(),A.union(B.geom.boundingBox)}),A.isEmpty()&&p[R].forEach(B=>{B.geom.computeBoundingBox(),A.union(B.geom.boundingBox)});let C=A.getCenter(new P),D=A.getSize(new P),N=new ot;N.position.copy(C);let L=new ot;N.add(L);let U=new ot;L.add(U);for(let B of p[R]){B.geom.translate(-C.x,-C.y,-C.z),B.geom.computeBoundingSphere(),Array.isArray(B.mat)&&(B.geom=tg(B.geom));let O=new Me(B.geom,B.mat);O.castShadow=!0,(B.spin?U:L).add(O)}b.add(N),y[R]={root:N,steer:L,spin:U,baseY:C.y,radius:D.y/2,x:C.x,z:C.z}}b.updateMatrixWorld(!0);let x=new gn().setFromObject(_,!0),w=x.getSize(new P),M=(y.FL.z+y.FR.z)/2,v=(y.RL.z+y.RR.z)/2,S={cfg:e,group:b,bodyPivot:g,body:_,wheels:y,refs:n,lib:t,pivotY:m,wheelbase:M-v,axleF:M,axleR:v,track:Math.abs(y.FL.x-y.FR.x),radius:(y.FL.radius+y.RL.radius)/2,length:w.z,width:w.x,height:w.y,front:x.max.z,rear:x.min.z,dispose(){b.traverse(A=>{A.isMesh&&A.geometry.dispose()});let R=new Set;b.traverse(A=>{A.isMesh&&(Array.isArray(A.material)?A.material:[A.material]).forEach(C=>R.add(C))}),R.forEach(A=>A.dispose())}};return jM(S),S}function jM(r){let{group:e,front:t,rear:n,width:i}=r,s=[];for(let b of[1,-1]){let m=new ui(16773597,0,90,.42,.55,1.4);m.position.set(b*(i/2-.4),.72,t-.35),m.target.position.set(b*(i/2-.4),0,t+20),m.castShadow=!1,r.bodyPivot.add(m),r.bodyPivot.add(m.target),s.push(m)}r.spots=s;let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,4,64,64,64);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.5,"rgba(255,255,255,0.45)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new li(a),h=new Me(new en(r.width*2.2,r.length*1.5),new Tt({map:c,transparent:!0,opacity:0,blending:tn,depthWrite:!1,color:16777215}));h.rotation.x=-Math.PI/2,h.position.y=.04,h.visible=!1,e.add(h),r.underglow=h;let u=document.createElement("canvas");u.width=u.height=128;let f=u.getContext("2d"),d=f.createRadialGradient(64,64,8,64,64,63);d.addColorStop(0,"rgba(0,0,0,0.8)"),d.addColorStop(.5,"rgba(0,0,0,0.55)"),d.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=d,f.fillRect(0,0,128,128);let p=new Me(new en(r.width*1.25,r.length*1.08),new Tt({map:new li(u),transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-10}));p.rotation.x=-Math.PI/2,p.position.y=.035,e.add(p),r.blob=p,r.rearZ=n}var bi=9.81,Jt=(r,e,t)=>r<e?e:r>t?t:r,fn=(r,e,t)=>r+(e-r)*t,jc=(r,e,t)=>{let n=Jt((t-r)/(e-r),0,1);return n*n*(3-2*n)},ea=["Free Driving Assist","Front / back","Side to side","Wave"],KM=1.5,YM=.05,JM=1.95,ZM=.016,$M=.62,QM=1.25,eS=2.6,tS=r=>Math.atan2(Math.sin(r),Math.cos(r));var Ss={comfort:{name:"Comfort",esp:!0,upRpm:.72,downRpm:1500,throttleCurve:1.5,steerHz:23,roll:1,freq:1,zeta:.27},sport:{name:"Sport",esp:!0,upRpm:.93,downRpm:2700,throttleCurve:1,steerHz:26,roll:.8,freq:1.4,zeta:.4},sportplus:{name:"Sport+ (ESP off)",esp:!1,upRpm:.97,downRpm:3300,throttleCurve:.85,steerHz:29,roll:.75,freq:1.7,zeta:.5}},Kc=class{constructor(){this.pos=new P,this.vel=new P,this.yaw=0,this.yawRate=0,this.y=0,this.vy=0,this.airborne=!1,this.steer=0,this.steerRear=0,this.steerInput=0,this.steerVel=0,this._steerTarget=0,this.gear=1,this.shiftTimer=0,this.manual=!1,this.rpm=700,this.rpmShown=700,this.throttle=0,this.brakeIn=0,this.axFilt=0,this.ayFilt=0,this.pitchT=0,this.rollT=0,this.pitchD=0,this.rollD=0,this.pitchV=0,this.rollV=0,this.heave=0,this.heaveV=0,this.res=[0,0,0,0],this.resPrev=null,this.bounceT=0,this.bouncePhase=0,this.lift=0,this.liftS=0,this.bumpKick=0,this.bounceMode=!1,this.bouncePattern=0,this.bounceClock=0,this.bounceAmp=0,this.bounceRamp=0,this.actH=0,this.actP=0,this.actR=0,this.prev={x:0,z:0,y:0,yaw:0},this.rpos=new P,this.ryaw=0,this.spinF=0,this.spinR=0,this.slipAmount=0,this.wheelspin=0,this.lateralSlip=0,this.driftIn=!1,this.driftK=0,this.drifting=!1,this.driftAngle=0,this._pathRate=0,this._pathTh=null,this.surface="road",this.grip=1,this.engineOn=!0,this.fuel=76,this.mode="comfort",this.mods={torque:1,grip:1,brakes:1,roll:1,tank:0},this.impacts=[],this.headlights=!1,this.braking=!1,this.reversing=!1,this.odometer=0,this.tripDist=0,this.inWater=!1,this._g={h:0,nx:0,ny:1,nz:0,grip:1,surface:"road",water:!1},this._fwd=new P,this._left=new P}setRig(e,t){this.rig=e,this.cfg=t,this.s=t.stats,this.L=e.wheelbase,this.a=this.L*(1-this.s.frontShare),this.b=this.L*this.s.frontShare,this.axleMid=(e.axleF+e.axleR)/2,this.R=e.radius||.37,this.m=this.s.mass,this.Iz=this.m*(this.L*this.L+e.width*e.width)/12*1.15,this.circles=[-1,0,1].map(n=>({off:n*(e.length/2-e.width/2+.1),r:e.width/2}))}get speed(){return Math.hypot(this.vel.x,this.vel.z)}get kmh(){return this.speed*3.6}get forwardSpeed(){return this.vel.x*Math.sin(this.yaw)+this.vel.z*Math.cos(this.yaw)}get tankSize(){return this.s.tank+this.mods.tank}reset(e,t,n,i){this.pos.set(e,0,t),this.vel.set(0,0,0),this.yaw=n,this.yawRate=0,this.steer=0,this.steerRear=0,this.steerVel=0,this._steerTarget=0,this.gear=1,this.vy=0,this.airborne=!1,this.throttle=0,this.steerInput=0,this.rpm=this.s?this.s.idle:700,this.axFilt=this.ayFilt=0,this._prevTarget=void 0,this.driftK=0,this.drifting=!1,this.driftAngle=0,this._pathRate=0,this._pathTh=null,this.pitchD=this.rollD=this.pitchV=this.rollV=0,this.heave=this.heaveV=0,this.resPrev=null,this.bounceT=0,this.impactT=0,this.airT=0,this._g.nx=0,this._g.ny=1,this._g.nz=0,i&&(this.y=i.heightAt(e,t)),this.prev.x=e,this.prev.z=t,this.prev.y=this.y,this.prev.yaw=n,this.rpos.set(e,this.y,t),this.ryaw=n}torqueAt(e){let t=[[0,.5],[800,.55],[1800,1],[4300,1],[5400,.93],[6200,.78],[7e3,.6]];for(let n=1;n<t.length;n++)if(e<=t[n][0]){let i=(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return fn(t[n-1][1],t[n][1],i)*this.s.peakTorque}return .6*this.s.peakTorque}ratio(){return this.gear===-1?this.s.reverse:this.s.gears[this.gear-1]}update(e,t,n,i){if(!this.rig)return;let s=Ss[this.mode];this.prev.x=this.pos.x,this.prev.z=this.pos.z,this.prev.y=this.y,this.prev.yaw=this.yaw,this._steerTarget=Jt(t.steer||0,-1,1);let a=this.forwardSpeed,o=0,l=0;this.gear===-1?(t.brake>.05&&(o=t.brake),t.throttle>.05&&(a<-.6?l=t.throttle:this.gear=1)):(t.throttle>.05&&(o=t.throttle),t.brake>.05&&(a>.6?l=t.brake:(this.gear=-1,o=t.brake))),t.shiftUp&&this.manual&&this.gear>=1&&this.gear<9&&(this.gear++,this.shiftTimer=.25),t.shiftDown&&this.manual&&this.gear>1&&(this.gear--,this.shiftTimer=.25),o=Math.pow(o,s.throttleCurve),(this.fuel<=0||!this.engineOn)&&(o=0),this.throttle=fn(this.throttle,o,1-Math.exp(-e*10)),this.brakeIn=l,this.handbrake=!!t.handbrake,this.driftIn=!!t.drift,this.braking=l>.05||this.handbrake,this.reversing=this.gear===-1;let c=3,h=e/c;this.impacts.length=0;for(let u=0;u<c;u++)this.step(h,n,i,s);this.autoShift(e,s),this.fuelUse(e),this.updateVertical(e,n),this.updateVisuals(e,s)}step(e,t,n,i){let s=this.s,a=this.m,o=this.a,l=this.b,c=this.L,h=this._fwd.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),u=this._left.set(h.z,0,-h.x),f=this.vel.x*h.x+this.vel.z*h.z,d=this.vel.x*u.x+this.vel.z*u.z,p=Math.hypot(f,d),b=this.yawRate,m=t.getGround(this.pos.x,this.pos.z,this._g);this.surface=m.surface,this.grip=m.grip,this.inWater=m.water;let g=s.mu*m.grip*this.mods.grip,_=this._steerTarget,y=this.steerInput,x=Math.abs(_)<Math.abs(y)-.01||_!==0&&Math.sign(_)!==Math.sign(y)&&Math.abs(y)>.02,w=i.steerHz*(x?1.25:1)/(1+p*.008);this.steerVel+=(w*w*(_-y)-2*w*this.steerVel)*e,this.steerInput=y+this.steerVel*e,Math.abs(this.steerInput)>=1&&(this.steerInput=Math.sign(this.steerInput),this.steerVel=0);let M=Math.abs(f),v=-.29*(1-jc(7,16,M))+.07*jc(18,32,M),S=1+.22*Math.exp(-M/9),R=(1-v)*S,A=s.steerMax*(this.mods.steer||1)/(1+M*.012),C=Jt(m.grip*this.mods.grip,.45,1.25),D=JM/(1+M*ZM)*(.5+.5*C),N=M*Math.tan(A)*R/c,L=Math.min(N,D);this.steer=this.steerInput*Math.min(A,Math.atan(L*c/(Math.max(M,.05)*R))),this.steerRear=this.steer*v;let U=this.ratio()*s.final,B=Math.abs(f)/this.R*60/(2*Math.PI),O=B*U,J=2200+this.throttle*800;O<J&&(O=fn(Math.max(O,s.idle),Math.max(O,s.idle+this.throttle*(J-s.idle)),1));let H=O>s.redline;(this.fuel<=0||!this.engineOn)&&(O=Math.max(0,O*.98)),this.rpm=Jt(O,0,s.redline+200);let j=this.throttle*(H?.1:1)*(this.shiftTimer>0?.35:1),ee=(s.topSpeed+(this.mods.torque-1)*120)/3.6;this.gear>0&&f>ee&&(j=0),this.gear===-1&&f<-8&&(j=0);let ye=this.torqueAt(this.rpm)*this.mods.torque*j,we=B*U<J?1+.6*(1-B*U/J):1,q=ye*U*we*.88/this.R*(this.gear===-1?-1:1),ne=s.cgHeight,de=a*bi*l/c-a*this.axFilt*ne/c;de=Jt(de,a*bi*.2,a*bi*.8);let Se=a*bi-de,oe=g*a*bi*.68;this.wheelspin=0,Math.abs(q)>oe&&(this.wheelspin=(Math.abs(q)-oe)/oe,q=Math.sign(q)*oe*(i.esp?1:.92));let Le=q*s.awdFront,yt=q*(1-s.awdFront),Ce=0,Ye=0;if(this.brakeIn>0&&Math.abs(f)>.05){let te=this.brakeIn*a*bi*1.05*this.mods.brakes;Ce=Math.min(te*.62,g*de)*Math.sign(f),Ye=Math.min(te*.38,g*Se)*Math.sign(f)}this.handbrake&&Math.abs(f)>.05&&(Ye=g*Se*(Math.abs(f)<6?.8:.16)*Math.sign(f));let rt=(j<.02&&this.gear>0?260+4*Math.abs(f):0)*Math.sign(f),Xe=.5*1.2*s.dragArea,Vt=(this.airborne?0:q-Ce-Ye-rt)-Xe*f*p-14*f;m.water&&(Vt-=f*a*.9);let Dt=Vt/a,xn=bi*m.ny*(m.nx*h.x+m.nz*h.z),Et=bi*m.ny*(m.nx*u.x+m.nz*u.z);f+=(Dt+xn)*e;let dn=Math.abs(f),Ft=(f>=0?1:-1)*this.steerInput*L,Tn=(this.impactT||0)>0?Math.min(1,this.impactT):0,pn=Ft,En=this.handbrake&&dn>4;if(En){let te=Math.abs(Math.atan2(d,dn));pn=Jt(Ft*1.4+Math.sign(Ft||0)*.2,-1.3,1.3)*Math.max(.15,1-te/.9)}let z=this.driftIn&&dn>6&&!this.airborne&&this.gear!==-1;this.driftK=Jt(this.driftK+(z?e/.12:-e/.45),0,1);let Zt=jc(0,1,this.driftK),pt=Math.atan2(d,Math.max(dn,.5));if(Zt>0){let te=-this.steerInput*$M*(.7+.3*this.throttle),$=this._pathRate+5.5*(pt-te);pn=fn(pn,Jt($,-2.8,2.8),Zt)}if(!this.airborne){let te=(.045+dn*4e-4)*(1+Tn*5);b+=(pn-b)*(1-Math.exp(-e/te))}let St=c*-v/(1-v),pe=b*(c/2-St),At=this.airborne?0:(En?1.8:i.esp?11:6.5)*Math.min(1,m.grip+.15);At=fn(At,fn(eS,QM,this.throttle)*Math.min(1,m.grip+.2),Zt),At*=1-Tn*.6,this.impactT=Math.max(0,(this.impactT||0)-e);let Fe=Math.hypot(f,d);if(d+=(pe-d)*(1-Math.exp(-e*At))+Et*e,Zt>0&&Fe>1){let te=Math.hypot(f,d),$=fn(te,Fe*(1-e*(.05+.22*Math.abs(pt))),Zt)/Math.max(te,.001);f*=$,d*=$}this.driftAngle=Math.abs(pt),this.drifting=Zt>.4&&Math.abs(pt)>.18&&dn>5,m.water&&(d*=Math.exp(-e*3));let Ue=Math.hypot(f,d);if((this.brakeIn>0||this.handbrake)&&Ue<.35&&j<.05&&(f=0,d*=.5,b*=.5),j<.02&&this.brakeIn===0&&Ue<.12&&!this.airborne&&(f=0,d*=.8),this.vel.x=f*h.x+d*u.x,this.vel.z=f*h.z+d*u.z,this.yawRate=b,this.yaw+=b*e,Math.hypot(this.vel.x,this.vel.z)>2){let te=Math.atan2(this.vel.x,this.vel.z);this._pathTh!==null&&(this._pathRate=fn(this._pathRate,tS(te-this._pathTh)/e,1-Math.exp(-e*25))),this._pathTh=te}else this._pathTh=null,this._pathRate=0;this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e;let I=Math.hypot(this.vel.x,this.vel.z)*e;this.odometer+=I,this.tripDist+=I,this.axFilt=fn(this.axFilt,Dt,1-Math.exp(-e*6)),this.ayFilt=fn(this.ayFilt,f*b,1-Math.exp(-e*6));let T=Math.abs(d-pe)/Math.max(Ue,2);this.lateralSlip=T*(Ue>3?1:0);let G=i.esp?0:this.wheelspin*.5;this.slipAmount=Jt((T-.1)*3.5+G,0,1)*(this.airborne||Ue<3?0:1),this.collide(n)}collide(e){if(!e)return;let t=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.m,s=1/i,a=1/this.Iz;for(let o of this.circles){let l=this.pos.x+t*(o.off+this.axleMid),c=this.pos.z+n*(o.off+this.axleMid),h=e.query(l,c,o.r,this.y);for(let u of h){let f=u.nx,d=u.nz;this.pos.x+=f*u.pen,this.pos.z+=d*u.pen;let p=l-f*o.r-this.pos.x,b=c-d*o.r-this.pos.z,m=this.vel.x+this.yawRate*b,g=this.vel.z-this.yawRate*p,_=m*f+g*d;if(_>=0)continue;let y=-_,x=u.ref;if(x&&x.breakable&&!x.dead&&y>5){x.dead=!0,x.onBreak&&x.onBreak(-f,-d,y);let H=.75;this.vel.x+=f*y*(1-H),this.vel.z+=d*y*(1-H),this.impacts.push({speed:y*.4,x:l-f*o.r,z:c-d*o.r,broke:!0,dvF:-y*.25,dvL:0});continue}let w=.06,M=b*f-p*d,v=(1+w)*y/(s+M*M*a),S=v*f*s,R=v*d*s,A=M*v*a,C=-d,D=f,N=m*C+g*D,L=b*C-p*D,U=.28*v,B=Jt(-N/(s+L*L*a),-U,U);S+=B*C*s,R+=B*D*s,A+=L*B*a,this.vel.x+=S,this.vel.z+=R,this.yawRate+=A*.55,this.impactT=Math.max(this.impactT||0,Jt((y-2)/12,0,1));let O=S*t+R*n,J=S*n-R*t;this.impacts.push({speed:y,x:l-f*o.r,z:c-d*o.r,dynamic:!!u.dynamic,dvF:O,dvL:J})}}}autoShift(e,t){if(this.shiftTimer=Math.max(0,this.shiftTimer-e),this.manual||this.gear<1||this.shiftTimer>0)return;let n=this.s,i=this.forwardSpeed,s=c=>Math.abs(i)/this.R*60/(2*Math.PI)*n.gears[c-1]*n.final,a=this.throttle>.85,o=n.redline*(a?.97:t.upRpm);i>n.topSpeed/3.6*.97&&this.gear<9&&s(this.gear+1)>2200||this.gear<9&&s(this.gear)>o&&this.throttle>.02||this.gear<9&&this.throttle<.02&&s(this.gear)>2600&&i>8?(this.gear++,this.shiftTimer=.28):this.gear>1&&(s(this.gear)<t.downRpm||a&&s(this.gear-1)<n.redline*.86&&s(this.gear)<4200)&&s(this.gear-1)<n.redline*.95&&(this.gear--,this.shiftTimer=.22)}fuelUse(e){if(!this.engineOn||this.fuel<=0)return;let t=this.throttle*(this.rpm/this.s.redline);this.fuel=Math.max(0,this.fuel-(.007+.15*t)*e)}updateVertical(e,t){let n=this.rig,i=Math.sin(this.yaw),s=Math.cos(this.yaw),a=(w,M)=>t.heightAt(this.pos.x+s*w+i*M,this.pos.z-i*w+s*M),o=n.track/2,l=n.axleF,c=n.axleR,h=a(o,l),u=a(-o,l),f=a(o,c),d=a(-o,c),p=(h+u+f+d)/4,b=this._g,m=Jt(-(b.nx*this.vel.x+b.nz*this.vel.z)/Math.max(b.ny,.35),-25,25);if(!this.airborne)this.vy-m>bi*e*1.1+.25&&this.y>p-.02?(this.airborne=!0,this.vy-=bi*e,this.y+=this.vy*e):(this.y=p,this.vy=m);else if(this.vy-=bi*e,this.y+=this.vy*e,this.y<=p){let w=m-this.vy;w>2.5&&this.impacts.push({speed:w*.6,landing:!0}),this.y=p,this.vy=m,this.airborne=!1}this.airT=this.airborne?(this.airT||0)+e:0;let g=-Math.atan2((h+u)/2-(f+d)/2,n.wheelbase),_=Math.atan2((h+f)/2-(u+d)/2,n.track);if(this.airborne){let w=-Math.atan2(this.vy,Math.max(this.speed,4))*.6;this.pitchT=fn(this.pitchT,w,1-Math.exp(-e*1.6)),this.rollT=fn(this.rollT,0,1-Math.exp(-e*1))}else{let w=1-Math.exp(-e*14);this.pitchT=fn(this.pitchT,g,w),this.rollT=fn(this.rollT,_,w)}this._wheelH=[h,u,f,d];let y=(w,M)=>t.roughAt(this.pos.x+s*w+i*M,this.pos.z-i*w+s*M),x=(w,M,v)=>w-(this.y-this.pitchT*v+this.rollT*M);this.res[0]=x(h,o,l)+y(o,l),this.res[1]=x(u,-o,l)+y(-o,l),this.res[2]=x(f,o,c)+y(o,c),this.res[3]=x(d,-o,c)+y(-o,c)}updateVisuals(e,t){let n=this.rig,i=this.forwardSpeed,s=(1-this.mods.roll)/.16,a=t.freq*(1+s*.04),o=t.zeta+s*.04,l=2*Math.PI*a,c=l*1.12,h=l*1.22,u=this.mods.roll*t.roll,f=Jt(-this.axFilt*.006,-.06,.06)*u,d=Jt(this.ayFilt*.0085,-.08,.08)*u,p=n.track/2,b=n.axleF,m=n.axleR,g=[p,-p,p,-p],_=[b,b,m,m],y=2*b*b+2*m*m,x=4*p*p,w=this.res;this.resPrev||(this.resPrev=w.slice());let M=w.map((U,B)=>Jt((U-this.resPrev[B])/Math.max(e,1e-4),-.6,.6));this.resPrev=w.slice();for(let U of this.impacts)U.landing?(this.heaveV-=Math.min(1.2,U.speed*.08),this.pitchV+=U.speed*.008):(this.pitchV+=Jt(-(U.dvF||0)*.025,-.5,.5),this.rollV+=Jt(-(U.dvL||0)*.03,-.5,.5));this.bounceActuators(e),this.liftS+=(this.lift-this.liftS)*(1-Math.exp(-e*1.5));let v=4,S=e/v;for(let U=0;U<v;U++){let B=0,O=0,J=0,H=0,j=0,ee=0;for(let ne=0;ne<4;ne++){let de=this.heave-this.pitchD*_[ne]+this.rollD*g[ne],Se=this.heaveV-this.pitchV*_[ne]+this.rollV*g[ne],oe=w[ne]-de,Le=M[ne]-Se;B+=oe/4,O+=Le/4,J+=oe*_[ne]/y,H+=Le*_[ne]/y,j+=oe*g[ne]/x,ee+=Le*g[ne]/x}let ye=l*l*B+2*o*l*O,we=-(c*c*J+2*o*c*H)+c*c*f,q=h*h*j+2*o*h*ee+h*h*d;this.heaveV+=ye*S,this.pitchV+=we*S,this.rollV+=q*S,this.heave+=this.heaveV*S,this.pitchD+=this.pitchV*S,this.rollD+=this.rollV*S}let R=(U,B,O)=>Math.abs(U)>O?[Math.sign(U)*O,B*-.25]:[U,B];[this.heave,this.heaveV]=R(this.heave,this.heaveV,.11),[this.pitchD,this.pitchV]=R(this.pitchD,this.pitchV,.075),[this.rollD,this.rollV]=R(this.rollD,this.rollV,.085);let A=n.group;A.position.set(this.pos.x,this.y,this.pos.z),A.rotation.set(this.pitchT,this.yaw,this.rollT),n.bodyPivot.position.y=(n.pivotY??.55)+this.heave+this.liftS+this.actH,n.bodyPivot.rotation.set(this.pitchD+this.actP,0,this.rollD+this.actR);let C=i/this.R;this.spinF+=C*e;let D=this.handbrake?0:C+(this.wheelspin>0?Math.sign(this.gear)*this.wheelspin*30:0);this.spinR+=D*e;let N=n.wheels,L=(U,B)=>{let O=N[U];O.steer.rotation.y=U[0]==="F"?this.steer*(U[1]===(this.steer>0?"L":"R")?1.08:.94):this.steerRear,O.spin.rotation.x=U[0]==="F"?this.spinF:this.spinR,O.root.position.y=O.baseY+Jt(this.res[B],-.08,.13)};L("FL",0),L("FR",1),L("RL",2),L("RR",3)}bounceActuators(e){let t=this.bounceMode&&this.speed<6?1:0;this.bounceRamp=Jt(this.bounceRamp+(t?e/1.1:-e/.7),0,1);let n=jc(0,1,this.bounceRamp);if(this.bounceAmp=n,n<=0){this.bounceClock=0,this.actH=this.actP=this.actR=0;return}this.bounceClock+=e;let i=2*Math.PI*KM*this.bounceClock,s=Math.sin(i),a=Math.cos(i),o=s+.06*Math.sin(2*i-Math.PI/2)+.06,l=0,c=0,h=0;switch(this.bouncePattern%4){case 0:l=YM*o,c=-.003*s;break;case 1:l=.012*(1-a),c=.034*s;break;case 2:l=.012*(1-a),h=.04*s;break;case 3:l=.02*(1-a),c=.026*s,h=.032*a;break}this.actH=l*n,this.actP=c*n,this.actR=h*n}interpolate(e){if(!this.rig)return;let t=Jt(e,0,1),n=this.prev;this.rpos.set(fn(n.x,this.pos.x,t),fn(n.y,this.y,t),fn(n.z,this.pos.z,t)),this.ryaw=fn(n.yaw,this.yaw,t);let i=this.rig.group;i.position.copy(this.rpos),i.rotation.set(this.pitchT,this.ryaw,this.rollT)}wheelWorld(e,t){let n=this.rig.wheels[e],i=Math.sin(this.yaw),s=Math.cos(this.yaw);return t.set(this.pos.x+s*n.x+i*n.z,this.y+.03,this.pos.z-i*n.x+s*n.z),t}};function Rt(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function an(r,e=r){let t=document.createElement("canvas");return t.width=r,t.height=e,[t,t.getContext("2d")]}function on(r,{repeat:e=!0,srgb:t=!0,aniso:n=8}={}){let i=new li(r);return e&&(i.wrapS=i.wrapT=Vn),i.colorSpace=t?We:Xn,i.anisotropy=n,i}function ir(r,e,t,n,i,s,a=1,o=1){let l=r.getImageData(0,0,e,t),c=l.data;for(let h=0;h<t;h+=o)for(let u=0;u<e;u+=o){let f=(s()-.5)*i;for(let d=0;d<o;d++)for(let p=0;p<o;p++){let b=((h+d)*e+(u+p))*4;c[b]=n[0]+f,c[b+1]=n[1]+f,c[b+2]=n[2]+f,c[b+3]=255*a}}r.putImageData(l,0,0)}function rg(){let[r,e]=an(512),t=Rt(11);ir(e,512,512,[112,112,116],30,t);for(let n=0;n<5e3;n++){let i=70+t()*90;e.fillStyle=`rgba(${i},${i},${i+3},${.35+t()*.4})`,e.fillRect(t()*512,t()*512,1+t()*2,1+t()*2)}for(let n=0;n<18;n++){let i=e.createRadialGradient(0,0,0,0,0,30+t()*70),s=t()>.5;i.addColorStop(0,s?"rgba(20,20,22,0.18)":"rgba(110,110,110,0.10)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(t()*512,t()*512),e.fillStyle=i,e.fillRect(-100,-100,200,200),e.restore()}e.strokeStyle="rgba(25,25,25,0.35)",e.lineWidth=1;for(let n=0;n<8;n++){e.beginPath();let i=t()*512,s=t()*512;e.moveTo(i,s);for(let a=0;a<8;a++)i+=(t()-.5)*40,s+=(t()-.5)*40,e.lineTo(i,s);e.stroke()}return on(r)}function ag(){let[r,e]=an(512),t=Rt(22);ir(e,512,512,[200,200,200],45,t,1,2);for(let n=0;n<9e3;n++){let i=110+t()*110;e.strokeStyle=`rgba(${i},${i},${i},0.5)`;let s=t()*512,a=t()*512;e.beginPath(),e.moveTo(s,a),e.lineTo(s+(t()-.5)*3,a-2-t()*4),e.stroke()}for(let n=0;n<30;n++){let i=e.createRadialGradient(0,0,0,0,0,40+t()*80);i.addColorStop(0,t()>.5?"rgba(90,90,90,0.18)":"rgba(210,210,210,0.14)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(t()*512,t()*512),e.fillStyle=i,e.fillRect(-120,-120,240,240),e.restore()}return on(r,{srgb:!0})}function og(){let[r,e]=an(256),t=Rt(33);ir(e,256,256,[168,166,160],14,t),e.strokeStyle="rgba(90,88,84,0.6)",e.lineWidth=2;for(let n=0;n<=4;n++)e.beginPath(),e.moveTo(n*64,0),e.lineTo(n*64,256),e.stroke(),e.beginPath(),e.moveTo(0,n*64),e.lineTo(256,n*64),e.stroke();return on(r)}function lg(){let[r,e]=an(256),t=Rt(34);ir(e,256,256,[150,140,126],16,t),e.strokeStyle="rgba(80,72,64,0.5)",e.lineWidth=1.5;for(let n=0;n<8;n++)for(let i=0;i<4;i++){let s=n%2*32;e.strokeRect(i*64+s-64,n*32,64,32),e.strokeRect(i*64+s+192,n*32,64,32)}return on(r)}function cg(r,e){let[n,i]=an(512),[s,a]=an(512),o=Rt(e),l=512/8,c={glass:{wall:[38,52,66],frame:"#1d2731",win:["#5d7d96","#7b98ae","#46637a"],pad:2,lit:.32},office:{wall:[178,172,160],frame:"#8f897d",win:["#2b3a47","#33434f","#26323c"],pad:12,lit:.38},brick:{wall:[128,66,50],frame:"#6b3527",win:["#2a2c30","#30343a","#24262b"],pad:14,lit:.45},modern:{wall:[52,52,56],frame:"#2a2a2e",win:["#384858","#2e3c4a","#45586a"],pad:6,lit:.36},cream:{wall:[214,202,178],frame:"#a89a7e",win:["#27333d","#2f3d48","#3a4a57"],pad:14,lit:.42}}[r];if(ir(i,512,512,c.wall,r==="brick"?30:12,o,1,r==="brick"?2:1),r==="brick"){i.strokeStyle="rgba(60,30,20,0.35)";for(let h=0;h<512;h+=6)i.beginPath(),i.moveTo(0,h),i.lineTo(512,h),i.stroke()}a.fillStyle="#000",a.fillRect(0,0,512,512);for(let h=0;h<8;h++){i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(0,h*l,512,3);for(let u=0;u<8;u++){let f=u*l+c.pad,d=h*l+c.pad*.8+4,p=l-c.pad*2,b=l-c.pad*1.6-4;i.fillStyle=c.frame,i.fillRect(f-2,d-2,p+4,b+4);let m=i.createLinearGradient(f,d,f+p,d+b),g=c.win[Math.floor(o()*c.win.length)];if(m.addColorStop(0,g),m.addColorStop(.55,sg(g,25)),m.addColorStop(1,sg(g,-10)),i.fillStyle=m,i.fillRect(f,d,p,b),r!=="glass"&&(i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(f+p/2-1,d,2,b)),o()<.25&&(i.fillStyle="rgba(220,210,190,0.25)",i.fillRect(f,d,p,b*(.2+o()*.5))),o()<c.lit){let _=o()<.75,y=.55+o()*.45;a.fillStyle=_?`rgba(255,${190+o()*40|0},${110+o()*50|0},${y})`:`rgba(${170+o()*50|0},${200+o()*40|0},255,${y})`,a.fillRect(f,d,p,b),o()<.4&&(a.fillStyle="rgba(0,0,0,0.5)",a.fillRect(f,d,p,b*o()*.6))}}}return{map:on(n),emissive:on(s)}}function sg(r,e){let t=parseInt(r.slice(1),16),n=o=>Math.max(0,Math.min(255,o)),i=n((t>>16)+e),s=n((t>>8&255)+e),a=n((t&255)+e);return`rgb(${i},${s},${a})`}function hg(){let[r,e]=an(256);ir(e,256,256,[92,92,94],18,Rt(44),1,2),e.strokeStyle="rgba(40,40,40,0.4)";for(let t=0;t<256;t+=32)e.beginPath(),e.moveTo(t,0),e.lineTo(t,256),e.stroke();return on(r)}function Eo(r="rgba(255,255,255,1)",e="rgba(255,255,255,0.35)"){let[t,n]=an(128),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,r),i.addColorStop(.4,e),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,128,128),on(t,{repeat:!1})}function ug(){let[r,e]=an(128),t=Rt(55);for(let n=0;n<26;n++){let i=64+(t()-.5)*50,s=64+(t()-.5)*50,a=14+t()*30,o=e.createRadialGradient(i,s,0,i,s,a);o.addColorStop(0,"rgba(255,255,255,0.22)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,0,128,128)}return on(r,{repeat:!1})}function fg(){let[r,e]=an(64,128);return ir(e,64,128,[90,70,52],30,Rt(66),1,2),on(r)}function ta(){let[r,e]=an(32),t=e.createRadialGradient(16,16,0,16,16,16);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32),on(r,{repeat:!1})}function dg(r,e){let[n,i]=an(512),[s,a]=an(512),o=Rt(e);i.fillStyle=r,i.fillRect(0,0,512,512),nS(i,512,10,o),a.fillStyle="#000",a.fillRect(0,0,512,512);let l=512/8;for(let c=0;c<8;c++){i.fillStyle="rgba(255,255,255,0.55)",i.fillRect(0,c*l,512,5),i.fillStyle="rgba(0,0,0,0.08)",i.fillRect(0,c*l+5,512,2);for(let h=0;h<8;h++){let u=h*l+12,f=c*l+16,d=l-24,p=l-26;i.fillStyle="#f4f1ea",i.fillRect(u-3,f-3,d+6,p+6);let b=i.createLinearGradient(u,f,u,f+p);b.addColorStop(0,"#5f8fa8"),b.addColorStop(1,"#203845"),i.fillStyle=b,i.fillRect(u,f,d,p),i.fillStyle="rgba(255,255,255,0.8)",i.fillRect(u+d/2-1,f,2,p),o()<.4&&(a.fillStyle=`rgba(255,${200+o()*40|0},${140+o()*40|0},${.6+o()*.4})`,a.fillRect(u,f,d,p))}}return{map:on(n),emissive:on(s)}}function nS(r,e,t,n){let i=r.getImageData(0,0,e,e),s=i.data;for(let a=0;a<s.length;a+=4){let o=(n()-.5)*t;s[a]+=o,s[a+1]+=o,s[a+2]+=o}r.putImageData(i,0,0)}function pg(){let[t,n]=an(1024,256),[i,s]=an(1024,256),a=Rt(808),o=["CAF\xC9","BOUTIQUE","DELI","PHARMACY","GELATO","BAR","SALON","BOOKS","SUSHI","GALLERY","TAILOR","FLORIST"],l=["#c0392b","#1f6f8b","#2e7d32","#f0b429","#8e44ad","#e67e22","#16a085","#d35400"],c=["#ff3d9a","#33e1ff","#ffb347","#b26bff","#7dff6a"];s.fillStyle="#000",s.fillRect(0,0,1024,256);for(let h=0;h<4;h++){let u=h*256;n.fillStyle=["#d9d2c5","#3a3633","#c8b9a6","#e8e4dc"][h],n.fillRect(u,0,256,256);let f=c[Math.floor(a()*c.length)];n.fillStyle="#16181b",n.fillRect(u+16,14,224,46),n.font="bold 30px Georgia",n.textAlign="center",n.textBaseline="middle";let d=o[Math.floor(a()*o.length)];n.fillStyle=f,n.fillText(d,u+128,38),s.font="bold 30px Georgia",s.textAlign="center",s.textBaseline="middle",s.fillStyle=f,s.fillText(d,u+128,38);let p=l[Math.floor(a()*l.length)];for(let g=0;g<8;g++)n.fillStyle=g%2?p:"#f3efe6",n.fillRect(u+10+g*29.5,66,29.5,26);n.fillStyle="rgba(0,0,0,0.25)",n.fillRect(u+10,92,236,6);let b=n.createLinearGradient(0,100,0,246);b.addColorStop(0,"#2b3a44"),b.addColorStop(1,"#0f1418"),n.fillStyle="#111",n.fillRect(u+14,100,228,146),n.fillStyle=b,n.fillRect(u+18,104,150,138),n.fillRect(u+176,104,62,138);for(let g=0;g<5;g++)n.fillStyle=`rgba(${180+a()*60|0},${150+a()*60|0},${110+a()*50|0},0.25)`,n.fillRect(u+26+a()*120,150+a()*70,10+a()*30,20+a()*30);n.fillStyle="rgba(255,255,255,0.12)",n.beginPath(),n.moveTo(u+18,104),n.lineTo(u+70,104),n.lineTo(u+18,190),n.fill();let m=s.createLinearGradient(0,104,0,242);m.addColorStop(0,"rgba(255,214,150,0.95)"),m.addColorStop(1,"rgba(255,170,90,0.6)"),s.fillStyle=m,s.fillRect(u+18,104,150,138),s.fillStyle="rgba(255,200,130,0.7)",s.fillRect(u+176,104,62,138)}return{map:on(t),emissive:on(i)}}function mg(){let[r,e]=an(128,512);e.clearRect(0,0,128,512),e.strokeStyle="#5c6b2a",e.lineWidth=4,e.beginPath(),e.moveTo(64,0),e.lineTo(64,512),e.stroke();let t=Rt(91);for(let n=8;n<500;n+=7){let i=n/512,s=58*Math.sin(Math.PI*Math.min(1,i*1.15+.05));for(let a of[-1,1]){let o=90+t()*60;e.strokeStyle=`rgb(${40+t()*30|0},${o|0},${30+t()*20|0})`,e.lineWidth=3.2,e.beginPath(),e.moveTo(64,n),e.quadraticCurveTo(64+a*s*.5,n+10,64+a*s,n+26),e.stroke()}}return on(r,{repeat:!1})}function gg(){let[r,e]=an(64,256);e.fillStyle="#8a7558",e.fillRect(0,0,64,256);let t=Rt(92);for(let n=0;n<256;n+=8)e.fillStyle=`rgba(60,45,30,${.35+t()*.3})`,e.fillRect(0,n,64,3),e.fillStyle="rgba(200,180,150,0.25)",e.fillRect(0,n+3,64,2);return on(r)}function bg(){let[e,t]=an(512),n=Rt(94),i=16,s=[],a=[];for(let c=0;c<5;c++){let h=i<<c,u=new Float32Array(h*h);for(let f=0;f<u.length;f++)u[f]=n();a.push({n:h,g:u})}let o=(c,h,u)=>{let{n:f,g:d}=a[c],p=h*f,b=u*f,m=Math.floor(p),g=Math.floor(b),_=p-m,y=b-g;_=_*_*(3-2*_),y=y*y*(3-2*y);let x=d[g%f*f+m%f],w=d[g%f*f+(m+1)%f],M=d[(g+1)%f*f+m%f],v=d[(g+1)%f*f+(m+1)%f];return x+(w-x)*_+(M-x)*y+(x-w-M+v)*_*y},l=t.createImageData(512,512);for(let c=0;c<512;c++)for(let h=0;h<512;h++){let u=0,f=.5;for(let m=0;m<5;m++)u+=o(m,h/512,c/512)*f,f*=.5;u=u/.97;let d=Math.max(0,Math.min(1,(u-.5)*3.2)),p=(c*512+h)*4,b=255-(1-d)*40;l.data[p]=b,l.data[p+1]=b,l.data[p+2]=b,l.data[p+3]=d*d*255}return t.putImageData(l,0,0),on(e)}function xg(r){let[n,i]=an(1024,384),s=[{bg:["#0b1d3a","#1d4f91"],t1:"VICE FM 98.7",t2:"LATE NIGHT \u2022 SOFT JAZZ \u2022 CITY POP",ac:"#ff4fa3"},{bg:["#2b0e2f","#8a2a66"],t1:"AURELIA",t2:"RESORT & SPA  \u2014  OCEAN DRIVE",ac:"#ffd27a"},{bg:["#101010","#3a3a3a"],t1:"NIGHT OWL DINER",t2:"OPEN 24 HOURS  \u2022  PIE & COFFEE",ac:"#5ee7ff"},{bg:["#06281f","#0f6b55"],t1:"PACIFIC TRUST",t2:"PRIVATE BANKING SINCE 1921",ac:"#e8d39a"},{bg:["#3a0b0b","#b0302a"],t1:"SUNSET CINEMA",t2:"MIDNIGHT SCREENINGS EVERY FRIDAY",ac:"#ffe3a1"},{bg:["#141432","#3b3b9a"],t1:"CHAUFFEUR",t2:"ARRIVE BEAUTIFULLY",ac:"#d8b878"}],a=s[r%s.length],o=i.createLinearGradient(0,0,1024,384);o.addColorStop(0,a.bg[0]),o.addColorStop(1,a.bg[1]),i.fillStyle=o,i.fillRect(0,0,1024,384);let l=Rt(300+r);for(let c=0;c<6;c++)i.strokeStyle=`rgba(255,255,255,${.04+l()*.05})`,i.lineWidth=30+l()*60,i.beginPath(),i.moveTo(l()*1024,0),i.lineTo(l()*1024,384),i.stroke();return i.fillStyle=a.ac,i.fillRect(60,314,904,6),i.textAlign="left",i.textBaseline="middle",i.fillStyle="#ffffff",i.font="bold 120px Georgia",i.fillText(a.t1,60,384/2-40),i.fillStyle=a.ac,i.font="600 38px Arial",i.fillText(a.t2,64,384/2+70),i.strokeStyle="rgba(255,255,255,0.25)",i.lineWidth=8,i.strokeRect(14,14,996,356),on(n,{repeat:!1})}var{GRID:zn,CITY_HALF:Mt,ROAD_HALF:ke,ROADS:Ht,CURB_H:xt,SIDEWALK:jn}=bt,xi=bt.CITY_N,Li=Mt+3*zn,sS=Mt+ke+jn-.6,Gt=Array.from({length:Math.round(Li*2/zn)+1},(r,e)=>-Li+e*zn),ni=Gt.length-1,ns=(r,e,t)=>r<e?e:r>t?t:r,In=(r,e,t)=>r+(e-r)*t,vg=(r,e,t)=>{let n=ns((t-r)/(e-r),0,1);return n*n*(3-2*n)};function ia(r,e){let t=Math.imul(r,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295}function Ao(r,e){let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let a=ia(t,n),o=ia(t+1,n),l=ia(t,n+1),c=ia(t+1,n+1);return In(In(a,o,i),In(l,c,i),s)}function rS(r,e,t=4){let n=0,i=.5,s=1,a=0;for(let o=0;o<t;o++)n+=i*Ao(r*s,e*s),a+=i,i*=.5,s*=2.03;return n/a}var qf=class{constructor(e=40){this.cell=e,this.map=new Map,this.dynamic=[],this.stamp=0}_k(e,t){return(e+2048)*4096+(t+2048)}_insert(e,t,n,i,s){let a=this.cell;for(let o=Math.floor(t/a);o<=Math.floor(i/a);o++)for(let l=Math.floor(n/a);l<=Math.floor(s/a);l++){let c=this._k(o,l),h=this.map.get(c);h||this.map.set(c,h=[]),h.push(e)}}addBox(e,t,n,i,s){let a={t:0,minX:e,minZ:t,maxX:n,maxZ:i,tag:s,q:0};return this._insert(a,e,t,n,i),a}addCircle(e,t,n,i){let s={t:1,x:e,z:t,r:n,tag:i,q:0};return this._insert(s,e-n,t-n,e+n,t+n),s}query(e,t,n){let i=[],s=++this.stamp,a=this.cell;for(let o=Math.floor((e-n)/a);o<=Math.floor((e+n)/a);o++)for(let l=Math.floor((t-n)/a);l<=Math.floor((t+n)/a);l++){let c=this.map.get(this._k(o,l));if(c){for(let h of c)if(!(h.q===s||h.dead))if(h.q=s,h.t===0){let u=ns(e,h.minX,h.maxX),f=ns(t,h.minZ,h.maxZ),d=e-u,p=t-f,b=d*d+p*p;if(b>=n*n)continue;if(b>1e-8){let m=Math.sqrt(b);i.push({nx:d/m,nz:p/m,pen:n-m,tag:h.tag,ref:h})}else{let m=e-h.minX,g=h.maxX-e,_=t-h.minZ,y=h.maxZ-t,x=Math.min(m,g,_,y);x===m?i.push({nx:-1,nz:0,pen:m+n,tag:h.tag}):x===g?i.push({nx:1,nz:0,pen:g+n,tag:h.tag}):x===_?i.push({nx:0,nz:-1,pen:_+n,tag:h.tag}):i.push({nx:0,nz:1,pen:y+n,tag:h.tag})}}else{let u=e-h.x,f=t-h.z,d=n+h.r,p=u*u+f*f;if(p>=d*d||p<1e-8)continue;let b=Math.sqrt(p);i.push({nx:u/b,nz:f/b,pen:d-b,tag:h.tag,ref:h})}}}for(let o of this.dynamic)o.collide(e,t,n,i);return i}blocked(e,t,n){let i=this.dynamic;this.dynamic=[];let s=this.query(e,t,n).length>0;return this.dynamic=i,s}},sr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[]}quad(e,t,n,i,s,a,o=[1,1,1,1]){this.p.push(...e,...t,...n,...e,...n,...i);for(let m=0;m<6;m++)this.n.push(...s);let[l,c,h,u]=a;this.uv.push(...l,...c,...h,...l,...h,...u);let[f,d,p,b]=o;for(let m of[f,d,p,f,p,b])this.c.push(m,m,m)}flat(e,t,n,i,s,a,o=null){let l=Math.sin(s),c=Math.cos(s),h=c,u=-l,f=n/2,d=i/2,p=[e-l*f-h*d,a,t-c*f-u*d],b=[e-l*f+h*d,a,t-c*f+u*d],m=[e+l*f+h*d,a,t+c*f+u*d],g=[e+l*f-h*d,a,t+c*f-u*d];if(o)for(let _ of[p,b,m,g])_[1]=a+o(_[0],_[2]);this.quad(p,g,m,b,[0,1,0],[[0,0],[0,1],[1,1],[1,0]])}geometry(){let e=new Ve;return e.setAttribute("position",new De(this.p,3)),e.setAttribute("normal",new De(this.n,3)),e.setAttribute("uv",new De(this.uv,2)),e.setAttribute("color",new De(this.c,3)),e}};function Bn(r,e,t=1){r=r.index?r.toNonIndexed():r;let n=new ie(e).multiplyScalar(t),i=r.attributes.position.count,s=new Float32Array(i*3);for(let a=0;a<i;a++)s[a*3]=n.r,s[a*3+1]=n.g,s[a*3+2]=n.b;return r.setAttribute("color",new Ke(s,3)),r}var yg=[16722570,2282495,10636287,16751146,4063152];function _g(r,e){let t=r.attributes.position,n=new Float32Array(t.count*2);for(let i=0;i<t.count;i++)n[i*2]=t.getX(i)/e,n[i*2+1]=t.getZ(i)/e;return r.setAttribute("uv",new Ke(n,2)),r}function na(r,e,t,n,i,s,a=0){let o=new it(r,e,t);if(a){let l=o.attributes.uv,c=[[t,e],[t,e],[r,t],[r,t],[r,e],[r,e]];for(let h=0;h<6;h++)for(let u=0;u<4;u++){let f=h*4+u;l.setXY(f,l.getX(f)*c[h][0]/a,l.getY(f)*c[h][1]/a)}}return o.translate(n,i,s),o}var Yc=class{constructor(e,t="medium"){this.scene=e,this.quality=t,this.group=new ot,e.add(this.group),this.colliders=new qf,this.rand=Rt(20240611),this.gasStations=[],this.pickupSpots=[],this.tokenSpots=[],this.buildings=[],this.parks=[],this.lightPhase="",this.turbines=[],this.night=0,this.blockType=[]}build(){for(let[,e]of this.buildSteps())e()}buildSteps(){return[["Paving the streets",()=>{this.buildTextures(),this.assignBlocks(),this.buildGround(),this.buildRoads()}],["Raising the skyline",()=>this.buildBlocks()],["Filling in the city around you",()=>this.buildOuterCity()],["Lighting the avenues",()=>{this.buildRooftops(),this.buildBillboards(),this.buildStreetLights(),this.buildTrafficLights(),this.buildBarriers()}],["Planting street trees",()=>this.buildTrees()],["Opening the streets",()=>{this.buildBounds(),this.buildSpots(),this.buildMinimap()}]]}buildTextures(){this.tex={asphalt:rg(),grass:ag(),sidewalk:og(),plaza:lg(),roof:hg(),pool:Eo("rgba(255,220,170,0.9)","rgba(255,200,140,0.25)"),bark:fg()}}isRoad(e,t){if(Math.abs(e)>Li+ke||Math.abs(t)>Li+ke)return!1;let n=ns(Math.round((e+Li)/zn),0,ni),i=ns(Math.round((t+Li)/zn),0,ni);return Math.abs(e-Gt[n])<ke||Math.abs(t-Gt[i])<ke}blockAt(e,t){if(Math.abs(e)>=Mt||Math.abs(t)>=Mt)return null;let n=Math.floor((e+Mt)/zn),i=Math.floor((t+Mt)/zn),s=Ht[n]+ke,a=Ht[n+1]-ke,o=Ht[i]+ke,l=Ht[i+1]-ke;return e<=s||e>=a||t<=o||t>=l?null:{bi:n,bj:i,type:this.blockType[n][i],x0:s,x1:a,z0:o,z1:l}}heightAt(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return n<Mt?this.blockAt(e,t)?xt:0:n<Mt+ke||this.isRoad(e,t)?0:xt}roughAt(e,t){let n=(Ao(e/34+3.1,t/34-7.7)-.5)*.035;if(this.isRoad(e,t))return n+(Ao(e*.9,t*.9)-.5)*.008;let i=this.blockAt(e,t);if(i&&i.type!=="park")return(Ao(e*1.3,t*1.3)-.5)*.01;let s=this.surfaceHint?this.surfaceHint(e,t):0;return n*1.4+(rS(e*.3,t*.3,2)-.5)*.07+(Ao(e*2.2,t*2.2)-.5)*.025*(1-s)}getGround(e,t,n={}){if(n.h=this.heightAt(e,t),n.nx=0,n.ny=1,n.nz=0,n.water=!1,this.isRoad(e,t))return n.surface="road",n.grip=1,n;let i=this.blockAt(e,t);return i&&i.type==="park"?(n.surface="grass",n.grip=.78,n):(n.surface="pavement",n.grip=.95,n)}nearestRoadPoint(e,t){let n=[],i=-Mt+20,s=Mt-20;for(let l of Ht)n.push({x:l-bt.LANE_OUT,z:ns(t,i,s),yaw:0});for(let l of Ht)n.push({x:ns(e,i,s),z:l+bt.LANE_OUT,yaw:Math.PI/2});let a=n[0],o=1/0;for(let l of n){let c=(l.x-e)**2+(l.z-t)**2;c<o&&(o=c,a=l)}return a}lightState(e,t=this.time||0){let n=t%26;return e==="z"?n<11?"G":n<14?"Y":"R":n>=15&&n<23?"G":n>=23&&n<25?"Y":"R"}assignBlocks(){for(let e=0;e<xi;e++){this.blockType[e]=[];for(let t=0;t<xi;t++)this.blockType[e][t]="build"}[[1,5],[5,1],[6,6],[0,0]].forEach(([e,t])=>this.blockType[e][t]="park"),[[0,3],[7,4],[3,7]].forEach(([e,t])=>this.blockType[e][t]="gas"),this.blockType[4][3]="plaza"}buildGround(){let e=(Li+1400)*2,t=new en(e,e).rotateX(-Math.PI/2).translate(0,-.08,0);_g(t,9);let n=this.tex.asphalt.clone();n.needsUpdate=!0;let i=new Me(t,new Be({map:n,color:7106163,roughness:.95}));i.receiveShadow=!0,this.group.add(i),this.terrain=i}buildRoads(){let e=new Be({map:this.tex.asphalt,roughness:.9,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.roadMat=e,this.tex.asphalt.repeat.set(1,1);let t=Li+ke,n=new en(t*2,t*2);n.rotateX(-Math.PI/2),n.translate(0,.02,0);let i=new Me(_g(n,9),e);i.receiveShadow=!0,this.group.add(i);let s=new sr,a=new sr,o=.045,l=(p,b,m,g,_,y,x)=>{let[w,M]=p,v=M,S=-w,R=_-g,A=(g+_)/2,C=(D,N)=>[b+w*D+v*N,m+M*D+S*N];for(let D of[-.2,.2]){let[N,L]=C(A,D);a.flat(N,L,R,.13,y,o)}for(let D of[-(ke-.5),ke-.5]){let[N,L]=C(A,D);s.flat(N,L,R,.15,y,o)}for(let D=g+2;D<_-3;D+=9)for(let N of[-4.4,4.4]){let[L,U]=C(D+1.5,N);s.flat(L,U,3,.13,y,o)}},c=(p,b,m,g,_)=>{let y=g,x=-m,w=ke+2.2;for(let v=-ke+1.2;v<=ke-1.2;v+=1.35)s.flat(p+m*w+y*v,b+g*w+x*v,3,.6,_,o);let M=ke+4.3;s.flat(p+m*M+y*(ke/2),b+g*M+x*(ke/2),.45,ke-.6,_,o)};for(let p=0;p<=ni;p++)for(let b=0;b<ni;b++){let m=Gt[b]+ke+6,g=Gt[b+1]-ke-6;l([0,1],Gt[p],0,m,g,0),l([1,0],0,Gt[p],m,g,Math.PI/2)}let h=Mt+zn;for(let p=0;p<=ni;p++)for(let b=0;b<=ni;b++){let m=Gt[p],g=Gt[b];Math.abs(m)>h||Math.abs(g)>h||(c(m,g,0,1,0),c(m,g,0,-1,Math.PI),c(m,g,1,0,Math.PI/2),c(m,g,-1,0,-Math.PI/2))}let u=p=>new Be({color:p,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),f=new Me(s.geometry(),u(15263970));f.receiveShadow=!0;let d=new Me(a.geometry(),u(14263585));d.receiveShadow=!0,this.group.add(f,d)}buildBlocks(){let e=this.rand,t={pave:[],grass:[],gas:[],plaza:[]},n=["glass","modern","office","cream","brick","decoPink","decoMint","decoBlue"],i={decoPink:"#eab5c2",decoMint:"#a9dcc8",decoBlue:"#a8cbe6"};this.facades={},n.forEach((u,f)=>this.facades[u]=i[u]?dg(i[u],200+f):cg(u,100+f));let s=new sr,a=[],o={};n.forEach(u=>o[u]=new sr);let l=new sr;this.trees=[];let c=(u,f,d,p,b,m,g={})=>{let _=o[m],y=25.6,x=28.8,w=Math.floor(e()*8)/8,M=Math.floor(e()*8)/8,v=xt,S=xt+b,R=[[[u,p],[d,p],[0,0,1]],[[d,p],[d,f],[1,0,0]],[[d,f],[u,f],[0,0,-1]],[[u,f],[u,p],[-1,0,0]]],A=Math.min(b,10);for(let[[C,D],[N,L],U]of R){let B=Math.hypot(N-C,L-D),O=w+B/y,J=M+b/x,H=M+A/x;if(_.quad([C,v,D],[N,v,L],[N,v+A,L],[C,v+A,D],U,[[w,M],[O,M],[O,H],[w,H]],[.55,.55,1,1]),b>A&&_.quad([C,v+A,D],[N,v+A,L],[N,S,L],[C,S,D],U,[[w,H],[O,H],[O,J],[w,J]]),b>7&&B>8&&g.shops!==!1){let j=U[0]*.08,ee=U[2]*.08,ye=4.6,we=Math.floor(e()*4)/4,q=B/16;s.quad([C+j,v,D+ee],[N+j,v,L+ee],[N+j,v+ye,L+ee],[C+j,v+ye,D+ee],U,[[we,0],[we+q,0],[we+q,1],[we,1]],[.72,.72,1,1])}}if(b>34&&e()<.6){let C=yg[Math.floor(e()*yg.length)],D=.28,N=S+.15,L=d-u,U=p-f;if(a.push(Bn(new it(L,D,D).translate((u+d)/2,N,f),C)),a.push(Bn(new it(L,D,D).translate((u+d)/2,N,p),C)),a.push(Bn(new it(D,D,U).translate(u,N,(f+p)/2),C)),a.push(Bn(new it(D,D,U).translate(d,N,(f+p)/2),C)),e()<.45)for(let[B,O]of[[u,f],[d,f],[u,p],[d,p]])a.push(Bn(new it(D,b-8,D).translate(B,v+8+(b-8)/2,O),C))}l.quad([u,S,p],[d,S,p],[d,S,f],[u,S,f],[0,1,0],[[u/20,p/20],[d/20,p/20],[d/20,f/20],[u/20,f/20]]),g.far||this.colliders.addBox(u,f,d,p,"building"),this.buildings.push({x0:u,z0:f,x1:d,z1:p,h:S,style:m,far:!!g.far})},h=u=>{let f=["decoPink","decoMint","decoBlue"][Math.floor(e()*3)];return u>70?e()<.6?"glass":"modern":u>32?e()<.25?f:n[Math.floor(e()*4)]:e()<.5?f:e()<.5?"brick":"cream"};for(let u=0;u<xi;u++)for(let f=0;f<xi;f++){let d=this.blockType[u][f],p=Ht[u]+ke,b=Ht[u+1]-ke,m=Ht[f]+ke,g=Ht[f+1]-ke,_=b-p,y=g-m,x=(p+b)/2,w=(m+g)/2,M=na(_,xt,y,x,xt/2,w,1.6);if(d==="park"){t.pave.push(na(_,xt,y,x,xt/2-.001,w,1.6)),t.grass.push(na(_-jn*2,.02,y-jn*2,x,xt+.005,w,6)),t.plaza.push(na(6,.03,y-jn*2,x,xt+.02,w,3)),t.plaza.push(na(_-jn*2,.03,6,x,xt+.02,w,3)),this.parks.push({x0:p,z0:m,x1:b,z1:g}),this.buildFountain(x,w);for(let D=0;D<70;D++){let N=In(p+9,b-9,e()),L=In(m+9,g-9,e());Math.abs(N-x)<8||Math.abs(L-w)<8||this.trees.push({x:N,z:L,y:xt,s:.8+e()*.7,kind:e()<.3?1:0})}continue}if(d==="gas"){t.gas.push(M),this.buildGasStation(p,m,b,g,u,f);continue}if(d==="plaza"){t.plaza.push(M),c(x-22,w-22,x+22,w+22,165,"glass");for(let[D,N]of[[-48,-48],[48,-48],[-48,48],[48,48]])this.trees.push({x:x+D,z:w+N,y:xt,s:1.1,kind:0});continue}t.pave.push(M);let v=[],S=(D,N,L,U,B)=>{let O=L-D,J=U-N;if(O<62&&J<62||B>3){v.push([D,N,L,U]);return}let H=4+e()*3;if(O>J){let j=In(D+O*.35,D+O*.65,e());S(D,N,j-H/2,U,B+1),S(j+H/2,N,L,U,B+1)}else{let j=In(N+J*.35,N+J*.65,e());S(D,N,L,j-H/2,B+1),S(D,j+H/2,L,U,B+1)}};S(p+jn+1,m+jn+1,b-jn-1,g-jn-1,0);let R=Math.hypot(x,w),A=Math.hypot(x+400,w-380),C=Math.max(Math.exp(-(R*R)/(2*300*300)),.8*Math.exp(-(A*A)/(340*170)));for(let[D,N,L,U]of v){let B=1+e()*2.5,O=13+e()*22+C*(30+e()*130)*(e()<.85?1:.3),J=h(O);if(c(D+B,N+B,L-B,U-B,O,J),O>55&&e()<.7){let H=(L-D)*.25,j=(U-N)*.25,ee=xt+O,ye=o[J],we=D+B+H,q=L-B-H,ne=N+B+j,de=U-B-j,Se=8+e()*18,oe=[[[we,de],[q,de],[0,0,1]],[[q,de],[q,ne],[1,0,0]],[[q,ne],[we,ne],[0,0,-1]],[[we,ne],[we,de],[-1,0,0]]];for(let[[Le,yt],[Ce,Ye],rt]of oe){let Xe=Math.hypot(Ce-Le,Ye-yt);ye.quad([Le,ee,yt],[Ce,ee,Ye],[Ce,ee+Se,Ye],[Le,ee+Se,yt],rt,[[0,0],[Xe/25.6,0],[Xe/25.6,Se/28.8],[0,Se/28.8]])}l.quad([we,ee+Se,de],[q,ee+Se,de],[q,ee+Se,ne],[we,ee+Se,ne],[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}}for(let[D,N,L,U,B]of[[p+2.5,m+12,p+2.5,g-12],[b-2.5,m+12,b-2.5,g-12],[p+12,m+2.5,b-12,m+2.5],[p+12,g-2.5,b-12,g-2.5]]){let O=Math.hypot(L-D,U-N);for(let J=8;J<O-4;J+=22){if(e()<.25)continue;let H=J/O;this.trees.push({x:In(D,L,H),z:In(N,U,H),y:xt,s:.7+e()*.3,kind:e()<.65?2:0})}}}this._bb={addBuilding:c,pickStyle:h,slabs:t,wallB:o,roofB:l,shopB:s,neonGeos:a,styles:n,r:e}}buildOuterCity(){let{addBuilding:e,pickStyle:t,slabs:n,r:i}=this._bb;for(let s=0;s<ni;s++)for(let a=0;a<ni;a++){let o=Gt[s],l=Gt[s+1],c=Gt[a],h=Gt[a+1];if(o>=-Mt&&l<=Mt&&c>=-Mt&&h<=Mt)continue;let u=Math.round((Math.max(Math.abs(o+l),Math.abs(c+h))/2-Mt+zn/2)/zn),f=o+ke,d=l-ke,p=c+ke,b=h-ke,m=d-f,g=b-p,_=(f+d)/2,y=(p+b)/2;n.pave.push(na(m,xt,g,_,xt/2,y,1.6));let x=i()<.3?3:2,w=2,M=5,v=f+jn+1,S=p+jn+1,R=(m-jn*2-2-M*(x-1))/x,A=(g-jn*2-2-M*(w-1))/w;for(let C=0;C<x;C++)for(let D=0;D<w;D++){let N=v+C*(R+M),L=S+D*(A+M),U=1+i()*2.5,O=i()<.2+u*.05?70+i()*130:16+i()*34;e(N+U,L+U,N+R-U,L+A-U,O,t(O),{far:!0,shops:u===1})}if(u===1)for(let[C,D,N,L]of[[f+2.5,p+12,f+2.5,b-12],[d-2.5,p+12,d-2.5,b-12],[f+12,p+2.5,d-12,p+2.5],[f+12,b-2.5,d-12,b-2.5]]){let U=Math.hypot(N-C,L-D);for(let B=8;B<U-4;B+=26){if(i()<.3)continue;let O=B/U;this.trees.push({x:In(C,N,O),z:In(D,L,O),y:xt,s:.7+i()*.3,kind:i()<.6?2:0,far:!0})}}}for(let s=0;s<170;s++){let a=i()*Math.PI*2,o=Li+80+i()*900,l=Math.cos(a)*o*1.15,c=Math.sin(a)*o*1.15;if(Math.max(Math.abs(l),Math.abs(c))<Li+40)continue;let h=24+i()*36,u=24+i()*36,f=50+i()*i()*230;e(l-h/2,c-u/2,l+h/2,c+u/2,f,f>110?i()<.6?"glass":"modern":t(f),{far:!0,shops:!1})}this.finishBlocks()}finishBlocks(){let{slabs:e,wallB:t,roofB:n,shopB:i,neonGeos:s,styles:a}=this._bb;this._bb=null;let o=(d,p=.9,b=16777215)=>new Be({map:d,roughness:p,color:b}),l=(d,p)=>{if(!d.length)return;let b=new Me(On(d.map(m=>m.toNonIndexed())),p);b.receiveShadow=!0,this.group.add(b)};l(e.pave,o(this.tex.sidewalk));let c=this.tex.grass.clone();c.repeat.set(1,1),c.needsUpdate=!0,l(e.grass,o(c,1,7313992)),l(e.gas,o(this.tex.asphalt,.85,10132122)),l(e.plaza,o(this.tex.plaza,.85)),this.buildingMats=[];for(let d of a){let p=this.facades[d],b=new Be({map:p.map,emissiveMap:p.emissive,emissive:16777215,emissiveIntensity:0,vertexColors:!0,roughness:d==="glass"?.12:d==="modern"?.32:.8,metalness:d==="glass"?.65:d==="modern"?.3:.05});this.buildingMats.push(b);let m=new Me(t[d].geometry(),b);m.castShadow=!0,m.receiveShadow=!0,this.group.add(m)}let h=pg();this.shopMat=new Be({map:h.map,emissiveMap:h.emissive,emissive:16777215,emissiveIntensity:.1,roughness:.45,metalness:.15,vertexColors:!0});let u=new Me(i.geometry(),this.shopMat);u.receiveShadow=!0,this.group.add(u),s.length&&(this.neonMat=new Tt({vertexColors:!0,toneMapped:!1}),this.group.add(new Me(On(s),this.neonMat)));let f=new Me(n.geometry(),new Be({map:this.tex.roof,roughness:.95}));f.receiveShadow=!0,f.castShadow=!0,this.group.add(f)}buildRooftops(){let e=Rt(5150),t=[],n=[];for(let s of this.buildings){let a=s.x1-s.x0,o=s.z1-s.z0;if(s.h>55)for(let[c,h]of[[s.x0+.5,s.z0+.5],[s.x1-.5,s.z1-.5],[s.x0+.5,s.z1-.5],[s.x1-.5,s.z0+.5]])n.push(c,s.h+1.2,h);if(s.far||a<10||o<10||s.h<6)continue;let l=1+Math.floor(e()*3);for(let c=0;c<l;c++){let h=2+e()*3.5,u=2+e()*3,f=1.2+e()*2,d=In(s.x0+h,s.x1-h,e()),p=In(s.z0+u,s.z1-u,e());t.push(Bn(new it(h,f,u).translate(d,s.h+f/2,p),e()<.5?9079952:7172213))}if(s.h<45&&e()<.25&&(s.style==="brick"||s.style==="cream"||s.style.startsWith("deco"))){let c=In(s.x0+4,s.x1-4,e()),h=In(s.z0+4,s.z1-4,e());t.push(Bn(new It(2.2,2.2,3.4,14).translate(c,s.h+3.4+1.7,h),7031347)),t.push(Bn(new Gs(2.4,1.4,14).translate(c,s.h+6.8+.7,h),4928550));for(let[u,f]of[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])t.push(Bn(new it(.2,3.4,.2).translate(c+u,s.h+1.7,h+f),3815994))}}if(t.length){let s=new Me(On(t.map(a=>(a.attributes.uv&&a.deleteAttribute("uv"),a))),new Be({vertexColors:!0,roughness:.7,metalness:.3}));s.castShadow=s.receiveShadow=!0,this.group.add(s)}let i=new Ve;i.setAttribute("position",new De(n,3)),this.aircraftMat=new Zn({size:2.4,map:ta(),color:16722458,transparent:!0,opacity:0,depthWrite:!1,blending:tn,toneMapped:!1}),this.aircraft=new Wn(i,this.aircraftMat),this.group.add(this.aircraft)}buildBillboards(){let e=Rt(777),t=new Be({color:2764081,roughness:.6,metalness:.6});this.billboardMats=[];let n=[];for(let a=0;a<6;a++){let o=xg(a),l=new Be({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:.15,roughness:.5});n.push(l),this.billboardMats.push(l)}let i=(a,o,l,c,h,u,f,d)=>{let p=new ot,b=new Me(new en(h,u),n[f%n.length]);b.position.y=u/2;let m=new Me(new it(h+.6,u+.6,.4),t);if(m.position.set(0,u/2,-.25),p.add(b,m),d)for(let g of[-h*.3,h*.3]){let _=new Me(new It(.35,.4,d,10),t);_.position.set(g,-d/2,-.25),p.add(_)}return p.position.set(a,o+(d||0),l),p.rotation.y=c,p.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0)}),this.group.add(p),p},s=this.buildings.filter(a=>!a.far&&a.h>14&&a.h<52&&a.x1-a.x0>16);for(let a=0;a<26&&s.length;a++){let o=s.splice(Math.floor(e()*s.length),1)[0],l=(o.x0+o.x1)/2,c=(o.z0+o.z1)/2,h=Ht[ns(Math.round((l+Mt)/zn),0,xi)],u=Ht[ns(Math.round((c+Mt)/zn),0,xi)],f=Math.abs(l-h)<Math.abs(c-u),d=f?h>l?Math.PI/2:-Math.PI/2:u>c?0:Math.PI,p=f?h>l?o.x1-2:o.x0+2:l,b=f?c:u>c?o.z1-2:o.z0+2;i(p,o.h+.4,b,d,12,4.5,a,2.2)}}buildFountain(e,t){let n=new Be({color:12235427,roughness:.8}),i=new Me(new It(6,6.4,.8,40),n);i.position.set(e,xt+.4,t);let s=new Me(new It(5.5,5.5,.1,40),new Be({color:4161173,roughness:.05,metalness:.2}));s.position.set(e,xt+.72,t);let a=new Me(new It(.6,.9,3,16),n);a.position.set(e,xt+1.8,t);let o=new Me(new It(2,1,.5,24),n);o.position.set(e,xt+3.3,t),[i,a,o].forEach(l=>{l.castShadow=l.receiveShadow=!0}),this.group.add(i,s,a,o),this.colliders.addCircle(e,t,6.4,"fountain")}buildGasStation(e,t,n,i,s,a){let o=s<xi/2?n-34:e+34,l=a<xi/2?i-30:t+30,c=new Be({color:14606046,roughness:.4,metalness:.6}),h=new Be({color:1974822,roughness:.6}),u=new Be({color:732746,roughness:.4,emissive:2780840,emissiveIntensity:.2}),f=new ot,d=new Me(new it(30,1,18),c);d.position.set(0,6,0);let p=new Me(new it(30.2,.5,18.2),u);p.position.set(0,5.6,0);let b=new Me(new en(29,17),new Be({color:16777215,emissive:16774888,emissiveIntensity:.15}));b.rotation.x=Math.PI/2,b.position.y=5.48,f.add(d,p,b),this.gasMats=this.gasMats||[],this.gasMats.push(b.material,u);for(let[S,R]of[[-11,-5.5],[11,-5.5],[-11,5.5],[11,5.5]]){let A=new Me(new It(.35,.35,5.6,12),c);A.position.set(S,2.8,R),f.add(A),this.colliders.addCircle(o+S,l+R,.45,"pillar")}for(let[S,R]of[[-5,0],[5,0]]){let A=new Me(new it(2.2,.25,8),new Be({color:12566463}));A.position.set(S,.13,R),f.add(A);for(let C of[-2.2,2.2]){let D=new Me(new it(.9,1.9,.6),h);D.position.set(S,1.2,R+C),f.add(D);let N=new Me(new en(.6,.4),new Tt({color:6737151}));N.position.set(S+.46,1.6,R+C),N.rotation.y=Math.PI/2,f.add(N);let L=N.clone();L.position.x=S-.46,L.rotation.y=-Math.PI/2,f.add(L)}this.colliders.addBox(o+S-1.1,l-4,o+S+1.1,l+4,"pump")}let m=new Me(new it(22,5,12),new Be({color:15328474,roughness:.8})),g=s<xi/2?-26:26;m.position.set(0,2.5,a<xi/2?-26:26),f.add(m);let _=m.position;this.colliders.addBox(o+_.x-11,l+_.z-6,o+_.x+11,l+_.z+6,"shop");let y=document.createElement("canvas");y.width=256,y.height=512;let x=y.getContext("2d");x.fillStyle="#0b2e4a",x.fillRect(0,0,256,512),x.fillStyle="#e8c77a",x.font="bold 64px Georgia",x.textAlign="center",x.fillText("FUEL",128,100),x.fillStyle="#ffffff",x.font="28px Arial",x.fillText("PREMIUM",128,190),x.font="bold 60px Arial",x.fillText("$1.85",128,260),x.font="28px Arial",x.fillText("PER LITRE",128,310),x.fillStyle="#e8c77a",x.fillRect(30,380,196,6),x.font="26px Georgia",x.fillText("OPEN 24H",128,450);let w=new li(y);w.colorSpace=We;let M=new Me(new it(3,6,.5),[h,h,h,h,new Be({map:w,emissiveMap:w,emissive:16777215,emissiveIntensity:.3}),new Be({map:w,emissiveMap:w,emissive:16777215,emissiveIntensity:.3})]);M.position.set(g*.45,5,a<xi/2?12:-12);let v=new Me(new It(.2,.2,2.5),h);v.position.set(M.position.x,1.2,M.position.z),f.add(M,v),this.gasMats.push(M.material[4],M.material[5]),this.colliders.addCircle(o+M.position.x,l+M.position.z,1.6,"sign"),f.position.set(o,xt,l),f.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),this.group.add(f),this.gasStations.push({x:o,z:l,r:14,name:["Westside","Harbour","Northgate"][this.gasStations.length]+" Fuel"})}buildStreetLights(){let e=[],t=(_,y,x)=>e.push({x:_,z:y,ang:x}),n=Mt+zn;for(let _=0;_<=ni;_++)for(let y=0;y<ni;y++){let x=Gt[_],w=Gt[y],M=Gt[y+1];if(Math.abs(x)>n||Math.max(Math.abs(w),Math.abs(M))>n)continue;let v=Math.abs(x)<=Mt&&w>=-Mt&&M<=Mt,S=w+ke+14,R=M-ke-14,A=v?32:40;for(let C=S;C<=R;C+=A)t(x-ke-1.2,C,Math.PI/2),t(x+ke+1.2,C+A/2,-Math.PI/2),t(C,x-ke-1.2,0),t(C+A/2,x+ke+1.2,Math.PI)}let i=e.length,s=new Be({color:3159355,roughness:.45,metalness:.75}),a=[new It(.24,.3,.55,10).translate(0,.27,0),new It(.08,.15,7.7,10).translate(0,.55+3.85,0),new Ja(new Vs(new P(0,8.1,0),new P(0,8.55,.7),new P(0,8.25,2.1)),10,.06,6),new it(.46,.17,1).translate(0,8.17,2.45),new It(.06,.06,.12,6).translate(0,8.3,2.45)].map(_=>_.index?_.toNonIndexed():_);a.forEach(_=>{_.attributes.uv&&_.deleteAttribute("uv")});let o=On(a),l=new Xt(o,s,i);this.lampHeadMat=new Be({color:2236962,emissive:16767392,emissiveIntensity:0,roughness:.4});let c=new Xt(new it(.36,.03,.78).translate(0,8.07,2.47),this.lampHeadMat,i);this.poolMat=new Tt({map:this.tex.pool,transparent:!0,opacity:0,depthWrite:!1,blending:tn,color:16763274,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6});let h=new Xt(new en(15,15).rotateX(-Math.PI/2).translate(0,.07,3.5),this.poolMat,i),u=new Gs(4.2,8,20,1,!0).translate(0,4,0);this.coneMat=new gt({uniforms:{uNight:{value:0},uColor:{value:new ie(1,.78,.5)}},vertexShader:`varying float vH; varying vec3 vN; varying vec3 vV;
        void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); vH = position.y / 8.0;
          vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform float uNight; uniform vec3 uColor; varying float vH; varying vec3 vN; varying vec3 vV;
        void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float a = pow(vH, 1.4) * edge * 0.075 * uNight;
          gl_FragColor = vec4(uColor * a, a); }`,transparent:!0,depthWrite:!1,blending:tn,side:Kt});let f=new Xt(u,this.coneMat,i),d=new be,p=new ht,b=new P(0,1,0),m=new P(1,1,1),g=new P;e.forEach((_,y)=>{let x=xt;_.y=x,_.i=y,p.setFromAxisAngle(b,_.ang),g.set(_.x,x,_.z),d.compose(g,p,m),l.setMatrixAt(y,d),c.setMatrixAt(y,d),g.y=.02,d.compose(g,p,m),h.setMatrixAt(y,d);let w=_.x+Math.sin(_.ang)*2.47,M=_.z+Math.cos(_.ang)*2.47,v=.02,S=x+8-v;d.compose(g.set(w,v,M),p,new P(1,S/8,1)),f.setMatrixAt(y,d);let R=this.colliders.addCircle(_.x,_.z,.24,"lamp");R.breakable=!0,R.onBreak=(A,C)=>this.breakLamp(y,A,C)}),l.castShadow=!0,h.frustumCulled=!1,f.frustumCulled=!1,f.renderOrder=2,this.group.add(l,c,h,f),this.lamps=e,this.lampMesh={post:l,head:c,pool:h,cones:f},this.brokenLamps=new Set}breakLamp(e,t,n){let i=this.lamps[e],s=this.lampMesh;this.brokenLamps.add(e);let a=Math.hypot(t,n)||1;t/=a,n/=a;let o=new ht().setFromAxisAngle(new P(n,0,-t),1.42+Math.random()*.1),l=new ht().setFromAxisAngle(new P(0,1,0),i.ang),c=new be().compose(new P(i.x+t*.3,i.y+.1,i.z+n*.3),o.multiply(l),new P(1,1,1));s.post.setMatrixAt(e,c),s.head.setMatrixAt(e,c);let h=new be().makeScale(0,0,0);s.pool.setMatrixAt(e,h),s.cones.setMatrixAt(e,h);for(let u of["post","head","pool","cones"])s[u].instanceMatrix.needsUpdate=!0;this.onLampBroken&&this.onLampBroken(e)}buildTrafficLights(){let e=bt.CITY_N,t=[];for(let y=0;y<=e;y++)for(let x=0;x<=e;x++){let w=Ht[y],M=Ht[x],v=[];if(x>0&&v.push([0,1]),x<e&&v.push([0,-1]),y>0&&v.push([1,0]),y<e&&v.push([-1,0]),!(v.length<3))for(let[S,R]of v){let A=-R,C=S,D=w-S*(ke+1.5)+A*(ke+1.5),N=M-R*(ke+1.5)+C*(ke+1.5);t.push({x:D,z:N,face:Math.atan2(-S,-R),axis:S!==0?"x":"z",rx:A,rz:C})}}let n=t.length,i=new Be({color:1842978,roughness:.5,metalness:.6}),s=new It(.11,.13,5.2,8).translate(0,2.6+xt,0),a=new it(4.5,.14,.14).translate(2.25,5.1+xt,0),o=new it(.42,1.15,.32).translate(4.2,4.4+xt,0),l=new Xt(s,i,n),c=new Xt(a,i,n),h=new Xt(o,i,n),u=new Mi(.12,10,8),f=new Xt(u,new Tt({toneMapped:!1}),n*3),d=new be,p=new ht,b=new P(0,1,0),m=new P(1,1,1),g=new P,_=new P;t.forEach((y,x)=>{let w=Math.atan2(-y.rz,y.rx)+Math.PI;p.setFromAxisAngle(b,w),g.set(y.x,0,y.z),d.compose(g,p,m),l.setMatrixAt(x,d),c.setMatrixAt(x,d),h.setMatrixAt(x,d);for(let M=0;M<3;M++){_.set(4.2,4.78+xt-M*.37,0).applyQuaternion(p);let v=Math.sin(y.face),S=Math.cos(y.face);g.set(y.x+_.x+v*.17,_.y,y.z+_.z+S*.17),d.compose(g,p,m),f.setMatrixAt(x*3+M,d)}this.colliders.addCircle(y.x,y.z,.2,"signal")}),f.instanceMatrix.needsUpdate=!0,l.castShadow=c.castShadow=h.castShadow=!0,this.group.add(l,c,h,f),this.tlHeads=t,this.tlLamps=f,this.updateTrafficLights(0,!0)}buildBarriers(){let e=Rt(31337),t=[],n=[],i=[],s=[],a=Mt+ke+1.6,o=(w,M,v)=>{let R=Math.ceil(bt.ROAD_W/2.9);for(let A=0;A<R;A++){let C=-bt.ROAD_W/2+2.9*(A+.5)+(e()-.5)*.15,D=v?w:w+C,N=v?M+C:M,L=v?Math.PI/2:0,U=new it(2.9-.12,.42,.62).translate(0,.21,0),B=new it(2.9-.12,.5,.24).translate(0,.66,0);for(let J of[U,B])J.rotateY(L),J.translate(D,0,N),t.push(Bn(J,12170926));let O=new it(2.9-.1,.14,.27).translate(0,.72,0);O.rotateY(L),O.translate(D,0,N),n.push(Bn(O,A%2?16777215:14165546)),A%2===0&&i.push(D,1.05,N)}s.push({x:w,z:M,rot:v?Math.PI/2:0});for(let A of[-1.2,1.2])t.push(Bn(new it(.08,1.4,.08).translate(v?w:w+A,1.3,v?M+A:M),3816770));this.colliders.addBox(w-(v?.5:bt.ROAD_W/2),M-(v?bt.ROAD_W/2:.5),w+(v?.5:bt.ROAD_W/2),M+(v?bt.ROAD_W/2:.5),"barrier")};for(let w of Ht)for(let M of[-1,1])o(w,M*a,!1),o(M*a,w,!0);let l=new Me(On(t.map(w=>w.toNonIndexed())),new Be({vertexColors:!0,roughness:.85})),c=new Me(On(n.map(w=>w.toNonIndexed())),new Be({vertexColors:!0,roughness:.35,emissive:3343364,emissiveIntensity:1}));l.castShadow=l.receiveShadow=c.castShadow=!0,this.group.add(l,c);let h=document.createElement("canvas");h.width=512,h.height=192;let u=h.getContext("2d");u.fillStyle="#f4f1ea",u.fillRect(0,0,512,192),u.fillStyle="#c81e22",u.fillRect(10,10,492,172),u.fillStyle="#f4f1ea",u.fillRect(22,22,468,148),u.fillStyle="#16181b",u.font="bold 62px Arial, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("ROAD CLOSED",256,98);let f=new li(h);f.colorSpace=We,this.barrierSignMat=new Be({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.05,roughness:.5});let d=new en(3.2,1.2),p=new Xt(d,this.barrierSignMat,s.length*2),b=new be,m=new ht,g=new P(0,1,0),_=new P(1,1,1),y=new P;s.forEach((w,M)=>{for(let v of[0,1]){let S=w.rot+v*Math.PI;m.setFromAxisAngle(g,S),y.set(w.x+Math.sin(S)*.16,1.65,w.z+Math.cos(S)*.16),p.setMatrixAt(M*2+v,b.compose(y,m,_))}}),p.castShadow=!0,this.group.add(p);let x=new Ve;x.setAttribute("position",new De(i,3)),this.barrierLampMat=new Zn({size:.9,map:ta(),color:16756768,transparent:!0,opacity:0,depthWrite:!1,blending:tn,toneMapped:!1}),this.group.add(new Wn(x,this.barrierLampMat))}updateTrafficLights(e,t){let n=this.lightState("x",e),i=this.lightState("z",e),s=n+i;if(!t&&s===this.lightPhase)return;this.lightPhase=s;let a={R:new ie(3,.15,.1),Y:new ie(3,1.6,.1),G:new ie(.2,3,.8)},o=new ie(.07,.07,.07);this.tlHeads.forEach((l,c)=>{let h=l.axis==="x"?n:i;this.tlLamps.setColorAt(c*3,h==="R"?a.R:o),this.tlLamps.setColorAt(c*3+1,h==="Y"?a.Y:o),this.tlLamps.setColorAt(c*3+2,h==="G"?a.G:o)}),this.tlLamps.instanceColor.needsUpdate=!0}buildTrees(){this.buildPalms(this.trees.filter(M=>M.kind===2));let e=this.trees.filter(M=>M.kind!==2),t=e.length,n=new It(.18,.3,3.2,7).translate(0,1.6,0),s=On([[0,4.7,0,2.2],[1.3,4.2,.4,1.5],[-1.2,4.3,-.5,1.6],[.3,5.6,-.9,1.5],[-.4,5.5,1,1.4],[.9,3.7,-1,1.2]].map(([M,v,S,R])=>{let A=new Xa(R,1).translate(M,v,S),C=A.attributes.position,D=new Float32Array(C.count*3);for(let N=0;N<C.count;N++){let L=.55+.45*vg(3,6.4,C.getY(N));D[N*3]=D[N*3+1]=D[N*3+2]=L}return A.setAttribute("color",new Ke(D,3)),A.deleteAttribute("uv"),A})),a=On([[2.3,3.6,3.6],[1.8,3.2,5.6],[1.2,2.8,7.4]].map(([M,v,S])=>{let R=new Gs(M,v,9).translate(0,S,0).toNonIndexed(),A=R.attributes.position,C=new Float32Array(A.count*3);for(let D=0;D<A.count;D++){let N=.6+.4*vg(S-v/2,S+v/2,A.getY(D));C[D*3]=C[D*3+1]=C[D*3+2]=N}return R.setAttribute("color",new Ke(C,3)),R.deleteAttribute("uv"),R}));((M,v)=>{let S=M.attributes.position;for(let R=0;R<S.count;R++){let A=S.getX(R),C=S.getY(R),D=S.getZ(R),N=ia(Math.round(A*100)+Math.round(D*37),Math.round(C*100))-.5,L=ia(Math.round(D*100),Math.round(A*53)+Math.round(C*11))-.5;S.setXYZ(R,A*(1+N*v),C*(1+L*v*.5),D*(1+N*v))}M.computeVertexNormals()})(s,.12);let l=new Be({map:this.tex.bark,roughness:1}),c=new Be({color:16777215,roughness:.85,vertexColors:!0}),h=[e.filter(M=>M.kind===0),e.filter(M=>M.kind===1)],u=new Xt(n,l,t),f=new Xt(s,c,h[0].length||1),d=new Xt(a,c,h[1].length||1),p=new be,b=new ht,m=new P,g=new P,_=new P(0,1,0),y=new ie,x=Rt(99),w=0;h.forEach((M,v)=>{let S=v===0?f:d;M.forEach((R,A)=>{b.setFromAxisAngle(_,x()*6.28),m.setScalar(R.s),g.set(R.x,R.y-.1,R.z),p.compose(g,b,m),u.setMatrixAt(w++,p),S.setMatrixAt(A,p),y.setHSL(v===0?.22+x()*.08:.3+x()*.05,.45+x()*.2,v===0?.26+x()*.12:.18+x()*.06),S.setColorAt(A,y),R.far||this.colliders.addCircle(R.x,R.z,.4*R.s,"tree")})}),f.count=h[0].length,d.count=h[1].length,[u,f,d].forEach(M=>{M.castShadow=!0,M.receiveShadow=!0,this.group.add(M)})}buildPalms(e){if(!e.length)return;let t=Rt(4711),n=new It(.16,.3,9,8,12,!0).translate(0,4.5,0),i=n.attributes.position;for(let x=0;x<i.count;x++){let w=i.getY(x);i.setX(x,i.getX(x)+.016*w*w)}n.computeVertexNormals();let s=new P(.016*81,9,0),a=[],o=11;for(let x=0;x<o;x++){let w=4.4+t()*1.2,M=new en(1.25,w,2,10);M.rotateX(-Math.PI/2),M.translate(0,0,w/2);let v=M.attributes.position,S=.5+t()*.35,R=.075+t()*.05;for(let A=0;A<v.count;A++){let C=v.getZ(A),D=v.getX(A);v.setY(A,C*S-C*C*R-Math.abs(D)*.35)}M.computeVertexNormals(),M.rotateZ((t()-.5)*.3),M.rotateY(x/o*Math.PI*2+t()*.3),M.translate(s.x,s.y-.1,s.z),a.push(M)}let l=new Mi(.17,7,6);for(let x=0;x<4;x++)a.push(Bn(l.clone().translate(s.x+Math.cos(x*1.6)*.25,s.y-.35,s.z+Math.sin(x*1.6)*.25),5980965));let c=On(a.map(x=>{let w=x.index?x.toNonIndexed():x;return w.attributes.color?w:Bn(w,16777215)})),h=new Be({map:gg(),roughness:.95});h.map.repeat.set(2,3);let u=new Be({map:mg(),alphaTest:.45,side:Kt,roughness:.75,vertexColors:!0}),f=new Xt(n,h,e.length),d=new Xt(c,u,e.length),p=new be,b=new ht,m=new P,g=new P,_=new P(0,1,0),y=new ie;e.forEach((x,w)=>{b.setFromAxisAngle(_,t()*6.283),m.setScalar(x.s),g.set(x.x,x.y-.1,x.z),p.compose(g,b,m),f.setMatrixAt(w,p),d.setMatrixAt(w,p),y.setHSL(.2+t()*.07,.5+t()*.2,.55+t()*.2),d.setColorAt(w,y),x.far||this.colliders.addCircle(x.x,x.z,.35*x.s,"palm")}),[f,d].forEach(x=>{x.castShadow=!0,x.receiveShadow=!0,this.group.add(x)}),this.palmCount=e.length}buildBounds(){let e=sS,t=600;this.colliders.addBox(-e-t,-e-t,e+t,-e,"bound"),this.colliders.addBox(-e-t,e,e+t,e+t,"bound"),this.colliders.addBox(-e-t,-e,-e,e,"bound"),this.colliders.addBox(e,-e,e+t,e,"bound")}buildSpots(){let e=bt.CITY_N,t=ke-1.6;for(let a=0;a<=e;a++)for(let o=0;o<e;o++){let l=Ht[o]+ke+22,c=Ht[o+1]-ke-22;for(let h=l;h<=c;h+=28){let u=Ht[a],f=Ht[a];this.pickupSpots.push({x:u-t,z:h,yaw:0}),this.pickupSpots.push({x:u+t,z:h,yaw:Math.PI}),this.pickupSpots.push({x:h,z:f+t,yaw:Math.PI/2}),this.pickupSpots.push({x:h,z:f-t,yaw:-Math.PI/2})}}let n=Rt(4242),i=30,s=0;for(;this.tokenSpots.length<i&&s++<5e3;){let a=Mt+ke-4,o=(n()-.5)*2*a,l=(n()-.5)*2*a,c=this.heightAt(o,l);this.colliders.blocked(o,l,3)||this.tokenSpots.some(h=>Math.hypot(h.x-o,h.z-l)<75)||this.tokenSpots.push({id:"t"+this.tokenSpots.length,x:o,z:l,y:c+1.4})}}buildMinimap(){let t=Mt+zn,n=1024/(t*2),i=document.createElement("canvas");i.width=i.height=1024;let s=i.getContext("2d"),a=h=>(h+t)*n,o=h=>(h+t)*n;s.fillStyle="#17191d",s.fillRect(0,0,1024,1024);for(let h=0;h<ni;h++)for(let u=0;u<ni;u++){let f=Gt[h]+ke,d=Gt[h+1]-ke,p=Gt[u]+ke,b=Gt[u+1]-ke,m=this.blockAt((f+d)/2,(p+b)/2);s.fillStyle=m?m.type==="park"?"#3f6a3a":"#3b3e43":"#24272b",s.fillRect(a(f),o(p),(d-f)*n,(b-p)*n)}for(let h of this.buildings)s.fillStyle=h.far?"#3a3d42":"#5b6068",s.fillRect(a(h.x0),o(h.z0),(h.x1-h.x0)*n,(h.z1-h.z0)*n);s.lineCap="butt",s.lineWidth=bt.ROAD_W*n;let l=Mt+ke;s.strokeStyle="#4a4d52";for(let h of Gt)s.beginPath(),s.moveTo(a(h),o(-t)),s.lineTo(a(h),o(t)),s.stroke(),s.beginPath(),s.moveTo(a(-t),o(h)),s.lineTo(a(t),o(h)),s.stroke();s.strokeStyle="#a7a9ad";for(let h of Ht)s.beginPath(),s.moveTo(a(h),o(-l)),s.lineTo(a(h),o(l)),s.stroke(),s.beginPath(),s.moveTo(a(-l),o(h)),s.lineTo(a(l),o(h)),s.stroke();s.fillStyle="#d8262a";let c=Mt+ke+1.6;for(let h of Ht)for(let u of[-1,1])s.fillRect(a(h-ke),o(u*c)-2,bt.ROAD_W*n,4),s.fillRect(a(u*c)-2,o(h-ke),4,bt.ROAD_W*n);s.fillStyle="#d6b36a";for(let h of this.gasStations)s.beginPath(),s.arc(a(h.x),o(h.z),5,0,6.28),s.fill();this.map={canvas:i,scale:n,ext:t,size:1024}}setWet(e){this.wet=e,this.roadMat.roughness=e?.28:.9,this.roadMat.metalness=e?.1:0,this.roadMat.color.setScalar(e?.6:1),this.roadMat.needsUpdate=!0}setNight(e){this.night=e;for(let t of this.buildingMats)t.emissiveIntensity=e*.7;this.lampHeadMat.emissiveIntensity=e*4,this.poolMat.opacity=e*(this.wet?.45:.6),this.coneMat&&(this.coneMat.uniforms.uNight.value=e),this.billboardMats&&this.billboardMats.forEach(t=>t.emissiveIntensity=.12+e*1.1),this.barrierSignMat&&(this.barrierSignMat.emissiveIntensity=.05+e*.5),this.lampMesh&&(this.lampMesh.cones.visible=e>.02&&!this.conesOff),this.neonMat&&this.neonMat.color.setScalar(.3+e*1.5),this.shopMat&&(this.shopMat.emissiveIntensity=.06+e*.55),this.gasMats&&this.gasMats.forEach(t=>t.emissiveIntensity=.2+e*1.2)}update(e,t){this.time=t;for(let n of this.turbines)n.rotor.rotation.z+=n.speed*e;this.aircraftMat&&(this.aircraftMat.opacity=this.night*(Math.sin(t*2.6)>.55?1:.08)),this.barrierLampMat&&(this.barrierLampMat.opacity=(.35+this.night*.65)*(Math.sin(t*5.5)>0?1:.15)),this.waterNormal&&(this.waterNormal.offset.x+=e*.012,this.waterNormal.offset.y+=e*.007),this.foamTex&&(this.foamTex.offset.x+=e*.01,this.foamMat.opacity=.45+.25*Math.sin(t*.9)),this.updateTrafficLights(t,!1)}};var{ROADS:Jc,ROAD_HALF:aS,RING_R:oS,CITY_N:sa}=bt,ra=[[1,0],[0,1],[-1,0],[0,-1]],Mg=(r,e,t)=>r<e?e:r>t?t:r,Sg=["#e9e9e6","#1b1c1f","#7d8288","#8e1b1b","#1d3557","#c9c3b5","#3c4a3a","#5b3b2a","#d4d1c7","#283044","#a3a7ab","#6b0f1a"],is={};function lS(){return is.body||(is.body=new Be({vertexColors:!0,metalness:.45,roughness:.38}),is.head=new Be({color:16777215,emissive:16774102,emissiveIntensity:.8}),is.tailOff=new Be({color:5570560,emissive:16718362,emissiveIntensity:.4}),is.tailOn=new Be({color:5570560,emissive:16718362,emissiveIntensity:2.4})),is}function wg(r,e){r=r.index?r.toNonIndexed():r;let t=new ie(e),n=r.attributes.position.count,i=new Float32Array(n*3);for(let s=0;s<n;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b;return r.setAttribute("color",new Ke(i,3)),r.attributes.uv&&r.deleteAttribute("uv"),r}function Tg(r){let e=lS(),t=r()<.2?"suv":r()<.35?"van":"sedan",n=t==="van"?5:t==="suv"?4.7:4.6,i=t==="van"?2:1.85,s=t==="van"?1.25:t==="suv"?.95:.75,a=Sg[Math.floor(r()*Sg.length)],o=[],l=(_,y,x,w,M,v,S)=>o.push(wg(new it(_,y,x).translate(w,M,v),S));l(i,s,n,0,.32+s/2,0,a);let c=t==="van"?.75:.62,h=t==="van"?n*.72:n*.52,u=t==="van"?-.25:-.2;l(i*.9,c,h,0,.32+s+c/2-.02,u,1382685),l(i*.86,.06,h*.92,0,.32+s+c+.01,u,a),l(i*1.01,.28,.25,0,.42,n/2,1118481),l(i*1.01,.28,.25,0,.42,-n/2,1118481);for(let[_,y]of[[i/2-.1,n/2-.85],[-i/2+.1,n/2-.85],[i/2-.1,-n/2+.85],[-i/2+.1,-n/2+.85]]){let x=new It(.34,.34,.26,12);x.rotateZ(Math.PI/2),x.translate(_,.34,y),o.push(wg(x,1184274))}let f=new ot,d=new Me(On(o),e.body);d.castShadow=!0;let p=[],b=[];for(let _ of[1,-1])p.push(new it(.45,.14,.05).translate(_*(i/2-.3),.32+s*.7,n/2+.01)),b.push(new it(.45,.14,.05).translate(_*(i/2-.3),.32+s*.7,-n/2-.01));let m=new Me(On(p),e.head),g=new Me(On(b),e.tailOff);return f.add(d,m,g),{group:f,L:n,W:i,tail:g}}var Zc=class{constructor(e,t){Object.assign(this,e),this.kind=t,this.pos=new se,this.yaw=0,this.v=0,this.vMax=12,this.path=[],this.pi=0,this.knock=null,this.stuck=0,this.ignoreObs=0,this.nearMissCD=0}},$c=class{constructor(e,t,n="medium"){this.scene=e,this.world=t,this.cars=[],this.group=new ot,e.add(this.group),this.r=Rt(777);let i=n==="low"?14:n==="high"?34:26,s=n==="low"?6:n==="high"?16:12;s=0;let a=er.traffic?i:0;for(let o=0;o<a;o++)this.spawnCity();for(let o=0;o<s;o++)this.spawnRing(o,s);t.colliders.dynamic.push(this)}spawnCity(){let e=this.r,t=new Zc(Tg(e),"city");t.lane=e()<.5?bt.LANE_IN:bt.LANE_OUT,t.vMax=10+e()*5;for(let a=0;a<50;a++){let o=Math.floor(e()*(sa+1)),l=Math.floor(e()*(sa+1)),c=Math.floor(e()*4),h=o+ra[c][0],u=l+ra[c][1];if(!(h<0||u<0||h>sa||u>sa)){t.node=[o,l],t.dir=c;break}}this.planLeg(t,!0);let n=t.path[0],i=t.path[1],s=e();t.pos.set(n.x+(i.x-n.x)*s,n.z+(i.z-n.z)*s),t.pi=1,t.yaw=Math.atan2(i.x-n.x,i.z-n.z),t.v=t.vMax*.6,this.cars.push(t),this.group.add(t.group)}spawnRing(e,t){let n=this.r,i=new Zc(Tg(n),"ring"),s=e%2===0;i.dirSign=s?1:-1,i.radius=oS+(s?-1:1)*(n()<.5?2.9:8.7),i.theta=e/t*Math.PI*2+n()*.2,i.vMax=21+n()*8,i.v=i.vMax,i.pos.set(Math.cos(i.theta)*i.radius,Math.sin(i.theta)*i.radius),this.ringPath(i),i.yaw=Math.atan2(i.path[0].x-i.pos.x,i.path[0].z-i.pos.y),this.cars.push(i),this.group.add(i.group)}ringPath(e){e.path=[];for(let t=1;t<=12;t++){let n=e.theta+e.dirSign*t*(14/e.radius);e.path.push({x:Math.cos(n)*e.radius,z:Math.sin(n)*e.radius})}e.pi=0}planLeg(e,t){let[n,i]=e.node,s=ra[e.dir],a=[-s[1],s[0]],o={x:Jc[n],z:Jc[i]},l=n+s[0],c=i+s[1],h={x:Jc[l],z:Jc[c]},u=e.lane,f=aS+3,d=[];d.push({x:o.x+s[0]*f+a[0]*u,z:o.z+s[1]*f+a[1]*u});let p={x:h.x-s[0]*f+a[0]*u,z:h.z-s[1]*f+a[1]*u,stop:!0,axis:s[0]!==0?"x":"z"};d.push(p);let b=[];for(let M of[0,1,-1]){let v=(e.dir+(M===1?1:M===-1?3:0))%4,S=l+ra[v][0],R=c+ra[v][1];S<0||R<0||S>sa||R>sa||b.push({nd:v,w:M===0?2.2:1})}let m=b.reduce((M,v)=>M+v.w,0),g=this.r()*m,_=b[0]?.nd??(e.dir+2)%4;for(let M of b)if(g-=M.w,g<=0){_=M.nd;break}let y=ra[_],x=[-y[1],y[0]],w={x:h.x+y[0]*f+x[0]*u,z:h.z+y[1]*f+x[1]*u};if(_===e.dir)d.push({x:(p.x+w.x)/2,z:(p.z+w.z)/2,inter:!0});else{let M={x:h.x+a[0]*u+x[0]*u,z:h.z+a[1]*u+x[1]*u};_===(e.dir+2)%4&&(M.x=h.x+s[0]*6,M.z=h.z+s[1]*6);for(let v=1;v<=6;v++){let S=v/7,R=(1-S)*(1-S),A=2*(1-S)*S,C=S*S;d.push({x:R*p.x+A*M.x+C*w.x,z:R*p.z+A*M.z+C*w.z,inter:!0,turn:!0})}}d.push({x:w.x,z:w.z,inter:!0}),e.path=t?d:d.slice(1),e.pi=0,e.node=[l,c],e.dir=_}collide(e,t,n,i){for(let s of this.cars){let a=Math.sin(s.yaw),o=Math.cos(s.yaw);for(let l of[-.28,.28]){let c=s.pos.x+a*s.L*l*1.1,h=s.pos.y+o*s.L*l*1.1,u=e-c,f=t-h,d=n+s.W/2+.1,p=u*u+f*f;if(p<d*d&&p>1e-6){let b=Math.sqrt(p);i.push({nx:u/b,nz:f/b,pen:(d-b)*.6,dynamic:!0,tag:"car",onHit:(m,g)=>this.hit(s,m,g)})}}}}hit(e,t,n){e.knock={vx:t*.6,vz:n*.6,t:1.4},e.v*=.2,this.lastHit=e}update(e,t,n){let i=this.cars;for(let s of i){if(s.nearMissCD=Math.max(0,s.nearMissCD-e),s.knock){s.pos.x+=s.knock.vx*e,s.pos.y+=s.knock.vz*e,s.knock.vx*=.95,s.knock.vz*=.95,s.knock.t-=e,s.knock.t<=0&&(s.knock=null),this.place(s,e);continue}s.kind==="ring"&&s.pi>=s.path.length-6&&(s.theta=Math.atan2(s.pos.y,s.pos.x),this.ringPath(s));let a=s.path[s.pi];a||(s.kind==="city"?this.planLeg(s):this.ringPath(s),a=s.path[s.pi]);let o=a.x-s.pos.x,l=a.z-s.pos.y,c=Math.hypot(o,l),h=(y,x)=>{if(!y.stop)return!1;let w=this.world.lightState(y.axis);return w==="R"||w==="Y"&&x>12};c<(a.turn?2.5:3.2)&&!(h(a,99)&&s.v<4)&&(s.pi++,s.pi>=s.path.length&&(s.kind==="city"?this.planLeg(s):this.ringPath(s)),a=s.path[s.pi],o=a.x-s.pos.x,l=a.z-s.pos.y,c=Math.hypot(o,l));let u=s.vMax;if(s.path.slice(s.pi,s.pi+3).some(y=>y.turn)&&(u=Math.min(u,6.5)),a.stop){let y=this.world.lightState(a.axis);y!=="G"&&!(y==="Y"&&c<12&&s.v>4)&&(u=Math.min(u,Math.sqrt(Math.max(0,2*3.5*(c-1.5)))))}let d=Math.sin(s.yaw),p=Math.cos(s.yaw),b=(y,x,w)=>{let M=y-s.pos.x,v=x-s.pos.y,S=M*d+v*p;S<0||S>26||Math.abs(M*p-v*d)>2.3||(u=Math.min(u,Math.max(0,(S-w/2-s.L/2-2.5)*.9)))};if(t&&b(t.x,t.z,5.5),s.ignoreObs<=0)for(let y of i)y!==s&&b(y.pos.x,y.pos.y,y.L);s.ignoreObs=Math.max(0,s.ignoreObs-e),u<.3&&!a.stop?(s.stuck+=e,s.stuck>7&&(s.ignoreObs=2.5,s.stuck=0)):s.stuck=0,s.v+=Mg(u-s.v,-7*e,2.6*e),s.v=Math.max(0,s.v);let g=Math.atan2(o,l)-s.yaw;g=Math.atan2(Math.sin(g),Math.cos(g));let _=(.4+s.v*.16)*e;if(s.yaw+=Mg(g,-_,_),s.pos.x+=Math.sin(s.yaw)*s.v*e,s.pos.y+=Math.cos(s.yaw)*s.v*e,s.braking=u<s.v-.5,this.place(s,e),t&&n>14&&s.nearMissCD<=0){let y=Math.hypot(t.x-s.pos.x,t.z-s.pos.y);y<4.1&&y>2.6&&(s.nearMissCD=4,this.onNearMiss&&this.onNearMiss(s))}}}place(e,t){let n=this.world.heightAt(e.pos.x,e.pos.y);e.group.position.set(e.pos.x,n,e.pos.y),e.group.rotation.y=e.yaw,e.tail.material=e.braking?is.tailOn:is.tailOff}forEachCar(e){for(let t of this.cars)e(t.pos.x,t.pos.y,t.yaw)}};var Qc=class{constructor(e,t){this.scene=e,this.renderer=t;let n=this.N=260,i=new Ve;this.pos=new Float32Array(n*3),this.size=new Float32Array(n),this.alpha=new Float32Array(n),this.col=new Float32Array(n*3),i.setAttribute("position",new Ke(this.pos,3)),i.setAttribute("size",new Ke(this.size,1)),i.setAttribute("alpha",new Ke(this.alpha,1)),i.setAttribute("color",new Ke(this.col,3)),this.parts=Array.from({length:n},()=>({life:0,max:1,vx:0,vy:0,vz:0,s0:1,s1:3,a0:.5})),this.mat=new gt({uniforms:{map:{value:ug()},scale:{value:400}},vertexShader:`attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC;
        uniform float scale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; vA = alpha; vC = color; }`,fragmentShader:`uniform sampler2D map; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA * 3.0); }`,transparent:!0,depthWrite:!1}),this.points=new Wn(i,this.mat),this.points.frustumCulled=!1,e.add(this.points),this.next=0;let s=this.S=900,a=new Ve;this.skPos=new Float32Array(s*6*3),this.skA=new Float32Array(s*6),a.setAttribute("position",new Ke(this.skPos,3)),a.setAttribute("a",new Ke(this.skA,1)),this.skMat=new gt({vertexShader:"attribute float a; varying float vA; void main(){ vA=a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.03,0.03,0.03, vA*0.55); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),this.skids=new Me(a,this.skMat),this.skids.frustumCulled=!1,e.add(this.skids),this.skIdx=0,this.lastMark={},this.tmp=new P}setPixelRatio(e,t){this.mat.uniforms.scale.value=t*.5*e}emit(e,t,n,{vx:i=0,vy:s=1,vz:a=0,life:o=1.6,s0:l=.8,s1:c=4.5,a0:h=.35,color:u=[.85,.85,.85]}={}){let f=this.next;this.next=(this.next+1)%this.N;let d=this.parts[f];d.life=o,d.max=o,d.vx=i,d.vy=s,d.vz=a,d.s0=l,d.s1=c,d.a0=h,this.pos[f*3]=e,this.pos[f*3+1]=t,this.pos[f*3+2]=n,this.col[f*3]=u[0],this.col[f*3+1]=u[1],this.col[f*3+2]=u[2]}mark(e,t,n,i=.26){let s=this.lastMark[e];if(!n){this.lastMark[e]=null;return}if(!s){this.lastMark[e]=t.clone();return}let a=t.x-s.x,o=t.z-s.z,l=Math.hypot(a,o);if(l<.5)return;if(l>5){this.lastMark[e]=t.clone();return}let c=-o/l*i/2,h=a/l*i/2,u=this.skIdx;this.skIdx=(this.skIdx+1)%this.S;let f=s.y+.02,d=t.y+.02,p=[s.x-c,f,s.z-h,s.x+c,f,s.z+h,t.x+c,d,t.z+h,s.x-c,f,s.z-h,t.x+c,d,t.z+h,t.x-c,d,t.z-h];this.skPos.set(p,u*18);for(let b=0;b<6;b++)this.skA[u*6+b]=1;this.skids.geometry.attributes.position.needsUpdate=!0,this.skids.geometry.attributes.a.needsUpdate=!0,s.copy(t)}update(e,t){for(let c=0;c<this.N;c++){let h=this.parts[c];if(h.life<=0){this.alpha[c]=0;continue}h.life-=e;let u=1-h.life/h.max;this.pos[c*3]+=h.vx*e,this.pos[c*3+1]+=h.vy*e,this.pos[c*3+2]+=h.vz*e,h.vx*=.97,h.vz*=.97,h.vy*=.98,this.size[c]=h.s0+(h.s1-h.s0)*u,this.alpha[c]=h.a0*(1-u)*Math.min(1,u*8)}let n=this.points.geometry.attributes;if(n.position.needsUpdate=n.size.needsUpdate=n.alpha.needsUpdate=n.color.needsUpdate=!0,(this._fadeT=(this._fadeT||0)+e)>.5){this._fadeT=0;let c=!1;for(let h=0;h<this.skA.length;h++)this.skA[h]>0&&(this.skA[h]=Math.max(0,this.skA[h]-.004),c=!0);c&&(this.skids.geometry.attributes.a.needsUpdate=!0)}if(!t||!t.rig)return;let i=t,s=i.speed,a=i.slipAmount,o=i.surface,l=this.tmp;for(let c of["RL","RR","FL","FR"]){i.wheelWorld(c,l);let h=c[0]==="R",u=!i.airborne&&(o==="road"||o==="pavement")&&(h&&a>.25||i.brakeIn>.85&&s>12&&h);if(this.mark(c,l,u&&(h||a>.6)),!i.airborne){if((o==="road"||o==="pavement")&&h&&a>.35&&Math.random()<a*.6&&this.emit(l.x,l.y+.25,l.z,{vx:(Math.random()-.5)*2-i.vel.x*.1,vy:.8+Math.random(),vz:(Math.random()-.5)*2-i.vel.z*.1,life:1.4+Math.random()*.6,s0:.7,s1:3.6,a0:.09+a*.12,color:[.55,.55,.57]}),(o==="grass"||o==="sand")&&s>6&&Math.random()<Math.min(.7,s/35)){let f=o==="sand"?[.78,.7,.52]:[.55,.47,.35];this.emit(l.x,l.y+.2,l.z,{vx:-i.vel.x*.15+(Math.random()-.5),vy:.6+Math.random()*.8,vz:-i.vel.z*.15+(Math.random()-.5),life:1.4,s0:.8,s1:4,a0:.16,color:f})}o==="water"&&s>2&&Math.random()<.8&&this.emit(l.x,l.y+.3,l.z,{vx:(Math.random()-.5)*3,vy:2+Math.random()*2,vz:(Math.random()-.5)*3,life:.9,s0:.5,s1:2.5,a0:.35,color:[.85,.92,1]})}}}burst(e,t,n,i=10,s=[.7,.7,.7]){for(let a=0;a<i;a++)this.emit(e,t,n,{vx:(Math.random()-.5)*5,vy:Math.random()*2.5,vz:(Math.random()-.5)*5,life:1+Math.random(),s0:.6,s1:3,a0:.3,color:s})}};var eh=class{constructor(){this.ready=!1,this.volume=.7,this.hornOn=!1}init(){if(!er.audio)return;if(this.ready){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.volume;let n=t.createDynamicsCompressor();this.master.connect(n),n.connect(t.destination);let i=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=i.getChannelData(0);for(let m=0;m<s.length;m++)s[m]=Math.random()*2-1;this.noiseBuf=i;let a=()=>{let m=t.createBufferSource();return m.buffer=i,m.loop=!0,m.start(),m};this.engGain=t.createGain(),this.engGain.gain.value=0,this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=600,this.engFilter.Q.value=.8;let o=t.createWaveShaper(),l=new Float32Array(256);for(let m=0;m<256;m++){let g=m/128-1;l[m]=Math.tanh(g*1.6)}o.curve=l,this.oscs=[];let c=(m,g,_)=>{let y=t.createOscillator();y.type=m;let x=t.createGain();x.gain.value=_,y.connect(x),x.connect(o),y.start(),this.oscs.push({o:y,mult:g,g:x})};c("sawtooth",.5,.35),c("square",1,.12),c("sawtooth",1.5,.1),c("triangle",.25,.45),o.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.master),this.intake=t.createGain(),this.intake.gain.value=0;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=900,h.Q.value=.7,a().connect(h),h.connect(this.intake),this.intake.connect(this.master),this.intakeF=h,this.skid=t.createGain(),this.skid.gain.value=0;let u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=1500,u.Q.value=6;let f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=2300,f.Q.value=8;let d=a();d.connect(u),d.connect(f),u.connect(this.skid),f.connect(this.skid),this.skid.connect(this.master),this.wind=t.createGain(),this.wind.gain.value=0;let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=500,a().connect(p),p.connect(this.wind),this.wind.connect(this.master),this.windF=p,this.horn=t.createGain(),this.horn.gain.value=0;let b=t.createBiquadFilter();b.type="lowpass",b.frequency.value=1800;for(let m of[415,494]){let g=t.createOscillator();g.type="square",g.frequency.value=m,g.connect(b),g.start()}b.connect(this.horn),this.horn.connect(this.master),this.ready=!0}setVolume(e){this.volume=e,this.ready&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}update(e,t){if(!this.ready)return;let n=this.ctx.currentTime;if(!e||!t){this.engGain.gain.setTargetAtTime(0,n,.1),this.skid.gain.setTargetAtTime(0,n,.05),this.wind.gain.setTargetAtTime(0,n,.1),this.intake.gain.setTargetAtTime(0,n,.1),this.horn.gain.setTargetAtTime(0,n,.02);return}let i=e.engineOn&&e.fuel>0,s=e.rpm,a=s/60*6;for(let h of this.oscs)h.o.frequency.setTargetAtTime(Math.max(20,a*h.mult),n,.03);let o=e.throttle;this.engFilter.frequency.setTargetAtTime(250+o*1400+s*.25,n,.05),this.engGain.gain.setTargetAtTime(i?.06+o*.11+s/6500*.05:0,n,.06),this.intake.gain.setTargetAtTime(i?o*(s/6500)*.05:0,n,.08),this.intakeF.frequency.setTargetAtTime(500+s*.3,n,.05);let l=e.surface==="road"||e.surface==="pavement"?e.slipAmount:0;this.skid.gain.setTargetAtTime(l>.25?Math.min(.22,(l-.2)*.35):0,n,.05);let c=e.speed;this.wind.gain.setTargetAtTime(Math.min(.16,c*c*45e-6+(e.surface==="grass"?c*.004:0)),n,.1),this.windF.frequency.setTargetAtTime(300+c*14,n,.1),this.horn.gain.setTargetAtTime(this.hornOn?.12:0,n,.01)}_tone(e,t,n="sine",i=.15,s=0,a=0){if(!this.ready)return;let o=this.ctx,l=o.currentTime+s,c=o.createOscillator();c.type=n,c.frequency.setValueAtTime(e,l),a&&c.frequency.exponentialRampToValueAtTime(e*a,l+t);let h=o.createGain();h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(i,l+.01),h.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+t+.05)}_noise(e,t,n,i=0){if(!this.ready)return;let s=this.ctx,a=s.currentTime+i,o=s.createBufferSource();o.buffer=this.noiseBuf;let l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=t;let c=s.createGain();c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(c),c.connect(this.master),o.start(a),o.stop(a+e+.05)}sfx(e,t=1){switch(e){case"cash":this._tone(1318,.12,"sine",.08),this._tone(1760,.2,"sine",.07,.06);break;case"bigcash":[880,1108,1318,1760].forEach((n,i)=>this._tone(n,.3,"triangle",.08,i*.07));break;case"token":[1046,1318,1568,2093].forEach((n,i)=>this._tone(n,.35,"sine",.09,i*.06));break;case"crash":this._noise(.4+t*.3,900,Math.min(.6,.15+t*.05)),this._tone(70,.3,"sine",Math.min(.4,t*.05),0,.5);break;case"click":this._tone(900,.05,"square",.04);break;case"hover":this._tone(1400,.03,"sine",.025);break;case"door":this._noise(.18,300,.35),this._tone(110,.15,"sine",.2,0,.6);break;case"level":[523,659,784,1046,1318].forEach((n,i)=>this._tone(n,.4,"triangle",.09,i*.09));break;case"fuel":this._tone(600,.06,"sine",.03);break;case"error":this._tone(220,.2,"square",.06),this._tone(180,.25,"square",.06,.12);break;case"start":this._noise(.6,400,.15),this._tone(55,.9,"sawtooth",.12,.05,2.2);break;case"mission":[659,880,1174].forEach((n,i)=>this._tone(n,.25,"sine",.08,i*.1));break}}};var th=class{constructor(){this.keys=new Set,this.pressed=new Set,this.touch={throttle:0,brake:0,steer:0,handbrake:!1,drift:!1},this.state={throttle:0,brake:0,steer:0,handbrake:!1,drift:!1,shiftUp:!1,shiftDown:!1},this._steerKb=0,this.mouse={rmb:!1,lmb:!1,dx:0,dy:0,wheel:0},this.allowLeftDrag=!1,window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="SELECT")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","ShiftLeft","ShiftRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code))}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.mouse.rmb=this.mouse.lmb=!1});let e=document.getElementById("game");window.addEventListener("mousedown",t=>{if(!(t.target!==e&&t.target.closest&&t.target.closest("button, a, select, input, .garage-panel, .card, .map-panel, .menu-nav"))){if(t.button===2&&(this.mouse.rmb=!0,t.target===e))try{e.requestPointerLock&&e.requestPointerLock()}catch{}t.button===0&&(this.mouse.lmb=!0)}}),window.addEventListener("contextmenu",t=>{(!t.target.closest||!t.target.closest("input, select"))&&t.preventDefault()}),window.addEventListener("mouseup",t=>{t.button===2&&(this.mouse.rmb=!1,document.pointerLockElement===e&&document.exitPointerLock()),t.button===0&&(this.mouse.lmb=!1)}),window.addEventListener("mousemove",t=>{if(this.mouse.rmb||this.mouse.lmb&&this.allowLeftDrag){if(Math.abs(t.movementX)>300||Math.abs(t.movementY)>300)return;this.mouse.dx+=t.movementX,this.mouse.dy+=t.movementY}}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||(this.mouse.rmb=!1)}),window.addEventListener("wheel",t=>{(t.target===e||!t.target.closest||!t.target.closest(".g-body, .garage-panel, .card"))&&(this.mouse.wheel+=Math.sign(t.deltaY))},{passive:!0}),e.addEventListener("contextmenu",t=>t.preventDefault()),this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.isTouch&&this.setupTouch()}setupTouch(){document.getElementById("touch").classList.remove("hidden");let t=(n,i,s)=>{let a=document.getElementById(n);a.addEventListener("touchstart",l=>{l.preventDefault(),i(),a.classList.add("on")},{passive:!1});let o=l=>{l.preventDefault(),s(),a.classList.remove("on")};a.addEventListener("touchend",o,{passive:!1}),a.addEventListener("touchcancel",o,{passive:!1})};t("t-gas",()=>this.touch.throttle=1,()=>this.touch.throttle=0),t("t-brake",()=>this.touch.brake=1,()=>this.touch.brake=0),t("t-hb",()=>this.touch.drift=!0,()=>this.touch.drift=!1),t("t-left",()=>this.touch.steer=1,()=>this.touch.steer=0),t("t-right",()=>this.touch.steer=-1,()=>this.touch.steer=0),t("t-cam",()=>this.pressed.add("KeyC"),()=>{})}down(...e){return e.some(t=>this.keys.has(t))}hit(e){return this.pressed.has(e)}update(e){let t=(...u)=>this.down(...u),n=t("KeyW","ArrowUp")?1:0,i=t("KeyS","ArrowDown")?1:0,s=(t("KeyA","ArrowLeft")?1:0)-(t("KeyD","ArrowRight")?1:0),a=t("Space"),o=t("ShiftLeft","ShiftRight"),l=s,c=navigator.getGamepads?navigator.getGamepads():[];for(let u of c){if(!u)continue;let f=u.axes[0]||0;Math.abs(f)>.12&&(l=-f*Math.abs(f)**.5);let d=u.buttons[7]?.value||0,p=u.buttons[6]?.value||0;d>.05&&(n=Math.max(n,d)),p>.05&&(i=Math.max(i,p)),u.buttons[0]?.pressed&&(a=!0),(u.buttons[5]?.pressed||u.buttons[2]?.pressed)&&(o=!0);let b=(m,g)=>{let _=u.buttons[m]?.pressed;_&&!this["_pb"+m]&&this.pressed.add(g),this["_pb"+m]=_};b(3,"KeyC"),b(9,"Escape"),b(1,"KeyE"),b(12,"KeyE_UP"),b(13,"KeyQ_DN"),b(4,"KeyH"),Math.abs(u.axes[2]||0)>.2&&(this.mouse.dx+=u.axes[2]*12);break}this.touch.throttle&&(n=1),this.touch.brake&&(i=1),this.touch.steer&&(l=this.touch.steer),this.touch.handbrake&&(a=!0),this.touch.drift&&(o=!0);let h=this.state;return h.throttle=n,h.brake=i,h.steer=l,h.handbrake=a,h.drift=o,h.shiftUp=this.hit("KeyE_UP")||this.hit("KeyX"),h.shiftDown=this.hit("KeyQ_DN")||this.hit("ControlRight")||this.hit("KeyZ"),h}endFrame(){this.pressed.clear(),this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0}};var Xf=["chase","hood","cockpit","cinematic"],ih={chase:"Follow",hood:"Bonnet",cockpit:"Driver seat",cinematic:"Cinematic"},jf=(r,e,t)=>r+(e-r)*t,aa=(r,e,t)=>r<e?e:r>t?t:r,Kf=r=>Math.atan2(Math.sin(r),Math.cos(r)),nh=class{constructor(e){this.cam=e,this.mode="chase",this.followYaw=0,this.yawOff=0,this.pitch=.2,this.dist=8.5,this.distS=8.5,this.idle=99,this.lookYaw=0,this.lookPitch=0,this.shake=0,this.pos=new P(0,5,-10),this.target=new P,this.showAngle=.6,this.showSide=0,this.cine={t:0,pos:new P},this.baseFov=62,this._v=new P,this._q=new ht,this._d=new P}next(){let e=Xf.indexOf(this.mode);return this.mode=Xf[(e+1)%Xf.length],this.cine.t=0,this.lookYaw=0,this.lookPitch=0,this.mode}snapBehind(e){this.followYaw=e,this.yawOff=0}addShake(e){this.shake=Math.min(1.2,this.shake+e)}rayBuildings(e,t,n){let i=1,s=n.x-t.x,a=n.y-t.y,o=n.z-t.z;for(let l of e.buildings){if(Math.max(t.x,n.x)<l.x0-.5||Math.min(t.x,n.x)>l.x1+.5||Math.max(t.z,n.z)<l.z0-.5||Math.min(t.z,n.z)>l.z1+.5)continue;let c=0,h=i,u=!0;for(let[f,d,p,b]of[[t.x,s,l.x0-.4,l.x1+.4],[t.y,a,0,l.h+.4],[t.z,o,l.z0-.4,l.z1+.4]]){if(Math.abs(d)<1e-6){if(f<p||f>b){u=!1;break}continue}let m=(p-f)/d,g=(b-f)/d;if(m>g&&([m,g]=[g,m]),c=Math.max(c,m),h=Math.min(h,g),c>h){u=!1;break}}u&&c<i&&(i=c)}return i}update(e,t,n,i,s=!1){let a=this.cam;if(!t||!t.rig)return;let o=t.rig,l=t.rpos||t.pos,c=t.ryaw??t.yaw,h=t.rpos?t.rpos.y:t.y,u=i?i.dx:0,f=i?i.dy:0;!!(u||f)?this.idle=0:this.idle+=e,i&&i.wheel&&(this.dist=aa(this.dist*(1+i.wheel*.12),3.4,32)),this.distS=jf(this.distS,this.dist,1-Math.exp(-e*10));let p=this.baseFov,b=.1;if(s){this.showAngle+=e*.1-u*.005,this.pitch=aa(this.pitch+f*.003,-.05,.9);let m=8.6*aa(this.distS/8.5,.6,2),g=c+this.showAngle,_=.1+this.pitch*.5;this.pos.set(l.x+Math.sin(g)*m*Math.cos(_),h+1+Math.sin(_)*m,l.z+Math.cos(g)*m*Math.cos(_)),this.target.set(l.x,h+.75,l.z);let y=Math.cos(g),x=-Math.sin(g);this.target.x+=y*this.showSide*2.6,this.target.z+=x*this.showSide*2.6,a.position.copy(this.pos),a.lookAt(this.target),p=45}else if(this.mode==="chase"){if(this.yawOff=Kf(this.yawOff-u*.0045),this.pitch=aa(this.pitch+f*.0035,-.3,1.35),this.followYaw+=Kf(c-this.followYaw)*(1-Math.exp(-e*8)),this.idle>2.2&&t.speed>6){let v=1-Math.exp(-e*.8);this.yawOff=Kf(this.yawOff)*(1-v),this.pitch=jf(this.pitch,.2,v)}let m=this.followYaw+this.yawOff;this.target.set(l.x,h+1.3,l.z);let g=this.distS,_=Math.cos(this.pitch),y=Math.sin(this.pitch),x=this._v.set(l.x-Math.sin(m)*g*_,h+1.3+y*g,l.z-Math.cos(m)*g*_),w=this.rayBuildings(n,this.target,x);w<1&&x.lerpVectors(this.target,x,Math.max(.08,w-.04));let M=n.heightAt(x.x,x.z)+.45;x.y<M&&(x.y=M),a.position.copy(x),a.lookAt(this.target),p=this.baseFov+Math.min(16,t.speed*.2)}else if(this.mode==="hood"||this.mode==="cockpit"){this.lookYaw=aa(this.lookYaw-u*.004,-2.6,2.6),this.lookPitch=aa(this.lookPitch-f*.003,-.6,.6),this.idle>1.5&&(this.lookYaw*=Math.exp(-e*3),this.lookPitch*=Math.exp(-e*3));let m=this.mode==="cockpit"?o.cfg.seat:{x:0,y:1.38,z:o.front*.35};this._v.set(m.x,m.y,m.z),o.body.updateWorldMatrix(!0,!1),o.body.localToWorld(this._v),a.position.copy(this._v),o.body.getWorldQuaternion(this._q);let g=this._d.set(Math.sin(this.lookYaw)*Math.cos(this.lookPitch),Math.sin(this.lookPitch)-.04,Math.cos(this.lookYaw)*Math.cos(this.lookPitch)).applyQuaternion(this._q);this.target.copy(a.position).addScaledVector(g,10),a.lookAt(this.target),p=(this.mode==="cockpit"?70:66)+Math.min(10,t.speed*.12),b=.05}else if(this.mode==="cinematic"){if(this.cine.t-=e,this.cine.t<=0||this.cine.pos.distanceTo(l)>90){this.cine.t=6+Math.random()*3;let m=25+t.speed*2.2,g=(Math.random()<.5?-1:1)*(6+Math.random()*10),_=Math.sin(c),y=Math.cos(c),x=l.x+_*m+y*g,w=l.z+y*m-_*g;this.cine.pos.set(x,n.heightAt(x,w)+.8+Math.random()*3,w)}a.position.copy(this.cine.pos),this.target.set(l.x,h+.8,l.z),a.lookAt(this.target),p=Math.max(22,55-this.cine.pos.distanceTo(l)*.35)}this.shake>0&&(a.position.x+=(Math.random()-.5)*this.shake*.25,a.position.y+=(Math.random()-.5)*this.shake*.25,this.shake=Math.max(0,this.shake-e*2.5)),(Math.abs(a.fov-p)>.05||a.near!==b)&&(a.fov=jf(a.fov,p,1-Math.exp(-e*4)),a.near=b,a.updateProjectionMatrix())}};function Yf(r){let e=wn[r];return{paint:e.defaultPaint.primary,paint2:e.defaultPaint.secondary||e.defaultPaint.primary,rim:e.defaultRim,glow:"none",up:{engine:0,grip:0,brakes:0,suspension:0,tank:0}}}function sh(){let r={};for(let e of Object.keys(wn))r[e]=Yf(e);return{v:2,cash:Un.startCash,xp:0,tokens:0,stats:{dist:0,jobs:0,earned:0,topSpeed:0,nearMiss:0,crashes:0,playTime:0},car:Zu,cars:r,ownedPaints:["onyx","obsidian","champagne"],ownedRims:["silver"],ownedGlow:["none"],perks:{license:0},collected:[],fuel:{},settings:{quality:"medium",units:"kmh",volume:.7,fov:62,timeCycle:!0,hour:23.2,showFps:!1,mode:"comfort",minimap:!0,wet:!1},time:23.2}}var rh=class{constructor(){this.data=this.load(),this.listeners=[],this.pendingCash=0,this.streak=1,this.streakTimer=0,this.distAcc=0}load(){let e=sh();try{let t=localStorage.getItem(er.saveKey);if(!t)return e;let n=JSON.parse(t),i=Object.assign(e,n);i.settings=Object.assign(sh().settings,n.settings||{}),i.stats=Object.assign(sh().stats,n.stats||{});for(let s of Object.keys(wn))i.cars[s]=Object.assign(Yf(s),(n.cars||{})[s]||{}),i.cars[s].up=Object.assign(Yf(s).up,((n.cars||{})[s]||{}).up||{});return wn[i.car]||(i.car=Zu),(!n.v||n.v<2)&&(i.v=2,i.time=23.2,i.settings.hour=23.2),i}catch{return e}}save(){try{return localStorage.setItem(er.saveKey,JSON.stringify(this.data)),!0}catch{return!1}}reset(){this.data=sh(),this.save()}on(e){this.listeners.push(e)}emit(e,t){for(let n of this.listeners)n(e,t)}get level(){let e=1;for(;this.data.xp>=Uc(e+1);)e++;return e}get levelProgress(){let e=this.level,t=Uc(e),n=Uc(e+1);return{level:e,cur:this.data.xp-t,need:n-t,frac:(this.data.xp-t)/(n-t)}}get earnMult(){return(1+(this.level-1)*.04)*(1+this.data.perks.license*.05)}get jobMult(){return(1+(this.level-1)*.04)*(1+this.data.perks.license*.1)}addCash(e,t,n=!1){e=Math.round(e),e&&(this.data.cash+=e,e>0&&(this.data.stats.earned+=e),this.emit("cash",{amount:e,reason:t,silent:n}))}spend(e){return this.data.cash<e?(this.emit("broke",{amount:e}),!1):(this.data.cash-=e,this.emit("cash",{amount:-e,silent:!0}),!0)}addXP(e){let t=this.level;this.data.xp+=Math.round(e);let n=this.level;n>t&&this.emit("level",{level:n})}addToken(e){return this.data.collected.includes(e)?!1:(this.data.collected.push(e),this.data.tokens+=1,this.addCash(Un.tokenCash,"Token found"),this.addXP(60),this.emit("token",{count:this.data.collected.length}),!0)}drive(e,t,n,i,s){this.data.stats.dist+=t,this.data.stats.playTime+=e,n>this.data.stats.topSpeed&&(this.data.stats.topSpeed=n),s&&(this.streak=1,this.streakTimer=0,this.data.stats.crashes++,this.emit("streak",{streak:1,lost:!0})),n>25&&(this.streakTimer+=e,this.streakTimer>20&&this.streak<3&&(this.streak=Math.round((this.streak+.25)*100)/100,this.streakTimer=0,this.emit("streak",{streak:this.streak})));let a=Un.cashPerMetre;if(n>60&&(a*=1.4),n>120&&(a*=1.35),i||(a*=.6),this.pendingCash+=t*a*this.streak*this.earnMult,this.distAcc+=t,this.distAcc>120&&(this.addXP(this.distAcc*.05*this.streak),this.distAcc=0),this.pendingCash>=5){let o=Math.floor(this.pendingCash);this.pendingCash-=o,this.addCash(o,"drive",!0)}}carState(e=this.data.car){return this.data.cars[e]}upgradeInfo(e,t=this.data.car){let n=Nc[e],i=this.carState(t).up[e],s=i>=n.max;return{def:n,stage:i,maxed:s,cost:s?0:$u(n,i),reqLevel:s?0:n.level[i],locked:!s&&this.level<n.level[i]}}buyUpgrade(e){let t=this.upgradeInfo(e);return t.maxed||t.locked||!this.spend(t.cost)?!1:(this.carState().up[e]++,this.save(),this.emit("upgrade",{key:e}),!0)}perkInfo(e){let t=kc[e],n=this.data.perks[e],i=n>=t.max;return{def:t,stage:n,maxed:i,cost:i?0:$u(t,n),reqLevel:i?0:t.level[n],locked:!i&&this.level<t.level[n]}}buyPerk(e){let t=this.perkInfo(e);return t.maxed||t.locked||!this.spend(t.cost)?!1:(this.data.perks[e]++,this.save(),!0)}equip(e,t){let n=e==="rim"?tr:e==="glow"?Jr:_s,i=e==="rim"?this.data.ownedRims:e==="glow"?this.data.ownedGlow:this.data.ownedPaints,s=n[t];if(!i.includes(t)){if(s.tokens){if(this.data.tokens<s.tokens)return this.emit("broke",{tokens:s.tokens}),!1;this.data.tokens-=s.tokens}else if(!this.spend(s.cost||0))return!1;i.push(t)}return this.carState()[e]=t,this.save(),!0}vehicleMods(e=this.data.car){let t=this.carState(e).up;return{torque:1+t.engine*.07,grip:1+t.grip*.05,brakes:1+t.brakes*.1,roll:1-t.suspension*.16,tank:t.tank*12,steer:1+t.suspension*.03}}};var Eg=[["Mr. Ashford","shipping magnate"],["Ms. Delacroix","fashion house director"],["Dr. Okonkwo","surgeon"],["Lord Pemberton","old money"],["Mrs. Castellane","art collector"],["Mr. Tanaka","tech founder"],["Ms. Varga","concert pianist"],["Sheikh Al-Rashid","investor"],["Mr. Lindqvist","architect"],["Madame Moreau","perfumer"],["Mr. Okafor","football club owner"],["Ms. Sato","film producer"],["Senator Hale","politician"],["Mrs. Abernathy","hotel heiress"],["Mr. Romano","restaurateur"]],Ag=["The Grand Hotel","Opera House","Riverside Tower","The Embassy","Harbour Club","Central Gallery","Hartley & Sons Bank","Ch\xE2teau Restaurant","City Hall","The Ritz Lounge","Private Jet Terminal","Concert Hall","Crown Casino","Royal Theatre","Exchange Plaza","St. Albans Hospital"],Rg=['"Gently, please \u2014 my coffee."','"Is this a taxi or a rally car?"','"I said smooth, not fast."','"Please. Mind the bumps."','"My driver at home never does that."'],Cg=['"Wonderfully smooth."','"Like floating on a cloud."','"You drive beautifully."','"Splendid. I barely noticed the corners."'];function Pg(r){let e=new ot,t=new Tt({color:r,transparent:!0,opacity:.28,depthWrite:!1,blending:tn,side:Kt}),n=new Me(new It(3.2,3.2,60,32,1,!0),t);n.position.y=30;let i=n.geometry.attributes.position,s=new Float32Array(i.count*3);for(let l=0;l<i.count;l++){let c=1-(i.getY(l)+30)/60;s[l*3]=s[l*3+1]=s[l*3+2]=c}n.geometry.setAttribute("color",new Ke(s,3)),t.vertexColors=!0;let a=new Me(new Ka(3.6,4.4,48),new Tt({color:r,transparent:!0,opacity:.8,depthWrite:!1,side:Kt,blending:tn}));a.rotation.x=-Math.PI/2,a.position.y=.25;let o=new Me(new Ba(3.6,48),new Tt({map:Eo(),color:r,transparent:!0,opacity:.35,depthWrite:!1,blending:tn}));return o.rotation.x=-Math.PI/2,o.position.y=.22,e.add(n,a,o),e.userData={ring:a,pillar:n},e}var ah=class{constructor(e,t,n,i,s){Object.assign(this,{scene:e,world:t,eco:n,hud:i,audio:s}),this.offers=[],this.job=null,this.r=Math.random,this.group=new ot,e.add(this.group),this.tokenMeshes=[],this.buildTokens(),this.refuelling=!1,this.cooldown=0}buildTokens(){let e=new Be({color:14726490,metalness:1,roughness:.15,emissive:8016912,emissiveIntensity:.5}),t=new ja(.75,0),n=new Ya(1.15,.07,8,40),i=new Lr({map:Eo("rgba(255,215,120,0.9)","rgba(255,190,80,0.25)"),color:16765562,transparent:!0,depthWrite:!1,blending:tn});for(let s of this.world.tokenSpots){if(this.eco.data.collected.includes(s.id))continue;let a=new ot,o=new Me(t,e);o.scale.y=1.4;let l=new Me(n,e),c=new Da(i);c.scale.set(4.5,4.5,1),a.add(o,l,c),a.position.set(s.x,s.y,s.z),a.userData={spot:s,gem:o,ring:l,base:s.y},this.group.add(a),this.tokenMeshes.push(a)}}makeOffer(e,t){let n=this.world.pickupSpots;for(let i=0;i<60;i++){let s=n[Math.floor(this.r()*n.length)],a=Math.hypot(s.x-e,s.z-t);if(a<140||a>900||this.offers.some(u=>Math.hypot(u.x-s.x,u.z-s.z)<120))continue;let[o,l]=Eg[Math.floor(this.r()*Eg.length)],c=this.r()<.18,h={...s,name:o,title:l,premium:c,mesh:Pg(c?13143295:15910509)};return h.mesh.position.set(s.x,this.world.heightAt(s.x,s.z),s.z),this.group.add(h.mesh),this.offers.push(h),h}return null}clearOffers(){for(let e of this.offers)this.group.remove(e.mesh);this.offers=[]}startJob(e,t,n){let i=this.world.pickupSpots,s=null;for(let l=0;l<100;l++){let c=i[Math.floor(this.r()*i.length)],h=Math.hypot(c.x-e.x,c.z-e.z);if(h>420&&h<1300){s=c;break}}s||(s=i[Math.floor(this.r()*i.length)]);let a=Math.hypot(s.x-e.x,s.z-e.z)*1.25,o=Pg(7328767);o.position.set(s.x,this.world.heightAt(s.x,s.z),s.z),this.group.add(o),this.job={vip:e.name,title:e.title,premium:e.premium,place:Ag[Math.floor(this.r()*Ag.length)],dest:s,mesh:o,dist:a,time:a/11+40,limit:a/11+40,comfort:100,hits:0,phase:"boarding",board:0,lastComment:0},this.group.remove(e.mesh),this.offers=this.offers.filter(l=>l!==e),this.audio.sfx("door"),this.hud.toast(`${e.name} is getting in\u2026`,"gold")}cancelJob(e="Job cancelled"){this.job&&(this.group.remove(this.job.mesh),this.job=null,this.hud.toast(e,"warn"),this.audio.sfx("error"),this.cooldown=4)}finishJob(){let e=this.job,t=e.time>e.limit*.35?1.25:e.time>0?1:.6,n=.35+.65*(e.comfort/100),i=(70+e.dist*.2)*n*t*this.eco.jobMult*(e.premium?2:1),s=e.comfort>=90?i*.25:0;i=Math.round(i);let a=Math.round(s);this.eco.addCash(i+a,"Job complete"),this.eco.addXP(90+e.dist*.07*(e.premium?1.6:1)),this.eco.data.stats.jobs++,e.premium&&e.comfort>80&&(this.eco.data.tokens++,this.hud.toast("Premium client bonus: +1 \u25C6 token","gold")),this.eco.save(),this.group.remove(e.mesh),this.audio.sfx("door"),this.audio.sfx("bigcash"),this.hud.jobResult({vip:e.vip,place:e.place,pay:i,tip:a,comfort:Math.round(e.comfort),timeFactor:t,premium:e.premium}),this.job=null,this.cooldown=3}update(e,t,n,i){let s=t.pos,a=t.kmh,o=null;for(let c=this.tokenMeshes.length-1;c>=0;c--){let h=this.tokenMeshes[c],u=h.userData;u.gem.rotation.y+=e*1.8,u.ring.rotation.x=Math.sin(i*1.3)*.6,u.ring.rotation.y+=e,h.position.y=u.base+Math.sin(i*2+c)*.25;let f=s.x-h.position.x,d=s.z-h.position.z;f*f+d*d<12&&Math.abs(t.y+.8-h.position.y)<4&&(this.eco.addToken(u.spot.id)&&(this.audio.sfx("token"),this.hud.toast(`\u25C6 Token collected  (${this.eco.data.collected.length}/${this.world.tokenSpots.length})`,"gold"),this.hud.popup(`+$${Un.tokenCash}`,"gold"),this.eco.save()),this.group.remove(h),this.tokenMeshes.splice(c,1))}if(this.cooldown=Math.max(0,this.cooldown-e),!this.job&&this.cooldown<=0)for(;this.offers.length<3&&this.makeOffer(s.x,s.z););for(let c of this.offers){c.mesh.userData.ring.rotation.z+=e,c.mesh.userData.pillar.material.opacity=.2+Math.sin(i*3)*.06;let h=Math.hypot(s.x-c.x,s.z-c.z);if(!this.job&&h<6){if(a<8){this.startJob(c,s.x,s.z);break}o="Stop here to pick up "+c.name}}let l=this.job;if(l)if(l.mesh.userData.ring.rotation.z+=e,l.phase==="boarding")l.board+=e,o=`${l.vip} is boarding\u2026 ${Math.max(0,2-l.board).toFixed(1)}s`,a>6&&(l.board=Math.max(0,l.board-e*2)),l.board>=2&&(l.phase="driving",this.hud.toast(`Destination: ${l.place}`,"info"),this.audio.sfx("mission"));else{l.time-=e;let c=Math.abs(t.axFilt),h=Math.abs(t.ayFilt),u=Math.max(0,c-4)*1.3+Math.max(0,h-5.2)+(t.slipAmount>.35?2:0)+(t.airborne?6:0);u>0&&(l.comfort=Math.max(0,l.comfort-u*e*5),u>2&&i-l.lastComment>9&&(l.lastComment=i,this.hud.toast(Rg[Math.floor(this.r()*Rg.length)],"warn")));for(let d of t.impacts)!d.landing&&d.speed>1.5&&(l.comfort=Math.max(0,l.comfort-Math.min(25,6+d.speed*2)),i-l.lastComment>3&&(l.lastComment=i,this.hud.toast('"Good heavens! Was that necessary?"',"warn")));l.comfort>96&&i-l.lastComment>45&&(l.lastComment=i,this.hud.toast(Cg[Math.floor(this.r()*Cg.length)],"info")),Math.hypot(s.x-l.dest.x,s.z-l.dest.z)<7&&(a<8?this.finishJob():o="Stop to drop off "+l.vip)}this.refuelling=!1;for(let c of this.world.gasStations)if(Math.hypot(s.x-c.x,s.z-c.z)<c.r){let u=t.tankSize-t.fuel;if(u<.5){o=o||`${c.name} \u2014 tank full`;break}if(a>3){o=o||`${c.name}: stop to refuel`;break}let f=u*Un.fuelPrice;if(o=`Hold E to refuel  \xB7  ${u.toFixed(0)} L  \xB7  $${f.toFixed(0)}`,n.down("KeyE")){let d=Math.min(u,10*e),p=d*Un.fuelPrice;this.eco.data.cash>=p?(this.eco.data.cash-=p,this.eco.emit("cash",{amount:-p,silent:!0}),t.fuel+=d,this.refuelling=!0,Math.random()<e*8&&this.audio.sfx("fuel")):o="Not enough cash to refuel"}break}t.fuel<=.01&&(o=`Out of fuel! Press E for roadside delivery (20 L, $${Un.roadsideFuel})`,n.hit("KeyE")&&(this.eco.spend(Un.roadsideFuel)?(t.fuel=20,this.hud.toast("Fuel delivered. Drive to a station to fill up.","info"),this.audio.sfx("cash")):(t.fuel=8,this.hud.toast("No cash\u2026 a kind stranger gave you 8 L.","warn")))),this.hud.setPrompt(o),this.hud.setJob(this.job)}objective(){return this.job?this.job.phase==="boarding"?null:{x:this.job.dest.x,z:this.job.dest.z,color:"#6fd3ff",label:this.job.place}:null}};var vt=r=>document.getElementById(r),Ro=r=>Math.round(r).toLocaleString("en-US"),Ig="http://www.w3.org/2000/svg",Dg=(r,e="")=>{let t=document.createElementNS(Ig,"svg");t.setAttribute("class","ic "+e);let n=document.createElementNS(Ig,"use");return n.setAttribute("href","#i-"+r),t.appendChild(n),t},cS={gold:"star",warn:"warn",info:"info","":"check"};function Lg(r,e){let t=String(e).split(/(◆|\b(?:Press|Hold) E\b)/);for(let n of t)if(n)if(n==="\u25C6")r.appendChild(Dg("token","tok"));else if(/^(Press|Hold) E$/.test(n)){r.appendChild(document.createTextNode(n.slice(0,-1)));let i=document.createElement("kbd");i.textContent="E",r.appendChild(i)}else r.appendChild(document.createTextNode(n))}var oh=class{constructor(e){this.eco=e,this.el=vt("hud"),this.speedo=vt("speedo"),this.sctx=this.speedo.getContext("2d"),this.shownCash=e.data.cash,this.units="kmh",this.prompt=null,this.toastCount=0,this.hintTimer=0,this.resultTimer=0,this._last={}}show(e){this.el.classList.toggle("hidden",!e)}toast(e,t=""){let n=vt("toasts");for(;n.children.length>3;)n.firstChild.remove();let i=document.createElement("div");i.className="toast "+t,i.appendChild(Dg(cS[t]||"info"));let s=document.createElement("span");Lg(s,e),i.appendChild(s),n.appendChild(i),setTimeout(()=>i.classList.add("out"),3600),setTimeout(()=>i.remove(),4100)}popup(e,t=""){let n=vt("popups"),i=document.createElement("div");i.className="popup "+t,i.textContent=e,i.style.left=8+Math.random()*40+"px",n.appendChild(i),setTimeout(()=>i.remove(),1700)}setPrompt(e){if(e===this.prompt)return;this.prompt=e;let t=vt("prompt");t.classList.toggle("hidden",!e),e&&(t.textContent="",Lg(t,e))}setJob(e){if(vt("job").classList.toggle("hidden",!e),!e)return;this._set("j-vip",e.vip),this._set("j-title",e.title+(e.premium?" \xB7 premium client":"")),this._set("j-eyebrow",e.premium?"Premium chauffeur job":"Chauffeur job"),this._set("j-dest",e.phase==="boarding"?"Boarding\u2026":e.place);let n=vt("j-time"),i=Math.max(0,e.time);n.textContent=e.time<0?"Late":`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,n.classList.toggle("late",e.time<20);let s=vt("j-comfort");s.style.width=e.comfort+"%",s.style.background=e.comfort>75?"#79d98b":e.comfort>45?"#e8c36a":"#ff6464"}setJobDistance(e){this._set("j-dist",e==null?"\u2014":this.dist(e))}jobResult(e){let t=vt("result"),n=Math.max(1,Math.round(e.comfort/20)),i=s=>`<svg class="ic ${s?"on":""}"><use href="#i-star"/></svg>`;t.innerHTML=`<div class="r-eyebrow">${e.premium?"Premium job complete":"Job complete"}</div>
      <h3>${e.vip}</h3><div class="muted small">Arrived at ${e.place}</div>
      <div class="big">+$${Ro(e.pay+e.tip)}</div>
      <div class="stars">${Array.from({length:5},(s,a)=>i(a<n)).join("")}</div>
      <div class="rows"><div><span>Fare</span><b>$${Ro(e.pay)}</b></div><div><span>Tip</span><b>${e.tip?"$"+Ro(e.tip):"\u2014"}</b></div>
      <div><span>Comfort</span><b>${e.comfort}%</b></div><div><span>Timing</span><b>${e.timeFactor>1?"Early \xD71.25":e.timeFactor<1?"Late \xD70.6":"On time"}</b></div></div>`,t.classList.remove("hidden"),this.resultTimer=5}_set(e,t){this._last[e]!==t&&(this._last[e]=t,vt(e).textContent=t)}speed(e){return this.units==="mph"?e*2.23694:e*3.6}dist(e){return this.units==="mph"?e>400?(e/1609).toFixed(2)+" mi":Math.round(e*1.094)+" yd":e>1e3?(e/1e3).toFixed(2)+" km":Math.round(e)+" m"}update(e,t,n){let i=this.eco.data,s=i.cash-this.shownCash;this.shownCash+=Math.abs(s)<1?s:s*Math.min(1,e*6),this._set("h-cash",Ro(this.shownCash)),this._set("h-tokens",String(i.tokens));let a=this.eco.levelProgress;this._set("h-level",String(a.level)),vt("h-xp").style.width=(a.frac*100).toFixed(1)+"%";let o=(119.4*(1-a.frac)).toFixed(1);this._ring!==o&&(this._ring=o,vt("h-xp-ring").style.strokeDashoffset=o);let l=vt("h-streak");this._set("h-streak","\xD7"+this.eco.streak.toFixed(2)),l.classList.toggle("lost",this.eco.streak<=1);let c=t.fuel/t.tankSize,h=vt("h-fuel");h.style.width=(c*100).toFixed(1)+"%",h.classList.toggle("low",c<.15),this._set("h-fuel-l",Math.ceil(t.fuel)+" L"),this._set("h-mode",Ss[t.mode].name.replace(" (ESP off)","")),this._set("h-cam",ih[n.camMode]),vt("h-lights").className=t.headlights?"on":"dim",vt("h-bounce").className=t.bounceMode?"on":"dim",this.updateBodyControl(t),this._set("clock",n.clock),n.fps!=null?(vt("fps").classList.remove("hidden"),this._set("fps",n.fps+" fps")):vt("fps").classList.add("hidden");let u=vt("compass");if(n.objective){u.classList.remove("hidden");let f=n.objective,d=f.x-t.pos.x,p=f.z-t.pos.z,b=Math.atan2(d,p)-t.yaw;vt("c-arrow").style.transform=`rotate(${(-b*180/Math.PI-90).toFixed(1)}deg)`,this._set("c-label",f.label);let m=Math.hypot(d,p);this._set("c-dist",this.dist(m)),this.setJobDistance(m)}else u.classList.add("hidden"),this.setJobDistance(null);this.hintTimer+=e,this.hintTimer>25&&(vt("hint-card").style.opacity=0),this.hintTimer>27&&vt("hint-card").classList.add("hidden"),this.resultTimer>0&&(this.resultTimer-=e,this.resultTimer<=0&&vt("result").classList.add("hidden")),this.drawSpeedo(t)}setDrift(e){let t=vt("drift");if(!e){this._driftHidden||(this._driftHidden=!0,t.classList.add("hidden"));return}this._driftHidden!==!1&&(this._driftHidden=!1,t.classList.remove("hidden")),this._set("d-ang",Math.round(e.angle*57.3)+"\xB0"),this._set("d-cash","+$"+Ro(e.cash)),t.classList.toggle("idle",!e.live)}updateBodyControl(e){let t=e.bounceMode||e.bounceAmp>.02;if(t!==this._abcShown&&(this._abcShown=t,vt("abc").classList.toggle("hidden",!t)),!t)return;let n=e.bouncePattern%ea.length;this._set("abc-title",ea[n]);let i=e.bounceMode?e.speed>=6?"Slow to under 20 km/h to start":e.bounceAmp<.98?"Starting up":n===0?"Rocking the body to free the car":"Active body control demo":"Settling";this._set("abc-sub",i);let s=-e.actH*120,a=-e.actP*180/Math.PI*2.2,o=1-Math.abs(e.actR)*2.5;vt("abc-body").setAttribute("transform",`translate(0 ${s.toFixed(2)}) rotate(${a.toFixed(2)} 80 40) translate(80 40) scale(1 ${o.toFixed(3)}) translate(-80 -40)`);let l=e.actH-(this._lastH??e.actH);this._lastH=e.actH,vt("abc-arrows").setAttribute("transform",l<0?"rotate(180 80 8)":""),vt("abc-arrows").style.opacity=Math.min(1,Math.abs(l)*400).toFixed(2)}drawSpeedo(e){let t=this.sctx,n=300,i=150,s=150;t.clearRect(0,0,n,n);let a=this.units==="mph",o=a?180:280,l=Math.abs(this.speed(e.forwardSpeed));this.spdS=this.spdS==null?l:this.spdS+(l-this.spdS)*.35;let c=Math.PI*.75,h=Math.PI*2.25,u=t.createRadialGradient(i,s-30,20,i,s,142);u.addColorStop(0,"rgba(26,34,56,0.92)"),u.addColorStop(.7,"rgba(11,15,26,0.88)"),u.addColorStop(1,"rgba(7,10,18,0.6)"),t.fillStyle=u,t.beginPath(),t.arc(i,s,140,0,Math.PI*2),t.fill();let f=t.createLinearGradient(0,0,n,n);f.addColorStop(0,"#f0d6b2"),f.addColorStop(.5,"#a77f58"),f.addColorStop(1,"#d8b38a"),t.strokeStyle=f,t.lineWidth=2,t.beginPath(),t.arc(i,s,140,0,Math.PI*2),t.stroke(),t.globalAlpha=.45,t.lineWidth=.8,t.beginPath(),t.arc(i,s,135.5,0,Math.PI*2),t.stroke(),t.globalAlpha=1;let d=a?5:10,p=a?20:40;t.textAlign="center",t.textBaseline="middle";for(let M=0;M<=o;M+=d){let v=c+(h-c)*(M/o),S=M%p===0,R=M<=this.spdS,A=S?113:119,C=126;t.strokeStyle=R?S?"#f0d6b2":"rgba(216,179,138,0.75)":S?"rgba(239,231,218,0.8)":"rgba(239,231,218,0.28)",t.lineWidth=S?2:1,t.beginPath(),t.moveTo(i+Math.cos(v)*A,s+Math.sin(v)*A),t.lineTo(i+Math.cos(v)*C,s+Math.sin(v)*C),t.stroke(),S&&(t.fillStyle=R?"#f0d6b2":"rgba(239,231,218,0.62)",t.font="500 12px Inter, sans-serif",t.fillText(String(M),i+Math.cos(v)*98,s+Math.sin(v)*98))}let b=c+(h-c)*Math.min(1,this.spdS/o);if(this.spdS>.3){let M=t.createLinearGradient(0,n,n,0);M.addColorStop(0,"#a77f58"),M.addColorStop(1,"#f6dfbd"),t.save(),t.shadowColor="rgba(240,214,178,0.6)",t.shadowBlur=10,t.strokeStyle=M,t.lineWidth=3,t.lineCap="round",t.beginPath(),t.arc(i,s,130.5,c,b),t.stroke(),t.restore()}let m=Math.min(1,e.rpm/(e.s?e.s.redline:6500)),g=Math.PI*.8,_=Math.PI*2.2,y=28;t.lineWidth=5,t.lineCap="butt";for(let M=0;M<y;M++){let v=M/y,S=(M+.72)/y,R=v<m,A=v>.86;t.strokeStyle=R?A?"#ff7a66":"rgba(216,179,138,0.9)":A?"rgba(255,122,102,0.22)":"rgba(239,231,218,0.08)",t.beginPath(),t.arc(i,s,70,g+(_-g)*v,g+(_-g)*S),t.stroke()}t.save(),t.translate(i,s),t.rotate(b),t.shadowColor="rgba(0,0,0,0.6)",t.shadowBlur=4;let x=t.createLinearGradient(80,0,128,0);x.addColorStop(0,"rgba(240,214,178,0)"),x.addColorStop(1,"#fff1dc"),t.strokeStyle=x,t.lineWidth=2.5,t.lineCap="round",t.beginPath(),t.moveTo(82,0),t.lineTo(127,0),t.stroke(),t.restore(),t.fillStyle="#efe7da",t.font="600 54px Inter, sans-serif",t.fillText(String(Math.round(l)),i,s-6),t.fillStyle="rgba(142,149,166,0.95)",t.font="500 11px Inter, sans-serif",t.fillText(a?"mph":"km/h",i,s+26);let w=e.gear===-1?"R":Math.abs(e.forwardSpeed)<.3&&e.throttle<.05?e.manual?"M"+e.gear:"N":(e.manual?"M":"D")+e.gear;t.fillStyle=e.gear===-1?"#ff7a66":"#d8b38a",t.font="600 19px Inter, sans-serif",t.fillText(w,i,s+58),t.fillStyle="rgba(142,149,166,0.8)",t.font="500 10px Inter, sans-serif",t.fillText(Math.round(e.rpm/10)*10+" rpm",i,s+80)}};var lh=class{constructor(e){this.world=e,this.cv=document.getElementById("minimap"),this.c=this.cv.getContext("2d"),this.big=document.getElementById("bigmap-canvas"),this.bc=this.big.getContext("2d"),this.range=260,this.waypoint=null,this.big.addEventListener("click",t=>{let n=this.big.getBoundingClientRect(),i=e.map,s=(1-(t.clientX-n.left)/n.width)*i.size,a=(1-(t.clientY-n.top)/n.height)*i.size,o=s/i.scale-i.ext,l=a/i.scale-i.ext;this.waypoint=this.waypoint&&Math.hypot(this.waypoint.x-o,this.waypoint.z-l)<30?null:{x:o,z:l,color:"#ff5a5a",label:"Waypoint"},this.drawBig(this._last)})}_markers(e){let t=[];for(let n of e.offers)t.push({x:n.x,z:n.z,color:n.premium?"#c88cff":"#f2c66d",r:6,ring:!0});e.job&&e.job.phase!=="boarding"&&t.push({x:e.job.dest.x,z:e.job.dest.z,color:"#6fd3ff",r:7,ring:!0});for(let n of this.world.gasStations)t.push({x:n.x,z:n.z,color:"#d6b36a",r:4,icon:"F"});return this.waypoint&&t.push({...this.waypoint,r:6,ring:!0}),t}draw(e,t){let n=this.c,i=this.cv.width,s=i/2,a=this.world.map,o=s/this.range,l=o/a.scale;n.save(),n.clearRect(0,0,i,i),n.beginPath(),n.arc(s,s,s,0,Math.PI*2),n.clip(),n.fillStyle="#16181a",n.fillRect(0,0,i,i),n.translate(s,s),n.rotate(Math.PI+e.yaw);let c=(e.pos.x+a.ext)*a.scale,h=(e.pos.z+a.ext)*a.scale;n.drawImage(a.canvas,-c*l,-h*l,a.size*l,a.size*l),n.fillStyle="rgba(230,230,230,0.75)",t.traffic.forEachCar((f,d)=>{let p=(f-e.pos.x)*o,b=(d-e.pos.z)*o;p*p+b*b<s*s&&n.fillRect(p-1.8,b-1.8,3.6,3.6)});for(let f of this._markers(t)){let d=(f.x-e.pos.x)*o,p=(f.z-e.pos.z)*o,b=Math.hypot(d,p),m=b>s-10;m&&(d*=(s-10)/b,p*=(s-10)/b),n.fillStyle=f.color,n.beginPath(),n.arc(d,p,m?4:f.r*.8,0,Math.PI*2),n.fill(),f.ring&&!m&&(n.strokeStyle=f.color,n.lineWidth=1.5,n.beginPath(),n.arc(d,p,f.r+3,0,Math.PI*2),n.stroke())}n.fillStyle="#ffd27a";for(let f of t.tokens){let d=(f.position.x-e.pos.x)*o,p=(f.position.z-e.pos.z)*o;d*d+p*p<(s*.8)**2&&(n.save(),n.translate(d,p),n.rotate(Math.PI/4),n.fillRect(-3,-3,6,6),n.restore())}n.restore(),n.fillStyle="#f4efe6",n.strokeStyle="#0a0a0a",n.lineWidth=1.5,n.beginPath(),n.moveTo(s,s-9),n.lineTo(s+6.5,s+7),n.lineTo(s,s+3.5),n.lineTo(s-6.5,s+7),n.closePath(),n.fill(),n.stroke();let u=n.createRadialGradient(s,s,s*.72,s,s,s);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.55)"),n.fillStyle=u,n.fillRect(0,0,i,i),this.range+=(180+e.speed*5-this.range)*.02}drawBig(e){if(!e)return;this._last=e;let t=this.bc,n=this.big.width,i=this.world.map,s=n/i.size;t.clearRect(0,0,n,n),t.save(),t.translate(n,n),t.scale(-1,-1),t.drawImage(i.canvas,0,0,n,n);let a=(h,u)=>[(h+i.ext)*i.scale*s,(u+i.ext)*i.scale*s];t.fillStyle="rgba(230,230,230,0.6)",e.traffic.forEachCar((h,u)=>{let[f,d]=a(h,u);t.fillRect(f-1.5,d-1.5,3,3)});for(let h of e.tokens){let[u,f]=a(h.position.x,h.position.z);t.save(),t.translate(u,f),t.rotate(Math.PI/4),t.fillStyle="#ffd27a",t.fillRect(-4,-4,8,8),t.restore()}for(let h of this._markers(e)){let[u,f]=a(h.x,h.z);t.fillStyle=h.color,t.beginPath(),t.arc(u,f,h.r+1,0,Math.PI*2),t.fill(),h.ring&&(t.strokeStyle=h.color,t.lineWidth=2,t.beginPath(),t.arc(u,f,h.r+6,0,Math.PI*2),t.stroke())}let o=e.vehicle,[l,c]=a(o.pos.x,o.pos.z);t.translate(l,c),t.rotate(Math.PI-o.yaw),t.fillStyle="#ffffff",t.strokeStyle="#000",t.lineWidth=2,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore(),t.fillStyle="#d8b878",t.font="700 14px Inter",t.textAlign="center",t.fillText("N",n/2,20)}};var st=r=>document.getElementById(r),Co=r=>Math.round(r).toLocaleString("en-US"),Jf=(r,e="")=>`<svg class="ic ${e}"><use href="#i-${r}"/></svg>`,hS={engine:"engine",grip:"tyre",brakes:"brake",suspension:"susp",tank:"fuel",license:"star"},ch=class{constructor(e){this.g=e,this.tab="cars",this.returnTo=null,document.querySelectorAll("[data-act]").forEach(t=>{t.addEventListener("click",()=>{this.g.audio.init(),this.g.audio.sfx("click"),this.act(t.dataset.act)}),t.addEventListener("mouseenter",()=>this.g.audio.sfx("hover"))}),document.querySelectorAll(".tabs button").forEach(t=>t.addEventListener("click",()=>{this.g.audio.sfx("click"),this.tab=t.dataset.tab,document.querySelectorAll(".tabs button").forEach(n=>n.classList.toggle("on",n===t)),this.moveTabInk(),this.renderGarage()})),this.segs=[...document.querySelectorAll("select.seg-src")].map(t=>uS(t,()=>this.g.audio.sfx("click"))),this.bindSettings()}show(e,t=!0){st(e).classList.toggle("hidden",!t)}act(e){let t=this.g;switch(e){case"play":t.play();break;case"resume":t.resume();break;case"garage":this.openGarage();break;case"garage-close":this.closeGarage();break;case"map":this.show("pause",!1),t.openMap();break;case"reset":t.resetCar(),t.resume();break;case"quit":t.quitToMenu();break;case"settings":this.openOverlay("settings"),this.loadSettings();break;case"settings-close":this.closeOverlay("settings");break;case"controls":this.openOverlay("controls");break;case"controls-close":this.closeOverlay("controls");break;case"credits":this.openOverlay("credits");break;case"credits-close":this.closeOverlay("credits");break;case"wipe":this.confirm("Reset all progress? Cash, upgrades and tokens will be lost.",()=>{t.noSave=!0,t.eco.reset(),location.reload()});break}}openOverlay(e){this.returnTo=st("pause").classList.contains("hidden")?st("menu").classList.contains("hidden")?null:"menu":"pause",this.returnTo==="pause"&&this.show("pause",!1),this.show(e,!0)}closeOverlay(e){this.show(e,!1),this.returnTo==="pause"&&this.show("pause",!0),this.returnTo=null}anyOverlay(){return["settings","controls","credits","confirm","bigmap"].some(e=>!st(e).classList.contains("hidden"))}closeTopOverlay(){for(let e of["confirm","settings","controls","credits"])if(!st(e).classList.contains("hidden"))return this.closeOverlay(e),!0;return st("bigmap").classList.contains("hidden")?st("garage").classList.contains("hidden")?!1:(this.closeGarage(),!0):(this.g.closeMap(),!0)}confirm(e,t){st("confirm-text").textContent=e,this.show("confirm",!0),st("confirm-yes").onclick=()=>{this.show("confirm",!1),t()},st("confirm-no").onclick=()=>this.show("confirm",!1)}refreshMenu(){let e=this.g.eco.data,t=wn[e.car];st("menu-car-year").textContent=t.year+" \xB7 "+t.badge,st("menu-car-name").textContent=t.name,st("menu-car-blurb").textContent=t.blurb;let n=(e.stats.dist/1e3).toFixed(1),i=(s,a)=>`<div><small>${s}</small><b>${a}</b></div>`;st("menu-stats").innerHTML=i("Cash","$"+Co(e.cash))+i("Tokens",e.tokens)+i("Level",this.g.eco.level)+i("Driven",n+" km")+i("Jobs done",e.stats.jobs)+i("Top speed",Math.round(e.stats.topSpeed)+" km/h")}openGarage(){this.garageFrom=st("pause").classList.contains("hidden")?"menu":"pause",this.show("pause",!1),this.show("menu",!1),this.show("garage",!0),this.g.enterGarage(),this.renderGarage(),requestAnimationFrame(()=>this.moveTabInk())}closeGarage(){this.show("garage",!1),this.g.exitGarage(this.garageFrom)}renderGarage(){let e=this.g.eco,t=e.data,n=e.carState(),i=wn[t.car];st("g-cash").textContent=Co(t.cash),st("g-tokens").textContent=t.tokens,st("g-level").textContent=e.level;let s=st("g-body"),a="",o=(f,d)=>d?'<div class="pr owned">Owned</div>':f.tokens?`<div class="pr">${Jf("token")}${f.tokens}</div>`:f.cost?`<div class="pr">$${Co(f.cost)}</div>`:'<div class="pr owned">Free</div>',l=(f,d,p,b)=>'<div class="swatches">'+Object.entries(d).map(([m,g])=>{let _=g.color||"#222",y=g.color?`background:linear-gradient(160deg, ${_}, ${fS(_,-40)})`:"background:repeating-linear-gradient(45deg,#222 0 6px,#2c2c2c 6px 12px)";return`<div class="swatch ${b===m?"on":""}" data-kind="${f}" data-id="${m}"><div class="chip" style="${y}"></div><div class="nm">${g.name}</div>${o(g,p.includes(m))}</div>`}).join("")+"</div>";if(this.tab==="cars"){for(let f of Object.values(wn)){let d=t.car===f.id;a+=`<div class="carcard ${d?"on":""}" data-car="${f.id}">
          <div class="bd">${d?Jf("check"):""}${f.year} ${f.badge}${d?", in use":""}</div><div class="nm">${f.name}</div>
          <div class="bl">${f.blurb}</div>
          <div class="sp"><span><b>${f.stats.hp}</b> hp</span><span><b>${f.stats.peakTorque}</b> Nm</span><span><b>${f.stats.zeroTo100}s</b> 0\u2013100</span><span><b>${Co(f.stats.mass)}</b> kg</span></div></div>`}a+='<p class="muted small">Both cars are free. Upgrades and paint are saved per car.</p>'}else if(this.tab==="paint")a+=`<div class="sect">${i.twoTone?"Upper body colour":"Body colour"}</div>`+l("paint",_s,t.ownedPaints,n.paint),i.twoTone&&(a+='<div class="sect">Lower body colour (two-tone)</div>'+l("paint2",_s,t.ownedPaints,n.paint2)),a+='<p class="muted small">Finishes priced in tokens are paid with the tokens hidden around the map.</p>';else if(this.tab==="wheels")a+='<div class="sect">Rim finish</div>'+l("rim",tr,t.ownedRims,n.rim),a+='<div class="sect">Underglow</div>'+l("glow",Jr,t.ownedGlow,n.glow);else if(this.tab==="perf")for(let f of Object.keys(Nc))a+=this.upgRow(e.upgradeInfo(f),"up",f);else if(this.tab==="perks"){for(let f of Object.keys(kc))a+=this.upgRow(e.perkInfo(f),"perk",f);a+='<p class="muted small">Perks apply to every car. Earn XP by driving, completing jobs and finding tokens.</p>'}s.innerHTML=a,s.querySelectorAll("[data-car]").forEach(f=>f.addEventListener("click",()=>{this.g.audio.sfx("click"),this.g.switchCar(f.dataset.car)})),s.querySelectorAll(".swatch").forEach(f=>f.addEventListener("click",()=>{e.equip(f.dataset.kind,f.dataset.id)&&(this.g.audio.sfx("cash"),this.g.applyCosmetics()),this.renderGarage()})),s.querySelectorAll(".buy").forEach(f=>f.addEventListener("click",()=>{(f.dataset.type==="up"?e.buyUpgrade(f.dataset.key):e.buyPerk(f.dataset.key))&&(this.g.audio.sfx("bigcash"),this.g.applyUpgrades()),this.renderGarage()}));let c=e.vehicleMods(),h=Math.round(i.stats.hp*c.torque),u=(i.stats.zeroTo100/Math.pow(c.torque,.7)).toFixed(1);st("g-stats").innerHTML=`<div class="g-stat"><small>Power</small><b>${h} hp</b></div><div class="g-stat"><small>0\u2013100</small><b>${u}s</b></div>
      <div class="g-stat"><small>Grip</small><b>${Math.round(c.grip*100)}%</b></div><div class="g-stat"><small>Tank</small><b>${i.stats.tank+c.tank} L</b></div>`}upgRow(e,t,n){let{def:i,stage:s,maxed:a,cost:o,reqLevel:l,locked:c}=e,h=Array.from({length:i.max},(f,d)=>`<i class="${d<s?"on":""}"></i>`).join(""),u=a?'<button class="buy" disabled>Maxed</button>':c?`<button class="buy" disabled>Lv ${l}</button>`:`<button class="buy" data-type="${t}" data-key="${n}" ${this.g.eco.data.cash<o?"disabled":""}>$${Co(o)}</button>`;return`<div class="upg"><div class="ic-wrap">${Jf(hS[n]||"star")}</div><div class="tx"><b>${i.name}</b><small>${i.desc}</small><div class="pips">${h}</div></div>${u}</div>`}bindSettings(){let e=()=>this.g.eco.data.settings,t=(n,i,s)=>st(n).addEventListener(i,s);t("s-quality","change",n=>{e().quality=n.target.value,this.g.eco.save(),st("s-note").textContent="Quality saved \u2014 reload the page to apply."}),t("s-units","change",n=>{e().units=n.target.value,this.g.applySettings()}),t("s-mode","change",n=>{e().mode=n.target.value,this.g.applySettings()}),t("s-volume","input",n=>{e().volume=+n.target.value,this.g.applySettings()}),t("s-fov","input",n=>{e().fov=+n.target.value,this.g.applySettings(),this.syncRanges()}),t("s-cycle","change",n=>{e().timeCycle=n.target.checked,this.g.applySettings()}),t("s-hour","input",n=>{this.g.hour=+n.target.value,e().hour=+n.target.value,this.syncRanges()}),t("s-volume","input",()=>this.syncRanges()),t("s-fps","change",n=>{e().showFps=n.target.checked,this.g.applySettings()}),t("s-wet","change",n=>{e().wet=n.target.value==="1",this.g.applySettings()})}loadSettings(){let e=this.g.eco.data.settings;st("s-quality").value=e.quality,st("s-units").value=e.units,st("s-mode").value=this.g.vehicle.mode,st("s-volume").value=e.volume,st("s-fov").value=e.fov,st("s-cycle").checked=e.timeCycle,st("s-hour").value=this.g.hour,st("s-fps").checked=e.showFps,st("s-wet").value=e.wet?"1":"0",this.segs.forEach(t=>t.sync()),this.syncRanges()}syncRanges(){document.querySelectorAll("input[type=range]").forEach(i=>{let s=(+i.value-+i.min)/(+i.max-+i.min)*100;i.style.setProperty("--p",s.toFixed(1)+"%")}),st("o-fov").textContent=st("s-fov").value+"\xB0";let e=+st("s-hour").value,t=Math.floor(e)%24,n=Math.floor((e-Math.floor(e))*60);st("o-hour").textContent=`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}moveTabInk(){let e=document.querySelector(".tabs button.on"),t=document.querySelector(".tab-ink");!e||!t||(t.style.left=e.offsetLeft+10+"px",t.style.width=Math.max(0,e.offsetWidth-20)+"px")}};function uS(r,e){let t=document.createElement("div");t.className="seg",t.setAttribute("role","radiogroup");let n=document.createElement("i");n.className="seg-ink",t.appendChild(n);let i=[...r.options].map(a=>{let o=document.createElement("button");return o.type="button",o.textContent=a.textContent,o.setAttribute("role","radio"),o.addEventListener("click",()=>{r.value!==a.value&&(r.value=a.value,e&&e(),r.dispatchEvent(new Event("change",{bubbles:!0})),s())}),t.appendChild(o),[a.value,o]});r.after(t);function s(){for(let[a,o]of i){let l=a===r.value;o.classList.toggle("on",l),o.setAttribute("aria-checked",l),l&&o.offsetWidth&&(n.style.left=o.offsetLeft+"px",n.style.width=o.offsetWidth+"px")}}return{sync:s}}function fS(r,e){let t=parseInt(r.slice(1),16),n=i=>Math.max(0,Math.min(255,i));return`rgb(${n((t>>16)+e)},${n((t>>8&255)+e)},${n((t&255)+e)})`}var oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dS=new Zi(-1,1,1,-1,0,1),Zf=class extends Ve{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},pS=new Zf,ws=class{constructor(e){this._mesh=new Me(pS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ts=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pi.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ws(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Po=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},hh=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new Ot(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ts(oa),this.copyPass.material.blending=Qi,this.timer=new io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(a instanceof Po?n=!0:a instanceof hh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fh=class extends Kn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ie}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Fg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var la=class r extends Kn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ot(s,a,{type:Bt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ot(s,a,{type:Bt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ot(s,a,{type:Bt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=Fg;this.highPassUniforms=pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(oa.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,premultipliedAlpha:!0,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ie,this._oldClearAlpha=1,this._basic=new Tt,this._fsQuad=new ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),s.push(c)}return new gt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};la.BlurDirectionX=new se(1,0);la.BlurDirectionY=new se(0,1);var Io={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dh=class extends Kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=pi.clone(Io.uniforms),this.material=new Nr({name:Io.name,uniforms:this.uniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this._fsQuad=new ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ro?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===co?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ng={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new se(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var mS={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSat:{value:1.14},uContrast:{value:1.07},uWarm:{value:.5},uVignette:{value:.32},uSpeed:{value:0},uGrain:{value:.012},uRes:{value:new se(1,1)},uLift:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uSat, uContrast, uWarm, uVignette, uSpeed, uGrain, uLift; uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv, d = uv - 0.5;
      float r2 = dot(d, d);
      // chromatic fringe at the edges
      float ca = 0.0012 * r2 * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, uv + d * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d * ca).b);
      // radial speed blur (centre stays sharp)
      if (uSpeed > 0.001) {
        vec3 acc = col; float s = uSpeed * 0.035;
        for (int i = 1; i <= 6; i++) acc += texture2D(tDiffuse, uv - d * s * float(i) / 6.0).rgb;
        col = mix(col, acc / 7.0, smoothstep(0.02, 0.2, r2));
      }
      // grade
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5 + uLift;
      vec3 shadowTint = vec3(0.93, 1.01, 1.07), highTint = vec3(1.07, 1.0, 0.9);
      col *= mix(vec3(1.0), mix(shadowTint, highTint, smoothstep(0.15, 0.75, l)), uWarm);
      // vignette
      float v = smoothstep(0.95, 0.2, length(d * vec2(1.15, 1.0)));
      col *= mix(1.0, v, uVignette);
      // grain
      col += (hash(uv * uRes + fract(uTime * 7.13)) - 0.5) * uGrain;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`},gS={uniforms:{tDiffuse:{value:null},uMax:{value:5}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uMax; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float m = max(c.r, max(c.g, c.b)); if (m > uMax) c.rgb *= uMax / m; gl_FragColor = c; }`},ph=class{constructor(e,t,n,i){if(this.renderer=e,this.enabled=i!=="low",!this.enabled)return;let s=window.innerWidth,a=window.innerHeight,o=i==="high"?4:0,l=new Ot(s,a,{type:Bt,samples:o});this.composer=new uh(e,l),this.composer.setPixelRatio(e.getPixelRatio()),this.composer.addPass(new fh(t,n)),this.clamp=new Ts(gS),this.composer.addPass(this.clamp),this.bloom=new la(new se(s,a),.35,.55,1.6),this.composer.addPass(this.bloom),this.composer.addPass(new dh),o||(this.fxaa=new Ts(Ng),this.composer.addPass(this.fxaa)),this.grade=new Ts(mS),this.composer.addPass(this.grade),this.setSize(s,a)}setSize(e,t){if(!this.enabled)return;this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);let n=this.renderer.getPixelRatio();this.fxaa&&this.fxaa.material.uniforms.resolution.value.set(1/(e*n),1/(t*n)),this.grade.uniforms.uRes.value.set(e*n,t*n)}update(e,{night:t=0,sunset:n=0,speed:i=0,playing:s=!1}){if(!this.enabled)return;let a=this.grade.uniforms;a.uTime.value+=e,a.uSpeed.value+=((s?Math.max(0,(i-40)/60):0)-a.uSpeed.value)*Math.min(1,e*3),a.uWarm.value=.45+n*.4-t*.25,a.uSat.value=1.12+n*.1+t*.08,a.uContrast.value=1.06+t*.05,this.bloom.strength=.18+t*.45,this.bloom.threshold=2.6-t*1.6,this.clamp.uniforms.uMax.value=3+t*2,this.bloom.radius=.55+t*.15}render(){this.enabled?this.composer.render():this.renderer.render(this._scene,this._camera)}};var Lo=r=>document.getElementById(r),kg=["Park up and press <kbd>B</kbd> to try Free Driving Assist, the rocking motion from the real car.","The rear wheels steer too: below about 55 km/h they turn the opposite way, so U-turns are tight.","Hold the right mouse button and drag to look around the car. Scroll to zoom.","Smooth driving keeps your passengers comfortable, and comfortable passengers tip better.","Press <kbd>U</kbd> to raise the air suspension for kerbs and rough ground."],mh=class{constructor(){this.el=Lo("loading"),this.fill=Lo("load-fill"),this.text=Lo("load-text"),this.pct=Lo("load-pct"),this.tip=Lo("load-tip"),this.target=0,this.label="",this.tipI=0,this.tipTimer=setInterval(()=>{this.tipI=(this.tipI+1)%kg.length,this.tip.style.opacity=0,setTimeout(()=>{this.tip.innerHTML=kg[this.tipI],this.tip.style.opacity=1},300)},5200),this.tip.style.transition="opacity .3s"}set(e,t){e=Math.max(this.target,Math.min(1,e)),e!==this.target&&(this.target=e,this.fill.style.transform=`scaleX(${e.toFixed(4)})`,this.pct.textContent=Math.round(e*100)+"%",this.el.querySelector(".coachline").setAttribute("aria-valuenow",Math.round(e*100))),t&&t!==this.label&&(this.label=t,this.text.textContent=t,this.text.classList.remove("swap"),this.text.offsetWidth,this.text.classList.add("swap"))}error(e){clearInterval(this.tipTimer),this.text.classList.remove("swap"),this.text.textContent=e,this.text.style.color="#ff9a88"}finish(){return clearInterval(this.tipTimer),new Promise(e=>{this.el.classList.add("done"),setTimeout(()=>{this.el.classList.add("hidden"),e()},950)})}};var bS=r=>document.getElementById(r),Di=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),Ug=r=>new Promise(e=>setTimeout(e,r)),xS=(r,e,t)=>r<e?e:r>t?t:r,gh=(r,e,t)=>{let n=xS((t-r)/(e-r),0,1);return n*n*(3-2*n)},$f=class{constructor(){this.eco=new rh;let e=this.eco.data.settings;this.quality=e.quality,this.state="loading",this.hour=this.eco.data.time??e.hour,this.elapsed=0,this.manualLights=null;let t=bS("game"),n=this.renderer=new Lc({canvas:t,antialias:this.quality!=="low",powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,this.quality==="high"?1.5:this.quality==="medium"?1:.75)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=Ks,n.toneMappingExposure=.9,n.outputColorSpace=We,n.shadowMap.enabled=this.quality!=="low",n.shadowMap.type=Xs,this.scene=new Ir,this.camera=new Nt(e.fov,window.innerWidth/window.innerHeight,.1,4200),this.scene.fog=new Ia(12175055,320,2900),this.setupLighting(),this.post=new ph(this.renderer,this.scene,this.camera,this.quality),this.frame=0,this.input=new th,this.audio=new eh,this.camRig=new nh(this.camera),this.camRig.baseFov=e.fov,this.vehicle=new Kc,this.hud=new oh(this.eco),this.ui=new ch(this),this.fpsAcc=0,this.fpsN=0,this.fps=60,this.saveTimer=0,this.driveCashAcc=0,this.driveCashT=0,this.crashCD=0,this.waterT=0,window.addEventListener("resize",()=>this.onResize()),window.addEventListener("beforeunload",()=>this.saveNow()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.saveNow(),this.state==="play"&&this.pause())}),window.addEventListener("pointerdown",()=>this.audio.init(),{once:!1}),window.addEventListener("keydown",()=>this.audio.init()),this.bindEconomyEvents()}setupLighting(){let e=this.scene;this.hemi=new Qa(13624319,5918784,.8),e.add(this.hemi);let t=this.sun=new $i(16777215,3);t.castShadow=this.quality!=="low";let n=this.quality==="high"?4096:2048;t.shadow.mapSize.set(n,n);let i=t.shadow.camera,s=this.quality==="high"?60:45;i.left=-s,i.right=s,i.top=s,i.bottom=-s,i.near=1,i.far=600,i.updateProjectionMatrix(),t.shadow.bias=-1e-4,t.shadow.normalBias=.02,e.add(t),e.add(t.target),this.sky=new Yr,this.sky.scale.setScalar(1e4),e.add(this.sky);let a=this.sky.material.uniforms;a.turbidity.value=5,a.rayleigh.value=1.4,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.82,this.envScene=new Ir,this.envSky=new Yr,this.envSky.scale.setScalar(1e3);let o=this.envSky.material.uniforms;o.turbidity.value=5,o.rayleigh.value=1.4,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,this.envScene.add(this.envSky);let l=new Me(new Mi(400,16,8),new Tt({color:658450,side:jt}));l.position.y=-420,this.envScene.add(l),this.pmrem=new jr(this.renderer),this.lastEnvHour=-99;let c=1800,h=new Float32Array(c*3);for(let p=0;p<c;p++){let b=Math.random()*Math.PI*2,m=Math.acos(Math.random()*.95);h[p*3]=Math.sin(m)*Math.cos(b)*3e3,h[p*3+1]=Math.cos(m)*3e3,h[p*3+2]=Math.sin(m)*Math.sin(b)*3e3}let u=new Ve;u.setAttribute("position",new Ke(h,3)),this.stars=new Wn(u,new Zn({size:11,map:ta(),transparent:!0,opacity:0,depthWrite:!1,fog:!1,sizeAttenuation:!0})),e.add(this.stars),this.nightSkyMat=new gt({uniforms:{uNight:{value:0},uMoonDir:{value:new P(.3,.5,-.8).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vDir = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`uniform float uNight; uniform vec3 uMoonDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 zenith = vec3(0.004, 0.007, 0.022), mid = vec3(0.016, 0.022, 0.058);
          vec3 warm = vec3(0.19, 0.095, 0.06), cool = vec3(0.07, 0.055, 0.13);
          float band = exp(-max(h, 0.0) * 8.0);
          float az = 0.5 + 0.5 * sin(atan(d.z, d.x) * 2.0 + 1.3);
          vec3 col = mix(mid, zenith, smoothstep(0.0, 0.65, h));
          col += mix(cool, warm, az) * band * 1.3;
          float md = dot(d, normalize(uMoonDir));
          col += vec3(0.8, 0.84, 0.95) * smoothstep(0.99955, 0.99968, md) * 5.0;
          col += vec3(0.3, 0.34, 0.48) * pow(max(md, 0.0), 90.0) * 0.5 + vec3(0.09, 0.1, 0.16) * pow(max(md, 0.0), 10.0) * 0.25;
          if (h < 0.0) col = mix(col, warm * 0.5, smoothstep(0.0, -0.08, h));
          gl_FragColor = vec4(col, uNight);
        }`,transparent:!0,depthWrite:!1,side:jt,fog:!1}),this.nightSky=new Me(new Mi(3400,48,24),this.nightSkyMat),this.nightSky.renderOrder=-3,this.nightSky.frustumCulled=!1,e.add(this.nightSky);let f=new Me(new Mi(900,32,16),this.nightSkyMat);this.envScene.add(f),this.stars.renderOrder=-2,this.sunDir=new P,this.quality!=="low"&&(this.cubeRT=new Qs(this.quality==="high"?256:128,{type:Bt}),this.cubeCam=new vs(.5,900,this.cubeRT),this.cubeEvery=this.quality==="high"?2:4,e.add(this.cubeCam));let d=bg();this.cloudMat=new gt({uniforms:{map:{value:d},offset:{value:new se},color:{value:new ie(1,1,1)},shade:{value:new ie(.7,.72,.78)},opacity:{value:.9}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D map; uniform vec2 offset; uniform vec3 color, shade; uniform float opacity; varying vec2 vUv;
        void main(){ vec4 t = texture2D(map, vUv * 3.0 + offset); vec4 t2 = texture2D(map, vUv * 1.3 + offset * 0.4333 + 0.37);
          float a = max(t.a, t2.a * 0.8); float fade = smoothstep(0.5, 0.22, length(vUv - 0.5));
          vec3 c = mix(shade, color, clamp(1.0 - a * 0.7, 0.0, 1.0));
          gl_FragColor = vec4(c, a * fade * opacity); }`,transparent:!0,depthWrite:!1,side:Kt,fog:!1}),this.clouds=new Me(new en(7600,7600).rotateX(-Math.PI/2),this.cloudMat),this.clouds.renderOrder=-1,e.add(this.clouds)}async start(){let e=this.loader=new mh;e.set(.02,"Preparing the city"),await Di(),this.world=new Yc(this.scene,this.quality);let t=this.world.buildSteps();for(let s=0;s<t.length;s++)e.set(.03+.3*(s/t.length),t[s][0]),await Di(),t[s][1]();e.set(.34,"Opening the fuel stations"),await Di(),this.traffic=new $c(this.scene,this.world,this.quality),this.traffic.onNearMiss=()=>{if(this.state!=="play")return;let s=Math.round(Un.nearMiss*this.eco.earnMult);this.eco.addCash(s,"Near miss",!0),this.eco.data.stats.nearMiss++,this.hud.popup(`+$${s} near miss`,"gold"),this.audio.sfx("cash")},this.setupStreetLights(),this.effects=new Qc(this.scene,this.renderer),this.effects.setPixelRatio(this.renderer.getPixelRatio(),window.innerHeight),this.minimap=new lh(this.world),this.missions=new ah(this.scene,this.world,this.eco,this.hud,this.audio);let n=wn[this.eco.data.car];e.set(.38,`Bringing the ${n.year} ${n.name} round`),await Di();try{await this.loadCar(this.eco.data.car,s=>e.set(.38+s*.4))}catch(s){console.error(s),e.error("The car model could not be loaded: "+s.message);return}let i=Am;this.vehicle.reset(i.x,i.z,i.yaw,this.world),this.vehicle.fuel=this.eco.data.fuel[this.eco.data.car]??this.vehicle.tankSize,this.applySettings(),this.updateSky(0,!0),e.set(.8,"Polishing the paintwork"),await Di(),await this.uploadTextures(s=>e.set(.8+s*.07)),e.set(.88,"Warming up the lights"),await Di(),await this.compileShaders(),e.set(.93,"Opening the doors"),await Di(),this.toMenu(),this.clock={t:performance.now(),getDelta(){let s=performance.now(),a=(s-this.t)/1e3;return this.t=s,a}};for(let s=0;s<4;s++)this.loop(),e.set(.93+(s+1)*.0175),await Di();e.set(1,"Ready"),await Ug(350),this.clock.getDelta(),this.renderer.setAnimationLoop(()=>this.loop()),await this.loader.finish()}async uploadTextures(e){let t=new Set;this.scene.traverse(a=>{if(a.material)for(let o of Array.isArray(a.material)?a.material:[a.material]){for(let l in o){let c=o[l];c&&c.isTexture&&!c.isRenderTargetTexture&&t.add(c)}if(o.uniforms)for(let l of Object.values(o.uniforms))l&&l.value&&l.value.isTexture&&!l.value.isRenderTargetTexture&&t.add(l.value)}});let n=[...t],i=n.map(a=>a.image).filter(a=>a&&a.tagName==="IMG"&&!a.complete).map(a=>new Promise(o=>{a.addEventListener("load",o,{once:!0}),a.addEventListener("error",o,{once:!0}),setTimeout(o,4e3)}));i.length&&(await Promise.all(i),await Di());let s=performance.now();for(let a=0;a<n.length;a++){let o=n[a];if(o.version>0&&o.image)try{this.renderer.initTexture(o)}catch{}performance.now()-s>24&&(e((a+1)/n.length),await Di(),s=performance.now())}e(1)}async compileShaders(){let e=this.renderer;try{e.compileAsync?await Promise.race([e.compileAsync(this.scene,this.camera),Ug(1e4)]):e.compile(this.scene,this.camera)}catch{}}async loadCar(e,t){let n=wn[e],i=await ig(n,t);this.vehicle.rig&&(this.scene.remove(this.vehicle.rig.group),this.vehicle.rig.dispose()),this.scene.add(i.group);let s=this.vehicle.rig?{x:this.vehicle.pos.x,z:this.vehicle.pos.z,yaw:this.vehicle.yaw}:null;this.vehicle.setRig(i,n),s&&(this.vehicle.pos.x=s.x,this.vehicle.pos.z=s.z,this.vehicle.yaw=s.yaw),this.applyCosmetics(),this.applyUpgrades(),this.envRT&&(this.collectEnvMats(),this.assignEnv()),this.vehicle.updateVisuals(0,Ss[this.vehicle.mode])}async switchCar(e){if(this.loadingCar||e===this.eco.data.car)return;this.loadingCar=!0,this.eco.data.fuel[this.eco.data.car]=this.vehicle.fuel,this.hud.toast(`Bringing the ${wn[e].year} ${wn[e].name} round\u2026`,"info");let t=this.eco.data.car;try{this.eco.data.car=e,await this.loadCar(e,()=>{}),this.vehicle.fuel=this.eco.data.fuel[e]??this.vehicle.tankSize,this.eco.save(),this.ui.renderGarage(),this.ui.refreshMenu(),this.audio.sfx("start")}catch(n){console.error(n),this.eco.data.car=t,this.hud.toast("Could not load that car: "+n.message,"warn")}this.loadingCar=!1}applyCosmetics(){let e=this.vehicle.rig;if(!e)return;let t=this.eco.carState();Wf(e.refs.paintPrimary,t.paint),Wf(e.refs.paintSecondary,e.cfg.twoTone?t.paint2:t.paint),ng(e.refs.rim,t.rim);let n=Jr[t.glow];e.underglow.visible=!!n?.color,n?.color&&e.underglow.material.color.set(n.color)}applyUpgrades(){let e=this.eco.vehicleMods();this.vehicle.mods=e,this.vehicle.fuel=Math.min(this.vehicle.fuel,this.vehicle.tankSize)}applySettings(){let e=this.eco.data.settings;this.hud.units=e.units,this.audio.setVolume(e.volume),this.camRig.baseFov=e.fov,this.vehicle.mode=e.mode in Ss?e.mode:"comfort",this.showFps=e.showFps,this.world&&(this.world.setWet(!!e.wet),this.updateEnvIntensity()),this.eco.save()}bindEconomyEvents(){this.eco.on((e,t)=>{e==="cash"&&t.amount>0&&(t.silent?this.driveCashAcc+=t.amount:this.hud.popup(`+$${t.amount.toLocaleString()}${t.reason&&t.reason!=="drive"?"  "+t.reason:""}`,"gold")),e==="level"&&(this.hud.toast(`Level ${t.level} reached \u2014 new upgrades may be unlocked`,"gold"),this.audio.sfx("level")),e==="broke"&&(this.hud.toast(t.tokens?`You need \u25C6 ${t.tokens} tokens`:"Not enough cash","warn"),this.audio.sfx("error")),e==="streak"&&(t.lost?this.hud.popup("Streak lost","red"):this.hud.popup(`Clean driving \xD7${t.streak.toFixed(2)}`,""))})}toMenu(){this.state="menu",this.ui.refreshMenu(),this.ui.show("menu",!0),this.ui.show("pause",!1),this.hud.show(!1)}play(){this.ui.show("menu",!1),this.hud.show(!0),this.state="play",this.audio.init(),this.audio.sfx("start"),this.camRig.mode=this.camRig.mode==="cinematic"?"chase":this.camRig.mode,this.camRig.snapBehind(this.vehicle.yaw),this._welcomed||(this._welcomed=!0,this.hud.toast(`Welcome, driver. Your ${wn[this.eco.data.car].year} ${wn[this.eco.data.car].name} awaits.`,"gold"))}pause(){this.state==="play"&&(this.state="pause",this.ui.show("pause",!0),this.saveNow())}resume(){this.ui.show("pause",!1),this.state="play",this.clock.getDelta()}quitToMenu(){this.saveNow(),this.missions.cancelJob("Job abandoned"),this.ui.show("pause",!1),this.toMenu()}enterGarage(){this.prevState=this.state,this.state="garage",this.hud.show(!1),this.vehicle.vel.set(0,0,0)}exitGarage(e){this.saveNow(),e==="pause"?(this.state="pause",this.hud.show(!0),this.ui.show("pause",!0)):this.toMenu()}openMap(){this.mapFrom=this.state,this.state="map",this.ui.show("bigmap",!0),this.minimap.drawBig(this.mapCtx())}closeMap(){this.ui.show("bigmap",!1),this.state=this.mapFrom==="pause"?"play":this.mapFrom||"play",this.state==="pause"&&(this.state="play"),this.clock.getDelta()}resetCar(){let e=this.vehicle,t=this.world.nearestRoadPoint(e.pos.x,e.pos.z);e.reset(t.x,t.z,t.yaw,this.world),this.camRig.snapBehind(t.yaw),this.hud.toast("Car returned to the road","info")}saveNow(){!this.world||this.noSave||(this.eco.data.fuel[this.eco.data.car]=this.vehicle.fuel,this.eco.data.time=this.hour,this.eco.save())}mapCtx(){return{offers:this.missions.offers,job:this.missions.job,traffic:this.traffic,tokens:this.missions.tokenMeshes,vehicle:this.vehicle}}onResize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.post&&this.post.setSize(e,t),this.effects&&this.effects.setPixelRatio(this.renderer.getPixelRatio(),t)}updateSky(e,t=!1){this.eco.data.settings.timeCycle&&(this.state==="play"||this.state==="menu")&&(this.hour=(this.hour+e/(this.night>.5?240:60))%24);let i=this.hour,s=Math.sin((i-5.5)/14*Math.PI)*(Math.PI/2.5),a=(i-5.5)/14*Math.PI+.6;this.sunDir.set(Math.cos(a)*Math.cos(s),Math.sin(s),Math.sin(a)*Math.cos(s));let o=this.sunDir.y,l=gh(-.08,.25,o),c=1-gh(-.14,.05,o);this.night=c;let h=gh(.35,0,Math.abs(o))*(o>-.1?1:0);if(this.sunsetK=h,this.cloudMat){let y=this.cloudMat.uniforms;y.color.value.setRGB(1,1,1).lerp(new ie(1,.62,.42),h).lerp(new ie(.11,.085,.09),c),y.shade.value.setRGB(.62,.66,.74).lerp(new ie(.55,.32,.38),h).lerp(new ie(.035,.035,.055),c),y.opacity.value=.75-c*.2}let u=this.sky.material.uniforms,f=this.envSky.material.uniforms;u.sunPosition.value.copy(this.sunDir),f.sunPosition.value.copy(this.sunDir),u.rayleigh.value=f.rayleigh.value=1.2+h*1.5;let d=new ie(16773599).lerp(new ie(16751189),h);o>-.05?(this.sun.color.copy(d),this.sun.intensity=3*gh(-.05,.2,o),this.sunLightDir=this.sunDir):(this.sun.color.set(9414358),this.sun.intensity=.9*c,this.sunLightDir=this._moonDir||(this._moonDir=new P),this._moonDir.copy(this.sunDir).multiplyScalar(-1)),this.hemi.intensity=.15+.55*l+.42*c+(this.showBoost||0)*.5,this.hemi.color.set(13624319).lerp(new ie(2899050),c),this.hemi.groundColor.set(5918784).lerp(new ie(4862498),c);let p=new ie(12767192),b=new ie(14264714),m=new ie(1514020);this.scene.fog.color.copy(p).lerp(b,h*.7).lerp(m,c),this.scene.fog.near=320-c*200,this.scene.fog.far=2900-c*1500,this.renderer.toneMappingExposure=.62+c*.5,this.dayK=l,this.updateEnvIntensity(),this.stars.material.opacity=c*.9,this.nightSkyMat.uniforms.uNight.value=c,this._moonDir&&this.nightSkyMat.uniforms.uMoonDir.value.copy(this._moonDir).setY(Math.max(.12,this._moonDir.y)).normalize(),this.world&&this.world.setNight(c),(t||Math.abs(i-this.lastEnvHour)>.2)&&(this.lastEnvHour=i,this.envRT&&this.envRT.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,.02),this.collectEnvMats(),this.assignEnv());let g=Math.floor(i),_=Math.floor((i-g)*60);this.clockText=`${String(g).padStart(2,"0")}:${String(_).padStart(2,"0")}`}collectEnvMats(){let e=[],t=new Set,n=(s,a)=>{!s||t.has(s)||!s.isMeshStandardMaterial||(t.add(s),e.push({m:s,k:a}))},i=this.vehicle.rig;i&&i.group.traverse(s=>{s.isMesh&&(Array.isArray(s.material)?s.material:[s.material]).forEach(a=>{n(a,a.name&&a.name.includes("Glass")?1.1:.8),e.length&&e[e.length-1].m===a&&(e[e.length-1].car=!0)})}),this.world&&(this.world.buildingMats.forEach((s,a)=>n(s,a<2?.55:.18)),n(this.world.waterMat,.7),n(this.world.roadMat,1),e[e.length-1].road=!0),this.traffic&&this.traffic.group.traverse(s=>{s.isMesh&&n(s.material,.6)}),this.envMats=e}assignEnv(){for(let e of this.envMats){let t=e.car&&this.cubeRT?this.cubeRT.texture:this.envRT.texture;e.m.envMap!==t&&(e.m.envMap=t,e.m.needsUpdate=!0)}this.updateEnvIntensity()}updateEnvIntensity(){if(!this.envMats)return;let e=this.dayK??1;for(let t of this.envMats)t.car&&this.cubeRT?t.m.envMapIntensity=t.k*.85:t.road?t.m.envMapIntensity=this.world.wet?.6*(.1+.5*e):0:t.m.envMapIntensity=t.k*(.05+.32*e)}handleKeys(){let e=this.input;if((e.hit("Escape")||e.hit("KeyP"))&&(this.ui.closeTopOverlay()||(this.state==="play"?this.pause():this.state==="pause"&&this.resume())),this.state==="menu"&&(e.hit("Enter")||e.hit("NumpadEnter"))&&this.ui&&!this.ui.anyOverlay()){this.play();return}if(e.hit("KeyM")&&(this.state==="play"||this.state==="map")&&(this.state==="map"?this.closeMap():this.openMap()),this.state!=="play")return;let t=this.vehicle;if(e.hit("KeyC")){let n=this.camRig.next();this.hud.toast("Camera: "+ih[n])}if(e.hit("KeyL")&&(this.manualLights=!(this.manualLights??t.headlights),this.audio.sfx("click")),e.hit("KeyT")){let n=Object.keys(Ss);t.mode=n[(n.indexOf(t.mode)+1)%n.length],this.eco.data.settings.mode=t.mode,this.hud.toast("Drive mode: "+Ss[t.mode].name,"info"),this.audio.sfx("click")}e.hit("KeyG")&&(t.manual=!t.manual,t.gear<1&&(t.gear=1),this.hud.toast(t.manual?"Manual gears \u2014 X up, Z down":"Automatic gears","info")),e.hit("KeyR")&&this.resetCar(),e.hit("KeyB")&&(t.bounceMode=!t.bounceMode,t.bounceMode?t.speed>6&&this.hud.toast("Bounce mode is on. Slow to under 20 km/h to start it","warn"):this.hud.toast("Bounce mode off","info")),e.hit("KeyN")&&(t.bouncePattern=(t.bouncePattern+1)%ea.length,t.bounceMode||this.hud.toast("Bounce pattern: "+ea[t.bouncePattern]+". Press B to start","info")),e.hit("KeyU")&&(t.lift=t.lift>0?0:.05,this.hud.toast(t.lift?"Air suspension: raised (+5 cm)":"Air suspension: normal height","info")),e.hit("Backspace")&&this.missions.cancelJob(),this.audio.hornOn=e.down("KeyH")}loop(){let e=Math.min(.25,this.clock.getDelta());this.elapsed+=e;let t=this.input,n=t.update(e);this.handleKeys();let i=this.vehicle,s=this.state==="play",a=this.state==="pause"||this.state==="map";if(a)this.simAcc=0;else{let h=s?{...n}:{throttle:0,brake:0,steer:0,handbrake:!0},u=1/60;this.simAcc=(this.simAcc||0)+e;let f=[],d=0;for(;this.simAcc>=u&&d<15;)i.update(u,h,this.world,this.world.colliders),f.push(...i.impacts),h.shiftUp=h.shiftDown=!1,this.simAcc-=u,d++;d===15&&(this.simAcc=0),i.impacts=f,i.interpolate(this.simAcc/u),this.traffic.update(e,{x:i.pos.x,z:i.pos.z},i.speed),this.world.update(e,this.elapsed)}if(s){this.crashCD=Math.max(0,this.crashCD-e);let h=!1;for(let f of i.impacts){if(f.landing){f.speed>3&&this.camRig.addShake(Math.min(.4,f.speed*.03));continue}f.broke&&(this.hud.toast("Lamp post down!","warn"),this.effects.burst(f.x,i.y+.6,f.z,8,[.6,.6,.6])),f.speed>1.8&&this.crashCD<=0&&(this.crashCD=.6,this.camRig.addShake(Math.min(.6,f.speed*.035)),this.audio.sfx("crash",f.speed),this.effects.burst(f.x,i.y+.6,f.z,Math.min(18,4+f.speed)),f.speed>4&&(h=!0))}if(h&&this.eco.streak>1&&this.hud.toast("Collision. Clean-driving streak lost","warn"),i.drifting)this.driftT=(this.driftT||0)+e,this.driftScore=(this.driftScore||0)+e*i.speed*i.driftAngle*1.6,this.driftIdle=0;else if(this.driftScore&&(this.driftIdle=(this.driftIdle||0)+e,this.driftIdle>.8)){let f=Math.round(this.driftScore*this.eco.earnMult);f>=5&&this.driftT>.6&&(this.eco.addCash(f,"drift"),this.audio.sfx("cash")),this.driftScore=0,this.driftT=0}h&&this.driftScore>3&&(this.hud.popup("Drift lost","red"),this.driftScore=0,this.driftT=0),this.hud.setDrift(i.drifting||this.driftScore>3?{angle:i.driftAngle,cash:Math.round((this.driftScore||0)*this.eco.earnMult),live:i.drifting}:null);let u=i.speed*e;this.eco.drive(e,u,i.kmh,i.surface==="road",h),this.missions.update(e,i,t,this.elapsed),this.driveCashT+=e,this.driveCashT>4&&this.driveCashAcc>0&&(this.hud.popup(`+$${this.driveCashAcc}`),this.driveCashAcc=0,this.driveCashT=0),i.inWater&&i.y<bt.LAKE.level-.9?(this.waterT+=e,this.waterT>1.5&&(this.waterT=0,this.eco.spend(Math.min(Un.towFee,this.eco.data.cash)),this.resetCar(),this.hud.toast(`Towed out of the lake \u2014 $${Un.towFee} fee`,"warn"),this.missions.job&&(this.missions.job.comfort=Math.max(0,this.missions.job.comfort-40)))):this.waterT=0,this.saveTimer+=e,this.saveTimer>15&&(this.saveTimer=0,this.saveNow())}this.updateSky(a?0:e);let o=this.night>.35;i.headlights=this.manualLights??o,this.manualLights!==null&&this.manualLights===o&&(this.manualLights=null),this.updateCarLights(),this.effects.update(a?0:e,s?i:null);let l=this.state==="menu"||this.state==="garage";this.camRig.showSide=this.state==="garage"?1:this.state==="menu"?-.8:0,t.allowLeftDrag=l,this.showBoost=l?1:0,this.camRig.update(e,i,this.world,t.mouse,l),this.stars.position.copy(this.camera.position),this.sky.position.copy(this.camera.position),this.nightSky.position.copy(this.camera.position);let c=this.sunLightDir||this.sunDir;this.sun.position.set(i.pos.x+c.x*250,i.y+c.y*250+5,i.pos.z+c.z*250),this.sun.target.position.set(i.pos.x,i.y,i.pos.z),(s||this.state==="pause")&&(this.hud.update(e,i,{camMode:this.camRig.mode,clock:this.clockText,objective:this.missions.objective()||this.minimap.waypoint,fps:this.showFps?this.fps:null}),(this._mmFrame=(this._mmFrame||0)+1)%2===0&&this.minimap.draw(i,this.mapCtx())),this.state==="map"&&(this._bmFrame=(this._bmFrame||0)+1)%10===0&&this.minimap.drawBig(this.mapCtx()),this.audio.update(i,s),this.frame++,this.cubeCam&&i.rig&&this.updateReflections(i),this.renderer.shadowMap.autoUpdate=!1,this.frame%(this.night>.6?6:this.shadowEvery||1)===0&&(this.renderer.shadowMap.needsUpdate=!0),this.clouds.position.set(this.camera.position.x,820,this.camera.position.z),this.cloudMat.uniforms.offset.value.set(this.camera.position.x/7600*3+this.elapsed*.0015,-this.camera.position.z/7600*3+this.elapsed*6e-4),this.updateStreetLights(e),this.post.update(e,{night:this.night,sunset:this.sunsetK||0,speed:i.speed,playing:s}),this.post.enabled?this.post.composer.render():this.renderer.render(this.scene,this.camera),t.endFrame(),this.fpsAcc+=e,this.fpsN++,this.fpsAcc>.5&&(this.fps=Math.round(this.fpsN/this.fpsAcc),this.fpsAcc=0,this.fpsN=0,s&&!this.autoLowered&&this.eco.data.settings.autoQuality!==!1&&(this.slowT=this.fps<34?(this.slowT||0)+.5:0,this.slowT>3&&(this.slowT=-2,this.lowerQuality())))}updateReflections(e){let t=this.renderer,n=this.cubeCam;if(e.rig.group.visible=!1,this.effects.points.visible=!1,n.position.set(e.pos.x,e.y+.8,e.pos.z),n.updateMatrixWorld(!0),!this.cubeReady)n.update(t,this.scene),this.cubeReady=!0;else{let i=t.getRenderTarget(),s=this.quality==="high"?2:1;for(let a=0;a<s;a++){let o=this.cubeFace=((this.cubeFace||0)+1)%6;t.setRenderTarget(this.cubeRT,o),t.render(this.scene,n.children[o]),o===5&&(this.cubeRT.texture.needsPMREMUpdate=!0)}t.setRenderTarget(i)}e.rig.group.visible=!0,this.effects.points.visible=!0}lowerQuality(){this.perfLevel=(this.perfLevel||0)+1;let e=this.perfLevel;if(e===1)this.cubeCam&&(this.scene.remove(this.cubeCam),this.cubeCam=null,this.cubeRT=null,this.collectEnvMats(),this.assignEnv()),this.shadowEvery=3,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null);else if(e===2)this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,.75)),this.onResize(),this.post.bloom&&(this.post.bloom.enabled=!1);else if(e===3)this.renderer.setPixelRatio(.6),this.onResize(),this.post.enabled&&(this.post.enabled=!1),this.world.lampMesh.cones.visible=!1,this.world.conesOff=!0;else{this.autoLowered=!0;return}this.hud.toast(`Graphics lowered automatically for smoother driving (step ${e}/3) \u2014 change in Settings`,"info")}setupStreetLights(){let e=this.world.lamps;this.lampHeads=e.map(s=>({x:s.x+Math.sin(s.ang)*2.47,y:(s.y||0)+7.95,z:s.z+Math.cos(s.ang)*2.47})),this.world.onLampBroken=s=>{this.lampHeads[s].dead=!0;let a=this.lampGlow.geometry.attributes.position;a.setY(s,-1e3),a.needsUpdate=!0,this.lampTimer=0};let t=this.quality==="low"?4:this.quality==="high"?12:8;this.lampLights=[];for(let s=0;s<t;s++){let a=new ui(16763274,0,30,.92,.8,1.6);a.castShadow=!1,this.scene.add(a),this.scene.add(a.target),this.lampLights.push(a)}let n=new Float32Array(this.lampHeads.length*3);this.lampHeads.forEach((s,a)=>{n[a*3]=s.x,n[a*3+1]=s.y-.1,n[a*3+2]=s.z});let i=new Ve;i.setAttribute("position",new Ke(n,3)),this.lampGlow=new Wn(i,new Zn({size:3.2,map:ta(),color:16766880,transparent:!0,opacity:0,depthWrite:!1,blending:tn,sizeAttenuation:!0,toneMapped:!1})),this.lampGlow.frustumCulled=!1,this.scene.add(this.lampGlow),this.lampTimer=0}updateStreetLights(e){let t=this.vehicle,n=this.night;if(this.lampGlow.material.opacity=n*.95,this.lampTimer-=e,this.lampTimer<=0){this.lampTimer=.25;let i=t.pos.x,s=t.pos.z,a=[];for(let o=0;o<this.lampHeads.length;o++){let l=this.lampHeads[o];if(l.dead)continue;let c=(l.x-i)**2+(l.z-s)**2;c<25600&&a.push([c,o])}a.sort((o,l)=>o[0]-l[0]),a.length=Math.min(a.length,this.lampLights.length),this.lampLights.forEach((o,l)=>{l>=a.length&&(o.userData.fade=0)}),a.forEach(([o,l],c)=>{let h=this.lampHeads[l],u=this.lampLights[c];u.position.set(h.x,h.y,h.z),u.target.position.set(h.x,h.y-8,h.z),u.target.updateMatrixWorld(),u.userData.fade=Math.min(1,Math.max(0,(140-Math.sqrt(o))/40))})}for(let i of this.lampLights)i.intensity=n*60*(i.userData.fade??0)}updateCarLights(){let e=this.vehicle,t=e.rig;if(!t)return;let n=e.headlights;for(let i of t.refs.headlightMats)i.emissiveIntensity=n?3.2:.45;for(let i of t.spots)i.intensity=n?70:0;t.refs.brake.emissiveIntensity=e.braking&&this.state==="play"?5:n?1.4:.25,t.underglow.visible&&(t.underglow.material.opacity=.45+this.night*.5)}},bh=new $f;window.__game=bh;bh.start().catch(r=>{console.error(r),bh.loader?bh.loader.error("Something went wrong while loading: "+r.message):document.getElementById("load-text").textContent="Error: "+r.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
