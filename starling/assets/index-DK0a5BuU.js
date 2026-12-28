(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const Il="187",va={ROTATE:0,DOLLY:1,PAN:2},ma={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fh=0,Mc=1,ph=2,nr=1,mh=2,Va=3,qi=0,Yt=1,un=2,Jt=0,xa=1,Rn=2,Sc=3,bc=4,Ol=5,qn=100,gh=101,vh=102,xh=103,_h=104,Wa=200,Co=201,Mh=202,Sh=203,Gu=204,gr=205,Po=206,bh=207,Lo=208,yh=209,wh=210,Eh=211,Th=212,Ah=213,Rh=214,Do=0,No=1,Uo=2,ns=3,Io=4,Oo=5,Fo=6,Bo=7,Hu=0,Ch=1,Ph=2,hi=0,Fl=1,Bl=2,zl=3,kl=4,Gl=5,Hl=6,Vl=7,Vu=300,Sa=301,is=302,Ur=303,Ir=304,gi=1e3,Kn=1001,zo=1002,wt=1003,Lh=1004,xs=1005,qt=1006,Or=1007,ui=1008,an=1009,Wu=1010,Xu=1011,as=1012,Wl=1013,Zn=1014,jn=1015,bt=1016,Xl=1017,ql=1018,Yi=1020,qu=35902,Yu=35899,Ku=1021,ju=1022,On=1023,Ei=1026,di=1027,Zu=1028,Yl=1029,Ti=1030,Kl=1031,jl=1033,ir=33776,ar=33777,sr=33778,rr=33779,ko=35840,Go=35841,Ho=35842,Vo=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Ko=37489,vr=37490,jo=37491,Zo=37808,Jo=37809,Qo=37810,$o=37811,el=37812,tl=37813,nl=37814,il=37815,al=37816,sl=37817,rl=37818,ol=37819,ll=37820,cl=37821,ul=36492,dl=36494,hl=36495,fl=36283,pl=36284,xr=36285,ml=36286,Dh=3200,gl=0,Nh=1,ci="",_n="srgb",_r="srgb-linear",Mr="linear",ft="srgb",Fr=7680,Uh=519,Ih=512,Oh=513,Fh=514,Ju=515,Bh=516,zh=517,Qu=518,$u=519,kh=35044,yc="300 es",Fn=2e3,ss=2001;function Gh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hh(){const n=Sr("canvas");return n.style.display="block",n}const wc={};function Ec(...n){const e="THREE."+n.shift();console.log(e,...n)}function ed(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=ed(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ct(...n){n=ed(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function or(...n){const e=n.join(" ");e in wc||(wc[e]=!0,Ve(...n))}function Vh(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Wh={[Do]:Do,[Uo]:Fo,[Io]:Io,[ns]:Oo,[No]:No,[Fo]:Uo,[Bo]:Bo,[Oo]:ns};class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Ka=Math.PI/180,rs=180/Math.PI;function wa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Zl(n,e){return(n%e+e)%e}function Xh(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function qh(n,e,t){return n!==e?(t-n)/(e-n):0}function ja(n,e,t){return(1-t)*n+t*e}function Yh(n,e,t,i){return ja(n,e,1-Math.exp(-t*i))}function Kh(n,e=1){return e-Math.abs(Zl(n,e*2)-e)}function jh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qh(n,e){return n+Math.random()*(e-n)}function $h(n){return n*(.5-Math.random())}function ef(n){n!==void 0&&(Tc=n);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tf(n){return n*Ka}function nf(n){return n*rs}function af(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function td(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rf(n,e,t,i,a){const s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+i)/2),d=r((e+i)/2),h=s((e-i)/2),u=r((e-i)/2),p=s((i-e)/2),g=r((i-e)/2);switch(a){case"XYX":n.set(o*d,c*h,c*u,o*l);break;case"YZY":n.set(c*u,o*d,c*h,o*l);break;case"ZXZ":n.set(c*h,c*u,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*d,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Jl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nd(n,e){if(e.constructor===Float32Array)return n;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function id(n,e){if(e.constructor===Float32Array)return n;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const St={DEG2RAD:Ka,RAD2DEG:rs,generateUUID:wa,clamp:$e,euclideanModulo:Zl,mapLinear:Xh,inverseLerp:qh,lerp:ja,damp:Yh,pingpong:Kh,smoothstep:jh,smootherstep:Zh,randInt:Jh,randFloat:Qh,randFloatSpread:$h,seededRandom:ef,degToRad:tf,radToDeg:nf,isPowerOfTwo:af,ceilPowerOfTwo:sf,floorPowerOfTwo:td,setQuaternionFromProperEuler:rf,normalize:id,denormalize:nd},mc=class mc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mc.prototype.isVector2=!0;let Ne=mc;class Jn{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let c=i[a+0],l=i[a+1],d=i[a+2],h=i[a+3],u=s[r+0],p=s[r+1],g=s[r+2],v=s[r+3];if(h!==v||c!==u||l!==p||d!==g){let m=c*u+l*p+d*g+h*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let f=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w,c=c*f+u*o,l=l*f+p*o,d=d*f+g*o,h=h*f+v*o}else{c=c*f+u*o,l=l*f+p*o,d=d*f+g*o,h=h*f+v*o;const M=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=M,l*=M,d*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,s,r){const o=i[a],c=i[a+1],l=i[a+2],d=i[a+3],h=s[r],u=s[r+1],p=s[r+2],g=s[r+3];return e[t]=o*g+d*h+c*p-l*u,e[t+1]=c*g+d*u+l*h-o*p,e[t+2]=l*g+d*p+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(a/2),h=o(s/2),u=c(i/2),p=c(a/2),g=c(s/2);switch(r){case"XYZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"YZX":this._x=u*d*h+l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h-u*p*g;break;case"XZY":this._x=u*d*h-l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h+u*p*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(r-a)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-l)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(r-a)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+r*o+a*l-s*c,this._y=a*d+r*c+s*o-i*l,this._z=s*d+r*l+i*c-a*o,this._w=r*d-i*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const gc=class gc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ac.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*i),d=2*(o*t-s*a),h=2*(s*i-r*t);return this.x=t+c*l+r*h-o*d,this.y=i+c*d+o*l-s*h,this.z=a+c*h+s*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-i*c,this.z=i*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gc.prototype.isVector3=!0;let U=gc;const Br=new U,Ac=new Jn,vc=class vc{constructor(e,t,i,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,l)}set(e,t,i,a,s,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=a,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],v=a[0],m=a[3],f=a[6],M=a[1],w=a[4],_=a[7],C=a[2],R=a[5],x=a[8];return s[0]=r*v+o*M+c*C,s[3]=r*m+o*w+c*R,s[6]=r*f+o*_+c*x,s[1]=l*v+d*M+h*C,s[4]=l*m+d*w+h*R,s[7]=l*f+d*_+h*x,s[2]=u*v+p*M+g*C,s[5]=u*m+p*w+g*R,s[8]=u*f+p*_+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-i*s*d+i*o*c+a*s*l-a*r*c}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,u=o*c-d*s,p=l*s-r*c,g=t*h+i*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(a*l-d*i)*v,e[2]=(o*i-a*r)*v,e[3]=u*v,e[4]=(d*t-a*c)*v,e[5]=(a*s-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(r*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zr.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;let Ge=vc;const zr=new Ge,Rc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const n={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ft&&(a.r=fi(a.r),a.g=fi(a.g),a.b=fi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ft&&(a.r=_a(a.r),a.g=_a(a.g),a.b=_a(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?Mr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_r]:{primaries:e,whitePoint:i,transfer:Mr,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const et=of();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qi;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qi===void 0&&(Qi=Sr("canvas")),Qi.width=e.width,Qi.height=e.height;const a=Qi.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Qi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=fi(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fi(t[i]/255)*255):t[i]=fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class Ql{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(kr(a[r].image)):s.push(kr(a[r]))}else s=kr(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function kr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let uf=0;const Gr=new U;class Ht extends Ci{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,i=Kn,a=Kn,s=qt,r=ui,o=On,c=an,l=Ht.DEFAULT_ANISOTROPY,d=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=wa(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gr).x}get height(){return this.source.getSize(Gr).y}get depth(){return this.source.getSize(Gr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Vu;Ht.DEFAULT_ANISOTROPY=1;const xc=class xc{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,_=(p+1)/2,C=(f+1)/2,R=(d+u)/4,x=(h+v)/4,T=(g+m)/4;return w>_&&w>C?w<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(w),a=R/i,s=x/i):_>C?_<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(_),i=R/a,s=T/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=x/s,a=T/s),this.set(i,a,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xc.prototype.isVector4=!0;let rt=xc;class df extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Ht({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ql(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Et extends df{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ad extends Ht{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=wt,this.minFilter=wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends Ht{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=wt,this.minFilter=wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Tr=class Tr{constructor(e,t,i,a,s,r,o,c,l,d,h,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,l,d,h,u,p,g,v,m)}set(e,t,i,a,s,r,o,c,l,d,h,u,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/$i.setFromMatrixColumn(e,0).length(),s=1/$i.setFromMatrixColumn(e,1).length(),r=1/$i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(a),l=Math.sin(a),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=r*d,p=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+p*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*d,p=c*h,g=l*d,v=l*h;t[0]=u+v*o,t[4]=g*o-p,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=p*o-g,t[6]=v+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*d,p=c*h,g=l*d,v=l*h;t[0]=u-v*o,t[4]=-r*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=r*d,t[9]=v-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*d,p=r*h,g=o*d,v=o*h;t[0]=c*d,t[4]=g*l-p,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,p=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+p,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=r*c,p=r*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=r*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,ff)}lookAt(e,t,i){const a=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),_i.crossVectors(i,mn),_i.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),_i.crossVectors(i,mn)),_i.normalize(),_s.crossVectors(mn,_i),a[0]=_i.x,a[4]=_s.x,a[8]=mn.x,a[1]=_i.y,a[5]=_s.y,a[9]=mn.y,a[2]=_i.z,a[6]=_s.z,a[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],M=i[3],w=i[7],_=i[11],C=i[15],R=a[0],x=a[4],T=a[8],N=a[12],D=a[1],F=a[5],k=a[9],q=a[13],P=a[2],V=a[6],H=a[10],Y=a[14],te=a[3],K=a[7],ee=a[11],ce=a[15];return s[0]=r*R+o*D+c*P+l*te,s[4]=r*x+o*F+c*V+l*K,s[8]=r*T+o*k+c*H+l*ee,s[12]=r*N+o*q+c*Y+l*ce,s[1]=d*R+h*D+u*P+p*te,s[5]=d*x+h*F+u*V+p*K,s[9]=d*T+h*k+u*H+p*ee,s[13]=d*N+h*q+u*Y+p*ce,s[2]=g*R+v*D+m*P+f*te,s[6]=g*x+v*F+m*V+f*K,s[10]=g*T+v*k+m*H+f*ee,s[14]=g*N+v*q+m*Y+f*ce,s[3]=M*R+w*D+_*P+C*te,s[7]=M*x+w*F+_*V+C*K,s[11]=M*T+w*k+_*H+C*ee,s[15]=M*N+w*q+_*Y+C*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15],M=c*p-l*u,w=o*p-l*h,_=o*u-c*h,C=r*p-l*d,R=r*u-c*d,x=r*h-o*d;return t*(v*M-m*w+f*_)-i*(g*M-m*C+f*R)+a*(g*w-v*C+f*x)-s*(g*_-v*R+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(r*d-o*l)-i*(s*d-o*c)+a*(s*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],M=t*o-i*r,w=t*c-a*r,_=t*l-s*r,C=i*c-a*o,R=i*l-s*o,x=a*l-s*c,T=d*v-h*g,N=d*m-u*g,D=d*f-p*g,F=h*m-u*v,k=h*f-p*v,q=u*f-p*m,P=M*q-w*k+_*F+C*D-R*N+x*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(o*q-c*k+l*F)*V,e[1]=(a*k-i*q-s*F)*V,e[2]=(v*x-m*R+f*C)*V,e[3]=(u*R-h*x-p*C)*V,e[4]=(c*D-r*q-l*N)*V,e[5]=(t*q-a*D+s*N)*V,e[6]=(m*_-g*x-f*w)*V,e[7]=(d*x-u*_+p*w)*V,e[8]=(r*k-o*D+l*T)*V,e[9]=(i*D-t*k-s*T)*V,e[10]=(g*R-v*_+f*M)*V,e[11]=(h*_-d*R-p*M)*V,e[12]=(o*N-r*F-c*T)*V,e[13]=(t*F-i*N+a*T)*V,e[14]=(v*w-g*C-m*M)*V,e[15]=(d*C-h*w+u*M)*V,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,c=e.z,l=s*r,d=s*o;return this.set(l*r+i,l*o-a*c,l*c+a*o,0,l*o+a*c,d*o+i,d*c-a*r,0,l*c-a*o,d*c+a*r,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,d=r+r,h=o+o,u=s*l,p=s*d,g=s*h,v=r*d,m=r*h,f=o*h,M=c*l,w=c*d,_=c*h,C=i.x,R=i.y,x=i.z;return a[0]=(1-(v+f))*C,a[1]=(p+_)*C,a[2]=(g-w)*C,a[3]=0,a[4]=(p-_)*R,a[5]=(1-(u+f))*R,a[6]=(m+M)*R,a[7]=0,a[8]=(g+w)*x,a[9]=(m-M)*x,a[10]=(1-(u+v))*x,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=$i.set(a[0],a[1],a[2]).length();const o=$i.set(a[4],a[5],a[6]).length(),c=$i.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Ln.copy(this);const l=1/r,d=1/o,h=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=d,Ln.elements[5]*=d,Ln.elements[6]*=d,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,t.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,a,s,r,o=Fn,c=!1){const l=this.elements,d=2*s/(t-e),h=2*s/(i-a),u=(t+e)/(t-e),p=(i+a)/(i-a);let g,v;if(c)g=s/(r-s),v=r*s/(r-s);else if(o===Fn)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===ss)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=Fn,c=!1){const l=this.elements,d=2/(t-e),h=2/(i-a),u=-(t+e)/(t-e),p=-(i+a)/(i-a);let g,v;if(c)g=1/(r-s),v=r/(r-s);else if(o===Fn)g=-2/(r-s),v=-(r+s)/(r-s);else if(o===ss)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tr.prototype.isMatrix4=!0;let dt=Tr;const $i=new U,Ln=new dt,hf=new U(0,0,0),ff=new U(1,1,1),_i=new U,_s=new U,mn=new U,Pc=new dt,Lc=new Jn;class Ai{constructor(e=0,t=0,i=0,a=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],d=a[9],h=a[2],u=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class rd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pf=0;const Dc=new U,ea=new Jn,$n=new dt,Ms=new U,Na=new U,mf=new U,gf=new Jn,Nc=new U(1,0,0),Uc=new U(0,1,0),Ic=new U(0,0,1),Oc={type:"added"},vf={type:"removed"},ta={type:"childadded",child:null},Hr={type:"childremoved",child:null};class on extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new U,t=new Ai,i=new Jn,a=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ge}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Na,Ms,this.up):$n.lookAt(Ms,Na,this.up),this.quaternion.setFromRotationMatrix($n),a&&($n.extractRotation(a.matrixWorld),ea.setFromRotationMatrix($n),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oc),ta.child=e,this.dispatchEvent(ta),ta.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oc),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new U(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xf={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Wr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=et.workingColorSpace){if(e=Zl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Wr(r,s,e+1/3),this.g=Wr(r,s,e),this.b=Wr(r,s,e-1/3)}return et.colorSpaceToWorking(this,a),this}setStyle(e,t=_n){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return et.workingToColorSpace(Zt.copy(this),e),Math.round($e(Zt.r*255,0,255))*65536+Math.round($e(Zt.g*255,0,255))*256+Math.round($e(Zt.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Zt.copy(this),t);const i=Zt.r,a=Zt.g,s=Zt.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case i:c=(a-s)/h+(a<s?6:0);break;case a:c=(s-i)/h+2;break;case s:c=(i-a)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=_n){et.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,a=Zt.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ss);const i=ja(Mi.h,Ss.h,t),a=ja(Mi.s,Ss.s,t),s=ja(Mi.l,Ss.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new Ze;Ze.NAMES=od;class $l extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Dn=new U,ei=new U,Xr=new U,ti=new U,na=new U,ia=new U,Fc=new U,qr=new U,Yr=new U,Kr=new U,jr=new rt,Zr=new rt,Jr=new rt;class In{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Dn.subVectors(e,t),a.cross(Dn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){Dn.subVectors(a,t),ei.subVectors(i,t),Xr.subVectors(e,t);const r=Dn.dot(Dn),o=Dn.dot(ei),c=Dn.dot(Xr),l=ei.dot(ei),d=ei.dot(Xr),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(l*c-o*d)*u,g=(r*d-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,a,s,r,o,c){return this.getBarycoord(e,t,i,a,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ti.x),c.addScaledVector(r,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,i,a,s,r){return jr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),jr.fromBufferAttribute(e,t),Zr.fromBufferAttribute(e,i),Jr.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(jr,s.x),r.addScaledVector(Zr,s.y),r.addScaledVector(Jr,s.z),r}static isFrontFacing(e,t,i,a){return Dn.subVectors(i,t),ei.subVectors(e,t),Dn.cross(ei).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return In.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,o;na.subVectors(a,i),ia.subVectors(s,i),qr.subVectors(e,i);const c=na.dot(qr),l=ia.dot(qr);if(c<=0&&l<=0)return t.copy(i);Yr.subVectors(e,a);const d=na.dot(Yr),h=ia.dot(Yr);if(d>=0&&h<=d)return t.copy(a);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return r=c/(c-d),t.copy(i).addScaledVector(na,r);Kr.subVectors(e,s);const p=na.dot(Kr),g=ia.dot(Kr);if(g>=0&&p<=g)return t.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ia,o);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Fc.subVectors(s,a),o=(h-d)/(h-d+(p-g)),t.copy(a).addScaledVector(Fc,o);const f=1/(m+v+u);return r=v*f,o=u*f,t.copy(i).addScaledVector(na,r).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class us{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Nn):Nn.fromBufferAttribute(s,r),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bs.copy(i.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),ys.subVectors(this.max,Ua),aa.subVectors(e.a,Ua),sa.subVectors(e.b,Ua),ra.subVectors(e.c,Ua),Si.subVectors(sa,aa),bi.subVectors(ra,sa),Bi.subVectors(aa,ra);let t=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Bi.z,Bi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Bi.z,0,-Bi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Bi.y,Bi.x,0];return!Qr(t,aa,sa,ra,ys)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,aa,sa,ra,ys))?!1:(ws.crossVectors(Si,bi),t=[ws.x,ws.y,ws.z],Qr(t,aa,sa,ra,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,bs=new us,aa=new U,sa=new U,ra=new U,Si=new U,bi=new U,Bi=new U,Ua=new U,ys=new U,ws=new U,zi=new U;function Qr(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){zi.fromArray(n,s);const o=a.x*Math.abs(zi.x)+a.y*Math.abs(zi.y)+a.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),d=i.dot(zi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Rt=new U,Es=new Ne;let _f=0;class Nt extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kh,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):id(e,this.array)}}class ld extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cd extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Mf=new us,Ia=new U,$r=new U;class Ar{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Mf.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const t=Ia.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Ia,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add($r)),this.expandByPoint(Ia.copy(e.center).sub($r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sf=0;const En=new dt,eo=new on,oa=new U,gn=new us,Oa=new us,Gt=new U;class Ot extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?cd:ld)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(gn.min,Oa.min),gn.expandByPoint(Gt),Gt.addVectors(gn.max,Oa.max),gn.expandByPoint(Gt)):(gn.expandByPoint(Oa.min),gn.expandByPoint(Oa.max))}gn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Gt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Gt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Gt.fromBufferAttribute(o,l),c&&(oa.fromBufferAttribute(e,l),Gt.add(oa)),a=Math.max(a,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,c[N]=new U;const d=new U,h=new U,u=new U,p=new Ne,g=new Ne,v=new Ne,m=new U,f=new U;function M(N,D,F){l[N]=l[D]=l[F]=1,d.fromBufferAttribute(i,N),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,F),p.fromBufferAttribute(s,N),g.fromBufferAttribute(s,D),v.fromBufferAttribute(s,F),h.sub(d),u.sub(d),g.sub(p),v.sub(p);const k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(k),f.copy(u).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(k),o[N].add(m),o[D].add(m),o[F].add(m),c[N].add(f),c[D].add(f),c[F].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,D=w.length;N<D;++N){const F=w[N],k=F.start,q=F.count;for(let P=k,V=k+q;P<V;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const _=new U,C=new U,R=new U,x=new U;function T(N){R.fromBufferAttribute(a,N),x.copy(R);const D=o[N];_.copy(D),_.sub(R.multiplyScalar(R.dot(D))).normalize(),C.crossVectors(x,D);const k=C.dot(c[N])<0?-1:1;r.setXYZW(N,_.x,_.y,_.z,k)}for(let N=0,D=i.count;N<D;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const a=new U,s=new U,r=new U,o=new U,c=new U,l=new U,d=new U,h=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),d.subVectors(r,s),h.subVectors(a,s),d.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,s),h.subVectors(a,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let f=0;f<d;f++)u[g++]=l[p++]}return new Nt(u,d,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(a[c]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const l in a){const d=a[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const to=new U,bf=new U,yf=new Ge;class li{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=to.subVectors(i,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(to),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yf.getNormalMatrix(e),a=this.coplanarPoint(to).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wf=0;class Ea extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=xa,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=gr,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ii=new U,no=new U,Ts=new U,As=new U;class ec{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){no.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),As.copy(this.origin).sub(no);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Ts),o=As.dot(this.direction),c=-As.dot(Ts),l=As.lengthSq(),d=Math.abs(1-r*r);let h,u,p,g;if(d>0)if(h=r*c-o,u=r*o-c,g=s*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,p=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=s,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(no).addScaledVector(Ts,u),p}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const i=ii.dot(this.direction),a=ii.dot(ii)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,a=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,a=(e.min.x-u.x)*l),d>=0?(s=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>a)||((o>i||i!==i)&&(i=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,a,s){const r=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-r.x,u=e.y-r.y,p=e.z-r.z,g=t.x-r.x,v=t.y-r.y,m=t.z-r.z,f=i.x-r.x,M=i.y-r.y,w=i.z-r.z,_=Math.abs(c),C=Math.abs(l),R=Math.abs(d);let x,T,N,D,F,k,q,P,V,H,Y,te;if(_>=C&&_>=R?(N=c,k=h,V=g,te=f,c>=0?(x=l,T=d,D=u,F=p,q=v,P=m,H=M,Y=w):(x=d,T=l,D=p,F=u,q=m,P=v,H=w,Y=M)):C>=R?(N=l,k=u,V=v,te=M,l>=0?(x=d,T=c,D=p,F=h,q=m,P=g,H=w,Y=f):(x=c,T=d,D=h,F=p,q=g,P=m,H=f,Y=w)):(N=d,k=p,V=m,te=w,d>=0?(x=c,T=l,D=h,F=u,q=g,P=v,H=f,Y=M):(x=l,T=c,D=u,F=h,q=v,P=g,H=M,Y=f)),N===0)return null;const K=x/N,ee=T/N,ce=1/N,he=D-K*k,Me=F-ee*k,ne=q-K*V,fe=P-ee*V,Pe=H-K*te,Ee=Y-ee*te,be=Pe*fe-Ee*ne,Be=he*Ee-Me*Pe,nt=ne*Me-fe*he;if(a){if(be<0||Be<0||nt<0)return null}else if((be<0||Be<0||nt<0)&&(be>0||Be>0||nt>0))return null;const ze=be+Be+nt;if(ze===0)return null;const Qe=ce*(be*k+Be*V+nt*te);return(ze>0?Qe<0:Qe>0)?null:this.at(Qe/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tc extends Ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bc=new dt,ki=new ec,Rs=new Ar,zc=new U,Cs=new U,Ps=new U,Ls=new U,io=new U,Ds=new U,kc=new U,Ns=new U;class vt extends on{constructor(e=new Ot,t=new tc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){Ds.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(io.fromBufferAttribute(h,e),r?Ds.addScaledVector(io,d):Ds.addScaledVector(io.sub(t),d))}t.add(Ds)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(Rs.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Rs,zc)===null||ki.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Bc),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,C=w;_<C;_+=3){const R=o.getX(_),x=o.getX(_+1),T=o.getX(_+2);a=Us(this,f,e,i,l,d,h,R,x,T),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);a=Us(this,r,e,i,l,d,h,M,w,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,C=w;_<C;_+=3){const R=_,x=_+1,T=_+2;a=Us(this,f,e,i,l,d,h,R,x,T),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=m,w=m+1,_=m+2;a=Us(this,r,e,i,l,d,h,M,w,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Ef(n,e,t,i,a,s,r,o){let c;if(e.side===Yt?c=i.intersectTriangle(r,s,a,!0,o):c=i.intersectTriangle(a,s,r,e.side===qi,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:n}}function Us(n,e,t,i,a,s,r,o,c,l){n.getVertexPosition(o,Cs),n.getVertexPosition(c,Ps),n.getVertexPosition(l,Ls);const d=Ef(n,e,t,i,Cs,Ps,Ls,kc);if(d){const h=new U;In.getBarycoord(kc,Cs,Ps,Ls,h),a&&(d.uv=In.getInterpolatedAttribute(a,o,c,l,h,new Ne)),s&&(d.uv1=In.getInterpolatedAttribute(s,o,c,l,h,new Ne)),r&&(d.normal=In.getInterpolatedAttribute(r,o,c,l,h,new U),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new U,materialIndex:0};In.getNormal(Cs,Ps,Ls,u.normal),d.face=u,d.barycoord=h}return d}class ds extends Ht{constructor(e=null,t=1,i=1,a,s,r,o,c,l=wt,d=wt,h,u){super(null,r,o,c,l,d,a,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gi=new Ar,Tf=new Ne(.5,.5),Is=new U;class os{constructor(e=new li,t=new li,i=new li,a=new li,s=new li,r=new li){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],u=s[6],p=s[7],g=s[8],v=s[9],m=s[10],f=s[11],M=s[12],w=s[13],_=s[14],C=s[15];if(a[0].setComponents(l-r,p-d,f-g,C-M).normalize(),a[1].setComponents(l+r,p+d,f+g,C+M).normalize(),a[2].setComponents(l+o,p+h,f+v,C+w).normalize(),a[3].setComponents(l-o,p-h,f-v,C-w).normalize(),i)a[4].setComponents(c,u,m,_).normalize(),a[5].setComponents(l-c,p-u,f-m,C-_).normalize();else if(a[4].setComponents(l-c,p-u,f-m,C-_).normalize(),t===Fn)a[5].setComponents(l+c,p+u,f+m,C+_).normalize();else if(t===ss)a[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);const t=Tf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Is.x=a.normal.x>0?e.max.x:e.min.x,Is.y=a.normal.y>0?e.max.y:e.min.y,Is.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gc=new dt;class nc{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];Gc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new os),i[a].setFromProjectionMatrix(Gc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new os),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new nc().copy(this)}}class Af extends Ea{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hc=new dt,vl=new ec,Os=new Ar,Fs=new U;class hs extends on{constructor(e=new Ot,t=new Af){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(a),Os.radius+=s,e.ray.intersectsSphere(Os)===!1)return;Hc.copy(a).invert(),vl.copy(e.ray).applyMatrix4(Hc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=u,v=p;g<v;g++){const m=l.getX(g);Fs.fromBufferAttribute(h,m),Vc(Fs,m,c,a,e,t,this)}}else{const u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=u,v=p;g<v;g++)Fs.fromBufferAttribute(h,g),Vc(Fs,g,c,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Vc(n,e,t,i,a,s,r){const o=vl.distanceSqToPoint(n);if(o<t){const c=new U;vl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class ud extends Ht{constructor(e=[],t=Sa,i,a,s,r,o,c,l,d){super(e,t,i,a,s,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ki extends Ht{constructor(e,t,i=Zn,a,s,r,o=wt,c=wt,l,d=Ei,h=1){if(d!==Ei&&d!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,a,s,r,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class dd extends Ki{constructor(e,t=Zn,i=Sa,a,s,r=wt,o=wt,c,l=Ei){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,a,s,r,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hd extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fs extends Ot{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,a,r,2),g("x","z","y",1,-1,e,i,-t,a,r,3),g("x","y","z",1,-1,e,t,i,a,s,4),g("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(h,2));function g(v,m,f,M,w,_,C,R,x,T,N){const D=_/x,F=C/T,k=_/2,q=C/2,P=R/2,V=x+1,H=T+1;let Y=0,te=0;const K=new U;for(let ee=0;ee<H;ee++){const ce=ee*F-q;for(let he=0;he<V;he++){const Me=he*D-k;K[v]=Me*M,K[m]=ce*w,K[f]=P,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[f]=R>0?1:-1,d.push(K.x,K.y,K.z),h.push(he/x),h.push(1-ee/T),Y+=1}}for(let ee=0;ee<T;ee++)for(let ce=0;ce<x;ce++){const he=u+ce+V*ee,Me=u+ce+V*(ee+1),ne=u+(ce+1)+V*(ee+1),fe=u+(ce+1)+V*ee;c.push(he,Me,fe),c.push(Me,ne,fe),te+=6}o.addGroup(p,te,N),p+=te,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ic extends Ot{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);const s=[],r=[],o=[],c=[],l=new U,d=new Ne;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const p=i+h/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(r[u]/e+1)/2,d.y=(r[u+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zi extends Ot{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(i),c=Math.floor(a),l=o+1,d=c+1,h=e/o,u=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<d;f++){const M=f*u-r;for(let w=0;w<l;w++){const _=w*h-s;g.push(_,-M,0),v.push(0,0,1),m.push(w/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){const w=M+l*f,_=M+l*(f+1),C=M+1+l*(f+1),R=M+1+l*f;p.push(w,_,R),p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rr extends Ot{constructor(e=.5,t=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],c=[],l=[],d=[];let h=e;const u=(t-e)/a,p=new U,g=new Ne;for(let v=0;v<=a;v++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=h*Math.cos(f),p.y=h*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<a;v++){const m=v*(i+1);for(let f=0;f<i;f++){const M=f+m,w=M,_=M+i+1,C=M+i+2,R=M+1;o.push(w,_,R),o.push(_,C,R)}}this.setIndex(o),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kn extends Ot{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new U,u=new U,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const M=[],w=f/i,_=r+w*o,C=e*Math.cos(_),R=Math.sqrt(e*e-C*C);let x=0;f===0&&r===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const N=T/t,D=a+N*s;h.x=-R*Math.cos(D),h.y=C,h.z=R*Math.sin(D),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(N+x,1-w),M.push(l++)}d.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){const w=d[f][M+1],_=d[f][M],C=d[f+1][M],R=d[f+1][M+1];(f!==0||r>0)&&p.push(w,_,R),(f!==i-1||c<Math.PI)&&p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ba(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];if(Wc(a))a.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(Wc(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function nn(n){const e={};for(let t=0;t<n.length;t++){const i=ba(n[t]);for(const a in i)e[a]=i[a]}return e}function Wc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Sn={clone:ba,merge:nn};var Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends Ea{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ba(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(a.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(a.value);break;case"v3":this.uniforms[i].value=new U().fromArray(a.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(a.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class pd extends Ke{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lf extends Ea{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Df extends Ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nf extends Ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uf extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const ao=new dt,Xc=new U,qc=new U;class If{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ao,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,l=a?a.y/s.y:0;e.coordinateSystem===ss||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bs=new U,zs=new Jn,Gn=new U;class md extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bs,zs,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,zs,Gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bs,zs,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bs,zs,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yi=new U,Yc=new Ne,Kc=new Ne;class An extends md{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Kc),t.subVectors(Kc,Yc)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*i/l,a*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Of extends If{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}}class Ff extends Uf{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class gd extends md{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const la=-90,ca=1;class br extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new An(la,ca,e,t);a.layers=this.layers,this.add(a);const s=new An(la,ca,e,t);s.layers=this.layers,this.add(s);const r=new An(la,ca,e,t);r.layers=this.layers,this.add(r);const o=new An(la,ca,e,t);o.layers=this.layers,this.add(o);const c=new An(la,ca,e,t);c.layers=this.layers,this.add(c);const l=new An(la,ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,c]=t;for(const l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bf extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class vd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function zf(){this._document.hidden===!1&&this.reset()}class jc{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kf extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Zc(n,e,t,i){const a=Gf(i);switch(t){case Ku:return n*e;case Zu:return n*e/a.components*a.byteLength;case Yl:return n*e/a.components*a.byteLength;case Ti:return n*e*2/a.components*a.byteLength;case Kl:return n*e*2/a.components*a.byteLength;case ju:return n*e*3/a.components*a.byteLength;case On:return n*e*4/a.components*a.byteLength;case jl:return n*e*4/a.components*a.byteLength;case ir:case ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:case Vo:return Math.max(n,16)*Math.max(e,8)/4;case ko:case Ho:return Math.max(n,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case vr:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case dl:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xr:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(n){switch(n){case an:case Wu:return{byteLength:1,components:1};case as:case Xu:case bt:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Zn:case Wl:case jn:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function xd(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hf(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:r}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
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
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:Yf,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Zf,batching_pars_vertex:Jf,batching_vertex:Qf,begin_vertex:$f,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:ap,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:up,color_vertex:dp,common:hp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:vp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Ep,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Ip,lights_toon_pars_fragment:Op,lights_phong_fragment:Fp,lights_phong_pars_fragment:Bp,lights_physical_fragment:zp,lights_physical_pars_fragment:kp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Vp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Kp,map_fragment:jp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:e0,morphinstance_vertex:t0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:a0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:u0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:v0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:M0,dithering_pars_fragment:S0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:N0,tonemapping_fragment:U0,tonemapping_pars_fragment:I0,transmission_fragment:O0,transmission_pars_fragment:F0,uv_pars_fragment:B0,uv_pars_vertex:z0,uv_vertex:k0,worldpos_vertex:G0,background_vert:H0,background_frag:V0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:q0,cube_frag:Y0,depth_vert:K0,depth_frag:j0,distance_vert:Z0,distance_frag:J0,equirect_vert:Q0,equirect_frag:$0,linedashed_vert:em,linedashed_frag:tm,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:am,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:um,meshphong_frag:dm,meshphysical_vert:hm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:vm,shadow_vert:xm,shadow_frag:_m,sprite_vert:Mm,sprite_frag:Sm},Le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Xn={basic:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:nn([Le.points,Le.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:nn([Le.common,Le.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:nn([Le.sprite,Le.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:nn([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:nn([Le.lights,Le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Xn.physical={uniforms:nn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ks={r:0,b:0,g:0},bm=new dt,_d=new Ge;_d.set(-1,0,0,0,1,0,0,0,1);function ym(n,e,t,i,a,s){const r=new Ze(0);let o=a===!0?0:1,c,l,d=null,h=0,u=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const _=M.backgroundBlurriness>0;w=e.get(w,_)}return w}function g(M){let w=!1;const _=p(M);_===null?m(r,o):_&&_.isColor&&(m(_,1),w=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,w){const _=p(w);_&&_.isCubeTexture?(l===void 0&&(l=new vt(new fs(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ba(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=et.getTransfer(_.colorSpace)!==ft,(d!==_||h!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new vt(new Zi(2,2),new Ke({name:"BackgroundMaterial",uniforms:ba(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=et.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,w){M.getRGB(ks,fd(n)),t.buffers.color.setClear(ks.r,ks.g,ks.b,w,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,w=1){r.set(M),o=w,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:g,addToRenderList:v,dispose:f}}function wm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(F,k,q,P,V){let H=!1;const Y=h(F,P,q,k);s!==Y&&(s=Y,l(s.object)),H=p(F,P,q,V),H&&g(F,P,q,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(F,k,q,P),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function d(F){return n.deleteVertexArray(F)}function h(F,k,q,P){const V=P.wireframe===!0;let H=i[k.id];H===void 0&&(H={},i[k.id]=H);const Y=F.isInstancedMesh===!0?F.id:0;let te=H[Y];te===void 0&&(te={},H[Y]=te);let K=te[q.id];K===void 0&&(K={},te[q.id]=K);let ee=K[V];return ee===void 0&&(ee=u(c()),K[V]=ee),ee}function u(F){const k=[],q=[],P=[];for(let V=0;V<t;V++)k[V]=0,q[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:P,object:F,attributes:{},index:null}}function p(F,k,q,P){const V=s.attributes,H=k.attributes;let Y=0;const te=q.getAttributes();for(const K in te)if(te[K].location>=0){const ce=V[K];let he=H[K];if(he===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(he=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(he=F.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;Y++}return s.attributesNum!==Y||s.index!==P}function g(F,k,q,P){const V={},H=k.attributes;let Y=0;const te=q.getAttributes();for(const K in te)if(te[K].location>=0){let ce=H[K];ce===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor));const he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),V[K]=he,Y++}s.attributes=V,s.attributesNum=Y,s.index=P}function v(){const F=s.newAttributes;for(let k=0,q=F.length;k<q;k++)F[k]=0}function m(F){f(F,0)}function f(F,k){const q=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;q[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),V[F]!==k&&(n.vertexAttribDivisor(F,k),V[F]=k)}function M(){const F=s.newAttributes,k=s.enabledAttributes;for(let q=0,P=k.length;q<P;q++)k[q]!==F[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function w(F,k,q,P,V,H,Y){Y===!0?n.vertexAttribIPointer(F,k,q,V,H):n.vertexAttribPointer(F,k,q,P,V,H)}function _(F,k,q,P){v();const V=P.attributes,H=q.getAttributes(),Y=k.defaultAttributeValues;for(const te in H){const K=H[te];if(K.location>=0){let ee=V[te];if(ee===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){const ce=ee.normalized,he=ee.itemSize,Me=e.get(ee);if(Me===void 0)continue;const ne=Me.buffer,fe=Me.type,Pe=Me.bytesPerElement,Ee=fe===n.INT||fe===n.UNSIGNED_INT||ee.gpuType===Wl;if(ee.isInterleavedBufferAttribute){const be=ee.data,Be=be.isInterleavedBuffer===!0?be.stride:be.itemSize,nt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)f(K.location+ze,be.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ze=0;ze<K.locationSize;ze++)w(K.location+ze,he/K.locationSize,fe,ce,Be*Pe,(nt+he/K.locationSize*ze)*Pe,Ee)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)f(K.location+be,ee.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<K.locationSize;be++)m(K.location+be);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let be=0;be<K.locationSize;be++)w(K.location+be,he/K.locationSize,fe,ce,he*Pe,he/K.locationSize*be*Pe,Ee)}}else if(Y!==void 0){const ce=Y[te];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(K.location,ce);break;case 3:n.vertexAttrib3fv(K.location,ce);break;case 4:n.vertexAttrib4fv(K.location,ce);break;default:n.vertexAttrib1fv(K.location,ce)}}}}M()}function C(){N();for(const F in i){const k=i[F];for(const q in k){const P=k[q];for(const V in P){const H=P[V];for(const Y in H)d(H[Y].object),delete H[Y];delete P[V]}}delete i[F]}}function R(F){if(i[F.id]===void 0)return;const k=i[F.id];for(const q in k){const P=k[q];for(const V in P){const H=P[V];for(const Y in H)d(H[Y].object),delete H[Y];delete P[V]}}delete i[F.id]}function x(F){for(const k in i){const q=i[k];for(const P in q){const V=q[P];if(V[F.id]===void 0)continue;const H=V[F.id];for(const Y in H)d(H[Y].object),delete H[Y];delete V[F.id]}}}function T(F){for(const k in i){const q=i[k],P=F.isInstancedMesh===!0?F.id:0,V=q[P];if(V!==void 0){for(const H in V){const Y=V[H];for(const te in Y)d(Y[te].object),delete Y[te];delete V[H]}delete q[P],Object.keys(q).length===0&&delete i[k]}}}function N(){D(),r=!0,s!==a&&(s=a,l(s.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Em(n,e,t){let i;function a(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let p=0;p<d;p++)u+=l[p];t.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Tm(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(x){return!(x!==On&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const T=x===bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==an&&x!==jn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ve("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,maxSamples:C,samples:R}}function Am(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new li,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||a;return a=u,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!a||g===null||g.length===0||s&&!m)s?d(null):l();else{const M=s?0:i,w=M*4;let _=f.clippingState||null;c.value=_,_=d(g,u,w,p);for(let C=0;C!==w;++C)_[C]=t[C];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const f=p+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,_=p;w!==v;++w,_+=4)r.copy(h[w]).applyMatrix4(M,o),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Cr extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new ud(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fs(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:ba(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Jt});s.uniforms.tEquirect.value=t;const r=new vt(a,s),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=qt),new br(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}const Jc=256,Rm=3,Cm=20,Md=256,Sd=16,Pm=3,Lm=new U,Dm=new Ze;class yr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new br(1,10,null),this._boxMesh=new vt(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=Lm}=s,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Dm));const m=new br(i,a,d);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jc,td(e))}_fromTexture(e,t){e.mapping===Sa||e.mapping===is?this._setSize(e.image.length===0?Jc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Qc(e,!1,!1),i=Math.log2(e)-Rm;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Sa||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=Um());const t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Sd);for(let r=0;r<=i;r++){const o=yr.lodToRoughness(r,i);if(r>i-Pm)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Im());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function Qc(n,e,t){return new Cr(n,{minFilter:ui,generateMipmaps:e,type:bt,colorSpace:_r,depthBuffer:t})}function ps(n,e,t){return new Ke({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Yt,blending:Jt,depthTest:!1,depthWrite:!1})}function Nm(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function Um(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function Im(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function $c(){return ps("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(){return ps("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Om(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===Ur||p===Ir)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new Cr(g.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,g=p===Ur||p===Ir,v=p===Sa||p===is;if(g||v){let m=t.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new yr(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return g&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new yr(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===Ur?u.mapping=Sa:p===Ir&&(u.mapping=is),u}function c(u){let p=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function l(u){const p=u.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:h}}function Fm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&or("WebGLRenderer: "+i+" extension not supported."),a}}}function Bm(n,e,t,i){const a={},s=new WeakMap,r=new FinalizationRegistry(g=>delete a[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete a[g.id],r.unregister(g);const v=s.get(g);v&&(e.remove(v),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function d(g){const v=g.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function h(g){const v=g.index,m=g.attributes.position;let f=0;if(m===void 0)return;const M=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?cd:ld,_=new w(Math.ceil(M/3)*6,1),C=_.array;if(v!==null){const x=v.array;f=v.version;for(let T=0,N=0;T<M;T+=3){const D=x[T+0],F=x[T+1],k=x[T+2];C[N++]=D,C[N++]=F,C[N++]=F,C[N++]=k,C[N++]=k,C[N++]=D}}else{f=m.version;for(let x=0,T=0;x<M;x+=3){const N=x+0,D=x+1,F=x+2;C[T++]=N,C[T++]=D,C[T++]=D,C[T++]=F,C[T++]=F,C[T++]=N}}_.version=f;const R=s.get(g);R&&e.remove(R),s.set(g,_)}function u(g){const v=s.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in a){const v=a[g].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:p}}function zm(n,e,t){let i;function a(h){i=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function c(h,u){n.drawElements(i,u,s,h*r),t.update(u,i,1)}function l(h,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,h*r,p),t.update(u,i,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,i,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function km(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Gm(n,e,t){const i=new WeakMap,a=new rt;function s(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let _=o.attributes.position.count*w,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const R=new Float32Array(_*C*4*h),x=new ad(R,_,C,h);x.type=jn,x.needsUpdate=!0;const T=w*4;for(let D=0;D<h;D++){const F=m[D],k=f[D],q=M[D],P=_*C*4*D;for(let V=0;V<F.count;V++){const H=V*T;p===!0&&(a.fromBufferAttribute(F,V),R[P+H+0]=a.x,R[P+H+1]=a.y,R[P+H+2]=a.z,R[P+H+3]=0),g===!0&&(a.fromBufferAttribute(k,V),R[P+H+4]=a.x,R[P+H+5]=a.y,R[P+H+6]=a.z,R[P+H+7]=0),v===!0&&(a.fromBufferAttribute(q,V),R[P+H+8]=a.x,R[P+H+9]=a.y,R[P+H+10]=a.z,R[P+H+11]=q.itemSize===4?a.w:1)}}u={count:h,texture:x,size:new Ne(_,C)},i.set(o,u),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Hm(n,e,t,i,a){let s=new WeakMap;function r(l){const d=a.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return u}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const Vm={[Fl]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function Wm(n,e,t,i,a,s){const r=new Et(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new Ot;d.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(d,h),p=new gd(-1,1,1,-1,0,1);let g=null,v=null,m=!1,f,M=null,w=[],_=!1;this.setSize=function(C,R){r.setSize(C,R),o!==null&&o.setSize(C,R),c!==null&&c.setSize(C,R);for(let x=0;x<w.length;x++){const T=w[x];T.setSize&&T.setSize(C,R)}},this.setEffects=function(C){w=C,_=w.length>0&&w[0].isRenderPass===!0;const R=r.width,x=r.height;w.length>0&&o===null&&(o=new Et(R,x,{type:bt,depthBuffer:!1,stencilBuffer:!1}),c=new Et(R,x,{type:bt,depthBuffer:!1,stencilBuffer:!1}));const T=a===!0&&w.some(N=>N.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ki(R,x),s===!0&&(l.format=di,l.type=Yi)),r.dispose(),r.depthTexture=T?l:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let N=0;N<w.length;N++){const D=w[N];D.setSize&&D.setSize(R,x),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(C,R){if(m||C.toneMapping===hi&&w.length===0)return!1;if(M=R,R!==null){const x=R.width,T=R.height;(r.width!==x||r.height!==T)&&this.setSize(x,T)}return _===!1&&C.setRenderTarget(r),f=C.toneMapping,C.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(C,R){C.toneMapping=f,m=!0;let x=r,T=o;for(let N=0;N<w.length;N++){const D=w[N];D.enabled!==!1&&(D.render(C,T,x,R),D.needsSwap!==!1&&(x=T,T=T===o?c:o))}if(g!==C.outputColorSpace||v!==C.toneMapping){g=C.outputColorSpace,v=C.toneMapping,h.defines={},et.getTransfer(g)===ft&&(h.defines.SRGB_TRANSFER="");const N=Vm[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(M),C.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const bd=new Ht,yd=new Ki(1,1),wd=new dd(1),Ed=new ad,Td=new sd,Ad=new ud,tu=[],nu=[],iu=new Float32Array(16),au=new Float32Array(9),su=new Float32Array(4);function Ta(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=tu[a];if(s===void 0&&(s=new Float32Array(a),tu[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pr(n,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function jm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ut(t,i))return;su.set(i),n.uniformMatrix2fv(this.addr,!1,su),It(t,i)}}function Zm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ut(t,i))return;au.set(i),n.uniformMatrix3fv(this.addr,!1,au),It(t,i)}}function Jm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ut(t,i))return;iu.set(i),n.uniformMatrix4fv(this.addr,!1,iu),It(t,i)}}function Qm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function ng(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function Lr(n){return n.version===0&&(n.compareFunction=$u,n.needsUpdate=!0),n}function rg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?s=Lr(yd):s=bd,t.setTexture2D(e||s,a)}function og(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Td,a)}function lg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Lr(wd):s=Ad,t.setTextureCube(e||s,a)}function cg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Ed,a)}function ug(n){switch(n){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Km;case 35674:return jm;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return $m;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return ag;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function dg(n,e){n.uniform1fv(this.addr,e)}function hg(n,e){const t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function fg(n,e){const t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function pg(n,e){const t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function mg(n,e){const t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gg(n,e){const t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vg(n,e){const t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xg(n,e){n.uniform1iv(this.addr,e)}function _g(n,e){n.uniform2iv(this.addr,e)}function Mg(n,e){n.uniform3iv(this.addr,e)}function Sg(n,e){n.uniform4iv(this.addr,e)}function bg(n,e){n.uniform1uiv(this.addr,e)}function yg(n,e){n.uniform2uiv(this.addr,e)}function wg(n,e){n.uniform3uiv(this.addr,e)}function Eg(n,e){n.uniform4uiv(this.addr,e)}function Tg(n,e,t){const i=this.cache,a=e.length,s=Pr(t,a);Ut(i,s)||(n.uniform1iv(this.addr,s),It(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Lr(yd):r=bd;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Ag(n,e,t){const i=this.cache,a=e.length,s=Pr(t,a);Ut(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Td,s[r])}function Rg(n,e,t){const i=this.cache,a=e.length,s=Pr(t,a);Ut(i,s)||(n.uniform1iv(this.addr,s),It(i,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lr(wd):r=Ad;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Cg(n,e,t){const i=this.cache,a=e.length,s=Pr(t,a);Ut(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Ed,s[r])}function Pg(n){switch(n){case 5126:return dg;case 35664:return hg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return yg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Lg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}}class Dg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}}class Ng{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const so=/(\w+)(\])?(\[|\.)?/g;function ru(n,e){n.seq.push(e),n.map[e.id]=e}function Ug(n,e,t){const i=n.name,a=i.length;for(so.lastIndex=0;;){const s=so.exec(i),r=so.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){ru(t,l===void 0?new Lg(o,n,e):new Dg(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Ng(o),ru(t,h)),t=h}}}class lr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Ug(o,c,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function ou(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ig=37297;let Og=0;function Fg(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const lu=new Ge;function Bg(n){et._getMatrix(lu,et.workingColorSpace,n);const e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Mr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fg(n.getShaderSource(e),o)}else return s}function zg(n,e){const t=Bg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kg={[Fl]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Hl]:"AgX",[Vl]:"Neutral",[Gl]:"Custom"};function Gg(n,e){const t=kg[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gs=new U;function Hg(){et.getLuminanceCoefficients(Gs);const n=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Wg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Xa(n){return n!==""}function uu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function du(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(n){return n.replace(qg,Yg)}function Yg(n,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xl(t)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(n){return n.replace(Kg,jg)}function jg(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function fu(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Zg={[nr]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function Jg(n){return Zg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qg={[is]:"ENVMAP_MODE_REFRACTION"};function $g(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ev={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[Ch]:"ENVMAP_BLENDING_MIX",[Ph]:"ENVMAP_BLENDING_ADD"};function tv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ev[n.combine]||"ENVMAP_BLENDING_NONE"}function nv(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Jg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=$g(t),h=tv(t),u=Vg(t),p=Wg(s),g=a.createProgram();let v,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(v=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Je.tonemapping_pars_fragment:"",t.toneMapping!==hi?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,zg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),r=xl(r),r=uu(r,t),r=du(r,t),o=xl(o),o=uu(o,t),o=du(o,t),r=hu(r),o=hu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=f+v+r,w=f+m+o,_=ou(a,a.VERTEX_SHADER,M),C=ou(a,a.FRAGMENT_SHADER,w);a.attachShader(g,_),a.attachShader(g,C),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function R(D){if(n.debug.checkShaderErrors){const F=a.getProgramInfoLog(g)||"",k=a.getShaderInfoLog(_)||"",q=a.getShaderInfoLog(C)||"",P=F.trim(),V=k.trim(),H=q.trim();let Y=!0,te=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,g,_,C);else{const K=cu(a,_,"vertex"),ee=cu(a,C,"fragment");ct("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+K+`
`+ee)}else P!==""?Ve("WebGLProgram: Program Info Log:",P):(V===""||H==="")&&(te=!1);te&&(D.diagnostics={runnable:Y,programLog:P,vertexShader:{log:V,prefix:v},fragmentShader:{log:H,prefix:m}})}a.deleteShader(_),a.deleteShader(C),x=new lr(a,g),T=Xg(a,g)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(g,Ig)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=C,this}let iv=0;class av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sv(e),t.set(e,i)),i}}class sv{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}}function rv(n){return n===Ti||n===vr||n===xr}function ov(n,e,t,i,a,s){const r=new rd,o=new av,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,N,D,F,k){const q=D.fog,P=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||V,H),te=u[x.type];let K=i.precision;x.precision!==null&&(K=i.getMaxPrecision(x.precision),K!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));const ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ce=ee!==void 0?ee.length:0;let he=0;P.morphAttributes.position!==void 0&&(he=1),P.morphAttributes.normal!==void 0&&(he=2),P.morphAttributes.color!==void 0&&(he=3);let Me,ne,fe,Pe;if(te){const Re=Xn[te];Me=Re.vertexShader,ne=Re.fragmentShader}else{Me=x.vertexShader,ne=x.fragmentShader;const Re=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,Re,st),fe=Re.id,Pe=st.id}const Ee=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,nt=F.isBatchedMesh===!0,ze=!!x.map,Qe=!!x.matcap,tt=!!Y,qe=tt&&Y.isPMREMTexture===!0,xt=!!x.aoMap,mt=!!x.lightMap,yt=!!x.bumpMap&&x.wireframe===!1,je=!!x.normalMap,Kt=!!x.displacementMap,gt=!!x.emissiveMap,Tt=!!x.metalnessMap,Ft=!!x.roughnessMap,Bt=x.anisotropy>0,W=x.clearcoat>0,zt=x.diffuseRoughness>0,Oe=x.dispersion>0,ht=x.retroreflectivity>0,ye=x.iridescence>0,at=x.sheen>0,De=x.transmission>0,ke=Bt&&!!x.anisotropyMap,L=W&&!!x.clearcoatMap,S=W&&!!x.clearcoatNormalMap,Z=W&&!!x.clearcoatRoughnessMap,de=zt&&!!x.diffuseRoughnessMap,le=ye&&!!x.iridescenceMap,ge=ye&&!!x.iridescenceThicknessMap,_e=at&&!!x.sheenColorMap,se=at&&!!x.sheenRoughnessMap,re=!!x.specularMap,ve=!!x.specularColorMap,O=!!x.specularIntensityMap,oe=De&&!!x.transmissionMap,ie=De&&!!x.thicknessMap,we=!!x.gradientMap,me=!!x.alphaMap,Se=x.alphaTest>0,Fe=!!x.alphaHash,Ye=!!x.extensions;let pe=hi;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(pe=n.toneMapping);const Ue=qe?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,We={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:ne,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:nt,batchingColor:nt&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:Qe,envMap:tt,envMapMode:tt&&Y.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ue.length-1:null,envMapSize:qe?Ue[0].width:null,aoMap:xt,lightMap:mt,bumpMap:yt,normalMap:je,displacementMap:Kt,emissiveMap:gt,normalMapObjectSpace:je&&x.normalMapType===Nh,normalMapTangentSpace:je&&x.normalMapType===gl,packedNormalMap:je&&x.normalMapType===gl&&rv(x.normalMap.format),metalnessMap:Tt,roughnessMap:Ft,anisotropy:Bt,anisotropyMap:ke,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:zt,diffuseRoughnessMap:de,dispersion:Oe,retroreflection:ht,iridescence:ye,iridescenceMap:le,iridescenceThicknessMap:ge,sheen:at,sheenColorMap:_e,sheenRoughnessMap:se,specularMap:re,specularColorMap:ve,specularIntensityMap:O,transmission:De,transmissionMap:oe,thicknessMap:ie,gradientMap:we,opaque:x.transparent===!1&&x.blending===xa&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:Fe,combine:x.combine,mapUv:ze&&p(x.map.channel),aoMapUv:xt&&p(x.aoMap.channel),lightMapUv:mt&&p(x.lightMap.channel),bumpMapUv:yt&&p(x.bumpMap.channel),normalMapUv:je&&p(x.normalMap.channel),displacementMapUv:Kt&&p(x.displacementMap.channel),emissiveMapUv:gt&&p(x.emissiveMap.channel),metalnessMapUv:Tt&&p(x.metalnessMap.channel),roughnessMapUv:Ft&&p(x.roughnessMap.channel),anisotropyMapUv:ke&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(x.sheenRoughnessMap.channel),specularMapUv:re&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:O&&p(x.specularIntensityMap.channel),transmissionMapUv:oe&&p(x.transmissionMap.channel),thicknessMapUv:ie&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(je||Bt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(ze||me),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&je===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:he,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function v(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)T.push(N),T.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(T,x),f(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function f(x,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function M(x){const T=u[x.type];let N;if(T){const D=Xn[T];N=Sn.clone(D.uniforms)}else N=x.uniforms;return N}function w(x,T){let N=d.get(T);return N!==void 0?++N.usedTimes:(N=new nv(n,T,x,a),l.push(N),d.set(T,N)),N}function _(x){if(--x.usedTimes===0){const T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:_,releaseShaderCache:C,programs:l,dispose:R}}function lv(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mu(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,m,f){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:f},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=r(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=f),e++,M}function c(u,p,g,v,m,f,M){M.reversedDepth===!0&&(m=-m);const w=o(u,p,g,v,m,f);g.transmission>0?i.push(w):g.transparent===!0?a.push(w):t.push(w)}function l(u,p,g,v,m,f){const M=o(u,p,g,v,m,f);g.transmission>0?i.unshift(M):g.transparent===!0?a.unshift(M):t.unshift(M)}function d(u,p){t.length>1&&t.sort(u||cv),i.length>1&&i.sort(p||pu),a.length>1&&a.sort(p||pu)}function h(){for(let u=e,p=n.length;u<p;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:l,finish:h,sort:d}}function uv(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new mu,n.set(i,[r])):a>=s.length?(r=new mu,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function dv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function hv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let fv=0;function pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mv(n){const e=new dv,t=hv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const a=new U,s=new dt,r=new dt;function o(l){let d=0,h=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,w=0,_=0,C=0,R=0,x=0,T=0,N=0,D=0;l.sort(pv);for(let k=0,q=l.length;k<q;k++){const P=l[k],V=P.color,H=P.intensity,Y=P.distance;let te=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ti?te=P.shadow.map.texture:te=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=V.r*H,h+=V.g*H,u+=V.b*H;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],H);D++}else if(P.isSunLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,ce=t.get(P);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ce,i.sunShadowMap[g]=te;const he=ee.getViewportCount();for(let Me=0;Me<he;Me++)i.sunShadowMatrix[v+Me]=ee.getMatrix(Me),i.sunShadowCascade[v+Me]=ee._cascadeData[Me];v+=he,g++}i.sun[p]=K,p++}else if(P.isDirectionalLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,ce=t.get(P);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,i.directionalShadow[m]=ce,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=P.shadow.matrix,C++}i.directional[m]=K,m++}else if(P.isSpotLight){const K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(V).multiplyScalar(H),K.distance=Y,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[M]=K;const ee=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ee.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[M]=ee.matrix,P.castShadow){const ce=t.get(P);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,i.spotShadow[M]=ce,i.spotShadowMap[M]=te,x++}M++}else if(P.isRectAreaLight){const K=e.get(P);K.color.copy(V).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=K,w++}else if(P.isPointLight){const K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const ee=P.shadow,ce=t.get(P);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,ce.shadowCameraNear=ee.camera.near,ce.shadowCameraFar=ee.camera.far,i.pointShadow[f]=ce,i.pointShadowMap[f]=te,i.pointShadowMatrix[f]=P.shadow.matrix,R++}i.point[f]=K,f++}else if(P.isHemisphereLight){const K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[_]=K,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const F=i.hash;(F.sunLength!==p||F.directionalLength!==m||F.pointLength!==f||F.spotLength!==M||F.rectAreaLength!==w||F.hemiLength!==_||F.numSunShadows!==g||F.numDirectionalShadows!==C||F.numPointShadows!==R||F.numSpotShadows!==x||F.numSpotMaps!==T||F.numLightProbes!==D)&&(i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=f,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=D,F.sunLength=p,F.directionalLength=m,F.pointLength=f,F.spotLength=M,F.rectAreaLength=w,F.hemiLength=_,F.numSunShadows=g,F.numDirectionalShadows=C,F.numPointShadows=R,F.numSpotShadows=x,F.numSpotMaps=T,F.numLightProbes=D,i.version=fv++)}function c(l,d){let h=0,u=0,p=0,g=0,v=0,m=0;const f=d.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){const _=l[M];if(_.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(f),h++}else if(_.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),u++}else if(_.isSpotLight){const C=i.spot[g];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(f),g++}else if(_.isRectAreaLight){const C=i.rectArea[v];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),r.identity(),s.copy(_.matrixWorld),s.premultiply(f),r.extractRotation(s),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const C=i.point[p];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){const C=i.hemi[m];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function gu(n){const e=new mv(n),t=[],i=[],a=[];function s(h){d.camera=h,t.length=0,i.length=0,a.length=0}function r(h){h.isLightProbeGrid?a.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),a.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function gv(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new gu(n),e.set(a,[o])):s>=r.length?(o=new gu(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`,_v=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],vu=new dt,Fa=new U,ro=new U;function Sv(n,e,t){let i=new os;const a=new Ne,s=new Ne,r=new rt,o=new Df,c=new Nf,l={},d=t.maxTextureSize,h={[qi]:Yt,[Yt]:qi,[un]:un},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:vv,fragmentShader:xv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let f=this.type;this.render=function(R,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===mh&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);const N=n.getRenderTarget(),D=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Jt),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=f!==this.type;q&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=R.length;P<V;P++){const H=R[P],Y=H.shadow;if(Y===void 0){Ve("WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;a.copy(Y.mapSize);const te=Y.getFrameExtents();a.multiply(te),s.copy(Y.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/te.x),a.x=s.x*te.x,Y.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/te.y),a.y=s.y*te.y,Y.mapSize.y=s.y));const K=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||q===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Va){if(H.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Et(a.x,a.y,{format:Ti,type:bt,minFilter:qt,magFilter:qt,generateMipmaps:!1}),Y.map.texture.name=H.name+".shadowMap",Y.map.depthTexture=new Ki(a.x,a.y,jn),Y.map.depthTexture.name=H.name+".shadowMapDepth",Y.map.depthTexture.format=Ei,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=wt,Y.map.depthTexture.magFilter=wt}else H.isPointLight?(Y.map=new Cr(a.x),Y.map.depthTexture=new dd(a.x,Zn)):(Y.map=new Et(a.x,a.y),Y.map.depthTexture=new Ki(a.x,a.y,Zn)),Y.map.depthTexture.name=H.name+".shadowMap",Y.map.depthTexture.format=Ei,this.type===nr?(Y.map.depthTexture.compareFunction=K?Qu:Ju,Y.map.depthTexture.minFilter=qt,Y.map.depthTexture.magFilter=qt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=wt,Y.map.depthTexture.magFilter=wt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==a.x||Y.map.height!==a.y)&&Y.map.setSize(a.x,a.y);const ee=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();H.isPointLight!==!0&&Y.updateMatrices(H,T);const ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let he=0;he<ee;he++){const Me=Y.getCamera(he);if(H.isPointLight){const ne=Y.camera,fe=Y.matrix,Pe=H.distance||ne.far;Pe!==ne.far&&(ne.far=Pe,ne.updateProjectionMatrix()),Fa.setFromMatrixPosition(H.matrixWorld),ne.position.copy(Fa),ro.copy(ne.position),ro.add(_v[he]),ne.up.copy(Mv[he]),ne.lookAt(ro),ne.updateMatrixWorld(),fe.makeTranslation(-Fa.x,-Fa.y,-Fa.z),vu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(vu,ne.coordinateSystem,ne.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,he),n.clear();else{he===0&&(n.setRenderTarget(Y.map),n.clear());const ne=Y.getViewport(he);r.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),k.viewport(r)}i=Y.getFrustum(he),_(x,T,Me,H,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===Va&&M(Y,T),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(N,D,F)};function M(R,x){const T=e.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Et(a.x,a.y,{format:Ti,type:bt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,T,p,v,null)}function w(R,x,T,N){let D=null;const F=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)D=F;else if(D=T.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const k=D.uuid,q=x.uuid;let P=l[k];P===void 0&&(P={},l[k]=P);let V=P[q];V===void 0&&(V=D.clone(),P[q]=V,x.addEventListener("dispose",C)),D=V}if(D.visible=x.visible,D.wireframe=x.wireframe,N===Va?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:h[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const k=n.properties.get(D);k.light=T}return D}function _(R,x,T,N,D,F){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===Va)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);const P=e.update(R),V=R.material;if(Array.isArray(V)){const H=P.groups;for(let Y=0,te=H.length;Y<te;Y++){const K=H[Y],ee=V[K.materialIndex];if(ee&&ee.visible){const ce=w(R,ee,N,F);R.onBeforeShadow(n,R,x,T,P,ce,K),n.renderBufferDirect(T,null,P,ce,R,K),R.onAfterShadow(n,R,x,T,P,ce,K)}}}else if(V.visible){const H=w(R,V,N,F);R.onBeforeShadow(n,R,x,T,P,H,null),n.renderBufferDirect(T,null,P,H,R,null),R.onAfterShadow(n,R,x,T,P,H,null)}}const q=R.children;for(let P=0,V=q.length;P<V;P++)_(q[P],x,T,N,D,F)}function C(R){R.target.removeEventListener("dispose",C);for(const T in l){const N=l[T],D=R.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function bv(n,e){function t(){let O=!1;const oe=new rt;let ie=null;const we=new rt(0,0,0,0);return{setMask:function(me){ie!==me&&!O&&(n.colorMask(me,me,me,me),ie=me)},setLocked:function(me){O=me},setClear:function(me,Se,Fe,Ye,pe){pe===!0&&(me*=Ye,Se*=Ye,Fe*=Ye),oe.set(me,Se,Fe,Ye),we.equals(oe)===!1&&(n.clearColor(me,Se,Fe,Ye),we.copy(oe))},reset:function(){O=!1,ie=null,we.set(-1,0,0,0)}}}function i(){let O=!1,oe=!1,ie=null,we=null,me=null;return{setReversed:function(Se){if(oe!==Se){const Fe=e.get("EXT_clip_control");Se?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),oe=Se;const Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return oe},setTest:function(Se){Se?be(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!O&&(n.depthMask(Se),ie=Se)},setFunc:function(Se){if(oe&&(Se=Wh[Se]),we!==Se){switch(Se){case Do:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Io:n.depthFunc(n.EQUAL);break;case Oo:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=Se}},setLocked:function(Se){O=Se},setClear:function(Se){me!==Se&&(me=Se,oe&&(Se=1-Se),n.clearDepth(Se))},reset:function(){O=!1,ie=null,we=null,me=null,oe=!1}}}function a(){let O=!1,oe=null,ie=null,we=null,me=null,Se=null,Fe=null,Ye=null,pe=null;return{setTest:function(Ue){O||(Ue?be(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Ue){oe!==Ue&&!O&&(n.stencilMask(Ue),oe=Ue)},setFunc:function(Ue,We,Re){(ie!==Ue||we!==We||me!==Re)&&(n.stencilFunc(Ue,We,Re),ie=Ue,we=We,me=Re)},setOp:function(Ue,We,Re){(Se!==Ue||Fe!==We||Ye!==Re)&&(n.stencilOp(Ue,We,Re),Se=Ue,Fe=We,Ye=Re)},setLocked:function(Ue){O=Ue},setClear:function(Ue){pe!==Ue&&(n.clearStencil(Ue),pe=Ue)},reset:function(){O=!1,oe=null,ie=null,we=null,me=null,Se=null,Fe=null,Ye=null,pe=null}}}const s=new t,r=new i,o=new a;let c={};const l=new WeakMap;let d={},h={},u={},p=new WeakMap,g=[],v=null,m=!1,f=null,M=null,w=null,_=null,C=null,R=null,x=null,T=new Ze(0,0,0),N=0,D=!1,F=null,k=null,q=null,P=null,V=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,te=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=te>=2);let ee=null,ce={};const he=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),ne=new rt().fromArray(he),fe=new rt().fromArray(Me);function Pe(O,oe,ie,we){const me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(O,Se),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ie;Fe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(oe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return Se}const Ee={};Ee[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(n.DEPTH_TEST),r.setFunc(ns),yt(!1),je(Mc),be(n.CULL_FACE),xt(Jt);function be(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function Be(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function nt(O,oe){return u[O]!==oe?(n.bindFramebuffer(O,oe),u[O]=oe,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ze(O,oe){let ie=g,we=!1;if(O){ie=p.get(oe),ie===void 0&&(ie=[],p.set(oe,ie));const me=O.textures;if(ie.length!==me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Fe=me.length;Se<Fe;Se++)ie[Se]=n.COLOR_ATTACHMENT0+Se;ie.length=me.length,we=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,we=!0);we&&n.drawBuffers(ie)}function Qe(O){return v!==O?(n.useProgram(O),v=O,!0):!1}const tt={[qn]:n.FUNC_ADD,[gh]:n.FUNC_SUBTRACT,[vh]:n.FUNC_REVERSE_SUBTRACT};tt[xh]=n.MIN,tt[_h]=n.MAX;const qe={[Wa]:n.ZERO,[Co]:n.ONE,[Mh]:n.SRC_COLOR,[Gu]:n.SRC_ALPHA,[wh]:n.SRC_ALPHA_SATURATE,[Lo]:n.DST_COLOR,[Po]:n.DST_ALPHA,[Sh]:n.ONE_MINUS_SRC_COLOR,[gr]:n.ONE_MINUS_SRC_ALPHA,[yh]:n.ONE_MINUS_DST_COLOR,[bh]:n.ONE_MINUS_DST_ALPHA,[Eh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(O,oe,ie,we,me,Se,Fe,Ye,pe,Ue){if(O===Jt){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),O!==Ol){if(O!==f||Ue!==D){if((M!==qn||C!==qn)&&(n.blendEquation(n.FUNC_ADD),M=qn,C=qn),Ue)switch(O){case xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ct("WebGLState: Invalid blending: ",O);break}else switch(O){case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sc:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",O);break}w=null,_=null,R=null,x=null,T.set(0,0,0),N=0,f=O,D=Ue}return}me=me||oe,Se=Se||ie,Fe=Fe||we,(oe!==M||me!==C)&&(n.blendEquationSeparate(tt[oe],tt[me]),M=oe,C=me),(ie!==w||we!==_||Se!==R||Fe!==x)&&(n.blendFuncSeparate(qe[ie],qe[we],qe[Se],qe[Fe]),w=ie,_=we,R=Se,x=Fe),(Ye.equals(T)===!1||pe!==N)&&(n.blendColor(Ye.r,Ye.g,Ye.b,pe),T.copy(Ye),N=pe),f=O,D=!1}function mt(O,oe){O.side===un?Be(n.CULL_FACE):be(n.CULL_FACE);let ie=O.side===Yt;oe&&(ie=!ie),yt(ie),O.blending===xa&&O.transparent===!1?xt(Jt):xt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(O){F!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),F=O)}function je(O){O!==fh?(be(n.CULL_FACE),O!==k&&(O===Mc?n.cullFace(n.BACK):O===ph?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),k=O}function Kt(O){O!==q&&(Y&&n.lineWidth(O),q=O)}function gt(O,oe,ie){O?(be(n.POLYGON_OFFSET_FILL),(P!==oe||V!==ie)&&(P=oe,V=ie,r.getReversed()&&(oe=-oe,ie=-ie),n.polygonOffset(oe,ie))):Be(n.POLYGON_OFFSET_FILL)}function Tt(O){O?be(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Ft(O){O===void 0&&(O=n.TEXTURE0+H-1),ee!==O&&(n.activeTexture(O),ee=O)}function Bt(O,oe,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+H-1:ie=ee);let we=ce[ie];we===void 0&&(we={type:void 0,texture:void 0},ce[ie]=we),(we.type!==O||we.texture!==oe)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(O,oe||Ee[O]),we.type=O,we.texture=oe)}function W(){const O=ce[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function Oe(){try{n.compressedTexImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function ht(){try{n.texSubImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function ye(){try{n.texSubImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function ke(){try{n.texStorage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function S(){try{n.texImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function Z(){try{n.texImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function de(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function le(O,oe){h[O]!==oe&&(n.pixelStorei(O,oe),h[O]=oe)}function ge(O){ne.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ne.copy(O))}function _e(O){fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function se(O,oe){let ie=l.get(oe);ie===void 0&&(ie=new WeakMap,l.set(oe,ie));let we=ie.get(O);we===void 0&&(we=n.getUniformBlockIndex(oe,O.name),n.uniformBlockBinding(oe,we,we),ie.set(O,we))}function re(O,oe,ie){const me=l.get(oe).get(O);c[me]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ie),c[me]=ie)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},ee=null,ce={},u={},c={},p=new WeakMap,g=[],v=null,m=!1,f=null,M=null,w=null,_=null,C=null,R=null,x=null,T=new Ze(0,0,0),N=0,D=!1,F=null,k=null,q=null,P=null,V=null,ne.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:be,disable:Be,bindFramebuffer:nt,drawBuffers:ze,useProgram:Qe,setBlending:xt,setMaterial:mt,setFlipSided:yt,setCullFace:je,setLineWidth:Kt,setPolygonOffset:gt,setScissorTest:Tt,activeTexture:Ft,bindTexture:Bt,unbindTexture:W,compressedTexImage2D:zt,compressedTexImage3D:Oe,texImage2D:S,texImage3D:Z,pixelStorei:le,getParameter:de,updateUBOMapping:se,uniformBlockBinding:re,texStorage2D:ke,texStorage3D:L,texSubImage2D:ht,texSubImage3D:ye,compressedTexSubImage2D:at,compressedTexSubImage3D:De,scissor:ge,viewport:_e,reset:ve}}function yv(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,d=new WeakMap,h=new Set;let u;const p=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,S){return m?new OffscreenCanvas(L,S):Sr("canvas")}function M(L,S,Z){let de=1;const le=ke(L);if((le.width>Z||le.height>Z)&&(de=Z/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ge=Math.floor(de*le.width),_e=Math.floor(de*le.height);u===void 0&&(u=f(ge,_e));const se=S?f(ge,_e):u;return se.width=ge,se.height=_e,se.getContext("2d").drawImage(L,0,0,ge,_e),Ve("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ge+"x"+_e+")."),se}else return"data"in L&&Ve("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function w(L){return L.generateMipmaps}function _(L){n.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(L,S,Z,de,le,ge=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;de&&(_e=e.get("EXT_texture_norm16"),_e||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===n.RED&&(Z===n.FLOAT&&(se=n.R32F),Z===n.HALF_FLOAT&&(se=n.R16F),Z===n.UNSIGNED_BYTE&&(se=n.R8),Z===n.UNSIGNED_SHORT&&_e&&(se=_e.R16_EXT),Z===n.SHORT&&_e&&(se=_e.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.R8UI),Z===n.UNSIGNED_SHORT&&(se=n.R16UI),Z===n.UNSIGNED_INT&&(se=n.R32UI),Z===n.BYTE&&(se=n.R8I),Z===n.SHORT&&(se=n.R16I),Z===n.INT&&(se=n.R32I)),S===n.RG&&(Z===n.FLOAT&&(se=n.RG32F),Z===n.HALF_FLOAT&&(se=n.RG16F),Z===n.UNSIGNED_BYTE&&(se=n.RG8),Z===n.UNSIGNED_SHORT&&_e&&(se=_e.RG16_EXT),Z===n.SHORT&&_e&&(se=_e.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RG8UI),Z===n.UNSIGNED_SHORT&&(se=n.RG16UI),Z===n.UNSIGNED_INT&&(se=n.RG32UI),Z===n.BYTE&&(se=n.RG8I),Z===n.SHORT&&(se=n.RG16I),Z===n.INT&&(se=n.RG32I)),S===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Z===n.UNSIGNED_INT&&(se=n.RGB32UI),Z===n.BYTE&&(se=n.RGB8I),Z===n.SHORT&&(se=n.RGB16I),Z===n.INT&&(se=n.RGB32I)),S===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Z===n.UNSIGNED_INT&&(se=n.RGBA32UI),Z===n.BYTE&&(se=n.RGBA8I),Z===n.SHORT&&(se=n.RGBA16I),Z===n.INT&&(se=n.RGBA32I)),S===n.RGB&&(Z===n.UNSIGNED_SHORT&&_e&&(se=_e.RGB16_EXT),Z===n.SHORT&&_e&&(se=_e.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),S===n.RGBA){const re=ge?Mr:et.getTransfer(le);Z===n.FLOAT&&(se=n.RGBA32F),Z===n.HALF_FLOAT&&(se=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(se=re===ft?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&_e&&(se=_e.RGBA16_EXT),Z===n.SHORT&&_e&&(se=_e.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(L,S){let Z;return L?S===null||S===Zn||S===Yi?Z=n.DEPTH24_STENCIL8:S===jn?Z=n.DEPTH32F_STENCIL8:S===as&&(Z=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===Yi?Z=n.DEPTH_COMPONENT24:S===jn?Z=n.DEPTH_COMPONENT32F:S===as&&(Z=n.DEPTH_COMPONENT16),Z}function T(L,S){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==wt&&L.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function N(L){const S=new WeakRef(L);i.get(L).__ref=S,g.add(S),v.register(L,S,S)}function D(L){const S=i.get(L).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function F(L){q(L.target)}function k(L){P(L.target)}function q(L){L.removeEventListener("dispose",F),D(L),H(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",k),D(L),te(L)}function V(){for(const L of g){const S=L.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):q(S))}g.clear(),h.clear()}function H(L){const S=i.get(L);if(S.__webglInit===void 0)return;const Z=L.source,de=p.get(Z);if(de){const le=de[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&Y(L),Object.keys(de).length===0&&p.delete(Z)}i.remove(L)}function Y(L){const S=i.get(L);n.deleteTexture(S.__webglTexture);const Z=L.source,de=p.get(Z);delete de[S.__cacheKey],r.memory.textures--}function te(L){const S=i.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();const Z=L.depthTexture;if(Z&&Z.renderTarget===L&&q(Z),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let ge=0;ge<S.__webglFramebuffer[le].length;ge++)n.deleteFramebuffer(S.__webglFramebuffer[le][ge]);else n.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)n.deleteFramebuffer(S.__webglFramebuffer[le]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const de=L.textures;for(let le=0,ge=de.length;le<ge;le++){const _e=i.get(de[le]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),r.memory.textures--),i.remove(de[le])}i.remove(L)}let K=0;function ee(){K=0}function ce(){return K}function he(L){K=L}function Me(){const L=K;return L>=a.maxTextures&&Ve("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),K+=1,L}function ne(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function fe(L,S){const Z=i.get(L);if(L.isVideoTexture&&at(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const de=L.image;if(de===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,L,S);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+S)}function Pe(L,S){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,S);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+S)}function Ee(L,S){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){mt(Z,L,S);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+S)}function be(L,S){const Z=i.get(L);if(L.version>0&&Z.__version!==L.version){yt(Z,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+S)}const Be={[gi]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},nt={[wt]:n.NEAREST,[Lh]:n.NEAREST_MIPMAP_NEAREST,[xs]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Or]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},ze={[Ih]:n.NEVER,[$u]:n.ALWAYS,[Oh]:n.LESS,[Ju]:n.LEQUAL,[Fh]:n.EQUAL,[Qu]:n.GEQUAL,[Bh]:n.GREATER,[zh]:n.NOTEQUAL};function Qe(L,S){if(S.type===jn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qt||S.magFilter===Or||S.magFilter===xs||S.magFilter===ui||S.minFilter===qt||S.minFilter===Or||S.minFilter===xs||S.minFilter===ui)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Be[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Be[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Be[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,nt[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ze[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wt||S.minFilter!==xs&&S.minFilter!==ui||S.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function tt(L,S){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",F),N(S));const de=S.source;let le=p.get(de);le===void 0&&(le={},p.set(de,le));const ge=ne(S);if(ge!==L.__cacheKey){le[ge]===void 0&&(le[ge]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),le[ge].usedTimes++;const _e=le[L.__cacheKey];_e!==void 0&&(le[L.__cacheKey].usedTimes--,_e.usedTimes===0&&Y(S)),L.__cacheKey=ge,L.__webglTexture=le[ge].texture}return Z}function qe(L,S,Z){return Math.floor(Math.floor(L/Z)/S)}function xt(L,S,Z,de){const ge=L.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Z,de,S.data);else{ge.sort((O,oe)=>O.start-oe.start);let _e=0;for(let O=1;O<ge.length;O++){const oe=ge[_e],ie=ge[O],we=oe.start+oe.count,me=qe(ie.start,S.width,4),Se=qe(oe.start,S.width,4);ie.start<=we+1&&me===Se&&qe(ie.start+ie.count-1,S.width,4)===me?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++_e,ge[_e]=ie)}ge.length=_e+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let O=0,oe=ge.length;O<oe;O++){const ie=ge[O],we=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),Se=we%S.width,Fe=Math.floor(we/S.width),Ye=me,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(n.TEXTURE_2D,0,Se,Fe,Ye,pe,Z,de,S.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function mt(L,S,Z){let de=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=n.TEXTURE_3D);const le=tt(L,S),ge=S.source;t.bindTexture(de,L.__webglTexture,n.TEXTURE0+Z);const _e=i.get(ge);if(ge.version!==_e.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const pe=et.getPrimaries(et.workingColorSpace),Ue=S.colorSpace===ci?null:et.getPrimaries(S.colorSpace),We=S.colorSpace===ci||pe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let re=M(S.image,!1,a.maxTextureSize);re=De(S,re);const ve=s.convert(S.format,S.colorSpace),O=s.convert(S.type);let oe=R(S.internalFormat,ve,O,S.normalized,S.colorSpace,S.isVideoTexture);Qe(de,S);let ie;const we=S.mipmaps,me=S.isVideoTexture!==!0,Se=_e.__version===void 0||le===!0,Fe=ge.dataReady,Ye=T(S,re);if(S.isDepthTexture)oe=x(S.format===di,S.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,oe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,oe,re.width,re.height,0,ve,O,null));else if(S.isDataTexture)if(we.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Ye,oe,we[0].width,we[0].height);for(let pe=0,Ue=we.length;pe<Ue;pe++)ie=we[pe],me?Fe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,ve,O,ie.data):t.texImage2D(n.TEXTURE_2D,pe,oe,ie.width,ie.height,0,ve,O,ie.data);S.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Ye,oe,re.width,re.height),Fe&&xt(S,re,ve,O)):t.texImage2D(n.TEXTURE_2D,0,oe,re.width,re.height,0,ve,O,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,oe,we[0].width,we[0].height,re.depth);for(let pe=0,Ue=we.length;pe<Ue;pe++)if(ie=we[pe],S.format!==On)if(ve!==null)if(me){if(Fe)if(S.layerUpdates.size>0){const We=Zc(ie.width,ie.height,S.format,S.type);for(const Re of S.layerUpdates){const st=ie.data.subarray(Re*We/ie.data.BYTES_PER_ELEMENT,(Re+1)*We/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Re,ie.width,ie.height,1,ve,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,re.depth,ve,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,oe,ie.width,ie.height,re.depth,0,ie.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,re.depth,ve,O,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,oe,ie.width,ie.height,re.depth,0,ve,O,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Ye,oe,we[0].width,we[0].height);for(let pe=0,Ue=we.length;pe<Ue;pe++)ie=we[pe],S.format!==On?ve!==null?me?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,ve,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,oe,ie.width,ie.height,0,ie.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Fe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,ve,O,ie.data):t.texImage2D(n.TEXTURE_2D,pe,oe,ie.width,ie.height,0,ve,O,ie.data)}else if(S.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,oe,re.width,re.height,re.depth),Fe)if(S.layerUpdates.size>0){const pe=Zc(re.width,re.height,S.format,S.type);for(const Ue of S.layerUpdates){const We=re.data.subarray(Ue*pe/re.data.BYTES_PER_ELEMENT,(Ue+1)*pe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,re.width,re.height,1,ve,O,We)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,O,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,re.width,re.height,re.depth,0,ve,O,re.data);else if(S.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Ye,oe,re.width,re.height,re.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,O,re.data)):t.texImage3D(n.TEXTURE_3D,0,oe,re.width,re.height,re.depth,0,ve,O,re.data);else if(S.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Ye,oe,re.width,re.height);else{let pe=re.width,Ue=re.height;for(let We=0;We<Ye;We++)t.texImage2D(n.TEXTURE_2D,We,oe,pe,Ue,0,ve,O,null),pe>>=1,Ue>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),re.parentNode!==pe){pe.appendChild(re),h.add(S),pe.onpaint=Ue=>{const We=Ue.changedElements;for(const Re of h)We.includes(Re.image)&&(Re.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const We=n.RGBA,Re=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,Re,st,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(we.length>0){if(me&&Se){const pe=ke(we[0]);t.texStorage2D(n.TEXTURE_2D,Ye,oe,pe.width,pe.height)}for(let pe=0,Ue=we.length;pe<Ue;pe++)ie=we[pe],me?Fe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ve,O,ie):t.texImage2D(n.TEXTURE_2D,pe,oe,ve,O,ie);S.generateMipmaps=!1}else if(me){if(Se){const pe=ke(re);t.texStorage2D(n.TEXTURE_2D,Ye,oe,pe.width,pe.height)}Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,O,re)}else t.texImage2D(n.TEXTURE_2D,0,oe,ve,O,re);w(S)&&S.mipmapsAutoUpdate===!0&&_(de),_e.__version=ge.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function yt(L,S,Z){if(S.image.length!==6)return;const de=tt(L,S),le=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);const ge=i.get(le);if(le.version!==ge.__version||de===!0){t.activeTexture(n.TEXTURE0+Z);const _e=et.getPrimaries(et.workingColorSpace),se=S.colorSpace===ci?null:et.getPrimaries(S.colorSpace),re=S.colorSpace===ci||_e===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const ve=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let Re=0;Re<6;Re++)!ve&&!O?oe[Re]=M(S.image[Re],!0,a.maxCubemapSize):oe[Re]=O?S.image[Re].image:S.image[Re],oe[Re]=De(S,oe[Re]);const ie=oe[0],we=s.convert(S.format,S.colorSpace),me=s.convert(S.type);let Se=R(S.internalFormat,we,me,S.normalized,S.colorSpace);const Fe=S.isVideoTexture!==!0,Ye=ge.__version===void 0||de===!0,pe=le.dataReady;let Ue=T(S,ie);Qe(n.TEXTURE_CUBE_MAP,S);let We;if(S.isDepthTexture){if(Se=x(S.format===di,S.type),Ye)if(Fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,ie.width,ie.height,0,we,me,null)}else if(ve){Fe&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Se,ie.width,ie.height);for(let Re=0;Re<6;Re++){We=oe[Re].mipmaps;for(let st=0;st<We.length;st++){const At=We[st];S.format!==On?we!==null?Fe?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,At.width,At.height,we,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,Se,At.width,At.height,0,At.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,At.width,At.height,we,me,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,Se,At.width,At.height,0,we,me,At.data)}}}else{if(We=S.mipmaps,Fe&&Ye){We.length>0&&Ue++;const Re=ke(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,Se,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(O){Fe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,oe[Re].width,oe[Re].height,we,me,oe[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,oe[Re].width,oe[Re].height,0,we,me,oe[Re].data);for(let st=0;st<We.length;st++){const hn=We[st].image[Re].image;Fe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,hn.width,hn.height,we,me,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,Se,hn.width,hn.height,0,we,me,hn.data)}}else{Fe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,we,me,oe[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Se,we,me,oe[Re]);for(let st=0;st<We.length;st++){const At=We[st];Fe?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,we,me,At.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,Se,we,me,At.image[Re])}}}w(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ge.__version=le.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function je(L,S,Z,de,le,ge){const _e=s.convert(Z.format,Z.colorSpace),se=s.convert(Z.type),re=R(Z.internalFormat,_e,se,Z.normalized,Z.colorSpace),ve=i.get(S),O=i.get(Z);if(O.__renderTarget=S,!ve.__hasExternalTextures){const oe=Math.max(1,S.width>>ge),ie=Math.max(1,S.height>>ge);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ge,re,oe,ie,S.depth,0,_e,se,null):t.texImage2D(le,ge,re,oe,ie,0,_e,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,le,O.__webglTexture,0,ht(S)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,le,O.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(L,S,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){const de=S.depthTexture,le=de&&de.isDepthTexture?de.type:null,ge=x(S.stencilBuffer,le),_e=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(S),ge,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(S),ge,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ge,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,L)}else{const de=S.textures;for(let le=0;le<de.length;le++){const ge=de[le],_e=s.convert(ge.format,ge.colorSpace),se=s.convert(ge.type),re=R(ge.internalFormat,_e,se,ge.normalized,ge.colorSpace);ye(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(S),re,S.width,S.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(S),re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(L,S,Z){const de=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(S.depthTexture);le.__renderTarget=S;const ge=de?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),de?be(S.depthTexture,0):fe(S.depthTexture,0);const _e=le.__webglTexture,se=ht(S),re=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ve=S.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ei)ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,re,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,re,_e,0);else if(S.depthTexture.format===di)ye(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,re,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,re,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(L){const S=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const de=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),de){const le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=de}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)gt(S.__webglFramebuffer[de],L,de);else L.texture.mipmaps.length>0?gt(S.__webglFramebuffer[0],L,0):gt(S.__webglFramebuffer,L,0);else if(Z){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]===void 0)S.__webglDepthbuffer[de]=n.createRenderbuffer(),Kt(S.__webglDepthbuffer[de],L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ge)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Kt(S.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,S,Z){const de=i.get(L);S!==void 0&&je(de.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Tt(L)}function Bt(L){const S=L.texture,Z=i.get(L),de=i.get(S);L.addEventListener("dispose",k),N(L);const le=L.textures,ge=L.isWebGLCubeRenderTarget===!0,_e=le.length>1;if(_e||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=S.version,r.memory.textures++),ge){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let re=0;re<S.mipmaps.length;re++)Z.__webglFramebuffer[se][re]=n.createFramebuffer()}else Z.__webglFramebuffer[se]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)Z.__webglFramebuffer[se]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(_e)for(let se=0,re=le.length;se<re;se++){const ve=i.get(le[se]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),r.memory.textures++)}if(L.samples>0&&ye(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){const re=le[se];Z.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);const ve=s.convert(re.format,re.colorSpace),O=s.convert(re.type),oe=R(re.internalFormat,ve,O,re.normalized,re.colorSpace,L.isXRRenderTarget===!0),ie=ht(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,oe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)je(Z.__webglFramebuffer[se][re],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else je(Z.__webglFramebuffer[se],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);w(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let se=0,re=le.length;se<re;se++){const ve=le[se],O=i.get(ve);let oe=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,O.__webglTexture),Qe(oe,ve),je(Z.__webglFramebuffer,L,ve,n.COLOR_ATTACHMENT0+se,oe,0),w(ve)&&_(oe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),Qe(se,S),S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)je(Z.__webglFramebuffer[re],L,S,n.COLOR_ATTACHMENT0,se,re);else je(Z.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,se,0);w(S)?_(se):S.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Tt(L)}function W(L){const S=L.textures;for(let Z=0,de=S.length;Z<de;Z++){const le=S[Z];if(w(le)&&le.mipmapsAutoUpdate===!0){const ge=C(L),_e=i.get(le).__webglTexture;t.bindTexture(ge,_e),_(ge),t.unbindTexture()}}}const zt=[];function Oe(L){if(L.samples>0){if(ye(L)===!1){const S=L.textures,Z=L.width,de=L.height;let le=n.COLOR_BUFFER_BIT;const ge=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(L),se=S.length>1;if(se)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const O=i.get(S[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Z,de,0,0,Z,de,le,n.NEAREST),c===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&zt.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);const O=i.get(S[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ht(L){return Math.min(a.maxSamples,L.samples)}function ye(L){const S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function at(L){const S=r.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function De(L,S){const Z=L.colorSpace,de=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==_r&&Z!==ci&&(et.getTransfer(Z)===ft?(de!==On||le!==an)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",Z)),S}function ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Me,this.resetTextureUnits=ee,this.getTextureUnits=ce,this.setTextureUnits=he,this.setTexture2D=fe,this.setTexture2DArray=Pe,this.setTexture3D=Ee,this.setTextureCube=be,this.rebindTextures=Ft,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=ye,this.dispose=V}function wv(n,e){function t(i,a=ci){let s;const r=et.getTransfer(a);if(i===an)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wu)return n.BYTE;if(i===Xu)return n.SHORT;if(i===as)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===bt)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===ju)return n.RGB;if(i===On)return n.RGBA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===Ti)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===ir||i===ar||i===sr||i===rr)if(r===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ir)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ir)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ar)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Go||i===Ho||i===Vo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===Ko||i===vr||i===jo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wo||i===Xo)return r===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qo)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return s.COMPRESSED_R11_EAC;if(i===Ko)return s.COMPRESSED_SIGNED_R11_EAC;if(i===vr)return s.COMPRESSED_RG11_EAC;if(i===jo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zo||i===Jo||i===Qo||i===$o||i===el||i===tl||i===nl||i===il||i===al||i===sl||i===rl||i===ol||i===ll||i===cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zo)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jo)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$o)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===dl||i===hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ul)return r===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===xr||i===ml)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ke({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rv extends Ci{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Av,f={},M=t.getContextAttributes();let w=null,_=null;const C=[],R=[],x=new Ne;let T=null,N=null;const D=new An;D.viewport=new rt;const F=new An;F.viewport=new rt;const k=[D,F],q=new Bf;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let fe=C[ne];return fe===void 0&&(fe=new Vr,C[ne]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ne){let fe=C[ne];return fe===void 0&&(fe=new Vr,C[ne]=fe),fe.getGripSpace()},this.getHand=function(ne){let fe=C[ne];return fe===void 0&&(fe=new Vr,C[ne]=fe),fe.getHandSpace()};function H(ne){const fe=R.indexOf(ne.inputSource);if(fe===-1)return;const Pe=C[fe];Pe!==void 0&&(Pe.update(ne.inputSource,ne.frame,l||r),Pe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){a.removeEventListener("select",H),a.removeEventListener("selectstart",H),a.removeEventListener("selectend",H),a.removeEventListener("squeeze",H),a.removeEventListener("squeezestart",H),a.removeEventListener("squeezeend",H),a.removeEventListener("end",Y),a.removeEventListener("inputsourceschange",te);for(let ne=0;ne<C.length;ne++){const fe=R[ne];fe!==null&&(R[ne]=null,C[ne].disconnect(fe))}P=null,V=null,m.reset();for(const ne in f)delete f[ne];if(e.setRenderTarget(w),p=null,u=null,h=null,a=null,_=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),N!==null){const ne=N.camera;ne.fov=N.fov,ne.zoom=N.zoom,ne.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(ne){if(a=ne,a!==null){if(w=e.getRenderTarget(),a.addEventListener("select",H),a.addEventListener("selectstart",H),a.addEventListener("selectend",H),a.addEventListener("squeeze",H),a.addEventListener("squeezestart",H),a.addEventListener("squeezeend",H),a.addEventListener("end",Y),a.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ee=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=M.stencil?di:Ei,Ee=M.stencil?Yi:Zn);const Be={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Be),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Et(u.textureWidth,u.textureHeight,{format:On,type:an,depthTexture:new Ki(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,Pe),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Et(p.framebufferWidth,p.framebufferHeight,{format:On,type:an,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),Me.setContext(a),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ne){for(let fe=0;fe<ne.removed.length;fe++){const Pe=ne.removed[fe],Ee=R.indexOf(Pe);Ee>=0&&(R[Ee]=null,C[Ee].disconnect(Pe))}for(let fe=0;fe<ne.added.length;fe++){const Pe=ne.added[fe];let Ee=R.indexOf(Pe);if(Ee===-1){for(let Be=0;Be<C.length;Be++)if(Be>=R.length){R.push(Pe),Ee=Be;break}else if(R[Be]===null){R[Be]=Pe,Ee=Be;break}if(Ee===-1)break}const be=C[Ee];be&&be.connect(Pe)}}function K(ne,fe){fe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(fe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(a===null)return;let fe=ne.near,Pe=ne.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),q.near=F.near=D.near=fe,q.far=F.far=D.far=Pe,(P!==q.near||V!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,V=q.far),q.layers.mask=ne.layers.mask|6,D.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;const Ee=ne.parent,be=q.cameras;K(q,Ee);for(let Be=0;Be<be.length;Be++)K(be[Be],Ee);q.projectionMatrix.copy(D.projectionMatrix),q.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&ne.isPerspectiveCamera&&(N={camera:ne,fov:ne.fov,zoom:ne.zoom}),ee(ne,q,Ee)};function ee(ne,fe,Pe){Pe===null?ne.matrix.copy(fe.matrixWorld):(ne.matrix.copy(Pe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(fe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(fe.projectionMatrix),ne.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=rs*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(ne){return f[ne]};let ce=null;function he(ne,fe){if(d=fe.getViewerPose(l||r),g=fe,d!==null){const Pe=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ee=!1;Pe.length!==q.cameras.length&&(q.cameras.length=0,Ee=!0);for(let ze=0;ze<Pe.length;ze++){const Qe=Pe[ze];let tt=null;if(p!==null)tt=p.getViewport(Qe);else{const xt=h.getViewSubImage(u,Qe);tt=xt.viewport,ze===0&&(e.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(_))}let qe=k[ze];qe===void 0&&(qe=new An,qe.layers.enable(ze),qe.viewport=new rt,k[ze]=qe),qe.matrix.fromArray(Qe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Qe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),ze===0&&(q.matrix.copy(qe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ee===!0&&q.cameras.push(qe)}const be=a.enabledFeatures;if(be&&be.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const ze=h.getDepthInformation(Pe[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,a.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ze=0;ze<Pe.length;ze++){const Qe=Pe[ze].camera;if(Qe){let tt=f[Qe];tt||(tt=new hd,f[Qe]=tt);const qe=h.getCameraImage(Qe);tt.sourceTexture=qe}}}}for(let Pe=0;Pe<C.length;Pe++){const Ee=R[Pe],be=C[Pe];Ee!==null&&be!==void 0&&be.update(Ee,fe,l||r)}ce&&ce(ne,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),g=null}const Me=new xd;Me.setAnimationLoop(he),this.setAnimationLoop=function(ne){ce=ne},this.dispose=function(){}}}const Cv=new dt,Rd=new Ge;Rd.set(-1,0,0,0,1,0,0,0,1);function Pv(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,fd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,M,w,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,M,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Yt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Yt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Lv(n,e,t,i){let a={},s={};function r(M,w){const _=w.program;i.uniformBlockBinding(M,_,a[M.id])}function o(M,w){let _=a[M.id];_===void 0&&(g(M),_=c(M),a[M.id]=_,M.addEventListener("dispose",m));const C=w.program;i.updateUBOMapping(M,C);const R=e.render.frame;s[M.id]!==R&&(l(M),s[M.id]=R)}function c(M){const w=n.createBuffer(),_=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(M){const w=a[M.id],_=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,x=_.length;R<x;R++){const T=_[R];if(Array.isArray(T))for(let N=0,D=T.length;N<D;N++)d(T[N],R,N,C);else d(T,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,w,_,C){if(u(M,w,_,C)===!0){const R=M.__offset,x=M.value;if(Array.isArray(x)){let T=0;for(let N=0;N<x.length;N++){const D=x[N],F=v(D,!0);h(D,M.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}function h(M,w,_){typeof M=="number"||typeof M=="boolean"?w[_]=M:M.isMatrix3?(w[_]=M.elements[0],w[_+1]=M.elements[1],w[_+2]=M.elements[2],w[_+3]=0,w[_+4]=M.elements[3],w[_+5]=M.elements[4],w[_+6]=M.elements[5],w[_+7]=0,w[_+8]=M.elements[6],w[_+9]=M.elements[7],w[_+10]=M.elements[8],w[_+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-_),_):M.toArray(w,_)}function u(M,w,_,C){const R=M.value,x=w+"_"+_;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);const T=C[x];let N=!1;for(let D=0;D<R.length;D++)p(R[D],T,D)===!0&&(N=!0);return N}return p(R,C,x)}function p(M,w,_){if(w[_]===void 0)return typeof M=="number"||typeof M=="boolean"?w[_]=M:ArrayBuffer.isView(M)?w[_]=M.slice():w[_]=M.clone(),!0;{const C=w[_];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function g(M){const w=M.uniforms;let _=0;const C=16;for(let x=0,T=w.length;x<T;x++){const N=Array.isArray(w[x])?w[x]:[w[x]];for(let D=0,F=N.length;D<F;D++){const k=N[D],q=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(w[x])||Array.isArray(k.value);let V=_;for(let Y=0,te=q.length;Y<te;Y++){const K=q[Y],ee=v(K,P),ce=_%C,he=ce%ee.boundary,Me=ce+he;_+=he,Me!==0&&C-Me<ee.storage&&(_+=C-Me),Y===0&&(V=_),_+=ee.storage}const H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((_-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}const R=_%C;return R>0&&(_+=C-R),M.__size=_,M.__cache={},this}function v(M,w){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){const w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function f(){for(const M in a)n.deleteBuffer(a[M]);a={},s={}}return{bind:r,update:o,dispose:f}}const Dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hn=null;function Nv(){return Hn===null&&(Hn=new ds(Dv,16,16,Ti,bt),Hn.name="DFG_LUT",Hn.minFilter=qt,Hn.magFilter=qt,Hn.wrapS=Kn,Hn.wrapT=Kn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class Uv{constructor(e={}){const{canvas:t=Hh(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=p,m=new Set([jl,Kl,Yl]),f=new Set([an,Zn,as,Yi,Xl,ql]),M=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let C=null,R=null;const x=[],T=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let F=!1,k=null,q=null,P=null,V=null;this._outputColorSpace=_n;let H=0,Y=0,te=null,K=-1,ee=null;const ce=new rt,he=new rt;let Me=null;const ne=new Ze(0);let fe=0,Pe=t.width,Ee=t.height,be=1,Be=null,nt=null;const ze=new rt(0,0,Pe,Ee),Qe=new rt(0,0,Pe,Ee);let tt=!1;const qe=new os,xt=new nc;let mt=!1,yt=!1;const je=new dt,Kt=new U,gt=new rt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Bt(){return te===null?be:1}let W=i;function zt(y,z){return t.getContext(y,z)}let Oe,ht,ye,at,De,ke,L,S,Z,de,le,ge,_e,se,re,ve,O,oe,ie,we,me,Se,Fe;try{const y={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Re,!1),W===null){const z="webgl2";if(W=zt(z,y),W===null)throw zt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ct("WebGLRenderer: "+y.message),y}function Ye(){Oe=new Fm(W),Oe.init(),me=new wv(W,Oe),ht=new Tm(W,Oe,e,me),ye=new bv(W,Oe),ht.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),q=W.createFramebuffer(),P=W.createFramebuffer(),V=W.createFramebuffer(),at=new km(W),De=new lv,ke=new yv(W,Oe,ye,De,ht,me,at),L=new Om(D),S=new Hf(W),Se=new wm(W,S),Z=new Bm(W,S,at,Se),de=new Hm(W,Z,S,Se,at),oe=new Gm(W,ht,ke),re=new Am(De),le=new ov(D,L,Oe,ht,Se,re),ge=new Pv(D,De),_e=new uv,se=new gv(Oe),O=new ym(D,L,ye,de,g,c),ve=new Sv(D,de,ht),Fe=new Lv(W,at,ht,ye),ie=new Em(W,Oe,at),we=new zm(W,Oe,at),at.programs=le.programs,D.capabilities=ht,D.extensions=Oe,D.properties=De,D.renderLists=_e,D.shadowMap=ve,D.state=ye,D.info=at}v!==an&&(N=new Wm(v,t.width,t.height,o,a,s));const pe=new Rv(D,W);this.xr=pe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const y=Oe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Oe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(y){y!==void 0&&(be=y,this.setSize(Pe,Ee,!1))},this.getSize=function(y){return y.set(Pe,Ee)},this.setSize=function(y,z,b=!0){if(pe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=y,Ee=z,t.width=Math.floor(y*be),t.height=Math.floor(z*be),b===!0&&(t.style.width=y+"px",t.style.height=z+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,z)},this.getDrawingBufferSize=function(y){return y.set(Pe*be,Ee*be).floor()},this.setDrawingBufferSize=function(y,z,b){Pe=y,Ee=z,be=b,t.width=Math.floor(y*b),t.height=Math.floor(z*b),this.setViewport(0,0,y,z)},this.setEffects=function(y){if(v===an){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let z=0;z<y.length;z++)if(y[z].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ce)},this.getViewport=function(y){return y.copy(ze)},this.setViewport=function(y,z,b,E){y.isVector4?ze.set(y.x,y.y,y.z,y.w):ze.set(y,z,b,E),ye.viewport(ce.copy(ze).multiplyScalar(Bt()).round())},this.getScissor=function(y){return y.copy(Qe)},this.setScissor=function(y,z,b,E){y.isVector4?Qe.set(y.x,y.y,y.z,y.w):Qe.set(y,z,b,E),ye.scissor(he.copy(Qe).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(y){ye.setScissorTest(tt=y)},this.setOpaqueSort=function(y){Be=y},this.setTransparentSort=function(y){nt=y},this.getClearColor=function(y){return y.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(y=!0,z=!0,b=!0){let E=0;if(y){let A=!1;if(te!==null){const X=te.texture.format;A=m.has(X)}if(A){const X=te.texture.type,J=f.has(X),I=O.getClearColor(),B=O.getClearAlpha(),Q=I.r,ae=I.g,j=I.b;J?(M[0]=Q,M[1]=ae,M[2]=j,M[3]=B,W.clearBufferuiv(W.COLOR,0,M)):(w[0]=Q,w[1]=ae,w[2]=j,w[3]=B,W.clearBufferiv(W.COLOR,0,w))}else E|=W.COLOR_BUFFER_BIT}z&&(E|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),b&&(E|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E!==0&&W.clear(E)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),O.dispose(),_e.dispose(),se.dispose(),ke.dispose(),De.dispose(),L.dispose(),de.dispose(),Z.dispose(),Se.dispose(),Fe.dispose(),le.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Pa),pe.removeEventListener("sessionend",La),bn.stop()};function Ue(y){y.preventDefault(),Ec("WebGLRenderer: Context Lost."),F=!0}function We(){Ec("WebGLRenderer: Context Restored."),F=!1;const y=at.autoReset,z=ve.enabled,b=ve.autoUpdate,E=ve.needsUpdate,A=ve.type;Ye(),at.autoReset=y,ve.enabled=z,ve.autoUpdate=b,ve.needsUpdate=E,ve.type=A}function Re(y){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function st(y){const z=y.target;z.removeEventListener("dispose",st),At(z)}function At(y){hn(y),De.remove(y)}function hn(y){const z=De.get(y).programs;z!==void 0&&(z.forEach(function(b){le.releaseProgram(b)}),y.isShaderMaterial&&le.releaseShaderCache(y))}this.renderBufferDirect=function(y,z,b,E,A,X){z===null&&(z=Tt);const J=A.isMesh&&A.matrixWorld.determinantAffine()<0,I=Cn(y,z,b,E,A);ye.setMaterial(E,J);let B=b.index,Q=1;if(E.wireframe===!0){if(B=Z.getWireframeAttribute(b),B===void 0)return;Q=2}const ae=b.drawRange,j=b.attributes.position;let G=ae.start*Q,$=(ae.start+ae.count)*Q;X!==null&&(G=Math.max(G,X.start*Q),$=Math.min($,(X.start+X.count)*Q)),B!==null?(G=Math.max(G,0),$=Math.min($,B.count)):j!=null&&(G=Math.max(G,0),$=Math.min($,j.count));const xe=$-G;if(xe<0||xe===1/0)return;Se.setup(A,E,I,b,B);let Te,Ce=ie;if(B!==null&&(Te=S.get(B),Ce=we,Ce.setIndex(Te)),A.isMesh)E.wireframe===!0?(ye.setLineWidth(E.wireframeLinewidth*Bt()),Ce.setMode(W.LINES)):Ce.setMode(W.TRIANGLES);else if(A.isLine){let Ie=E.linewidth;Ie===void 0&&(Ie=1),ye.setLineWidth(Ie*Bt()),A.isLineSegments?Ce.setMode(W.LINES):A.isLineLoop?Ce.setMode(W.LINE_LOOP):Ce.setMode(W.LINE_STRIP)}else A.isPoints?Ce.setMode(W.POINTS):A.isSprite&&Ce.setMode(W.TRIANGLES);if(A.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{const Ie=A._multiDrawStarts,ue=A._multiDrawCounts,ot=A._multiDrawCount,He=B?S.get(B).bytesPerElement:1,Vt=De.get(E).currentProgram.getUniforms();for(let Pt=0;Pt<ot;Pt++)Vt.setValue(W,"_gl_DrawID",Pt),Ce.render(Ie[Pt]/He,ue[Pt])}else if(A.isInstancedMesh)Ce.renderInstances(G,xe,A.count);else if(b.isInstancedBufferGeometry){const Ie=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,ue=Math.min(b.instanceCount,Ie);Ce.renderInstances(G,xe,ue)}else Ce.render(G,xe)};function Di(y,z,b,E){k!==null&&y.isNodeMaterial&&k.setObject(E,y),mt===!0&&re.setState(y,b,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,xi(y,z,E),y.side=qi,y.needsUpdate=!0,xi(y,z,E),y.side=un):xi(y,z,E)}this.compile=function(y,z,b=null){b===null&&(b=y),k!==null&&k.renderStart(y,z,b),R=se.get(b),R.init(z),T.push(R),b.traverseVisible(function(A){A.isLight&&A.layers.test(z.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),y!==b&&y.traverseVisible(function(A){A.isLight&&A.layers.test(z.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),R.setupLights(),k!==null&&k.updateLights(R.state.lightsArray),yt=this.localClippingEnabled,mt=re.init(this.clippingPlanes,yt),mt===!0&&re.setGlobalState(this.clippingPlanes,z),k!==null&&ve.render(R.state.shadowsArray,b,z);const E=new Set;return y.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;const X=A.material;if(X)if(Array.isArray(X))for(let J=0;J<X.length;J++){const I=X[J];Di(I,b,z,A),E.add(I)}else Di(X,b,z,A),E.add(X)}),R=T.pop(),k!==null&&k.renderEnd(),E},this.compileAsync=function(y,z,b=null){const E=this.compile(y,z,b);return new Promise(A=>{function X(){if(E.forEach(function(J){const B=De.get(J).currentProgram;(B===void 0||B.isReady())&&E.delete(J)}),E.size===0){A(y);return}setTimeout(X,10)}Oe.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let Ji=null;function ms(y){Ji&&Ji(y)}function Pa(){bn.stop()}function La(){bn.start()}const bn=new xd;bn.setAnimationLoop(ms),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(y){Ji=y,pe.setAnimationLoop(y),y===null?bn.stop():bn.start()},pe.addEventListener("sessionstart",Pa),pe.addEventListener("sessionend",La),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(y,z);const b=pe.enabled===!0&&pe.isPresenting===!0,E=N!==null&&(te===null||b)&&N.begin(D,te);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,z,te),R=se.get(y,T.length),R.init(z),R.state.textureUnits=ke.getTextureUnits(),T.push(R),je.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?xt.setFromArrayCamera(z):qe.setFromProjectionMatrix(je,Fn,z.reversedDepth),yt=this.localClippingEnabled,mt=re.init(this.clippingPlanes,yt),C=_e.get(y,x.length),C.init(),x.push(C),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const J=D.xr.getDepthSensingMesh();J!==null&&yn(J,z,-1/0,D.sortObjects)}yn(y,z,0,D.sortObjects),C.finish(),k!==null&&k.updateLights(R.state.lightsArray),D.sortObjects===!0&&C.sort(Be,nt),Ft=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ft&&O.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),mt===!0&&re.beginShadows();const A=R.state.shadowsArray;if(ve.render(A,y,z),mt===!0&&re.endShadows(),(E&&N.hasRenderPass())===!1){const J=C.opaque,I=C.transmissive;if(R.setupLights(),z.isArrayCamera){const B=z.cameras;if(I.length>0)for(let Q=0,ae=B.length;Q<ae;Q++){const j=B[Q];gs(J,I,y,j)}Ft&&O.render(y);for(let Q=0,ae=B.length;Q<ae;Q++){const j=B[Q];Ni(C,y,j,j.viewport)}}else I.length>0&&gs(J,I,y,z),Ft&&O.render(y),Ni(C,y,z)}te!==null&&Y===0&&(ke.updateMultisampleRenderTarget(te),ke.updateRenderTargetMipmap(te)),E&&N.end(D),y.isScene===!0&&y.onAfterRender(D,y,z),Se.resetDefaultState(),K=-1,ee=null,T.pop(),T.length>0?(R=T[T.length-1],ke.setTextureUnits(R.state.textureUnits),mt===!0&&re.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,k!==null&&k.renderEnd()};function yn(y,z,b,E){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)b=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){const J=z.isArrayCamera?xt:qe;if(!y.frustumCulled||y.intersectsFrustum(J)){E&&gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(je);const I=de.update(y),B=y.material;B.visible&&C.push(y,I,B,b,gt.z,null,z)}}else if(y.isMesh||y.isLine||y.isPoints){const J=z.isArrayCamera?xt:qe;if(!y.frustumCulled||y.intersectsFrustum(J)){const I=de.update(y),B=y.material;if(E&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),gt.copy(y.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),gt.copy(I.boundingSphere.center)),gt.applyMatrix4(y.matrixWorld).applyMatrix4(je)),Array.isArray(B)){const Q=I.groups;for(let ae=0,j=Q.length;ae<j;ae++){const G=Q[ae],$=B[G.materialIndex];$&&$.visible&&C.push(y,I,$,b,gt.z,G,z)}}else B.visible&&C.push(y,I,B,b,gt.z,null,z)}}}const X=y.children;for(let J=0,I=X.length;J<I;J++)yn(X[J],z,b,E)}function Ni(y,z,b,E){const{opaque:A,transmissive:X,transparent:J}=y;R.setupLightsView(b),mt===!0&&re.setGlobalState(D.clippingPlanes,b),E&&ye.viewport(ce.copy(E)),A.length>0&&fn(A,z,b),X.length>0&&fn(X,z,b),J.length>0&&fn(J,z,b),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function gs(y,z,b,E){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[E.id]===void 0){const G=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[E.id]=new Et(1,1,{generateMipmaps:!0,type:G?bt:an,minFilter:ui,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const X=R.state.transmissionRenderTarget[E.id],J=E.viewport||ce;X.setSize(J.z*D.transmissionResolutionScale,J.w*D.transmissionResolutionScale);const I=D.getRenderTarget(),B=D.getActiveCubeFace(),Q=D.getActiveMipmapLevel();D.setRenderTarget(X),D.getClearColor(ne),fe=D.getClearAlpha(),fe<1&&D.setClearColor(16777215,.5),D.clear(),Ft&&O.render(b);const ae=D.toneMapping;D.toneMapping=hi;const j=E.viewport;if(E.viewport!==void 0&&(E.viewport=void 0),R.setupLightsView(E),mt===!0&&re.setGlobalState(D.clippingPlanes,E),fn(y,b,E),ke.updateMultisampleRenderTarget(X),ke.updateRenderTargetMipmap(X),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let G=!1;for(let $=0,xe=z.length;$<xe;$++){const Te=z[$],{object:Ce,geometry:Ie,material:ue,group:ot}=Te;if(ue.side===un&&Ce.layers.test(E.layers)){const He=ue.side;ue.side=Yt,ue.needsUpdate=!0,vi(Ce,b,E,Ie,ue,ot),ue.side=He,ue.needsUpdate=!0,G=!0}}G===!0&&(ke.updateMultisampleRenderTarget(X),ke.updateRenderTargetMipmap(X))}D.setRenderTarget(I,B,Q),D.setClearColor(ne,fe),j!==void 0&&(E.viewport=j),D.toneMapping=ae}function fn(y,z,b){const E=z.isScene===!0?z.overrideMaterial:null;for(let A=0,X=y.length;A<X;A++){const J=y[A],{object:I,geometry:B,group:Q}=J;let ae=J.material;ae.allowOverride===!0&&E!==null&&(ae=E),I.layers.test(b.layers)&&vi(I,z,b,B,ae,Q)}}function vi(y,z,b,E,A,X){k!==null&&A.isNodeMaterial&&k.setObject(y,A),y.onBeforeRender(D,z,b,E,A,X),y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),A.onBeforeRender(D,z,b,E,y,X),A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=Yt,A.needsUpdate=!0,D.renderBufferDirect(b,z,E,A,y,X),A.side=qi,A.needsUpdate=!0,D.renderBufferDirect(b,z,E,A,y,X),A.side=un):D.renderBufferDirect(b,z,E,A,y,X),y.onAfterRender(D,z,b,E,A,X)}function Ui(y){let z=0;for(const b of y)b.texture!==null&&z++;return z}function xi(y,z,b){z.isScene!==!0&&(z=Tt);const E=De.get(y),A=R.state.lights,X=R.state.shadowsArray,J=A.state.version,I=le.getParameters(y,A.state,X,z,b,R.state.lightProbeGridArray),B=le.getProgramCacheKey(I);let Q=E.programs;E.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,E.fog=z.fog;const ae=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;E.envMap=L.get(y.envMap||E.environment,ae),E.envMapRotation=E.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,Q===void 0&&(y.addEventListener("dispose",st),Q=new Map,E.programs=Q,E.programVariants=new Map);let j=Q.get(B);if(j!==void 0){if(E.currentProgram===j&&E.lightsStateVersion===J)return Ii(y,I),j}else I.uniforms=le.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,b,I),y.onBeforeCompile(I,D),j=le.acquireProgram(I,B),Q.set(B,j),E.uniforms=I.uniforms;const G=E.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(G.clippingPlanes=re.uniform),Ii(y,I),E.needsLights=Fi(y),E.lightsStateVersion=J,E.needsLights&&(G.ambientLightColor.value=A.state.ambient,G.lightProbe.value=A.state.probe,G.sunLights.value=A.state.sun,G.sunLightShadows.value=A.state.sunShadow,G.directionalLights.value=A.state.directional,G.directionalLightShadows.value=A.state.directionalShadow,G.spotLights.value=A.state.spot,G.spotLightShadows.value=A.state.spotShadow,G.rectAreaLights.value=A.state.rectArea,G.ltc_1.value=A.state.rectAreaLTC1,G.ltc_2.value=A.state.rectAreaLTC2,G.pointLights.value=A.state.point,G.pointLightShadows.value=A.state.pointShadow,G.hemisphereLights.value=A.state.hemi,G.sunShadowMatrix.value=A.state.sunShadowMatrix,G.sunShadowCascade.value=A.state.sunShadowCascade,G.directionalShadowMatrix.value=A.state.directionalShadowMatrix,G.spotLightMatrix.value=A.state.spotLightMatrix,G.spotLightMap.value=A.state.spotLightMap,G.pointShadowMatrix.value=A.state.pointShadowMatrix),E.numLightProbeGrids=Ui(R.state.lightProbeGridArray),E.currentProgram=j,E.uniformsList=null,j}function vs(y,z,b,E,A){const X=De.get(y),J=X.currentProgram.id+","+E+","+A;let I=X.programVariants.get(J);return I===void 0?(I=xi(y,z,b),X.programVariants.set(J,I)):(X.currentProgram=I,X.uniformsList=null,X.outputColorSpace=E,X.toneMapping=A),I}function ln(y){if(y.uniformsList===null){const z=y.currentProgram.getUniforms();y.uniformsList=lr.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function Ii(y,z){const b=De.get(y);b.outputColorSpace=z.outputColorSpace,b.batching=z.batching,b.batchingColor=z.batchingColor,b.instancing=z.instancing,b.instancingColor=z.instancingColor,b.instancingMorph=z.instancingMorph,b.skinning=z.skinning,b.morphTargets=z.morphTargets,b.morphNormals=z.morphNormals,b.morphColors=z.morphColors,b.morphTargetsCount=z.morphTargetsCount,b.numClippingPlanes=z.numClippingPlanes,b.numIntersection=z.numClipIntersection,b.vertexAlphas=z.vertexAlphas,b.vertexTangents=z.vertexTangents,b.toneMapping=z.toneMapping}function Cn(y,z,b,E,A){z.isScene!==!0&&(z=Tt),ke.resetTextureUnits();const X=z.fog,J=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,I=te===null?D.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:et.workingColorSpace,B=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Q=L.get(E.envMap||J,B),ae=E.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,j=!!b.attributes.tangent&&(!!E.normalMap||E.anisotropy>0),G=!!b.morphAttributes.position,$=!!b.morphAttributes.normal,xe=!!b.morphAttributes.color;let Te=hi;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Te=D.toneMapping);const Ce=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,Ie=Ce!==void 0?Ce.length:0,ue=De.get(E),ot=R.state.lights;if(mt===!0&&(yt===!0||y!==ee)){const Mt=y===ee&&E.id===K;re.setState(E,y,Mt)}let He=!1,Vt=!1;E.version===ue.__version?ue.needsLights&&ue.lightsStateVersion!==ot.state.version||A.isBatchedMesh&&ue.batching===!1||!A.isBatchedMesh&&ue.batching===!0||A.isBatchedMesh&&ue.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&ue.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&ue.instancing===!1||!A.isInstancedMesh&&ue.instancing===!0||A.isSkinnedMesh&&ue.skinning===!1||!A.isSkinnedMesh&&ue.skinning===!0||A.isInstancedMesh&&ue.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&ue.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&ue.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&ue.instancingMorph===!1&&A.morphTexture!==null||ue.envMap!==Q||E.fog===!0&&ue.fog!==X||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==re.numPlanes||ue.numIntersection!==re.numIntersection)||ue.vertexAlphas!==ae||ue.vertexTangents!==j||ue.morphTargets!==G||ue.morphNormals!==$||ue.morphColors!==xe||ue.morphTargetsCount!==Ie||ue.numLightProbeGrids!==Ui(R.state.lightProbeGridArray)?He=!0:(ue.outputColorSpace!==I||ue.toneMapping!==Te)&&(Vt=!0):(He=!0,ue.__version=E.version);let Pt=ue.currentProgram;(He===!0||Vt===!0)&&(Pt=Vt===!0?vs(E,z,A,I,Te):xi(E,z,A),k&&E.isNodeMaterial&&k.onUpdateProgram(E,Pt,ue));let pn=!1,en=!1,wn=!1;const it=Pt.getUniforms(),Wt=ue.uniforms;if(ye.useProgram(Pt.program)&&(pn=!0,en=!0,wn=!0),E.id!==K&&(K=E.id,en=!0),pn||ee!==y){ye.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),it.setValue(W,"projectionMatrix",y.projectionMatrix),it.setValue(W,"viewMatrix",y.matrixWorldInverse);const kt=it.map.cameraPosition;kt!==void 0&&kt.setValue(W,Kt.setFromMatrixPosition(y.matrixWorld)),ht.logarithmicDepthBuffer&&it.setValue(W,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(E.isMeshPhongMaterial||E.isMeshToonMaterial||E.isMeshLambertMaterial||E.isMeshBasicMaterial||E.isMeshStandardMaterial||E.isShaderMaterial)&&it.setValue(W,"isOrthographic",y.isOrthographicCamera===!0),ee!==y&&(ee=y,en=!0,wn=!0)}if(ue.needsLights&&(ot.state.sunShadowMap.length>0&&it.setValue(W,"sunShadowMap",ot.state.sunShadowMap,ke),ot.state.directionalShadowMap.length>0&&it.setValue(W,"directionalShadowMap",ot.state.directionalShadowMap,ke),ot.state.spotShadowMap.length>0&&it.setValue(W,"spotShadowMap",ot.state.spotShadowMap,ke),ot.state.pointShadowMap.length>0&&it.setValue(W,"pointShadowMap",ot.state.pointShadowMap,ke)),A.isSkinnedMesh){it.setOptional(W,A,"bindMatrix"),it.setOptional(W,A,"bindMatrixInverse");const Mt=A.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),it.setValue(W,"boneTexture",Mt.boneTexture,ke))}A.isBatchedMesh&&(it.setOptional(W,A,"batchingTexture"),it.setValue(W,"batchingTexture",A._matricesTexture,ke),it.setOptional(W,A,"batchingIdTexture"),it.setValue(W,"batchingIdTexture",A._indirectTexture,ke),it.setOptional(W,A,"batchingColorTexture"),A._colorsTexture!==null&&it.setValue(W,"batchingColorTexture",A._colorsTexture,ke));const Pn=b.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&oe.update(A,b,Pt),(en||ue.receiveShadow!==A.receiveShadow)&&(ue.receiveShadow=A.receiveShadow,it.setValue(W,"receiveShadow",A.receiveShadow)),(E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial)&&E.envMap===null&&z.environment!==null&&(Wt.envMapIntensity.value=z.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Nv()),en){if(it.setValue(W,"toneMappingExposure",D.toneMappingExposure),ue.needsLights&&Oi(Wt,wn),X&&E.fog===!0&&ge.refreshFogUniforms(Wt,X),ge.refreshMaterialUniforms(Wt,E,be,Ee,R.state.transmissionRenderTarget[y.id]),ue.needsLights&&ue.numLightProbeGrids>0){const Mt=_;let kt=0;for(const Qn of R.state.lightProbeGridArray)Qn.texture!==null&&(Mt.textures[kt]=Qn.texture,Mt.min[kt]=Qn.boundingBox.min,Mt.max[kt]=Qn.boundingBox.max,Mt.resolution[kt]=Qn.resolution,kt++);for(const Qn in Mt)Mt[Qn].length=kt;Wt.probesSH.value=Mt.textures,Wt.probesMin.value=Mt.min,Wt.probesMax.value=Mt.max,Wt.probesResolution.value=Mt.resolution}lr.upload(W,ln(ue),Wt,ke)}if(E.isShaderMaterial&&E.uniformsNeedUpdate===!0&&(lr.upload(W,ln(ue),Wt,ke),E.uniformsNeedUpdate=!1),E.isSpriteMaterial&&it.setValue(W,"center",A.center),it.setValue(W,"modelViewMatrix",A.modelViewMatrix),it.setValue(W,"normalMatrix",A.normalMatrix),it.setValue(W,"modelMatrix",A.matrixWorld),E.uniformsGroups!==void 0){const Mt=E.uniformsGroups;for(let kt=0,Qn=Mt.length;kt<Qn;kt++){const _c=Mt[kt];Fe.update(_c,Pt),Fe.bind(_c,Pt)}}return Pt}function Oi(y,z){y.ambientLightColor.needsUpdate=z,y.lightProbe.needsUpdate=z,y.sunLights.needsUpdate=z,y.sunLightShadows.needsUpdate=z,y.directionalLights.needsUpdate=z,y.directionalLightShadows.needsUpdate=z,y.pointLights.needsUpdate=z,y.pointLightShadows.needsUpdate=z,y.spotLights.needsUpdate=z,y.spotLightShadows.needsUpdate=z,y.rectAreaLights.needsUpdate=z,y.hemisphereLights.needsUpdate=z}function Fi(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(y,z,b){const E=De.get(y);E.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,E.__autoAllocateDepthBuffer===!1&&(E.__useRenderToTexture=!1),De.get(y.texture).__webglTexture=z,De.get(y.depthTexture).__webglTexture=E.__autoAllocateDepthBuffer?void 0:b,E.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,z){const b=De.get(y);b.__webglFramebuffer=z,b.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(y,z=0,b=0){te=y,H=z,Y=b;let E=null,A=!1,X=!1;if(y){const I=De.get(y);if(I.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(W.FRAMEBUFFER,I.__webglFramebuffer),ce.copy(y.viewport),he.copy(y.scissor),Me=y.scissorTest,ye.viewport(ce),ye.scissor(he),ye.setScissorTest(Me),K=-1;return}else if(I.__webglFramebuffer===void 0)ke.setupRenderTarget(y);else if(I.__hasExternalTextures)ke.rebindTextures(y,De.get(y.texture).__webglTexture,De.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const ae=y.depthTexture;if(I.__boundDepthTexture!==ae){if(ae!==null&&De.has(ae)&&(y.width!==ae.image.width||y.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(y)}}const B=y.texture;(B.isData3DTexture||B.isDataArrayTexture||B.isCompressedArrayTexture)&&(X=!0);const Q=De.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Q[z])?E=Q[z][b]:E=Q[z],A=!0):y.samples>0&&ke.useMultisampledRTT(y)===!1?E=De.get(y).__webglMultisampledFramebuffer:Array.isArray(Q)?E=Q[b]:E=Q,ce.copy(y.viewport),he.copy(y.scissor),Me=y.scissorTest}else ce.copy(ze).multiplyScalar(be).floor(),he.copy(Qe).multiplyScalar(be).floor(),Me=tt;if(b!==0&&(E=q),ye.bindFramebuffer(W.FRAMEBUFFER,E)&&ye.drawBuffers(y,E),ye.viewport(ce),ye.scissor(he),ye.setScissorTest(Me),A){const I=De.get(y.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,I.__webglTexture,b)}else if(X){const I=z;for(let B=0;B<y.textures.length;B++){const Q=De.get(y.textures[B]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+B,Q.__webglTexture,b,I)}}else if(y!==null&&b!==0){const I=De.get(y.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,I.__webglTexture,b)}K=-1};function Da(y){const z=De.get(y);return(z.__readFormat!==y.format||z.__readType!==y.type)&&(z.__readFormat=y.format,z.__readType=y.type,z.__formatReadable=ht.textureFormatReadable(y.format),z.__typeReadable=ht.textureTypeReadable(y.type)),z}this.readRenderTargetPixels=function(y,z,b,E,A,X,J,I=0){if(!(y&&y.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=De.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&J!==void 0&&(B=B[J],Array.isArray(B)&&(B=B[0])),B){ye.bindFramebuffer(W.FRAMEBUFFER,B);try{const Q=y.textures[I],ae=Q.format,j=Q.type;y.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+I);const G=Da(Q);if(G.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(G.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=y.width-E&&b>=0&&b<=y.height-A&&W.readPixels(z,b,E,A,me.convert(ae),me.convert(j),X)}finally{const Q=te!==null?De.get(te).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(y,z,b,E,A,X,J,I=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=De.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&J!==void 0&&(B=B[J],Array.isArray(B)&&(B=B[0])),B)if(z>=0&&z<=y.width-E&&b>=0&&b<=y.height-A){ye.bindFramebuffer(W.FRAMEBUFFER,B);const Q=y.textures[I],ae=Q.format,j=Q.type;y.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+I);const G=Da(Q);if(G.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(G.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$),W.bufferData(W.PIXEL_PACK_BUFFER,X.byteLength,W.STREAM_READ),W.readPixels(z,b,E,A,me.convert(ae),me.convert(j),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const xe=te!==null?De.get(te).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,xe);const Te=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Vh(W,Te,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,X),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer($),W.deleteSync(Te),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,z=null,b=0){const E=Math.pow(2,-b),A=Math.floor(y.image.width*E),X=Math.floor(y.image.height*E),J=z!==null?z.x:0,I=z!==null?z.y:0;ke.setTexture2D(y,0),W.copyTexSubImage2D(W.TEXTURE_2D,b,0,0,J,I,A,X),ye.unbindTexture()},this.copyTextureToTexture=function(y,z,b=null,E=null,A=0,X=0){let J,I,B,Q,ae,j,G,$,xe;const Te=y.isCompressedTexture?y.mipmaps[X]:y.image;if(b!==null)J=b.max.x-b.min.x,I=b.max.y-b.min.y,B=b.isBox3?b.max.z-b.min.z:1,Q=b.min.x,ae=b.min.y,j=b.isBox3?b.min.z:0;else{const it=Math.pow(2,-A);J=Math.floor(Te.width*it),I=Math.floor(Te.height*it),y.isDataArrayTexture?B=Te.depth:y.isData3DTexture?B=Math.floor(Te.depth*it):B=1,Q=0,ae=0,j=0}E!==null?(G=E.x,$=E.y,xe=E.z):(G=0,$=0,xe=0);const Ce=me.convert(z.format),Ie=me.convert(z.type);let ue;z.isData3DTexture?(ke.setTexture3D(z,0),ue=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ke.setTexture2DArray(z,0),ue=W.TEXTURE_2D_ARRAY):(ke.setTexture2D(z,0),ue=W.TEXTURE_2D),ye.activeTexture(W.TEXTURE0),ye.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),ye.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ye.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const ot=ye.getParameter(W.UNPACK_ROW_LENGTH),He=ye.getParameter(W.UNPACK_IMAGE_HEIGHT),Vt=ye.getParameter(W.UNPACK_SKIP_PIXELS),Pt=ye.getParameter(W.UNPACK_SKIP_ROWS),pn=ye.getParameter(W.UNPACK_SKIP_IMAGES);ye.pixelStorei(W.UNPACK_ROW_LENGTH,Te.width),ye.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Te.height),ye.pixelStorei(W.UNPACK_SKIP_PIXELS,Q),ye.pixelStorei(W.UNPACK_SKIP_ROWS,ae),ye.pixelStorei(W.UNPACK_SKIP_IMAGES,j);const en=y.isDataArrayTexture||y.isData3DTexture,wn=z.isDataArrayTexture||z.isData3DTexture;if(y.isDepthTexture){const it=De.get(y),Wt=De.get(z),Pn=De.get(it.__renderTarget),Mt=De.get(Wt.__renderTarget);ye.bindFramebuffer(W.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let kt=0;kt<B;kt++)en&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.get(y).__webglTexture,A,j+kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.get(z).__webglTexture,X,xe+kt)),W.blitFramebuffer(Q,ae,Q+J,ae+I,G,$,G+J,$+I,W.DEPTH_BUFFER_BIT,W.NEAREST);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(A!==0||y.isRenderTargetTexture||De.has(y)){const it=De.get(y),Wt=De.get(z);ye.bindFramebuffer(W.READ_FRAMEBUFFER,P),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let Pn=0;Pn<B;Pn++)en?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,it.__webglTexture,A,j+Pn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,it.__webglTexture,A),wn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.__webglTexture,X,xe+Pn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Wt.__webglTexture,X),A!==0?W.blitFramebuffer(Q,ae,Q+J,ae+I,G,$,G+J,$+I,W.COLOR_BUFFER_BIT,W.NEAREST):wn?W.copyTexSubImage3D(ue,X,G,$,xe+Pn,Q,ae,J,I):W.copyTexSubImage2D(ue,X,G,$,Q,ae,J,I);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else wn?y.isDataTexture||y.isData3DTexture?W.texSubImage3D(ue,X,G,$,xe,J,I,B,Ce,Ie,Te.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(ue,X,G,$,xe,J,I,B,Ce,Te.data):W.texSubImage3D(ue,X,G,$,xe,J,I,B,Ce,Ie,Te):y.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,G,$,J,I,Ce,Ie,Te.data):y.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,G,$,Te.width,Te.height,Ce,Te.data):W.texSubImage2D(W.TEXTURE_2D,X,G,$,J,I,Ce,Ie,Te);ye.pixelStorei(W.UNPACK_ROW_LENGTH,ot),ye.pixelStorei(W.UNPACK_IMAGE_HEIGHT,He),ye.pixelStorei(W.UNPACK_SKIP_PIXELS,Vt),ye.pixelStorei(W.UNPACK_SKIP_ROWS,Pt),ye.pixelStorei(W.UNPACK_SKIP_IMAGES,pn),X===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(ue),ye.unbindTexture()},this.initRenderTarget=function(y){De.get(y).__webglFramebuffer===void 0&&ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ke.setTextureCube(y,0):y.isData3DTexture?ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ke.setTexture2DArray(y,0):ke.setTexture2D(y,0),ye.unbindTexture()},this.resetState=function(){H=0,Y=0,te=null,ye.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const xu={type:"change"},ac={type:"start"},Cd={type:"end"},Hs=new ec,_u=new li,Iv=Math.cos(70*St.DEG2RAD),Lt=new U,cn=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oo=1e-6;class Ov extends kf{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:va.ROTATE,MIDDLE:va.DOLLY,RIGHT:va.PAN},this.touches={ONE:ma.ROTATE,TWO:ma.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Jn,this._lastTargetPosition=new U,this._quat=new Jn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jc,this._sphericalDelta=new jc,this._scale=1,this._panOffset=new U,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new U,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bv.bind(this),this._onPointerDown=Fv.bind(this),this._onPointerUp=zv.bind(this),this._onContextMenu=qv.bind(this),this._onMouseWheel=Hv.bind(this),this._onKeyDown=Vv.bind(this),this._onTouchStart=Wv.bind(this),this._onTouchMove=Xv.bind(this),this._onMouseDown=kv.bind(this),this._onMouseMove=Gv.bind(this),this._interceptControlDown=Yv.bind(this),this._interceptControlUp=Kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xu),this.update(),this.state=ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),a<-Math.PI?a+=cn:a>Math.PI&&(a-=cn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Lt.length();r=this._clampDistance(o*this._scale);const c=o-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),r=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Hs.origin.copy(this.object.position),Hs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hs.direction))<Iv?this.object.lookAt(this.target):(_u.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hs.intersectPlane(_u,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oo||this._lastTargetPosition.distanceToSquared(this.target)>oo?(this.dispatchEvent(xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Lt.copy(a).sub(this.target);let s=Lt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=e-i.left,s=t-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Fv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Bv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cd),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case va.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ut.DOLLY;break;case va.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ut.ROTATE}break;case va.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(ac)}function Gv(n){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Hv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(n.preventDefault(),this.dispatchEvent(ac),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cd))}function Vv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Wv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ma.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(n),this.state=ut.TOUCH_ROTATE;break;case ma.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(n),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case ma.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ut.TOUCH_DOLLY_PAN;break;case ma.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(ac)}function Xv(n){switch(this._trackPointer(n),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ut.NONE}}function qv(n){this.enabled!==!1&&n.preventDefault()}function Yv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Wi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jv=new gd(-1,1,1,-1,0,1);class Zv extends Ot{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const Jv=new Zv;class Aa{constructor(e){this._mesh=new vt(Jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sc extends Pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ke?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sn.clone(e.uniforms),this.material=new Ke({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Aa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Mu extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class Qv extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class $v{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Et(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(Wi),this.copyPass.material.blending=Jt,this.timer=new vd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mu!==void 0&&(r instanceof Mu?i=!0:r instanceof Qv&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ex extends Pi{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const tx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ya extends Pi{constructor(e,t=1,i,a){super(),this.strength=t,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Et(s,r,{type:bt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Et(s,r,{type:bt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Et(s,r,{type:bt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}const o=tx;this.highPassUniforms=Sn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ne(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Sn.clone(Wi.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:Wi.vertexShader,fragmentShader:Wi.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new tc,this._fsQuad=new Aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new Ne(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ya.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ya.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const a=[],s=[];for(let r=1;r<e;r+=2){const o=t[r],c=r+1<e?t[r+1]:0,l=o+c;a.push((r*o+(r+1)*c)/l),s.push(l)}return new Ke({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ke({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ya.BlurDirectionX=new Ne(1,0);ya.BlurDirectionY=new Ne(0,1);const Vs={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ne},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new dt},cameraProjectionMatrixInverse:{value:new dt},cameraWorldMatrix:{value:new dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ws={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},lo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function nx(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=ix(e),i=t.length,a=new Uint8Array(i*4);for(let r=0;r<i;++r){const o=t[r],c=2*Math.PI*o/i,l=new U(Math.cos(c),Math.sin(c),0).normalize();a[r*4]=(l.x*.5+.5)*255,a[r*4+1]=(l.y*.5+.5)*255,a[r*4+2]=127,a[r*4+3]=255}const s=new ds(a,e,e);return s.wrapS=gi,s.wrapT=gi,s.needsUpdate=!0,s}function ix(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let a=Math.floor(e/2),s=e-1;for(let r=1;r<=t;){if(a===-1&&s===e?(s=e-2,a=0):(s===e&&(s=0),a<0&&(a=e-1)),i[a*e+s]!==0){s-=2,a++;continue}else i[a*e+s]=r++;s++,a--}return i}const Xs={defines:{SAMPLES:16,SAMPLE_VECTORS:Pd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ne},cameraProjectionMatrixInverse:{value:new dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Pd(n,e,t){const i=ax(n,e,t);let a="vec3[SAMPLES](";for(let s=0;s<n;s++){const r=i[s];a+=`vec3(${r.x}, ${r.y}, ${r.z})${s<n-1?",":")"}`}return a}function ax(n,e,t){const i=[];for(let a=0;a<n;a++){const s=2*Math.PI*e*a/n,r=Math.pow(a/(n-1),t);i.push(new U(Math.cos(s),Math.sin(s),r))}return i}class sx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,a,s;const r=.5*(Math.sqrt(3)-1),o=(e+t)*r,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,h=(c+l)*d,u=c-h,p=l-h,g=e-u,v=t-p;let m,f;g>v?(m=1,f=0):(m=0,f=1);const M=g-m+d,w=v-f+d,_=g-1+2*d,C=v-1+2*d,R=c&255,x=l&255,T=this.perm[R+this.perm[x]]%12,N=this.perm[R+m+this.perm[x+f]]%12,D=this.perm[R+1+this.perm[x+1]]%12;let F=.5-g*g-v*v;F<0?i=0:(F*=F,i=F*F*this._dot(this.grad3[T],g,v));let k=.5-M*M-w*w;k<0?a=0:(k*=k,a=k*k*this._dot(this.grad3[N],M,w));let q=.5-_*_-C*C;return q<0?s=0:(q*=q,s=q*q*this._dot(this.grad3[D],_,C)),70*(i+a+s)}noise3d(e,t,i){let a,s,r,o;const l=(e+t+i)*.3333333333333333,d=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(i+l),p=1/6,g=(d+h+u)*p,v=d-g,m=h-g,f=u-g,M=e-v,w=t-m,_=i-f;let C,R,x,T,N,D;M>=w?w>=_?(C=1,R=0,x=0,T=1,N=1,D=0):M>=_?(C=1,R=0,x=0,T=1,N=0,D=1):(C=0,R=0,x=1,T=1,N=0,D=1):w<_?(C=0,R=0,x=1,T=0,N=1,D=1):M<_?(C=0,R=1,x=0,T=0,N=1,D=1):(C=0,R=1,x=0,T=1,N=1,D=0);const F=M-C+p,k=w-R+p,q=_-x+p,P=M-T+2*p,V=w-N+2*p,H=_-D+2*p,Y=M-1+3*p,te=w-1+3*p,K=_-1+3*p,ee=d&255,ce=h&255,he=u&255,Me=this.perm[ee+this.perm[ce+this.perm[he]]]%12,ne=this.perm[ee+C+this.perm[ce+R+this.perm[he+x]]]%12,fe=this.perm[ee+T+this.perm[ce+N+this.perm[he+D]]]%12,Pe=this.perm[ee+1+this.perm[ce+1+this.perm[he+1]]]%12;let Ee=.6-M*M-w*w-_*_;Ee<0?a=0:(Ee*=Ee,a=Ee*Ee*this._dot3(this.grad3[Me],M,w,_));let be=.6-F*F-k*k-q*q;be<0?s=0:(be*=be,s=be*be*this._dot3(this.grad3[ne],F,k,q));let Be=.6-P*P-V*V-H*H;Be<0?r=0:(Be*=Be,r=Be*Be*this._dot3(this.grad3[fe],P,V,H));let nt=.6-Y*Y-te*te-K*K;return nt<0?o=0:(nt*=nt,o=nt*nt*this._dot3(this.grad3[Pe],Y,te,K)),32*(a+s+r+o)}noise4d(e,t,i,a){const s=this.grad4,r=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,h,u,p,g;const v=(e+t+i+a)*c,m=Math.floor(e+v),f=Math.floor(t+v),M=Math.floor(i+v),w=Math.floor(a+v),_=(m+f+M+w)*l,C=m-_,R=f-_,x=M-_,T=w-_,N=e-C,D=t-R,F=i-x,k=a-T,q=N>D?32:0,P=N>F?16:0,V=D>F?8:0,H=N>k?4:0,Y=D>k?2:0,te=F>k?1:0,K=q+P+V+H+Y+te,ee=r[K][0]>=3?1:0,ce=r[K][1]>=3?1:0,he=r[K][2]>=3?1:0,Me=r[K][3]>=3?1:0,ne=r[K][0]>=2?1:0,fe=r[K][1]>=2?1:0,Pe=r[K][2]>=2?1:0,Ee=r[K][3]>=2?1:0,be=r[K][0]>=1?1:0,Be=r[K][1]>=1?1:0,nt=r[K][2]>=1?1:0,ze=r[K][3]>=1?1:0,Qe=N-ee+l,tt=D-ce+l,qe=F-he+l,xt=k-Me+l,mt=N-ne+2*l,yt=D-fe+2*l,je=F-Pe+2*l,Kt=k-Ee+2*l,gt=N-be+3*l,Tt=D-Be+3*l,Ft=F-nt+3*l,Bt=k-ze+3*l,W=N-1+4*l,zt=D-1+4*l,Oe=F-1+4*l,ht=k-1+4*l,ye=m&255,at=f&255,De=M&255,ke=w&255,L=o[ye+o[at+o[De+o[ke]]]]%32,S=o[ye+ee+o[at+ce+o[De+he+o[ke+Me]]]]%32,Z=o[ye+ne+o[at+fe+o[De+Pe+o[ke+Ee]]]]%32,de=o[ye+be+o[at+Be+o[De+nt+o[ke+ze]]]]%32,le=o[ye+1+o[at+1+o[De+1+o[ke+1]]]]%32;let ge=.6-N*N-D*D-F*F-k*k;ge<0?d=0:(ge*=ge,d=ge*ge*this._dot4(s[L],N,D,F,k));let _e=.6-Qe*Qe-tt*tt-qe*qe-xt*xt;_e<0?h=0:(_e*=_e,h=_e*_e*this._dot4(s[S],Qe,tt,qe,xt));let se=.6-mt*mt-yt*yt-je*je-Kt*Kt;se<0?u=0:(se*=se,u=se*se*this._dot4(s[Z],mt,yt,je,Kt));let re=.6-gt*gt-Tt*Tt-Ft*Ft-Bt*Bt;re<0?p=0:(re*=re,p=re*re*this._dot4(s[de],gt,Tt,Ft,Bt));let ve=.6-W*W-zt*zt-Oe*Oe-ht*ht;return ve<0?g=0:(ve*=ve,g=ve*ve*this._dot4(s[le],W,zt,Oe,ht)),27*(d+h+u+p+g)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,a){return e[0]*t+e[1]*i+e[2]*a}_dot4(e,t,i,a,s){return e[0]*t+e[1]*i+e[2]*a+e[3]*s}}class Wn extends Pi{constructor(e,t,i=512,a=512,s,r,o){super(),this.width=i,this.height=a,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=nx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Et(this.width,this.height,{type:bt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ke({defines:Object.assign({},Vs.defines),uniforms:Sn.clone(Vs.uniforms),vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,blending:Jt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Lf,this.normalMaterial.blending=Jt,this.pdMaterial=new Ke({defines:Object.assign({},Xs.defines),uniforms:Sn.clone(Xs.uniforms),vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ke({defines:Object.assign({},Ws.defines),uniforms:Sn.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader,blending:Jt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ke({uniforms:Sn.clone(Wi.uniforms),vertexShader:Wi.vertexShader,fragmentShader:Wi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Lo,blendDst:Wa,blendEquation:qn,blendSrcAlpha:Po,blendDstAlpha:Wa,blendEquationAlpha:qn}),this.blendMaterial=new Ke({uniforms:Sn.clone(lo.uniforms),vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ol,blendSrc:Lo,blendDst:Wa,blendEquation:qn,blendSrcAlpha:Po,blendDstAlpha:Wa,blendEquationAlpha:qn}),this._fsQuad=new Aa(null),this._originalClearColor=new Ze,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const a=new Ki;a.format=di,a.type=Yi,this.normalRenderTarget=new Et(this.width,this.height,{minFilter:wt,magFilter:wt,type:bt,depthTexture:a})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Pd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Wn.OUTPUT.Off:break;case Wn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Wn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Wn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Wn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Wn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Wn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,a,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,i,a,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,a=t.clearColor||a,s=t.clearAlpha||s,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new sx,i=e*e*4,a=new Uint8Array(i);for(let r=0;r<e;r++)for(let o=0;o<e;o++){const c=r,l=o;a[(r*e+o)*4]=(t.noise(c,l)*.5+.5)*255,a[(r*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,a[(r*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,a[(r*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const s=new ds(a,e,e,On,an);return s.wrapS=gi,s.wrapT=gi,s.needsUpdate=!0,s}}Wn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const qs={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Ys={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},co={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Ne(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class rx extends Pi{constructor(){super(),this._edgesRT=new Et(1,1,{depthBuffer:!1,type:bt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Et(1,1,{depthBuffer:!1,type:bt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ht,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=qt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ht,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=wt,this._searchTexture.minFilter=wt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Sn.clone(qs.uniforms),this._materialEdges=new Ke({defines:Object.assign({},qs.defines),uniforms:this._uniformsEdges,vertexShader:qs.vertexShader,fragmentShader:qs.fragmentShader}),this._uniformsWeights=Sn.clone(Ys.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Ke({defines:Object.assign({},Ys.defines),uniforms:this._uniformsWeights,vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader}),this._uniformsBlend=Sn.clone(co.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Ke({uniforms:this._uniformsBlend,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader}),this._fsQuad=new Aa(null)}render(e,t,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const Ks={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ox extends Pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Sn.clone(Ks.uniforms),this.material=new pd({name:Ks.name,uniforms:this.uniforms,vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader}),this._fsQuad=new Aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ld=1,ls=32,cr={uOcc:{value:Array.from({length:ls},()=>new rt)},uOccN:{value:0}};function _l(n,{color:e=9414880,opacity:t=.5,width:i=1.2,dash:a=0,gap:s=0,angles:r=null}={}){const o=n.length,c=[],l=[],d=[],h=[],u=[],p=[],g=[];let v=0;for(let C=0;C<=o;C++){const R=n[C%o],x=n[(C-1+o)%o],T=n[(C+1)%o];C>0&&(v+=R.distanceTo(n[C-1]));for(const N of[-1,1])c.push(R.x,R.y,R.z),l.push(x.x,x.y,x.z),d.push(T.x,T.y,T.z),h.push(N),u.push(v),p.push(r?Math.abs(r[C%o]):0);C<o&&g.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2)}const m=new Ot;m.setAttribute("position",new pt(c,3)),m.setAttribute("aPrev",new pt(l,3)),m.setAttribute("aNext",new pt(d,3)),m.setAttribute("aSide",new pt(h,1)),m.setAttribute("aDist",new pt(u,1)),m.setAttribute("aT",new pt(p,1)),m.setIndex(g);const f=a+s,M=new Ke({uniforms:{uColor:{value:new Ze(e)},uOpacity:{value:t},uWidth:{value:i},uRes:{value:new Ne(1,1)},...cr,uDash:{value:a},uPeriod:{value:f>0?v/Math.max(1,Math.round(v/f)):0},uSpan:{value:100}},vertexShader:`
      attribute vec3 aPrev, aNext; attribute float aSide, aDist, aT;
      uniform vec2 uRes; uniform float uWidth;
      varying float vSide, vDist, vT; varying vec3 vV;
      void main(){
        vec4 v = modelViewMatrix * vec4(position, 1.0);
        vec3 t = normalize((modelViewMatrix * vec4(aNext, 1.0)).xyz - (modelViewMatrix * vec4(aPrev, 1.0)).xyz);
        // which way the line runs on screen here: the derivative of the perspective projection along its tangent
        vec2 dir = vec2(projectionMatrix[0][0], projectionMatrix[1][1]) * (t.xy * -v.z + v.xy * t.z) * uRes;
        dir = dir / max(length(dir), 1e-6);
        float h = uWidth * 0.5 + 1.0;                                // half-width in pixels, with room for the soft edge
        gl_Position = projectionMatrix * v;
        gl_Position.xy += vec2(-dir.y, dir.x) * aSide * h * 2.0 / uRes * gl_Position.w;
        vSide = aSide * h; vDist = aDist; vT = aT; vV = v.xyz;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity, uWidth, uDash, uPeriod, uSpan;
      uniform vec4 uOcc[${ls}]; uniform int uOccN;
      varying float vSide, vDist, vT; varying vec3 vV;
      void main(){
        float L = length(vV); vec3 dir = vV / L;
        for (int i = 0; i < ${ls}; i++){                         // behind a planet, a moon or the star: not drawn
          if (i >= uOccN) break;
          vec3 c = uOcc[i].xyz; float t = dot(c, dir), q = uOcc[i].w * uOcc[i].w - (dot(c, c) - t * t);
          if (t > 0.0 && q > 0.0 && t - sqrt(q) < L) discard;
        }
        float a = 1.0 - smoothstep(uWidth * 0.5 - 0.5, uWidth * 0.5 + 0.5, abs(vSide));
        if (uPeriod > 0.0) { float m = mod(vDist, uPeriod), w = fwidth(vDist); float on = smoothstep(0.0, w, m) * (1.0 - smoothstep(uDash, uDash + w, m));
          a *= mix(on, uDash / uPeriod, smoothstep(0.3, 1.0, w / uPeriod)); }              // dots too small to draw: an even faint line, not noise
        a *= uOpacity * (1.0 - smoothstep(uSpan * 0.35, uSpan, vT));
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor, a);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:un}),w=new vt(m,M);w.frustumCulled=!1,w.layers.set(Ld);const _=new rt;return w.onBeforeRender=C=>{C.getViewport(_),M.uniforms.uRes.value.set(_.z,_.w)},w}function lx(){const n=r=>{try{return document.createElement("canvas").getContext("webgl2",r)}catch{return null}},e=r=>r?.getExtension("WEBGL_lose_context")?.loseContext(),t=n({});if(!t)return{kind:"none",name:""};const i=t.getExtension("WEBGL_debug_renderer_info"),a=String(i&&t.getParameter(i.UNMASKED_RENDERER_WEBGL)||t.getParameter(t.RENDERER)||"");e(t);let s=/swiftshader|llvmpipe|softpipe|software|basic render|swrast|warp/i.test(a);if(!s){const r=n({failIfMajorPerformanceCaveat:!0});s=!r,e(r)}return{kind:s?"software":"gpu",name:a}}function cx({background:n=5,fov:e=60,near:t=1,far:i=4e4,minDistance:a=5,pixelRatio:s=Math.min(window.devicePixelRatio,1.5),bloom:r={strength:.5,radius:.6,threshold:.95},passes:o={},overlayLayer:c=Ld,onResize:l=null}={}){const d=()=>window.innerWidth,h=()=>window.innerHeight,u=new Uv({antialias:!1,powerPreference:"high-performance"});u.setPixelRatio(s),u.setSize(d(),h()),document.body.appendChild(u.domElement);const p=new $l;p.background=new Ze(n);const g=new An(e,d()/h(),t,i),v=new Ov(g,u.domElement);v.enableDamping=!0,v.minDistance=a;const m=u.getPixelRatio(),f=new $v(u,new Et(d()*m,h()*m,{type:bt})),M=new ex(p,g),w=new Et(d()*m,h()*m,{type:bt,samples:4}),_=new Aa(new Ke({uniforms:{tDiffuse:{value:w.texture}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }",depthTest:!1,depthWrite:!1,blending:Jt,toneMapped:!1}));{const q=M.render.bind(M);M.render=(P,V,H,Y,te)=>{if(!w.samples){q(P,V,H,Y,te);return}q(P,V,w,Y,te),P.setRenderTarget(H),_.render(P)},M.setSize=(P,V)=>w.setSize(P,V)}f.addPass(M);for(const q of o.beforeBloom||[])f.addPass(q);const C=new ya(new Ne(d(),h()),r.strength,r.radius,r.threshold);f.addPass(C);for(const q of o.afterBloom||[])f.addPass(q);f.addPass(new ox);const R=new rx;f.addPass(R);const x=new Wn(p,g,d(),h());x.updateGtaoMaterial({radius:10,distanceExponent:1,thickness:4,scale:1.2,samples:16,distanceFallOff:1}),x.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),x.blendIntensity=1,f.insertPass(x,1);const T=new Set;{const q=x.render.bind(x);x.render=(...P)=>{const V=[];p.traverse(H=>{H.isMesh&&H.visible&&!T.has(H)&&(H.visible=!1,V.push(H))}),q(...P),V.forEach(H=>{H.visible=!0})}}const N={draw(){const q=p.background,P=u.autoClear;p.background=null,u.autoClear=!1,g.layers.set(c),u.setRenderTarget(null),u.render(p,g),g.layers.set(0),p.background=q,u.autoClear=P}};let D=s,F=0;const k=()=>{const q=F>0?Math.min(D,Math.sqrt(F/(d()*h()))):D;return Math.abs(q-u.getPixelRatio())<.001?!1:(u.setPixelRatio(q),f.setPixelRatio(q),!0)};return window.addEventListener("resize",()=>{g.aspect=d()/h(),g.updateProjectionMatrix(),k(),u.setSize(d(),h()),f.setSize(d(),h()),l?.(d(),h())}),l?.(d(),h()),{renderer:u,scene:p,camera:g,controls:v,composer:f,bloom:C,gtao:x,smaa:R,aoSolid:T,overlay:N,pixelRatio:s,render(q=!0){f.render(),q&&N.draw()},setScale(q){D=q,k()&&f.setSize(d(),h())},setPixelBudget(q){F=q,k()&&f.setSize(d(),h())},setMsaa(q){const P=Math.min(q,u.capabilities.maxSamples);P!==w.samples&&(w.samples=P,w.dispose())},setSolids(q){T.clear(),q.traverse(P=>{const V=P.material;P.isMesh&&V&&!V.transparent&&V.blending===xa&&T.add(P)})}}}const ux=new U(0,1,0);function dx(n,e){let t=null,i=null,a=null;const s={approach:0,get focus(){return t},get flying(){return!!i},follow(r,o=2.5){t=r,s.approach=o},release(){t=null,s.approach=0},flyTo({target:r,dir:o,dist:c,dur:l=2.2}){s.release(),i={t:0,dur:l,fromT:e.target.clone(),toT:r.clone(),fromD:n.position.clone().sub(e.target).normalize(),toD:o.clone().normalize(),fromL:n.position.distanceTo(e.target),toL:c}},cancelFlight(){i=null},swingBy(r,o){a={t:0,dur:o,ang:r}},cancelSwing(){a=null},update(r){if(i){const o=i;o.t=Math.min(1,o.t+r/o.dur);const c=o.t<.5?4*o.t**3:1-(-2*o.t+2)**3/2;e.target.lerpVectors(o.fromT,o.toT,c);const l=o.fromD.clone().lerp(o.toD,c).normalize();n.position.copy(e.target).addScaledVector(l,St.lerp(o.fromL,o.toL,c)),o.t>=1&&(i=null)}if(a){const o=a.t/a.dur;a.t=Math.min(a.dur,a.t+r);const c=a.t/a.dur,l=d=>d*d*(3-2*d);n.position.sub(e.target).applyAxisAngle(ux,a.ang*(l(c)-l(o))).add(e.target),c>=1&&(a=null)}if(t){const o=e.target.clone();if(s.approach>0){s.approach-=r;const c=1-Math.exp(-r*4);e.target.lerp(t.pos,c);const l=n.position.clone().sub(o);l.setLength(St.lerp(l.length(),t.dist,c)),n.position.copy(e.target).add(l)}else e.target.copy(t.pos),n.position.add(e.target.clone().sub(o))}n.updateMatrixWorld()}};return s}const js=new U;function hx(n,e,t,i,{radius:a=34}={}){let s=null;const r=(o,c)=>{let l=-1,d=a;return(t()||[]).forEach((h,u)=>{if(js.copy(h.pos).project(e),js.z>1)return;const p=(js.x*.5+.5)*window.innerWidth-o,g=(-js.y*.5+.5)*window.innerHeight-c,v=Math.hypot(p,g);v<d&&(d=v,l=u)}),l};return n.addEventListener("pointerdown",o=>{s=[o.clientX,o.clientY]}),n.addEventListener("pointerup",o=>{if(!s||Math.hypot(o.clientX-s[0],o.clientY-s[1])>5)return;const c=r(o.clientX,o.clientY);c>=0&&i(c)}),n.addEventListener("pointermove",o=>{n.style.cursor=r(o.clientX,o.clientY)>=0?"pointer":""}),{pick:r}}const fx="position:fixed;left:0;top:0;pointer-events:auto;cursor:pointer;color:#fff;opacity:.9;background:rgba(4,6,14,.7);padding:3px 7px;border-radius:4px;font:11px ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-shadow:0 0 4px #000,0 0 8px #000;white-space:nowrap;z-index:4;display:none",Zs=new U;function px(n,e){const t=n.map((i,a)=>{const s=document.createElement("div");return s.className="lbl",s.textContent=i,s.style.cssText=fx,document.body.appendChild(s),s.addEventListener("click",()=>e(a)),s});return{els:t,update(i,a){const s=window.innerWidth,r=window.innerHeight,o=r/(2*Math.tan(St.degToRad(i.fov)/2));a.forEach((c,l)=>{const d=t[l];if(Zs.copy(c.pos).project(i),Zs.z>1){d.style.display="none";return}const h=(Zs.x*.5+.5)*s,u=(-Zs.y*.5+.5)*r;d.style.display="";const p=Math.min((c.r||0)*o/Math.max(i.position.distanceTo(c.pos),1),r*.4)+22;d.style.transform=`translate(${h.toFixed(1)}px,${(u-p).toFixed(1)}px) translateX(-50%)`})},hide(){t.forEach(i=>{i.style.display="none"})},destroy(){t.forEach(i=>i.remove())}}}function mx(n){const e=new sc({uniforms:{tDiffuse:{value:null},uSun:{value:new Ne(.5,.5)},uVis:{value:0},uAspect:{value:1},uFlare:{value:1},uGrade:{value:1},uTime:{value:0},uRes:{value:new Ne(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uVis, uAspect, uTime, uFlare, uGrade; uniform vec2 uRes;
      varying vec2 vUv;
      float sq(float x){ return x*x; }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 c = vUv - 0.5; float r = length(c);
        vec2 off = c * 0.0015 * r * 2.0 * uGrade;                       // chromatic aberration grows to the edges
        vec3 col = vec3(texture2D(tDiffuse, vUv+off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv-off).b);

        vec2 d = vec2(0.5) - uSun;                             // sun -> screen centre axis
        vec3 f = vec3(0.0);
        float ks[5] = float[5](0.3, 0.6, 1.0, 1.5, 2.1);
        float sz[5] = float[5](0.05, 0.09, 0.035, 0.07, 0.12);
        vec3 tint[5] = vec3[5](vec3(1.0,0.7,0.4), vec3(0.4,0.7,1.0), vec3(0.6,1.0,0.7), vec3(1.0,0.5,0.35), vec3(0.5,0.6,1.0));
        for (int i = 0; i < 5; i++){
          vec2 p = uSun + d*ks[i];
          float dist = length((vUv-p)*vec2(uAspect,1.0));
          float body = 1.0 - smoothstep(0.0, sz[i], dist);
          float rim  = exp(-sq((dist - sz[i])/(sz[i]*0.25)));
          f += tint[i] * (body*body*0.10 + rim*0.10);
        }
        vec2 sd = (vUv-uSun)*vec2(uAspect,1.0);
        float halo = exp(-sq((length(sd)-0.22)/0.02)) * 0.25;                     // soft ring around the sun
        float streak = exp(-abs(vUv.y-uSun.y)*90.0) * exp(-abs(vUv.x-uSun.x)*2.2) * 0.45; // anamorphic streak
        f += vec3(1.0,0.72,0.45)*halo + vec3(0.55,0.65,1.0)*streak;
        col += f * uVis * uFlare * 1.0;                 // full strength only when looking at the sun (see gaze in update)

        col *= 1.0 - smoothstep(0.35, 0.95, r) * 0.45 * uGrade;          // vignette
        // film grain: multiplicative (so black space stays clean), tied to brightness, refreshed ~12 fps
        float lum = dot(col, vec3(0.3, 0.59, 0.11));
        float gr = hash(vUv*uRes + floor(uTime*12.0)*37.0) - 0.5;
        col *= 1.0 + gr * 0.07 * uGrade * smoothstep(0.0, 0.25, lum);
        gl_FragColor = vec4(col, 1.0);
      }`}),t=new U,i=new U,a=new U;let s=0;return{pass:e,update(r,o,c,l,d=1){t.copy(n).project(r);const h=t.z<1,u=Math.max(Math.abs(t.x),Math.abs(t.y));let p=h?1-St.smoothstep(u,.9,1.7):0;const g=1-St.smoothstep(Math.hypot(t.x,t.y),.05,1.1);p*=(.06+.94*g*g)*d,i.copy(n).sub(r.position);const v=i.length();i.divideScalar(v);for(const f of l){a.copy(f.pos).sub(r.position);const M=a.dot(i);if(!(M<0||M>v)&&a.addScaledVector(i,-M).length()<f.r){p=0;break}}s+=(p-s)*(1-Math.exp(-c*8));const m=e.uniforms;m.uSun.value.set(t.x*.5+.5,t.y*.5+.5),m.uVis.value=s,m.uTime.value=o,m.uAspect.value=r.aspect},setSize(r,o){e.uniforms.uRes.value.set(r,o)}}}const ai=12;function gx(){const n=new sc({uniforms:{tDiffuse:{value:null},uAspect:{value:1},uCount:{value:0},uDisc:{value:Array.from({length:ai},()=>new rt)},uZM:{value:Array.from({length:ai},()=>new Ne)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      #define N ${ai}
      uniform sampler2D tDiffuse; uniform float uAspect; uniform int uCount;
      uniform vec4 uDisc[N]; uniform vec2 uZM[N];
      varying vec2 vUv;
      float cocAt(vec2 uv, out float z){
        float c = 0.0, halo = 0.0, hz = 1e9; z = 1e9;
        for (int i = 0; i < N; i++){
          if (i >= uCount) break;
          vec4 d = uDisc[i];
          float r = length((uv - d.xy) * vec2(uAspect, 1.0));
          if (r < d.z) { if (uZM[i].x < z) { z = uZM[i].x; c = d.w; } }
          else {
            float h = d.w * (1.0 - smoothstep(d.z, d.z * uZM[i].y + d.w, r));
            if (h > halo) { halo = h; hz = uZM[i].x; }
          }
        }
        if (z > 1e8) { c = halo; z = hz; }
        return c;
      }
      void main(){
        vec4 base = texture2D(tDiffuse, vUv);
        float z; float c = cocAt(vUv, z);
        if (c < 0.0004) { gl_FragColor = base; return; }
        vec3 sum = base.rgb; float n = 1.0;
        for (int i = 0; i < 16; i++){
          float fi = float(i) + 0.5;
          float a = fi * 2.39996323, rr = sqrt(fi / 16.0) * c;
          vec2 uv = vUv + vec2(cos(a) / uAspect, sin(a)) * rr;
          float zt; float ct = cocAt(uv, zt);
          if (zt < z * 0.98 && ct < c * 0.5) continue;                // nearer and in focus: it does not smear over what is behind it
          sum += texture2D(tDiffuse, uv).rgb; n += 1.0;
        }
        gl_FragColor = vec4(sum / n, base.a);
      }`});n.enabled=!1;const e=new U,t=[];let i=0;return{pass:n,update(a,s,r,o,c){if(i+=((c&&o?1:0)-i)*(1-Math.exp(-s*4)),i<.02||!o){n.enabled=!1;return}const l=Math.tan(St.degToRad(a.fov)/2),d=a.position.distanceTo(o);e.copy(o).project(a);const h=e.x*.5+.5,u=e.y*.5+.5;let p=0,g=d*.15;for(const _ of r)_.pos.distanceToSquared(o)<_.r*_.r&&d>_.r&&(g=_.r,p=.5*_.r/(Math.sqrt(d*d-_.r*_.r)*l));const v=St.smoothstep(p,.05,.3);if(v*i<.02){n.enabled=!1;return}let m=0,f=!1;for(const _ of r){const C=a.position.distanceTo(_.pos);if(C<=_.r*1.02||(e.copy(_.pos).project(a),e.z>1))continue;const R=.5*_.r/(Math.sqrt(C*C-_.r*_.r)*l),x=R*_.reach+.01;if(R<7e-4||Math.abs(e.x)>1+2*x/a.aspect||Math.abs(e.y)>1+2*x)continue;const T=e.x*.5+.5,N=e.y*.5+.5,D=Math.hypot((T-h)*a.aspect,N-u);let F=Math.max(St.clamp(1-d/(C-_.r),0,1),St.clamp((C-d-g)/(4*g),0,1));if(F>0&&D+R<p)continue;F*=.006*i*v*(1-St.smoothstep(D-p-R,.02,.22)),F=Math.min(F,.0012+2.5*R);const k=t[m++]??={};k.x=T,k.y=N,k.d=C,k.coc=F,k.rad=R,k.reach=F>4e-4?_.reach:1,F>4e-4&&(f=!0)}if(!f){n.enabled=!1;return}if(t.length=m,t.sort((_,C)=>C.rad-_.rad),m>ai){let _=1;for(let C=ai;C<m&&_<ai;C++)if(t[C].coc>4e-4){for(;_<ai&&(t[_].coc>4e-4||t[_].rad>.02);)_++;_<ai&&(t[_++]=t[C])}}const M=n.uniforms,w=Math.min(m,ai);for(let _=0;_<w;_++){const C=t[_];M.uDisc.value[_].set(C.x,C.y,C.rad,C.coc),M.uZM.value[_].set(C.d,C.reach)}M.uCount.value=w,M.uAspect.value=a.aspect,n.enabled=!0}}}const Dd="./textures/",ga=new Map,xn=new Map,Js=[];let Nd=null,Ud=8,Ml=!1,Ba=null,Qs=!0,Vn="",Su=Promise.resolve();const uo=new WeakMap,oi=new Map,vx=32e7,xx=n=>n.image.width*n.image.height*4*1.34;function bu(n){const e=oi.get(n),t=xn.get(n)?.tex;oi.delete(n);for(const{u:a,slot:s}of e.users)t&&(a[s].value=t);const i=xn.get(Vn+n);xn.delete(Vn+n),i?.tex&&(i.tex.dispose(),i.tex.image?.close?.())}const Mn={LATER:0,DETAIL:1,SYSTEM:2,NOW:3},yu=4,Xi=new Map;let ho=0,fo=0,Id=0,ha=0,qa=0,Od=null;const Fd=()=>{Od?.(ha-qa,ha?qa/ha:1),ha===qa&&(ha=qa=0)};function rc(){for(;ho<yu&&Xi.size;){let n=null,e=null;for(const[i,a]of Xi)(!e||a.pri>e.pri||a.pri===e.pri&&(a.pri===Mn.NOW?a.seq>e.seq:a.seq<e.seq))&&(n=i,e=a);const t=e.pri<Mn.SYSTEM;if(t&&fo>=yu-2)return;Xi.delete(n),ho++,t&&fo++,e.go().then(()=>{ho--,t&&fo--,qa++,Fd(),rc()})}}function ur(n,e){const t=Xi.get(n);t&&(e>t.pri||e===Mn.NOW)&&(t.pri=e,t.seq=++Id)}function Bd(n,e=Mn.SYSTEM){if(ga.has(n))return ur(n,e),ga.get(n);const t=new Promise(i=>{Xi.set(n,{pri:e,seq:++Id,go:()=>fetch(Dd+n).then(a=>a.ok?a.blob():null).catch(()=>null).then(a=>{a||ga.delete(n),i(a)})})});return ga.set(n,t),ha++,Fd(),rc(),t}async function _x(n){let e;if(typeof createImageBitmap=="function")e=await createImageBitmap(n);else{e=new Image;const t=URL.createObjectURL(n);try{e.src=t,await e.decode()}finally{URL.revokeObjectURL(t)}}if(Ml&&e.width>1024){const t=document.createElement("canvas");t.width=e.width>>1,t.height=Math.max(1,e.height>>1),t.getContext("2d").drawImage(e,0,0,t.width,t.height),e.close?.(),e=t}return e}function Mx(n,e,t){const i={tex:null,promise:null};return i.promise=Bd(n,t).then(a=>a?_x(a):null).then(a=>{if(!a)return null;if(xn.get(n)!==i)return a.close?.(),null;const s=new Ht(a);return s.flipY=!1,s.premultiplyAlpha=!1,s.colorSpace=e==="color"?_n:ci,s.wrapS=e==="strip"?Kn:gi,s.anisotropy=e==="strip"?1:Ud,s.needsUpdate=!0,Nd?.initTexture(s),i.tex=s,s}).catch(()=>null),i}const _t={init(n,e={}){Nd=n,Ml=!!e.half,!Ml&&(Su=fetch(`${Dd}x2/index.json`).then(t=>t.ok?t.json():null).then(t=>{if(!t?.files?.length)return;const i=n.capabilities.maxTextureSize;Vn=`x${t.scale||2}/`,Ba=new Set(i>=4096?t.files:[])}).catch(()=>{}))},ready:()=>Su,detail:n=>Ba&&Qs?n.filter(e=>Ba.has(e)).map(e=>Vn+e):[],onProgress(n){Od=n},hurry(n){for(const e of[...n].reverse())ur(e,Mn.NOW),Vn&&ur(Vn+e,Mn.NOW);rc()},setFine(n){if(Qs=!!n,!Qs)for(const e of[...oi.keys()])bu(e)},refine(n,e,t=performance.now()){const i=Ba&&Qs&&uo.get(n);if(i)for(const a of i){if(!Ba.has(a.file))continue;const s=xn.get(a.file)?.tex;if(!s||e<.8*s.image.width/Math.PI)continue;let r=oi.get(a.file);if(r||oi.set(a.file,r={t,users:new Set,bytes:0}),r.t=t,a.asked)continue;a.asked=!0;const o={u:n,slot:a.slot};_t.load(Vn+a.file,a.role,Mn.NOW).then(c=>{a.asked=!1;const l=oi.get(a.file);if(!c||l!==r||n[a.slot].value!==xn.get(a.file)?.tex)return;n[a.slot].value=c,r.users.add(o),r.bytes=xx(c);let d=0;for(const h of oi.values())d+=h.bytes;for(const[h,u]of[...oi].sort((p,g)=>p[1].t-g[1].t)){if(d<=vx||performance.now()-u.t<4e3)break;d-=u.bytes,bu(h)}})}},load(n,e="color",t=Mn.SYSTEM){return xn.has(n)?ur(n,t):xn.set(n,Mx(n,e,t)),xn.get(n).promise},peek:n=>xn.get(n)?.tex??null,need(n,e,t=0){let i=0;const a=Promise.all(n.map(([s,r])=>_t.load(s,r,Mn.NOW).then(()=>e?.(++i,n.length))));return t?Promise.race([a,new Promise(s=>setTimeout(s,t))]):a},prefetch:(n,e=Mn.LATER)=>Promise.all(n.map(t=>Bd(t,e))),keepOnly(n){oi.clear();for(const[e,t]of Xi)n.has(e)||(t.pri=Mn.LATER);if(Vn)for(const e of[...ga.keys()])e.startsWith(Vn)&&!n.has(e.slice(Vn.length))&&!Xi.has(e)&&ga.delete(e);for(const[e,t]of xn)n.has(e)||(xn.delete(e),t.tex&&(t.tex.dispose(),t.tex.image?.close?.()))},setAnisotropy(n){Ud=n;for(const e of xn.values())e.tex&&e.tex.anisotropy>1&&e.tex.anisotropy!==n&&(e.tex.anisotropy=n,e.tex.needsUpdate=!0)},use(n,e,t){const i=Object.entries(e).filter(([,s])=>s&&s[0]);if(!i.length)return;uo.set(n,[...uo.get(n)||[],...i.filter(([,[,s]])=>s!=="strip").map(([s,[r,o]])=>({slot:s,file:r,role:o}))]);const a=i.map(([,[s]])=>_t.peek(s));if(a.every(Boolean)){i.forEach(([s],r)=>{n[s].value=a[r]}),t.value=1;return}Promise.all(i.map(([,[s,r]])=>_t.load(s,r))).then(s=>{s.every(Boolean)&&(i.forEach(([r],o)=>{n[r].value=s[o]}),Js.push(t))})},tick(n){for(let e=Js.length-1;e>=0;e--){const t=Js[e];t.value=Math.min(1,t.value+n/1.5),t.value>=1&&Js.splice(e,1)}}},oc=new ds(new Uint8Array([128,128,128,255]),1,1);oc.needsUpdate=!0;function Sx({count:n=2500}={}){const e=new Ot,t=new Float32Array(n*3),i=new Float32Array(n);for(let r=0;r<n;r++)t[r*3]=Math.random(),t[r*3+1]=Math.random(),t[r*3+2]=Math.random(),i[r]=Math.random();e.setAttribute("position",new Nt(t,3)),e.setAttribute("aSize",new Nt(i,1));const a=new Ke({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{uCam:{value:new U},uS:{value:100},uPx:{value:1}},vertexShader:`
      uniform vec3 uCam; uniform float uS; uniform float uPx;
      attribute float aSize; varying float vA;
      void main(){
        vec3 p = mod(position*uS - uCam, uS) - 0.5*uS;      // wrapped offset from camera
        float d = length(p)/(0.5*uS);
        vA = (1.0 - smoothstep(0.55,1.0,d)) * smoothstep(0.02,0.12,d) * (0.25+0.75*aSize);
        vec4 mv = viewMatrix*vec4(uCam + p,1.0);
        gl_Position = projectionMatrix*mv;
        gl_PointSize = uPx*(1.0+2.0*aSize);
      }`,fragmentShader:`
      varying float vA;
      void main(){
        float r = length(gl_PointCoord-0.5)*2.0;
        gl_FragColor = vec4(vec3(0.75,0.82,1.0), vA*0.6*(1.0-smoothstep(0.2,1.0,r)));
      }`}),s=new hs(e,a);return s.frustumCulled=!1,{object:s,update(r,o,c){a.uniforms.uCam.value.copy(r.position),a.uniforms.uS.value=St.clamp(o*1.6,60,6e3),a.uniforms.uPx.value=c*1.5}}}const bx=8;function yx(n){let e=!0,t=.5,i=!1,a=null,s=null,r=0,o=0,c=!1;const l=[],d=new Set,h=()=>t*t,u=()=>i&&e&&!document.hidden;function p(){const f=window.AudioContext||window.webkitAudioContext;try{a=new f,s=a.createGain(),s.gain.value=0,s.connect(a.destination)}catch{a=null}for(let M=0;M<2;M++){const w=new Audio;w.preload="auto",w.src=n,a&&a.createMediaElementSource(w).connect(s),w.addEventListener("timeupdate",()=>{if(M!==r||!w.duration||w.duration-w.currentTime>bx)return;r=1-M;const _=l[r];_.currentTime=0,d.add(_),u()&&_.play().catch(()=>{})}),w.addEventListener("ended",()=>d.delete(w)),l.push(w)}d.add(l[0])}function g(f,M){if(s)s.gain.setTargetAtTime(f,a.currentTime,M?.05:.25);else for(const w of l)w.volume=f}function v(){if(c)return;c=!0;const f=()=>{c=!1,window.removeEventListener("pointerdown",f,!0),window.removeEventListener("keydown",f,!0),m()};window.addEventListener("pointerdown",f,!0),window.addEventListener("keydown",f,!0)}function m(){if(clearTimeout(o),u()){l.length||p(),a?.resume?.().catch(()=>{});for(const f of d)f.paused&&f.play().catch(v);g(h())}else l.length&&(g(0),o=setTimeout(()=>{if(!u())for(const f of l)f.pause()},900))}return document.addEventListener("visibilitychange",m),{start(){i=!0,m()},setOn(f){e=!!f,m()},setVolume(f){t=Math.max(0,Math.min(1,f)),u()&&l.length&&g(h(),!0)}}}function pi(n){let e=n*2654435761+2654435769>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function po({count:n=12e3,radius:e=5e3,rand:t=Math.random,real:i=[],follow:a=1,sizeScale:s=1}={}){n+=i.length;const r=new Float32Array(n*3),o=new Float32Array(n*3),c=new Float32Array(n),l=new Float32Array(n),d=new Float32Array(n),h=new Ze;for(let m=0;m<n;m++){l[m]=t()*100,d[m]=.25+t()*.2;const f=i[m-(n-i.length)];if(f){r.set([f.dir[0]*e,f.dir[1]*e,f.dir[2]*e],m*3),o.set(f.col,m*3),c[m]=2.2+Math.max(0,2.5-f.mag)*1.2,d[m]=.5;continue}const M=t()*2-1,w=t()*Math.PI*2,_=Math.sqrt(1-M*M);r.set([_*Math.cos(w)*e,M*e,_*Math.sin(w)*e],m*3);const C=t();C<.15?h.setHSL(.6,.6,.85):C<.8?h.setHSL(.12,.15,.95):h.setHSL(.04,.6,.75),o.set([h.r,h.g,h.b],m*3),c[m]=(.6+Math.pow(t(),6)*3.4)*s}const u=new Ot;u.setAttribute("position",new Nt(r,3)),u.setAttribute("color",new Nt(o,3)),u.setAttribute("size",new Nt(c,1)),u.setAttribute("phase",new Nt(l,1)),u.setAttribute("amp",new Nt(d,1));const p=new Ke({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{pixelRatio:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0}},vertexShader:`
      attribute float size;
      attribute vec3 color;
      attribute float phase, amp;
      uniform float pixelRatio, uTime;
      varying vec3 vColor;
      varying float vTw;
      void main() {
        // scintillation: a few incommensurate fast flickers, brightness (and a touch of size) wobbling together
        float t = uTime + phase;
        float tw = 0.55 * sin(t * 7.3) + 0.3 * sin(t * 12.9 + 1.7) + 0.15 * sin(t * 3.1 + 4.0);
        vTw = 1.0 + amp * tw;
        vColor = color;
        gl_PointSize = size * pixelRatio * (1.0 + 0.12 * amp * tw);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = 1.0 - smoothstep(0.0, 0.5, d);
        if (a <= 0.0) discard;
        gl_FragColor = vec4(vColor * vTw, a * a * vTw);
      }
    `}),g=new hs(u,p);g.frustumCulled=!1,g.renderOrder=-1;const v=new U;return{object:g,update(m,f=0){if(p.uniforms.uTime.value=f,g.position.copy(m.position),a<1){v.copy(m.position).multiplyScalar(1-a);const M=e*.1,w=v.length();w>M&&v.multiplyScalar(M/w),g.position.sub(v)}}}}const zd=[{name:"sun",d:0,ra:0,dec:0,cls:"G",spec:"G2V"},{name:"proxima centauri",d:4.24,ra:14.495,dec:-62.68,cls:"M",spec:"M5.5V",planets:2},{name:"alpha centauri",d:4.37,ra:14.66,dec:-60.83,cls:"G",comp:"K",spec:"G2V + K1V"},{name:"barnard's star",d:5.96,ra:17.96,dec:4.69,cls:"M",spec:"M4V",planets:4},{name:"wolf 359",d:7.9,ra:10.94,dec:7.01,cls:"M",spec:"M6V"},{name:"lalande 21185",d:8.3,ra:11.05,dec:35.97,cls:"M",spec:"M2V"},{name:"sirius",d:8.6,ra:6.75,dec:-16.72,cls:"A",comp:"WD",spec:"A1V + white dwarf",planets:0},{name:"luyten 726-8",d:8.7,ra:1.65,dec:-17.95,cls:"M",comp:"M",spec:"M5.5V + M6V"},{name:"ross 154",d:9.7,ra:18.83,dec:-23.84,cls:"M",spec:"M3.5V"},{name:"ross 248",d:10.3,ra:23.71,dec:44.18,cls:"M",spec:"M5.5V"},{name:"epsilon eridani",d:10.5,ra:3.55,dec:-9.46,cls:"K",spec:"K2V",planets:1},{name:"lacaille 9352",d:10.7,ra:23.09,dec:-35.85,cls:"M",spec:"M0.5V",planets:2},{name:"ross 128",d:11,ra:11.79,dec:.8,cls:"M",spec:"M4V",planets:1},{name:"61 cygni",d:11.4,ra:21.11,dec:38.75,cls:"K",comp:"K",spec:"K5V + K7V"},{name:"procyon",d:11.5,ra:7.655,dec:5.22,cls:"F",comp:"WD",spec:"F5IV + white dwarf",planets:0},{name:"groombridge 34",d:11.6,ra:.29,dec:44.02,cls:"M",comp:"M",spec:"M1V + M3V"},{name:"epsilon indi",d:11.9,ra:22.05,dec:-56.79,cls:"K",spec:"K5V",planets:1},{name:"tau ceti",d:11.9,ra:1.735,dec:-15.94,cls:"G",spec:"G8V",planets:4},{name:"van maanen's star",d:14.1,ra:.82,dec:5.39,cls:"WD",spec:"white dwarf"},{name:"teegarden's star",d:12.5,ra:2.88,dec:16.88,cls:"M",spec:"M7V",planets:3},{name:"kapteyn's star",d:12.8,ra:5.19,dec:-45.02,cls:"M",spec:"M1V"},{name:"wolf 1061",d:14,ra:16.5,dec:-12.66,cls:"M",spec:"M3V",planets:3},{name:"altair",d:16.7,ra:19.846,dec:8.87,cls:"A",squash:.8,spec:"A7V, rapid rotator"},{name:"vega",d:25,ra:18.615,dec:38.78,cls:"A",squash:.84,spec:"A0V, rapid rotator",planets:0},{name:"fomalhaut",d:25,ra:22.96,dec:-29.62,cls:"A",spec:"A3V",planets:0},{name:"trappist-1",d:40,ra:23.1,dec:-5.04,cls:"M",spec:"M8V",planets:7},{name:"pollux",d:34,ra:7.755,dec:28.03,cls:"RG",spec:"K0 giant",planets:1},{name:"arcturus",d:36.7,ra:14.26,dec:19.18,cls:"RG",spec:"K1.5 giant"},{name:"capella",d:42.9,ra:5.278,dec:46,cls:"RG",comp:"G",spec:"G giants"},{name:"aldebaran",d:65,ra:4.6,dec:16.51,cls:"RG",spec:"K5 giant"},{name:"regulus",d:79,ra:10.14,dec:11.97,cls:"B",comp:"K",squash:.8,spec:"B8IV, rapid rotator"},{name:"spica",d:250,ra:13.42,dec:-11.16,cls:"B",comp:"B",spec:"B1 + B2"},{name:"antares",d:550,ra:16.49,dec:-26.43,cls:"RSG",comp:"B",spec:"M1 supergiant + B2.5V"},{name:"betelgeuse",d:548,ra:5.92,dec:7.41,cls:"RSG",spec:"M1 supergiant"},{name:"rigel",d:860,ra:5.24,dec:-8.2,cls:"BSG",comp:"B",spec:"B8 supergiant"},{name:"hind's crimson star",d:1500,ra:4.99,dec:-14.8,cls:"C",spec:"carbon star"},{name:"deneb",d:2600,ra:20.69,dec:45.28,cls:"BSG",spec:"A2 supergiant"},{name:"luyten's star",d:12.4,ra:7.45,dec:5.23,cls:"M",spec:"M3.5V",planets:2},{name:"yz ceti",d:12.1,ra:1.2,dec:-16.99,cls:"M",spec:"M4.5V",planets:3},{name:"gliese 1061",d:12,ra:3.59,dec:-44.5,cls:"M",spec:"M5.5V"},{name:"struve 2398",d:11.5,ra:18.7,dec:59.6,cls:"M",comp:"M",spec:"M3V + M3.5V"},{name:"ax microscopii",d:12.9,ra:21.28,dec:-38.9,cls:"M",spec:"M0V"},{name:"kruger 60",d:13.1,ra:22.46,dec:57.7,cls:"M",comp:"M",spec:"M3V + M4V"},{name:"ross 614",d:13.4,ra:6.62,dec:-2.8,cls:"M",comp:"M",spec:"M4.5V + M5.5V"},{name:"gliese 1",d:14.2,ra:.08,dec:-37.4,cls:"M",spec:"M1.5V"},{name:"wolf 424",d:14.3,ra:12.55,dec:9,cls:"M",comp:"M",spec:"M5.5V + M7V"},{name:"gliese 687",d:14.8,ra:17.58,dec:68.34,cls:"M",spec:"M3V"},{name:"gliese 674",d:14.8,ra:17.5,dec:-46.9,cls:"M",spec:"M3V"},{name:"gliese 876",d:15.3,ra:22.8,dec:-14.26,cls:"M",spec:"M4V, multi-planet system",planets:4},{name:"groombridge 1618",d:15.9,ra:10.18,dec:49.45,cls:"K",spec:"K7V"},{name:"gliese 832",d:16.1,ra:21.55,dec:-49,cls:"M",spec:"M1.5V",planets:1},{name:"40 eridani",d:16.3,ra:4.25,dec:-7.65,cls:"K",comp:"WD",spec:"K1V + white dwarf + M"},{name:"70 ophiuchi",d:16.6,ra:18.08,dec:2.5,cls:"K",comp:"K",spec:"K0V + K5V"},{name:"eta cassiopeiae",d:19.4,ra:.82,dec:57.8,cls:"G",comp:"M",spec:"G0V + K7V"},{name:"delta pavonis",d:19.9,ra:20.13,dec:-66.18,cls:"G",spec:"G8IV"},{name:"gliese 581",d:20.4,ra:15.32,dec:-7.72,cls:"M",spec:"M3V, super-earth system",planets:3},{name:"gliese 667",d:23.6,ra:17.31,dec:-34.99,cls:"K",comp:"K",spec:"K3V + K5V + M"},{name:"beta hydri",d:24.3,ra:.43,dec:-77.25,cls:"G",spec:"G2IV"},{name:"gliese 436",d:31,ra:11.7,dec:26.7,cls:"M",spec:"M2.5V"},{name:"55 cancri",d:41,ra:8.87,dec:28.33,cls:"G",spec:"G8V, five planets",planets:5},{name:"hd 40307",d:42,ra:5.89,dec:-60,cls:"K",spec:"K2.5V"},{name:"upsilon andromedae",d:44,ra:1.62,dec:41.4,cls:"F",comp:"M",spec:"F8V + M4.5V",planets:3},{name:"lhs 1140",d:49,ra:.75,dec:-15.27,cls:"M",spec:"M4.5V"},{name:"51 pegasi",d:50.5,ra:22.95,dec:20.77,cls:"G",spec:"G2IV, first exoplanet host",planets:1},{name:"castor",d:51,ra:7.58,dec:31.89,cls:"A",comp:"A",spec:"A1V + A2V (+ more)"},{name:"gacrux",d:88,ra:12.52,dec:-57.11,cls:"RG",spec:"M3.5 giant"},{name:"algol",d:90,ra:3.14,dec:40.96,cls:"B",comp:"K",spec:"B8V + K0IV eclipsing pair"},{name:"achernar",d:139,ra:1.63,dec:-57.24,cls:"B",squash:.72,spec:"B6V, flattest star known"},{name:"hd 209458",d:150,ra:22.05,dec:18.88,cls:"G",spec:"G0V, transiting hot jupiter"},{name:"bellatrix",d:250,ra:5.42,dec:6.35,cls:"B",spec:"B2III"},{name:"mira",d:300,ra:2.32,dec:-2.98,cls:"RG",comp:"WD",spec:"M7 variable giant + companion"},{name:"acrux",d:320,ra:12.44,dec:-63.1,cls:"B",comp:"B",spec:"B0.5 + B1 pair"},{name:"alcyone",d:440,ra:3.79,dec:24.1,cls:"B",spec:"B7III, brightest Pleiad"},{name:"kepler-186",d:580,ra:19.83,dec:43.95,cls:"M",spec:"M1V, five planets"},{name:"kepler-452",d:1400,ra:19.74,dec:44.28,cls:"G",spec:"G2V, earth cousin"},{name:"tabby's star",d:1470,ra:20.1,dec:44.46,cls:"F",spec:"F3V, the dimming star"},{name:"alnilam",d:2e3,ra:5.6,dec:-1.2,cls:"BSG",spec:"B0 supergiant"},{name:"mu cephei",d:2e3,ra:21.73,dec:58.78,cls:"RSG",spec:"M2 supergiant, the garnet star"},{name:"vy canis majoris",d:3e3,ra:7.38,dec:-25.77,cls:"RSG",spec:"M3 hypergiant"},{name:"eta carinae",d:7500,ra:10.75,dec:-59.68,cls:"BSG",comp:"B",spec:"luminous blue variable pair"},{name:"gliese 1002",d:15.8,ra:.1,dec:-7.54,cls:"M",spec:"M5.5V"},{name:"sigma draconis",d:18.8,ra:19.54,dec:69.66,cls:"K",spec:"K0V"},{name:"zeta tucanae",d:28,ra:.34,dec:-64.87,cls:"F",spec:"F9.5V"},{name:"beta canum venaticorum",d:27.5,ra:12.56,dec:41.36,cls:"G",spec:"G0V"},{name:"delta eridani",d:29.5,ra:3.72,dec:-9.76,cls:"K",spec:"K0IV"},{name:"beta comae berenices",d:29.8,ra:13.2,dec:27.88,cls:"F",spec:"F9.5V"},{name:"mu herculis",d:27,ra:17.77,dec:27.72,cls:"G",comp:"M",spec:"G5IV + M3.5V"},{name:"61 virginis",d:28,ra:13.31,dec:-18.31,cls:"G",spec:"G5V, three planets",planets:3},{name:"wolf 1069",d:31,ra:20.45,dec:58.55,cls:"M",spec:"M5V, temperate planet"},{name:"gliese 357",d:31,ra:9.6,dec:-21.66,cls:"M",spec:"M2.5V"},{name:"alpha mensae",d:33,ra:6.17,dec:-74.75,cls:"G",spec:"G7V"},{name:"l 98-59",d:35,ra:8.31,dec:-68.31,cls:"M",spec:"M3V, small worlds"},{name:"denebola",d:36,ra:11.82,dec:14.57,cls:"A",spec:"A3V"},{name:"zeta reticuli",d:39,ra:3.3,dec:-62.5,cls:"G",comp:"G",spec:"G2V + G1V wide pair"},{name:"gliese 12",d:40,ra:.25,dec:13.2,cls:"M",spec:"M4V, earth-sized planet"},{name:"hd 69830",d:41,ra:8.18,dec:-12.63,cls:"K",spec:"K0V, three neptunes"},{name:"gamma cephei",d:45,ra:23.66,dec:77.63,cls:"K",comp:"M",spec:"K1 subgiant + M4"},{name:"47 ursae majoris",d:46,ra:10.99,dec:40.43,cls:"G",spec:"G1V, long-period giants"},{name:"gj 1214",d:48,ra:17.25,dec:4.96,cls:"M",spec:"M4.5V, water world candidate"},{name:"mu arae",d:50,ra:17.74,dec:-51.83,cls:"G",spec:"G3IV, four planets"},{name:"tau bootis",d:51,ra:13.79,dec:17.46,cls:"F",comp:"M",spec:"F7V + M2V"},{name:"rho coronae borealis",d:57,ra:16.03,dec:33.3,cls:"G",spec:"G0V"},{name:"14 herculis",d:59,ra:16.17,dec:43.82,cls:"K",spec:"K0V, cold giants"},{name:"beta pictoris",d:63,ra:5.79,dec:-51.07,cls:"A",spec:"A6V, debris disk and giant planets"},{name:"hd 189733",d:64,ra:20,dec:22.71,cls:"K",spec:"K1.5V, blue hot jupiter"},{name:"mizar",d:83,ra:13.4,dec:54.93,cls:"A",comp:"A",spec:"A2V + A2V (+ more)"},{name:"toi-700",d:101,ra:6.47,dec:-65.58,cls:"M",spec:"M2V, habitable-zone earth"},{name:"hat-p-11",d:123,ra:19.84,dec:48.08,cls:"K",spec:"K4V, hot neptune"},{name:"k2-18",d:124,ra:11.52,dec:7.59,cls:"M",spec:"M2.5V, sub-neptune with water"},{name:"hd 10180",d:127,ra:1.64,dec:-60.5,cls:"G",spec:"G1V, many planets"},{name:"hr 8799",d:129,ra:23.12,dec:21.13,cls:"A",spec:"A5V, four imaged giants"},{name:"algieba",d:130,ra:10.33,dec:19.84,cls:"RG",comp:"RG",spec:"K giant pair"},{name:"alphard",d:177,ra:9.46,dec:-8.66,cls:"RG",spec:"K3 giant, the solitary one"},{name:"kepler-16",d:245,ra:19.28,dec:51.76,cls:"K",comp:"M",spec:"K + M, circumbinary planet"},{name:"canopus",d:310,ra:6.4,dec:-52.7,cls:"F",squash:.9,spec:"F0 bright giant"},{name:"hadar",d:390,ra:14.06,dec:-60.37,cls:"B",comp:"B",spec:"B1 giant pair"},{name:"albireo",d:430,ra:19.51,dec:27.96,cls:"RG",comp:"B",spec:"orange K giant + blue B pair"},{name:"polaris",d:433,ra:2.53,dec:89.26,cls:"F",comp:"F",spec:"F7 supergiant, the pole star"},{name:"saiph",d:650,ra:5.8,dec:-9.67,cls:"BSG",spec:"B0.5 supergiant"},{name:"shaula",d:570,ra:17.56,dec:-37.1,cls:"B",comp:"B",spec:"B2 + B, the scorpion sting"},{name:"mintaka",d:1200,ra:5.53,dec:-.3,cls:"BSG",comp:"B",spec:"O9 giant pair, orion belt"},{name:"alnitak",d:1260,ra:5.68,dec:-1.94,cls:"BSG",comp:"B",spec:"O9.5 supergiant, orion belt"},{name:"kepler-62",d:1200,ra:18.85,dec:45.35,cls:"K",spec:"K2V, five planets"},{name:"kepler-442",d:1200,ra:19,dec:39.28,cls:"K",spec:"K, rocky habitable-zone world"},{name:"wasp-12",d:1400,ra:6.51,dec:29.67,cls:"G",spec:"G0V, tidally doomed hot jupiter"},{name:"sadr",d:1800,ra:20.37,dec:40.26,cls:"BSG",spec:"F8 supergiant, the swan's heart"},{name:"kepler-22",d:640,ra:19.28,dec:47.88,cls:"G",spec:"G5V, first habitable-zone find"}],wx=n=>zd[n]||null;function Ex(n){const e=n.ra*15*Math.PI/180,t=n.dec*Math.PI/180;return[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e)]}const Tx=n=>Ex(n).map(e=>e*n.d),Dr=(n,e)=>{const t=n*15*Math.PI/180,i=e*Math.PI/180;return[Math.cos(i)*Math.cos(t),Math.sin(i),Math.cos(i)*Math.sin(t)]},Ax=Dr(12.857,27.128),Rx=Dr(17.761,-28.936),Sl=[["sirius",6.752,-16.716,-1.46,0],["canopus",6.399,-52.696,-.74,.15],["rigil kentaurus",14.66,-60.834,-.27,.71],["arcturus",14.261,19.182,-.05,1.23],["vega",18.616,38.784,.03,0],["capella",5.278,45.998,.08,.8],["rigel",5.242,-8.202,.13,-.03],["procyon",7.655,5.225,.34,.42],["achernar",1.629,-57.237,.46,-.16],["betelgeuse",5.919,7.407,.5,1.85],["hadar",14.064,-60.373,.61,-.23],["altair",19.846,8.868,.76,.22],["acrux",12.443,-63.099,.76,-.24],["aldebaran",4.599,16.509,.85,1.54],["antares",16.49,-26.432,.96,1.83],["spica",13.42,-11.161,.97,-.23],["pollux",7.755,28.026,1.14,1],["fomalhaut",22.961,-29.622,1.16,.09],["deneb",20.69,45.28,1.25,.09],["mimosa",12.795,-59.689,1.25,-.23],["regulus",10.14,11.967,1.35,-.11],["adhara",6.977,-28.972,1.5,-.21],["castor",7.577,31.888,1.58,.03],["gacrux",12.519,-57.113,1.59,1.6],["shaula",17.56,-37.104,1.62,-.22],["bellatrix",5.419,6.35,1.64,-.22],["elnath",5.438,28.608,1.65,-.13],["miaplacidus",9.22,-69.717,1.67,0],["alnilam",5.604,-1.202,1.69,-.18],["alnair",22.137,-46.961,1.74,-.13],["alnitak",5.679,-1.943,1.77,-.2],["alioth",12.9,55.96,1.77,-.02],["dubhe",11.062,61.751,1.79,1.06],["mirfak",3.405,49.861,1.79,.48],["wezen",7.14,-26.393,1.84,.67],["kaus australis",18.403,-34.385,1.85,-.03],["avior",8.375,-59.51,1.86,1.2],["alkaid",13.792,49.313,1.86,-.19],["sargas",17.622,-42.998,1.87,.4],["menkalinan",5.992,44.948,1.9,.08],["atria",16.811,-69.028,1.92,1.4],["alhena",6.629,16.399,1.93,0],["peacock",20.427,-56.735,1.94,-.2],["alsephina",8.745,-54.709,1.96,.04],["mirzam",6.378,-17.956,1.98,-.24],["alphard",9.46,-8.659,1.98,1.44],["polaris",2.53,89.264,1.98,.6],["hamal",2.12,23.462,2,1.15],["algieba",10.333,19.842,2.01,1.15],["diphda",.726,-17.987,2.04,1.02],["nunki",18.921,-26.297,2.05,-.2],["menkent",14.111,-36.37,2.06,1],["mirach",1.162,35.621,2.06,1.58],["alpheratz",.139,29.091,2.06,-.11],["saiph",5.796,-9.67,2.06,-.17],["rasalhague",17.582,12.56,2.07,.15],["kochab",14.845,74.156,2.08,1.47],["algol",3.136,40.956,2.12,-.05],["denebola",11.818,14.572,2.14,.09],["tiaki",22.711,-46.885,2.1,1.6],["suhail",9.133,-43.433,2.21,1.66],["mintaka",5.533,-.299,2.23,-.22],["mizar",13.399,54.925,2.23,.02],["schedar",.675,56.537,2.23,1.17],["eltanin",17.943,51.489,2.23,1.52],["sadr",20.37,40.257,2.23,.67],["alphecca",15.578,26.715,2.23,.03],["naos",8.06,-40.003,2.25,-.27],["dschubba",16.005,-22.622,2.29,-.12],["almach",2.065,42.33,2.26,1.37],["caph",.153,59.15,2.27,.38],["merak",11.031,56.382,2.37,0],["enif",21.736,9.875,2.39,1.52],["scheat",23.063,28.083,2.42,1.67],["markab",23.079,15.205,2.49,-.04],["phecda",11.897,53.695,2.44,0],["navi",.945,60.717,2.47,-.15],["kaus media",18.35,-29.828,2.7,1.38],["alcyone",3.791,24.105,2.87,-.09],["megrez",12.257,57.033,3.31,.08],["alcor",13.42,54.988,3.99,.17],["albireo",19.512,27.96,3.18,1.13],["ruchbah",1.43,60.235,2.68,.13],["pherkad",15.346,71.834,3.05,.05]].map(([n,e,t,i,a])=>({name:n,dir:Dr(e,t),mag:i,bv:a})),wu=[["large magellanic cloud",5.39,-69.75,4.5,[.85,.9,1],.5],["small magellanic cloud",.877,-72.8,2,[.85,.9,1],.4],["andromeda galaxy",.712,41.27,1.6,[1,.92,.8],.3]].map(([n,e,t,i,a,s])=>({name:n,dir:Dr(e,t),radius:i*Math.PI/180,rgb:a,k:s}));function Cx(n){const e=Math.max(-.3,Math.min(1.9,n)),t=(a,s,r)=>a.map((o,c)=>o+(s[c]-o)*r),i=[[-.3,[.6,.72,1]],[0,[.78,.86,1]],[.4,[1,.97,.92]],[.8,[1,.88,.66]],[1.3,[1,.72,.44]],[1.9,[1,.52,.3]]];for(let a=1;a<i.length;a++)if(e<=i[a][0])return t(i[a-1][1],i[a][1],(e-i[a-1][0])/(i[a][0]-i[a-1][0]));return i[i.length-1][1]}Sl.length;function kd(){const n=[],e=[];for(const a of Sl)n.push(...a.dir,a.mag),e.push(...Cx(a.bv));const t=[],i=[];for(const a of wu)t.push(...a.dir,a.radius),i.push(...a.rgb.map(s=>s*a.k));return{starDir:n,starCol:e,blobDir:t,blobCol:i,nStars:Sl.length,nBlobs:wu.length}}const tn=(n,e,t)=>({file:`lib/terrain_${n}.jpg`,kinds:e,gen:{type:"terrain",...t}}),Gd=[tn("continents_a",["earth"],{style:"continents",seed:11}),tn("continents_b",["earth"],{style:"continents",seed:29,scale:1.25}),tn("archipelago",["earth"],{style:"continents",seed:47,scale:2.3,rough:.6}),tn("pangaea",["earth"],{style:"continents",seed:63,scale:.75,super:1}),tn("highlands",["desert","rocky"],{style:"highlands",seed:5}),tn("canyons",["desert"],{style:"highlands",seed:83,canyons:1.6,scale:.8}),tn("dunes",["desert"],{style:"dunes",seed:17}),tn("basins",["rocky","desert"],{style:"craters",seed:23}),tn("cratered",["rocky","ice"],{style:"craters",seed:71,density:1.5,basins:.4}),tn("lineae",["ice","rocky"],{style:"cracked",seed:31}),tn("floes",["ice"],{style:"cracked",seed:97,scale:.6,chaos:1.4}),tn("glacial",["ice"],{style:"glacial",seed:41}),tn("volcanic",["lava"],{style:"volcanic",seed:13}),tn("plates",["lava","desert"],{style:"plates",seed:59}),tn("rifts",["lava"],{style:"volcanic",seed:79,scale:.7,rivers:1.5})],si=(n,e,t=[])=>({file:`lib/giant_${n}.jpg`,tags:t,gen:{type:"giant",...e}}),Hd=[si("jovian",{seed:3,bands:9,turb:1,vortices:9,great:1},["gas"]),si("zoned",{seed:19,bands:14,turb:.7,vortices:14,great:0},["gas"]),si("stormy",{seed:37,bands:6,turb:1.8,vortices:22,great:1},["gas"]),si("saturnian",{seed:53,bands:8,turb:.35,vortices:4,great:0,soft:1},["gas","ice"]),si("calm",{seed:67,bands:4,turb:.3,vortices:3,great:0,soft:1.6},["ice"]),si("squalls",{seed:89,bands:5,turb:.9,vortices:7,great:1,soft:1.2},["ice","gas"]),si("pinstripe",{seed:101,bands:20,turb:.45,vortices:10,great:0},["gas"]),si("tempest",{seed:113,bands:7,turb:1.4,vortices:12,great:1,soft:.5},["gas"]),si("mild",{seed:127,bands:6,turb:.5,vortices:5,great:0,soft:1.9},["ice"])],mo=(n,e)=>({file:`lib/deck_${n}.jpg`,gen:{type:"deck",...e}}),Vd=[mo("chevron",{seed:7,sweep:1}),mo("veiled",{seed:43,sweep:.4,soft:1.5}),mo("swirled",{seed:61,sweep:1.6,cells:1})],za=(n,e,t)=>({file:`lib/star_${n}.jpg`,classes:e,gen:{type:"star",...t}}),bl=[za("quiet",["G","F","K"],{seed:2,cells:64,spots:5,spotSize:.035,belt:[.08,.45]}),za("active",["G","K","M"],{seed:14,cells:58,spots:16,spotSize:.05,belt:[.1,.55]}),za("spotted",["M","K"],{seed:26,cells:46,spots:9,spotSize:.13,belt:[.2,1.3]}),za("giant",["RG","RSG","C"],{seed:38,cells:7,spots:4,spotSize:.3,belt:[0,1.4],soft:1}),za("smooth",["A","B","BSG","WD"],{seed:50,cells:80,spots:0,spotSize:0,belt:[0,1],soft:.6})],Hi=(n,e,t=[])=>({file:`lib/rings_${n}.png`,tags:t,gen:{type:"rings",...e}}),Wd=[Hi("saturn",{style:"saturn"},["sol"]),Hi("uranus",{style:"uranus"},["sol"]),Hi("broad",{style:"random",seed:4,gaps:3,dense:1}),Hi("gapped",{style:"random",seed:16,gaps:9,dense:.8}),Hi("dusty",{style:"random",seed:28,gaps:2,dense:.35}),Hi("ringlets",{style:"random",seed:40,gaps:16,dense:.6,narrow:1}),Hi("twin",{style:"random",seed:52,gaps:1,dense:.9,split:1})],Px=[...Gd,...Hd,...Vd,...bl,...Wd],Xd=10275,qd=.9,Dt=n=>Xd*Math.pow(n,qd),Lx=n=>Math.pow(n/Xd,1/qd),Dx=333e3,lc=307e5,cc=4.78,Yd=1.9,Kd=1.47,jd=1.8;function Ct(n,e,t,i,a={}){let s=7;for(const o of n)s=(s*31+o.charCodeAt(0))%997;const r=a.g??.3+s%17/100;return{name:n,kind:"rocky",radius:e,dist:t,period:i,tint:[1,1,1],...a,uniforms:{uOff:[s%29,(s>>2)%23,(s>>1)%19],uHiA:[r*.7,r*.66,r*.62],uHiB:[r*1.4,r*1.32,r*1.25],uMare:2,uCrat:1.4}}}const dr=[{name:"mercury",kind:"rocky",radius:2.9,mass:.055,orbit:Dt(.387),tilt:.03,spin:.15,incl:.12,maps:{tMap:"sol/mercury_color_2k.jpg"},uniforms:{uOff:[11,3,27],uTint:[1,.95,.88],uGain:1.25,uHiA:[.27,.255,.245],uHiB:[.56,.53,.5],uLoA:[.2,.19,.185],uMare:.64,uCrat:1.35}},{name:"venus",kind:"venus",radius:7.1,mass:.815,orbit:Dt(.723),tilt:3.09,spin:-.05,incl:.06},{name:"earth",kind:"earth",radius:7.5,mass:1,orbit:Dt(1),tilt:.41,spin:.6,incl:0,maps:{tMap:"sol/earth_color_2k.jpg",tAux:"sol/earth_water_2k.jpg",tLights:"sol/earth_lights_2k.png",tHgt:"sol/earth_height_2k.jpg"},uniforms:{uHgtAmp:2.2},moons:[{name:"moon",kind:"rocky",radius:2,dist:22,distR:13,period:12,incl:.09,plane:"ecl",tint:[1.06,1.03,1],maps:{tMap:"sol/moon_color_2k.jpg",tHgt:"sol/moon_height_1k.jpg"},uniforms:{uOff:[4,19,8],uHiA:[.36,.35,.34],uHiB:[.72,.7,.67],uLoA:[.15,.15,.155],uMare:.47,uCrat:1.1}}]},{name:"mars",kind:"desert",radius:4,mass:.107,orbit:Dt(1.524),tilt:.44,spin:.58,incl:.03,maps:{tMap:"sol/mars_color_2k.jpg",tHgt:"sol/mars_height_2k.jpg"},uniforms:{uGain:1.35,uHgtAmp:.05,uA:[.72,.38,.2],uB:[.45,.2,.1],uC:[.88,.72,.6],uAtmo:[.8,.5,.3],uCap:1,uDunes:.8},moons:[{name:"phobos",kind:"rocky",radius:.7,dist:9,period:3,tint:[1,1,1],uniforms:{uOff:[2,5,9],uHiA:[.2,.17,.15],uHiB:[.36,.3,.26],uMare:2,uCrat:1.8}},{name:"deimos",kind:"rocky",radius:.5,dist:14,period:8,tint:[1,1,1],uniforms:{uOff:[8,1,3],uHiA:[.24,.2,.17],uHiB:[.42,.35,.3],uMare:2,uCrat:.7}}]},{name:"ceres",kind:"rocky",radius:1.3,mass:16e-5,orbit:Dt(2.77),tilt:.07,spin:.5,incl:.18,maps:{tMap:"sol/ceres_color_1k.jpg"},uniforms:{uGain:.75,uOff:[6,14,2],uHiA:[.17,.165,.16],uHiB:[.33,.32,.31],uMare:2,uCrat:1.3}},{name:"jupiter",kind:"giant",radius:45,mass:317.8,orbit:Dt(5.203),tilt:.05,spin:1.1,incl:.023,maps:{tMap:"sol/jupiter_color_2k.jpg"},uniforms:{uGain:1.1,uA:[.88,.8,.66],uB:[.58,.36,.22],uC:[.96,.92,.85],uFreq:10,uSpot:1,uWarp:.9,uAtmo:[.6,.45,.3]},moons:[Ct("amalthea",.7,32,3.5),{name:"io",kind:"rocky",radius:2.1,dist:42,period:6,tint:[1,1,1],maps:{tMap:"sol/io_color_1k.jpg"},uniforms:{uGain:1.15,uOff:[13,7,21],uHiA:[.8,.68,.22],uHiB:[.98,.92,.55],uMare:2,uCrat:0,uVolc:1}},{name:"europa",kind:"rocky",radius:1.8,dist:54,period:12,tint:[1,1,1],maps:{tMap:"sol/europa_color_1k.jpg"},uniforms:{uTint:[1,.96,.88],uGain:1.1,uOff:[17,2,6],uHiA:[.74,.7,.64],uHiB:[.95,.93,.9],uMare:2,uCrat:.08,uCrack:1,uCrackC:[.5,.3,.2]}},{name:"ganymede",kind:"rocky",radius:3,dist:70,period:24,tint:[1,1,1],maps:{tMap:"sol/ganymede_color_1k.jpg"},uniforms:{uGain:1.25,uOff:[5,25,12],uHiA:[.42,.4,.37],uHiB:[.7,.67,.62],uLoA:[.2,.17,.15],uMare:.55,uCrat:.9,uCrack:.4,uCrackC:[.75,.72,.68]}},{name:"callisto",kind:"rocky",radius:2.8,dist:92,period:56,tint:[1,1,1],maps:{tMap:"sol/callisto_color_1k.jpg"},uniforms:{uTint:[1,.93,.84],uGain:2.4,uOff:[22,9,15],uHiA:[.17,.15,.135],uHiB:[.34,.31,.28],uMare:2,uCrat:1.9}},Ct("himalia",.9,118,100,{incl:.47,plane:"ecl"}),Ct("elara",.6,128,112,{incl:.5,plane:"ecl"}),Ct("ananke",.5,150,-150,{incl:.52,plane:"ecl",g:.25}),Ct("pasiphae",.6,162,-170,{incl:.58,plane:"ecl",g:.27})]},{name:"saturn",kind:"giant",radius:38,mass:95.2,orbit:Dt(9.537),tilt:.47,spin:.9,incl:.04,rings:[1.236,2.27],ringTex:"lib/rings_saturn.png",maps:{tMap:"sol/saturn_color_2k.jpg"},uniforms:{uA:[.9,.82,.62],uB:[.74,.64,.45],uC:[.96,.92,.8],uFreq:7,uWarp:.35,uSpot:0,uAtmo:[.8,.7,.45]},moons:[Ct("mimas",.9,51,6,{g:.5,maps:{tMap:"sol/mimas_color_1k.jpg"}}),{name:"enceladus",kind:"rocky",radius:1.1,dist:58,period:8,tint:[1,1,1],maps:{tMap:"sol/enceladus_color_1k.jpg"},uniforms:{uGain:1.15,uOff:[3,11,30],uHiA:[.88,.9,.93],uHiB:[1,1,1],uMare:2,uCrat:.2,uCrack:.7,uCrackC:[.45,.6,.75]}},Ct("tethys",1.4,65,11,{g:.55,maps:{tMap:"sol/tethys_color_1k.jpg"}}),Ct("dione",1.4,71,14,{g:.5,maps:{tMap:"sol/dione_color_1k.jpg"}}),{name:"rhea",kind:"rocky",radius:1.8,dist:78,period:18,tint:[1,1,1],maps:{tMap:"sol/rhea_color_1k.jpg"},uniforms:{uOff:[9,16,4],uHiA:[.46,.46,.46],uHiB:[.76,.76,.75],uMare:2,uCrat:1.25}},{name:"titan",kind:"venus",radius:3.4,dist:100,period:34,tint:[.95,.6,.28]},Ct("hyperion",.8,112,42,{g:.35}),Ct("iapetus",1.8,135,70,{g:.3,incl:.28,plane:"ecl",maps:{tMap:"sol/iapetus_color_1k.jpg"}}),Ct("phoebe",.8,165,-110,{g:.18,incl:.3,plane:"ecl"})]},{name:"uranus",kind:"giant",radius:20.5,mass:14.5,orbit:Dt(19.19),ice:!0,tilt:1.71,spin:-.7,incl:.013,rings:[1.604,2.034],ringTex:"lib/rings_uranus.png",ringCol:[[.62,.64,.68],[.42,.42,.44]],uniforms:{uA:[.66,.88,.91],uB:[.52,.8,.86],uC:[.8,.94,.96],uFreq:2,uSpot:0,uWarp:.15,uAtmo:[.4,.8,.9]},moons:[{name:"miranda",kind:"rocky",radius:1,dist:30,period:7,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.52,.52,.54],uHiB:[.82,.82,.84],uMare:2,uCrat:1}},{name:"ariel",kind:"rocky",radius:1.4,dist:38,period:11,tint:[1,1,1],uniforms:{uOff:[15,7,3],uHiA:[.55,.55,.56],uHiB:[.86,.86,.86],uMare:2,uCrat:1}},{name:"umbriel",kind:"rocky",radius:1.4,dist:47,period:16,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.2,.2,.21],uHiB:[.38,.38,.4],uMare:2,uCrat:1}},{name:"titania",kind:"rocky",radius:1.8,dist:58,period:24,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.4,.37,.35],uHiB:[.68,.63,.6],uMare:2,uCrat:1}},Ct("caliban",.5,84,-48,{incl:.5,plane:"ecl",g:.25}),Ct("sycorax",.7,96,-60,{incl:.55,plane:"ecl",g:.3}),{name:"oberon",kind:"rocky",radius:1.7,dist:70,period:32,tint:[1,1,1],uniforms:{uOff:[18,7,3],uHiA:[.34,.3,.28],uHiB:[.6,.53,.5],uMare:2,uCrat:1}}]},{name:"neptune",kind:"giant",radius:20,mass:17.1,orbit:Dt(30.07),tilt:.49,spin:.8,incl:.03,maps:{tMap:"sol/neptune_color_1k.jpg"},uniforms:{uA:[.2,.34,.8],uB:[.08,.14,.5],uC:[.55,.7,1],uFreq:5,uSpot:0,uWarp:.9,uAtmo:[.25,.45,1]},moons:[Ct("larissa",.5,24,3),Ct("proteus",1.1,32,5),{name:"triton",kind:"rocky",radius:2.2,dist:44,period:-14,incl:.5,tint:[1,1,1],maps:{tMap:"sol/triton_color_1k.jpg"},uniforms:{uGain:1.1,uTint:[1,.93,.9],uOff:[19,13,7],uHiA:[.72,.67,.64],uHiB:[.95,.88,.85],uLoA:[.3,.24,.22],uMare:.6,uCrat:.15,uCrack:.4,uCrackC:[.35,.28,.25]}},Ct("nereid",.7,82,90,{incl:.5,plane:"ecl"})]},{name:"pluto",kind:"ice",radius:1.9,mass:.0022,orbit:Dt(39.5),tilt:2.1,spin:-.1,incl:.3,maps:{tMap:"sol/pluto_color_2k.jpg"},uniforms:{uGain:1.15,uA:[.82,.7,.58],uB:[.4,.24,.17],uC:[.94,.88,.8],uAtmo:[.55,.65,.9],uHeart:1},moons:[Ct("styx",.3,9.5,6.5),{name:"charon",kind:"rocky",radius:1,dist:7,period:5,tint:[1,1,1],maps:{tMap:"sol/charon_color_1k.jpg"},uniforms:{uOff:[14,4,20],uHiA:[.36,.34,.33],uHiB:[.6,.57,.55],uMare:2,uCrat:.6}},Ct("nix",.35,11,8),Ct("kerberos",.3,12.6,10),Ct("hydra",.4,14.5,12)]}];{const n={jupiter:24,saturn:20,uranus:14,neptune:13.5};for(const e of dr)for(const t of e.moons||[])t.dist=e.radius*(t.distR??Math.pow(t.dist/(n[e.name]??e.radius),jd))}const Nx={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:Ax,bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55],real:!0},Ux={name:"sun",class:"G",radius:172,extent:172,temperature:5772,lum:1,ramp:[[.32,.07,.01],[.8,.34,.05],[1,.7,.24],[1.15,.93,.6]],corona:[[1,.45,.1],[1,.85,.55]],prom:[[1.6,.25,.05],[2.2,.9,.4]],arc:[[1.7,.45,.08],[2.6,1.5,.7]],light:16767400,spotCut:.55},wr=n=>Math.min(1,Math.max(0,n)),Ae=(n,e,t)=>n+(e-n)*t,ka=(n,e,t)=>{n=(n%1+1)%1;const i=Math.floor(n*6),a=n*6-i,s=t*(1-e),r=t*(1-a*e),o=t*(1-(1-a)*e);return[[t,o,s],[r,t,s],[s,t,o],[s,r,t],[o,s,t],[t,s,r]][i%6]};function Ix(n){const e=n/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),i=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),a=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307,s=[t,i,a].map(l=>wr(l/255)),r=.3*s[0]+.59*s[1]+.11*s[2],o=s.map(l=>wr(r+(l-r)*1.5)),c=Math.max(...o);return o.map(l=>l/c)}const ri=(n,e,t=1)=>n.map(i=>Math.pow(i,e)*t),Eu=["ka","ve","ly","ra","to","mi","zan","dor","el","si","ar","un","qua","thi","nor","vex","ul","ae","ro","sha","ne","ox","ia","bel","tri","gar","on","ys"];function Ox(n){const e=new Set;return()=>{for(;;){const t=2+(n()<.4?1:0);let i="";for(let a=0;a<t;a++)i+=Eu[Math.floor(n()*Eu.length)];if(!e.has(i)&&i.length>=4)return e.add(i),i}}}function Fx(n){const e=n(),t=n()<.5?1:-1,i=Ae(.6,.95,n()),a=[ka(e,i,.55),ka(e+t*Ae(.1,.22,n()),i,.72),ka(e+t*Ae(.35,.55,n()),i,.92),ka(e+t*Ae(.55,.8,n())+.5,.9,1)],s=[n()*2-1,n()*1.6-.2,n()*2-1],r=n()<.6;return{seed:Math.floor(n()*1e3)+2,palette:a,strength:Ae(.4,.8,n()),cover:Ae(.34,.52,n()),starDensity:Ae(.5,1.8,n()),axis:s,bandWidth:Ae(4,10,n()),haze:ka(e+.05,.35,.85),core:r?[1,.78,.55]:[.65,.8,1]}}const Za=[{c:"M",type:"red dwarf",w:20,T:[2800,3800],R:[22,28],L:[.08,.35],spot:.5},{c:"K",type:"orange dwarf",w:18,T:[4200,5e3],R:[30,35],L:[.3,.7],spot:.52},{c:"G",type:"yellow dwarf",w:18,T:[5500,6e3],R:[35,40],L:[.8,1.3],spot:.55},{c:"F",type:"yellow-white star",w:10,T:[6300,7200],R:[40,46],L:[2,4],spot:.6},{c:"A",type:"white star",w:6,T:[7800,9800],R:[44,52],L:[6,14],spot:.9,squash:.35,con:.8},{c:"B",type:"blue star",w:6,T:[11e3,18e3],R:[50,62],L:[15,40],spot:.9,squash:.4,con:.8},{c:"RG",type:"red giant",w:7,T:[3600,4700],R:[95,150],L:[8,25],spot:.7,gran:.3,con:1.15,arcs:4},{c:"RSG",type:"red supergiant",w:2,T:[3300,3900],R:[230,320],L:[30,70],spot:.8,gran:.16,con:1.2,arcs:3},{c:"BSG",type:"blue supergiant",w:2,T:[14e3,26e3],R:[120,180],L:[40,80],spot:1.2,gran:.5,con:.7,arcs:3},{c:"C",type:"carbon star",w:3,T:[2700,3300],R:[85,125],L:[6,14],spot:.65,gran:.35,con:1.3,arcs:4,tint:[1,.45,.5]},{c:"WD",type:"white dwarf",w:5,T:[9e3,3e4],R:[9,13],L:[.03,.08],spot:1.2,gran:2.2,con:.5,arcs:0}],Bx=()=>Za.filter(n=>["M","K","G","F","WD"].includes(n.c)),Tu=n=>Za.find(e=>e.c===n);function yl(n,e,t,i={}){if(!t){let u=n()*Za.reduce((p,g)=>p+g.w,0);t=Za[0];for(const p of Za)if((u-=p.w)<0){t=p;break}}const a=Ae(t.T[0],t.T[1],n()),s=Ix(a).map((u,p)=>u*(t.tint?t.tint[p]:1)),r=wr((a-6500)/3e3),o=Ae(1,.8,wr((a-5900)/2600)),c=s.map((u,p)=>Ae(u,[.42,.62,1][p],r*.55)),l=[ri(c,4,.34*o),ri(c,2.4,.78*o),ri(c,1,1*o),c.map(u=>Ae(u,1,.45)*1.22*o)],d=Math.sqrt(o),h=Ae(t.R[0],t.R[1],n())*(t.c==="WD"?1:cc);return{name:e,class:t.c,type:t.type,radius:h,extent:h,temperature:a,lum:Ae(t.L[0],t.L[1],n()),ramp:l,corona:[ri(s,3,d),ri(s,1,d)],prom:[ri(s,5,1.6*d),ri(s,2,2.2*d)],arc:[ri(s,4,1.7*d),ri(s,1.5,2.6*d)],light:16777215,spotCut:t.spot,gran:t.gran??1,con:t.con??1,arcs:t.arcs??7,squash:i.squash??(t.squash&&n()<t.squash?Ae(.78,.9,n()):1)}}function zx(n,e,t,i){const a=i||Bn(n,Bx().map(c=>[c.w,c])),s=yl(n,t(),a);s.radius=Math.min(s.radius,e.radius*.95);const r=(e.radius+s.radius)*Ae(3.6,5.6,n()),o=Ae(.25,.5,n());e.companion=s,e.binary={sep:r,offP:r*o,offC:r*(1-o),omega:1.2*Math.sqrt(153e3/Math.pow(r/cc,3)),phase:n()*Math.PI*2},e.extent=Math.max(e.binary.offP+e.radius,e.binary.offC+s.radius),e.lum+=s.lum}const kx=[[1,1,1],[1.35,.8,.6],[1.2,1.1,.8],[.7,.68,.7],[1.1,.95,.9],[.8,.9,1.1],[.45,.45,.5],[1.5,.7,.5],[.8,1.15,.85],[1.1,.85,1.3],[1.6,1.4,.8],[.6,.75,1.3]],Gx=[[1,1,1],[.85,1,.9],[1.1,.8,.7],[.9,.9,1.15],[1.15,1,.6],[.7,1.25,.6],[1.35,.55,.5],[.65,.9,1.35],[1.2,.7,1.2],[.8,.75,.7]],Au=[[[.86,.74,.58],[.52,.32,.2],[.96,.92,.84],[.6,.45,.3]],[[.88,.8,.58],[.7,.6,.4],[.96,.92,.78],[.8,.7,.45]],[[.6,.8,.92],[.25,.45,.75],[.85,.95,1],[.35,.6,1]],[[.4,.75,.7],[.12,.4,.45],[.75,.95,.88],[.3,.9,.8]],[[.82,.45,.3],[.42,.16,.12],[.95,.75,.55],[.9,.4,.2]],[[.7,.55,.85],[.3,.2,.5],[.92,.85,.98],[.6,.4,.9]],[[.8,.18,.2],[.35,.05,.1],[.95,.55,.45],[1,.25,.25]],[[.95,.7,.75],[.65,.35,.45],[1,.92,.92],[1,.6,.7]],[[.45,.45,.48],[.12,.12,.15],[.75,.75,.78],[.5,.5,.6]],[[.92,.85,.35],[.6,.48,.12],[1,.97,.7],[1,.9,.35]],[[.2,.32,.75],[.05,.1,.35],[.55,.7,1],[.2,.4,1]],[[.45,.7,.3],[.18,.35,.12],[.8,.92,.55],[.5,.9,.3]],[[.95,.55,.15],[.55,.22,.05],[1,.85,.5],[1,.5,.1]]],Hx=[[[.72,.38,.2],[.45,.2,.1],[.85,.6,.4],[.8,.5,.3]],[[.85,.7,.4],[.6,.45,.25],[.95,.85,.6],[.9,.75,.5]],[[.55,.35,.5],[.3,.18,.3],[.75,.55,.7],[.7,.45,.7]],[[.9,.88,.82],[.6,.55,.5],[1,.97,.9],[.9,.9,.8]],[[.5,.55,.3],[.3,.35,.2],[.7,.72,.45],[.7,.8,.4]],[[.4,.18,.12],[.18,.07,.05],[.6,.3,.2],[.6,.25,.15]],[[.35,.5,.6],[.18,.28,.38],[.6,.75,.85],[.4,.6,.8]],[[.95,.6,.3],[.7,.3,.1],[1,.85,.55],[1,.6,.3]]],Vx=[[[.85,.92,1],[.45,.3,.25],[.95,.97,1],[.6,.8,1]],[[.6,.85,.9],[.2,.35,.45],[.85,.97,1],[.4,.9,1]],[[.95,.8,.85],[.55,.3,.35],[1,.92,.95],[1,.7,.8]],[[.95,.92,.75],[.5,.4,.2],[1,.98,.88],[1,.9,.5]],[[.7,.72,.78],[.3,.3,.35],[.92,.93,.97],[.6,.65,.8]],[[.7,.6,.85],[.28,.2,.45],[.9,.85,1],[.6,.5,1]]],Wx=[[[.12,.09,.08],[1,.25,.05],[1,.8,.3],[1,.3,.1]],[[.08,.08,.12],[.1,.4,1],[.6,.9,1],[.3,.5,1]],[[.14,.12,.06],[.8,.9,.1],[1,1,.6],[.9,1,.3]],[[.12,.06,.1],[.9,.1,.5],[1,.6,.85],[1,.3,.7]],[[.1,.12,.1],[.15,.9,.35],[.7,1,.75],[.3,1,.5]]],wl={temperate:{w:40,oa:[.01,.05,.2],ob:[.04,.2,.45],ga:[.1,.28,.07],gb:[.45,.38,.2],mt:[.45,.42,.4],at:[.25,.5,1],sea:[.45,.56],ice:[.78,.86],lights:1},ocean:{w:15,oa:[0,.06,.25],ob:[.05,.3,.55],ga:[.12,.35,.12],gb:[.55,.5,.3],mt:[.5,.48,.45],at:[.3,.55,1],sea:[.64,.7],ice:[.82,.9],lights:0},jungle:{w:15,oa:[.02,.1,.18],ob:[.05,.35,.38],ga:[.35,.08,.4],gb:[.65,.2,.35],mt:[.4,.3,.42],at:[.5,.35,.9],sea:[.44,.54],ice:[.8,.9],lights:0},arid:{w:10,oa:[.04,.1,.18],ob:[.1,.3,.4],ga:[.5,.38,.18],gb:[.78,.58,.32],mt:[.55,.4,.3],at:[.55,.6,.9],sea:[.34,.4],ice:[.9,.97],lights:1},tundra:{w:10,oa:[.02,.08,.2],ob:[.08,.25,.42],ga:[.25,.3,.22],gb:[.55,.55,.5],mt:[.55,.55,.58],at:[.45,.6,1],sea:[.46,.54],ice:[.38,.52],lights:1},rustsea:{w:10,oa:[.22,.05,.03],ob:[.5,.14,.07],ga:[.2,.26,.08],gb:[.5,.42,.15],mt:[.42,.3,.25],at:[.9,.5,.3],sea:[.46,.56],ice:[.85,.93],lights:0}};function Bn(n,e){let t=n()*e.reduce((i,a)=>i+a[0],0);for(const[i,a]of e)if((t-=i)<0)return a;return e[e.length-1][1]}const Zd=n=>[n()*60,n()*60,n()*60],Yn=(n,e,t=.08)=>n.map(i=>Math.max(0,i*(1+(e()*2-1)*t))),Nr=(n,e,t=.1)=>n.map(i=>Yn(i,e,t)),Un=(n,e)=>e[Math.floor(n()*e.length)];function Ru(n,e){const t=wl[e];return{uOff:Zd(n),uSea:Ae(t.sea[0],t.sea[1],n()),uCloudCut:Ae(.44,e==="arid"?.68:.58,n()),uOceanA:Yn(t.oa,n),uOceanB:Yn(t.ob,n),uGrassA:Yn(t.ga,n),uGrassB:Yn(t.gb,n),uMount:Yn(t.mt,n),uAtmo:t.at,uIceLat:Ae(t.ice[0],t.ice[1],n()),uLights:t.lights}}function Jd(n,e){const t={uOff:Zd(n)};if(e==="rocky")t.uTint=Yn(Un(n,kx),n);else if(e==="venus")t.uTint=Yn(Un(n,Gx),n);else{const i=Nr(Un(n,e==="desert"?Hx:e==="ice"?Vx:Wx),n);Object.assign(t,{uA:i[0],uB:i[1],uC:i[2],uAtmo:i[3]}),e==="desert"&&(t.uCap=n()<.7?1:0,t.uDunes=Ae(.3,1.4,n()))}return t}function go(n,e,t,i,a){const s=[],r=t.kind==="giant"?t.ice?Kd:Yd:1;let o=t.radius*(a?2.7:1.9);for(let c=0;c<i;c++){o*=Ae(1.12,1.3,n());const l=i>=4&&c>=i-2;l&&(o*=1.35);const d=s[s.length-1],h=m=>d?d.dist+d.radius+m+4:0,u=Math.min(Ae(.5,3.6,Math.pow(n(),1.8)),t.radius*.4)*(l?.6:1),p=t.kind==="giant",g=c===i-1&&p&&n()<.3?"venus":Bn(n,[[p?4:6,"rocky"],[p?3:1,"ice"],[p&&c===0?2:.4,"lava"],[1,"desert"]]),v=Jd(n,g);o=Math.max(o,h(g==="venus"?Math.max(u,3):u)),s.push({name:e(),kind:g,radius:g==="venus"?Math.max(u,3):u,dist:o,period:(l&&n()<.55?-1:1)*6*Math.pow(o/(42*r),1.5)*Ae(.85,1.15,n()),incl:l?.25+n()*.4:(n()-.5)*.12,plane:l||n()<.2?"ecl":"eq",tint:g==="venus"?Yn([.95,.6,.28],n,.3):g==="rocky"?Yn(Un(n,Xx),n):[1,1,1],uniforms:v})}for(const c of s)c.dist=t.radius*Math.pow(c.dist/t.radius,jd);return s}const Xx=[[1.3,1.3,1.3],[.7,.65,.6],[2.2,1.9,.7],[1.1,1,.95],[1.4,.8,.6],[2.2,2.2,2.4],[.85,.9,1.1],[.5,.5,.55],[1.5,1,.7]];function qx(n,e){return e<.6?Bn(n,[[34,"lava"],[30,"rocky"],[18,"venus"],[18,"desert"]]):e<1.7?Bn(n,[[22,"desert"],[20,"rocky"],[16,"venus"],[10,"garden"],[3,"lava"]]):Bn(n,[[38,"ice"],[26,"rocky"],[14,"desert"],[4,"venus"]])}const Yx={M:[.1,.25],K:[.08,.22],G:[.08,.2],F:[.12,.22],A:[.25,.3],B:[.4,.3],RG:[.3,.35],C:[.35,.35],RSG:[.55,.3],BSG:[.55,.3],WD:[.5,.35]};function Kx(n,e,t){const i=pi(n*2971+911),[a,s]=Yx[e.class]||[.1,.2],r=i(),o=a+(e.companion?.12:0);return r<o?0:r<o+s?1+Math.floor(i()*3):t}function jx(n,e,t,i=a=>a){const a=Math.sqrt(e.lum),s=2.7*a,r=Dt(a),o=4+Math.floor(n()*5),c=Math.max(0,Math.min(8,i(o)));if(!c)return{specs:[],home:-1,hz:r};const l=[];let d=Ae(.2,.5,n())*Math.max(a,.35),h=0;for(let m=0;m<c;m++){m>0&&(d*=e.extent>80*cc?Ae(1.35,1.6,n()):Ae(1.5,1.9,n()));const f=Math.max(Dt(d),h*1.4,e.extent*6);f>Dt(d)&&(d=Lx(f)),h=f;const w=d>s&&n()<.75,_={orbit:f,tilt:n()<.08?3+n()*.3:n()*.5,spin:(n()<.12?-1:1)*Ae(.08,1.2,n()),incl:n()*.08};if(_.name=t(),w){const C=n()<.4;_.kind="giant",_.ice=C,_.mass=C?Ae(10,40,n()):Math.exp(Ae(Math.log(40),Math.log(700),n())),_.radius=C?Kd*Ae(12,16,n()):Yd*Math.min(34,Math.max(15,24*Math.pow(_.mass/318,.15)));const R=Nr(Au[C?2+Math.floor(n()*2):Math.floor(n()*Au.length)],n);_.uniforms={uA:R[0],uB:R[1],uC:R[2],uFreq:Ae(4,14,n()),uSpot:n()<.4?1:0,uWarp:Ae(.5,2.2,n()),uAtmo:R[3]},n()<.35&&(_.rings=[1.3+n()*.1,Ae(1.9,2.6,n())]),_.moons=go(n,t,_,2+Math.floor(n()*(_.mass>100?8:5)),!!_.rings)}else{let C=qx(n,f/r);if(C==="garden"&&(C="earth"),_.kind=C,_.mass=Math.exp(Ae(Math.log(.05),Math.log(2.5),n())),_.radius=7.5*Math.pow(_.mass,.28),C==="earth"){const R=Bn(n,Object.entries(wl).map(([x,T])=>[T.w,x]));_.mass=Ae(.5,1.8,n()),_.radius=7.5*Math.pow(_.mass,.28),_.uniforms=Ru(n,R)}else _.uniforms=Jd(n,C);_.mass>.5&&n()<.5&&(_.moons=go(n,t,_,n()<.3?2:1,!1))}l.push(_)}let u=-1,p=1/0;l.forEach((m,f)=>{if(m.kind==="giant")return;const M=Math.abs(Math.log(m.orbit/r));M<p&&(p=M,u=f)});const g=c<4;u<0&&!g&&(u=0,Object.assign(l[0],{kind:"rocky",mass:1,radius:7.5,rings:void 0,moons:void 0})),u<0&&l.forEach((m,f)=>{const M=Math.abs(Math.log(m.orbit/r));M<p&&(p=M,u=f)});const v=l[u];(!g||v.kind!=="giant"&&p<Math.log(1.7))&&(v.kind="earth",v.mass=Ae(.6,1.8,n()),v.radius=7.5*Math.pow(v.mass,.28),v.tilt=n()*.5,v.spin=Ae(.3,.9,n()),v.uniforms=Ru(n,Bn(n,Object.entries(wl).map(([m,f])=>[f.w,m]))),!v.moons&&n()<.7&&(v.moons=go(n,t,v,n()<.25?2:1,!1)));for(const m of l){if(!m.moons)continue;const f=Math.min(...l.filter(M=>M!==m).map(M=>Math.abs(M.orbit-m.orbit)),1/0);m.moons=m.moons.filter(M=>M.dist*3<f),m.moons.length||delete m.moons}return{specs:l,home:u,hz:r}}const Zx=[[[.93,.89,.82],[.72,.6,.45]],[[.9,.93,1],[.6,.66,.78]],[[.8,.62,.5],[.5,.3,.22]],[[.62,.62,.66],[.3,.29,.3]],[[1,.9,.7],[.85,.55,.3]]];function vo(n){const e=n()*Math.PI*2,t=Math.cos(e),i=Math.sin(e),a=n()<.5?-1:1,s=n()<.5?-1:1;return[t*a,0,-i*a,0,s,0,i,0,t]}function Jx(n){const e=n(),t=n()*Math.PI*2,i=n()*Math.PI*2,a=Math.sqrt(1-e),s=Math.sqrt(e),r=a*Math.sin(t),o=a*Math.cos(t),c=s*Math.sin(i),l=s*Math.cos(i),d=n()<.5?-1:1;return[d*(1-2*(o*o+c*c)),d*2*(r*o+c*l),d*2*(r*c-o*l),2*(r*o-c*l),1-2*(r*r+c*c),2*(o*c+r*l),2*(r*c+o*l),2*(o*c-r*l),1-2*(r*r+o*o)]}function Qd(n){const e=pi(n.seed*7919+4242),t=s=>{if(!s.maps?.tMap)if(s.kind==="giant"){const r=Un(e,Hd.filter(l=>l.tags.includes(s.ice?"ice":"gas")));s.lib={tex:r.file,rot:vo(e)};const o=s.uniforms,c=e();o.uStormC??=c<.45?o.uB.map((l,d)=>l*[1.25,.8,.65][d]):c<.75?o.uC.map(l=>Math.min(1,l*1.1)):o.uB.map(l=>l*.55)}else if(s.kind==="venus")s.lib={tex:Un(e,Vd).file,rot:vo(e)};else{const r=Un(e,Gd.filter(o=>o.kinds.includes(s.kind)));s.lib={tex:r.file,rot:Jx(e),feat:r.gen?.style==="craters"?1:-1}}};for(const s of n.planets){t(s),s.rings&&!s.ringTex&&(s.ringTex=Un(e,Wd.filter(r=>!r.tags.includes("sol"))).file,s.ringCol=Nr(Un(e,Zx),e,.06));for(const r of s.moons||[])t(r)}for(const s of n.planets)s.water=s.kind==="earth";const i=n.star,a=bl.filter(s=>s.classes.includes(i.class));for(const s of[i,i.companion])s&&!s.lib&&(s.lib={tex:Un(e,s===i?a:bl.filter(r=>r.classes.includes(s.class))).file,rot:vo(e)});return n}function El(n){const e={tMap:"color",tLights:"color"},t=new Set,i=[],a=[],s=(d,h,u)=>{h&&!t.has(h)&&(t.add(h),d.push([h,u]))},r=(d,h)=>{for(const[u,p]of Object.entries(h.maps||{}))s(d,p,e[u]||"data");s(d,h.lib?.tex,"data"),s(d,h.ringTex,"strip")},o=d=>{const h=[];return d&&(t.clear(),r(h,d),(d.moons||[]).forEach(u=>r(h,u))),h.map(([u])=>u)},c=[[n.star.lib?.tex,n.star.companion?.lib?.tex].filter(Boolean),...n.planets.map(o)];t.clear();const l=n.planets[n.home];l&&(r(i,l),(l.moons||[]).forEach(d=>r(i,d))),s(i,n.star.lib?.tex,"data"),s(i,n.star.companion?.lib?.tex,"data");for(const d of n.planets)r(a,d),(d.moons||[]).forEach(h=>r(a,h));return{critical:i,rest:a,all:[...i,...a],per:c}}const Qx=[[[1,.78,.55],[.85,.62,.45],[.55,.5,.55]],[[1,.9,.75],[.75,.8,.9],[.45,.6,.95]],[[.95,.6,.4],[.7,.4,.35],[.4,.3,.4]],[[.85,.9,.8],[.5,.75,.7],[.3,.5,.65]],[[1,.85,.6],[.9,.55,.6],[.55,.4,.75]]],$x=["disc","torus","arcs","shell","glow"];function e1(n,e,t,i,a,s){const r=pi(n*104729+1337),o=e.class,c=["RG","RSG","C"].includes(o),l=["A","B","BSG"].includes(o);let d=c?Bn(r,[[70,"shell"],[8,"disc"],[22,null]]):o==="WD"?Bn(r,[[55,"shell"],[15,"disc"],[30,null]]):l?Bn(r,[[35,"glow"],[15,"disc"],[8,"arcs"],[42,null]]):Bn(r,[[17,"disc"],[11,"torus"],[11,"arcs"],[61,null]]);if(a&&(d=$x.includes(a)?a:null),!d)return null;const h=e.extent,u={type:d,seed:Math.floor(r()*1e3),round:0,flare:.15,fall:.6,edgeIn:.12,edgeOut:.3,banding:.5,bands:Ae(5,14,r()),clump:.45,cut:.5,spiral:Ae(1.2,3.2,r())*(r()<.5?-1:1),freq:Ae(1.4,2.4,r()),arms:2+Math.floor(r()*3),tau:.7,hk:.06,light:1.7,lightFall:.55,forward:Ae(.35,.5,r()),emis:[0,0,0],emisK:0,gaps:[],colors:Nr(Un(r,Qx),r,.08)};if(d==="disc")u.rin=h*Ae(2.2,3.5,r()),u.rout=Math.max(u.rin*4,i*Ae(.35,.9,r())),u.hk=Ae(.045,.085,r()),u.flare=Ae(.1,.25,r()),u.tau=Ae(.35,.8,r()),u.clump=Ae(.25,.5,r()),u.cut=.46;else if(d==="torus"||d==="arcs"){const m=Math.floor(r()*t.length),f=m>=t.length-1?i*Ae(1.18,1.4,r()):Math.sqrt(t[m].orbit*t[m+1].orbit),M=d==="arcs"?Ae(.22,.32,r()):Ae(.12,.22,r());u.rin=Math.max(f*(1-M),h*2.5),u.rout=f*(1+M),u.edgeIn=.4,u.edgeOut=.4,u.banding=.25,u.flare=0,u.hk=Ae(.07,.13,r()),u.fall=0,u.tau=Ae(.3,.6,r()),u.light=1.1,u.lightFall=.3,u.freq=Ae(3,5,r()),u.arms=4+Math.floor(r()*4),d==="arcs"?(u.clump=.97,u.cut=Ae(.52,.58,r()),u.hk*=1.4,u.tau*=2.2,u.spiral*=2):(u.clump=Ae(.6,.85,r()),u.cut=.47)}else d==="shell"?(u.round=1,u.hk=Ae(1.3,3.5,r()),u.flare=0,u.spiral*=.25,u.rin=h*Ae(1.5,2.2,r()),u.rout=Math.max(u.rin*5,i*Ae(.45,1.1,r())),u.shells=Array.from({length:2+Math.floor(r()*3)},()=>[Ae(.1,.9,r()),Ae(.04,.12,r()),Ae(.5,1,r())]),u.banding=.2,u.fall=.3,u.edgeIn=.05,u.clump=Ae(.55,.85,r()),u.cut=.47,u.freq=Ae(2.5,5,r()),u.tau=Ae(.8,1.6,r()),u.light=1.5,u.lightFall=.5,o==="WD"?(u.colors=[[.35,.95,.85],[.5,.6,1],[1,.3,.4]],u.emis=[.55,.75,.9],u.emisK=.5,u.light=.5,u.tau*=.6):o==="C"?u.colors=[[1,.45,.3],[.6,.2,.18],[.3,.12,.14]]:u.colors=[[1,.75,.5],[.9,.5,.35],[.5,.3,.3]]):(u.rin=h*Ae(1.25,1.5,r()),u.rout=u.rin*Ae(5,9,r()),u.hk=Ae(.05,.09,r()),u.flare=.3,u.tau=Ae(.6,1,r()),u.clump=.25,u.fall=1.2,u.banding=.3,u.edgeIn=.04,u.edgeOut=.5,u.colors=[[1,.75,.8],[1,.4,.55],[.7,.25,.6]],u.emis=[1,.3,.42],u.emisK=.9,u.light=.8);const p=pi(n*15485863+77),g=(m,f)=>s?s.includes(m):p()<f;Object.assign(u,{tilt:0,node:p()*Math.PI*2,warp:0,twist:0,span:.5,shear:0,faint:0}),d==="shell"?(u.tilt=Ae(-1.2,1.2,p()),g("partial",.4)&&(u.span=Ae(.14,.3,p()),u.faint=Ae(0,.12,p()),u.tau*=1.3)):(g("tilt",d==="glow"?.2:.38)&&(u.tilt=(d!=="disc"&&d!=="glow"&&p()<.25?Ae(.9,1.5,p()):Ae(.12,.6,p()))*(p()<.5?-1:1)),d==="disc"&&g("warp",.3)&&(u.warp=Ae(.1,.3,p()),u.twist=Ae(-2.5,2.5,p())),d!=="glow"&&g("partial",.3)&&(u.span=Ae(.13,.4,p()),u.shear=Ae(.05,.3,p())*Math.sign(u.spiral),u.faint=p()<.5?0:Ae(.03,.15,p()),u.tau*=1.25));for(const m of t){if(Math.abs(u.tilt)>.05)break;u.round||m.orbit<u.rin||m.orbit>u.rout||u.gaps.push([m.orbit,Math.max(m.radius*5,m.orbit*(m.kind==="giant"?.1:.06)),m.kind==="giant"?.95:.75])}const v=Math.sqrt(u.rin*u.rout);return u.omega=.5*Math.sqrt(lc/(v*v*v)),u}const t1=Qd({seed:0,name:"sun",sky:Nx,star:Ux,sunMass:lc,planets:dr,home:2,outer:dr[dr.length-1].orbit});function Tl(n=0,e={}){const t=Math.abs(Math.floor(Number(n)||0));if(t===0)return t1;const i=pi(t),a=Ox(i),s=wx(t),r=s?yl(i,s.name,Tu(s.cls),{squash:s.squash}):yl(i,a());(s?s.comp:i()<.32)&&zx(i,r,a,s&&Tu(s.comp));const o=Fx(i),c=e.planets!=null&&e.planets!==""&&Number.isFinite(Number(e.planets))?Math.floor(Number(e.planets)):null,{specs:l,home:d,hz:h}=jx(i,r,a,g=>c??s?.planets??Kx(t,r,g)),u=l.length?l[l.length-1].orbit:Math.max(h*6,r.extent*40),p=e1(t,r,l,u,e.gas,e.gasMod?e.gasMod.split(","):null);return Qd({seed:t,name:r.name,sky:o,star:r,sunMass:lc,planets:l,home:d,outer:u,gas:p})}const n1=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,i1=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uSeed;
  uniform float uSize;
  uniform vec3 uC0, uC1, uC2, uC3;      // palette, cool -> hot
  uniform vec3 uAxis, uHaze, uCore;     // galactic plane normal, haze and core glow colours
  uniform float uStrength, uCover, uStarDens, uBandW;
  uniform float uReal;                          // 1 = the Sun's real sky
  uniform vec3 uCoreDir;                        // galactic centre (real sky)
  uniform vec4 uStarDir[88];                    // xyz direction, w magnitude
  uniform vec3 uStarCol[88];
  uniform vec4 uBlobDir[4];                     // xyz direction, w angular radius
  uniform vec3 uBlobCol[4];
  uniform int uNStars, uNBlobs;

  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);   // quintic: no lattice creases
    return mix(
      mix(mix(hash13(i),               hash13(i + vec3(1,0,0)), f.x),
          mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x),
          mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }

  // Rotation between octaves hides the lattice axes.
  const mat3 ROT = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);
  float fbm(vec3 p) {
    float a = 0.5, s = 0.0;
    for (int i = 0; i < 6; i++) {
      s += a * vnoise(p);
      p = ROT * p * 2.03 + 11.7;
      a *= 0.5;
    }
    return s / 0.96875;
  }

  // One layer of procedural stars: jittered point per grid cell.
  vec3 starLayer(vec3 d, float scale, float density, float seedOff) {
    vec3 q = d * scale + seedOff;
    vec3 cell = floor(q);
    float h = hash13(cell);
    if (h < 1.0 - density) return vec3(0.0);
    vec3 c = cell + 0.3 + 0.4 * hash33(cell + 7.1);
    float dist = length(q - c);
    // ~1.4 px radius regardless of cubemap size, capped so it stays inside its cell.
    float r = min(1.4 / (uSize * 0.5) * scale, 0.3);
    float core = 1.0 - smoothstep(0.0, r, dist);
    // Halo must reach exactly zero before the cell edge (>= 0.3 away), or the
    // cell boundary shows up as a square.
    float halo = exp(-dist / (r * 2.5)) * 0.15 * (1.0 - smoothstep(0.12, 0.29, dist));
    float temp = hash13(cell + 3.7);
    vec3 tint = mix(vec3(1.0, 0.55, 0.3), vec3(1.0, 0.95, 0.9), smoothstep(0.0, 0.5, temp));
    tint = mix(tint, vec3(0.6, 0.75, 1.0), smoothstep(0.55, 1.0, temp));
    float mag = 0.3 + 2.2 * pow(hash13(cell + 1.3), 3.0);
    return tint * (core + halo) * mag;
  }

  // The Sun's sky: a thin Milky Way along the true galactic plane, brightest and bulging toward Sagittarius,
  // split by the Great Rift, plus the real bright stars and the Magellanic Clouds / Andromeda.
  vec3 realSky(vec3 d) {
    vec3 axis = normalize(uAxis), cdir = normalize(uCoreDir);
    float lat = dot(d, axis);
    float cd = dot(d, cdir);
    float toward = 0.5 + 0.5 * cd;                      // 1 at the centre, 0 at the anticentre
    float ang = acos(clamp(cd, -1.0, 1.0));

    vec3 p = d * 3.0 + uSeed;
    float tex = fbm(p), tex2 = fbm(p * 2.7 + 5.0);
    float band = exp(-lat * lat * 110.0);               // the bright disc, about +-4 degrees
    float halo = exp(-lat * lat * 14.0);                // faint wide glow
    float cloud = band * (0.5 + 1.0 * tex2) + 0.14 * halo * tex;
    float bright = 0.08 + 0.42 * pow(toward, 2.5);

    // Great Rift: dark dust lanes along the plane, strongest on the centre side.
    float rift = smoothstep(0.46, 0.70, fbm(d * 4.5 + vec3(0.0, lat * 7.0, 0.0) + 11.0))
               * exp(-lat * lat * 260.0) * (0.30 + 0.70 * smoothstep(-0.1, 0.7, cd));
    float rift2 = smoothstep(0.55, 0.8, fbm(d * 9.0 + 3.0)) * band * (0.15 + 0.5 * smoothstep(0.0, 0.8, cd));

    vec3 warm = vec3(1.0, 0.86, 0.66), cool = vec3(0.72, 0.82, 1.0);
    vec3 mw = mix(cool, warm, pow(toward, 1.5)) * cloud * bright;
    float bulge = exp(-ang * ang * 28.0) * exp(-lat * lat * 24.0);
    mw += warm * bulge * 0.5;
    mw *= 1.0 - 0.92 * clamp(rift + rift2, 0.0, 1.0);

    // Faint unresolved stars, thicker in the plane.
    float dens = mix(0.012, 0.06, band) * 1.0;
    vec3 faint = starLayer(d, 110.0, dens * 0.8, 0.0)
               + starLayer(d, 240.0, dens * 1.4, 17.0)
               + starLayer(d, 520.0, dens * 2.5, 41.0);
    faint *= (1.0 - 0.8 * clamp(rift + rift2, 0.0, 1.0)) * 0.7;

    // Real bright stars.
    float px = 2.0 / uSize;                              // about one cubemap texel, in direction units
    vec3 stars = vec3(0.0);
    for (int i = 0; i < 88; i++) {
      if (i >= uNStars) break;
      float x = length(d - uStarDir[i].xyz);
      float m = uStarDir[i].w;
      float amp = clamp(pow(10.0, -0.4 * (m - 1.6)), 0.7, 6.0);
      float r = px * (1.1 + 0.55 * clamp(2.6 - m, 0.0, 3.0));
      if (x > r * 14.0) continue;
      float core = exp(-(x * x) / (r * r));
      float glow = exp(-x / (r * 3.0)) * 0.05 * clamp(2.4 - m, 0.0, 3.0);
      stars += uStarCol[i] * (core * amp + glow);
    }

    // Galaxies: soft glows.
    vec3 gal = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      if (i >= uNBlobs) break;
      float a = acos(clamp(dot(d, uBlobDir[i].xyz), -1.0, 1.0));
      float rr = uBlobDir[i].w;
      gal += uBlobCol[i] * exp(-(a * a) / (rr * rr)) * (0.7 + 0.5 * fbm(d * 40.0));
    }

    vec3 total = mw * uStrength * 1.6 + faint + stars + gal * 0.55;
    return 1.0 - exp(-total * 1.25);
  }

  void main() {
    if (uReal > 0.5) { gl_FragColor = vec4(realSky(normalize(vDir)), 1.0); return; }
    vec3 d = normalize(vDir);
    vec3 axis = normalize(uAxis);                   // galactic plane normal
    vec3 coreDir = normalize(cross(axis, vec3(0.0, 0.0, 1.0)) + 0.35 * axis);
    float lat = dot(d, axis);
    float band = exp(-lat * lat * uBandW);

    vec3 p = d * 2.2 + uSeed;
    vec3 w = vec3(fbm(p), fbm(p + vec3(5.2, 1.3, 2.8)), fbm(p + vec3(9.1, 4.7, 7.3)));
    float n = fbm(p * 1.3 + w * 2.0);

    float clouds = smoothstep(uCover, uCover + 0.48, n);
    float density = clouds * mix(0.18, 1.0, band);

    // Palette drifts across the sky: indigo -> teal -> magenta, amber hot spots.
    float hue = fbm(d * 1.2 + uSeed * 0.7 + 3.0);
    vec3 indigo = uC0, teal = uC1, magenta = uC2, amber = uC3;
    vec3 col = mix(indigo, teal, smoothstep(0.25, 0.50, hue));
    col = mix(col, magenta, smoothstep(0.50, 0.75, hue));
    col = mix(col, amber, smoothstep(0.70, 0.95, n));

    vec3 nebula = col * density * 1.5 * uStrength;

    // Bright emission filaments.
    float ridge = 1.0 - abs(2.0 * fbm(p * 3.1 + w * 2.5) - 1.0);
    nebula += col * 1.6 * pow(ridge, 5.0) * density * uStrength;

    // Dust lanes eat light along the plane.
    float dust = fbm(d * 4.0 + w * 1.5 + 11.0);
    float lane = smoothstep(0.50, 0.75, dust) * band;
    nebula *= 1.0 - 0.85 * lane;

    // Diffuse galactic haze + warm core glow.
    vec3 haze = uHaze * band * 0.10 * (0.5 + fbm(d * 6.0 + 2.0));
    float cd = max(dot(d, coreDir), 0.0);
    vec3 coreGlow = uCore * (pow(cd, 8.0) * 0.55 + pow(cd, 40.0) * 0.8) * (1.0 - 0.6 * lane);

    // Stars: denser in the plane, partially hidden by dust.
    float dens = mix(0.010, 0.055, band) * uStarDens;
    vec3 stars = starLayer(d, 110.0, dens * 0.8, 0.0)
               + starLayer(d, 240.0, dens * 1.4, 17.0)
               + starLayer(d, 520.0, dens * 2.5, 41.0);
    stars *= 1.0 - 0.6 * lane;

    vec3 total = nebula + haze + coreGlow + stars;
    total = 1.0 - exp(-total * 1.25);               // soft tonemap
    gl_FragColor = vec4(total, 1.0);
  }
`,a1={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:[.25,.9,.35],bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55]};function s1(n,{size:e=2048,sky:t=a1}={}){const i=t.seed,a=t.real?kd():null,s=(u,p,g)=>Array.from({length:p},(v,m)=>g(u,m)),r=(u,p)=>new rt(u[p*4]??0,u[p*4+1]??0,u[p*4+2]??0,u[p*4+3]??9),o=(u,p)=>new U(u[p*3]??0,u[p*3+1]??0,u[p*3+2]??0),c=u=>new U(...u),l=new Cr(e,{type:bt,generateMipmaps:!0,minFilter:ui}),d=new Ke({side:Yt,depthWrite:!1,uniforms:{uSeed:{value:new U(i*13.37,i*7.13,i*3.91)},uSize:{value:e},uC0:{value:c(t.palette[0])},uC1:{value:c(t.palette[1])},uC2:{value:c(t.palette[2])},uC3:{value:c(t.palette[3])},uAxis:{value:c(t.axis)},uHaze:{value:c(t.haze)},uCore:{value:c(t.core)},uReal:{value:a?1:0},uCoreDir:{value:c(Rx)},uStarDir:{value:s(a?.starDir??[],88,r)},uStarCol:{value:s(a?.starCol??[],88,o)},uBlobDir:{value:s(a?.blobDir??[],4,r)},uBlobCol:{value:s(a?.blobCol??[],4,o)},uNStars:{value:a?.nStars??0},uNBlobs:{value:a?.nBlobs??0},uStrength:{value:t.strength},uCover:{value:t.cover},uStarDens:{value:t.starDensity},uBandW:{value:t.bandWidth}},vertexShader:n1,fragmentShader:i1}),h=new $l;return h.add(new vt(new kn(1,64,32),d)),new br(.1,10,l).update(n,h),d.dispose(),h.children[0].geometry.dispose(),l.texture.userData.target=l,l.texture}const Li=`
  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float vnoise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f*f*f*(f*(f*6.0-15.0)+10.0);
    float a = hash13(i),               b = hash13(i + vec3(1,0,0));
    float c = hash13(i + vec3(0,1,0)), d = hash13(i + vec3(1,1,0));
    float e = hash13(i + vec3(0,0,1)), g = hash13(i + vec3(1,0,1));
    float h = hash13(i + vec3(0,1,1)), k = hash13(i + vec3(1,1,1));
    return mix(mix(mix(a,b,f.x), mix(c,d,f.x), f.y),
               mix(mix(e,g,f.x), mix(h,k,f.x), f.y), f.z);
  }
  const mat3 ROT = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);
  float fbm(vec3 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = ROT * p * 2.03; a *= 0.5; }
    return s;
  }
`,$d=`
  vec4 mapTex(sampler2D t, vec3 p) {
    float u = atan(p.z, -p.x) * 0.15915494;
    float v = 0.5 - asin(clamp(p.y, -1.0, 1.0)) * 0.31830989;
    vec2 a = vec2(fract(u), v), b = vec2(fract(u + 0.5), v);
    bool useA = fwidth(a.x) <= fwidth(b.x);                // pick the seam-free derivative so mips don't glitch
    vec2 dx = useA ? dFdx(a) : dFdx(b), dy = useA ? dFdy(a) : dFdy(b);
    return textureGrad(t, a, dx, dy);
  }
  // The same, for maps that are read as HEIGHT (bump lighting takes screen-space derivatives of what comes back).
  // Plain filtering is not smooth enough for that. Magnified, a bilinear map is a surface of flat facets whose
  // slope jumps at every texel edge; near 1:1 it changes from pixel to pixel, which the derivatives (shared by
  // each 2x2 block of pixels) turn into a weave of little squares along crater walls, cracks and coasts.
  // So the map is read through a quadratic B-spline on the mip whose texels are about a pixel or larger: the
  // slope is continuous, nothing changes faster than the derivatives can follow, and the 8-bit steps are averaged
  // away. Two mips are blended so there is no visible ring where the level changes. The nine texels are fetched
  // and weighted here, not by the GPU's bilinear filter: that keeps only 8 bits of the position between texels,
  // and those steps show up in the lighting as a crosshatch along the texel grid.
  vec4 splineTex(sampler2D t, vec2 uv, int lod) {
    ivec2 size = textureSize(t, lod);
    vec2 st = uv * vec2(size) - 0.5, c = floor(st + 0.5), f = st - c;       // f: -0.5 .. 0.5 from the nearest texel
    vec2 wa = 0.5 * (0.5 - f) * (0.5 - f), wb = 0.75 - f * f, wc = 0.5 * (0.5 + f) * (0.5 + f);
    ivec2 i = ivec2(c);
    int xa = (i.x - 1 + size.x) % size.x, xb = (i.x + size.x) % size.x, xc = (i.x + 1) % size.x;   // longitude wraps
    int ya = clamp(i.y - 1, 0, size.y - 1), yb = clamp(i.y, 0, size.y - 1), yc = clamp(i.y + 1, 0, size.y - 1);
    return wa.y * (wa.x * texelFetch(t, ivec2(xa, ya), lod) + wb.x * texelFetch(t, ivec2(xb, ya), lod) + wc.x * texelFetch(t, ivec2(xc, ya), lod))
         + wb.y * (wa.x * texelFetch(t, ivec2(xa, yb), lod) + wb.x * texelFetch(t, ivec2(xb, yb), lod) + wc.x * texelFetch(t, ivec2(xc, yb), lod))
         + wc.y * (wa.x * texelFetch(t, ivec2(xa, yc), lod) + wb.x * texelFetch(t, ivec2(xb, yc), lod) + wc.x * texelFetch(t, ivec2(xc, yc), lod));
  }
  vec4 mapTexS(sampler2D t, vec3 p) {
    float u = atan(p.z, -p.x) * 0.15915494;
    float v = 0.5 - asin(clamp(p.y, -1.0, 1.0)) * 0.31830989;
    vec2 a = vec2(fract(u), v), b = vec2(fract(u + 0.5), v);
    bool useA = fwidth(a.x) <= fwidth(b.x);
    vec2 dx = useA ? dFdx(a) : dFdx(b), dy = useA ? dFdy(a) : dFdy(b);
    vec2 size = vec2(textureSize(t, 0));
    float foot = max(length(dx * size), length(dy * size));          // texels per pixel
    float lod = max(0.0, log2(max(foot, 1e-6)) + 0.6), l0 = floor(lod);
    if (l0 > 5.0) return textureGrad(t, a, dx, dy);                   // far away: the ordinary mips are smooth enough
    return mix(splineTex(t, a, int(l0)), splineTex(t, a, int(l0) + 1), lod - l0);
  }
`,r1=`
  varying vec3 vObj;
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  void main() {
    vObj = normalize(position);
    vNormalV = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,o1=`
  precision highp float;
  uniform float uTime;
  uniform vec3 uHeat0, uHeat1, uHeat2, uHeat3;   // cool -> white-hot, set per star
  uniform float uSpotCut;                         // higher = fewer sunspots
  uniform float uGran, uCon;                      // granulation scale, surface contrast
  // Library star map (texlib.js): R convection cells, G spots (penumbra 0.5, umbra 1), B faculae
  uniform sampler2D tStar; uniform float uUseStar; uniform mat3 uStarRot;
  varying vec3 vObj;
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  ${Li}
  ${$d}

  vec3 ramp(float t) {
    vec3 c0 = uHeat0, c1 = uHeat1, c2 = uHeat2, c3 = uHeat3;
    t = clamp(t, 0.0, 1.0);
    vec3 c = mix(c0, c1, smoothstep(0.0, 0.35, t));
    c = mix(c, c2, smoothstep(0.3, 0.7, t));
    return mix(c, c3, smoothstep(0.65, 1.0, t));
  }

  void main() {
    vec3 p = normalize(vObj);
    float t = uTime;

    // Slow, large-scale plasma flow warps the fine convection cells.
    vec3 flow = vec3(fbm(p * 2.5 + vec3(0.0, t * 0.12, 0.0)),
                     fbm(p * 2.5 + vec3(5.2, 1.3, t * 0.12)),
                     fbm(p * 2.5 + vec3(t * 0.12, 9.1, 2.7)));
    vec3 q = p + (flow - 0.5) * 0.35;

    // Granulation: boiling convection cells (cellular-ish via inverted ridged noise).
    float g1 = fbm(q * 16.0 * uGran + vec3(0.0, 0.0, t * 0.9));
    float g2 = fbm(q * 40.0 * uGran - vec3(t * 1.3, 0.0, t * 0.5));
    float cells = 1.0 - abs(g1 * 2.0 - 1.0);
    float heat = 0.45 + 0.55 * cells * cells;
    heat += (g2 - 0.5) * 0.3;
    // each cell swells and dims on its own phase: bubbling
    heat += sin(t * 1.8 + g1 * 38.0) * 0.10 * cells;
    heat += (fbm(q * 7.0 * min(uGran, 1.0) + vec3(t * 0.5, 0.0, -t * 0.4)) - 0.5) * 0.3;
    heat += (fbm(q * 4.0 + t * 0.06) - 0.5) * 0.35;

    // Sunspots: dark umbra with a cooler penumbra.
    float sp = fbm(p * 2.2 + vec3(3.1, 0.0, t * 0.01));
    float spot = smoothstep(uSpotCut, uSpotCut + 0.09, sp);
    float penumbra = smoothstep(uSpotCut - 0.06, uSpotCut + 0.02, sp);
    // Bright faculae / active regions that pulse.
    float act = smoothstep(0.62, 0.8, fbm(p * 3.0 + vec3(t * 0.03, 7.0, 1.0)));

    if (uUseStar > 0.0) {
      vec3 ps = uStarRot * p;
      // The cells are sampled twice, each copy carried a little further along the plasma flow, and the two
      // are cross-faded as they go: the pattern churns instead of sitting still. Spots stay where they are.
      float ph = fract(t * 0.045), ph2 = fract(ph + 0.5);
      vec3 drift = uStarRot * (flow - 0.5) * 0.07;
      float ca = mapTex(tStar, normalize(ps + drift * (ph - 0.5))).r;
      float cb = mapTex(tStar, normalize(ps + drift * (ph2 - 0.5))).r;
      float cellT = mix(ca, cb, abs(2.0 * ph - 1.0));
      vec3 S = mapTex(tStar, ps).rgb;
      float heatT = 0.42 + 0.46 * cellT + (g2 - 0.5) * 0.2 + sin(t * 1.8 + g1 * 38.0) * 0.05 * cellT
                  + (fbm(q * 4.0 + t * 0.06) - 0.5) * 0.3;
      heat = mix(heat, heatT, uUseStar);
      spot = mix(spot, smoothstep(0.62, 0.86, S.g), uUseStar);
      penumbra = mix(penumbra, smoothstep(0.12, 0.4, S.g) * 1.5, uUseStar);
      act = mix(act, S.b * 1.6, uUseStar);
    }
    heat -= penumbra * 0.22 + spot * 0.6;
    heat += act * (0.12 + 0.08 * sin(t * 2.0 + p.x * 9.0));

    heat = 0.5 + (heat - 0.5) * uCon;
    vec3 col = ramp(heat);

    // Limb darkening (stronger in the blue/green, so the rim reddens).
    vec3 n = normalize(vNormalV);
    float mu = clamp(dot(n, normalize(-vViewPos)), 0.0, 1.0);
    vec3 limb = vec3(pow(mu, 0.45), pow(mu, 0.75), pow(mu, 1.15));
    col *= mix(vec3(0.35), vec3(1.0), limb);

    gl_FragColor = vec4(col, 1.0);
  }
`,l1=`
  uniform float uScale;
  varying vec2 vP;
  void main() {
    vP = position.xy;                       // -1..1 across the quad
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uScale;
    gl_Position = projectionMatrix * mv;
  }
`,c1=`
  precision highp float;
  uniform float uTime;
  uniform float uExtent;                    // quad half-size in sun radii
  uniform vec2 uAxis;                       // projected spin axis (unit), view space
  uniform float uB;                         // projected polar semi-axis (oblate limb)
  uniform vec3 uCorO, uCorI, uPromO, uPromI;  // corona / prominence colours, set per star
  varying vec2 vP;
  ${Li}

  void main() {
    vec2 p = vP * uExtent;                  // in sun radii
    float r = length(p);
    vec2 d = p / max(r, 1e-4);
    float ca = dot(d, uAxis);
    float rl = inversesqrt(ca * ca / (uB * uB) + 1.0 - ca * ca);   // limb radius of the (oblate) disk in this direction
    if (r < rl * 0.98) discard;             // surface covers the disk
    float t = uTime;
    float h = r - rl;                       // height above the limb

    // Inner glow and a long, soft corona.
    float glow = exp(-h * 3.2) * 0.55 + exp(-h * 0.9) * 0.18;

    // Streamers: radial rays that drift and breathe.
    vec3 dir = vec3(d * 2.2, t * 0.07);
    float rays = fbm(dir + vec3(0.0, 0.0, 0.0));
    float rays2 = fbm(vec3(d * 5.5, t * 0.15 + r * 0.5));
    float streak = pow(clamp(rays * 1.4 - 0.25, 0.0, 1.0), 2.0)
                 * (0.6 + 0.8 * rays2) * exp(-h * 0.55);

    // Prominences / flares: arching tongues of plasma lifting off the limb.
    float lobes = vnoise(vec3(d * 3.5, t * 0.22));
    lobes = max(lobes, vnoise(vec3(d * 3.5 + 11.0, t * 0.17 + 4.0)));
    float erupt = smoothstep(0.58, 0.85, lobes);                 // where they fire
    float reach = 0.10 + 0.55 * erupt * (0.6 + 0.4 * sin(t * 0.9 + lobes * 20.0));
    float body = smoothstep(reach, 0.0, h) * smoothstep(-0.02, 0.03, h);
    float fine = 0.5 + 0.8 * fbm(vec3(d * 14.0, h * 9.0 - t * 0.8));
    float prom = body * erupt * fine * 1.6;


    vec3 coronaCol = mix(uCorO, uCorI, exp(-h * 4.0));
    vec3 promCol = mix(uPromO, uPromI, exp(-h * 5.0));

    vec3 col = coronaCol * (glow + streak * 0.9) + promCol * prom;

    // Fade to nothing well before the quad edge (no visible square).
    float edge = 1.0 - smoothstep(0.6, 1.0, length(vP));
    float a = clamp(max(max(col.r, col.g), col.b), 0.0, 1.0) * edge;
    gl_FragColor = vec4(col * edge, a);
  }
`,u1=`
  uniform vec3 uN; uniform vec3 uE;
  uniform float uR, uW, uH, uRise, uLift, uHScale;
  varying float vU;
  varying float vFace;
  varying vec3 vView;
  void main() {
    float u = position.x, v = position.y;
    float phi = (u - 0.5) * 2.0 * uW * (1.0 + 0.3 * uRise);
    vec3 dirv = normalize(uN * cos(phi) + uE * sin(phi));
    float arch = pow(max(sin(3.14159265 * u), 0.0), 0.7);
    float hh = uH * uHScale * uRise * arch + uLift * arch;
    vec3 b = cross(uN, uE);
    float th = uR * 0.022 * (0.35 + 0.65 * uRise) * (0.45 + 0.55 * arch);
    vec3 off = dirv * cos(v) + b * sin(v);
    vec3 pos = dirv * uR * (0.99 + hh) + off * th;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vView = mv.xyz;
    vFace = clamp(dot(normalize(normalMatrix * off), normalize(-mv.xyz)), 0.0, 1.0);
    vU = u;
    gl_Position = projectionMatrix * mv;
  }
`,d1=`
  precision highp float;
  uniform float uTime, uLife, uSeed;
  uniform vec3 uArcA, uArcB;
  varying float vU;
  varying float vFace;
  void main() {
    float flow = 0.75 + 0.25 * sin(vU * 26.0 - uTime * 5.0 + uSeed);
    float core = pow(clamp(vFace, 0.0, 1.0), 1.5);   // MSAA can extrapolate varyings below 0 -> NaN
    vec3 col = mix(uArcA, uArcB, core) * (0.35 + 0.9 * core) * flow;
    col *= 0.6 + 0.8 * sin(3.14159265 * vU);      // brightest at the apex
    gl_FragColor = vec4(col * uLife, 1.0);
  }
`;function h1(n=80,e=8){const t=[],i=[];for(let s=0;s<=n;s++)for(let r=0;r<=e;r++)t.push(s/n,r/e*Math.PI*2,0);for(let s=0;s<n;s++)for(let r=0;r<e;r++){const o=s*(e+1)+r,c=o+e+1;i.push(o,c,o+1,c,c+1,o+1)}const a=new Ot;return a.setAttribute("position",new pt(t,3)),a.setIndex(i),a}function f1(n,e,t=7){const i=new rn,a=h1(),s=[];for(let l=0;l<t;l++){const d=[1,.82].map((h,u)=>{const p=new Ke({uniforms:{uN:{value:new U(0,1,0)},uE:{value:new U(1,0,0)},uR:{value:n},uW:{value:.15},uH:{value:.3},uRise:{value:0},uLift:{value:0},uHScale:{value:h},uTime:{value:0},uLife:{value:0},uSeed:{value:l*1.7+u},uArcA:{value:new U(...e.arc[0])},uArcB:{value:new U(...e.arc[1])}},vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!1,blending:Rn,side:un}),g=new vt(a,p);return g.frustumCulled=!1,g.renderOrder=2,i.add(g),p});s.push({strands:d,period:9+l*1.7,phase:l*.37,cyc:-1})}const r=new U;function o(l){const d=new U().randomDirection();r.randomDirection();const h=r.sub(d.clone().multiplyScalar(r.dot(d))).normalize();l.n=d,l.e=h,l.w=.12+.12*Math.random(),l.H=.2+.3*Math.random()}function c(l){for(const d of s){const h=l/d.period+d.phase,u=Math.floor(h),p=h-u;u!==d.cyc&&(d.cyc=u,o(d));const g=Math.min(p/.75,1),v=1-Math.pow(1-g,3),m=(w,_,C)=>{const R=Math.min(Math.max((C-w)/(_-w),0),1);return R*R*(3-2*R)},f=m(0,.04,p)*(1-m(.78,1,p)),M=Math.max(0,p-.6)*.5;for(const w of d.strands){const _=w.uniforms;_.uN.value.copy(d.n),_.uE.value.copy(d.e),_.uW.value=d.w,_.uH.value=d.H,_.uRise.value=v,_.uLift.value=M,_.uLife.value=f,_.uTime.value=l}}}return{object:i,update:c}}function Cu({star:n,radius:e=n.radius}){const t=new rn,i=h=>new U(...h),a={uTime:{value:0},uHeat0:{value:i(n.ramp[0])},uHeat1:{value:i(n.ramp[1])},uHeat2:{value:i(n.ramp[2])},uHeat3:{value:i(n.ramp[3])},uSpotCut:{value:n.spotCut},uGran:{value:n.gran??1},uCon:{value:n.con??1},tStar:{value:oc},uUseStar:{value:0},uStarRot:{value:new Ge}};n.lib&&(a.uStarRot.value.fromArray(n.lib.rot),_t.use(a,{tStar:[n.lib.tex,"data"]},a.uUseStar));const s=new vt(new kn(e,96,64),new Ke({uniforms:a,vertexShader:r1,fragmentShader:o1})),r=new rn;r.add(s),r.scale.y=n.squash??1;const o=f1(e,n,n.arcs??7);r.add(o.object),t.add(r);const c=9,l=new vt(new Zi(2,2),new Ke({uniforms:{uTime:a.uTime,uScale:{value:e*c},uExtent:{value:c},uAxis:{value:new Ne(0,1)},uB:{value:1},uCorO:{value:i(n.corona[0])},uCorI:{value:i(n.corona[1])},uPromO:{value:i(n.prom[0])},uPromI:{value:i(n.prom[1])}},vertexShader:l1,fragmentShader:c1,transparent:!0,depthWrite:!1,blending:Rn}));l.frustumCulled=!1,l.renderOrder=1,t.add(l);const d=new Ff(n.light,4e5,0,2);return t.add(d),{object:t,radius:e,uniforms:a,update(h,u){if(a.uTime.value=h,u){const p=n.squash??1,g=new U(0,1,0).transformDirection(u.matrixWorldInverse),v=Math.hypot(g.x,g.y),m=l.material.uniforms;v>1e-4&&m.uAxis.value.set(g.x/v,g.y/v),m.uB.value=Math.sqrt(Math.max(1-(1-p*p)*v*v,.001))}r.rotation.y=h*.04,o.update(h)}}}class p1{constructor({sunMass:e=4e4,softening:t=1}={}){this.sunMass=e,this.eps2=t*t,this.bodies=[]}add(e,t,i){const a={mass:e,pos:t.clone(),vel:i.clone(),acc:new U};return this.bodies.push(a),this._accelAll(),a}circularSpeed(e){return Math.sqrt(this.sunMass/e)}_accelAll(){for(const e of this.bodies)this._accel(e)}_accel(e){const t=e.acc.set(0,0,0),i=new U;i.copy(e.pos).negate();let a=i.lengthSq()+this.eps2;t.addScaledVector(i,this.sunMass/(a*Math.sqrt(a)));for(const s of this.bodies)s!==e&&(i.subVectors(s.pos,e.pos),a=i.lengthSq()+this.eps2,t.addScaledVector(i,s.mass/(a*Math.sqrt(a))))}step(e,t=8){const i=e/t;for(let a=0;a<t;a++){for(const s of this.bodies)s.pos.addScaledVector(s.vel,i).addScaledVector(s.acc,.5*i*i),s.prevAcc=(s.prevAcc||new U).copy(s.acc);this._accelAll();for(const s of this.bodies)s.vel.addScaledVector(s.prevAcc.add(s.acc),.5*i)}}}const Al=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vC;
  void main() {
    vObj = normalize(position);
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vC = mv.xyz * mat3(viewMatrix);
    gl_Position = projectionMatrix * mv;
  }
`,wi=`
  precision highp float;
  uniform float uTime; uniform float uR; uniform vec3 uSunObj; uniform vec3 uOff;
  uniform vec4 uOcc[10]; uniform float uSunR, uLum;   // other bodies of this planet system (xyz from the camera, radius) that may shadow this one
  // Soft eclipse shadows: how much of the sun's disc reaches P past the occluder spheres (1 = fully lit).
  // P and the occluders are measured from the camera.
  float occlusion(vec3 P) {
    float lit = 1.0;
    vec3 S = -(cameraPosition + P);                           // to the sun, at the world origin
    vec3 L = normalize(S);
    float dS = length(S);
    for (int i = 0; i < 10; i++) {
      vec4 o = uOcc[i];
      if (o.w <= 0.0) continue;
      vec3 PC = o.xyz - P;
      float t = dot(PC, L);
      if (t <= 0.0) continue;
      float rr = o.w;
      float d = length(PC - L * t);
      float w = max(t * uSunR / dS, rr * 0.04);               // penumbra half-width: the sun is a disc, not a point
      float cov = (1.0 - smoothstep(rr - w, rr + w, d)) * min(1.0, rr * rr / (w * w));
      lit *= 1.0 - cov;
    }
    return lit;
  }
  varying vec3 vObj; varying vec3 vN; varying vec3 vC;
  ${Li}
  // Real surface maps (the Solar System). uUseMap eases 0 -> 1 once the images have loaded: the procedural
  // surface cross-fades into the mapped one. tHgt is an optional elevation map (uHgt = 1 when there is one).
  uniform sampler2D tMap; uniform sampler2D tAux; uniform sampler2D tLights; uniform sampler2D tHgt; uniform float uUseMap, uHgt, uGain;
  // Library maps (generated worlds; see texlib.js): structure in the channels, coloured by this world's
  // palette, turned to this world's own orientation. uFeat: +1 the feature channel brightens (crater rays),
  // -1 it darkens and cuts in (canyons, cracks).
  uniform sampler2D tTerr; uniform float uUseTerr, uFeat; uniform mat3 uTerrRot;
  ${$d}
  vec3 terr(vec3 pn) { return mapTexS(tTerr, uTerrRot * pn).rgb; }
  // Rings: the same profile strip the ring itself is drawn from, so the planet can wear their shadow.
  uniform sampler2D tRing; uniform float uUseRing, uRingIn, uRingOut;
  float ringProfile(float t) {
    float edge = smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.96, 1.0, t));
    float gap = 1.0 - 0.9 * exp(-((t - 0.64) / 0.025) * ((t - 0.64) / 0.025));
    float a = edge * gap * (smoothstep(0.0, 0.25, t) * 0.7 + 0.3) * 0.65;
    return mix(a, texture2D(tRing, vec2(t, 0.5)).r, uUseRing);
  }
  // p: point on the surface (object space, unit sphere). The rings lie in the equatorial plane (y = 0).
  float ringShadow(vec3 p) {
    if (uRingOut <= 0.0 || uSunObj.y * p.y >= 0.0) return 1.0;        // no rings, or the sun is on this side of them
    vec3 hit = p - uSunObj * (p.y / uSunObj.y);
    float t = (length(hit.xz) - uRingIn) / (uRingOut - uRingIn);
    if (t <= 0.0 || t >= 1.0) return 1.0;
    return 1.0 - 0.85 * ringProfile(t);
  }
  vec3 gBump = vec3(0.0);
  // Size of a pixel on the surface, in planet radii. Bump lighting reads screen-space derivatives, which are shared
  // by each 2x2 block of pixels: relief only a pixel or two across comes out as a weave of little squares, so
  // each source of fine relief fades its HEIGHT (not its colour) out until it is a few pixels wide.
  float gPx = 1e-4;
  float gShadow = 1.0;
  // Bump mapping from a procedural height field (surface-gradient method, screen-space derivatives).
  // amp is relief relative to the planet radius; it fades out when features shrink below a pixel.
  vec3 bumpN(float h, float amp) {
    vec3 N = normalize(vN);
    vec3 dpx = dFdx(vC), dpy = dFdy(vC);
    float pix = length(dpx) + length(dpy);
    amp *= uR * (1.0 - smoothstep(0.03 * uR, 0.15 * uR, pix));
    vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    return normalize(abs(det) * N - amp * grad);
  }
  vec3 shade(vec3 albedo, vec3 atmo, float atmoStr, float night, out float ndlOut) {
    vec3 Ng = normalize(vN);
    vec3 N = mix(Ng, gBump, step(0.5, dot(gBump, gBump)));   // bumped normal for diffuse
    vec3 L = normalize(-(cameraPosition + vC));
    vec3 V = normalize(-vC);
    float ndl = dot(Ng, L);
    ndlOut = ndl;
    float sh = occlusion(vC) * gShadow;
    float diff = max(dot(N, L), 0.0) * sh;
    float fres = pow(1.0 - max(dot(Ng, V), 0.0), 2.5);
    // uLum: a lift for small bodies (moons), which otherwise read as dim specks beside their planets. Not physical:
    // brighter in sunlight, and a little light on the night side too. 0 = none.
    vec3 c = albedo * (1.0 + uLum) * (diff * 1.15 + 0.02 + 0.06 * uLum);
    c += atmo * fres * atmoStr * 1.6 * smoothstep(-0.25, 0.45, ndl) * (0.35 + 0.65 * sh);
    // sunset band: light scattered red-orange along the terminator, strongest toward the limb
    c += vec3(1.0, 0.5, 0.22) * step(0.001, atmoStr) * atmoStr * 0.3 * exp(-(ndl / 0.18) * (ndl / 0.18)) * (0.2 + 2.0 * fres);
    return c;
  }
`,m1={venus:{c:[1,.8,.45],t:.16,s:1.3},earth:{c:[.25,.5,1],t:.13,s:1.4},giant:{t:.1,s:2.6},desert:{c:[.8,.5,.3],t:.05,s:.6},ice:{c:[.6,.8,1],t:.04,s:.35},lava:{c:[1,.35,.1],t:.07,s:.9}},xo=1.7;function Pu(n,e,t,i,a){return new vt(new kn(n*(1+t*xo),64,48),new Ke({uniforms:{uColor:{value:new U(...e)},uStr:{value:i},uR:{value:n},uT:{value:t},uTime:a,uPeak:{value:Math.pow(Math.sqrt(1-1/((1+t)*(1+t))),2.2)},uK:{value:Math.sqrt(1-1/((1+t*xo)*(1+t*xo)))}},transparent:!0,depthWrite:!1,blending:Rn,side:Yt,vertexShader:`varying vec3 vN; varying vec3 vC; varying vec3 vL;
        void main(){ vL = normalize(position); vN = normalize(mat3(modelMatrix)*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vC = mv.xyz * mat3(viewMatrix);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:`precision highp float; ${Li}
        uniform vec3 uColor; uniform float uStr; uniform float uTime; uniform float uPeak, uK;
        varying vec3 vN; varying vec3 vC; varying vec3 vL;
        void main(){
          vec3 N = normalize(vN), V = normalize(-vC), L = normalize(-(cameraPosition + vC));
          float k = clamp(-dot(N, V), 0.0, 1.0);           // 0 at the shell edge, up toward the planet limb
          float glow = uPeak * pow(min(k / uK, 1.0), 6.0);   // brightest at the limb, thinning out to nothing with no edge
          float NL = dot(N, L);
          float back = pow(max(dot(-V, L), 0.0), 4.0);     // looking toward the sun through the limb
          float lit = smoothstep(-0.35, 0.5, NL) + back * 1.6 * smoothstep(-0.6, 0.2, NL);
          vec3 col = mix(uColor, vec3(1.0, 0.45, 0.2), (1.0 - smoothstep(0.0, 0.4, NL)) * 0.8); // reddens toward the terminator
          float haze = 0.8 + 0.4 * fbm(vL * 3.0 + vec3(uTime * 0.01, 0.0, 0.0));   // thin and thick patches of air
          gl_FragColor = vec4(col * glow * lit * uStr * haze, 1.0);
        }`}))}const Ga=`
  uniform vec3 uStormSeed; uniform float uStorm;      // hurricane field: per-planet seed, on/off
  uniform float uCloudCut;
  // A tropical cyclone as seen from orbit: a smooth, bright central dense overcast with a small clear
  // eye, a few curved rainbands of unequal length trailing out of it (log-spiral, ~20 degree inflow)
  // with clear moats between, ragged turbulent edges, convective texture, and a thin fibrous cirrus
  // veil spreading well past the overcast. Returns (opacity 0..1.3, how strongly it overrides the sky).
  vec2 hurricane(vec3 p, vec3 c, float R, float dirn, float seed) {
    float r0 = acos(clamp(dot(p, c), -1.0, 1.0)) / R;
    if (r0 > 2.4) return vec2(0.0);
    vec3 t1 = normalize(cross(c, vec3(0.0, 1.0, 0.0001)));
    vec3 t2 = cross(c, t1);
    vec3 q = p - c * dot(p, c);
    float th = atan(dot(q, t2), dot(q, t1)) * dirn;       // counter-clockwise in the north, clockwise in the south
    float n1 = fbm(p * 11.0 + seed * 17.0);
    float n2 = fbm(p * 28.0 + seed * 5.0);
    float r = r0 * (1.0 + (n1 - 0.5) * 0.24);               // ragged edges
    float s = th + 2.7 * log(r + 0.08) + (n1 - 0.5) * 0.8 - uTime * 0.03 * dirn;   // spiral coordinate: arms are s = const

    float cdoR = 0.34 + 0.08 * seed;
    float ph0 = seed * 6.2831853;
    float d0 = abs(mod(s - ph0 + 3.14159265, 6.2831853) - 3.14159265);
    float mainBand = exp(-(d0 * d0) / 0.81);
    float rc = r * (1.0 - 0.35 * mainBand);                     // the overcast bulges along the main band: comma shape
    float cdo = 1.0 - smoothstep(cdoR * 0.7, cdoR * 1.3, rc + (n1 - 0.5) * 0.1);
    float bands = 0.0;
    for (int k = 0; k < 4; k++) {
      float fk = float(k);
      float ph = ph0 + fk * 1.7 + fk * fk * 0.2;
      float dphi = abs(mod(s - ph + 3.14159265, 6.2831853) - 3.14159265);
      float w = 0.5 + 0.12 * fk;                            // wide bands that broaden as they spiral out
      float arm = exp(-(dphi * dphi) / (w * w));
      float reach = 2.2 - 0.35 * fk - 0.2 * fract(seed * 3.7 + fk);   // each band ends at its own radius
      float along = smoothstep(cdoR * 0.55, cdoR * 1.05, r) * (1.0 - smoothstep(reach - 0.5, reach, r));
      bands = max(bands, arm * along * (1.0 - 0.2 * fk));
    }
    float tex = 0.65 + 0.7 * fbm(vec3(cos(s) * 2.5 + 3.0, sin(s) * 2.5 + 3.0, r * 5.0 + seed * 9.0));   // streaks follow the spiral
    float cells = 0.85 + 0.3 * n2;                          // convective towers
    float dens = max(cdo * 0.88, bands * 0.62) * cells * tex;   // lighter, more translucent cloud
    dens *= smoothstep(0.05 + 0.02 * seed, 0.11 + 0.02 * seed, r0);   // the eye: a small clear hole

    vec3 fp = vec3(cos(th) * r * 2.2, sin(th) * r * 2.2, seed * 9.0);   // fibres streaming out of the core
    float cirrus = (1.0 - smoothstep(0.5, 2.1, r)) * smoothstep(0.38, 0.72, fbm(fp * 1.4 + 3.0)) * 0.55;
    dens = max(dens, cirrus);

    float mask = 1.0 - smoothstep(1.4, 2.4, r0);
    return vec2(dens * 1.05, mask);
  }
  float stormField(vec3 p, float cl) {
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      vec3 h = vec3(hash13(vec3(fi * 7.1, 3.3, 5.7) + uStormSeed),
                    hash13(vec3(fi * 3.7, 9.1, 1.9) + uStormSeed),
                    hash13(vec3(fi * 5.3, 2.7, 8.3) + uStormSeed));
      if (h.z < 0.58) continue;                             // most slots stay empty: ~1-2 storms per world
      float sgn = h.y < 0.5 ? -1.0 : 1.0;                   // north: counter-clockwise, south: clockwise
      float lat = sgn * (0.18 + 0.42 * fract(h.y * 7.0));
      float a = h.x * 6.2831853;
      vec3 c = vec3(cos(a) * cos(lat), sin(lat), sin(a) * cos(lat));
      vec2 st = hurricane(p, c, 0.24 + 0.14 * h.z, sgn, h.x);
      cl = mix(cl, uCloudCut + 0.07 + 0.22 * st.x, st.y * 0.92);   // opacity -> cloud value above the coverage threshold
    }
    return cl;
  }
  float cloudH(vec3 p) {
    vec3 cq = p + (vec3(fbm(p * 3.0 + uTime * 0.02), fbm(p * 3.0 + 5.0), 0.0) - 0.5) * 0.4;
    float cl = fbm(cq * 4.5 + vec3(uTime * 0.015, 0.0, 0.0));
    if (uStorm > 0.0) cl = stormField(normalize(p), cl);
    return cl;
  }
  uniform float uCloudRotY;            // how far the cloud layer has turned relative to the ground
  vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
  float cloudMask(float cl) { return smoothstep(uCloudCut + 0.07, uCloudCut + 0.29, cl); }   // threshold raised: sparser sky
  uniform vec3 uShape; uniform float uShadow;   // cloud streak stretch; shadow strength (non-Earth worlds)
  // Soft shadow of the drifting cloud layer on the ground: look toward the sun along the surface.
  float cloudShadow(vec3 pn) {
    vec3 Ls = uSunObj - pn * dot(uSunObj, pn);
    return cloudMask(cloudH(rotY(normalize(pn + Ls * 0.035), -uCloudRotY) * uShape));
  }
`,Rl={rocky:`
    ${wi}
    uniform vec3 uTint, uHiA, uHiB, uLoA, uCrackC;
    uniform float uMare, uCrat, uCrack, uVolc, uHgtAmp;     // maria threshold (<0: per-world), crater density, cracks, volcanism
    // One octave of craters. Cells are jittered randomly and neighbours are scanned so craters
    // overlap and straddle cell borders instead of sitting on a visible grid.
    void craterLayer(vec3 p, float s, float prob, inout float h, inout float alb) {
      vec3 c = p * s, ib = floor(c);
      for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
        vec3 i = ib + vec3(float(x), float(y), float(z));
        if (hash13(i + 9.7) > prob) continue;
        vec3 ctr = i + vec3(hash13(i + 1.1), hash13(i + 2.2), hash13(i + 3.3));
        float r1 = hash13(i + 5.5);
        float rad = 0.09 + 0.33 * r1 * r1 * r1;            // many small, few large
        vec3 dv = c - ctr;
        float x2 = length(dv) / rad;
        if (x2 > 2.4) continue;
        float age = hash13(i + 7.3);                        // 0 fresh .. 1 degraded
        float cplx = smoothstep(0.2, 0.3, rad);             // big ones become complex craters
        float dep = 0.2 * rad / s * (1.0 - 0.65 * age);     // depth in sphere units (~1:5 of width)
        dep *= smoothstep(2.0, 6.0, rad / (s * gPx));       // too small on screen to light cleanly: leave only its albedo
        // bowl: parabolic when simple, flat terraced floor when complex
        float t = 1.0 - x2 * x2;
        float bowlS = max(t, 0.0);
        float u = smoothstep(1.0, 0.45, x2);
        u = mix(u, (floor(u * 3.0) + smoothstep(0.0, 1.0, fract(u * 3.0))) / 3.0, 0.7);
        float bowl = mix(bowlS, u, cplx);
        float peak = cplx * 0.75 * exp(-(x2 / 0.14) * (x2 / 0.14)) * (1.0 - 0.5 * age);
        float rw = (x2 - 1.0) / (0.1 + 0.12 * age);
        float rim = 0.38 * exp(-rw * rw);
        float ej = 0.22 * pow(max(x2, 1.0), -3.0) * smoothstep(0.9, 1.15, x2) * (1.0 - smoothstep(1.6, 2.4, x2));
        h += dep * (-bowl + peak + rim + ej);
        // albedo: floors a touch darker, fresh craters bright with a streaky ejecta blanket
        float fresh = (1.0 - age) * (1.0 - age);
        vec3 nrm = normalize(p);
        vec3 e1 = normalize(cross(nrm, vec3(hash13(i + 4.1), hash13(i + 6.2), 1.0) - 0.4));
        float ang = atan(dot(dv, cross(nrm, e1)), dot(dv, e1));
        float rays = 0.45 + 0.55 * (0.5 + 0.5 * sin(ang * 7.0 + hash13(i + 8.8) * 6.28) * sin(ang * 3.0 + hash13(i + 3.7) * 6.28)) * (0.5 + 0.5 * sin(ang * 7.0 + hash13(i + 8.8) * 6.28) * sin(ang * 3.0 + hash13(i + 3.7) * 6.28));
        float blanket = smoothstep(0.8, 1.1, x2) * (1.0 - smoothstep(1.2, 2.4, x2));
        alb += fresh * (0.5 * blanket * rays + 0.25 * exp(-(x2 - 1.0) * (x2 - 1.0) / 0.04))
             - 0.12 * (1.0 - smoothstep(0.5, 0.95, x2)) * (0.4 + 0.6 * age) * cplx
             - 0.05 * bowlS;
      }
    }
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;
      vec3 col = vec3(0.0); float hb = 0.0;                         // albedo, and bump height in planet radii
      if (uUseMap < 1.0) {                                          // generated surface
        float n = fbm(p * 4.0);
        // maria: smooth dark basins; amount differs per world (Mercury/Moon-like vs. highland-only)
        float mareAmt = uMare >= 0.0 ? uMare : 0.5 + 0.18 * sin(uOff.x * 13.0 + uOff.y * 5.0);
        float mareN = fbm(p * 1.3 + 11.0) + 0.12 * fbm(p * 5.0);
        vec3 T = vec3(0.5, 0.5, 0.0);
        if (uUseTerr > 0.0) {                                       // library terrain: its lows are the basins, its relief the ranges
          T = mix(T, terr(pn), uUseTerr);
          mareN = mix(mareN, 0.5 + (0.5 - T.r) * 0.5 + 0.1 * (fbm(p * 5.0) - 0.5), uUseTerr);
          n = mix(n, 0.15 + 0.7 * T.g, uUseTerr);
        }
        float mare = smoothstep(mareAmt, mareAmt + 0.05, mareN);

        float h = 0.0, alb = 0.0;
        float big = 1.0 - 0.75 * uUseTerr * max(uFeat, 0.0);        // a cratered library map brings its own large craters
        craterLayer(p, 3.5, 0.35 * uCrat * big, h, alb);
        float hBig = h;
        craterLayer(p, 8.0, 0.5 * uCrat * big, h, alb);
        craterLayer(p, 18.0, 0.55 * uCrat, h, alb);
        craterLayer(p, 40.0, 0.5 * uCrat, h, alb);
        h = mix(h, hBig * 0.6, mare * 0.8);          // plains bury the smaller craters
        alb *= 1.0 - 0.6 * mare;
        float cut = max(-uFeat, 0.0) * T.b * uUseTerr, ray = max(uFeat, 0.0) * T.b * uUseTerr;
        h += ((T.g - 0.5) * 0.014 + (T.r - 0.5) * 0.016) * uUseTerr * (1.0 - 0.6 * mare) - cut * 0.004;
        alb += ray * 0.3;

        vec3 highland = mix(uHiA, uHiB, n);
        vec3 mareCol = mix(uLoA, uLoA * 1.65, fbm(p * 9.0));
        col = mix(highland, mareCol, mare);
        col *= 1.0 - 0.5 * cut;
        // lineae (Europa, Enceladus, Triton): thin brownish cracks in the ice
        float r1 = 1.0 - abs(2.0 * fbm(p * 3.0 + 1.7) - 1.0), r2 = 1.0 - abs(2.0 * fbm(p * 7.0 + 4.2) - 1.0);
        float crack = max(smoothstep(0.94, 0.985, r1), smoothstep(0.96, 0.99, r2) * 0.7) * uCrack;
        col = mix(col, uCrackC, crack * 0.85);
        h -= crack * 0.0015;
        // volcanism (Io): dark calderas with hot rims, sulphur and red mottling
        if (uVolc > 0.0) {
          float vf = fbm(p * 9.0 + 5.0);
          float vcore = smoothstep(0.66, 0.72, vf), vring = smoothstep(0.6, 0.66, vf) * (1.0 - vcore);
          col = mix(col, vec3(0.07, 0.05, 0.045), vcore * uVolc);
          col += vec3(0.5, 0.17, 0.04) * vring * uVolc * 0.5;
          col = mix(col, vec3(0.85, 0.42, 0.2), smoothstep(0.55, 0.78, fbm(p * 4.0 + 8.0)) * uVolc * 0.45);
          col *= 1.0 + uVolc * (fbm(p * 3.0 + 2.0) - 0.5) * 0.5;
        }
        float fine = fbm(p * 24.0);
        col *= clamp(1.0 + alb, 0.7, 1.9) * (0.88 + 0.24 * fine) * uTint;
        hb = (h + n * 0.01 + fine * 0.002 * smoothstep(3.0, 8.0, 0.0025 / gPx)) * 0.7;
      }
      if (uUseMap > 0.0) {                                          // a real map, plus a little close-up crater detail of our own
        vec3 tc = mapTex(tMap, pn).rgb;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        float hh = 0.0, aa = 0.0, cr = min(uCrat, 1.0);
        craterLayer(p, 26.0, 0.45 * cr, hh, aa);
        craterLayer(p, 60.0, 0.45 * cr, hh, aa);
        float fn = fbm(p * 70.0);
        vec3 mc = tc * uGain * (1.0 + aa * 0.5) * (0.9 + 0.2 * fn) * uTint;
        float hm = uHgt > 0.5 ? mapTexS(tHgt, pn).r * uHgtAmp + lum * 0.003 : lum * 0.012;   // measured relief where we have it, else brightness stands in
        col = mix(col, mc, uUseMap);
        hb = mix(hb, (hm + hh * 0.6 + fn * 0.0008 * smoothstep(3.0, 8.0, 0.00085 / gPx)) * 0.9, uUseMap);
      }
      gBump = bumpN(hb, 1.0);
      float nd;
      gl_FragColor = vec4(shade(max(col, 0.0), vec3(0.0), 0.0, 0.0, nd), 1.0);
    }
  `,venus:`
    ${wi}
    ${Ga}
    uniform vec3 uTint;
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;
      vec3 w = vec3(fbm(p * 2.5 + vec3(uTime * 0.01, 0.0, 0.0)),
                    fbm(p * 2.5 + vec3(3.0, uTime * 0.01, 1.0)), 0.0) - 0.5;
      vec3 q = p + vec3(w.xy, 0.0) * 0.6;
      float n = fbm(q * vec3(2.0, 5.0, 2.0) + vec3(uTime * 0.02, 0.0, 0.0));
      float streak = fbm(q * vec3(1.5, 9.0, 1.5) + 4.0);
      if (uUseTerr > 0.0) {                                         // library cloud deck: the planet-wide pattern; the drifting noise stays on top
        vec3 T = mapTex(tTerr, uTerrRot * normalize(pn + vec3(w.xy, 0.0) * 0.05)).rgb;
        n = mix(n, 0.5 + (T.r - 0.5) * 0.8 + (n - 0.5) * 0.35, uUseTerr);
        streak = mix(streak, 0.5 + (T.g - 0.5) * 0.7 + (streak - 0.5) * 0.4, uUseTerr);
      }
      vec3 col = mix(vec3(0.82, 0.58, 0.28), vec3(0.98, 0.88, 0.62), n);
      col *= (0.85 + 0.25 * streak) * uTint;
      col *= 1.0 - 0.3 * uShadow * cloudShadow(pn);      // haze shadows on the deck below
      gBump = bumpN(n + streak * 0.3, 0.006);
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(-vC)), 0.0), 0.5);  // limb darkening
      float nd;
      gl_FragColor = vec4(shade(col, vec3(1.0, 0.8, 0.45), 0.9, 0.0, nd), 1.0);
    }
  `,earth:`
    ${wi}
    ${Ga}
    uniform float uSea, uIceLat, uLights, uHgtAmp;
    uniform vec3 uOceanA, uOceanB, uGrassA, uGrassB, uMount, uAtmo;
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;                 // per-planet terrain offset: same shader, different world
      float h = fbm(p * 2.6 + 7.0);
      float elev = fbm(p * 9.0);
      float dry = elev, peaks = h + elev * 0.2, relief = 0.25 * elev, snow = 0.0;
      if (uUseTerr > 0.0) {                                         // library terrain: continents, mountain chains, dry and wet regions
        vec3 T = terr(pn);
        h = mix(h, 0.5 + (T.r - 0.5) * 0.45 + (fbm(p * 22.0) - 0.5) * 0.02 * smoothstep(2.0, 6.0, 0.0027 / gPx), uUseTerr);   // a little noise keeps the coast crisp up close
        dry = mix(dry, 0.2 + 0.6 * T.b, uUseTerr);
        peaks = mix(peaks, 0.52 + 0.4 * T.g, uUseTerr);
        relief = mix(relief, 1.3 * T.g + 0.1 * elev, uUseTerr);
        snow = smoothstep(0.62, 0.82, T.g) * uUseTerr;
      }
      float land = smoothstep(uSea, uSea + 0.03, h);
      vec3 ocean = mix(uOceanA, uOceanB, smoothstep(uSea - 0.3, uSea, h));
      vec3 grass = mix(uGrassA, uGrassB, smoothstep(0.35, 0.7, dry));
      vec3 mount = uMount;
      vec3 ground = mix(grass, mount, smoothstep(0.62, 0.8, peaks));
      ground = mix(ground, vec3(0.9, 0.93, 0.97), snow * 0.85);
      float lat = abs(pn.y);
      float ice = smoothstep(uIceLat, uIceLat + 0.06, lat + (fbm(p * 8.0) - 0.5) * 0.12);
      vec3 col = mix(ocean, ground, land);
      col = mix(col, vec3(0.92, 0.95, 1.0), ice);
      float cityMask = smoothstep(0.60, 0.68, fbm(p * 38.0)) * smoothstep(uSea + 0.04, uSea + 0.1, h);
      // relief: continents and mountain ranges (ocean stays flat)
      // for the lighting the shore is a slope at least a few pixels wide, not a one-pixel cliff
      float shore = smoothstep(uSea, uSea + max(0.03, 4.0 * fwidth(h)), h);
      float elevH = shore * (0.3 + 0.5 * smoothstep(0.1, 0.7, h) + relief);
      if (uUseMap > 0.0) {                                          // the real Earth
        vec3 tc = mapTex(tMap, pn).rgb;
        float wat = mapTex(tAux, pn).r;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        float landM = 1.0 - smoothstep(0.35, 0.65, wat);
        land = mix(land, landM, uUseMap);
        ice = mix(ice, smoothstep(0.58, 0.78, lum) * smoothstep(0.55, 0.85, abs(pn.y)), uUseMap);
        col = mix(col, tc * 1.18 * (0.95 + 0.1 * fbm(p * 60.0)), uUseMap);
        cityMask = mix(cityMask, mapTex(tLights, pn).r * 1.7, uUseMap);
        // brightness is not height (bright Sahara sand is not a mountain range): without an elevation map keep the relief low and broad
        float eM = landM * (0.3 + 0.5 * smoothstep(0.1, 0.7, lum * 1.2) + 0.2 * lum);
        if (uHgt > 0.5) { float e = mapTexS(tHgt, pn).r; eM = landM * 0.25 + e * uHgtAmp; }
        elevH = mix(elevH, eM, uUseMap);
      }

      // clouds live on their own shell; here we only need their mask and their shadow on the ground
      float cloud = cloudMask(cloudH(rotY(pn, -uCloudRotY)));
      vec3 Ls = uSunObj - pn * dot(uSunObj, pn);                    // sun direction projected onto the surface
      float shadow = cloudMask(cloudH(rotY(normalize(pn + Ls * 0.035), -uCloudRotY)));
      col *= 1.0 - 0.45 * shadow;
      gBump = bumpN(elevH, 0.0045);

      float nd;
      vec3 c = shade(col, uAtmo, 1.1, 0.0, nd);
      // sun glint on open water
      vec3 N = normalize(vN), L = normalize(-(cameraPosition + vC)), V = normalize(-vC);
      float spec = pow(max(dot(reflect(-L, N), V), 0.0), 60.0) * (1.0 - land) * (1.0 - cloud) * (1.0 - ice);
      c += vec3(1.0, 0.9, 0.7) * spec * 0.8;
      // city lights on the night side
      float lights = (1.0 - smoothstep(-0.08, 0.06, nd)) * land * (1.0 - cloud) * (1.0 - ice)
                   * cityMask;
      c += vec3(1.0, 0.75, 0.35) * lights * 0.7 * uLights;
      gl_FragColor = vec4(c, 1.0);
    }
  `,desert:`
    ${wi}
    ${Ga}
    uniform vec3 uA, uB, uC, uAtmo;
    uniform float uCap, uDunes, uHgtAmp;
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;
      vec3 col = vec3(0.0); float hb = 0.0;
      if (uUseMap < 1.0) {                                          // generated surface
        float n = fbm(p * 3.0);
        float m = fbm(p * 9.0 + n * 2.0);
        float rid = 1.0 - abs(2.0 * fbm(p * 4.0 + 3.0) - 1.0);
        float canyon = smoothstep(0.90, 0.985, rid);
        float relief = n * 3.0 + m * 1.2, ray = 0.0;
        if (uUseTerr > 0.0) {                                       // library terrain: highlands and basins, ranges, canyon systems
          vec3 T = terr(pn);
          n = mix(n, 0.5 + (T.r - 0.5) * 0.75, uUseTerr);
          m = mix(m, 0.2 + 0.55 * T.g + 0.3 * (m - 0.5), uUseTerr);
          canyon = mix(canyon, T.b * step(uFeat, 0.0), uUseTerr);
          ray = T.b * max(uFeat, 0.0) * uUseTerr;
          relief = mix(relief, T.r * 3.5 + T.g * 3.0 + m * 0.3, uUseTerr);
        }
        col = mix(uA, uB, smoothstep(0.3, 0.7, n));
        col = mix(col, uC, smoothstep(0.45, 0.8, m) * 0.5);
        col = mix(col, uC, ray * 0.5);
        float dunes = sin(pn.y * 60.0 + fbm(p * 5.0) * 14.0) * 0.5 + 0.5;      // wind-blown ripples
        col *= 0.88 + 0.24 * dunes * uDunes;
        col = mix(col, uB * 0.4, canyon * 0.7);
        float cap = smoothstep(0.82, 0.9, abs(pn.y) + (fbm(p * 8.0) - 0.5) * 0.1) * uCap;
        col = mix(col, vec3(0.93, 0.95, 1.0), cap);
        hb = (relief + dunes * uDunes * 0.12 - canyon * 1.0) * 0.0045;
      }
      if (uUseMap > 0.0) {                                          // a real colour mosaic (Mars)
        vec3 tc = mapTex(tMap, pn).rgb;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        float fn = fbm(p * 50.0);
        float hm = uHgt > 0.5 ? mapTexS(tHgt, pn).r * uHgtAmp + lum * 0.004 : lum * 0.014;
        col = mix(col, tc * uGain * (0.92 + 0.16 * fn), uUseMap);
        hb = mix(hb, (hm + fn * 0.0015) * 0.9, uUseMap);
      }
      col *= 1.0 - 0.45 * uShadow * cloudShadow(pn);
      gBump = bumpN(hb, 1.0);
      float nd;
      gl_FragColor = vec4(shade(col, uAtmo, 0.5, 0.0, nd), 1.0);
    }
  `,ice:`
    ${wi}
    uniform vec3 uA, uB, uC, uAtmo;
    uniform float uHeart;
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;
      vec3 col = vec3(0.0); float hb = 0.0;
      if (uUseMap < 1.0) {                                          // generated surface
        float n = fbm(p * 4.0);
        float r1 = 1.0 - abs(2.0 * fbm(p * 3.0 + 1.7) - 1.0);
        float r2 = 1.0 - abs(2.0 * fbm(p * 7.0 + 4.2) - 1.0);
        float crack = max(smoothstep(0.955, 0.99, r1), smoothstep(0.97, 0.995, r2) * 0.7);
        float blot = smoothstep(0.55, 0.75, fbm(p * 6.0 + 9.0));
        float ray = 0.0, rough = 0.0;
        if (uUseTerr > 0.0) {                                       // library terrain: plates and fracture systems, chaos regions, glaciers
          vec3 T = terr(pn);
          n = mix(n, 0.5 + (T.r - 0.5) * 0.8 + (n - 0.5) * 0.2, uUseTerr);
          crack = mix(crack, T.b * step(uFeat, 0.0), uUseTerr);
          ray = T.b * max(uFeat, 0.0) * uUseTerr;
          blot = mix(blot, smoothstep(0.45, 0.8, T.g), uUseTerr);
          rough = (T.g - 0.5) * 2.0 * uUseTerr;
        }
        col = mix(uA, uC, smoothstep(0.35, 0.7, n));
        col = mix(col, uB, crack * 0.55);
        col = mix(col, uB * 1.4, blot * 0.3);
        col = mix(col, vec3(1.0), ray * 0.4);
        // Pluto: a big bright nitrogen-ice 'heart' with a dark reddish equatorial belt opposite it
        vec3 hc = normalize(vec3(-0.93, 0.34, 0.08));
        float hd = length(pn - hc) + (fbm(p * 7.0) - 0.5) * 0.12;
        float heart = (1.0 - smoothstep(0.42, 0.52, hd)) * uHeart;
        float belt = (1.0 - smoothstep(0.1, 0.3, abs(pn.y + 0.05))) * smoothstep(0.2, 0.6, pn.x) * smoothstep(0.4, 0.7, fbm(p * 3.0 + 2.0)) * uHeart;
        col = mix(col, vec3(0.34, 0.17, 0.11), belt * 0.8);
        col = mix(col, vec3(0.98, 0.95, 0.9), heart);
        crack *= 1.0 - heart;
        hb = (n * 1.2 - crack * 0.7 + blot * 0.3 - heart * 0.3 + rough * 0.6) * 0.0028;
      }
      if (uUseMap > 0.0) {                                          // a real colour map (Pluto)
        vec3 tc = mapTex(tMap, pn).rgb;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        float fn = fbm(p * 50.0);
        col = mix(col, tc * uGain * (0.94 + 0.12 * fn), uUseMap);
        hb = mix(hb, lum * 0.01 + fn * 0.001, uUseMap);
      }
      gBump = bumpN(hb, 1.0);
      float nd;
      vec3 c = shade(col, uAtmo, 0.35, 0.0, nd);
      vec3 N = normalize(vN), L = normalize(-(cameraPosition + vC)), V = normalize(-vC);
      c += vec3(0.8, 0.9, 1.0) * pow(max(dot(reflect(-L, N), V), 0.0), 30.0) * 0.25;   // icy sheen
      gl_FragColor = vec4(c, 1.0);
    }
  `,lava:`
    ${wi}
    uniform vec3 uA, uB, uC, uAtmo;
    void main() {
      vec3 pn = normalize(vObj); gPx = length(fwidth(vObj)) * 0.7;
      vec3 p = pn + uOff;
      float n = fbm(p * 4.0);
      float m = fbm(p * 12.0);
      float r1 = 1.0 - abs(2.0 * fbm(p * 3.5 + 2.1) - 1.0);
      float r2 = 1.0 - abs(2.0 * fbm(p * 9.0 + 5.3) - 1.0);
      float crack = max(smoothstep(0.90, 0.985, r1), smoothstep(0.93, 0.99, r2) * 0.8);
      float lakes = 1.0 - smoothstep(0.29, 0.34, fbm(p * 2.2 + 7.0));
      float glow = clamp(max(crack, lakes), 0.0, 1.0);
      if (uUseTerr > 0.0) {                                         // library terrain: shield volcanoes, lava rivers and seas, plate rifts
        vec3 T = terr(pn);
        n = mix(n, 0.5 + (T.r - 0.5) * 0.8 + (n - 0.5) * 0.2, uUseTerr);
        m = mix(m, 0.15 + 0.6 * T.g + 0.25 * m, uUseTerr);
        glow = mix(glow, clamp(smoothstep(0.15, 0.85, T.b) + crack * 0.2 * T.g, 0.0, 1.0), uUseTerr);
      }
      vec3 crust = mix(uA * 0.6, uA * 1.5, n) * (0.7 + 0.5 * m);
      float flow = fbm(p * 14.0 + vec3(0.0, uTime * 0.05, 0.0));
      vec3 emit = mix(uB, uC, smoothstep(0.3, 0.9, flow)) * glow * (0.8 + 0.3 * sin(uTime * 1.3 + m * 20.0)) * 1.6;
      gBump = bumpN(n * 4.0 + m - glow * 2.0, 0.006);
      float nd;
      vec3 c = shade(crust * (1.0 - glow * 0.8), uAtmo, 0.6, 0.0, nd);
      gl_FragColor = vec4(c + emit, 1.0);
    }
  `,clouds:`
    ${wi}
    ${Ga}
    uniform vec3 uCloudCol; uniform float uCloudAlpha;
    void main() {
      vec3 p = normalize(vObj);
      float cl = cloudH(p * uShape);
      float m = cloudMask(cl);
      gBump = bumpN(cl * 3.0, 0.006);
      float nd;
      vec3 c = shade(uCloudCol, vec3(0.0), 0.0, 0.0, nd);
      float thick = smoothstep(0.55, 0.9, cl);
      c *= 1.0 - 0.3 * thick;                                     // dense cores are darker underneath
      c += vec3(1.0, 0.5, 0.22) * exp(-(nd / 0.14) * (nd / 0.14)) * 0.4; // sunset glow on cloud tops
      c += vec3(0.03, 0.05, 0.1);                                   // faint skylight on the night side
      gl_FragColor = vec4(c, m * uCloudAlpha);
    }
  `,giant:`
    ${wi}
    ${Ga}
    uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec3 uStormC;
    uniform float uFreq; uniform float uSpot; uniform float uWarp; uniform vec3 uAtmo;
    // Library band map. Neighbouring jets blow opposite ways, so the map is sampled twice, each copy sheared
    // a little further along the jets, and the two are cross-faded as they go: the bands slide past each
    // other for ever without the map ever winding up.
    vec3 bandTex(vec3 p, float shear) {
      float ph = fract(uTime * 0.004), ph2 = fract(ph + 0.5);
      vec3 a = mapTex(tTerr, uTerrRot * rotY(p, shear * (ph - 0.5))).rgb;
      vec3 b = mapTex(tTerr, uTerrRot * rotY(p, shear * (ph2 - 0.5))).rgb;
      return mix(a, b, abs(2.0 * ph - 1.0));
    }
    void main() {
      vec3 p = normalize(vObj);
      float lat = p.y;
      float t = uTime;
      float shear = vnoise(vec3(lat * uFreq * 0.5, 1.0, 0.0));
      vec3 col = vec3(0.0); float hb = 0.0;
      if (uUseMap < 1.0) {                                          // generated cloud tops
        float warp = (fbm(vec3(p.x * 3.0, lat * 7.0, p.z * 3.0) + vec3(t * 0.02, 0.0, 0.0)) - 0.5) * uWarp;
        float b = vnoise(vec3((lat + warp * 0.13) * uFreq, 3.0, 0.0));
        float b2 = fbm(vec3(p.x * 5.0 + t * 0.03 * (0.5 + shear), lat * uFreq * 2.0, p.z * 5.0));
        float storm = 0.0;
        if (uUseTerr > 0.0) {                                       // library band map: jets, festoons and storms already wound in
          vec3 T = bandTex(p, (shear - 0.5) * 0.5);
          b = mix(b, T.r, uUseTerr);
          b2 = mix(b2, 0.5 + (T.g - 0.5) * 0.6 + (b2 - 0.5) * 0.1, uUseTerr);
          storm = T.b * uUseTerr;
        }
        col = mix(uA, uB, smoothstep(0.25, 0.75, b));
        col = mix(col, mix(uB * 0.72, uC, step(b, 0.5)), (smoothstep(0.78, 1.0, b) + smoothstep(0.22, 0.0, b)) * 0.55 * uUseTerr);   // the darkest belts and the palest zones
        col = mix(col, uC, smoothstep(0.55, 0.8, b2) * 0.6);
        col *= 0.88 + 0.24 * b2;
        col = mix(col, uStormC * (0.75 + 0.5 * b2), smoothstep(0.1, 0.8, storm) * 0.8);
        // Great storm (the hand-drawn one, where there is no map to bring its own)
        vec3 s = normalize(vec3(0.8, -0.28, 0.5));
        vec3 dp = (p - s) * vec3(1.0, 2.2, 1.0);
        float d = length(dp);
        float spot = (1.0 - smoothstep(0.10, 0.22, d)) * uSpot * (1.0 - uUseTerr);
        float swirl = fbm(p * 24.0 + vec3(0.0, d * 10.0 - t * 0.1, 0.0));
        col = mix(col, mix(vec3(0.62, 0.20, 0.10), vec3(0.85, 0.45, 0.25), swirl), spot);
        hb = (b2 + b * 0.5 + spot * 0.6 + storm * 0.5) * 0.004;
      }
      if (uUseMap > 0.0) {                                          // a real colour map (Jupiter, Saturn, Neptune)
        vec3 tc = mapTex(tMap, p).rgb;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        col = mix(col, tc * uGain * (0.97 + 0.06 * fbm(p * vec3(30.0, 90.0, 30.0))), uUseMap);
        hb = mix(hb, lum * 0.005, uUseMap);
      }
      col *= 1.0 - 0.3 * uShadow * cloudShadow(p);                  // high haze shadows on the bands
      gBump = bumpN(hb, 1.0);
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(-vC)), 0.0), 0.5);  // limb darkening
      gShadow = ringShadow(p);

      float nd;
      gl_FragColor = vec4(shade(col, uAtmo, 0.9, 0.0, nd), 1.0);
    }
  `},g1=`
  precision highp float;
  ${Li}
  uniform float uInner; uniform float uOuter; uniform vec3 uNormal;
  uniform sampler2D tRing; uniform float uUseRing; uniform vec3 uRingCold, uRingWarm;
  uniform vec4 uPlanet;                       // xyz from the camera, radius: the planet throws its shadow across the rings
  varying vec3 vL; varying vec3 vC;
  void main() {
    float r = length(vL.xy);
    float t = (r - uInner) / (uOuter - uInner);
    float fine = vnoise(vec3(r * 1.6, 0.0, 0.0)) * 0.6 + vnoise(vec3(r * 5.5, 2.0, 0.0)) * 0.4;
    float gap = 1.0 - 0.9 * exp(-((t - 0.64) / 0.025) * ((t - 0.64) / 0.025));
    float inner = smoothstep(0.0, 0.25, t) * 0.7 + 0.3;
    float a = smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.96, 1.0, t));
    a *= (0.25 + 0.75 * fine) * gap * inner * 0.9;
    vec3 col = mix(vec3(0.55, 0.47, 0.36), vec3(0.85, 0.77, 0.62), fine);
    if (uUseRing > 0.0) {                     // profile strip: opacity, brightness, warmth (see texlib.js)
      vec3 pr = texture2D(tRing, vec2(t, 0.5)).rgb;
      float grain = 0.9 + 0.2 * vnoise(vec3(r * 9.0, 4.0, 0.0));               // finer ringlets than the strip can hold
      a = mix(a, pr.r * grain, uUseRing);
      col = mix(col, mix(uRingCold, uRingWarm, pr.b) * (0.42 + 0.66 * pr.g) * grain, uUseRing);
    }
    vec3 L = normalize(-(cameraPosition + vC));
    vec3 V = normalize(-vC);
    vec3 N = normalize(uNormal);
    float lit = 0.35 + 0.65 * abs(dot(N, L));
    // seen from the unlit side the rings are lit through: thin parts glow, dense parts go dark
    float through = step(dot(N, L) * dot(N, V), 0.0);
    lit *= mix(1.0, 0.25 + 0.9 * (1.0 - a) * smoothstep(0.0, 0.2, a), through);
    // the planet's shadow
    vec3 pc = uPlanet.xyz - vC;
    float tt = dot(pc, L);
    float d = length(pc - L * tt);
    lit *= tt > 0.0 ? 0.04 + 0.96 * smoothstep(uPlanet.w * 0.985, uPlanet.w * 1.03, d) : 1.0;
    gl_FragColor = vec4(col * lit, a);
  }
`,v1=`
  varying vec3 vL; varying vec3 vC;
  void main() {
    vL = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vC = mv.xyz * mat3(viewMatrix);
    gl_Position = projectionMatrix * mv;
  }
`;function Lu(n,e,t){const i=(...s)=>({value:new U(...s)}),a={uTime:e};for(const[s,r]of Object.entries(n.uniforms||{}))a[s]={value:Array.isArray(r)?new U(...r):r};a.uTint??=i(...t||[1,1,1]),a.uHiA??=i(.3,.28,.265),a.uHiB??=i(.62,.575,.52),a.uLoA??=i(.17,.165,.165),a.uCrackC??=i(.45,.28,.18),a.uCloudRotY??={value:0},a.uShape??=i(1,1,1),a.uShadow??={value:0},a.uStorm??={value:0},a.uStormSeed??=i(0,0,0),a.uUseMap={value:0},a.uUseTerr={value:0},a.uUseRing={value:0};for(const s of["tMap","tAux","tLights","tHgt","tTerr","tRing"])a[s]={value:oc};return a.uHgt={value:n.maps?.tHgt?1:0},a.uHgtAmp??={value:.03},a.uGain??={value:1},a.uTerrRot={value:new Ge},a.uFeat={value:n.lib?.feat??-1},n.lib?.rot&&a.uTerrRot.value.fromArray(n.lib.rot),a.uRingIn={value:n.rings?n.rings[0]:0},a.uRingOut={value:n.rings?n.rings[1]:0},a.uStormC??=i(.72,.3,.16),a.uMare??={value:-1},a.uCrat??={value:1},a.uCrack??={value:0},a.uVolc??={value:0},a.uHeart??={value:0},a.uOff??=i(0,0,0),a.uSea??={value:.5},a.uCloudCut??={value:.5},a.uOceanA??=i(.01,.05,.2),a.uOceanB??=i(.04,.2,.45),a.uGrassA??=i(.1,.28,.07),a.uGrassB??=i(.45,.38,.2),a.uMount??=i(.45,.42,.4),a.uIceLat??={value:.8},a.uLights??={value:1},a.uAtmo??=i(.25,.5,1),a.uWarp??={value:1},a.uCap??={value:1},a.uDunes??={value:1},a.uA??=i(.5,.5,.5),a.uB??=i(.3,.3,.3),a.uC??=i(.8,.8,.8),a.uR={value:n.radius},a.uOcc={value:Array.from({length:10},()=>new rt(0,0,0,0))},a.uSunR={value:1},a.uLum={value:0},a.uSunObj=i(0,0,1),a}const Ha=new dt,x1=.4,_o=new U,Mo=new U,Du=new U;function So(n,e){return Array.from({length:n},(t,i)=>Math.PI*Math.sinh(e*((i+.5)/n*2-1))/Math.sinh(e))}const ua=new U,_1={earth:{t:.012,storm:1,col:[1,1,1],alpha:.92,shape:[1,1,1],rel:n=>n*.2},desert:{t:.014,cut:.64,shadow:1,col:[1,.95,.88],alpha:.5,shape:[1,1.4,1],rel:n=>n*.15},venus:{t:.02,cut:.38,shadow:1,col:[1,.93,.72],alpha:.55,shape:[1,3.5,1],rel:()=>-.2},giant:{t:.01,cut:.52,shadow:1,col:[.95,.95,1],alpha:.2,shape:[1,5,1],rel:n=>-.12*n}};function M1(n){if(n.water)return[1,1,1];const e=n.uniforms||{};let t;if(n.kind==="venus"){const s=e.uTint||n.tint||[1,1,1];return[.95*s[0],.74*s[1],.4*s[2]].map(r=>Math.min(1,r))}else if(e.uC&&e.uA)t=e.uC.map((s,r)=>s*.7+e.uA[r]*.3);else return null;const i=Math.max(...t,.001),a=Math.min(1.25,.97/i);return t.map(s=>Math.min(1,s*a*.9+.08))}function Nu(n,e,t,i,a,s,r){const o=_1[t];if(!o)return null;const c=r||o.col;t!=="earth"&&(i.uCloudCut.value=o.cut),i.uShape.value.set(...o.shape),i.uShadow.value=o.shadow??0,i.uStorm.value=o.storm??0,i.uStormSeed.value.copy(i.uOff.value).multiplyScalar(.37).addScalar(1.7);const l={uTime:a,uR:{value:e},uSunObj:i.uSunObj,uCloudCut:i.uCloudCut,uCloudCol:{value:new U(...c)},uCloudAlpha:{value:o.alpha},uShape:i.uShape,uStorm:i.uStorm,uStormSeed:i.uStormSeed,uOcc:i.uOcc,uSunR:i.uSunR},d=new vt(new kn(e*(1+o.t),96,64),new Ke({uniforms:l,vertexShader:Al,fragmentShader:Rl.clouds,transparent:!0,depthWrite:!1}));return n.add(d),{shell:d,rate:o.rel(s),surfaceU:i,isEarth:t==="earth"}}const S1={tMap:"color",tLights:"color",tAux:"data",tHgt:"data"};function Uu(n,e){e.maps&&_t.use(n,Object.fromEntries(Object.entries(e.maps).map(([t,i])=>[t,[i,S1[t]]])),n.uUseMap),e.lib&&_t.use(n,{tTerr:[e.lib.tex,"data"]},n.uUseTerr),e.ringTex&&_t.use(n,{tRing:[e.ringTex,"strip"]},n.uUseRing)}function b1({system:n}){const e=n.sunMass,t=e/Dx,i=[],a=[],s=[],r=new rn,o=new p1({sunMass:e}),c={value:0},l=[],d=[],h=[];return n.planets.forEach((u,p)=>{const g=p/n.planets.length*Math.PI*2+.7,v=new U(Math.cos(p*2.1),0,Math.sin(p*2.1)),m=new Jn().setFromAxisAngle(v,u.incl),f=new U(Math.cos(g),0,Math.sin(g)).multiplyScalar(u.orbit),M=new U(-Math.sin(g),0,Math.cos(g)).multiplyScalar(o.circularSpeed(u.orbit));f.applyQuaternion(m),M.applyQuaternion(m);const w=o.add(u.mass*t,f,M),_=Lu(u,c);_.uSunR.value=n.star.radius;const C=Array.from({length:1+(u.moons||[]).length},()=>new rt(0,0,0,0)),R=H=>{const Y=Array.from({length:10},()=>new rt(0,0,0,0));return C.filter((te,K)=>K!==H).slice(0,10).forEach((te,K)=>{Y[K]=te}),Y};_.uOcc.value=R(0),Uu(_,u);const x=new vt(new kn(u.radius,96,64),new Ke({uniforms:_,vertexShader:Al,fragmentShader:Rl[u.kind]})),T=new rn;T.rotation.z=u.tilt,T.add(x);const N=Nu(x,u.radius,u.kind,_,c,u.spin,M1(u));N&&a.push(N);const D=m1[u.kind];if(D){const H=Pu(u.radius,u.uniforms?.uAtmo||D.c,D.t,D.s,c);T.add(H),s.push({mesh:H,rate:u.spin*.35})}if(u.rings){const H=u.radius*u.rings[0],Y=u.radius*u.rings[1],te=new U(0,1,0),K=new vt(new Rr(H,Y,160,1),new Ke({uniforms:{uInner:{value:H},uOuter:{value:Y},uNormal:{value:te},tRing:_.tRing,uUseRing:_.uUseRing,uPlanet:{value:C[0]},uRingCold:{value:new U(...u.ringCol?.[0]||[.93,.89,.82])},uRingWarm:{value:new U(...u.ringCol?.[1]||[.72,.6,.45])}},vertexShader:v1,fragmentShader:g1,transparent:!0,depthWrite:!1,side:un}));K.rotation.x=-Math.PI/2,T.add(K),T.userData.ringNormal=te,T.userData.ringMat=K.material}const F=[],k=[];let q=null;for(const H of u.moons||[]){const Y=Lu({radius:H.radius,uniforms:H.uniforms,maps:H.maps,lib:H.lib},c,H.tint);Uu(Y,H),Y.uSunR.value=n.star.radius,Y.uLum.value=.3,Y.uOcc.value=R(u.moons.indexOf(H)+1);const te=new vt(new kn(H.radius,48,32),new Ke({uniforms:Y,vertexShader:Al,fragmentShader:Rl[H.kind]}));if(H.kind==="venus"){const ee=Nu(te,H.radius,"venus",Y,c,0,[1,.68,.32]);ee&&(ee.rate=.06,a.push(ee));const ce=Pu(H.radius,[1,.6,.2],.3,1.2,c);te.add(ce),s.push({mesh:ce,rate:.03})}let K=T;H.plane==="ecl"&&(q||(q=new rn,q.rotation.z=-u.tilt,T.add(q)),K=q),K.add(te);{const ee=H.incl||0,ce=[];for(const Me of So(1536,6))ce.push(new U(Math.cos(Me)*H.dist,Math.sin(Me)*H.dist*Math.sin(ee),Math.sin(Me)*H.dist*Math.cos(ee)));const he=_l(ce,{color:12110064,opacity:.3,width:1.4,dash:Math.min(H.dist*.008,u.radius*.05),gap:Math.min(H.dist*.03,u.radius*.2)});K.add(he),F.push(he)}i.push({m:H,mesh:te,angle:Math.random()*Math.PI*2,line:F[F.length-1],axis:new U(0,-Math.cos(H.incl||0),Math.sin(H.incl||0))}),k.push({spec:H,mesh:te}),h.push({v:C[u.moons.indexOf(H)+1],mesh:te,r:H.radius})}r.add(T);const P=So(4096,10).map(H=>new U((Math.cos(H)-1)*u.orbit,0,Math.sin(H)*u.orbit)),V=_l(P,{angles:So(4096,10)});r.add(V),d.push({planet:C[0],body:w,r:u.radius}),l.push({spec:u,body:w,holder:T,mesh:x,orbitLine:V,moonLines:F,moons:k})}),{object:r,planets:l,gravity:o,update(u,p,g=1){c.value=p,u=Math.min(u,.1)*g,o.step(u,Math.min(400,Math.max(8,Math.ceil(u*160))));for(const v of i){const{m,mesh:f}=v;v.angle+=Math.PI*2/m.period*u*x1;const M=m.incl||0;f.position.set(Math.cos(v.angle)*m.dist,Math.sin(v.angle)*m.dist*Math.sin(M),Math.sin(v.angle)*m.dist*Math.cos(M)),f.rotation.y=-v.angle,v.line.quaternion.setFromAxisAngle(v.axis,v.angle)}for(const v of a)v.shell.rotation.y+=v.rate*u,v.surfaceU.uCloudRotY.value=v.shell.rotation.y;for(const v of s)v.mesh.rotation.y+=v.rate*u;for(const v of l){v.holder.position.copy(v.body.pos),_o.copy(v.body.pos).normalize(),Mo.crossVectors(v.body.pos,v.body.vel).normalize().negate(),Du.crossVectors(_o,Mo),v.orbitLine.position.copy(v.body.pos),v.orbitLine.quaternion.setFromRotationMatrix(Ha.makeBasis(_o,Mo,Du)),v.orbitLine.scale.setScalar(v.body.pos.length()/v.spec.orbit),v.mesh.rotation.y+=v.spec.spin*u,v.holder.updateMatrixWorld(!0),Ha.copy(v.mesh.matrixWorld).invert(),v.mesh.material.uniforms.uSunObj.value.copy(v.body.pos).negate().transformDirection(Ha);const m=v.holder.userData.ringMat;m&&m.uniforms.uNormal.value.set(0,1,0).applyQuaternion(v.holder.quaternion)}for(const v of i)v.mesh.updateMatrixWorld(!0),Ha.copy(v.mesh.matrixWorld).invert(),ua.setFromMatrixPosition(v.mesh.matrixWorld).negate().transformDirection(Ha),v.mesh.material.uniforms.uSunObj.value.copy(ua)},view(u){const p=u.position;for(const g of d)g.planet.set(g.body.pos.x-p.x,g.body.pos.y-p.y,g.body.pos.z-p.z,g.r);for(const g of h)ua.setFromMatrixPosition(g.mesh.matrixWorld),g.v.set(ua.x-p.x,ua.y-p.y,ua.z-p.z,g.r)}}}const fa=Math.PI*2,Ma=(n,e,t)=>n+(e-n)*t;function eh(n){const e=new Ot;e.setAttribute("position",new Nt(new Float32Array(3),3));const t=new Ke({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{uColor:{value:new U(...n)},uSize:{value:32},uI:{value:1}},vertexShader:`uniform float uSize;
      void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); gl_PointSize = uSize; }`,fragmentShader:`uniform vec3 uColor; uniform float uI;
      void main(){ float r = length(gl_PointCoord-0.5)*2.0;
        float g = exp(-r*r*6.0) + 0.3*exp(-r*3.5);
        gl_FragColor = vec4(uColor*uI*g*(1.0-smoothstep(0.8,1.0,r)), 1.0); }`}),i=new hs(e,t);return i.frustumCulled=!1,i}const y1=`
  attribute vec4 aS; uniform vec3 uHead, uSun, uVel; uniform float uL, uAct, uTime, uPx, uDust, uSpread;
  varying float vA;
  void main(){
    float t = pow(aS.x, 1.6);
    vec3 dir = uSun * t + uVel * (-0.55 * uDust * t * t);            // dust lags behind the orbit
    vec3 jit = (aS.yzw - 0.5) * uL * uSpread * (0.15 + t);
    vec3 wig = cross(uSun, vec3(0.0, 1.0, 0.3)) * sin(t * 22.0 - uTime * 2.0 + aS.y * 6.0) * uL * 0.012 * t * (1.0 - uDust);
    vec3 p = uHead + dir * uL + jit + wig;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float d = max(-mv.z, 30.0);
    gl_PointSize = clamp(uPx * (0.4 + 0.8 * aS.w) * 9.0 * uL / d, 1.2 * uPx, 12.0 * uPx);
    vA = uAct * pow(max(1.0 - t, 0.0), 1.4) * (0.3 + 0.7 * aS.w);
  }`,w1=`
  uniform vec3 uColor; varying float vA;
  void main(){ float r = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(uColor, vA * 0.1 * (1.0 - smoothstep(0.1, 1.0, r))); }`;function Iu(n,e,t,i,a,s){const r=new Ot,o=new Float32Array(n*4);for(let d=0;d<o.length;d++)o[d]=i();r.setAttribute("position",new Nt(new Float32Array(n*3),3)),r.setAttribute("aS",new Nt(o,4));const c=new Ke({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{uHead:{value:new U},uSun:{value:new U(1,0,0)},uVel:{value:new U(0,0,1)},uL:{value:a},uAct:{value:0},uTime:{value:0},uPx:{value:1},uDust:{value:t},uSpread:{value:s},uColor:{value:new U(...e)}},vertexShader:y1,fragmentShader:w1}),l=new hs(r,c);return l.frustumCulled=!1,l}const E1=`${Li}
  uniform float uSeed; varying vec3 vP; varying vec3 vC;
  vec3 shape(vec3 p) {
    float lump = fbm(p * 1.4 + uSeed) - 0.5;
    float fine = fbm(p * 4.0 + uSeed * 2.0) - 0.5;
    float lobe = smoothstep(-0.4, 0.4, p.x) * 0.0 + 0.35 * (vnoise(p * 0.9 + uSeed * 3.0) - 0.5);
    return p * (1.0 + 0.55 * lump + 0.12 * fine + lobe) * vec3(1.25, 0.8, 0.9);
  }
  void main() {
    vec3 p = normalize(position);
    vP = p;
    vec4 mv = modelViewMatrix * vec4(shape(p) * 0.9, 1.0);
    vC = mv.xyz * mat3(viewMatrix);                 // from the camera, in world axes (see VERT in planets.js)
    gl_Position = projectionMatrix * mv;
  }`,T1=`precision highp float; ${Li}
  uniform float uSeed; varying vec3 vP; varying vec3 vC;
  float height(vec3 p) {
    float h = fbm(p * 6.0 + uSeed) * 0.5 + fbm(p * 16.0 + uSeed) * 0.25 + fbm(p * 40.0) * 0.1;
    vec3 c = p * 5.0, i = floor(c), f = fract(c);                       // a few pits
    vec3 ctr = 0.3 + 0.4 * vec3(hash13(i + 1.1), hash13(i + 2.2), hash13(i + 3.3));
    float rad = 0.18 + 0.12 * hash13(i + 5.5), d = length(f - ctr);
    float pit = step(0.5, hash13(i + 9.7)) * (smoothstep(rad, rad * 0.3, d) * -0.5 + 0.2 * exp(-(d - rad) * (d - rad) / 0.0025));
    return h + pit;
  }
  void main() {
    vec3 dpx = dFdx(vC), dpy = dFdy(vC);
    vec3 N = normalize(cross(dpx, dpy));
    vec3 V = normalize(-vC);
    if (dot(N, V) < 0.0) N = -N;
    float h = height(vP);
    // surface-gradient bump mapping
    vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float pix = length(dpx) + length(dpy);
    N = normalize(abs(det) * N - 2.0 * grad * (1.0 - smoothstep(0.15, 0.6, pix)));
    vec3 L = normalize(-(cameraPosition + vC));
    float diff = max(dot(N, L), 0.0);
    float alb = fbm(vP * 3.0 + uSeed * 5.0);
    vec3 col = mix(vec3(0.07, 0.06, 0.055), vec3(0.2, 0.17, 0.15), alb) * (0.7 + 0.6 * h);
    float ice = smoothstep(0.68, 0.8, fbm(vP * 7.0 + 3.0)) * smoothstep(0.35, 0.55, h);   // fresh bright patches
    col = mix(col, vec3(0.75, 0.82, 0.9), ice * 0.8);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    gl_FragColor = vec4(col * (0.05 + 1.5 * diff) + vec3(0.04, 0.05, 0.07) * rim * diff, 1.0);
  }`;function A1(n,e,t,i,a){const s=Math.min(...e.planets.map(R=>R.orbit)),r=a?a.q:Math.max(e.star.extent*3,s*Ma(.35,1,n())),o=a?a.Q:e.outer*Ma(1,1.7,n()),c=(r+o)/2,l=(o-r)/(o+r),d=c*Math.sqrt(1-l*l),h=Math.sqrt(e.sunMass/(c*c*c)),u=new Jn().setFromEuler(new Ai(a?a.tilt:(n()<.25?Math.PI:0)+(n()-.5)*1.1,n()*fa,(n()-.5)*.9,"YXZ")),p=i?(n()-.5)*.6:n()*fa,g=new rn,v=n()*50,m=new vt(new kn(1,128,96),new Ke({vertexShader:E1,fragmentShader:T1,uniforms:{uSeed:{value:v}}}));g.add(m);const f=eh([.55,.85,1]);g.add(f);const M=Math.min(e.outer*Ma(.016,.03,n()),1200),w=Iu(2600,[.45,.75,1],0,n,M,.035),_=Iu(3600,[1,.9,.72],1,n,M*.85,.11),C={name:t,pos:new U,group:g,nucleus:m,coma:f,ion:w,dust:_,L:M,spin:new U(n(),n(),n()).normalize(),M:p,vel:new U,sun:new U(1,0,0),act:0,step(R){this.M+=h*R;const x=(this.M%fa+fa)%fa;let T=l>.8?Math.PI:x;for(let D=0;D<12;D++)T-=(T-l*Math.sin(T)-x)/(1-l*Math.cos(T));this.pos.set(c*(Math.cos(T)-l),0,d*Math.sin(T)).applyQuaternion(u),this.vel.set(-c*Math.sin(T),0,d*Math.cos(T)).normalize().applyQuaternion(u),this.sun.copy(this.pos).normalize();const N=this.pos.length();this.act=Math.pow(St.clamp(1-(N-r)/(e.outer*.9-r),0,1),1.4)}};return C.step(0),C}function bo({inner:n,outer:e,thick:t,count:i,color:a,sunMass:s,rand:r,size:o=1}){const c=new Ot,l=new Float32Array(i*4);for(let u=0;u<l.length;u++)l[u]=r();c.setAttribute("position",new Nt(new Float32Array(i*3),3)),c.setAttribute("aS",new Nt(l,4));const d=new Ke({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uM:{value:s},uIn:{value:n},uOut:{value:e},uThick:{value:t},uPx:{value:1},uCol:{value:new U(...a)},uSize:{value:o}},vertexShader:`
      attribute vec4 aS; uniform float uT, uM, uIn, uOut, uThick, uPx, uSize; varying float vA; varying float vV;
      void main(){
        float k = aS.x * aS.x * (3.0 - 2.0 * aS.x);                      // denser toward the middle
        float r = mix(uIn, uOut, mix(aS.x, k, 0.6));
        float a = aS.y * 6.2831853 + uT * sqrt(uM / (r*r*r));
        float y = (aS.z - 0.5) * uThick * (0.3 + 0.7 * aS.w);
        vec4 mv = viewMatrix * vec4(cos(a) * r, y, sin(a) * r, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(-mv.z, 20.0);
        gl_PointSize = clamp(uPx * uSize * (0.8 + 2.4 * aS.w * aS.w * aS.w) * sqrt(500.0 / d), 1.0, 5.0 * uPx);
        vA = 0.25 + 0.75 * aS.w; vV = fract(aS.z * 7.3);
      }`,fragmentShader:`
      uniform vec3 uCol; varying float vA; varying float vV;
      void main(){ float r = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(uCol * (0.6 + 0.8 * vV), vA * (1.0 - smoothstep(0.5, 1.0, r))); }`}),h=new hs(c,d);return h.frustumCulled=!1,h}function R1(n,e){const t=new rn;t.add(new vt(new kn(n,48,32),new tc({color:0})));const i=eh([1,.55,.2]);t.add(i);const a=n*1.7,s=n*7.5,r=new vt(new Rr(a,s,192,1),new Ke({transparent:!0,depthWrite:!1,blending:Rn,side:un,uniforms:{uT:{value:0},uIn:{value:a},uOut:{value:s}},vertexShader:`varying vec2 vL; varying vec3 vC; varying vec3 vTan;
        void main(){ vL = position.xy; vTan = normalize(mat3(modelMatrix) * vec3(-position.y, position.x, 0.0));
          vec4 mv = modelViewMatrix*vec4(position,1.); vC = mv.xyz * mat3(viewMatrix); gl_Position = projectionMatrix*mv; }`,fragmentShader:`precision highp float; ${Li}
        uniform float uT, uIn, uOut; varying vec2 vL; varying vec3 vC; varying vec3 vTan;
        void main(){
          float r = length(vL), t = (r - uIn) / (uOut - uIn);
          float ang = atan(vL.y, vL.x) - uT * 1.6 / pow(0.4 + t * 2.5, 1.5);   // inner gas orbits faster
          vec2 c = vec2(cos(ang), sin(ang)) * (1.0 + t * 3.0);
          float n = fbm(vec3(c * 2.2, t * 9.0)) * 0.7 + fbm(vec3(c * 6.0, t * 22.0 + 4.0)) * 0.3;
          float body = pow(max(1.0 - t, 0.0), 2.4) * (0.25 + 1.5 * n);
          vec3 V = normalize(-vC);
          float beam = pow(clamp(1.0 + 0.65 * dot(vTan, V), 0.05, 2.0), 3.0);   // approaching side is brighter
          vec3 hot = mix(vec3(1.0, 0.35, 0.08), vec3(1.0, 0.92, 0.75), pow(max(1.0 - t, 0.0), 3.0));
          float edge = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.7, 1.0, t));
          vec3 o = hot * body * beam * edge * 1.6;
          gl_FragColor = vec4(max(o, vec3(0.0)), 1.0);
        }`}));r.rotation.x=-Math.PI/2;const o=new rn;o.rotation.set(Ma(.2,.5,e()),0,(e()-.5)*.6),o.add(r),t.add(o);const c=new vt(new Zi(n*9,n*9),new Ke({transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"varying vec2 vU; void main(){ vU = (uv - 0.5) * 9.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU;
        void main(){ float r = length(vU);                         // in units of R
          float q1 = (r - 1.45) / 0.07, q2 = (r - 1.5) / 0.55, q3 = (r - 2.3) / 0.35;
          float ring = exp(-q1 * q1);
          float soft = exp(-q2 * q2) * 0.22;
          float arc = exp(-q3 * q3) * 0.12 * smoothstep(0.1, 0.9, abs(vU.y) / max(r, 0.01));
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.4) * (ring * 1.5 + soft + arc) * step(1.0, r), 1.0); }`}));return t.add(c),{group:t,halo:c,glow:i,disk:r}}function C1({system:n,seed:e}){const t=pi(e*7919+13),i=new rn,a=[],s=[],r=[],o=n.sunMass,c=n.planets.map(f=>f.orbit).sort((f,M)=>f-M);let l=-1,d=1.75;for(let f=0;f+1<c.length;f++)c[f+1]/c[f]>d&&(d=c[f+1]/c[f],l=f);if(e===0)r.push(bo({inner:Dt(2.1),outer:Dt(3.4),thick:Dt(2.7)*.06,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}));else if(l>=0&&t()<.8){const f=c[l];r.push(bo({inner:f*Math.pow(d,.32),outer:f*Math.pow(d,.66),thick:f*.05,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}))}(e===0||t()<.6)&&r.push(bo({inner:n.outer*(e===0?1.05:1.28),outer:n.outer*(e===0?1.6:1.75),thick:n.outer*.16,count:9e3,color:[.55,.68,.85],sunMass:o,rand:t,size:.9})),r.forEach(f=>i.add(f));const h=e===0?[{name:"halley",q:Dt(.586),Q:Dt(35),tilt:Math.PI-.28},{name:"hale-bopp",q:Dt(.914),Q:n.outer*1.5,tilt:1.5}]:[],u=e===0?h.length:1+Math.floor(t()*3);for(let f=0;f<u;f++){const M=h[f]?.name||`c/${1e3+Math.floor(t()*9e3)}`,w=A1(t,n,M,f===0,h[f]);s.push(w),i.add(w.group,w.ion,w.dust)}let p=null;const g=t(),v=e!==0&&g>=.2&&g<.23?"blackhole":null;if(v){const f=t()*fa,M=n.outer*Ma(1.7,2.1,t()),w=new U(Math.cos(f)*M,(t()<.5?-1:1)*n.outer*Ma(.08,.2,t()),Math.sin(f)*M),_=Math.max(24,n.outer*6e-4);p={kind:v,name:"singularity",R:_,...R1(_,t)},p.group.position.copy(w),i.add(p.group),a.push({name:p.name,pos:w,dist:p.R*11})}let m=0;return{object:i,targets:a,update(f,M,w,_,C,R){f=Math.min(f,.1)*w,m+=f;const x=C/(2*Math.tan(St.degToRad(_.fov)/2)),T=(N,D,F,k)=>St.clamp(N*x/Math.max(_.position.distanceTo(D),1),F*R,k*R);for(const N of r)N.material.uniforms.uT.value=m,N.material.uniforms.uPx.value=R;for(const N of s){N.step(f),N.group.position.copy(N.pos),N.nucleus.rotation.x+=f*.05*N.spin.x,N.nucleus.rotation.y+=f*.07*N.spin.y;const D=N.act;N.coma.material.uniforms.uSize.value=T(1.5+4*D,N.pos,2,14),N.coma.material.uniforms.uI.value=.12+.3*D;for(const F of[N.ion,N.dust]){const k=F.material.uniforms;k.uHead.value.copy(N.pos),k.uSun.value.copy(N.sun),k.uVel.value.copy(N.vel),k.uAct.value=D,k.uTime.value=M,k.uPx.value=R,k.uL.value=N.L*(F===N.dust?.85:1)*(.25+.75*D)}}if(p){const N=p.group.position;p.disk.material.uniforms.uT.value=M*.5,p.halo.quaternion.copy(_.quaternion),p.glow.material.uniforms.uSize.value=T(p.R*10,N,40,160),p.glow.material.uniforms.uI.value=.35}}}}let vn=null;function P1(){if(vn)return vn;const n=64,e=new Uint8Array(n*n*n*2),t=(r,o,c,l)=>{let d=r*374761393+o*668265263+c*2147483647+l*974711|0;return d=Math.imul(d^d>>>13,1274126177),d^=d>>>16,(d>>>0)/4294967296},i=r=>r*r*(3-2*r),a=(r,o,c,l,d)=>{const h=Math.floor(r),u=Math.floor(o),p=Math.floor(c),g=i(r-h),v=i(o-u),m=i(c-p),f=(w,_,C)=>t((h+w)%l,(u+_)%l,(p+C)%l,d),M=(w,_,C)=>w+(_-w)*C;return M(M(M(f(0,0,0),f(1,0,0),g),M(f(0,1,0),f(1,1,0),g),v),M(M(f(0,0,1),f(1,0,1),g),M(f(0,1,1),f(1,1,1),g),v),m)};let s=0;for(let r=0;r<n;r++)for(let o=0;o<n;o++)for(let c=0;c<n;c++){let l=0,d=0,h=.5,u=0;for(let p=0,g=4;p<4;p++,g*=2){const v=g/n;l+=h*a(c*v,o*v,r*v,g,1+p),d+=h*(1-Math.abs(2*a(c*v,o*v,r*v,g,11+p)-1)),u+=h,h*=.5}e[s++]=Math.min(255,Math.max(0,((l/u-.5)*1.9+.5)*255)),e[s++]=Math.min(255,Math.max(0,((d/u-.62)*2.2+.5)*255))}return vn=new sd(e,n,n,n),vn.format=Ti,vn.type=an,vn.minFilter=vn.magFilter=qt,vn.wrapS=vn.wrapT=vn.wrapR=gi,vn.unpackAlignment=1,vn.needsUpdate=!0,vn}const Ou=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function L1(n){const t=new Uint8Array(2048),i=new Float32Array(512),a=new Float32Array(512),s=d=>{const h=Math.sin(d*127.1+n.seed*311.7)*43758.5453;return h-Math.floor(h)},r=d=>{const h=Math.floor(d),u=d-h,p=u*u*(3-2*u);return s(h)+(s(h+1)-s(h))*p};let o=0;for(let d=0;d<512;d++){const h=(d+.5)/512,u=n.rin+h*(n.rout-n.rin);let p=Ou(0,n.edgeIn,h)*(1-Ou(1-n.edgeOut,1,h))*Math.pow(n.rin/u,n.fall);if(p*=1-n.banding+n.banding*(.6*r(h*n.bands)+.4*r(h*n.bands*3.3+9)),n.shells){let v=0;for(const[m,f,M]of n.shells)v=Math.max(v,M*Math.exp(-(((h-m)/f)**2)));p*=.12+v}for(const[v,m,f]of n.gaps)p*=1-f*Math.exp(-(((u-v)/m)**2));i[d]=p;const g=n.hk*u*Math.pow(u/n.rin,n.flare);o+=p*n.tau/(g*1.7725)*((n.rout-n.rin)/512),a[d]=o}const c=Math.max(...i,1e-6);for(let d=0;d<512;d++)t[d*4]=Math.round(i[d]/c*255),t[d*4+1]=Math.round(a[d]/Math.max(o,1e-6)*255),t[d*4+3]=255;const l=new ds(t,512,1);return l.minFilter=l.magFilter=qt,l.needsUpdate=!0,{tex:l,tauR:o/c}}const Ja=24,Qa=8,D1=`
  precision highp float; precision highp sampler3D;
  uniform sampler3D tNoise; uniform sampler2D tProf;
  uniform float uRin, uRout, uHk, uFlare, uRound, uTau, uTauR, uClump, uCut, uSpiral, uRot, uEvo, uFreq, uArms, uFall, uG, uLight, uEmisK, uSunR, uFrame, uAmt, uWarp, uTwist, uSpan, uShear, uFaint;
  uniform mat3 uInv;                         // world to the cloud's own frame: its plane need not be the planets'
  uniform int uSteps;
  uniform vec3 uC0, uC1, uC2, uStar, uEmis;
  uniform vec4 uClip[${Ja}];              // spheres that end a ray: stars, planets, moons (xyz in the cloud's frame, radius)
  uniform vec4 uShad[${Qa}];              // spheres that shadow the gas: planets
  varying vec3 vW;

  // density in units of optical depth per world unit; x: 0 inner edge .. 1 outer edge; g: how far from the midplane (1 = in it)
  float density(vec3 P, out float x, out float g, out vec2 pr, bool fine) {
    if (uWarp > 0.0) {                                               // a warped disc: the outer parts tip out of the plane, and twist
      float rc = length(P.xz), xw = clamp((rc - uRin) / (uRout - uRin), 0.0, 1.0);
      P.y -= uWarp * rc * xw * xw * sin(atan(P.z, P.x) + uTwist * xw);
    }
    float r = mix(length(P.xz), length(P), uRound);
    x = (r - uRin) / (uRout - uRin);
    if (x <= 0.0 || x >= 1.0) return 0.0;
    pr = texture2D(tProf, vec2(x, 0.5)).rg;
    float h = uHk * r * pow(r / uRin, uFlare);
    g = exp(-(P.y * P.y) / (h * h));
    float base = pr.x * g;
    if (base < 0.004) return 0.0;
    // Noise is looked up in orbit coordinates (angle around the star, log of the distance, height), so its
    // grain can be stretched along the orbit and sheared into trailing arcs, as real orbiting gas is. The
    // angle wraps a whole number of times round the tiling texture: no seam. Shells have no orbital plane:
    // they use plain space coordinates.
    vec3 q;
    float lr = log(r / uRin);
    if (uRound > 0.5) {
      float a = uSpiral * lr + uRot, c = cos(a), s = sin(a);
      q = vec3(P.x * c - P.z * s, P.y, P.x * s + P.z * c) / uRout * uFreq + vec3(0.0, uEvo, 0.0);
      vec2 n1 = texture(tNoise, q).rg, n2 = texture(tNoise, q * 4.0 + 0.37).rg;
      vec2 n3 = fine ? texture(tNoise, q * 13.0 + 0.71).rg : vec2(0.6);
      float cl = smoothstep(uCut - 0.13, uCut + 0.13, n1.r * 0.65 + n2.r * 0.35);
      float body = mix(1.0, cl, uClump) * (0.35 + 0.9 * n1.g + 0.5 * n2.g);
      if (uSpan < 0.499) {                                           // thrown off to one side only: a lobe, ragged at the edge
        float cs = cos(uSpan * 6.2831853);
        body *= mix(uFaint, 1.0, smoothstep(cs - 0.3, cs + 0.3, P.x / r + (n1.r - 0.5) * 0.6));
      }
      return base * clamp((body - (1.0 - n3.r) * 0.3) / 0.7, 0.0, 2.0) * uTau / (h * 1.7725);
    }
    float th = atan(P.z, P.x) * 0.15915494 + uRot * 0.15915494;
    q = vec3(th * uArms + uSpiral * lr * 0.15915494 * uArms, P.y / h * 0.22 + uEvo, lr * uFreq);
    vec2 n1 = texture(tNoise, q).rg;
    vec2 n2 = texture(tNoise, q * vec3(4.0, 3.0, 4.0) + vec3(0.0, uEvo, 0.37)).rg;
    vec2 n3 = fine ? texture(tNoise, q * vec3(13.0, 7.0, 13.0) + vec3(0.0, 0.5, 0.71)).rg : vec2(0.6);
    float cl = smoothstep(uCut - 0.13, uCut + 0.13, n1.r * 0.65 + n2.r * 0.35);
    float body = mix(1.0, cl, uClump) * (0.3 + 0.8 * n1.g + 0.7 * n2.g);
    if (uSpan < 0.499) {                                             // not yet spread round the whole orbit: a dense head, a long thinning tail
      float sd = fract(th + uShear * lr + 0.5) - 0.5 + (n1.r - 0.5) * 0.12 + (n2.r - 0.5) * 0.05;
      body *= mix(uFaint, 1.0, smoothstep(-uSpan, -uSpan * 0.15, sd) * (1.0 - smoothstep(uSpan * 0.6, uSpan, sd)));
    }
    return base * clamp((body - (1.0 - n3.r) * 0.32) / 0.68, 0.0, 2.0) * uTau / (h * 1.7725);
  }
  // how much of the star's disc reaches P past the planets: long soft shadows down the gas
  float planetShadow(vec3 P) {
    float lit = 1.0, dS = length(P);
    vec3 L = -P / dS;
    for (int i = 0; i < ${Qa}; i++) {
      vec4 o = uShad[i];
      if (o.w <= 0.0) continue;
      vec3 PC = o.xyz - P;
      float t = dot(PC, L);
      if (t <= 0.0) continue;
      float d = length(PC - L * t), w = max(t * uSunR / dS, o.w * 0.08);
      lit *= 1.0 - (1.0 - smoothstep(o.w - w, o.w + w, d)) * min(1.0, o.w * o.w / (w * w));
    }
    return lit;
  }
  void main() {
    vec3 ro = uInv * cameraPosition, rd = uInv * normalize(vW - cameraPosition);
    // the part of the ray inside the cloud's bounds: a sphere, and for discs a slab around the midplane
    float Rb = uRout * 1.02;
    float b = dot(ro, rd), cc = dot(ro, ro) - Rb * Rb, disc = b * b - cc;
    if (disc <= 0.0) discard;
    float sq = sqrt(disc), t0 = max(-b - sq, 0.0), t1 = -b + sq;
    float H = uHk * uRout * pow(uRout / uRin, uFlare) * 2.3 + uWarp * uRout;
    if (H < Rb && abs(rd.y) > 1e-5) {
      float ta = (-H - ro.y) / rd.y, tb = (H - ro.y) / rd.y;
      t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb));
    } else if (H < Rb && abs(ro.y) > H) discard;
    for (int i = 0; i < ${Ja}; i++) {                              // stop at the first body the ray meets
      vec4 o = uClip[i];
      if (o.w <= 0.0) continue;
      vec3 oc = ro - o.xyz;
      float bb = dot(oc, rd), dd = bb * bb - dot(oc, oc) + o.w * o.w;
      if (dd > 0.0) { float th = -bb - sqrt(dd); if (th > 0.0) t1 = min(t1, th); }
    }
    if (t1 <= t0) discard;

    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame * vec2(47.0, 17.0), vec2(0.06711056, 0.00583715))));
    float dt = (t1 - t0) / float(uSteps);
    float T = 1.0;                                                   // how much of what is behind still shows
    vec3 col = vec3(0.0);
    for (int i = 0; i < 96; i++) {
      if (i >= uSteps) break;
      vec3 P = ro + rd * (t0 + (float(i) + jit) * dt);
      float x, g; vec2 pr;
      float d = density(P, x, g, pr, true);
      if (d <= 0.0) continue;
      float a = 1.0 - exp(-d * dt);
      float r = length(P);
      vec3 Ld = P / r;                                               // the way the star's light is travelling here
      float mu = dot(Ld, -rd);
      float phase = mix(1.0, (1.0 - uG * uG) / pow(1.0 + uG * uG - 2.0 * uG * mu, 1.5), 0.55);
      float starSh = 0.1 + 0.9 * exp(-uTauR * pr.y * g * 0.7);       // gas between here and the star, thickest in the midplane
      // and the gas right next to it on the star's side: clumps get a lit face and a dark back
      float x2, g2; vec2 pr2;
      float reach = 0.035 * r + 0.25 * uHk * r * (1.0 - uRound);
      float near = density(P - Ld * reach, x2, g2, pr2, false);
      starSh *= 0.25 + 0.75 * exp(-near * reach * 2.5);
      float light = uLight * pow(uRin / max(r, uRin), uFall) * starSh * planetShadow(P);
      vec3 tint = mix(mix(uC0, uC1, smoothstep(0.0, 0.5, x)), uC2, smoothstep(0.45, 1.0, x));
      vec3 S = tint * uStar * light * phase + uEmis * uEmisK * pow(uRin / max(r, uRin), 1.3) * (0.4 + 0.6 * tint);
      col += T * a * S;
      T *= 1.0 - a;
      if (T < 0.02) break;
    }
    gl_FragColor = vec4(col * uAmt, (1.0 - T) * uAmt);               // premultiplied: scattered light over dimmed background
  }
`;function N1({system:n}){const e=n.gas,{tex:t,tauR:i}=L1(e),a=f=>new U(...f),s=n.star.ramp[3],r=Math.max(...s),o={tNoise:{value:P1()},tProf:{value:t},uRin:{value:e.rin},uRout:{value:e.rout},uHk:{value:e.hk},uFlare:{value:e.flare},uRound:{value:e.round},uTau:{value:e.tau},uTauR:{value:i},uClump:{value:e.clump},uCut:{value:e.cut},uSpiral:{value:e.spiral},uRot:{value:0},uEvo:{value:0},uFreq:{value:e.freq},uArms:{value:e.arms},uFall:{value:e.lightFall},uG:{value:e.forward},uLight:{value:e.light},uEmisK:{value:e.emisK},uSunR:{value:n.star.radius},uFrame:{value:0},uAmt:{value:1},uSteps:{value:32},uC0:{value:a(e.colors[0])},uC1:{value:a(e.colors[1])},uC2:{value:a(e.colors[2])},uEmis:{value:a(e.emis)},uStar:{value:a(s.map(f=>.35+.65*f/r))},uWarp:{value:e.warp},uTwist:{value:e.twist},uSpan:{value:e.span},uShear:{value:e.shear},uFaint:{value:e.faint},uInv:{value:new Ge},uClip:{value:Array.from({length:Ja},()=>new rt)},uShad:{value:Array.from({length:Qa},()=>new rt)}},c=new vt(new kn(e.rout*1.04,48,32),new Ke({uniforms:o,fragmentShader:D1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",side:Yt,depthTest:!1,depthWrite:!1}));c.frustumCulled=!1;const l=new $l;l.add(c);const d=new Et(4,4,{type:bt,depthBuffer:!1}),h=new vt(new Zi(2,2),new Ke({uniforms:{tGas:{value:d.texture},uPx:{value:new Ne}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tGas; uniform vec2 uPx; varying vec2 vUv;
        void main(){ vec4 c = vec4(0.0);
          for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture2D(tGas, vUv + vec2(float(i), float(j)) * uPx);
          gl_FragColor = c / 9.0; }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ol,blendSrc:Co,blendDst:gr,blendSrcAlpha:Co,blendDstAlpha:gr}));h.frustumCulled=!1,h.renderOrder=50;const u=new Ne,p=new U,g=new dt().makeRotationY(e.node).multiply(new dt().makeRotationX(e.tilt)).invert();o.uInv.value.setFromMatrix4(g);let v=0,m=0;return{object:h,update(f,M,w,_,C,R,x){const T=_.steps;if(h.visible=T>0,!h.visible)return;v+=f*w,o.uSteps.value=T,o.uRot.value=-v*e.omega,o.uEvo.value=M*.0025,o.uFrame.value=m=(m+1)%64;let N=0,D=0;for(const V of C)p.copy(V.pos).applyMatrix4(g),N<Ja&&o.uClip.value[N++].set(p.x,p.y,p.z,V.r),V.shadow&&D<Qa&&o.uShad.value[D++].set(p.x,p.y,p.z,V.r);for(;N<Ja;N++)o.uClip.value[N].w=0;for(;D<Qa;D++)o.uShad.value[D].w=0;R.getDrawingBufferSize(u);const F=Math.max(4,Math.round(u.x*_.scale)),k=Math.max(4,Math.round(u.y*_.scale));(d.width!==F||d.height!==k)&&(d.setSize(F,k),h.material.uniforms.uPx.value.set(1/F,1/k)),x.updateMatrixWorld();const q=R.getRenderTarget(),P=R.getClearAlpha();R.setRenderTarget(d),R.setClearAlpha(0),R.clear(),R.render(l,x),R.setRenderTarget(q),R.setClearAlpha(P)},dispose(){t.dispose(),d.dispose()}}}const U1=new Ze(14083327);function I1({renderer:n,seed:e,skySize:t=2048,opts:i={}}){const a=Tl(e,i),s=a.outer,r=El(a);_t.keepOnly(new Set(r.all.map(([P])=>P)));const o=new rn,c=s1(n,{size:t,sky:a.sky});let l=[];if(e===0){const P=kd();for(let V=0;V<P.nStars;V++)P.starDir[V*4+3]<3.2&&l.push({dir:P.starDir.slice(V*4,V*4+3),mag:P.starDir[V*4+3],col:P.starCol.slice(V*3,V*3+3).map(H=>Math.min(1,H*.6))})}const d=po({count:e===0?0:1500,rand:pi(e+101),real:l}),h=po({count:e===0?700:900,radius:3500,follow:.96,rand:pi(e+202),sizeScale:.85}),u=po({count:e===0?250:350,radius:1800,follow:.88,rand:pi(e+303),sizeScale:.8});o.add(d.object,h.object,u.object);const p=a.star,g=Cu({star:p});o.add(g.object);const v=p.binary,m=v?Cu({star:{...p.companion,light:0}}):null;m&&(m.object.children.forEach(P=>{P.isLight&&(P.intensity=0)}),o.add(m.object));const f=[];if(v)for(const P of[v.offP,v.offC]){const V=[];for(let Y=0;Y<720;Y++){const te=Y/720*Math.PI*2;V.push(new U(Math.cos(te)*P,0,Math.sin(te)*P))}const H=_l(V,{color:14212336,opacity:.35,width:1.4,dash:P*.02,gap:P*.06});o.add(H),f.push(H)}const M=b1({system:a});o.add(M.object);const w=C1({system:a,seed:e});o.add(w.object);const _=a.gas?N1({system:a}):null;_&&o.add(_.object);const C=s*1.15,R=new vt(new ic(C,128).rotateX(-Math.PI/2),new Ke({transparent:!0,depthWrite:!1,side:un,uniforms:{uR:{value:C},uFade:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform float uR, uFade;
        void main(){ float r = length(vP.xz)/uR;
          float a = 0.07*uFade*(1.-smoothstep(0.,1.,r)) * smoothstep(0.02,0.08,r);
          gl_FragColor = vec4(0.45,0.6,1.0,a); }`}));o.add(R);const x=[p.type?`${p.name} · ${p.companion?"binary ":""}${p.type}`:p.name,...M.planets.map(P=>P.spec.name),...w.targets.map(P=>P.name)],T=[{pos:new U,dist:p.extent*(p.companion?2.6:4),r:p.radius},...M.planets.map(P=>({pos:P.body.pos,dist:P.spec.radius*(P.spec.moons?9:6),r:P.spec.radius})),...w.targets],N=[{kind:"star",pos:g.object.position,r:p.radius,reach:1.7,uniforms:g.uniforms}];m&&N.push({kind:"star",pos:m.object.position,r:p.companion.radius,reach:2.2,uniforms:m.uniforms});for(const P of M.planets)N.push({kind:"planet",pos:P.body.pos,r:P.spec.radius,reach:P.spec.rings?P.spec.rings[1]+.15:1.3,uniforms:P.mesh.material.uniforms});const D=[];for(const P of M.planets)for(const V of P.moons)V.pos=new U,D.push(V),N.push({kind:"moon",pos:V.pos,r:V.spec.radius,reach:1.1,uniforms:V.mesh.material.uniforms});const F=N.map(P=>({pos:P.pos,r:P.kind==="star"?P.r*.97:P.r,shadow:P.kind==="planet"})),k=N.filter(P=>P.kind==="planet");let q=0;return{seed:e,system:a,textures:r,outer:s,group:o,background:c,sun:g,companion:m,bin:v,planets:M,exotics:w,gas:_,ecliptic:R,binLines:f,names:x,targets:T,bodies:N,clip:F,occluders:k,update(P,V,H,Y){if(d.update(Y,V),h.update(Y,V),u.update(Y,V),g.update(V,Y),m){q+=P*H*v.omega;const te=Math.cos(q+v.phase),K=Math.sin(q+v.phase);g.object.position.set(-te*v.offP,0,-K*v.offP),m.object.position.set(te*v.offC,0,K*v.offC),m.update(V+17,Y)}M.update(P,V,H),w.update(P,V,H,Y,n.domElement.height,n.getPixelRatio());for(const te of D)te.pos.setFromMatrixPosition(te.mesh.matrixWorld)},touching(P){for(let V=0;V<N.length;V++){const H=N[V];if(H.kind!=="star")for(let Y=V+1;Y<N.length;Y++){const te=N[Y],K=H.r+te.r+P;if(te.kind!=="star"&&H.pos.distanceToSquared(te.pos)<K*K)return!0}}return!1},view(P){M.view(P)},styleGuides(P,V,{selected:H,overview:Y,show:te}){const K=M.planets,ee=H<0||H>=K.length?1:Y,ce=1-Math.exp(-P*5),he=(Me,ne)=>{const fe=Me.userData.o=(Me.userData.o??0)+(ne-(Me.userData.o??0))*ce;Me.material.uniforms.uOpacity.value=fe,Me.visible=te&&fe>.01};K.forEach((Me,ne)=>{const fe=ne===H?1:0,Pe=Me.orbitLine.material.uniforms;Pe.uColor.value.set(9414880).lerp(U1,Y),he(Me.orbitLine,St.lerp(Math.max(ee*.4,fe*.5),.8,Y));const Ee=14*V.position.distanceTo(Me.body.pos)/Me.spec.orbit;Pe.uSpan.value=St.lerp(fe&&Ee<2.5?Ee:100,100,ee);for(const be of Me.moonLines)he(be,.45*Math.max(ee,fe))})},dispose(){_?.dispose(),o.traverse(P=>{P.geometry?.dispose?.();const V=P.material;(Array.isArray(V)?V:V?[V]:[]).forEach(H=>H.dispose?.())}),(c?.userData.target??c)?.dispose?.()}}}const hr=1/16,Ya=[0,1/8,1/4,1/2,1,2,4,8,16].map(n=>n*hr),O1=n=>n===0?"paused":n>=hr?n/hr+"×":"1/"+hr/n+"×",F1=`
#ui .side{position:fixed;z-index:5}
#ui .side{left:16px;top:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
#ui .sub[hidden]{display:none}
#ui{
  font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;color:#fff;user-select:none;-webkit-user-select:none;z-index:5}
#ui .names,#ui .speed{background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:12px 16px;border-radius:6px}
#ui .names{display:flex;flex-direction:column;gap:12px}
#ui .sub span:not(:first-child){padding-left:10px}
#ui .names span{opacity:.78;cursor:pointer;transition:opacity .2s}
#ui .names span:hover{opacity:1}
#ui .names span.on{opacity:1}
#ui .speed{display:flex;align-items:center;gap:12px;opacity:.8;transition:opacity .2s}
#ui .speed:hover{opacity:1}
#ui .speed output{width:44px;text-align:left}
#ui input{-webkit-appearance:none;appearance:none;width:160px;height:1px;background:rgba(255,255,255,.5);outline:none;margin:0}
#ui input::-webkit-slider-thumb{-webkit-appearance:none;width:7px;height:7px;border-radius:50%;background:#fff;cursor:pointer}
@media (max-width:720px){#ui .speed{position:fixed;z-index:5;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px))}#ui .side{max-height:calc(100dvh - 120px);overflow-y:auto}}
/* a phone: no room for the list of worlds beside the picture. Drag, pinch and tap a world (or its label) instead. */
@media (max-width:480px),(max-height:480px) and (max-width:920px){#ui .names{display:none}}
@media (pointer:coarse){
  #ui .names{gap:17px;font-size:12px}
  #ui .speed{padding:16px 18px}
  #ui input::-webkit-slider-thumb{width:18px;height:18px}
  #ui input::-moz-range-thumb{width:18px;height:18px}
}
#ui input::-moz-range-thumb{width:7px;height:7px;border:0;border-radius:50%;background:#fff;cursor:pointer}
`;function B1({names:n,onSelect:e,onSpeed:t,speedIndex:i=4}){if(!document.getElementById("ui-style")){const g=document.createElement("style");g.id="ui-style",g.textContent=F1,document.head.appendChild(g)}const a=document.createElement("div");a.id="ui",a.innerHTML=`<div class="side"><div class="speed"><input type="range" min="0" max="${Ya.length-1}" step="1"><output></output></div><div class="names main">${n.map((g,v)=>`<span data-i="${v}">${g}</span>`).join("")}</div><div class="names sub" hidden></div></div>`,document.body.appendChild(a);const s=[...a.querySelectorAll(".main span")],r=a.querySelector(".sub"),o=a.querySelector("input"),c=a.querySelector("output");let l=-1,d=i;const h=(g,v=!0)=>{l=g,s.forEach((m,f)=>m.classList.toggle("on",f===g)),v&&e(g)},u=(g,v=!0)=>{d=Math.max(0,Math.min(Ya.length-1,g)),o.value=d,c.textContent=O1(Ya[d]),v&&t(Ya[d],d)},p=(g,v)=>{r.hidden=!g.length,r.replaceChildren(...g.map((m,f)=>{const M=document.createElement("span");return M.textContent=m,M.classList.toggle("on",f===0),M.addEventListener("click",()=>{[...r.children].forEach(w=>w.classList.toggle("on",w===M)),v(f)}),M}))};return s.forEach(g=>g.addEventListener("click",()=>h(Number(g.dataset.i)))),o.addEventListener("input",()=>u(Number(o.value))),u(d,!1),{select:h,setSub:p,setSpeed:u,selected:()=>l,speedIndex:()=>d,destroy:()=>a.remove()}}const z1=`
#smBar{position:fixed;top:16px;right:16px;display:flex;gap:8px;z-index:6}
@media (max-width:900px){#smBar button span{display:none}#smBar button{width:38px;padding:0;font-size:15px}}
`;let da=null;function Ra(){if(da)return da;const n=document.createElement("style");return n.textContent=z1,document.head.appendChild(n),da=document.createElement("div"),da.id="smBar",document.body.appendChild(da),da}const k1=`
#smBtn,#smHome{height:38px;padding:0 14px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;
  opacity:.9;cursor:pointer;z-index:6;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;transition:opacity .2s}
#smBtn:hover,#smBtn.open,#smHome:hover{opacity:1}
#smHome{width:38px;padding:0;font-size:17px;opacity:.9;line-height:1}
#sm{position:fixed;inset:0;z-index:20;display:none;background:radial-gradient(ellipse at center,rgba(8,12,28,.93),rgba(0,0,6,.97));
  font:11px/1.4 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;color:#fff;user-select:none;-webkit-user-select:none}
#sm{opacity:0;transition:opacity .7s ease}
#sm.open{display:block}
#sm.show{opacity:1}
#sm canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#sm canvas.drag{cursor:grabbing}
#sm canvas.soft{pointer-events:none}
#sm canvas.glow{mix-blend-mode:screen}
#sm .hint{position:absolute;left:20px;bottom:18px;opacity:.6;max-width:calc(100vw - 40px)}
#sm .legend{position:absolute;right:20px;bottom:18px;display:flex;gap:14px;opacity:.75;pointer-events:none}
#sm .legend span{display:flex;align-items:center;gap:6px}
#sm .legend i{width:8px;height:8px;border-radius:50%;display:block}
#sm .title{position:absolute;left:20px;top:18px;opacity:.85}
#sm .back{position:absolute;left:20px;top:44px;background:rgba(4,6,14,.7);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:6px;padding:7px 12px;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;opacity:.85;display:none}
#sm .back:hover{opacity:1;border-color:rgba(255,255,255,.5)}
#sm .search{position:absolute;left:50%;top:14px;transform:translateX(-50%);width:min(340px,40vw);z-index:2}
#sm .search input{width:100%;box-sizing:border-box;height:38px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(4,6,14,.85);color:#fff;padding:0 14px;font:inherit;letter-spacing:inherit;text-transform:inherit;outline:none}
#sm .search input:focus{border-color:rgba(160,200,255,.6)}
#sm .search input::placeholder{color:rgba(255,255,255,.4)}
#sm .results{margin-top:6px;border-radius:6px;background:rgba(4,6,14,.96);border:1px solid rgba(255,255,255,.12);overflow:hidden;display:none}
#sm .results div{padding:8px 14px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sm .results div.on,#sm .results div:hover{background:rgba(120,160,255,.16)}
#sm .results i{font-style:normal;opacity:.55;margin-left:8px}
#sm .close{position:absolute;right:20px;top:14px;background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:6px;
  width:38px;height:38px;cursor:pointer;font-size:16px;opacity:.8}
#sm .close:hover{opacity:1;border-color:#fff}
#sm .tip{position:absolute;pointer-events:none;background:rgba(4,6,14,.95);border:1px solid rgba(255,255,255,.12);padding:9px 12px;border-radius:6px;display:none;white-space:nowrap;line-height:1.6}
#sm .tip b{font-weight:500;letter-spacing:.18em}
#sm .tip i{font-style:normal;opacity:.6}
/* the star list down the left: the stars of the group on show, nearest first */
#sm .list{position:absolute;left:20px;top:86px;bottom:52px;width:196px;display:flex;flex-direction:column;align-items:stretch;pointer-events:none;z-index:1}
#sm .list>*{pointer-events:auto}
#sm .lhead{flex:none;text-align:left;background:rgba(4,6,14,.8);border:1px solid rgba(255,255,255,.12);color:#fff;border-radius:6px;padding:8px 12px;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;opacity:.85}
#sm .lhead:hover{opacity:1}
#sm .items{margin-top:6px;overflow-y:auto;min-height:0;border-radius:6px;background:rgba(4,6,14,.72);border:1px solid rgba(255,255,255,.08);scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
#sm .list.shut .items{display:none}
#sm .items div{display:flex;align-items:center;gap:8px;padding:6px 12px;cursor:pointer;opacity:.72;white-space:nowrap}
#sm .items div span{overflow:hidden;text-overflow:ellipsis}
#sm .items div em{font-style:normal;opacity:.6;margin-left:auto;padding-left:6px;font-size:10px}
#sm .items div i{flex:none;width:7px;height:7px;border-radius:50%}
#sm .items div:hover,#sm .items div.on{opacity:1;background:rgba(120,160,255,.16)}
#sm .items div.here{opacity:1}
#sm .items div.pin:not(.here) em{font-size:0}
#sm .items div.pin:not(.here) em::after{content:'travel →';font-size:10px;opacity:1}
/* the key and the instructions share the bottom edge: when there is not room for both, the key goes */
@media (max-width:1240px){#sm .legend{display:none}}
@media (min-width:1241px){#sm .hint{max-width:calc(100vw - 560px)}}
@media (max-width:720px){
  #sm .list{left:16px;top:128px;bottom:calc(64px + env(safe-area-inset-bottom,0px));width:min(210px,60vw)}
  #sm .search{left:16px;right:66px;top:14px;transform:none;width:auto}
  #sm .close{right:16px}
  #sm .title{left:16px;top:64px;right:16px}
  #sm .back{left:16px;top:90px}
  #sm .legend{display:none}
  #sm .hint{left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));font-size:10px;text-align:center}
}
`,Vi={M:"#ff8a5c",K:"#ffb870",G:"#ffe49a",F:"#fff2cf",A:"#dfe9ff",B:"#9fbfff",RG:"#ff9a55",RSG:"#ff6a45",BSG:"#8fb0ff",C:"#e0405a",WD:"#e8f0ff"},$s={M:3,K:3.5,G:4,F:4.5,A:5,B:6,RG:7,RSG:10,BSG:9,C:7,WD:3},yo=n=>Math.log2(1+n),wo=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;function G1({getCurrentSeed:n,onGo:e,onHome:t}){const i=()=>n(),a=document.createElement("style");a.textContent=k1,document.head.appendChild(a);const s=document.createElement("button");s.id="smBtn",s.innerHTML="🌌<span> star map</span>",s.title="star map (M)";const r=document.createElement("div");r.id="sm",r.innerHTML=`<canvas class="soft"></canvas><canvas class="main"></canvas><canvas class="soft glow"></canvas><div class="title">🌌 nearby stars · real positions</div>
    <button class="back">← local group</button>
    <div class="list"><button class="lhead"></button><div class="items"></div></div>
    <div class="search"><input type="text" placeholder="search stars & systems  ( / )" spellcheck="false" autocomplete="off"><div class="results"></div></div>
    <button class="close" title="close">✕</button><div class="tip"></div>
    <div class="hint">${wo?"drag to rotate · pinch to zoom · tap a cluster to enter it · tap a star, then tap again to travel":"drag to rotate · scroll to zoom · click a glowing cluster to enter it · click a star to dive in · / search · m close"}</div>
    <div class="legend">${[["M","red dwarf"],["K","orange"],["G","sun-like"],["A","white"],["B","blue"],["RG","giant"]].map(([b,E])=>`<span><i style="background:${Vi[b]};box-shadow:0 0 6px ${Vi[b]}"></i>${E}</span>`).join("")}</div>`,document.body.append(r);const o=document.createElement("button");o.id="smHome",o.textContent="🌍",o.title="Earth: travel home, or fly to Earth if already in the Solar System",o.addEventListener("click",()=>{ee||bn||(i()!==0&&h[0]?gs():t?t():e(0))}),Ra().append(o,s);const c=r.querySelector("canvas.main"),l=c.getContext("2d"),d=r.querySelector(".tip"),h=zd.map((b,E)=>{const A=Tx(b),X=b.d||1,J=b.d?yo(b.d)/X:0;return{e:b,seed:E,x:A[0]*J,y:A[1]*J,z:A[2]*J,real:A}}),u=(b,E)=>Math.hypot(b.real[0]-E.real[0],b.real[1]-E.real[1],b.real[2]-E.real[2]),p=20,g=9,v=[];{const b=[],E=[];h.forEach((I,B)=>(I.e.d<=p?b:E).push(B));let A=E.map(I=>({m:[I],x:h[I].x,y:h[I].y,z:h[I].z}));const X=(I,B)=>{const Q=I.m.length+B.m.length;return{m:[...I.m,...B.m],x:(I.x*I.m.length+B.x*B.m.length)/Q,y:(I.y*I.m.length+B.y*B.m.length)/Q,z:(I.z*I.m.length+B.z*B.m.length)/Q}},J=(I,B)=>{let Q=null;for(let ae=0;ae<I.length;ae++)for(let j=B==null?ae+1:0;j<I.length;j++){if(B!=null&&j===B)continue;const G=B==null?I[ae]:I[B],$=I[j];if(G===$)continue;const xe=Math.hypot(G.x-$.x,G.y-$.y,G.z-$.z);(!Q||xe<Q.d)&&(Q={d:xe,i:B??ae,j})}return Q};for(;A.length>g;){const{i:I,j:B}=J(A),Q=X(A[I],A[B]);A=A.filter((ae,j)=>j!==I&&j!==B),A.push(Q)}for(let I;(I=A.findIndex(B=>B.m.length<3))>=0&&A.length>1;){const{j:B}=J(A,I),Q=X(A[I],A[B]);A=A.filter((ae,j)=>j!==I&&j!==B),A.push(Q)}v.push({members:b,local:!0},...A.map(I=>({members:I.m}))),v.forEach((I,B)=>{I.x=I.y=I.z=0;for(const G of I.members)I.x+=h[G].x,I.y+=h[G].y,I.z+=h[G].z,h[G].g=B;const Q=I.members.length;I.x/=Q,I.y/=Q,I.z/=Q,I.r=Math.max(1.5,...I.members.map(G=>Math.hypot(h[G].x-I.x,h[G].y-I.y,h[G].z-I.z)));const ae=I.members.reduce((G,$)=>h[$].e.d<h[G].e.d?$:G,I.members[0]);I.name=I.local?"local group":`${h[ae].e.name} region`,I.dist=Math.round(I.members.reduce((G,$)=>G+h[$].e.d,0)/Q);const j={};I.members.forEach(G=>{j[h[G].e.cls]=(j[h[G].e.cls]||0)+1}),I.col=Vi[Object.keys(j).sort((G,$)=>j[$]-j[G])[0]]||"#9fbfff",I.notable=[...I.members].sort((G,$)=>($s[h[$].e.cls]||4)-($s[h[G].e.cls]||4)).slice(0,4).map(G=>h[G].e.name)})}const m=new Set;for(const b of v){const E=b.members,A=new Set([E[0]]);for(;A.size<E.length;){let X=null;for(const J of A)for(const I of E){if(A.has(I))continue;const B=u(h[J],h[I]);(!X||B<X.d)&&(X={i:J,j:I,d:B})}A.add(X.j),m.add(`${Math.min(X.i,X.j)}-${Math.max(X.i,X.j)}`)}for(const X of E)for(const J of E)X<J&&u(h[X],h[J])<7&&m.add(`${X}-${J}`)}const f=[...m].map(b=>b.split("-").map(Number)),M=h.map(()=>new Set);for(const[b,E]of f)M[b].add(E),M[E].add(b);const w=r.querySelector(".title");let _=0,C=1,R=-1,x=-1;const T=[];let N=0,D=0,F=0,k=null,q=!1,P=null,V=0,H=.6,Y=.5,te=1,K=-1,ee=!1,ce=0,he=0,Me=0,ne=1,fe=null,Pe=0;const Ee=[],be=[];let Be=performance.now();const nt=b=>Math.max(.45,Math.min(1,1-(b+13)/26*.55)),ze=[],Qe=[],tt=[],qe=[];{let b=12345;const E=()=>(b=b*1664525+1013904223>>>0,b/4294967296),A=128,X=["#5a78e6","#aa5ac8","#46aabe","#e0647c","#786ee6","#e09a5e"];for(let I=0;I<5;I++){const B=Array.from({length:3},($,xe)=>{const Te=(4<<xe)+1;return{n:Te,v:Float32Array.from({length:Te*Te},E)}}),Q=($,xe)=>{let Te=0,Ce=.55;for(const{n:Ie,v:ue}of B){const ot=$*(Ie-1),He=xe*(Ie-1),Vt=Math.min(Ie-2,ot|0),Pt=Math.min(Ie-2,He|0);let pn=ot-Vt,en=He-Pt;pn=pn*pn*(3-2*pn),en=en*en*(3-2*en);const wn=Pt*Ie+Vt;Te+=Ce*((ue[wn]*(1-pn)+ue[wn+1]*pn)*(1-en)+(ue[wn+Ie]*(1-pn)+ue[wn+Ie+1]*pn)*en),Ce*=.5}return Te/.9625},ae=document.createElement("canvas");ae.width=ae.height=A;const j=ae.getContext("2d"),G=j.createImageData(A,A);for(let $=0;$<A;$++)for(let xe=0;xe<A;xe++){const Te=xe/(A-1),Ce=$/(A-1),Ie=((Te-.5)**2+(Ce-.5)**2)*4,ue=Math.max(0,1-Ie),ot=Math.max(0,Math.min(1,(Q(Te,Ce)-.3)*2.4)),He=($*A+xe)*4;G.data[He]=G.data[He+1]=G.data[He+2]=255,G.data[He+3]=255*ue*ue*ot*ot}j.putImageData(G,0,0),qe.push(X.map($=>{const xe=document.createElement("canvas");xe.width=xe.height=A;const Te=xe.getContext("2d");return Te.drawImage(ae,0,0),Te.globalCompositeOperation="source-in",Te.fillStyle=$,Te.fillRect(0,0,A,A),xe}))}const J=()=>E()+E()+E()-1.5;for(let I=0;I<9;I++){const B=E()*6.2832,Q=2.5+E()*9,ae=(E()-.5)*7,j=I%X.length,G=(j+1+(E()*3|0))%X.length,$=E()*6.2832,xe=1.6+E()*1.8;for(let Te=0;Te<9;Te++){const Ce=J()*xe,Ie=J()*.9,ue=Te<2;ze.push({x:Math.cos(B)*Q+Math.cos($)*Ce-Math.sin($)*Ie,y:ae+J()*1.1+Ce*.25,z:Math.sin(B)*Q+Math.sin($)*Ce+Math.cos($)*Ie,r:ue?1.1+E()*.8:1.8+E()*2,a:ue?.5+E()*.2:.26+E()*.2,sp:qe[E()*qe.length|0][Te%4===3?G:j],fx:E()<.5?-1:1,fy:E()<.5?-1:1})}}ze.forEach((I,B)=>tt.push(B))}function xt(b,E,A){const X=Math.max(he,Me);for(const J of tt){const I=ze[J],B=Qe[J],Q=I.r*A*B.f;if(B.f<=0||Q<3||Q>1.1*X||B.x<-Q||B.x>he+Q||B.y<-Q||B.y>Me+Q)continue;const ae=Math.max(0,Math.min(1,(.6-B.z)/2.4)),j=Math.min(1,(1.1*X-Q)/(.65*X)),G=I.a*(E?ae*.55:1-ae)*j*nt(B.z);G<.004||(b.setTransform(I.fx/je,0,0,I.fy/je,B.x/je,B.y/je),b.globalAlpha=G,b.drawImage(I.sp,-Q,-Q,Q*2,Q*2))}b.setTransform(1/je,0,0,1/je,0,0),b.globalAlpha=1}const mt=[],yt=[];{let b=777;const E=()=>(b=b*1664525+1013904223>>>0,b/4294967296),A=1,X=Math.cos(A),J=Math.sin(A),I=(B,Q)=>{const ae=Q,j=Math.cos(B)*Math.sqrt(1-ae*ae),G=Math.sin(B)*Math.sqrt(1-ae*ae);return[j,ae*X-G*J,ae*J+G*X]};for(let B=0;B<2e3;B++){const Q=B<900;let ae;if(Q)ae=I(E()*6.2832,(E()+E()+E()-1.5)*.22);else{const G=E()*2-1,$=E()*6.2832,xe=Math.sqrt(1-G*G);ae=[xe*Math.cos($),G,xe*Math.sin($)]}const j=Math.pow(E(),3);mt.push({d:ae,s:.8+j*1.2,a:.2+j*.4,c:E()<.2?"255,215,180":E()<.3?"180,205,255":"230,235,255"})}for(let B=0;B<16;B++)yt.push({d:I(B/16*6.2832+E()*.2,(E()-.5)*.1),r:.3+E()*.2,a:.05+E()*.03})}const je=4,[Kt,gt]=[...r.querySelectorAll("canvas.soft")].map(b=>b.getContext("2d"));function Tt(b){const E=b.canvas,A=Math.ceil(he/je),X=Math.ceil(Me/je);return(E.width!==A||E.height!==X)&&(E.width=A,E.height=X),b.setTransform(1/je,0,0,1/je,0,0),b.globalCompositeOperation="source-over",b.globalAlpha=1,b.clearRect(0,0,A*je,X*je),b}const Ft=document.createElement("canvas").getContext("2d");function Bt(){const b=Math.cos(H),E=Math.sin(H),A=Math.cos(Y),X=Math.sin(Y),J=Math.max(he,Me)*.8,I=B=>{const Q=B[0]*b-B[2]*E,ae=B[0]*E+B[2]*b,j=B[1]*A-ae*X,G=B[1]*X+ae*A;return G>.12?[he/2+Q/G*J,Me/2-j/G*J,G]:null};for(const B of yt){const Q=I(B.d);if(!Q)continue;const ae=B.r*J/Q[2];if(Q[0]<-ae||Q[0]>he+ae||Q[1]<-ae||Q[1]>Me+ae)continue;const j=l.createRadialGradient(Q[0],Q[1],0,Q[0],Q[1],ae);j.addColorStop(0,`rgba(150,165,225,${B.a})`),j.addColorStop(1,"rgba(150,165,225,0)"),l.fillStyle=j,l.fillRect(Q[0]-ae,Q[1]-ae,ae*2,ae*2)}for(const B of mt){const Q=I(B.d);!Q||Q[0]<0||Q[0]>he||Q[1]<0||Q[1]>Me||(l.fillStyle=`rgba(${B.c},${B.a})`,l.fillRect(Q[0]-B.s/2,Q[1]-B.s/2,B.s,B.s))}}function W(){const b=Math.cos(H),E=Math.sin(H),A=Math.cos(Y),X=Math.sin(Y),J=Math.min(he,Me)*.075*te,I=(j,G,$)=>{const xe=j-N,Te=G-D,Ce=$-F,Ie=xe*b-Ce*E,ue=xe*E+Ce*b,ot=Te*A-ue*X,He=Te*X+ue*A,Vt=1/(1+He*.035);return{x:he/2+Ie*J*Vt,y:Me/2-ot*J*Vt,z:He,f:Vt}};h.forEach((j,G)=>{Ee[G]=I(j.x,j.y,j.z),be[G]=I(j.x,0,j.z)}),ze.forEach((j,G)=>{Qe[G]=I(j.x,j.y,j.z)});const B=v[_],Q=B.r*1.25+1.2,ae=v.map((j,G)=>{if(G===_)return[j.x,j.y,j.z];const $=j.x-B.x,xe=j.y-B.y,Te=j.z-B.z,Ce=Math.hypot($,xe,Te)||1,Ie=Math.max(Ce,Q);return[B.x+$/Ce*Ie,B.y+xe/Ce*Ie,B.z+Te/Ce*Ie]});for(let j=0;j<8;j++)for(let G=0;G<ae.length;G++)for(let $=G+1;$<ae.length;$++){if(G===_||$===_)continue;const xe=ae[$][0]-ae[G][0],Te=ae[$][1]-ae[G][1],Ce=ae[$][2]-ae[G][2],Ie=Math.hypot(xe,Te,Ce)||.01;if(Ie>=2.6)continue;const ue=(2.6-Ie)/2/Ie;ae[G][0]-=xe*ue,ae[G][1]-=Te*ue,ae[G][2]-=Ce*ue,ae[$][0]+=xe*ue,ae[$][1]+=Te*ue,ae[$][2]+=Ce*ue}v.forEach((j,G)=>{T[G]=I(ae[G][0],ae[G][1],ae[G][2])})}function zt(){l.setTransform(ne,0,0,ne,0,0),l.clearRect(0,0,he,Me),W();const b=C;Bt();const E=Math.min(he,Me)*.075*te;{const j=Tt(Kt);tt.sort((Ce,Ie)=>Qe[Ie].z-Qe[Ce].z),xt(j,!1,E);const G=Ee[0],$=yo(1e3)*E,xe=$*Math.abs(Math.sin(Y)*.9+.1),Te=j.createRadialGradient(G.x,G.y,0,G.x,G.y,$);Te.addColorStop(0,"rgba(90,120,220,.10)"),Te.addColorStop(1,"rgba(90,120,220,0)"),j.globalAlpha=b,j.translate(G.x,G.y),j.scale(1,xe/$),j.translate(-G.x,-G.y),j.fillStyle=Te,j.beginPath(),j.arc(G.x,G.y,$,0,Math.PI*2),j.fill(),xt(Tt(gt),!0,E)}l.globalAlpha=b,l.strokeStyle="rgba(120,150,255,.10)",l.fillStyle="rgba(160,185,255,.28)",l.lineWidth=1,l.font="10px ui-sans-serif,system-ui,sans-serif";for(const j of _===0?[10,30,100,300,1e3]:[]){const G=yo(j)*E,$=Ee[0];l.beginPath(),l.ellipse($.x,$.y,G,G*Math.abs(Math.sin(Y)*.9+.1),0,0,Math.PI*2),l.stroke(),l.fillText(`${j} ly`,$.x+G+4,$.y+3)}{l.lineWidth=1;for(let j=1;j<h.length;j++){if(h[j].g!==_)continue;const G=Ee[j],$=be[j],xe=$.x-G.x,Te=$.y-G.y,Ce=Math.hypot(xe,Te);if(Ce<3)continue;const Ie=Math.min(1,70/Ce);l.strokeStyle=`rgba(130,160,240,${.16*nt(G.z)*(.4+.6*Ie)})`,l.beginPath(),l.moveTo(G.x,G.y),l.lineTo(G.x+xe*Ie,G.y+Te*Ie),l.stroke(),Ie===1&&(l.fillStyle="rgba(150,175,255,.22)",l.beginPath(),l.arc($.x,$.y,1.4,0,Math.PI*2),l.fill())}}const A=K>=0?K:R>=0?R:h[i()]&&h[i()].g===_?i():-1,X=A>=0?M[A]:new Set;for(const[j,G]of f){if(h[j].g!==_||j===A||G===A)continue;const $=Ee[j],xe=Ee[G];l.strokeStyle=A>=0?"rgba(110,140,230,.07)":"rgba(110,140,230,.16)",l.lineWidth=1,l.beginPath(),l.moveTo($.x,$.y),l.lineTo(xe.x,xe.y),l.stroke()}l.font="11px ui-sans-serif,system-ui,sans-serif";for(const[j,G]of f){if(h[j].g!==_||j!==A&&G!==A)continue;const $=Ee[j],xe=Ee[G];l.lineCap="round",l.strokeStyle="rgba(120,190,255,.22)",l.lineWidth=6,l.beginPath(),l.moveTo($.x,$.y),l.lineTo(xe.x,xe.y),l.stroke(),l.strokeStyle="rgba(190,228,255,.95)",l.lineWidth=2,l.beginPath(),l.moveTo($.x,$.y),l.lineTo(xe.x,xe.y),l.stroke();const Te=($.x+xe.x)/2,Ce=($.y+xe.y)/2,Ie=u(h[j],h[G]).toFixed(1)+" ly",ue=l.measureText(Ie).width;l.fillStyle="rgba(4,6,14,.8)",l.fillRect(Te-ue/2-4,Ce-8,ue+8,15),l.fillStyle="#bfe3ff",l.fillText(Ie,Te-ue/2,Ce+3)}const J=v[_],I=A>=0&&K+R>-2?`🌌 ${h[A].e.name} · ${X.size} direct link${X.size===1?"":"s"}`:`🌌 ${J.name} · ${J.members.length} stars${_?" · ~"+J.dist+" ly away":""}`;if(w.textContent!==I&&(w.textContent=I),A*1e3+R!==We){We=A*1e3+R;for(const j of Ue.children){const G=Number(j.dataset.i);j.classList.toggle("on",G===A),j.classList.toggle("pin",G===R)}}const B=[],Q=h.map((j,G)=>G).filter(j=>h[j].g===_).sort((j,G)=>Ee[G].z-Ee[j].z);for(const j of Q){const G=h[j],$=Ee[j],xe=j===A,Te=X.has(j),Ce=A>=0&&!xe&&!Te,Ie=Vi[G.e.cls]||"#fff",ue=($s[G.e.cls]||4)*(.65+.35*$.f)*(.7+.3*te)*(Ce?.8:Te||xe?1.15:1),ot=nt($.z);l.globalAlpha=(Ce?.38:1)*ot*b;const He=l.createRadialGradient($.x,$.y,0,$.x,$.y,ue*4);He.addColorStop(0,Ie),He.addColorStop(.25,Ie+"66"),He.addColorStop(1,Ie+"00"),l.fillStyle=He,l.beginPath(),l.arc($.x,$.y,ue*4,0,Math.PI*2),l.fill(),l.fillStyle="#fff",l.beginPath(),l.arc($.x,$.y,ue*.55,0,Math.PI*2),l.fill(),G.e.comp&&(l.fillStyle=Ie,l.beginPath(),l.arc($.x+ue*.9,$.y-ue*.5,ue*.35,0,Math.PI*2),l.fill()),Te&&(l.strokeStyle="rgba(190,228,255,.9)",l.lineWidth=1.4,l.beginPath(),l.arc($.x,$.y,ue+6,0,Math.PI*2),l.stroke()),G.seed===i()&&(l.strokeStyle="#7fe0ff",l.lineWidth=1.5,l.beginPath(),l.arc($.x,$.y,ue+9,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc($.x,$.y,ue+14,0,Math.PI*2),l.setLineDash([3,4]),l.stroke(),l.setLineDash([]));const Vt=xe||Te||G.seed===i();B.push({i:j,r:ue,bold:Vt,dim:Ce,da:ot,prio:xe?1002:G.seed===i()?1001:Vt?1e3:($s[G.e.cls]||4)*10-$.z}),l.globalAlpha=b}B.sort((j,G)=>G.prio-j.prio);const ae=[];for(const j of B){const G=h[j.i],$=Ee[j.i];l.font=`${j.bold?12.5:10.5}px ui-sans-serif,system-ui,sans-serif`;const xe=G.e.name+(G.seed===i()?"  · you are here":""),Te=l.measureText(xe).width,Ce=$.x+j.r+8,Ie=$.y,ue=[Ce-4,Ie-9,Ce+Te+4,Ie+8];j.prio<1001&&ae.some(ot=>ue[0]<ot[2]&&ue[2]>ot[0]&&ue[1]<ot[3]&&ue[3]>ot[1])||(ae.push(ue),j.bold&&(l.fillStyle="rgba(4,6,14,.8)",l.fillRect(ue[0],ue[1],Te+8,17)),l.globalAlpha=(j.bold?1:(j.dim?.5:.85)*j.da)*b,l.fillStyle="#fff",l.fillText(xe,Ce,Ie+4),l.globalAlpha=b)}if(se(b),l.globalAlpha=1,k&&k.a>0){const j=Tt(Ft),G=j.createRadialGradient(k.x,k.y,0,k.x,k.y,Math.hypot(he,Me)*(.15+.85*k.a));G.addColorStop(0,k.col),G.addColorStop(.35,k.col),G.addColorStop(1,k.col+"00"),j.fillStyle=G,j.fillRect(0,0,he,Me),l.globalAlpha=Math.min(1,k.a*1.6)*(.5+.5*k.a**3),l.drawImage(j.canvas,0,0,j.canvas.width*je,j.canvas.height*je),l.globalAlpha=1}ge()}const Oe={k:0,dir:1,x:0,y:0,col:"#ffffff",ph:0,t:performance.now(),fade:!1},ht=Array.from({length:280},()=>({a:Math.random()*6.2832,u:Math.random(),s:.6+Math.random()*.8,w:.6+Math.random()*1.4})),ye=Array.from({length:80},()=>({a:Math.random()*6.2832,r:Math.random(),w:8+Math.random()*26})),at=document.createElement("canvas"),De=at.getContext("2d");function ke(b){const E=Math.ceil(he/8),A=Math.ceil(Me/8);(at.width!==E||at.height!==A)&&(at.width=E,at.height=A);const X=performance.now()/1e3,J=Math.sin(X*9.1)*.8*b,I=Math.sin(X*7.3+1)*.5*b;De.globalCompositeOperation="source-over",De.clearRect(0,0,E,A),De.filter=`blur(${.5+1.1*b}px) saturate(${1-.7*b}) contrast(${1+.4*b})`,De.drawImage(c,0,0,c.width,c.height,J,I,E,A);const B=1+.04*b*(.8+.2*Math.sin(X*5));De.globalAlpha=.4*b,De.drawImage(c,0,0,c.width,c.height,E/2*(1-B)+J,A/2*(1-B)+I,E*B,A*B),De.globalAlpha=1,De.filter="none",De.globalCompositeOperation="destination-out";const Q=De.createRadialGradient(E/2,A/2,Math.min(E,A)*.18,E/2,A/2,Math.hypot(E,A)*.52);Q.addColorStop(0,"rgba(0,0,0,1)"),Q.addColorStop(1,"rgba(0,0,0,0)"),De.fillStyle=Q,De.fillRect(0,0,E,A);const ae=Math.min(1,b*1.3);De.globalCompositeOperation="source-over";const j=De.createRadialGradient(E/2,A/2,Math.min(E,A)*.3,E/2,A/2,Math.hypot(E,A)*.6);j.addColorStop(0,"rgba(0,0,0,0)"),j.addColorStop(1,`rgba(40,0,0,${.6*b/ae})`),De.fillStyle=j,De.fillRect(0,0,E,A),l.save(),l.setTransform(1,0,0,1,0,0),l.globalAlpha=ae,l.drawImage(at,0,0,c.width,c.height),l.restore()}const L=(()=>{const b=document.createElement("canvas");b.width=b.height=128;const E=b.getContext("2d");for(let A=0;A<9;A++){const X=64+(Math.random()-.5)*50,J=64+(Math.random()-.5)*50,I=24+Math.random()*34,B=E.createRadialGradient(X,J,0,X,J,I);B.addColorStop(0,"rgba(255,255,255,0.34)"),B.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=B,E.fillRect(0,0,128,128)}return b})(),S=[document.createElement("canvas"),document.createElement("canvas"),document.createElement("canvas")],Z=["#5a78c8","#a0507a","#4aa0a8"];S.forEach((b,E)=>{b.width=b.height=128;const A=b.getContext("2d");A.drawImage(L,0,0),A.globalCompositeOperation="source-in",A.fillStyle=Z[E],A.fillRect(0,0,128,128)});const de=Array.from({length:16},(b,E)=>({a:Math.random()*6.2832,u:Math.random(),s:.5+Math.random()*.6,sz:.5+Math.random()*.7,c:E%3}));function le(b,E,A,X,J){b.save(),b.globalCompositeOperation="lighter";for(const I of de){const B=((I.u+Oe.ph*.5*I.s)%1+1)%1,Q=(.3+.9*B*B)*J,ae=(.25+1.5*B)*J*.5*I.sz,j=Math.sin(Math.PI*B)*.22*E;j<.004||(b.globalAlpha=j,b.drawImage(S[I.c],A+Math.cos(I.a)*Q-ae/2,X+Math.sin(I.a)*Q-ae/2,ae,ae))}b.restore()}function ge(){const b=performance.now(),E=Math.min(.05,(b-Oe.t)/1e3);Oe.t=b,Oe.fade&&(Oe.k=Math.max(0,Oe.k-E*1.3));const A=Oe.k;if(A<.004)return;Oe.ph+=Oe.dir*E*(.08+1.9*A*A);const X=Math.hypot(he,Me)*.62,J=Oe.x,I=Oe.y;ke(A);{const B=gt;le(B,A,J,I,X),B.globalCompositeOperation="lighter",B.lineCap="round",B.strokeStyle=Oe.col;for(const j of ye){const G=j.a,$=X*(.35+.3*j.r),xe=X*(.9+.15*j.r);B.globalAlpha=.015*A,B.lineWidth=j.w,B.beginPath(),B.moveTo(J+Math.cos(G)*$,I+Math.sin(G)*$),B.lineTo(J+Math.cos(G)*xe,I+Math.sin(G)*xe),B.stroke()}const Q=X*(.05+.3*A*A),ae=B.createRadialGradient(J,I,0,J,I,Q);ae.addColorStop(0,"#fff"),ae.addColorStop(.3,Oe.col),ae.addColorStop(1,Oe.col+"00"),B.globalAlpha=.05+A*.25,B.fillStyle=ae,B.fillRect(J-Q,I-Q,Q*2,Q*2)}l.save(),l.lineCap="round",l.globalCompositeOperation="lighter",ht.forEach((B,Q)=>{const ae=((B.u+Oe.ph*B.s)%1+1)%1,j=Math.max(0,ae-(.03+.12*A)*(.25+ae)),G=ae*ae*X,$=j*j*X,xe=Math.cos(B.a),Te=Math.sin(B.a);l.globalAlpha=Math.min(1,A*1.2)*Math.min(1,ae*3)*.38,l.strokeStyle=Q%3?"#ffffff":Oe.col,l.lineWidth=B.w*(.25+.6*ae),l.beginPath(),l.moveTo(J+xe*$,I+Te*$),l.lineTo(J+xe*G,I+Te*G),l.stroke()}),l.restore()}const _e=b=>11+3.2*Math.log2(b.members.length+1);function se(b){const E=performance.now()/1e3,A=[];v.forEach((X,J)=>{if(J===_)return;const I=T[J],B=_e(X)*(.75+.25*I.f)*(J===x?1.18:1);l.globalAlpha=b*(J===x?1:.9);const Q=l.createRadialGradient(I.x,I.y,0,I.x,I.y,B*3.4);Q.addColorStop(0,X.col+"cc"),Q.addColorStop(.3,X.col+"44"),Q.addColorStop(1,X.col+"00"),l.fillStyle=Q,l.beginPath(),l.arc(I.x,I.y,B*3.4,0,Math.PI*2),l.fill();const ae=Math.min(14,X.members.length+3);for(let Ce=0;Ce<ae;Ce++){const Ie=Ce*2.399+J*1.7+E*.12,ue=B*.95*Math.sqrt((Ce+.5)/ae);l.fillStyle=Ce%3?"#fff":X.col,l.beginPath(),l.arc(I.x+Math.cos(Ie)*ue,I.y+Math.sin(Ie)*ue*.8,Ce%4?1.1:1.8,0,Math.PI*2),l.fill()}l.strokeStyle=X.col+(J===x?"ff":"99"),l.lineWidth=1.2,l.setLineDash([2,5]),l.beginPath(),l.arc(I.x,I.y,B*1.35+Math.sin(E*1.4+J)*1.5,0,Math.PI*2),l.stroke(),l.setLineDash([]),l.font="12px ui-sans-serif,system-ui,sans-serif";const j=X.name,G=`${X.members.length} stars · ~${X.dist} ly`,$=l.measureText(j).width;let xe=I.y+B*1.35+18;const Te=()=>A.some(Ce=>I.x-$/2-6<Ce[2]&&I.x+$/2+6>Ce[0]&&xe-12<Ce[3]&&xe+20>Ce[1]);Te()&&(xe=I.y-B*1.35-26,Te()&&(xe=I.y+B*1.35+54)),A.push([I.x-$/2-6,xe-12,I.x+$/2+6,xe+20]),l.fillStyle="rgba(4,6,14,.8)",l.fillRect(I.x-$/2-6,xe-12,$+12,32),l.fillStyle="#fff",l.fillText(j,I.x-$/2,xe),l.font="10px ui-sans-serif,system-ui,sans-serif",l.fillStyle="rgba(255,255,255,.6)",l.fillText(G,I.x-l.measureText(G).width/2,xe+14)}),l.globalAlpha=1}function re(b,E){let A=-1,X=wo?30:22;for(let J=0;J<h.length;J++){if(h[J].g!==_)continue;const I=Math.hypot(Ee[J].x-b,Ee[J].y-E);I<X&&(X=I,A=J)}return A}function ve(b,E){let A=-1,X=1/0;return v.forEach((J,I)=>{if(I===_)return;const B=Math.hypot(T[I].x-b,T[I].y-E);B<Math.max(30,_e(J)*1.6)&&B<X&&(X=B,A=I)}),A}function O(b,E,A){const X=v[b];d.innerHTML=`<b>${X.name}</b><br>${X.members.length} stars · ~${X.dist} light years away<br><i>${X.notable.join(" · ")}</i><br><i>click to enter</i>`,d.style.display="block",d.style.left=Math.min(E+16,he-300)+"px",d.style.top=Math.min(A+14,Me-110)+"px"}function oe(b,E,A){if(b<0){d.style.display="none";return}const X=h[b],J=X.e,I=X.seed===i();d.innerHTML=`<b>${J.name}</b><br>${J.spec}<br><i>${J.d?J.d+" light years from the sun":"home"}</i>`+(I?"<br><i>current system</i>":`<br><i>${wo?"tap again":"click"} to travel</i>`),d.style.display="block",d.style.left=Math.min(E+16,he-260)+"px",d.style.top=Math.min(A+14,Me-90)+"px"}function ie(){ne=Math.min(window.devicePixelRatio||1,2),he=window.innerWidth,Me=window.innerHeight,c.width=he*ne,c.height=Me*ne}const we=b=>b<.5?4*b*b*b:1-Math.pow(-2*b+2,3)/2;function me(b,E,A=we,X){const J={cx:N,cy:D,cz:F,zoom:te},I=performance.now();return new Promise(B=>{P=Q=>{const ae=Math.min(1,(Q-I)/E),j=A(ae);N=J.cx+(b.cx-J.cx)*j,D=J.cy+(b.cy-J.cy)*j,F=J.cz+(b.cz-J.cz)*j,te=Math.exp(Math.log(J.zoom)+(Math.log(b.zoom)-Math.log(J.zoom))*j),X?.(ae),ae>=1&&(P=null,B())}})}const Se=b=>{const E=v[b];return{cx:E.x,cy:E.y,cz:E.z,zoom:Math.max(.5,Math.min(9,3.4/E.r))}},Fe=r.querySelector(".back"),Ye=r.querySelector(".list"),pe=r.querySelector(".lhead"),Ue=r.querySelector(".items");let We=-2,Re=-1,st=-1;Ye.classList.toggle("shut",window.innerWidth<=720),pe.addEventListener("click",()=>Ye.classList.toggle("shut"));function At(){const b=v[_];pe.textContent=`${b.name} · ${b.members.length} ☰`,!(Re===_&&st===i())&&(Re=_,st=i(),We=-2,Ue.innerHTML=[...b.members].sort((E,A)=>h[E].e.d-h[A].e.d).map(E=>{const A=h[E].e,X=Vi[A.cls]||"#fff",J=h[E].seed===i();return`<div data-i="${E}"${J?' class="here"':""}><i style="background:${X};box-shadow:0 0 5px ${X}"></i><span>${A.name}</span><em>${J?"here":A.d?A.d+" ly":""}</em></div>`}).join(""),Ue.scrollTop=0)}Ue.addEventListener("pointermove",b=>{const E=b.target.closest("[data-i]");Be=performance.now(),E&&!q&&b.pointerType!=="touch"&&(K=Number(E.dataset.i),x=-1,d.style.display="none")}),Ue.addEventListener("pointerleave",()=>{K=-1}),Ue.addEventListener("click",b=>{const E=b.target.closest("[data-i]");if(!E||q)return;const A=Number(E.dataset.i);if(Be=performance.now(),R===A&&h[A].seed!==i()){Ni(A);return}K=-1,z(A),window.innerWidth<=720&&(Ye.classList.add("shut"),Ui=A)});const hn=()=>{Fe.style.display=_===0?"none":"block",At()};function Di(b){return b===_||q?Promise.resolve():(_=b,C=0,R=-1,K=-1,x=-1,d.style.display="none",hn(),me(Se(b),1100))}const Ji=b=>{ee&&(P?.(b),C=Math.min(1,C+.045),!fe&&!q&&K<0&&b-Be>2500&&(H+=7e-4),zt(),ce=requestAnimationFrame(Ji))};let ms=0,Pa=!1,La=null,bn=!1;const yn=b=>{if(s.classList.toggle("open",b),clearTimeout(V),Pa=!b,b){ms=performance.now(),ee=!0,q=!1,k=null,K=-1,d.style.display="none",r.classList.add("open"),ie(),cancelAnimationFrame(ce);const E=h[i()];_=E?E.g:0,R=-1,x=-1,C=1,ln.value="",Fi(),hn(),N=E?E.x:0,D=E?E.y:0,F=E?E.z:0,te=E?9:2.5,ce=requestAnimationFrame(Ji),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add("show")));const A=E&&Ee[E.i??i()];Oe.x=A?A.x:he/2,Oe.y=A?A.y:Me/2,Oe.dir=-1,Oe.fade=!1,Oe.col="#9fd0ff",Oe.k=.9,La=me(Se(_),1500,we,X=>{Oe.k=.9*Math.pow(1-X,1.5)})}else r.classList.remove("show"),V=setTimeout(()=>{ee=!1,r.classList.remove("open"),cancelAnimationFrame(ce),k=null},750)};async function Ni(b){q=!0,d.style.display="none";const E=h[b],A=Vi[E.e.cls]||"#ffffff";Oe.dir=1,Oe.fade=!1,Oe.col=A,await me({cx:E.x,cy:E.y,cz:E.z,zoom:14},1300,X=>X*X*(3-2*X),X=>{const J=Ee[b];Oe.x=J?J.x:he/2,Oe.y=J?J.y:Me/2,Oe.k=Math.min(1,Math.max(0,(X-.1)/.75)),k={x:J?J.x:he/2,y:J?J.y:Me/2,col:Vi[E.e.cls]||"#ffffff",a:Math.max(0,(X-.55)/.45)}}),await e(E.seed),k.a=1,Oe.k=1,Oe.fade=!0,yn(!1)}async function gs(){bn=!0;try{yn(!0),q=!0,await La;const b=h[0].g;b!==_&&(_=b,C=0,hn(),await me(Se(b),700)),await Ni(0)}finally{bn=!1}}const fn=new Map;let vi=0,Ui=-1;const xi=()=>{const[b,E]=[...fn.values()];return Math.hypot(b[0]-E[0],b[1]-E[1])};c.addEventListener("pointerdown",b=>{if(Be=performance.now(),!q){if(fn.set(b.pointerId,[b.clientX,b.clientY]),c.setPointerCapture(b.pointerId),fn.size===2){vi=xi(),fe=null,Pe=99;return}fe=[b.clientX,b.clientY],Pe=0,c.classList.add("drag")}}),c.addEventListener("pointermove",b=>{if(Be=performance.now(),fn.has(b.pointerId)&&fn.set(b.pointerId,[b.clientX,b.clientY]),fn.size===2&&vi>0&&!q){const A=xi();te=Math.max(.4,Math.min(14,te*A/vi)),vi=A;return}if(fe){const A=b.clientX-fe[0],X=b.clientY-fe[1];Pe+=Math.abs(A)+Math.abs(X),H+=A*.006,Y=Math.max(-1.45,Math.min(1.45,Y+X*.006)),fe=[b.clientX,b.clientY]}if(q||b.pointerType==="touch")return;K=re(b.clientX,b.clientY),x=K<0?ve(b.clientX,b.clientY):-1;const E=K>=0&&h[K].seed!==i()||x>=0;c.style.cursor=E?"pointer":fe?"grabbing":"grab",x>=0?O(x,b.clientX,b.clientY):oe(K,b.clientX,b.clientY)});const vs=b=>{const E=fn.size;return fn.delete(b.pointerId),E>=2?(vi=0,fe=null,!0):(c.classList.remove("drag"),fe=null,!1)};c.addEventListener("pointercancel",vs),c.addEventListener("pointerup",b=>{if(vs(b)||Pe>(b.pointerType==="touch"?12:6)||q)return;const E=re(b.clientX,b.clientY);if(E>=0){if(b.pointerType==="touch"&&Ui!==E){Ui=E,K=E,R=E,oe(E,b.clientX,b.clientY);return}h[E].seed!==i()&&Ni(E);return}Ui=-1,K=-1,d.style.display="none";const A=ve(b.clientX,b.clientY);A>=0?Di(A):R=-1}),c.addEventListener("wheel",b=>{b.preventDefault(),Be=performance.now(),!q&&(te=Math.max(.4,Math.min(14,te*Math.exp(-b.deltaY*.001))))},{passive:!1});const ln=r.querySelector(".search input"),Ii=r.querySelector(".results");let Cn=[],Oi=0;function Fi(){Ii.style.display="none",Cn=[]}function Da(){Ii.innerHTML=Cn.map((b,E)=>{const A=h[b].e;return`<div data-i="${b}" class="${E===Oi?"on":""}"><b>${A.name}</b><i>${A.spec}${A.d?" · "+A.d+" ly":""} · ${v[h[b].g].name}</i></div>`}).join(""),Ii.style.display=Cn.length?"block":"none"}function y(){const b=ln.value.trim().toLowerCase();if(!b){Fi();return}const E=A=>{const X=A.e.name,J=A.e.spec.toLowerCase();return X.startsWith(b)?0:X.split(/[\s-]/).some(I=>I.startsWith(b))?1:X.includes(b)?2:J.includes(b)?3:9};Cn=h.map((A,X)=>[E(A),A.e.d,X]).filter(A=>A[0]<9).sort((A,X)=>A[0]-X[0]||A[1]-X[1]).slice(0,8).map(A=>A[2]),Oi=0,Da()}async function z(b){Fi(),ln.blur();const E=h[b];q||(R=b,K=-1,d.style.display="none",E.g!==_&&(_=E.g,C=0,hn()),await me({cx:E.x,cy:E.y,cz:E.z,zoom:Math.max(3,Math.min(9,4.4/v[E.g].r*2.2))},1100))}return ln.addEventListener("input",y),ln.addEventListener("focus",y),ln.addEventListener("keydown",b=>{b.stopPropagation(),b.key==="ArrowDown"||b.key==="ArrowUp"?(b.preventDefault(),Cn.length&&(Oi=(Oi+(b.key==="ArrowDown"?1:Cn.length-1))%Cn.length,Da())):b.key==="Enter"?Cn.length&&z(Cn[Oi]):b.key==="Escape"&&(ln.value?(ln.value="",Fi()):ln.blur())}),Ii.addEventListener("pointerdown",b=>{const E=b.target.closest("[data-i]");E&&(b.preventDefault(),z(Number(E.dataset.i)))}),ln.addEventListener("blur",()=>setTimeout(Fi,120)),Fe.addEventListener("click",()=>Di(0)),r.querySelector(".close").addEventListener("click",()=>yn(!1)),s.addEventListener("click",()=>{bn||yn(!ee)}),window.addEventListener("keydown",b=>{b.target&&/input|textarea/i.test(b.target.tagName)||q||document.body.classList.contains("intro")||(b.key==="/"?(b.preventDefault(),ee||yn(!0),ln.focus()):b.key==="m"||b.key==="M"?yn(!ee):b.key==="Escape"&&ee?_!==0?Di(0):yn(!1):b.key==="Backspace"&&ee&&_!==0&&Di(0))}),window.addEventListener("resize",()=>{ee&&ie()}),{setOpen:yn,dive:Ni,isOpen:()=>ee,isCovering:()=>ee&&!Pa&&performance.now()-ms>250}}const H1=`
#gear{width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#gear:hover,#gear.open{opacity:1}
#gear svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .4s}
#gear.open svg{transform:rotate(60deg)}
#panel{position:fixed;top:62px;right:16px;max-height:calc(100dvh - 80px);overflow-y:auto;width:230px;padding:14px 16px;border-radius:6px;background:rgba(4,6,14,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);z-index:6;
  font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;color:#fff;display:none;user-select:none;-webkit-user-select:none}
#panel.open{display:block}
#panel .row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 0;opacity:.9}
#panel .row:hover{opacity:1}
#panel .seed{display:flex;align-items:center;gap:6px;padding:2px 0 6px}
#panel .seed .nm{flex:1;opacity:.9;overflow:hidden;text-overflow:ellipsis}
#panel .seed button{background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:4px;width:22px;height:22px;padding:0;cursor:pointer;font:12px/1 ui-sans-serif,system-ui,sans-serif;opacity:.75}
#panel .seed button:hover{opacity:1;border-color:#fff}
#panel .seed input{width:52px;background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.3);border-radius:4px;color:#fff;text-align:center;font:11px/1 ui-monospace,monospace;padding:4px 0;outline:none}
#panel select{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.3);border-radius:4px;color:#fff;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.08em;padding:4px 6px;outline:none;cursor:pointer;max-width:112px}
#panel select option{background:#070a14;color:#fff}
#panel .row.q{padding-bottom:9px;margin-bottom:2px;border-bottom:1px solid rgba(255,255,255,.12)}
#panel .sep{height:1px;background:rgba(255,255,255,.15);margin:8px 0}
#panel .sw{width:26px;height:12px;border-radius:6px;border:1px solid rgba(255,255,255,.55);position:relative;cursor:pointer;flex:none}
#panel .sw::after{content:"";position:absolute;top:2px;left:2px;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.6;transition:transform .15s,opacity .15s}
#panel .sw.on::after{transform:translateX(14px);opacity:1}
#panel input[type=range]{-webkit-appearance:none;appearance:none;width:90px;height:1px;background:rgba(255,255,255,.5);outline:none;margin:0}
#panel input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:7px;height:7px;border-radius:50%;background:#fff;cursor:pointer}
#panel input[type=range]::-moz-range-thumb{width:7px;height:7px;border:0;border-radius:50%;background:#fff;cursor:pointer}
@media (pointer:coarse){
  #panel .row{padding:10px 0}
  #panel .sw{width:36px;height:18px;border-radius:9px}
  #panel .sw::after{width:10px;height:10px;top:3px;left:3px}
  #panel .sw.on::after{transform:translateX(18px)}
  #panel input[type=range]::-webkit-slider-thumb{width:18px;height:18px}
  #panel input[type=range]::-moz-range-thumb{width:18px;height:18px}
  #panel .seed button{width:30px;height:30px}
  #panel select{padding:7px 8px}
}
#fps{position:fixed;left:16px;bottom:14px;font:11px/1 ui-monospace,monospace;letter-spacing:.08em;color:#fff;opacity:.6;
  background:rgba(4,6,14,.86);padding:6px 9px;border-radius:6px;pointer-events:none;display:none;z-index:6}
`,V1='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function W1(n,{storageKey:e="settings"}={}){const t=e;let i=null;const a=document.createElement("style");a.textContent=H1,document.head.appendChild(a);let s={};try{s=JSON.parse(localStorage.getItem(t))||{}}catch{}const r={},o={},c=()=>{try{localStorage.setItem(t,JSON.stringify(r))}catch{}},l=document.createElement("button");l.id="gear",l.title="settings: sound, quality and effects",l.innerHTML=V1;const d=document.createElement("div");d.id="panel";const h=document.createElement("div");h.id="fps",Ra().append(l),document.body.append(d,h),l.addEventListener("click",()=>{d.classList.toggle("open"),l.classList.toggle("open")});for(const v of n){if(v.type==="seed"){const w=document.createElement("div");w.className="seed",w.innerHTML=`<span class="nm">${v.name}</span><button title="previous">‹</button><input type="number" min="0" value="${v.seed}"><button title="next">›</button><button title="random">↻</button>`;const[_,C,R]=w.querySelectorAll("button"),x=w.querySelector("input");_.addEventListener("click",()=>v.go(Math.max(0,v.seed-1))),C.addEventListener("click",()=>v.go(v.seed+1)),R.addEventListener("click",()=>v.go(1+Math.floor(Math.random()*99999))),x.addEventListener("change",()=>v.go(Math.max(0,Math.floor(Number(x.value))||0))),i={it:v,nm:w.querySelector(".nm"),inp:x},d.append(w);continue}if(v.type==="sep"){d.insertAdjacentHTML("beforeend",'<div class="sep"></div>');continue}const m=s[v.key]??v.value;r[v.key]=m;const f=document.createElement("div");f.className="row",f.innerHTML=`<span>${v.label}</span>`;const M=(w,_)=>{r[v.key]=w,v.apply(w),v.key!=="preset"&&!v.aside&&!_&&o.preset&&r.preset!=="custom"&&(r.preset="custom",o.preset.setUI("custom")),c()};if(v.type==="toggle"){const w=document.createElement("div");w.className="sw"+(m?" on":""),w.addEventListener("click",()=>{w.classList.toggle("on"),M(w.classList.contains("on"))}),f.append(w),o[v.key]={item:v,set:M,setUI:_=>w.classList.toggle("on",!!_)}}else if(v.type==="select"){const w=document.createElement("select");w.innerHTML=v.options.map(([_,C])=>`<option value="${_}">${C}</option>`).join(""),w.value=String(m),w.addEventListener("change",()=>M(isNaN(Number(w.value))?w.value:Number(w.value))),f.append(w),v.key==="preset"&&f.classList.add("q"),o[v.key]={item:v,set:M,setUI:_=>{w.value=String(_)}}}else{const w=document.createElement("input");w.type="range",w.min=v.min,w.max=v.max,w.step=v.step,w.value=m,w.addEventListener("input",()=>M(Number(w.value))),f.append(w),o[v.key]={item:v,set:M,setUI:_=>{w.value=_}}}d.append(f),v.apply(m,!0)}let u=0,p=performance.now(),g=!1;return{set(v,m){const f=o[v];f&&(f.setUI(m),f.set(m,!0))},setSystem(v,m){i&&(i.it.seed=v,i.inp.value=v,i.nm.textContent=m)},showFps(v){g=v,h.style.display=v?"block":"none"},tick(){u++;const v=performance.now();v-p>=500&&(g&&(h.textContent=`${Math.round(u*1e3/(v-p))} fps  ${((v-p)/u).toFixed(1)} ms`),u=0,p=v)}}}const X1=`
#fsBtn{width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#fsBtn:hover{opacity:1}
#fsBtn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#fsBtn .exit{display:none}
#fsBtn.on .enter{display:none}
#fsBtn.on .exit{display:block}
`;function q1(){const n=document.documentElement,e=n.requestFullscreen||n.webkitRequestFullscreen;if(!e)return null;const t=()=>document.fullscreenElement||document.webkitFullscreenElement,i=document.createElement("style");i.textContent=X1,document.head.appendChild(i);const a=document.createElement("button");a.id="fsBtn",a.type="button",a.title="fullscreen (f)",a.setAttribute("aria-label","toggle fullscreen"),a.innerHTML=`
    <svg class="enter" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
    <svg class="exit" viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,Ra().appendChild(a);const s=()=>{t()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):e.call(n)},r=()=>a.classList.toggle("on",!!t());return a.addEventListener("click",s),document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),window.addEventListener("keydown",o=>{o.key!=="f"||o.ctrlKey||o.metaKey||o.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(o.target.tagName)||s()}),{toggle:s}}function Y1(){const n=document.getElementById("boot"),e=n?.querySelector(".bar i"),t=n?.querySelector(".step");let i=!1;const a=o=>{i||!n||n.classList.contains("fail")||(n.classList.add("fail"),t&&(t.textContent=o))},s=(o,c)=>new Promise(l=>{const d=n?.querySelector(".enter");if(!n||!d)return l();const h=d.textContent,u=t?.textContent;a(o),n.classList.add("ask"),d.textContent=c,d.addEventListener("click",()=>{n.classList.remove("fail","ask"),d.textContent=h,d.blur(),t&&(t.textContent=u),l()},{once:!0})}),r=()=>a("Something went wrong while loading. Reload to try again.");return window.addEventListener("error",r),window.addEventListener("unhandledrejection",r),{set(o,c){e&&(e.style.transform=`scaleX(${Math.max(.03,Math.min(1,o))})`),c&&t&&!n.classList.contains("fail")&&(t.textContent=c)},paint:()=>new Promise(o=>requestAnimationFrame(()=>setTimeout(o,0))),fail:a,ask:s,ready(){return i=!0,window.removeEventListener("error",r),window.removeEventListener("unhandledrejection",r),n?new Promise(o=>{setTimeout(()=>{n.classList.add("swap"),setTimeout(()=>{n.classList.add("title"),n.classList.remove("swap");const c=n.querySelector(".enter"),l=()=>{window.removeEventListener("keydown",d),o()},d=h=>{(h.key==="Enter"||h.key===" ")&&!h.target.closest?.("#smBar, #panel, #about")&&(h.preventDefault(),l())};c?.addEventListener("click",l,{once:!0}),window.addEventListener("keydown",d),c?.focus({preventScroll:!0}),c||o()},520)},Math.max(0,1300-performance.now()))}):Promise.resolve()},done(){n&&(n.classList.add("done"),setTimeout(()=>n.remove(),1800))}}}const K1=`
#aboutBtn{height:38px;width:38px;padding:0;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;
  opacity:.9;cursor:pointer;font:500 14px/1 ui-sans-serif,system-ui,sans-serif;transition:opacity .2s}
#aboutBtn:hover,#aboutBtn[aria-expanded="true"]{opacity:1}
#about{position:fixed;top:62px;right:16px;z-index:7;width:min(310px,calc(100vw - 32px));max-height:calc(100dvh - 80px);overflow-y:auto;box-sizing:border-box;padding:16px 18px 16px;border-radius:6px;
  background:rgba(4,6,14,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;
  font:12px/1.55 ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em}
#about[hidden]{display:none}
#about b.t{display:block;font:300 20px/1.1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.4em;text-transform:lowercase}
#about .by{margin:6px 0 12px;opacity:.6;font-size:11px}
#about a{color:#bcd6ff;text-decoration:none}
#about a:hover{text-decoration:underline}
#about p{margin:0 0 12px;opacity:.88}
#about h2{margin:14px 0 6px;font:500 10px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.55}
#about ul{list-style:none;margin:0;padding:0}
#about li{margin:0 0 5px;opacity:.88}
#about li b{font-weight:600;color:#dbe8ff;margin-right:6px}
#about kbd{display:inline-block;min-width:1.5em;padding:1px 5px;border:1px solid rgba(255,255,255,.3);border-radius:4px;font:10px/1.5 ui-monospace,monospace;text-align:center;letter-spacing:0}
#about .small{opacity:.6;font-size:11px}
@media (max-width:440px){#smBar{gap:6px}#smBar button{width:34px}}
`;function j1(){const n=Ra(),e=document.createElement("style");e.textContent=K1,document.head.appendChild(e);const t=window.matchMedia?.("(pointer: coarse)").matches,i=document.createElement("button");i.id="aboutBtn",i.type="button",i.textContent="?",i.title="about and controls",i.setAttribute("aria-label","About and controls"),i.setAttribute("aria-expanded","false"),i.setAttribute("aria-controls","about"),n.append(i);const a=document.createElement("div");a.id="about",a.hidden=!0,a.innerHTML='<b class="t">Starling</b><div class="by">made by <a href="https://github.com/madhuravius" target="_blank" rel="noopener">madhuravius</a> + Claude</div><p>A real-time model of the Solar System and 80 nearby stars to look around in. It is an engine demo, not a game.</p><h2>Getting around</h2><ul>'+(t?"<li><b>Look</b> Drag to orbit, pinch to zoom.</li><li><b>Go</b> Tap a world or its name to fly there.</li><li><b>Buttons</b> 🌍 home · ☉ whole system · 🌌 star map · ⚙ sound, quality and effects.</li><li><b>Star map</b> Tap a cluster to open it. Tap a star, then tap it again to travel.</li><li><b>Time</b> The slider at the bottom runs it from paused to 16×.</li>":"<li><b>Look</b> Drag to orbit, scroll to zoom.</li><li><b>Go</b> Click a world or its name to fly there. <kbd>0</kbd>-<kbd>9</kbd> also pick one.</li><li><b>Whole system</b> <kbd>S</kbd>, or the ☉ button.</li><li><b>Star map</b> <kbd>M</kbd>, or keep zooming out. Click a star to travel; <kbd>/</kbd> searches.</li><li><b>Time</b> <kbd>[</kbd> <kbd>]</kbd> or the slider, from paused to 16×.</li><li><b>Also</b> 🌍 goes home, <kbd>F</kbd> is fullscreen, ⚙ has sound, quality and effects.</li>")+`</ul><h2>What is real</h2><p class="small">The Solar System's planets and 33 of its moons, with real mass ratios and compressed distances. The night sky seen from the Sun. The nearby stars, at their real positions and types. Planets around other stars, and the nebula skies there, are invented.</p><h2>Credits</h2><p class="small">Earth, Moon and Mars surface maps: NASA and USGS imagery, public domain. Rendering: three.js (MIT). Everything else is generated in your browser; nothing is fetched from anywhere else.</p><p class="small">Music: “New Direction” by Kevin MacLeod (<a href="https://incompetech.com" target="_blank" rel="noopener">incompetech.com</a>), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution 4.0</a>. Shortened here so it loops. Turn it off in ⚙.</p>`,document.body.appendChild(a);const s=r=>{r!==!a.hidden&&(a.hidden=!r,i.setAttribute("aria-expanded",String(r)),r&&(document.getElementById("panel")?.classList.remove("open"),document.getElementById("gear")?.classList.remove("open")))};return i.addEventListener("click",r=>{r.stopPropagation(),i.blur(),s(a.hidden)}),document.addEventListener("pointerdown",r=>{!a.hidden&&!r.target.closest?.("#about, #aboutBtn")&&s(!1)},!0),window.addEventListener("keydown",r=>{r.key==="Escape"&&!a.hidden?s(!1):r.key==="?"&&!document.querySelector("#sm.open")&&!/^(INPUT|TEXTAREA|SELECT)$/.test(r.target?.tagName)&&s(a.hidden)}),{set:s,isOpen:()=>!a.hidden}}const Z1=`#net{position:fixed;left:16px;top:3px;z-index:101;display:flex;align-items:center;gap:5px;font:9px/1 ui-monospace,monospace;letter-spacing:.06em;color:#fff;opacity:0;transition:opacity .5s;pointer-events:none}
#net.on{opacity:.55}#net i{width:7px;height:7px;box-sizing:border-box;border:1px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:netspin .9s linear infinite}
@keyframes netspin{to{transform:rotate(360deg)}}`;function J1(n){const e=document.createElement("style");e.textContent=Z1,document.head.appendChild(e);const t=document.createElement("div");t.id="net",t.setAttribute("aria-hidden","true"),t.innerHTML="<i></i><span></span>",document.body.appendChild(t);const i=t.lastChild;let a=0,s=0;n.onProgress((r,o)=>{if(clearTimeout(s),!r){i.textContent="100%",a=0,s=setTimeout(()=>t.classList.remove("on"),400);return}a=Math.max(a,Math.floor(o*100)),i.textContent=a+"%",t.classList.add("on")})}const Q1=`#slow{position:fixed;left:50%;bottom:calc(64px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;box-sizing:border-box;width:max-content;max-width:min(520px,calc(100vw - 32px));
display:flex;gap:14px;align-items:flex-start;padding:12px 14px;border-radius:8px;border:1px solid rgba(255,201,168,.4);background:rgba(4,6,14,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
color:#ffe6d6;font:12px/1.5 ui-sans-serif,system-ui,sans-serif;letter-spacing:.02em}
#slow button{flex:none;border:0;background:none;color:#fff;opacity:.6;font:16px/1 ui-sans-serif,system-ui,sans-serif;padding:2px 4px;cursor:pointer}#slow button:hover,#slow button:focus-visible{opacity:1;outline:none}`;function $1({below:n=12,span:e=4e3,windows:t=2,text:i="This is running very slowly. Starling needs a graphics card: check that hardware acceleration is turned on in the browser’s settings, or choose a lower quality in the settings here."}={}){let a=0,s=0,r=0,o=!1;const c=()=>{o=!0;const l=document.createElement("style");l.textContent=Q1,document.head.appendChild(l);const d=document.createElement("div");d.id="slow",d.setAttribute("role","status");const h=document.createElement("span");h.textContent=i;const u=document.createElement("button");u.type="button",u.textContent="×",u.setAttribute("aria-label","dismiss"),u.addEventListener("click",()=>{d.remove(),l.remove()}),d.append(h,u),document.body.appendChild(d)};return{sample(l,d){if(!o){if(!d){a=0,r=0;return}if(!a){a=l,s=0;return}s++,!(l-a<e)&&(r=s*1e3/(l-a)<n?r+1:0,a=l,s=0,r>=t&&c())}}}}const e_=`
#musicBtn{width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#musicBtn:hover{opacity:1}
#musicBtn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#musicBtn .off,#musicBtn.muted .on{display:none}
#musicBtn.muted .off{display:inline}
#musicBtn.muted{opacity:.5}
#sysBtn{height:38px;padding:0 14px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;opacity:.9;cursor:pointer;z-index:6;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;transition:opacity .2s}
#sysBtn:hover,#sysBtn.on{opacity:1}
`;let Fu=!1;function th(){if(Fu)return;Fu=!0;const n=document.createElement("style");n.textContent=e_,document.head.appendChild(n)}function t_(n){th();const e=document.createElement("button");return e.id="musicBtn",e.type="button",e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',e.setAttribute("aria-label","Music"),Ra().append(e),e.addEventListener("click",()=>{e.blur(),n()}),{set(t){e.classList.toggle("muted",!t),e.title=t?"music on: click to mute":"music off: click to play",e.setAttribute("aria-pressed",String(t))}}}function n_(n,{before:e="smBtn"}={}){th();const t=document.createElement("button");t.id="sysBtn",t.innerHTML="☉<span> system</span>",t.title="whole system (S)";const i=Ra(),a=document.getElementById(e);return a?.parentElement===i?i.insertBefore(t,a):i.append(t),t.addEventListener("click",n),{setOn(s){t.classList.toggle("on",s)}}}const Xt=Y1();Xt.set(.1,"starting up");const nh=gx(),Cl=new U,cs=mx(Cl),uc="Starling needs a graphics card, and this browser is not using one. Turn on hardware acceleration (graphics acceleration) in the browser’s settings, restart it, and reload this page; or try another browser or device.",dc=lx();if(dc.kind==="none")throw Xt.fail(uc),new Error("no WebGL 2");dc.kind==="software"&&await Xt.ask(uc,"try anyway");let zn;try{zn=cx({passes:{beforeBloom:[nh.pass],afterBloom:[cs.pass]},onResize:(n,e)=>cs.setSize(n,e)})}catch(n){throw Xt.fail(uc),n}const{renderer:sn,scene:Ri,camera:lt,controls:dn,composer:i_,bloom:Bu,gtao:fr,smaa:a_}=zn,ih=zn.pixelRatio,$t=dx(lt,dn),$a=new URLSearchParams(location.search),ah=n=>Math.abs(Math.floor(Number(new URLSearchParams(n).get("seed"))||0)),Pl=ah(location.search),hc=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820,s_=Number($a.get("size"))||(hc?1024:2048),r_={gas:$a.get("gas"),gasMod:$a.get("gasmod"),planets:$a.get("planets")};_t.init(sn,{half:hc});const fc=Sx();Ri.add(fc.object);let Xe=null,Ll=Ya[4],zu=4;const Tn={on:!1,amt:0};let sh=.6;const mi={plane:!0,orbits:!0,labels:!0};let Qt=null,rh=!0,oh=!0;const o_=new Ne,er=new U,Eo=new U(0,1,0);function es(){if(!Xe)return;const n=mi.orbits&&!Qt;Xe.ecliptic.visible=mi.plane&&!Qt,Xe.binLines.forEach(e=>{e.visible=n}),mi.labels||Xe.labels.hide()}function l_(n){n.ui.destroy(),n.labels.destroy(),Ri.remove(n.group),n.dispose()}function c_(n){const e=I1({renderer:sn,seed:n,skySize:s_,opts:r_});Ri.add(e.group),Ri.background=e.background,zn.setSolids(e.planets.object),lt.far=Math.max(4e4,e.outer*8),lt.updateProjectionMatrix(),dn.maxDistance=e.outer*3.3;const{planets:t,targets:i,textures:a}=e;return e.labels=px(e.names,s=>e.ui.select(s)),e.ui=B1({names:e.names,speedIndex:zu,onSelect:s=>{$t.follow(i[s]);const r=t.planets[s-1],o=r?.moons||[];e.ui.setSub(o.length?[r.spec.name,...o.map(c=>c.spec.name)]:[],c=>{const l=o[c-1];$t.follow(l?l.target??={pos:l.pos,dist:Math.max(l.spec.radius*6,7),r:l.spec.radius}:i[s]),Tn.on=!1,$t.cancelFlight()}),_t.hurry(a.per[s]||[]),Tn.on=!1,$t.cancelFlight()},onSpeed:(s,r)=>{Ll=s,zu=r}}),navigator.connection?.saveData||_t.prefetch(_t.detail(a.all.map(([s])=>s)),Mn.DETAIL),e}function lh(){const n=Qt.body,e=Xe.sun.object.position,t=$t.focus,i=e.clone().sub(n.pos).setY(0),a=lt.aspect<1;if(Xe.system.home<0){const c=new U(0,0,1).applyAxisAngle(Eo,.6+.1*Math.sin(Qt.t*.07)).setY(.25).normalize(),l=new U().crossVectors(c,Eo).normalize();t.pos.copy(l).multiplyScalar(n.dist*(a?.1:.45)),dn.target.copy(t.pos),lt.position.copy(c).multiplyScalar(n.dist*(a?1.6:1.25));return}i.normalize();const s=i.clone().negate().applyAxisAngle(Eo,(a?-.3:-.5)+.1*Math.sin(Qt.t*.07)).setY(.3).normalize(),r=n.dist*(a?.95:.62),o=i.clone().addScaledVector(s,-i.dot(s)).normalize();t.pos.copy(n.pos).addScaledVector(o,r*(a?.09:.2)),dn.target.copy(t.pos),lt.position.copy(n.pos).addScaledVector(s,r)}function pc(n,e){Xe&&l_(Xe),Xe=c_(n);const t=Xe.system.home+1,i=Xe.targets[t];e?(dn.target.set(0,0,0),lt.position.set(Xe.outer*.5,Xe.outer*1.3,Xe.outer*2.9),Xe.ui.select(t),$t.approach=4):(Xe.ui.select(t),Qt={body:i,t:0},$t.follow({pos:new U,dist:i.dist},0),dn.enabled=!1,lh()),es(),Ca?.setSystem(n,Xe.system.name),$a.has("debug")&&(window.__app={scene:Ri,world:Xe,camera:lt,controls:dn,composer:i_,renderer:sn,starmap:ji,guides:zn.overlay,stage:zn,rig:$t,frame:Er})}let To=!1,pa=null;async function Dl(n){if(To||Xe&&n===Xe.seed)return;To=!0;const e=new URL(location.href);e.searchParams.set("seed",n),history.pushState({seed:n},"",e),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),pc(n,!0),await _t.need(Xe.textures.critical,null,6e3),await new Promise(t=>{pa={n:2,r:t}}),To=!1}window.addEventListener("popstate",()=>{const n=ah(location.search);Xe&&n!==Xe.seed&&pc(n,!0)});hx(sn.domElement,lt,()=>Xe?.targets,n=>{Xe.ui.selected()!==n&&Xe.ui.select(n)});const ji=G1({getCurrentSeed:()=>Xe?.seed,onGo:async n=>{await Dl(n)},onHome:async()=>{Xe.seed!==0?await Dl(0):Xe.ui.select(Xe.system.home+1)}});{let n=0,e=0;sn.domElement.addEventListener("wheel",t=>{const i=lt.position.distanceTo(dn.target)>=dn.maxDistance*.97,a=performance.now();a-e>700&&(n=0),e=a,i&&t.deltaY>0?(n+=t.deltaY,n>400&&!ji.isOpen()&&(n=0,ji.setOpen(!0))):n=0},{passive:!0})}function ch(){if(!Xe||ji.isOpen())return;const n=Xe.outer*1.15,e=Math.min(lt.fov,2*Math.atan(Math.tan(St.degToRad(lt.fov)/2)*lt.aspect)*180/Math.PI)/2,t=Math.min(n/Math.sin(St.degToRad(e))*1.05,dn.maxDistance*.95);Xe.ui.select(-1,!1),Tn.on=!0,$t.flyTo({target:new U,dir:new U(1,1,1),dist:t})}["pointerdown","wheel"].forEach(n=>sn.domElement.addEventListener(n,()=>$t.cancelFlight(),{passive:!0}));const u_=n_(ch);window.addEventListener("keydown",n=>{!Xe||Qt||ji.isOpen()||/^(INPUT|TEXTAREA|SELECT)$/.test(n.target?.tagName)||((n.key==="s"||n.key==="S")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&ch(),n.key==="["?Xe.ui.setSpeed(Xe.ui.speedIndex()-1):n.key==="]"?Xe.ui.setSpeed(Xe.ui.speedIndex()+1):/^[0-9]$/.test(n.key)&&Number(n.key)<Xe.names.length&&Xe.ui.select(Number(n.key)))});const ku=[{steps:0,scale:.5},{steps:16,scale:.34},{steps:24,scale:.5},{steps:32,scale:.5},{steps:48,scale:.75}];let uh=3;q1();const Nl=yx("audio/new-direction.mp3");let Ul=!0;const d_=t_(()=>Ca.set("music",!Ul)),tr={low:{scale:1,maxPx:13e5,msaa:0,aa:!1,aniso:2,ao:!1,aoQ:8,bloomOn:!0,bloomAmt:.4,dust:!1,grade:!1,gas:1,fine:!1,dof:!1},medium:{scale:Math.min(window.devicePixelRatio,1.25),maxPx:23e5,msaa:2,aa:!0,aniso:4,ao:!0,aoQ:8,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0,gas:2,fine:!1,dof:!0},high:{scale:ih,maxPx:41e5,msaa:4,aa:!0,aniso:8,ao:!0,aoQ:16,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0,gas:3,fine:!0,dof:!0},ultra:{scale:2,maxPx:0,msaa:8,aa:!0,aniso:16,ao:!0,aoQ:32,bloomOn:!0,bloomAmt:.55,dust:!0,grade:!0,gas:4,fine:!0,dof:!0}},Ao=dc.kind==="software"?"low":hc?"medium":"high";let pr=60,mr=15,dh=!1,hh=null;const Ca=W1([{key:"music",label:"music",type:"toggle",value:!0,aside:!0,apply:n=>{Ul=!!n,Nl.setOn(n),d_.set(Ul)}},{key:"volume",label:"volume",type:"slider",min:0,max:1,step:.05,value:.5,aside:!0,apply:n=>Nl.setVolume(n)},{type:"sep"},{key:"preset",label:"quality",type:"select",value:Ao,options:[["low","low"],["medium","medium"],["high","high"],["ultra","ultra"],["custom","custom"]],apply:(n,e)=>{if(!(e||!tr[n]))for(const[t,i]of Object.entries(tr[n]))Ca.set(t,i)}},{key:"bg",label:"background",type:"slider",min:.1,max:1,step:.05,value:.6,apply:n=>{sh=n}},{key:"bloomOn",label:"bloom",type:"toggle",value:!0,apply:n=>{Bu.enabled=n}},{key:"bloomAmt",label:"bloom amount",type:"slider",min:.1,max:1.2,step:.05,value:.5,apply:n=>{Bu.strength=n}},{type:"seed",seed:Pl,name:"",go:n=>Dl(n)},{type:"sep"},{key:"scale",label:"render scale",type:"slider",min:.5,max:2,step:.25,value:ih,apply:n=>zn.setScale(n)},{key:"maxPx",label:"resolution limit",type:"select",value:41e5,options:[[13e5,"900p"],[23e5,"1080p"],[41e5,"1440p"],[89e5,"4k"],[0,"none"]],apply:n=>zn.setPixelBudget(Number(n))},{key:"fpsCap",label:"frame rate limit",type:"select",value:60,aside:!0,options:[[30,"30"],[60,"60"],[120,"120"],[0,"none"]],apply:n=>{pr=Number(n)}},{key:"fpsBg",label:"in the background",type:"select",value:15,aside:!0,options:[[5,"5"],[10,"10"],[15,"15"],[30,"30"],[0,"same"]],apply:n=>{mr=Number(n)}},{key:"ao",label:"ambient occlusion",type:"toggle",value:!0,apply:n=>{oh=n}},{key:"aoAmt",label:"occlusion amount",type:"slider",min:.2,max:1,step:.05,value:1,apply:n=>{fr.blendIntensity=n}},{key:"msaa",label:"antialiasing (msaa)",type:"select",value:4,options:[[0,"off"],[2,"2×"],[4,"4×"],[8,"8×"]],apply:n=>zn.setMsaa(n)},{key:"aa",label:"smooth edges (smaa)",type:"toggle",value:!0,apply:n=>{a_.enabled=n}},{key:"aniso",label:"anisotropic filter",type:"select",value:8,options:[[1,"off"],[2,"2×"],[4,"4×"],[8,"8×"],[16,"16×"]],apply:n=>_t.setAnisotropy(Math.min(n,sn.capabilities.getMaxAnisotropy()))},{key:"aoQ",label:"occlusion quality",type:"select",value:16,options:[[8,"low"],[16,"medium"],[24,"high"],[32,"ultra"]],apply:n=>{fr.updateGtaoMaterial({samples:n}),fr.updatePdMaterial({samples:n})}},{key:"flare",label:"lens flare",type:"toggle",value:!0,apply:n=>{cs.pass.uniforms.uFlare.value=n?1:0}},{key:"grade",label:"lens grade",type:"toggle",value:!0,apply:n=>{cs.pass.uniforms.uGrade.value=n?1:0}},{key:"dof",label:"depth of field",type:"toggle",value:!0,apply:n=>{rh=n}},{key:"fine",label:"close-up detail maps",type:"toggle",value:!0,apply:n=>_t.setFine(n)},{key:"gas",label:"gas clouds",type:"select",value:3,options:[[0,"off"],[1,"low"],[2,"medium"],[3,"high"],[4,"ultra"]],apply:n=>{uh=Number(n)}},{key:"dust",label:"space dust",type:"toggle",value:!0,apply:n=>{fc.object.visible=n}},{type:"sep"},{key:"plane",label:"ecliptic plane",type:"toggle",value:!0,apply:n=>{mi.plane=n,es()}},{key:"orbits",label:"orbit lines",type:"toggle",value:!0,apply:n=>{mi.orbits=n,es()}},{key:"labels",label:"labels",type:"toggle",value:!0,apply:n=>{mi.labels=n,es()}},{type:"sep"},{key:"fps",label:"frame rate",type:"toggle",value:!1,apply:n=>{dh=n,hh?.showFps(n)}}].map(n=>n.key in tr[Ao]?{...n,value:tr[Ao][n.key]}:n),{storageKey:"starling.settings"});hh=Ca;Ca.showFps(dh);j1();J1(_t);const ts=new vd;ts.connect(document);let Ro=0;const h_=$1();function f_(n){const e=mr>0&&!document.hasFocus()?pr>0?Math.min(pr,mr):mr:pr;if(e>0){const t=1e3/e,i=n-Ro;if(i<t-1)return;Ro=i>2*t?n:Ro+t}Er(n),h_.sample(n,!Qt&&!!Xe&&document.hasFocus()&&!document.hidden&&(e===0||e>=30))}function Er(n){ts.update(n),dn.update();const e=Math.min(ts.getDelta(),.25),t=ts.getElapsed();_t.tick(e),Tn.amt+=((Tn.on?1:0)-Tn.amt)*(1-Math.exp(-e*3)),u_.setOn(Tn.on),Ri.backgroundIntensity=sh*(1-.5*Tn.amt);const i=Xe;if(!i)return;i.update(e,t,Ll,lt),Cl.copy(i.sun.object.position),Qt&&(Qt.t+=e,lh()),$t.update(e),i.view(lt);const a=$t.focus,s=lt.position.distanceTo(dn.target);i.ecliptic.material.uniforms.uFade.value=Math.max(St.smoothstep(s,i.outer*.3,i.outer*.9),Tn.amt),i.styleGuides(e,lt,{selected:i.ui.selected()-1,overview:Tn.amt,show:mi.orbits&&!Qt}),mi.labels&&i.labels.update(lt,i.targets),fc.update(lt,s,sn.getPixelRatio());const r=i.system.star.radius/Math.max(lt.position.distanceTo(Cl),1);cs.update(lt,t,e,i.occluders,St.lerp(.2,1,St.smoothstep(r,.003,.025))*(1-.6*Tn.amt)*(Qt?.25:1));{const o=sn.getDrawingBufferSize(o_).y/Math.tan(St.degToRad(lt.fov)/2),c=performance.now();for(const l of i.bodies){const d=lt.position.distanceTo(l.pos);l.r*o>200*d&&_t.refine(l.uniforms,l.r*o/Math.max(d,l.r),c)}}i.gas&&(pa||!ji.isCovering())&&i.gas.update(e,t,Ll,ku[uh]||ku[0],i.clip,sn,lt);{for(const l of i.bodies)l.app=l.r/Math.max(lt.position.distanceTo(l.pos),l.r);const o=i.bodies.length>ls?i.bodies.slice().sort((l,d)=>d.app-l.app):i.bodies;cr.uOccN.value=Math.min(o.length,ls);for(let l=0;l<cr.uOccN.value;l++)er.copy(o[l].pos).applyMatrix4(lt.matrixWorldInverse),cr.uOcc.value[l].set(er.x,er.y,er.z,o[l].r);const c=rh&&a&&!Qt&&!Tn.on&&$t.approach<=0&&lt.position.distanceTo(a.pos)<a.dist*3;nh.update(lt,e,i.bodies,a?a.pos:null,c)}fr.enabled=oh&&i.touching(12),pa?(zn.render(!1),--pa.n<=0&&(pa.r(),pa=null)):ji.isCovering()||zn.render(mi.orbits&&!Qt),Ca.tick()}(async()=>{Xt.set(.2,"fetching surface maps"),await Xt.paint(),await _t.ready();{const e=El(Tl(Pl)).critical,t=_t.detail(e.map(([s])=>s));let i=0;const a=()=>Xt.set(.2+.3*++i/(e.length+t.length));await Promise.all([_t.need(e,a),...t.map(s=>_t.prefetch([s],Mn.NOW).then(a))])}if(Xt.set(.55,"painting the sky"),await Xt.paint(),pc(Pl,!1),Xt.set(.75,"compiling shaders"),await Xt.paint(),sn.extensions.has("KHR_parallel_shader_compile"))try{await sn.compileAsync(Ri,lt)}catch{}else sn.compile(Ri,lt);if(Xt.set(.9,"warming up"),await Xt.paint(),Er(performance.now()),Er(performance.now()),Xt.set(1,"ready"),await Xt.paint(),ts.reset(),sn.setAnimationLoop(f_),!navigator.connection?.saveData){const e=new Set(Xe.textures.all.map(([i])=>i)),t=[...El(Tl(0)).all.map(([i])=>i),...Px.map(i=>i.file)].filter(i=>!e.has(i));setTimeout(()=>_t.prefetch(t),1500)}await Xt.ready();const n=Qt.body;Qt=null,document.body.classList.remove("intro"),Nl.start(),dn.enabled=!0,es(),Xe.ui.select(Xe.system.home+1),$t.approach=3.2;{const e=lt.position.clone().sub(dn.target),t=Math.atan2(e.x,e.z),i=Math.atan2(-n.pos.x,-n.pos.z),a=o=>Math.atan2(Math.sin(o),Math.cos(o)),s=a(i+.75-t),r=a(i-.75-t);$t.swingBy(Math.abs(s)<Math.abs(r)?s:r,3.2)}["pointerdown","wheel"].forEach(e=>sn.domElement.addEventListener(e,()=>$t.cancelSwing(),{once:!0,passive:!0})),Xt.done()})();
