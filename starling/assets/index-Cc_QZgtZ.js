(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const nl="187",us={ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cd=0,Ol=1,ud=2,Ba=1,dd=2,Cs=3,Gi=0,fn=1,yn=2,xn=0,ds=1,Pn=2,Fl=3,Bl=4,eu=5,Jn=100,hd=101,fd=102,pd=103,md=104,Ps=200,gd=201,vd=202,xd=203,tu=204,nu=205,eo=206,_d=207,to=208,Md=209,Sd=210,bd=211,yd=212,Ed=213,wd=214,no=0,io=1,so=2,ks=3,ao=4,ro=5,oo=6,lo=7,iu=0,Td=1,Ad=2,mi=0,il=1,sl=2,al=3,rl=4,ol=5,ll=6,cl=7,su=300,fs=301,Hs=302,hr=303,fr=304,Ti=1e3,hi=1001,co=1002,zt=1003,Rd=1004,ta=1005,_n=1006,pr=1007,fi=1008,En=1009,au=1010,ru=1011,Gs=1012,ul=1013,ei=1014,$n=1015,Vt=1016,dl=1017,hl=1018,Vi=1020,ou=35902,lu=35899,cu=1021,uu=1022,Gn=1023,Ai=1026,pi=1027,du=1028,fl=1029,Wi=1030,pl=1031,ml=1033,za=33776,ka=33777,Ha=33778,Ga=33779,uo=35840,ho=35841,fo=35842,po=35843,mo=36196,go=37492,vo=37496,xo=37488,_o=37489,Ya=37490,Mo=37491,So=37808,bo=37809,yo=37810,Eo=37811,wo=37812,To=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Lo=37818,Do=37819,No=37820,Io=37821,Uo=36492,Oo=36494,Fo=36495,Bo=36283,zo=36284,Ka=36285,ko=36286,Cd=3200,Ho=0,Pd=1,ui="",Rn="srgb",Za="srgb-linear",ja="linear",bt="srgb",mr=7680,Ld=519,Dd=512,Nd=513,Id=514,hu=515,Ud=516,Od=517,fu=518,pu=519,Fd=35044,zl="300 es",Vn=2e3,Vs=2001;function Bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){const i=Ws("canvas");return i.style.display="block",i}const kl={};function Hl(...i){const e="THREE."+i.shift();console.log(e,...i)}function mu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=mu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Va(...i){const e=i.join(" ");e in kl||(kl[e]=!0,Ye(...i))}function kd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Hd={[no]:no,[so]:oo,[ao]:ao,[ks]:ro,[io]:io,[oo]:so,[lo]:lo,[ro]:ks};class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Is=Math.PI/180,Xs=180/Math.PI;function xs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function gl(i,e){return(i%e+e)%e}function Gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vd(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function Wd(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function Xd(i,e=1){return e-Math.abs(gl(i,e*2)-e)}function qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zd(i,e){return i+Math.random()*(e-i)}function jd(i){return i*(.5-Math.random())}function Jd(i){i!==void 0&&(Gl=i);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qd(i){return i*Is}function $d(i){return i*Xs}function eh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function th(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nh(i,e,t,n,s){const a=Math.cos,r=Math.sin,o=a(t/2),u=r(t/2),c=a((e+n)/2),l=r((e+n)/2),p=a((e-n)/2),d=r((e-n)/2),h=a((n-e)/2),v=r((n-e)/2);switch(s){case"XYX":i.set(o*l,u*p,u*d,o*c);break;case"YZY":i.set(u*d,o*l,u*p,o*c);break;case"ZXZ":i.set(u*p,u*d,o*l,o*c);break;case"XZX":i.set(o*l,u*v,u*h,o*c);break;case"YXY":i.set(u*h,o*l,u*v,o*c);break;case"ZYZ":i.set(u*v,u*h,o*l,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(i,e){if(e.constructor===Float32Array)return i;const t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xu(i,e){if(e.constructor===Float32Array)return i;const t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const hn={DEG2RAD:Is,RAD2DEG:Xs,generateUUID:xs,clamp:at,euclideanModulo:gl,mapLinear:Gd,inverseLerp:Vd,lerp:Us,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:Yd,randInt:Kd,randFloat:Zd,randFloatSpread:jd,seededRandom:Jd,degToRad:Qd,radToDeg:$d,isPowerOfTwo:eh,ceilPowerOfTwo:th,floorPowerOfTwo:gu,setQuaternionFromProperEuler:nh,normalize:xu,denormalize:vu},Ll=class Ll{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ll.prototype.isVector2=!0;let Le=Ll;class ti{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let u=n[s+0],c=n[s+1],l=n[s+2],p=n[s+3],d=a[r+0],h=a[r+1],v=a[r+2],x=a[r+3];if(p!==x||u!==d||c!==h||l!==v){let m=u*d+c*h+l*v+p*x;m<0&&(d=-d,h=-h,v=-v,x=-x,m=-m);let f=1-o;if(m<.9995){const M=Math.acos(m),A=Math.sin(M);f=Math.sin(f*M)/A,o=Math.sin(o*M)/A,u=u*f+d*o,c=c*f+h*o,l=l*f+v*o,p=p*f+x*o}else{u=u*f+d*o,c=c*f+h*o,l=l*f+v*o,p=p*f+x*o;const M=1/Math.sqrt(u*u+c*c+l*l+p*p);u*=M,c*=M,l*=M,p*=M}}e[t]=u,e[t+1]=c,e[t+2]=l,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],u=n[s+1],c=n[s+2],l=n[s+3],p=a[r],d=a[r+1],h=a[r+2],v=a[r+3];return e[t]=o*v+l*p+u*h-c*d,e[t+1]=u*v+l*d+c*p-o*h,e[t+2]=c*v+l*h+o*d-u*p,e[t+3]=l*v-o*p-u*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,u=Math.sin,c=o(n/2),l=o(s/2),p=o(a/2),d=u(n/2),h=u(s/2),v=u(a/2);switch(r){case"XYZ":this._x=d*l*p+c*h*v,this._y=c*h*p-d*l*v,this._z=c*l*v+d*h*p,this._w=c*l*p-d*h*v;break;case"YXZ":this._x=d*l*p+c*h*v,this._y=c*h*p-d*l*v,this._z=c*l*v-d*h*p,this._w=c*l*p+d*h*v;break;case"ZXY":this._x=d*l*p-c*h*v,this._y=c*h*p+d*l*v,this._z=c*l*v+d*h*p,this._w=c*l*p-d*h*v;break;case"ZYX":this._x=d*l*p-c*h*v,this._y=c*h*p+d*l*v,this._z=c*l*v-d*h*p,this._w=c*l*p+d*h*v;break;case"YZX":this._x=d*l*p+c*h*v,this._y=c*h*p+d*l*v,this._z=c*l*v-d*h*p,this._w=c*l*p-d*h*v;break;case"XZY":this._x=d*l*p-c*h*v,this._y=c*h*p-d*l*v,this._z=c*l*v+d*h*p,this._w=c*l*p+d*h*v;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],u=t[9],c=t[2],l=t[6],p=t[10],d=n+o+p;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-u)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(n>o&&n>p){const h=2*Math.sqrt(1+n-o-p);this._w=(l-u)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>p){const h=2*Math.sqrt(1+o-n-p);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(u+l)/h}else{const h=2*Math.sqrt(1+p-n-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(u+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,u=t._y,c=t._z,l=t._w;return this._x=n*l+r*o+s*c-a*u,this._y=s*l+r*u+a*o-n*c,this._z=a*l+r*c+n*u-s*o,this._w=r*l-n*o-s*u-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let u=1-t;if(o<.9995){const c=Math.acos(o),l=Math.sin(c);u=Math.sin(u*c)/l,t=Math.sin(t*c)/l,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+r*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+a*t,this._w=this._w*u+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dl=class Dl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,u=e.w,c=2*(r*s-o*n),l=2*(o*t-a*s),p=2*(a*n-r*t);return this.x=t+u*c+r*p-o*l,this.y=n+u*l+o*c-a*p,this.z=s+u*p+a*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,u=t.z;return this.x=s*u-a*o,this.y=a*r-n*u,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gr.copy(this).projectOnVector(e),this.sub(gr)}reflect(e){return this.sub(gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dl.prototype.isVector3=!0;let D=Dl;const gr=new D,Vl=new ti,Nl=class Nl{constructor(e,t,n,s,a,r,o,u,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,u,c)}set(e,t,n,s,a,r,o,u,c){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=a,l[5]=u,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],u=n[6],c=n[1],l=n[4],p=n[7],d=n[2],h=n[5],v=n[8],x=s[0],m=s[3],f=s[6],M=s[1],A=s[4],y=s[7],E=s[2],w=s[5],g=s[8];return a[0]=r*x+o*M+u*E,a[3]=r*m+o*A+u*w,a[6]=r*f+o*y+u*g,a[1]=c*x+l*M+p*E,a[4]=c*m+l*A+p*w,a[7]=c*f+l*y+p*g,a[2]=d*x+h*M+v*E,a[5]=d*m+h*A+v*w,a[8]=d*f+h*y+v*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],u=e[6],c=e[7],l=e[8];return t*r*l-t*o*c-n*a*l+n*o*u+s*a*c-s*r*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],u=e[6],c=e[7],l=e[8],p=l*r-o*c,d=o*u-l*a,h=c*a-r*u,v=t*p+n*d+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=p*x,e[1]=(s*c-l*n)*x,e[2]=(o*n-s*r)*x,e[3]=d*x,e[4]=(l*t-s*u)*x,e[5]=(s*a-o*t)*x,e[6]=h*x,e[7]=(n*u-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const u=Math.cos(a),c=Math.sin(a);return this.set(n*u,n*c,-n*(u*r+c*o)+r+e,-s*c,s*u,-s*(-c*r+u*o)+o+t,0,0,1),this}scale(e,t){return Va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vr.makeScale(e,t)),this}rotate(e){return Va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vr.makeRotation(-e)),this}translate(e,t){return Va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nl.prototype.isMatrix3=!0;let Je=Nl;const vr=new Je,Wl=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ih(){const i={enabled:!0,workingColorSpace:Za,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===bt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Za]:{primaries:e,whitePoint:n,transfer:ja,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const ct=ih();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class sh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=Ws("canvas")),Ki.width=e.width,Ki.height=e.height;const s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=gi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ah=0;class xl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(xr(s[r].image)):a.push(xr(s[r]))}else a=xr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function xr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let rh=0;const _r=new D;class sn extends Ci{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,n=hi,s=hi,a=_n,r=fi,o=Gn,u=En,c=sn.DEFAULT_ANISOTROPY,l=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=xs(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=su;sn.DEFAULT_ANISOTROPY=1;const Il=class Il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const u=e.elements,c=u[0],l=u[4],p=u[8],d=u[1],h=u[5],v=u[9],x=u[2],m=u[6],f=u[10];if(Math.abs(l-d)<.01&&Math.abs(p-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(p+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,y=(h+1)/2,E=(f+1)/2,w=(l+d)/4,g=(p+x)/4,b=(v+m)/4;return A>y&&A>E?A<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(A),s=w/n,a=g/n):y>E?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=w/s,a=b/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=b/a),this.set(n,s,a,t),this}let M=Math.sqrt((m-v)*(m-v)+(p-x)*(p-x)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(p-x)/M,this.z=(d-l)/M,this.w=Math.acos((c+h+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;let At=Il;class oh extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new sn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends oh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class _u extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lh extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nr=class nr{constructor(e,t,n,s,a,r,o,u,c,l,p,d,h,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,u,c,l,p,d,h,v,x,m)}set(e,t,n,s,a,r,o,u,c,l,p,d,h,v,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=u,f[2]=c,f[6]=l,f[10]=p,f[14]=d,f[3]=h,f[7]=v,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),a=1/Zi.setFromMatrixColumn(e,1).length(),r=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),u=Math.cos(s),c=Math.sin(s),l=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){const d=r*l,h=r*p,v=o*l,x=o*p;t[0]=u*l,t[4]=-u*p,t[8]=c,t[1]=h+v*c,t[5]=d-x*c,t[9]=-o*u,t[2]=x-d*c,t[6]=v+h*c,t[10]=r*u}else if(e.order==="YXZ"){const d=u*l,h=u*p,v=c*l,x=c*p;t[0]=d+x*o,t[4]=v*o-h,t[8]=r*c,t[1]=r*p,t[5]=r*l,t[9]=-o,t[2]=h*o-v,t[6]=x+d*o,t[10]=r*u}else if(e.order==="ZXY"){const d=u*l,h=u*p,v=c*l,x=c*p;t[0]=d-x*o,t[4]=-r*p,t[8]=v+h*o,t[1]=h+v*o,t[5]=r*l,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*u}else if(e.order==="ZYX"){const d=r*l,h=r*p,v=o*l,x=o*p;t[0]=u*l,t[4]=v*c-h,t[8]=d*c+x,t[1]=u*p,t[5]=x*c+d,t[9]=h*c-v,t[2]=-c,t[6]=o*u,t[10]=r*u}else if(e.order==="YZX"){const d=r*u,h=r*c,v=o*u,x=o*c;t[0]=u*l,t[4]=x-d*p,t[8]=v*p+h,t[1]=p,t[5]=r*l,t[9]=-o*l,t[2]=-c*l,t[6]=h*p+v,t[10]=d-x*p}else if(e.order==="XZY"){const d=r*u,h=r*c,v=o*u,x=o*c;t[0]=u*l,t[4]=-p,t[8]=c*l,t[1]=d*p+x,t[5]=r*l,t[9]=h*p-v,t[2]=v*p-h,t[6]=o*l,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,uh)}lookAt(e,t,n){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),xi.crossVectors(n,Tn),xi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),xi.crossVectors(n,Tn)),xi.normalize(),na.crossVectors(Tn,xi),s[0]=xi.x,s[4]=na.x,s[8]=Tn.x,s[1]=xi.y,s[5]=na.y,s[9]=Tn.y,s[2]=xi.z,s[6]=na.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],u=n[8],c=n[12],l=n[1],p=n[5],d=n[9],h=n[13],v=n[2],x=n[6],m=n[10],f=n[14],M=n[3],A=n[7],y=n[11],E=n[15],w=s[0],g=s[4],b=s[8],P=s[12],R=s[1],N=s[5],U=s[9],G=s[13],L=s[2],F=s[6],q=s[10],z=s[14],se=s[3],H=s[7],Z=s[11],ee=s[15];return a[0]=r*w+o*R+u*L+c*se,a[4]=r*g+o*N+u*F+c*H,a[8]=r*b+o*U+u*q+c*Z,a[12]=r*P+o*G+u*z+c*ee,a[1]=l*w+p*R+d*L+h*se,a[5]=l*g+p*N+d*F+h*H,a[9]=l*b+p*U+d*q+h*Z,a[13]=l*P+p*G+d*z+h*ee,a[2]=v*w+x*R+m*L+f*se,a[6]=v*g+x*N+m*F+f*H,a[10]=v*b+x*U+m*q+f*Z,a[14]=v*P+x*G+m*z+f*ee,a[3]=M*w+A*R+y*L+E*se,a[7]=M*g+A*N+y*F+E*H,a[11]=M*b+A*U+y*q+E*Z,a[15]=M*P+A*G+y*z+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],u=e[9],c=e[13],l=e[2],p=e[6],d=e[10],h=e[14],v=e[3],x=e[7],m=e[11],f=e[15],M=u*h-c*d,A=o*h-c*p,y=o*d-u*p,E=r*h-c*l,w=r*d-u*l,g=r*p-o*l;return t*(x*M-m*A+f*y)-n*(v*M-m*E+f*w)+s*(v*A-x*E+f*g)-a*(v*y-x*w+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],u=e[2],c=e[6],l=e[10];return t*(r*l-o*c)-n*(a*l-o*u)+s*(a*c-r*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],u=e[6],c=e[7],l=e[8],p=e[9],d=e[10],h=e[11],v=e[12],x=e[13],m=e[14],f=e[15],M=t*o-n*r,A=t*u-s*r,y=t*c-a*r,E=n*u-s*o,w=n*c-a*o,g=s*c-a*u,b=l*x-p*v,P=l*m-d*v,R=l*f-h*v,N=p*m-d*x,U=p*f-h*x,G=d*f-h*m,L=M*G-A*U+y*N+E*R-w*P+g*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return e[0]=(o*G-u*U+c*N)*F,e[1]=(s*U-n*G-a*N)*F,e[2]=(x*g-m*w+f*E)*F,e[3]=(d*w-p*g-h*E)*F,e[4]=(u*R-r*G-c*P)*F,e[5]=(t*G-s*R+a*P)*F,e[6]=(m*y-v*g-f*A)*F,e[7]=(l*g-d*y+h*A)*F,e[8]=(r*U-o*R+c*b)*F,e[9]=(n*R-t*U-a*b)*F,e[10]=(v*w-x*y+f*M)*F,e[11]=(p*y-l*w-h*M)*F,e[12]=(o*P-r*N-u*b)*F,e[13]=(t*N-n*P+s*b)*F,e[14]=(x*A-v*E-m*M)*F,e[15]=(l*E-p*A+d*M)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,u=e.z,c=a*r,l=a*o;return this.set(c*r+n,c*o-s*u,c*u+s*o,0,c*o+s*u,l*o+n,l*u-s*r,0,c*u-s*o,l*u+s*r,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,u=t._w,c=a+a,l=r+r,p=o+o,d=a*c,h=a*l,v=a*p,x=r*l,m=r*p,f=o*p,M=u*c,A=u*l,y=u*p,E=n.x,w=n.y,g=n.z;return s[0]=(1-(x+f))*E,s[1]=(h+y)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(h-y)*w,s[5]=(1-(d+f))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(v+A)*g,s[9]=(m-M)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),u=Zi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Bn.copy(this);const c=1/r,l=1/o,p=1/u;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=l,Bn.elements[5]*=l,Bn.elements[6]*=l,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,t.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=u,this}makePerspective(e,t,n,s,a,r,o=Vn,u=!1){const c=this.elements,l=2*a/(t-e),p=2*a/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let v,x;if(u)v=a/(r-a),x=r*a/(r-a);else if(o===Vn)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Vs)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Vn,u=!1){const c=this.elements,l=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let v,x;if(u)v=1/(r-a),x=r/(r-a);else if(o===Vn)v=-2/(r-a),x=-(r+a)/(r-a);else if(o===Vs)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nr.prototype.isMatrix4=!0;let yt=nr;const Zi=new D,Bn=new yt,ch=new D(0,0,0),uh=new D(1,1,1),xi=new D,na=new D,Tn=new D,ql=new yt,Yl=new ti;class Ri{constructor(e=0,t=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],u=s[1],c=s[5],l=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-at(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-l,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Mu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dh=0;const Kl=new D,ji=new ti,ii=new yt,ia=new D,Ss=new D,hh=new D,fh=new ti,Zl=new D(1,0,0),jl=new D(0,1,0),Jl=new D(0,0,1),Ql={type:"added"},ph={type:"removed"},Ji={type:"childadded",child:null},Mr={type:"childremoved",child:null};class pn extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new D,t=new Ri,n=new ti,s=new D(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Je}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Jl,e)}translateOnAxis(e,t){return Kl.copy(e).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ss,ia,this.up):ii.lookAt(ia,Ss,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(ii),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let c=0,l=u.length;c<l;c++){const p=u[c];a(e.shapes,p)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(a(e.materials,this.material[u]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];s.animations.push(a(e.animations,u))}}if(t){const o=r(e.geometries),u=r(e.materials),c=r(e.textures),l=r(e.images),p=r(e.shapes),d=r(e.skeletons),h=r(e.animations),v=r(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const u=[];for(const c in o){const l=o[c];delete l.metadata,u.push(l)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pn.DEFAULT_UP=new D(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nn extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mh={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const l=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=l.position.distanceTo(p.position),h=.02,v=.005;c.inputState.pinching&&d>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},sa={h:0,s:0,l:0};function br(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=gl(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=br(r,a,e+1/3),this.g=br(r,a,e),this.b=br(r,a,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function n(a){a!==void 0&&parseFloat(a)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=Su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ct.workingToColorSpace(dn.copy(this),e),Math.round(at(dn.r*255,0,255))*65536+Math.round(at(dn.g*255,0,255))*256+Math.round(at(dn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(dn.copy(this),t);const n=dn.r,s=dn.g,a=dn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let u,c;const l=(o+r)/2;if(o===r)u=0,c=0;else{const p=r-o;switch(c=l<=.5?p/(r+o):p/(2-r-o),r){case n:u=(s-a)/p+(s<a?6:0);break;case s:u=(a-n)/p+2;break;case a:u=(n-s)/p+4;break}u/=6}return e.h=u,e.s=c,e.l=l,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Rn){ct.workingToColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,s=dn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(sa);const n=Us(_i.h,sa.h,t),s=Us(_i.s,sa.s,t),a=Us(_i.l,sa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new tt;tt.NAMES=Su;class bu extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const zn=new D,si=new D,yr=new D,ai=new D,Qi=new D,$i=new D,$l=new D,Er=new D,wr=new D,Tr=new D,Ar=new At,Rr=new At,Cr=new At;class Hn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){zn.subVectors(s,t),si.subVectors(n,t),yr.subVectors(e,t);const r=zn.dot(zn),o=zn.dot(si),u=zn.dot(yr),c=si.dot(si),l=si.dot(yr),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;const d=1/p,h=(c*u-o*l)*d,v=(r*l-o*u)*d;return a.set(1-h-v,v,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,a,r,o,u){return this.getBarycoord(e,t,n,s,ai)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,ai.x),u.addScaledVector(r,ai.y),u.addScaledVector(o,ai.z),u)}static getInterpolatedAttribute(e,t,n,s,a,r){return Ar.setScalar(0),Rr.setScalar(0),Cr.setScalar(0),Ar.fromBufferAttribute(e,t),Rr.fromBufferAttribute(e,n),Cr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ar,a.x),r.addScaledVector(Rr,a.y),r.addScaledVector(Cr,a.z),r}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),si.subVectors(e,t),zn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),zn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Qi.subVectors(s,n),$i.subVectors(a,n),Er.subVectors(e,n);const u=Qi.dot(Er),c=$i.dot(Er);if(u<=0&&c<=0)return t.copy(n);wr.subVectors(e,s);const l=Qi.dot(wr),p=$i.dot(wr);if(l>=0&&p<=l)return t.copy(s);const d=u*p-l*c;if(d<=0&&u>=0&&l<=0&&u-l>0)return r=u/(u-l),t.copy(n).addScaledVector(Qi,r);Tr.subVectors(e,a);const h=Qi.dot(Tr),v=$i.dot(Tr);if(v>=0&&h<=v)return t.copy(a);const x=h*c-u*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector($i,o);const m=l*v-h*p;if(m<=0&&p-l>=0&&h-v>=0)return $l.subVectors(a,s),o=(p-l)/(p-l+(h-v)),t.copy(s).addScaledVector($l,o);const f=1/(m+x+d);return r=x*f,o=d*f,t.copy(n).addScaledVector(Qi,r).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ys{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,kn):kn.fromBufferAttribute(a,r),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ra.subVectors(this.max,bs),es.subVectors(e.a,bs),ts.subVectors(e.b,bs),ns.subVectors(e.c,bs),Mi.subVectors(ts,es),Si.subVectors(ns,ts),Ii.subVectors(es,ns);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Ii.z,Ii.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Ii.z,0,-Ii.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Ii.y,Ii.x,0];return!Pr(t,es,ts,ns,ra)||(t=[1,0,0,0,1,0,0,0,1],!Pr(t,es,ts,ns,ra))?!1:(oa.crossVectors(Mi,Si),t=[oa.x,oa.y,oa.z],Pr(t,es,ts,ns,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,aa=new Ys,es=new D,ts=new D,ns=new D,Mi=new D,Si=new D,Ii=new D,bs=new D,ra=new D,oa=new D,Ui=new D;function Pr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ui.fromArray(i,a);const o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),u=e.dot(Ui),c=t.dot(Ui),l=n.dot(Ui);if(Math.max(-Math.max(u,c,l),Math.min(u,c,l))>o)return!1}return!0}const Ht=new D,la=new Le;let gh=0;class Yt extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):xu(e,this.array)}}class yu extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Eu extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Dt extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const vh=new Ys,ys=new D,Lr=new D;class Ks{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vh.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Lr)),this.expandByPoint(ys.copy(e.center).sub(Lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xh=0;const Dn=new yt,Dr=new pn,is=new D,An=new Ys,Es=new Ys,tn=new D;class Ft extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?Eu:yu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Dr.lookAt(e),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Dt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];An.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(An.min,Es.min),An.expandByPoint(tn),tn.addVectors(An.max,Es.max),An.expandByPoint(tn)):(An.expandByPoint(Es.min),An.expandByPoint(Es.max))}An.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)tn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],u=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)tn.fromBufferAttribute(o,c),u&&(is.fromBufferAttribute(e,c),tn.add(is)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],u=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,u[P]=new D;const l=new D,p=new D,d=new D,h=new Le,v=new Le,x=new Le,m=new D,f=new D;function M(P,R,N){c[P]=c[R]=c[N]=1,l.fromBufferAttribute(n,P),p.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),h.fromBufferAttribute(a,P),v.fromBufferAttribute(a,R),x.fromBufferAttribute(a,N),p.sub(l),d.sub(l),v.sub(h),x.sub(h);const U=1/(v.x*x.y-x.x*v.y);isFinite(U)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(d,-v.y).multiplyScalar(U),f.copy(d).multiplyScalar(v.x).addScaledVector(p,-x.x).multiplyScalar(U),o[P].add(m),o[R].add(m),o[N].add(m),u[P].add(f),u[R].add(f),u[N].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,R=A.length;P<R;++P){const N=A[P],U=N.start,G=N.count;for(let L=U,F=U+G;L<F;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new D,E=new D,w=new D,g=new D;function b(P){w.fromBufferAttribute(s,P),g.copy(w);const R=o[P];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(g,R);const U=E.dot(u[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new D,a=new D,r=new D,o=new D,u=new D,c=new D,l=new D,p=new D;if(e)for(let d=0,h=e.count;d<h;d+=3){const v=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),l.subVectors(r,a),p.subVectors(s,a),l.cross(p),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(l),u.add(l),c.add(l),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,u.x,u.y,u.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),l.subVectors(r,a),p.subVectors(s,a),l.cross(p),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,u){const c=o.array,l=o.itemSize,p=o.normalized,d=new c.constructor(u.length*l);let h=0,v=0;for(let x=0,m=u.length;x<m;x++){o.isInterleavedBufferAttribute?h=u[x]*o.data.stride+o.offset:h=u[x]*l;for(let f=0;f<l;f++)d[v++]=c[h++]}return new Yt(d,l,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const u=s[o],c=e(u,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const u=[],c=a[o];for(let l=0,p=c.length;l<p;l++){const d=c[l],h=e(d,n);u.push(h)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,u=r.length;o<u;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const c=n[u];e.data.attributes[u]=c.toJSON(e.data)}const s={};let a=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],l=[];for(let p=0,d=c.length;p<d;p++){const h=c[p];l.push(h.toJSON(e.data))}l.length>0&&(s[u]=l,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(t))}const a=e.morphAttributes;for(const c in a){const l=[],p=a[c];for(let d=0,h=p.length;d<h;d++)l.push(p[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,l=r.length;c<l;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nr=new D,_h=new D,Mh=new Je;class ci{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Nr.subVectors(n,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Nr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mh.getNormalMatrix(e),s=this.coplanarPoint(Nr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sh=0;class Yi extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ds,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const u=a[o];delete u.metadata,r.push(u)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const oi=new D,Ir=new D,ca=new D,ua=new D;class ir{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ir.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Ir);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ca),o=ua.dot(this.direction),u=-ua.dot(ca),c=ua.lengthSq(),l=Math.abs(1-r*r);let p,d,h,v;if(l>0)if(p=r*u-o,d=r*o-u,v=a*l,p>=0)if(d>=-v)if(d<=v){const x=1/l;p*=x,d*=x,h=p*(p+r*d+2*o)+d*(r*p+d+2*u)+c}else d=a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*u)+c;else d=-a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*u)+c;else d<=-v?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-u),a),h=-p*p+d*(d+2*u)+c):d<=v?(p=0,d=Math.min(Math.max(-a,-u),a),h=d*(d+2*u)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-u),a),h=-p*p+d*(d+2*u)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ir).addScaledVector(ca,d),h}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,u=n+r;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,u;const c=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),l>=0?(a=(e.min.y-d.y)*l,r=(e.max.y-d.y)*l):(a=(e.max.y-d.y)*l,r=(e.min.y-d.y)*l),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-d.z)*p,u=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,u=(e.min.z-d.z)*p),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,u=o.x,c=o.y,l=o.z,p=e.x-r.x,d=e.y-r.y,h=e.z-r.z,v=t.x-r.x,x=t.y-r.y,m=t.z-r.z,f=n.x-r.x,M=n.y-r.y,A=n.z-r.z,y=Math.abs(u),E=Math.abs(c),w=Math.abs(l);let g,b,P,R,N,U,G,L,F,q,z,se;if(y>=E&&y>=w?(P=u,U=p,F=v,se=f,u>=0?(g=c,b=l,R=d,N=h,G=x,L=m,q=M,z=A):(g=l,b=c,R=h,N=d,G=m,L=x,q=A,z=M)):E>=w?(P=c,U=d,F=x,se=M,c>=0?(g=l,b=u,R=h,N=p,G=m,L=v,q=A,z=f):(g=u,b=l,R=p,N=h,G=v,L=m,q=f,z=A)):(P=l,U=h,F=m,se=A,l>=0?(g=u,b=c,R=p,N=d,G=v,L=x,q=f,z=M):(g=c,b=u,R=d,N=p,G=x,L=v,q=M,z=f)),P===0)return null;const H=g/P,Z=b/P,ee=1/P,we=R-H*U,Re=N-Z*U,X=G-H*F,Me=L-Z*F,Ee=q-H*se,De=z-Z*se,oe=Ee*Me-De*X,He=we*De-Re*Ee,ht=X*Re-Me*we;if(s){if(oe<0||He<0||ht<0)return null}else if((oe<0||He<0||ht<0)&&(oe>0||He>0||ht>0))return null;const Ge=oe+He+ht;if(Ge===0)return null;const ut=ee*(oe*U+He*F+ht*se);return(Ge>0?ut<0:ut>0)?null:this.at(ut/Ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sr extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ec=new yt,Oi=new ir,da=new Ks,tc=new D,ha=new D,fa=new D,pa=new D,Ur=new D,ma=new D,nc=new D,ga=new D;class Nt extends pn{constructor(e=new Ft,t=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){ma.set(0,0,0);for(let u=0,c=a.length;u<c;u++){const l=o[u],p=a[u];l!==0&&(Ur.fromBufferAttribute(p,e),r?ma.addScaledVector(Ur,l):ma.addScaledVector(Ur.sub(t),l))}t.add(ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(a),Oi.copy(e.ray).recast(e.near),!(da.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(da,tc)===null||Oi.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(a).invert(),Oi.copy(e.ray).applyMatrix4(ec),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,u=a.attributes.position,c=a.attributes.uv,l=a.attributes.uv1,p=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,x=d.length;v<x;v++){const m=d[v],f=r[m.materialIndex],M=Math.max(m.start,h.start),A=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=M,E=A;y<E;y+=3){const w=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);s=va(this,f,e,n,c,l,p,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=v,f=x;m<f;m+=3){const M=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);s=va(this,r,e,n,c,l,p,M,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(r))for(let v=0,x=d.length;v<x;v++){const m=d[v],f=r[m.materialIndex],M=Math.max(m.start,h.start),A=Math.min(u.count,Math.min(m.start+m.count,h.start+h.count));for(let y=M,E=A;y<E;y+=3){const w=y,g=y+1,b=y+2;s=va(this,f,e,n,c,l,p,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,h.start),x=Math.min(u.count,h.start+h.count);for(let m=v,f=x;m<f;m+=3){const M=m,A=m+1,y=m+2;s=va(this,r,e,n,c,l,p,M,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function bh(i,e,t,n,s,a,r,o){let u;if(e.side===fn?u=n.intersectTriangle(r,a,s,!0,o):u=n.intersectTriangle(s,a,r,e.side===Gi,o),u===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:i}}function va(i,e,t,n,s,a,r,o,u,c){i.getVertexPosition(o,ha),i.getVertexPosition(u,fa),i.getVertexPosition(c,pa);const l=bh(i,e,t,n,ha,fa,pa,nc);if(l){const p=new D;Hn.getBarycoord(nc,ha,fa,pa,p),s&&(l.uv=Hn.getInterpolatedAttribute(s,o,u,c,p,new Le)),a&&(l.uv1=Hn.getInterpolatedAttribute(a,o,u,c,p,new Le)),r&&(l.normal=Hn.getInterpolatedAttribute(r,o,u,c,p,new D),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a:o,b:u,c,normal:new D,materialIndex:0};Hn.getNormal(ha,fa,pa,d.normal),l.face=d,l.barycoord=p}return l}class ar extends sn{constructor(e=null,t=1,n=1,s,a,r,o,u,c=zt,l=zt,p,d){super(null,r,o,u,c,l,s,a,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fi=new Ks,yh=new Le(.5,.5),xa=new D;class qs{constructor(e=new ci,t=new ci,n=new ci,s=new ci,a=new ci,r=new ci){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],u=a[2],c=a[3],l=a[4],p=a[5],d=a[6],h=a[7],v=a[8],x=a[9],m=a[10],f=a[11],M=a[12],A=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,h-l,f-v,E-M).normalize(),s[1].setComponents(c+r,h+l,f+v,E+M).normalize(),s[2].setComponents(c+o,h+p,f+x,E+A).normalize(),s[3].setComponents(c-o,h-p,f-x,E-A).normalize(),n)s[4].setComponents(u,d,m,y).normalize(),s[5].setComponents(c-u,h-d,f-m,E-y).normalize();else if(s[4].setComponents(c-u,h-d,f-m,E-y).normalize(),t===Vn)s[5].setComponents(c+u,h+d,f+m,E+y).normalize();else if(t===Vs)s[5].setComponents(u,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);const t=yh.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ic=new yt;class _l{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];ic.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(ic,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new _l().copy(this)}}class Ml extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new D,Qa=new D,sc=new yt,ws=new ir,_a=new Ks,Or=new D,ac=new D;class Eh extends pn{constructor(e=new Ft,t=new Ml){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new Dt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=a,e.ray.intersectsSphere(_a)===!1)return;sc.copy(s).invert(),ws.copy(e.ray).applyMatrix4(sc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,r.start),v=Math.min(l.count,r.start+r.count);for(let x=h,m=v-1;x<m;x+=c){const f=l.getX(x),M=l.getX(x+1),A=Ma(this,e,ws,u,f,M,x);A&&t.push(A)}if(this.isLineLoop){const x=l.getX(v-1),m=l.getX(h),f=Ma(this,e,ws,u,x,m,v-1);f&&t.push(f)}}else{const h=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let x=h,m=v-1;x<m;x+=c){const f=Ma(this,e,ws,u,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=Ma(this,e,ws,u,v-1,h,v-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ma(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Qa.fromBufferAttribute(o,a),t.distanceSqToSegment(Ja,Qa,Or,ac)>n)return;Or.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Or);if(!(c<e.near||c>e.far))return{distance:c,point:ac.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Go extends Eh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wh extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rc=new yt,Vo=new ir,Sa=new Ks,ba=new D;class Zs extends pn{constructor(e=new Ft,t=new wh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=a,e.ray.intersectsSphere(Sa)===!1)return;rc.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(rc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=n.index,p=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let v=d,x=h;v<x;v++){const m=c.getX(v);ba.fromBufferAttribute(p,m),oc(ba,m,u,s,e,t,this)}}else{const d=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let v=d,x=h;v<x;v++)ba.fromBufferAttribute(p,v),oc(ba,v,u,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function oc(i,e,t,n,s,a,r){const o=Vo.distanceSqToPoint(i);if(o<t){const u=new D;Vo.closestPointToPoint(i,u),u.applyMatrix4(n);const c=s.ray.origin.distanceTo(u);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class wu extends sn{constructor(e=[],t=fs,n,s,a,r,o,u,c,l){super(e,t,n,s,a,r,o,u,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xi extends sn{constructor(e,t,n=ei,s,a,r,o=zt,u=zt,c,l=Ai,p=1){if(l!==Ai&&l!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:p};super(d,s,a,r,o,u,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Tu extends Xi{constructor(e,t=ei,n=fs,s,a,r=zt,o=zt,u,c=Ai){const l={width:e,height:e,depth:1},p=[l,l,l,l,l,l];super(e,e,t,n,s,a,r,o,u,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Au extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class js extends Ft{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const u=[],c=[],l=[],p=[];let d=0,h=0;v("z","y","x",-1,-1,n,t,e,r,a,0),v("z","y","x",1,-1,n,t,-e,r,a,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,a,4),v("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(u),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(p,2));function v(x,m,f,M,A,y,E,w,g,b,P){const R=y/g,N=E/b,U=y/2,G=E/2,L=w/2,F=g+1,q=b+1;let z=0,se=0;const H=new D;for(let Z=0;Z<q;Z++){const ee=Z*N-G;for(let we=0;we<F;we++){const Re=we*R-U;H[x]=Re*M,H[m]=ee*A,H[f]=L,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[f]=w>0?1:-1,l.push(H.x,H.y,H.z),p.push(we/g),p.push(1-Z/b),z+=1}}for(let Z=0;Z<b;Z++)for(let ee=0;ee<g;ee++){const we=d+ee+F*Z,Re=d+ee+F*(Z+1),X=d+(ee+1)+F*(Z+1),Me=d+(ee+1)+F*Z;u.push(we,Re,Me),u.push(Re,X,Me),se+=6}o.addGroup(h,se,P),h+=se,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sl extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],u=[],c=new D,l=new Le;r.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){const h=n+p/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),r.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(r[d]/e+1)/2,l.y=(r[d+1]/e+1)/2,u.push(l.x,l.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bl extends Ft{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:u};const c=this;s=Math.floor(s),a=Math.floor(a);const l=[],p=[],d=[],h=[];let v=0;const x=[],m=n/2;let f=0;M(),r===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(l),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(h,2));function M(){const y=new D,E=new D;let w=0;const g=(t-e)/n;for(let b=0;b<=a;b++){const P=[],R=b/a,N=R*(t-e)+e;for(let U=0;U<=s;U++){const G=U/s,L=G*u+o,F=Math.sin(L),q=Math.cos(L);E.x=N*F,E.y=-R*n+m,E.z=N*q,p.push(E.x,E.y,E.z),y.set(F,g,q).normalize(),d.push(y.x,y.y,y.z),h.push(G,1-R),P.push(v++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<a;P++){const R=x[P][b],N=x[P+1][b],U=x[P+1][b+1],G=x[P][b+1];(e>0||P!==0)&&(l.push(R,N,G),w+=3),(t>0||P!==a-1)&&(l.push(N,U,G),w+=3)}c.addGroup(f,w,0),f+=w}function A(y){const E=v,w=new Le,g=new D;let b=0;const P=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,m*R,0),d.push(0,R,0),h.push(.5,.5),v++;const N=v;for(let U=0;U<=s;U++){const L=U/s*u+o,F=Math.cos(L),q=Math.sin(L);g.x=P*q,g.y=m*R,g.z=P*F,p.push(g.x,g.y,g.z),d.push(0,R,0),w.x=F*.5+.5,w.y=q*.5*R+.5,h.push(w.x,w.y),v++}for(let U=0;U<s;U++){const G=E+U,L=N+U;y===!0?l.push(L,L+1,G):l.push(L+1,L,G),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yl extends bl{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new yl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),u=Math.floor(s),c=o+1,l=u+1,p=e/o,d=t/u,h=[],v=[],x=[],m=[];for(let f=0;f<l;f++){const M=f*d-r;for(let A=0;A<c;A++){const y=A*p-a;v.push(y,-M,0),x.push(0,0,1),m.push(A/o),m.push(1-f/u)}}for(let f=0;f<u;f++)for(let M=0;M<o;M++){const A=M+c*f,y=M+c*(f+1),E=M+1+c*(f+1),w=M+1+c*f;h.push(A,y,w),h.push(y,E,w)}this.setIndex(h),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.widthSegments,e.heightSegments)}}class rr extends Ft{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],u=[],c=[],l=[];let p=e;const d=(t-e)/s,h=new D,v=new Le;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=a+m/n*r;h.x=p*Math.cos(f),h.y=p*Math.sin(f),u.push(h.x,h.y,h.z),c.push(0,0,1),v.x=(h.x/t+1)/2,v.y=(h.y/t+1)/2,l.push(v.x,v.y)}p+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const M=f+m,A=M,y=M+n+1,E=M+n+2,w=M+1;o.push(A,y,w),o.push(y,E,w)}}this.setIndex(o),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qn extends Ft{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(r+o,Math.PI);let c=0;const l=[],p=new D,d=new D,h=[],v=[],x=[],m=[];for(let f=0;f<=n;f++){const M=[],A=f/n,y=r+A*o,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E);let g=0;f===0&&r===0?g=.5/t:f===n&&u===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){const P=b/t,R=s+P*a;p.x=-w*Math.cos(R),p.y=E,p.z=w*Math.sin(R),v.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(P+g,1-A),M.push(c++)}l.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const A=l[f][M+1],y=l[f][M],E=l[f+1][M],w=l[f+1][M+1];(f!==0||r>0)&&h.push(A,y,w),(f!==n-1||u<Math.PI)&&h.push(y,E,w)}this.setIndex(h),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(lc(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){const e={};for(let t=0;t<i.length;t++){const n=ps(i[t]);for(const s in n)e[s]=n[s]}return e}function lc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Th(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ru(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Cn={clone:ps,merge:gn};var Ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class it extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ah,this.fragmentShader=Rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cu extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ch extends Yi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Ph extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lh extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pu extends Ml{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Fr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Dh{constructor(e,t,n){const s=this;let a=!1,r=0,o=0,u;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,a===!1&&s.onStart!==void 0&&s.onStart(l,r,o),a=!0},this.itemEnd=function(l){r++,s.onProgress!==void 0&&s.onProgress(l,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),u?u(l):l},this.setURLModifier=function(l){return u=l,this},this.addHandler=function(l,p){return c.push(l,p),this},this.removeHandler=function(l){const p=c.indexOf(l);return p!==-1&&c.splice(p,2),this},this.getHandler=function(l){for(let p=0,d=c.length;p<d;p+=2){const h=c[p],v=c[p+1];if(h.global&&(h.lastIndex=0),h.test(l))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Nh=new Dh;class El{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}El.DEFAULT_MATERIAL_NAME="__DEFAULT";const ss=new WeakMap;class Ih extends El{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Fr.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let p=ss.get(r);p===void 0&&(p=[],ss.set(r,p)),p.push({onLoad:t,onError:s})}return r}const o=Ws("img");function u(){l(),t&&t(this);const p=ss.get(this)||[];for(let d=0;d<p.length;d++){const h=p[d];h.onLoad&&h.onLoad(this)}ss.delete(this),a.manager.itemEnd(e)}function c(p){l(),s&&s(p),Fr.remove(`image:${e}`);const d=ss.get(this)||[];for(let h=0;h<d.length;h++){const v=d[h];v.onError&&v.onError(p)}ss.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function l(){o.removeEventListener("load",u,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fr.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Uh extends El{constructor(e){super(e)}load(e,t,n,s){const a=new sn,r=new Ih(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}}class Oh extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Br=new yt,uc=new D,dc=new D;class Fh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(uc),dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Br,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,u=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*r,0,0,.5*r+u,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+u,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Br)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ya=new D,Ea=new ti,Yn=new D;class Lu extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,Ea,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ea,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ya,Ea,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ea,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bi=new D,hc=new Le,fc=new Le;class In extends Lu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,hc,fc),t.subVectors(fc,hc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const u=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/u,t-=r.offsetY*n/c,s*=r.width/u,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bh extends Fh{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}}class zh extends Oh{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Du extends Lu{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=l*this.view.offsetY,u=o-l*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const as=-90,rs=1;class $a extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(as,rs,e,t);s.layers=this.layers,this.add(s);const a=new In(as,rs,e,t);a.layers=this.layers,this.add(a);const r=new In(as,rs,e,t);r.layers=this.layers,this.add(r);const o=new In(as,rs,e,t);o.layers=this.layers,this.add(o);const u=new In(as,rs,e,t);u.layers=this.layers,this.add(u);const c=new In(as,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,u]=t;for(const c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,u,c,l]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(p,d,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class kh extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Nu{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hh.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Hh(){this._document.hidden===!1&&this.reset()}class pc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gh extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function mc(i,e,t,n){const s=Vh(n);switch(t){case cu:return i*e;case du:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case uu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case po:return Math.max(i,16)*Math.max(e,8)/4;case uo:case fo:return Math.max(i,8)*Math.max(e,8)/2;case mo:case go:case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case Ya:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Oo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vh(i){switch(i){case En:case au:return{byteLength:1,components:1};case Gs:case ru:case Vt:return{byteLength:2,components:1};case dl:case hl:return{byteLength:2,components:4};case ei:case ul:case $n:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);function Iu(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Wh(i){const e=new WeakMap;function t(o,u){const c=o.array,l=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(u,d),i.bufferData(u,c,l),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,u,c){const l=u.array,p=u.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,l);else{p.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<p.length;h++){const v=p[d],x=p[h];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,p[d]=x)}p.length=d+1;for(let h=0,v=p.length;h<v;h++){const x=p[h];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function r(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,u),c.version=o.version}}return{get:s,remove:a,update:r}}var Xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qh=`#ifdef USE_ALPHAHASH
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
#endif`,Yh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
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
#endif`,Qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Vf=`uniform sampler2D dfgLUT;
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform float backgroundBlurriness;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,hm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,xm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Xh,alphahash_pars_fragment:qh,alphamap_fragment:Yh,alphamap_pars_fragment:Kh,alphatest_fragment:Zh,alphatest_pars_fragment:jh,aomap_fragment:Jh,aomap_pars_fragment:Qh,batching_pars_vertex:$h,batching_vertex:ef,begin_vertex:tf,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:af,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:hf,color_pars_vertex:ff,color_vertex:pf,common:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:vf,displacementmap_vertex:xf,emissivemap_fragment:_f,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:yf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Uf,lights_pars_begin:Of,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,lightprobes_pars_fragment:Yf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Jf,map_fragment:Qf,map_pars_fragment:$f,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:ap,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:hp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:xp,opaque_fragment:_p,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:yp,dithering_pars_fragment:Ep,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Rp,shadowmap_vertex:Cp,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Ip,specularmap_fragment:Up,specularmap_pars_fragment:Op,tonemapping_fragment:Fp,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Hp,uv_pars_vertex:Gp,uv_vertex:Vp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Kp,cube_vert:Zp,cube_frag:jp,depth_vert:Jp,depth_frag:Qp,distance_vert:$p,distance_frag:em,equirect_vert:tm,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:am,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:hm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:vm,meshtoon_frag:xm,points_vert:_m,points_frag:Mm,shadow_vert:Sm,shadow_frag:bm,sprite_vert:ym,sprite_frag:Em},Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},jn={basic:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:gn([Ae.points,Ae.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:gn([Ae.common,Ae.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:gn([Ae.sprite,Ae.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:gn([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};jn.physical={uniforms:gn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const wa={r:0,b:0,g:0},wm=new yt,Uu=new Je;Uu.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e,t,n,s,a){const r=new tt(0);let o=s===!0?0:1,u,c,l=null,p=0,d=null;function h(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const y=M.backgroundBlurriness>0;A=e.get(A,y)}return A}function v(M){let A=!1;const y=h(M);y===null?m(r,o):y&&y.isColor&&(m(y,1),A=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,A){const y=h(A);y&&y.isCubeTexture?(c===void 0&&(c=new Nt(new js(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:ps(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=ct.getTransfer(y.colorSpace)!==bt,(l!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Nt(new _s(2,2),new it({name:"BackgroundMaterial",uniforms:ps(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.toneMapped=ct.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||p!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,l=y,p=y.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function m(M,A){M.getRGB(wa,Ru(i)),t.buffers.color.setClear(wa.r,wa.g,wa.b,A,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,A=1){r.set(M),o=A,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:v,addToRenderList:x,dispose:f}}function Am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(N,U,G,L,F){let q=!1;const z=p(N,L,G,U);a!==z&&(a=z,c(a.object)),q=h(N,L,G,F),q&&v(N,L,G,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,y(N,U,G,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function u(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function l(N){return i.deleteVertexArray(N)}function p(N,U,G,L){const F=L.wireframe===!0;let q=n[U.id];q===void 0&&(q={},n[U.id]=q);const z=N.isInstancedMesh===!0?N.id:0;let se=q[z];se===void 0&&(se={},q[z]=se);let H=se[G.id];H===void 0&&(H={},se[G.id]=H);let Z=H[F];return Z===void 0&&(Z=d(u()),H[F]=Z),Z}function d(N){const U=[],G=[],L=[];for(let F=0;F<t;F++)U[F]=0,G[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:L,object:N,attributes:{},index:null}}function h(N,U,G,L){const F=a.attributes,q=U.attributes;let z=0;const se=G.getAttributes();for(const H in se)if(se[H].location>=0){const ee=F[H];let we=q[H];if(we===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(we=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(we=N.instanceColor)),ee===void 0||ee.attribute!==we||we&&ee.data!==we.data)return!0;z++}return a.attributesNum!==z||a.index!==L}function v(N,U,G,L){const F={},q=U.attributes;let z=0;const se=G.getAttributes();for(const H in se)if(se[H].location>=0){let ee=q[H];ee===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));const we={};we.attribute=ee,ee&&ee.data&&(we.data=ee.data),F[H]=we,z++}a.attributes=F,a.attributesNum=z,a.index=L}function x(){const N=a.newAttributes;for(let U=0,G=N.length;U<G;U++)N[U]=0}function m(N){f(N,0)}function f(N,U){const G=a.newAttributes,L=a.enabledAttributes,F=a.attributeDivisors;G[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),F[N]!==U&&(i.vertexAttribDivisor(N,U),F[N]=U)}function M(){const N=a.newAttributes,U=a.enabledAttributes;for(let G=0,L=U.length;G<L;G++)U[G]!==N[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function A(N,U,G,L,F,q,z){z===!0?i.vertexAttribIPointer(N,U,G,F,q):i.vertexAttribPointer(N,U,G,L,F,q)}function y(N,U,G,L){x();const F=L.attributes,q=G.getAttributes(),z=U.defaultAttributeValues;for(const se in q){const H=q[se];if(H.location>=0){let Z=F[se];if(Z===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){const ee=Z.normalized,we=Z.itemSize,Re=e.get(Z);if(Re===void 0)continue;const X=Re.buffer,Me=Re.type,Ee=Re.bytesPerElement,De=Me===i.INT||Me===i.UNSIGNED_INT||Z.gpuType===ul;if(Z.isInterleavedBufferAttribute){const oe=Z.data,He=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ht=Z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ge=0;Ge<H.locationSize;Ge++)f(H.location+Ge,oe.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)m(H.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ge=0;Ge<H.locationSize;Ge++)A(H.location+Ge,we/H.locationSize,Me,ee,He*Ee,(ht+we/H.locationSize*Ge)*Ee,De)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)f(H.location+oe,Z.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let oe=0;oe<H.locationSize;oe++)A(H.location+oe,we/H.locationSize,Me,ee,we*Ee,we/H.locationSize*oe*Ee,De)}}else if(z!==void 0){const ee=z[se];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(H.location,ee);break;case 3:i.vertexAttrib3fv(H.location,ee);break;case 4:i.vertexAttrib4fv(H.location,ee);break;default:i.vertexAttrib1fv(H.location,ee)}}}}M()}function E(){P();for(const N in n){const U=n[N];for(const G in U){const L=U[G];for(const F in L){const q=L[F];for(const z in q)l(q[z].object),delete q[z];delete L[F]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const G in U){const L=U[G];for(const F in L){const q=L[F];for(const z in q)l(q[z].object),delete q[z];delete L[F]}}delete n[N.id]}function g(N){for(const U in n){const G=n[U];for(const L in G){const F=G[L];if(F[N.id]===void 0)continue;const q=F[N.id];for(const z in q)l(q[z].object),delete q[z];delete F[N.id]}}}function b(N){for(const U in n){const G=n[U],L=N.isInstancedMesh===!0?N.id:0,F=G[L];if(F!==void 0){for(const q in F){const z=F[q];for(const se in z)l(z[se].object),delete z[se];delete F[q]}delete G[L],Object.keys(G).length===0&&delete n[U]}}}function P(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Rm(i,e,t){let n;function s(u){n=u}function a(u,c){i.drawArrays(n,u,c),t.update(c,n,1)}function r(u,c,l){l!==0&&(i.drawArraysInstanced(n,u,c,l),t.update(c,n,l))}function o(u,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,c,0,l);let d=0;for(let h=0;h<l;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Cm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==Gn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const b=g===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==En&&g!==$n&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=u(c);l!==c&&(Ye("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:E,samples:w}}function Pm(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new ci,o=new Je,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const h=p.length!==0||d||n!==0||s;return s=d,n=p.length,h},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){t=l(p,d,0)},this.setState=function(p,d,h){const v=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||v===null||v.length===0||a&&!m)a?l(null):c();else{const M=a?0:n,A=M*4;let y=f.clippingState||null;u.value=y,y=l(v,d,A,h);for(let E=0;E!==A;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(p,d,h,v){const x=p!==null?p.length:0;let m=null;if(x!==0){if(m=u.value,v!==!0||m===null){const f=h+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,y=h;A!==x;++A,y+=4)r.copy(p[A]).applyMatrix4(M,o),r.normal.toArray(m,y),m[y+3]=r.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class or extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),a=new it({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:xn});a.uniforms.tEquirect.value=t;const r=new Nt(s,a),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=_n),new $a(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const gc=256,Lm=3,Dm=20,Ou=256,Fu=16,Nm=3,Im=new D,Um=new tt;class er{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $a(1,10,null),this._boxMesh=new Nt(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=Im}=a,u=this._renderer;this._setSize(r);const c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);const p=u.autoClear,d=u.autoClearColor,h=u.autoClearDepth,v=u.autoClearStencil,x=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,x===null&&(e.background=u.getClearColor(Um));const m=new $a(n,s,l);return m.position.copy(o),m.update(u,e),u.autoClear=p,u.autoClearColor=d,u.autoClearDepth=h,u.autoClearStencil=v,e.background=x,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gc,gu(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Hs?this._setSize(e.image.length===0?gc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=vc(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Om(),this._integrationMaterial=Fm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Fu);for(let r=0;r<=n;r++){const o=er.lodToRoughness(r,n);if(r>n-Nm)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const u=o>0?Math.log2(t)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=u,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}}function vc(i,e,t){return new or(i,{minFilter:fi,generateMipmaps:e,type:Vt,colorSpace:Za,depthBuffer:t})}function Js(i,e,t){return new it({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:fn,blending:xn,depthTest:!1,depthWrite:!1})}function Om(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function Fm(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function Bm(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function xc(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _c(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){const h=d.mapping;if(h===hr||h===fr)if(e.has(d)){const v=e.get(d).texture;return o(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const x=new or(v.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,v=h===hr||h===fr,x=h===fs||h===Hs;if(v||x){let m=t.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new er(i)),m=v?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return v&&M&&M.height>0||x&&M&&u(M)?(n===null&&(n=new er(i)),m=v?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",l),m.texture):null}}}return d}function o(d,h){return h===hr?d.mapping=fs:h===fr&&(d.mapping=Hs),d}function u(d){let h=0;const v=6;for(let x=0;x<v;x++)d[x]!==void 0&&h++;return h===v}function c(d){const h=d.target;h.removeEventListener("dispose",c);const v=e.get(h);v!==void 0&&(e.delete(h),v.dispose())}function l(d){const h=d.target;h.removeEventListener("dispose",l);const v=t.get(h);v!==void 0&&(t.delete(h),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function km(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Va("WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){u(v.target)}function u(v){v.index!==null&&e.remove(v.index);for(const m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);const x=a.get(v);x&&(e.remove(x),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function l(v){const x=v.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function p(v){const x=v.index,m=v.attributes.position;let f=0;if(m===void 0)return;const M=x!==null?x.array.length:m.array.length/3-1,A=m.count>=65535?Eu:yu,y=new A(Math.ceil(M/3)*6,1),E=y.array;if(x!==null){const g=x.array;f=x.version;for(let b=0,P=0;b<M;b+=3){const R=g[b+0],N=g[b+1],U=g[b+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=U,E[P++]=U,E[P++]=R}}else{f=m.version;for(let g=0,b=0;g<M;g+=3){const P=g+0,R=g+1,N=g+2;E[b++]=P,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=P}}y.version=f;const w=a.get(v);w&&e.remove(w),a.set(v,y)}function d(v){const x=a.get(v);if(x){const m=v.index;m!==null&&x.version<m.version&&p(v)}else p(v);return a.get(v)}function h(){for(const v in s){const x=s[v].deref();x!==void 0&&u(x)}}return{get:c,update:l,getWireframeAttribute:d,dispose:h}}function Gm(i,e,t){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function u(p,d){i.drawElements(n,d,a,p*r),t.update(d,n,1)}function c(p,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,p*r,h),t.update(d,n,h))}function l(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,p,0,h);let x=0;for(let m=0;m<h;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=l}function Vm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:_t("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wm(i,e,t){const n=new WeakMap,s=new At;function a(r,o,u){const c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=l!==void 0?l.length:0;let d=n.get(o);if(d===void 0||d.count!==p){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var h=R;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let E=o.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*w*4*p),b=new _u(g,E,w,p);b.type=$n,b.needsUpdate=!0;const P=y*4;for(let N=0;N<p;N++){const U=f[N],G=M[N],L=A[N],F=E*w*4*N;for(let q=0;q<U.count;q++){const z=q*P;v===!0&&(s.fromBufferAttribute(U,q),g[F+z+0]=s.x,g[F+z+1]=s.y,g[F+z+2]=s.z,g[F+z+3]=0),x===!0&&(s.fromBufferAttribute(G,q),g[F+z+4]=s.x,g[F+z+5]=s.y,g[F+z+6]=s.z,g[F+z+7]=0),m===!0&&(s.fromBufferAttribute(L,q),g[F+z+8]=s.x,g[F+z+9]=s.y,g[F+z+10]=s.z,g[F+z+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:b,size:new Le(E,w)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const x=o.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Xm(i,e,t,n,s){let a=new WeakMap;function r(c){const l=s.render.frame,p=c.geometry,d=e.get(c,p);if(a.get(d)!==l&&(e.update(d),a.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",u)===!1&&c.addEventListener("dispose",u),a.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return d}function o(){a=new WeakMap}function u(c){const l=c.target;l.removeEventListener("dispose",u),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const qm={[il]:"LINEAR_TONE_MAPPING",[sl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function Ym(i,e,t,n,s,a){const r=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,u=null,c=null;const l=new Ft;l.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Dt([0,2,0,0,2,0],2));const p=new Cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(l,p),h=new Du(-1,1,1,-1,0,1);let v=null,x=null,m=!1,f,M=null,A=[],y=!1;this.setSize=function(E,w){r.setSize(E,w),o!==null&&o.setSize(E,w),u!==null&&u.setSize(E,w);for(let g=0;g<A.length;g++){const b=A[g];b.setSize&&b.setSize(E,w)}},this.setEffects=function(E){A=E,y=A.length>0&&A[0].isRenderPass===!0;const w=r.width,g=r.height;A.length>0&&o===null&&(o=new Kt(w,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),u=new Kt(w,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&A.some(P=>P.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new Xi(w,g),a===!0&&(c.format=pi,c.type=Vi)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let P=0;P<A.length;P++){const R=A[P];R.setSize&&R.setSize(w,g),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(m||E.toneMapping===mi&&A.length===0)return!1;if(M=w,w!==null){const g=w.width,b=w.height;(r.width!==g||r.height!==b)&&this.setSize(g,b)}return y===!1&&E.setRenderTarget(r),f=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=f,m=!0;let g=r,b=o;for(let P=0;P<A.length;P++){const R=A[P];R.enabled!==!1&&(R.render(E,b,g,w),R.needsSwap!==!1&&(g=b,b=b===o?u:o))}if(v!==E.outputColorSpace||x!==E.toneMapping){v=E.outputColorSpace,x=E.toneMapping,p.defines={},ct.getTransfer(v)===bt&&(p.defines.SRGB_TRANSFER="");const P=qm[x];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(M),E.render(d,h),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),l.dispose(),p.dispose()}}const Bu=new sn,zu=new Xi(1,1),ku=new Tu(1),Hu=new _u,Gu=new lh,Vu=new wu,Mc=[],Sc=[],bc=new Float32Array(16),yc=new Float32Array(9),Ec=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Mc[s];if(a===void 0&&(a=new Float32Array(s),Mc[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lr(i,e){let t=Sc[e];t===void 0&&(t=new Int32Array(e),Sc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Km(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Qm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),jt(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;yc.set(n),i.uniformMatrix3fv(this.addr,!1,yc),jt(t,n)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),jt(t,n)}}function t0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function a0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function cr(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function c0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=cr(zu):a=Bu,t.setTexture2D(e||a,s)}function u0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gu,s)}function d0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cr(ku):a=Vu,t.setTextureCube(e||a,s)}function h0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hu,s)}function f0(i){switch(i){case 5126:return Km;case 35664:return Zm;case 35665:return jm;case 35666:return Jm;case 35674:return Qm;case 35675:return $m;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return a0;case 36294:return r0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return h0}}function p0(i,e){i.uniform1fv(this.addr,e)}function m0(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function g0(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function v0(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function x0(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _0(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S0(i,e){i.uniform1iv(this.addr,e)}function b0(i,e){i.uniform2iv(this.addr,e)}function y0(i,e){i.uniform3iv(this.addr,e)}function E0(i,e){i.uniform4iv(this.addr,e)}function w0(i,e){i.uniform1uiv(this.addr,e)}function T0(i,e){i.uniform2uiv(this.addr,e)}function A0(i,e){i.uniform3uiv(this.addr,e)}function R0(i,e){i.uniform4uiv(this.addr,e)}function C0(i,e,t){const n=this.cache,s=e.length,a=lr(t,s);Zt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=cr(zu):r=Bu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function P0(i,e,t){const n=this.cache,s=e.length,a=lr(t,s);Zt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Gu,a[r])}function L0(i,e,t){const n=this.cache,s=e.length,a=lr(t,s);Zt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cr(ku):r=Vu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function D0(i,e,t){const n=this.cache,s=e.length,a=lr(t,s);Zt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Hu,a[r])}function N0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return v0;case 35674:return x0;case 35675:return _0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return y0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return T0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}class I0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f0(t.type)}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N0(t.type)}}class O0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function wc(i,e){i.seq.push(e),i.map[e.id]=e}function F0(i,e,t){const n=i.name,s=n.length;for(zr.lastIndex=0;;){const a=zr.exec(n),r=zr.lastIndex;let o=a[1];const u=a[2]==="]",c=a[3];if(u&&(o=o|0),c===void 0||c==="["&&r+2===s){wc(t,c===void 0?new I0(o,i,e):new U0(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new O0(o),wc(t,p)),t=p}}}class Wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),u=e.getUniformLocation(t,o.name);F0(o,u,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Tc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B0=37297;let z0=0;function k0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Ac=new Je;function H0(i){ct._getMatrix(Ac,ct.workingColorSpace,i);const e=`mat3( ${Ac.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+k0(i.getShaderSource(e),o)}else return a}function G0(i,e){const t=H0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const V0={[il]:"Linear",[sl]:"Reinhard",[al]:"Cineon",[rl]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function W0(i,e){const t=V0[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ta=new D;function X0(){ct.getLuminanceCoefficients(Ta);const i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Y0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Ls(i){return i!==""}function Cc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(Z0,j0)}function j0(i,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wo(t)}const J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(i){return i.replace(J0,Q0)}function Q0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Dc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $0={[Ba]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function eg(i){return $0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tg={[Hs]:"ENVMAP_MODE_REFRACTION"};function ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ig={[iu]:"ENVMAP_BLENDING_MULTIPLY",[Td]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function sg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ig[i.combine]||"ENVMAP_BLENDING_NONE"}function ag(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const u=eg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=ng(t),p=sg(t),d=q0(t),h=Y0(a),v=s.createProgram();let x,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ls).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ls).join(`
`),m.length>0&&(m+=`
`)):(x=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?nt.tonemapping_pars_fragment:"",t.toneMapping!==mi?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),r=Wo(r),r=Cc(r,t),r=Pc(r,t),o=Wo(o),o=Cc(o,t),o=Pc(o,t),r=Lc(r),o=Lc(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=f+x+r,A=f+m+o,y=Tc(s,s.VERTEX_SHADER,M),E=Tc(s,s.FRAGMENT_SHADER,A);s.attachShader(v,y),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(y)||"",G=s.getShaderInfoLog(E)||"",L=N.trim(),F=U.trim(),q=G.trim();let z=!0,se=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,E);else{const H=Rc(s,y,"vertex"),Z=Rc(s,E,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+H+`
`+Z)}else L!==""?Ye("WebGLProgram: Program Info Log:",L):(F===""||q==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:F,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new Wa(s,v),b=K0(s,v)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,B0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=E,this}let rg=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lg(e),t.set(e,n)),n}}class lg{constructor(e){this.id=rg++,this.code=e,this.usedTimes=0}}function cg(i){return i===Wi||i===Ya||i===Ka}function ug(i,e,t,n,s,a){const r=new Mu,o=new og,u=new Set,c=[],l=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return u.add(g),g===0?"uv":`uv${g}`}function v(g,b,P,R,N,U){const G=R.fog,L=N.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||F,q),se=d[g.type];let H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=Z!==void 0?Z.length:0;let we=0;L.morphAttributes.position!==void 0&&(we=1),L.morphAttributes.normal!==void 0&&(we=2),L.morphAttributes.color!==void 0&&(we=3);let Re,X,Me,Ee;if(se){const be=jn[se];Re=be.vertexShader,X=be.fragmentShader}else{Re=g.vertexShader,X=g.fragmentShader;const be=o.getVertexShaderStage(g),gt=o.getFragmentShaderStage(g);o.update(g,be,gt),Me=be.id,Ee=gt.id}const De=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Ge=!!g.map,ut=!!g.matcap,pt=!!z,Pe=pt&&z.isPMREMTexture===!0,Ut=!!g.aoMap,Pt=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,rt=!!g.normalMap,on=!!g.displacementMap,It=!!g.emissiveMap,Wt=!!g.metalnessMap,Jt=!!g.roughnessMap,Qt=g.anisotropy>0,O=g.clearcoat>0,$t=g.diffuseRoughness>0,vt=g.dispersion>0,St=g.retroreflectivity>0,ve=g.iridescence>0,wt=g.sheen>0,ze=g.transmission>0,Ve=Qt&&!!g.anisotropyMap,T=O&&!!g.clearcoatMap,_=O&&!!g.clearcoatNormalMap,k=O&&!!g.clearcoatRoughnessMap,re=$t&&!!g.diffuseRoughnessMap,ne=ve&&!!g.iridescenceMap,ue=ve&&!!g.iridescenceThicknessMap,de=wt&&!!g.sheenColorMap,j=wt&&!!g.sheenRoughnessMap,J=!!g.specularMap,he=!!g.specularColorMap,C=!!g.specularIntensityMap,te=ze&&!!g.transmissionMap,K=ze&&!!g.thicknessMap,me=!!g.gradientMap,fe=!!g.alphaMap,xe=g.alphaTest>0,Fe=!!g.alphaHash,We=!!g.extensions;let le=mi;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ne=Pe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ke={shaderID:se,shaderType:g.type,shaderName:g.name,vertexShader:Re,fragmentShader:X,defines:g.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ge,matcap:ut,envMap:pt,envMapMode:pt&&z.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?Ne.length-1:null,envMapSize:Pe?Ne[0].width:null,aoMap:Ut,lightMap:Pt,bumpMap:Rt,normalMap:rt,displacementMap:on,emissiveMap:It,normalMapObjectSpace:rt&&g.normalMapType===Pd,normalMapTangentSpace:rt&&g.normalMapType===Ho,packedNormalMap:rt&&g.normalMapType===Ho&&cg(g.normalMap.format),metalnessMap:Wt,roughnessMap:Jt,anisotropy:Qt,anisotropyMap:Ve,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:k,diffuseRoughness:$t,diffuseRoughnessMap:re,dispersion:vt,retroreflection:St,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:wt,sheenColorMap:de,sheenRoughnessMap:j,specularMap:J,specularColorMap:he,specularIntensityMap:C,transmission:ze,transmissionMap:te,thicknessMap:K,gradientMap:me,opaque:g.transparent===!1&&g.blending===ds&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:xe,alphaHash:Fe,combine:g.combine,mapUv:Ge&&h(g.map.channel),aoMapUv:Ut&&h(g.aoMap.channel),lightMapUv:Pt&&h(g.lightMap.channel),bumpMapUv:Rt&&h(g.bumpMap.channel),normalMapUv:rt&&h(g.normalMap.channel),displacementMapUv:on&&h(g.displacementMap.channel),emissiveMapUv:It&&h(g.emissiveMap.channel),metalnessMapUv:Wt&&h(g.metalnessMap.channel),roughnessMapUv:Jt&&h(g.roughnessMap.channel),anisotropyMapUv:Ve&&h(g.anisotropyMap.channel),clearcoatMapUv:T&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(g.sheenRoughnessMap.channel),specularMapUv:J&&h(g.specularMap.channel),specularColorMapUv:he&&h(g.specularColorMap.channel),specularIntensityMapUv:C&&h(g.specularIntensityMap.channel),transmissionMapUv:te&&h(g.transmissionMap.channel),thicknessMapUv:K&&h(g.thicknessMap.channel),alphaMapUv:fe&&h(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(rt||Qt),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ge||fe),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(be=>be.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ge&&g.map.isVideoTexture===!0&&ct.getTransfer(g.map.colorSpace)===bt,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&ct.getTransfer(g.emissiveMap.colorSpace)===bt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yn,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:We&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&g.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ke.vertexUv1s=u.has(1),Ke.vertexUv2s=u.has(2),Ke.vertexUv3s=u.has(3),u.clear(),Ke}function x(g){const b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(b,g),f(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function M(g){const b=d[g.type];let P;if(b){const R=jn[b];P=Cn.clone(R.uniforms)}else P=g.uniforms;return P}function A(g,b){let P=l.get(b);return P!==void 0?++P.usedTimes:(P=new ag(i,b,g,s),c.push(P),l.set(b,P)),P}function y(g){if(--g.usedTimes===0){const b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),l.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:M,acquireProgram:A,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function dg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,u){i.get(r)[o]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ic(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,v,x,m,f){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:h,material:v,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:f},i[e]=M):(M.id=d.id,M.object=d,M.geometry=h,M.material=v,M.materialVariant=r(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=f),e++,M}function u(d,h,v,x,m,f,M){M.reversedDepth===!0&&(m=-m);const A=o(d,h,v,x,m,f);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(d,h,v,x,m,f){const M=o(d,h,v,x,m,f);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):t.unshift(M)}function l(d,h){t.length>1&&t.sort(d||hg),n.length>1&&n.sort(h||Nc),s.length>1&&s.sort(h||Nc)}function p(){for(let d=e,h=i.length;d<h;d++){const v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:u,unshift:c,finish:p,sort:l}}function fg(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Ic,i.set(n,[r])):s>=a.length?(r=new Ic,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new tt};break;case"SpotLight":t={position:new D,direction:new D,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let gg=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){const e=new pg,t=mg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,a=new yt,r=new yt;function o(c){let l=0,p=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,v=0,x=0,m=0,f=0,M=0,A=0,y=0,E=0,w=0,g=0,b=0,P=0,R=0;c.sort(vg);for(let U=0,G=c.length;U<G;U++){const L=c[U],F=L.color,q=L.intensity,z=L.distance;let se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=F.r*q,p+=F.g*q,d+=F.b*q;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],q);R++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ee=t.get(L);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[v]=ee,n.sunShadowMap[v]=se;const we=Z.getViewportCount();for(let Re=0;Re<we;Re++)n.sunShadowMatrix[x+Re]=Z.getMatrix(Re),n.sunShadowCascade[x+Re]=Z._cascadeData[Re];x+=we,v++}n.sun[h]=H,h++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ee=t.get(L);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=H,m++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(F).multiplyScalar(q),H.distance=z,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[M]=H;const Z=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Z.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[M]=Z.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.spotShadow[M]=ee,n.spotShadowMap[M]=se,g++}M++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(F).multiplyScalar(q),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=H,A++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const Z=L.shadow,ee=t.get(L);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,n.pointShadow[f]=ee,n.pointShadowMap[f]=se,n.pointShadowMatrix[f]=L.shadow.matrix,w++}n.point[f]=H,f++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(q),H.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[y]=H,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=d;const N=n.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==M||N.rectAreaLength!==A||N.hemiLength!==y||N.numSunShadows!==v||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==g||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=f,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=h,N.directionalLength=m,N.pointLength=f,N.spotLength=M,N.rectAreaLength=A,N.hemiLength=y,N.numSunShadows=v,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=g,N.numSpotMaps=b,N.numLightProbes=R,n.version=gg++)}function u(c,l){let p=0,d=0,h=0,v=0,x=0,m=0;const f=l.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){const y=c[M];if(y.isSunLight){const E=n.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),p++}else if(y.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(y.isSpotLight){const E=n.spot[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(y.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),r.identity(),a.copy(y.matrixWorld),a.premultiply(f),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:u,state:n}}function Uc(i){const e=new xg(i),t=[],n=[],s=[];function a(p){l.camera=p,t.length=0,n.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function u(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}const l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:l,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:o}}function _g(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Uc(i),e.set(s,[o])):a>=r.length?(o=new Uc(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,bg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],yg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Oc=new yt,Ts=new D,kr=new D;function Eg(i,e,t){let n=new qs;const s=new Le,a=new Le,r=new At,o=new Ph,u=new Lh,c={},l=t.maxTextureSize,p={[Gi]:fn,[fn]:Gi,[yn]:yn},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const v=new Ft;v.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Nt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let f=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===dd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(xn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=f!==this.type;G&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=w.length;L<F;L++){const q=w[L],z=q.shadow;if(z===void 0){Ye("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const se=z.getFrameExtents();s.multiply(se),a.copy(z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(a.x=Math.floor(l/se.x),s.x=a.x*se.x,z.mapSize.x=a.x),s.y>l&&(a.y=Math.floor(l/se.y),s.y=a.y*se.y,z.mapSize.y=a.y));const H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Cs){if(q.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kt(s.x,s.y,{format:Wi,type:Vt,minFilter:_n,magFilter:_n,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Xi(s.x,s.y,$n),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt}else q.isPointLight?(z.map=new or(s.x),z.map.depthTexture=new Tu(s.x,ei)):(z.map=new Kt(s.x,s.y),z.map.depthTexture=new Xi(s.x,s.y,ei)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Ai,this.type===Ba?(z.map.depthTexture.compareFunction=H?fu:hu,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,b);const ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let we=0;we<Z;we++){const Re=z.getCamera(we);if(q.isPointLight){const X=z.camera,Me=z.matrix,Ee=q.distance||X.far;Ee!==X.far&&(X.far=Ee,X.updateProjectionMatrix()),Ts.setFromMatrixPosition(q.matrixWorld),X.position.copy(Ts),kr.copy(X.position),kr.add(bg[we]),X.up.copy(yg[we]),X.lookAt(kr),X.updateMatrixWorld(),Me.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Oc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Oc,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,we),i.clear();else{we===0&&(i.setRenderTarget(z.map),i.clear());const X=z.getViewport(we);r.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),U.viewport(r)}n=z.getFrustum(we),y(g,b,Re,q,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Cs&&M(z,b),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function M(w,g){const b=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Kt(s.x,s.y,{format:Wi,type:Vt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,b,h,x,null)}function A(w,g,b,P){let R=null;const N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?u:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const U=R.uuid,G=g.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let F=L[G];F===void 0&&(F=R.clone(),L[G]=F,g.addEventListener("dispose",E)),R=F}if(R.visible=g.visible,R.wireframe=g.wireframe,P===Cs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:p[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=i.properties.get(R);U.light=b}return R}function y(w,g,b,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Cs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const L=e.update(w),F=w.material;if(Array.isArray(F)){const q=L.groups;for(let z=0,se=q.length;z<se;z++){const H=q[z],Z=F[H.materialIndex];if(Z&&Z.visible){const ee=A(w,Z,P,N);w.onBeforeShadow(i,w,g,b,L,ee,H),i.renderBufferDirect(b,null,L,ee,w,H),w.onAfterShadow(i,w,g,b,L,ee,H)}}}else if(F.visible){const q=A(w,F,P,N);w.onBeforeShadow(i,w,g,b,L,q,null),i.renderBufferDirect(b,null,L,q,w,null),w.onAfterShadow(i,w,g,b,L,q,null)}}const G=w.children;for(let L=0,F=G.length;L<F;L++)y(G[L],g,b,P,R,N)}function E(w){w.target.removeEventListener("dispose",E);for(const b in c){const P=c[b],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function wg(i,e){function t(){let C=!1;const te=new At;let K=null;const me=new At(0,0,0,0);return{setMask:function(fe){K!==fe&&!C&&(i.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){C=fe},setClear:function(fe,xe,Fe,We,le){le===!0&&(fe*=We,xe*=We,Fe*=We),te.set(fe,xe,Fe,We),me.equals(te)===!1&&(i.clearColor(fe,xe,Fe,We),me.copy(te))},reset:function(){C=!1,K=null,me.set(-1,0,0,0)}}}function n(){let C=!1,te=!1,K=null,me=null,fe=null;return{setReversed:function(xe){if(te!==xe){const Fe=e.get("EXT_clip_control");xe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),te=xe;const We=fe;fe=null,this.setClear(We)}},getReversed:function(){return te},setTest:function(xe){xe?oe(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(xe){K!==xe&&!C&&(i.depthMask(xe),K=xe)},setFunc:function(xe){if(te&&(xe=Hd[xe]),me!==xe){switch(xe){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=xe}},setLocked:function(xe){C=xe},setClear:function(xe){fe!==xe&&(fe=xe,te&&(xe=1-xe),i.clearDepth(xe))},reset:function(){C=!1,K=null,me=null,fe=null,te=!1}}}function s(){let C=!1,te=null,K=null,me=null,fe=null,xe=null,Fe=null,We=null,le=null;return{setTest:function(Ne){C||(Ne?oe(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!C&&(i.stencilMask(Ne),te=Ne)},setFunc:function(Ne,Ke,be){(K!==Ne||me!==Ke||fe!==be)&&(i.stencilFunc(Ne,Ke,be),K=Ne,me=Ke,fe=be)},setOp:function(Ne,Ke,be){(xe!==Ne||Fe!==Ke||We!==be)&&(i.stencilOp(Ne,Ke,be),xe=Ne,Fe=Ke,We=be)},setLocked:function(Ne){C=Ne},setClear:function(Ne){le!==Ne&&(i.clearStencil(Ne),le=Ne)},reset:function(){C=!1,te=null,K=null,me=null,fe=null,xe=null,Fe=null,We=null,le=null}}}const a=new t,r=new n,o=new s;let u={};const c=new WeakMap;let l={},p={},d={},h=new WeakMap,v=[],x=null,m=!1,f=null,M=null,A=null,y=null,E=null,w=null,g=null,b=new tt(0,0,0),P=0,R=!1,N=null,U=null,G=null,L=null,F=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,se=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=se>=1):H.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=se>=2);let Z=null,ee={};const we=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),X=new At().fromArray(we),Me=new At().fromArray(Re);function Ee(C,te,K,me){const fe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(C,xe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<K;Fe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(te+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return xe}const De={};De[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),r.setFunc(ks),Rt(!1),rt(Ol),oe(i.CULL_FACE),Ut(xn);function oe(C){l[C]!==!0&&(i.enable(C),l[C]=!0)}function He(C){l[C]!==!1&&(i.disable(C),l[C]=!1)}function ht(C,te){return d[C]!==te?(i.bindFramebuffer(C,te),d[C]=te,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ge(C,te){let K=v,me=!1;if(C){K=h.get(te),K===void 0&&(K=[],h.set(te,K));const fe=C.textures;if(K.length!==fe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Fe=fe.length;xe<Fe;xe++)K[xe]=i.COLOR_ATTACHMENT0+xe;K.length=fe.length,me=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,me=!0);me&&i.drawBuffers(K)}function ut(C){return x!==C?(i.useProgram(C),x=C,!0):!1}const pt={[Jn]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};pt[pd]=i.MIN,pt[md]=i.MAX;const Pe={[Ps]:i.ZERO,[gd]:i.ONE,[vd]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[to]:i.DST_COLOR,[eo]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[nu]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(C,te,K,me,fe,xe,Fe,We,le,Ne){if(C===xn){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),C!==eu){if(C!==f||Ne!==R){if((M!==Jn||E!==Jn)&&(i.blendEquation(i.FUNC_ADD),M=Jn,E=Jn),Ne)switch(C){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",C);break}else switch(C){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",C);break}A=null,y=null,w=null,g=null,b.set(0,0,0),P=0,f=C,R=Ne}return}fe=fe||te,xe=xe||K,Fe=Fe||me,(te!==M||fe!==E)&&(i.blendEquationSeparate(pt[te],pt[fe]),M=te,E=fe),(K!==A||me!==y||xe!==w||Fe!==g)&&(i.blendFuncSeparate(Pe[K],Pe[me],Pe[xe],Pe[Fe]),A=K,y=me,w=xe,g=Fe),(We.equals(b)===!1||le!==P)&&(i.blendColor(We.r,We.g,We.b,le),b.copy(We),P=le),f=C,R=!1}function Pt(C,te){C.side===yn?He(i.CULL_FACE):oe(i.CULL_FACE);let K=C.side===fn;te&&(K=!K),Rt(K),C.blending===ds&&C.transparent===!1?Ut(xn):Ut(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);const me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),It(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function rt(C){C!==cd?(oe(i.CULL_FACE),C!==U&&(C===Ol?i.cullFace(i.BACK):C===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),U=C}function on(C){C!==G&&(z&&i.lineWidth(C),G=C)}function It(C,te,K){C?(oe(i.POLYGON_OFFSET_FILL),(L!==te||F!==K)&&(L=te,F=K,r.getReversed()&&(te=-te,K=-K),i.polygonOffset(te,K))):He(i.POLYGON_OFFSET_FILL)}function Wt(C){C?oe(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Jt(C){C===void 0&&(C=i.TEXTURE0+q-1),Z!==C&&(i.activeTexture(C),Z=C)}function Qt(C,te,K){K===void 0&&(Z===null?K=i.TEXTURE0+q-1:K=Z);let me=ee[K];me===void 0&&(me={type:void 0,texture:void 0},ee[K]=me),(me.type!==C||me.texture!==te)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(C,te||De[C]),me.type=C,me.texture=te)}function O(){const C=ee[Z];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(C){_t("WebGLState:",C)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(C){_t("WebGLState:",C)}}function St(){try{i.texSubImage2D(...arguments)}catch(C){_t("WebGLState:",C)}}function ve(){try{i.texSubImage3D(...arguments)}catch(C){_t("WebGLState:",C)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){_t("WebGLState:",C)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(C){_t("WebGLState:",C)}}function Ve(){try{i.texStorage2D(...arguments)}catch(C){_t("WebGLState:",C)}}function T(){try{i.texStorage3D(...arguments)}catch(C){_t("WebGLState:",C)}}function _(){try{i.texImage2D(...arguments)}catch(C){_t("WebGLState:",C)}}function k(){try{i.texImage3D(...arguments)}catch(C){_t("WebGLState:",C)}}function re(C){return p[C]!==void 0?p[C]:i.getParameter(C)}function ne(C,te){p[C]!==te&&(i.pixelStorei(C,te),p[C]=te)}function ue(C){X.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),X.copy(C))}function de(C){Me.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Me.copy(C))}function j(C,te){let K=c.get(te);K===void 0&&(K=new WeakMap,c.set(te,K));let me=K.get(C);me===void 0&&(me=i.getUniformBlockIndex(te,C.name),i.uniformBlockBinding(te,me,me),K.set(C,me))}function J(C,te,K){const fe=c.get(te).get(C);u[fe]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,K),u[fe]=K)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},p={},Z=null,ee={},d={},u={},h=new WeakMap,v=[],x=null,m=!1,f=null,M=null,A=null,y=null,E=null,w=null,g=null,b=new tt(0,0,0),P=0,R=!1,N=null,U=null,G=null,L=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:oe,disable:He,bindFramebuffer:ht,drawBuffers:Ge,useProgram:ut,setBlending:Ut,setMaterial:Pt,setFlipSided:Rt,setCullFace:rt,setLineWidth:on,setPolygonOffset:It,setScissorTest:Wt,activeTexture:Jt,bindTexture:Qt,unbindTexture:O,compressedTexImage2D:$t,compressedTexImage3D:vt,texImage2D:_,texImage3D:k,pixelStorei:ne,getParameter:re,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:T,texSubImage2D:St,texSubImage3D:ve,compressedTexSubImage2D:wt,compressedTexSubImage3D:ze,scissor:ue,viewport:de,reset:he}}function Tg(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,l=new WeakMap,p=new Set;let d;const h=new WeakMap,v=new Set,x=new FinalizationRegistry(T=>v.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,_){return m?new OffscreenCanvas(T,_):Ws("canvas")}function M(T,_,k){let re=1;const ne=Ve(T);if((ne.width>k||ne.height>k)&&(re=k/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ue=Math.floor(re*ne.width),de=Math.floor(re*ne.height);d===void 0&&(d=f(ue,de));const j=_?f(ue,de):d;return j.width=ue,j.height=de,j.getContext("2d").drawImage(T,0,0,ue,de),Ye("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+de+")."),j}else return"data"in T&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function A(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,_,k,re,ne,ue=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let de;re&&(de=e.get("EXT_texture_norm16"),de||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),k===i.SHORT&&de&&(j=de.R16_SNORM_EXT)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),_===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),k===i.SHORT&&de&&(j=de.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),k===i.SHORT&&de&&(j=de.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){const J=ue?ja:ct.getTransfer(ne);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=J===bt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),k===i.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(T,_){let k;return T?_===null||_===ei||_===Vi?k=i.DEPTH24_STENCIL8:_===$n?k=i.DEPTH32F_STENCIL8:_===Gs&&(k=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===Vi?k=i.DEPTH_COMPONENT24:_===$n?k=i.DEPTH_COMPONENT32F:_===Gs&&(k=i.DEPTH_COMPONENT16),k}function b(T,_){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==zt&&T.minFilter!==_n?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function P(T){const _=new WeakRef(T);n.get(T).__ref=_,v.add(_),x.register(T,_,_)}function R(T){const _=n.get(T).__ref;_!==void 0&&(v.delete(_),x.unregister(_))}function N(T){G(T.target)}function U(T){L(T.target)}function G(T){T.removeEventListener("dispose",N),R(T),q(T),T.isVideoTexture&&l.delete(T),T.isHTMLTexture&&p.delete(T)}function L(T){T.removeEventListener("dispose",U),R(T),se(T)}function F(){for(const T of v){const _=T.deref();_!==void 0&&(_.isRenderTarget===!0?L(_):G(_))}v.clear(),p.clear()}function q(T){const _=n.get(T);if(_.__webglInit===void 0)return;const k=T.source,re=h.get(k);if(re){const ne=re[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(T),Object.keys(re).length===0&&h.delete(k)}n.remove(T)}function z(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const k=T.source,re=h.get(k);delete re[_.__cacheKey],r.memory.textures--}function se(T){const _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();const k=T.depthTexture;if(k&&k.renderTarget===T&&G(k),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(_.__webglFramebuffer[ne]))for(let ue=0;ue<_.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(_.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(_.__webglFramebuffer[ne]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ne])}else{if(Array.isArray(_.__webglFramebuffer))for(let ne=0;ne<_.__webglFramebuffer.length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[ne]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ne=0;ne<_.__webglColorRenderbuffer.length;ne++)_.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ne]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const re=T.textures;for(let ne=0,ue=re.length;ne<ue;ne++){const de=n.get(re[ne]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),r.memory.textures--),n.remove(re[ne])}n.remove(T)}let H=0;function Z(){H=0}function ee(){return H}function we(T){H=T}function Re(){const T=H;return T>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,T}function X(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Me(T,_){const k=n.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const re=T.image;if(re===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(k,T,_);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function Ee(T,_){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Pt(k,T,_);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function De(T,_){const k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Pt(k,T,_);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function oe(T,_){const k=n.get(T);if(T.version>0&&k.__version!==T.version){Rt(k,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}const He={[Ti]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},ht={[zt]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[pr]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ge={[Dd]:i.NEVER,[pu]:i.ALWAYS,[Nd]:i.LESS,[hu]:i.LEQUAL,[Id]:i.EQUAL,[fu]:i.GEQUAL,[Ud]:i.GREATER,[Od]:i.NOTEQUAL};function ut(T,_){if(_.type===$n&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===_n||_.magFilter===pr||_.magFilter===ta||_.magFilter===fi||_.minFilter===_n||_.minFilter===pr||_.minFilter===ta||_.minFilter===fi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,He[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,He[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,He[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ge[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==ta&&_.minFilter!==fi||_.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function pt(T,_){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",N),P(_));const re=_.source;let ne=h.get(re);ne===void 0&&(ne={},h.set(re,ne));const ue=X(_);if(ue!==T.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ne[ue].usedTimes++;const de=ne[T.__cacheKey];de!==void 0&&(ne[T.__cacheKey].usedTimes--,de.usedTimes===0&&z(_)),T.__cacheKey=ue,T.__webglTexture=ne[ue].texture}return k}function Pe(T,_,k){return Math.floor(Math.floor(T/k)/_)}function Ut(T,_,k,re){const ue=T.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,re,_.data);else{ue.sort((C,te)=>C.start-te.start);let de=0;for(let C=1;C<ue.length;C++){const te=ue[de],K=ue[C],me=te.start+te.count,fe=Pe(K.start,_.width,4),xe=Pe(te.start,_.width,4);K.start<=me+1&&fe===xe&&Pe(K.start+K.count-1,_.width,4)===fe?te.count=Math.max(te.count,K.start+K.count-te.start):(++de,ue[de]=K)}ue.length=de+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let C=0,te=ue.length;C<te;C++){const K=ue[C],me=Math.floor(K.start/4),fe=Math.ceil(K.count/4),xe=me%_.width,Fe=Math.floor(me/_.width),We=fe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,xe,Fe,We,le,k,re,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Pt(T,_,k){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);const ne=pt(T,_),ue=_.source;t.bindTexture(re,T.__webglTexture,i.TEXTURE0+k);const de=n.get(ue);if(ue.version!==de.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const le=ct.getPrimaries(ct.workingColorSpace),Ne=_.colorSpace===ui?null:ct.getPrimaries(_.colorSpace),Ke=_.colorSpace===ui||le===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=M(_.image,!1,s.maxTextureSize);J=ze(_,J);const he=a.convert(_.format,_.colorSpace),C=a.convert(_.type);let te=w(_.internalFormat,he,C,_.normalized,_.colorSpace,_.isVideoTexture);ut(re,_);let K;const me=_.mipmaps,fe=_.isVideoTexture!==!0,xe=de.__version===void 0||ne===!0,Fe=ue.dataReady,We=b(_,J);if(_.isDepthTexture)te=g(_.format===pi,_.type),xe&&(fe?t.texStorage2D(i.TEXTURE_2D,1,te,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,te,J.width,J.height,0,he,C,null));else if(_.isDataTexture)if(me.length>0){fe&&xe&&t.texStorage2D(i.TEXTURE_2D,We,te,me[0].width,me[0].height);for(let le=0,Ne=me.length;le<Ne;le++)K=me[le],fe?Fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,he,C,K.data):t.texImage2D(i.TEXTURE_2D,le,te,K.width,K.height,0,he,C,K.data);_.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(i.TEXTURE_2D,We,te,J.width,J.height),Fe&&Ut(_,J,he,C)):t.texImage2D(i.TEXTURE_2D,0,te,J.width,J.height,0,he,C,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,te,me[0].width,me[0].height,J.depth);for(let le=0,Ne=me.length;le<Ne;le++)if(K=me[le],_.format!==Gn)if(he!==null)if(fe){if(Fe)if(_.layerUpdates.size>0){const Ke=mc(K.width,K.height,_.format,_.type);for(const be of _.layerUpdates){const gt=K.data.subarray(be*Ke/K.data.BYTES_PER_ELEMENT,(be+1)*Ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,be,K.width,K.height,1,he,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,J.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,K.width,K.height,J.depth,0,K.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,J.depth,he,C,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,K.width,K.height,J.depth,0,he,C,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{fe&&xe&&t.texStorage2D(i.TEXTURE_2D,We,te,me[0].width,me[0].height);for(let le=0,Ne=me.length;le<Ne;le++)K=me[le],_.format!==Gn?he!==null?fe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,K.width,K.height,0,K.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,he,C,K.data):t.texImage2D(i.TEXTURE_2D,le,te,K.width,K.height,0,he,C,K.data)}else if(_.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,te,J.width,J.height,J.depth),Fe)if(_.layerUpdates.size>0){const le=mc(J.width,J.height,_.format,_.type);for(const Ne of _.layerUpdates){const Ke=J.data.subarray(Ne*le/J.data.BYTES_PER_ELEMENT,(Ne+1)*le/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,J.width,J.height,1,he,C,Ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,C,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,J.width,J.height,J.depth,0,he,C,J.data);else if(_.isData3DTexture)fe?(xe&&t.texStorage3D(i.TEXTURE_3D,We,te,J.width,J.height,J.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,C,J.data)):t.texImage3D(i.TEXTURE_3D,0,te,J.width,J.height,J.depth,0,he,C,J.data);else if(_.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(i.TEXTURE_2D,We,te,J.width,J.height);else{let le=J.width,Ne=J.height;for(let Ke=0;Ke<We;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,te,le,Ne,0,he,C,null),le>>=1,Ne>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),J.parentNode!==le){le.appendChild(J),p.add(_),le.onpaint=Ne=>{const Ke=Ne.changedElements;for(const be of p)Ke.includes(be.image)&&(be.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{const Ke=i.RGBA,be=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,be,gt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(fe&&xe){const le=Ve(me[0]);t.texStorage2D(i.TEXTURE_2D,We,te,le.width,le.height)}for(let le=0,Ne=me.length;le<Ne;le++)K=me[le],fe?Fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,he,C,K):t.texImage2D(i.TEXTURE_2D,le,te,he,C,K);_.generateMipmaps=!1}else if(fe){if(xe){const le=Ve(J);t.texStorage2D(i.TEXTURE_2D,We,te,le.width,le.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,C,J)}else t.texImage2D(i.TEXTURE_2D,0,te,he,C,J);A(_)&&_.mipmapsAutoUpdate===!0&&y(re),de.__version=ue.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Rt(T,_,k){if(_.image.length!==6)return;const re=pt(T,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);const ue=n.get(ne);if(ne.version!==ue.__version||re===!0){t.activeTexture(i.TEXTURE0+k);const de=ct.getPrimaries(ct.workingColorSpace),j=_.colorSpace===ui?null:ct.getPrimaries(_.colorSpace),J=_.colorSpace===ui||de===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const he=_.isCompressedTexture||_.image[0].isCompressedTexture,C=_.image[0]&&_.image[0].isDataTexture,te=[];for(let be=0;be<6;be++)!he&&!C?te[be]=M(_.image[be],!0,s.maxCubemapSize):te[be]=C?_.image[be].image:_.image[be],te[be]=ze(_,te[be]);const K=te[0],me=a.convert(_.format,_.colorSpace),fe=a.convert(_.type);let xe=w(_.internalFormat,me,fe,_.normalized,_.colorSpace);const Fe=_.isVideoTexture!==!0,We=ue.__version===void 0||re===!0,le=ne.dataReady;let Ne=b(_,K);ut(i.TEXTURE_CUBE_MAP,_);let Ke;if(_.isDepthTexture){if(xe=g(_.format===pi,_.type),We)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,K.width,K.height,0,me,fe,null)}else if(he){Fe&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,xe,K.width,K.height);for(let be=0;be<6;be++){Ke=te[be].mipmaps;for(let gt=0;gt<Ke.length;gt++){const Bt=Ke[gt];_.format!==Gn?me!==null?Fe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt,0,0,Bt.width,Bt.height,me,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt,xe,Bt.width,Bt.height,0,Bt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt,0,0,Bt.width,Bt.height,me,fe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt,xe,Bt.width,Bt.height,0,me,fe,Bt.data)}}}else{if(Ke=_.mipmaps,Fe&&We){Ke.length>0&&Ne++;const be=Ve(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,xe,be.width,be.height)}for(let be=0;be<6;be++)if(C){Fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,te[be].width,te[be].height,me,fe,te[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,te[be].width,te[be].height,0,me,fe,te[be].data);for(let gt=0;gt<Ke.length;gt++){const On=Ke[gt].image[be].image;Fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt+1,0,0,On.width,On.height,me,fe,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt+1,xe,On.width,On.height,0,me,fe,On.data)}}else{Fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me,fe,te[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,me,fe,te[be]);for(let gt=0;gt<Ke.length;gt++){const Bt=Ke[gt];Fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt+1,0,0,me,fe,Bt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,gt+1,xe,me,fe,Bt.image[be])}}}A(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=ne.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function rt(T,_,k,re,ne,ue){const de=a.convert(k.format,k.colorSpace),j=a.convert(k.type),J=w(k.internalFormat,de,j,k.normalized,k.colorSpace),he=n.get(_),C=n.get(k);if(C.__renderTarget=_,!he.__hasExternalTextures){const te=Math.max(1,_.width>>ue),K=Math.max(1,_.height>>ue);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,J,te,K,_.depth,0,de,j,null):t.texImage2D(ne,ue,J,te,K,0,de,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,C.__webglTexture,0,St(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,C.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(T,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const re=_.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ue=g(_.stencilBuffer,ne),de=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(_),ue,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(_),ue,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ue,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,T)}else{const re=_.textures;for(let ne=0;ne<re.length;ne++){const ue=re[ne],de=a.convert(ue.format,ue.colorSpace),j=a.convert(ue.type),J=w(ue.internalFormat,de,j,ue.normalized,ue.colorSpace);ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(_),J,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(T,_,k){const re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(_.depthTexture);ne.__renderTarget=_;const ue=re?_.depthTexture.image[0]:_.depthTexture.image;(!ne.__webglTexture||ue.width!==_.width||ue.height!==_.height)&&(ue.width=_.width,ue.height=_.height,_.depthTexture.needsUpdate=!0),re?oe(_.depthTexture,0):Me(_.depthTexture,0);const de=ne.__webglTexture,j=St(_),J=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,he=_.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ai)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,de,0);else if(_.depthTexture.format===pi)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,de,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(T){const _=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const re=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){const ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=re}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let re=0;re<6;re++)It(_.__webglFramebuffer[re],T,re);else T.texture.mipmaps.length>0?It(_.__webglFramebuffer[0],T,0):It(_.__webglFramebuffer,T,0);else if(k){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),on(_.__webglDepthbuffer[re],T,!1);else{const ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),on(_.__webglDepthbuffer,T,!1);else{const ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(T,_,k){const re=n.get(T);_!==void 0&&rt(re.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Wt(T)}function Qt(T){const _=T.texture,k=n.get(T),re=n.get(_);T.addEventListener("dispose",U),P(T);const ne=T.textures,ue=T.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(de||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,r.memory.textures++),ue){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let J=0;J<_.mipmaps.length;J++)k.__webglFramebuffer[j][J]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(_.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(de)for(let j=0,J=ne.length;j<J;j++){const he=n.get(ne[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),r.memory.textures++)}if(T.samples>0&&ve(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const J=ne[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);const he=a.convert(J.format,J.colorSpace),C=a.convert(J.type),te=w(J.internalFormat,he,C,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),K=St(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),on(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ut(i.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)rt(k.__webglFramebuffer[j][J],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else rt(k.__webglFramebuffer[j],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(de){for(let j=0,J=ne.length;j<J;j++){const he=ne[j],C=n.get(he);let te=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,C.__webglTexture),ut(te,he),rt(k.__webglFramebuffer,T,he,i.COLOR_ATTACHMENT0+j,te,0),A(he)&&y(te)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,re.__webglTexture),ut(j,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)rt(k.__webglFramebuffer[J],T,_,i.COLOR_ATTACHMENT0,j,J);else rt(k.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,j,0);A(_)?y(j):_.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Wt(T)}function O(T){const _=T.textures;for(let k=0,re=_.length;k<re;k++){const ne=_[k];if(A(ne)&&ne.mipmapsAutoUpdate===!0){const ue=E(T),de=n.get(ne).__webglTexture;t.bindTexture(ue,de),y(ue),t.unbindTexture()}}}const $t=[];function vt(T){if(T.samples>0){if(ve(T)===!1){const _=T.textures,k=T.width,re=T.height;let ne=i.COLOR_BUFFER_BIT;const ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(T),j=_.length>1;if(j)for(let he=0;he<_.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<_.length;he++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);const C=n.get(_[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,k,re,0,0,k,re,ne,i.NEAREST),u===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+he),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$t.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<_.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);const C=n.get(_[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&u){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function St(T){return Math.min(s.maxSamples,T.samples)}function ve(T){const _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function wt(T){const _=r.render.frame;l.get(T)!==_&&(l.set(T,_),T.update())}function ze(T,_){const k=T.colorSpace,re=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Za&&k!==ui&&(ct.getTransfer(k)===bt?(re!==Gn||ne!==En)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",k)),_}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=Z,this.getTextureUnits=ee,this.setTextureUnits=we,this.setTexture2D=Me,this.setTexture2DArray=Ee,this.setTexture3D=De,this.setTextureCube=oe,this.rebindTextures=Jt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ve,this.dispose=F}function Ag(i,e){function t(n,s=ui){let a;const r=ct.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===ru)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===du)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===za||n===ka||n===Ha||n===Ga)if(r===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===ho||n===fo||n===po)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===uo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===vo||n===xo||n===_o||n===Ya||n===Mo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===mo||n===go)return r===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return a.COMPRESSED_R11_EAC;if(n===_o)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return a.COMPRESSED_RG11_EAC;if(n===Mo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===yo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Do||n===No||n===Io)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===So)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return r===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Oo||n===Fo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Uo)return r===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===zo||n===Ka||n===ko)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Bo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new it({vertexShader:Rg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Ci{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",u=1,c=null,l=null,p=null,d=null,h=null,v=null;const x=typeof XRWebGLBinding<"u",m=new Pg,f={},M=t.getContextAttributes();let A=null,y=null;const E=[],w=[],g=new Le;let b=null,P=null;const R=new In;R.viewport=new At;const N=new In;N.viewport=new At;const U=[R,N],G=new kh;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Me=E[X];return Me===void 0&&(Me=new Sr,E[X]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(X){let Me=E[X];return Me===void 0&&(Me=new Sr,E[X]=Me),Me.getGripSpace()},this.getHand=function(X){let Me=E[X];return Me===void 0&&(Me=new Sr,E[X]=Me),Me.getHandSpace()};function q(X){const Me=w.indexOf(X.inputSource);if(Me===-1)return;const Ee=E[Me];Ee!==void 0&&(Ee.update(X.inputSource,X.frame,c||r),Ee.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let X=0;X<E.length;X++){const Me=w[X];Me!==null&&(w[X]=null,E[X].disconnect(Me))}L=null,F=null,m.reset();for(const X in f)delete f[X];if(e.setRenderTarget(A),h=null,d=null,p=null,s=null,y=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),P!==null){const X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,De=null,oe=null;M.depth&&(oe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?pi:Ai,De=M.stencil?Vi:ei);const He={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Kt(d.textureWidth,d.textureHeight,{format:Gn,type:En,depthTexture:new Xi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Kt(h.framebufferWidth,h.framebufferHeight,{format:Gn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),c=null,r=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(X){for(let Me=0;Me<X.removed.length;Me++){const Ee=X.removed[Me],De=w.indexOf(Ee);De>=0&&(w[De]=null,E[De].disconnect(Ee))}for(let Me=0;Me<X.added.length;Me++){const Ee=X.added[Me];let De=w.indexOf(Ee);if(De===-1){for(let He=0;He<E.length;He++)if(He>=w.length){w.push(Ee),De=He;break}else if(w[He]===null){w[He]=Ee,De=He;break}if(De===-1)break}const oe=E[De];oe&&oe.connect(Ee)}}function H(X,Me){Me===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Me.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Me=X.near,Ee=X.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),G.near=N.near=R.near=Me,G.far=N.far=R.far=Ee,(L!==G.near||F!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,F=G.far),G.layers.mask=X.layers.mask|6,R.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;const De=X.parent,oe=G.cameras;H(G,De);for(let He=0;He<oe.length;He++)H(oe[He],De);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),Z(X,G,De)};function Z(X,Me,Ee){Ee===null?X.matrix.copy(Me.matrixWorld):(X.matrix.copy(Ee.matrixWorld),X.matrix.invert(),X.matrix.multiply(Me.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Me.projectionMatrix),X.projectionMatrixInverse.copy(Me.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&h===null))return u},this.setFoveation=function(X){u=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(X){return f[X]};let ee=null;function we(X,Me){if(l=Me.getViewerPose(c||r),v=Me,l!==null){const Ee=l.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let De=!1;Ee.length!==G.cameras.length&&(G.cameras.length=0,De=!0);for(let Ge=0;Ge<Ee.length;Ge++){const ut=Ee[Ge];let pt=null;if(h!==null)pt=h.getViewport(ut);else{const Ut=p.getViewSubImage(d,ut);pt=Ut.viewport,Ge===0&&(e.setRenderTargetTextures(y,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(y))}let Pe=U[Ge];Pe===void 0&&(Pe=new In,Pe.layers.enable(Ge),Pe.viewport=new At,U[Ge]=Pe),Pe.matrix.fromArray(ut.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ut.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(pt.x,pt.y,pt.width,pt.height),Ge===0&&(G.matrix.copy(Pe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),De===!0&&G.cameras.push(Pe)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();const Ge=p.getDepthInformation(Ee[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let Ge=0;Ge<Ee.length;Ge++){const ut=Ee[Ge].camera;if(ut){let pt=f[ut];pt||(pt=new Au,f[ut]=pt);const Pe=p.getCameraImage(ut);pt.sourceTexture=Pe}}}}for(let Ee=0;Ee<E.length;Ee++){const De=w[Ee],oe=E[Ee];De!==null&&oe!==void 0&&oe.update(De,Me,c||r)}ee&&ee(X,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),v=null}const Re=new Iu;Re.setAnimationLoop(we),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}}const Dg=new yt,Wu=new Je;Wu.set(-1,0,0,0,1,0,0,0,1);function Ng(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ru(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,A,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),p(m,f)):f.isMeshPhongMaterial?(a(m,f),l(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&h(m,f,y)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),x(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?u(m,f,M,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===fn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===fn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),A=M.envMap,y=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function u(m,f,M,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,e,t,n){let s={},a={};function r(M,A){const y=A.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,A){let y=s[M.id];y===void 0&&(v(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));const E=A.program;n.updateUBOMapping(M,E);const w=e.render.frame;a[M.id]!==w&&(c(M),a[M.id]=w)}function u(M){const A=i.createBuffer(),y=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){const A=s[M.id],y=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,g=y.length;w<g;w++){const b=y[w];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)l(b[P],w,P,E);else l(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,A,y,E){if(d(M,A,y,E)===!0){const w=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){const R=g[P],N=x(R,!0);p(R,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function p(M,A,y){typeof M=="number"||typeof M=="boolean"?A[y]=M:M.isMatrix3?(A[y]=M.elements[0],A[y+1]=M.elements[1],A[y+2]=M.elements[2],A[y+3]=0,A[y+4]=M.elements[3],A[y+5]=M.elements[4],A[y+6]=M.elements[5],A[y+7]=0,A[y+8]=M.elements[6],A[y+9]=M.elements[7],A[y+10]=M.elements[8],A[y+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-y),y):M.toArray(A,y)}function d(M,A,y,E){const w=M.value,g=A+"_"+y;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);const b=E[g];let P=!1;for(let R=0;R<w.length;R++)h(w[R],b,R)===!0&&(P=!0);return P}return h(w,E,g)}function h(M,A,y){if(A[y]===void 0)return typeof M=="number"||typeof M=="boolean"?A[y]=M:ArrayBuffer.isView(M)?A[y]=M.slice():A[y]=M.clone(),!0;{const E=A[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function v(M){const A=M.uniforms;let y=0;const E=16;for(let g=0,b=A.length;g<b;g++){const P=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,N=P.length;R<N;R++){const U=P[R],G=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(A[g])||Array.isArray(U.value);let F=y;for(let z=0,se=G.length;z<se;z++){const H=G[z],Z=x(H,L),ee=y%E,we=ee%Z.boundary,Re=ee+we;y+=we,Re!==0&&E-Re<Z.storage&&(y+=E-Re),z===0&&(F=y),y+=Z.storage}const q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}const w=y%E;return w>0&&(y+=E-w),M.__size=y,M.__cache={},this}function x(M,A){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){const A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete a[A.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);s={},a={}}return{bind:r,update:o,dispose:f}}const Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kn=null;function Og(){return Kn===null&&(Kn=new ar(Ug,16,16,Wi,Vt),Kn.name="DFG_LUT",Kn.minFilter=_n,Kn.magFilter=_n,Kn.wrapS=hi,Kn.wrapT=hi,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}class Fg{constructor(e={}){const{canvas:t=zd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=En}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;const x=h,m=new Set([ml,pl,fl]),f=new Set([En,ei,Gs,Vi,dl,hl]),M=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const g=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,G=null,L=null,F=null;this._outputColorSpace=Rn;let q=0,z=0,se=null,H=-1,Z=null;const ee=new At,we=new At;let Re=null;const X=new tt(0);let Me=0,Ee=t.width,De=t.height,oe=1,He=null,ht=null;const Ge=new At(0,0,Ee,De),ut=new At(0,0,Ee,De);let pt=!1;const Pe=new qs,Ut=new _l;let Pt=!1,Rt=!1;const rt=new yt,on=new D,It=new At,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Qt(){return se===null?oe:1}let O=n;function $t(S,I){return t.getContext(S,I)}let vt,St,ve,wt,ze,Ve,T,_,k,re,ne,ue,de,j,J,he,C,te,K,me,fe,xe,Fe;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nl}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){const I="webgl2";if(O=$t(I,S),O===null)throw $t(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(S){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),_t("WebGLRenderer: "+S.message),S}function We(){vt=new km(O),vt.init(),fe=new Ag(O,vt),St=new Cm(O,vt,e,fe),ve=new wg(O,vt),St.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),G=O.createFramebuffer(),L=O.createFramebuffer(),F=O.createFramebuffer(),wt=new Vm(O),ze=new dg,Ve=new Tg(O,vt,ve,ze,St,fe,wt),T=new zm(R),_=new Wh(O),xe=new Am(O,_),k=new Hm(O,_,wt,xe),re=new Xm(O,k,_,xe,wt),te=new Wm(O,St,Ve),J=new Pm(ze),ne=new ug(R,T,vt,St,xe,J),ue=new Ng(R,ze),de=new fg,j=new _g(vt),C=new Tm(R,T,ve,re,v,u),he=new Eg(R,re,St),Fe=new Ig(O,wt,St,ve),K=new Rm(O,vt,wt),me=new Gm(O,vt,wt),wt.programs=ne.programs,R.capabilities=St,R.extensions=vt,R.properties=ze,R.renderLists=de,R.shadowMap=he,R.state=ve,R.info=wt}x!==En&&(P=new Ym(x,t.width,t.height,o,s,a));const le=new Lg(R,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const S=vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(S){S!==void 0&&(oe=S,this.setSize(Ee,De,!1))},this.getSize=function(S){return S.set(Ee,De)},this.setSize=function(S,I,Y=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,De=I,t.width=Math.floor(S*oe),t.height=Math.floor(I*oe),Y===!0&&(t.style.width=S+"px",t.style.height=I+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Ee*oe,De*oe).floor()},this.setDrawingBufferSize=function(S,I,Y){Ee=S,De=I,oe=Y,t.width=Math.floor(S*Y),t.height=Math.floor(I*Y),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(x===En){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ee)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,I,Y,V){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,I,Y,V),ve.viewport(ee.copy(Ge).multiplyScalar(Qt()).round())},this.getScissor=function(S){return S.copy(ut)},this.setScissor=function(S,I,Y,V){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,I,Y,V),ve.scissor(we.copy(ut).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){ve.setScissorTest(pt=S)},this.setOpaqueSort=function(S){He=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,Y=!0){let V=0;if(S){let W=!1;if(se!==null){const ye=se.texture.format;W=m.has(ye)}if(W){const ye=se.texture.type,Ie=f.has(ye),Se=C.getClearColor(),Ce=C.getClearAlpha(),Be=Se.r,Qe=Se.g,ot=Se.b;Ie?(M[0]=Be,M[1]=Qe,M[2]=ot,M[3]=Ce,O.clearBufferuiv(O.COLOR,0,M)):(A[0]=Be,A[1]=Qe,A[2]=ot,A[3]=Ce,O.clearBufferiv(O.COLOR,0,A))}else V|=O.COLOR_BUFFER_BIT}I&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),C.dispose(),de.dispose(),j.dispose(),Ve.dispose(),ze.dispose(),T.dispose(),re.dispose(),k.dispose(),xe.dispose(),Fe.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",pe),le.removeEventListener("sessionend",_e),Q.stop()};function Ne(S){S.preventDefault(),Hl("WebGLRenderer: Context Lost."),N=!0}function Ke(){Hl("WebGLRenderer: Context Restored."),N=!1;const S=wt.autoReset,I=he.enabled,Y=he.autoUpdate,V=he.needsUpdate,W=he.type;We(),wt.autoReset=S,he.enabled=I,he.autoUpdate=Y,he.needsUpdate=V,he.type=W}function be(S){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function gt(S){const I=S.target;I.removeEventListener("dispose",gt),Bt(I)}function Bt(S){On(S),ze.remove(S)}function On(S){const I=ze.get(S).programs;I!==void 0&&(I.forEach(function(Y){ne.releaseProgram(Y)}),S.isShaderMaterial&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,Y,V,W,ye){I===null&&(I=Wt);const Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=$e(S,I,Y,V,W);ve.setMaterial(V,Ie);let Ce=Y.index,Be=1;if(V.wireframe===!0){if(Ce=k.getWireframeAttribute(Y),Ce===void 0)return;Be=2}const Qe=Y.drawRange,ot=Y.attributes.position;let Ue=Qe.start*Be,lt=(Qe.start+Qe.count)*Be;ye!==null&&(Ue=Math.max(Ue,ye.start*Be),lt=Math.min(lt,(ye.start+ye.count)*Be)),Ce!==null?(Ue=Math.max(Ue,0),lt=Math.min(lt,Ce.count)):ot!=null&&(Ue=Math.max(Ue,0),lt=Math.min(lt,ot.count));const kt=lt-Ue;if(kt<0||kt===1/0)return;xe.setup(W,V,Se,Y,Ce);let Ct,Tt=K;if(Ce!==null&&(Ct=_.get(Ce),Tt=me,Tt.setIndex(Ct)),W.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*Qt()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(W.isLine){let ln=V.linewidth;ln===void 0&&(ln=1),ve.setLineWidth(ln*Qt()),W.isLineSegments?Tt.setMode(O.LINES):W.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else W.isPoints?Tt.setMode(O.POINTS):W.isSprite&&Tt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ln=W._multiDrawStarts,Oe=W._multiDrawCounts,mn=W._multiDrawCount,xt=Ce?_.get(Ce).bytesPerElement:1,Di=ze.get(V).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Di.setValue(O,"_gl_DrawID",cn),Tt.render(ln[cn]/xt,Oe[cn])}else if(W.isInstancedMesh)Tt.renderInstances(Ue,kt,W.count);else if(Y.isInstancedBufferGeometry){const ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,ln);Tt.renderInstances(Ue,kt,Oe)}else Tt.render(Ue,kt)};function B(S,I,Y,V){U!==null&&S.isNodeMaterial&&U.setObject(V,S),Pt===!0&&J.setState(S,Y,!1),S.transparent===!0&&S.side===yn&&S.forceSinglePass===!1?(S.side=fn,S.needsUpdate=!0,ke(S,I,V),S.side=Gi,S.needsUpdate=!0,ke(S,I,V),S.side=yn):ke(S,I,V)}this.compile=function(S,I,Y=null){Y===null&&(Y=S),U!==null&&U.renderStart(S,I,Y),w=j.get(Y),w.init(I),b.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,Rt),Pt===!0&&J.setGlobalState(this.clippingPlanes,I),U!==null&&he.render(w.state.shadowsArray,Y,I);const V=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){const Se=ye[Ie];B(Se,Y,I,W),V.add(Se)}else B(ye,Y,I,W),V.add(ye)}),w=b.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(S,I,Y=null){const V=this.compile(S,I,Y);return new Promise(W=>{function ye(){if(V.forEach(function(Ie){const Ce=ze.get(Ie).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Ie)}),V.size===0){W(S);return}setTimeout(ye,10)}vt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ie=null;function $(S){ie&&ie(S)}function pe(){Q.stop()}function _e(){Q.start()}const Q=new Iu;Q.setAnimationLoop($),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(S){ie=S,le.setAnimationLoop(S),S===null?Q.stop():Q.start()},le.addEventListener("sessionstart",pe),le.addEventListener("sessionend",_e),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(S,I);const Y=le.enabled===!0&&le.isPresenting===!0,V=P!==null&&(se===null||Y)&&P.begin(R,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(I),I=le.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,I,se),w=j.get(S,b.length),w.init(I),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),rt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ut.setFromArrayCamera(I):Pe.setFromProjectionMatrix(rt,Vn,I.reversedDepth),Rt=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,Rt),E=de.get(S,g.length),E.init(),g.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ie=R.xr.getDepthSensingMesh();Ie!==null&&Te(Ie,I,-1/0,R.sortObjects)}Te(S,I,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(He,ht),Jt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Jt&&C.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&J.beginShadows();const W=w.state.shadowsArray;if(he.render(W,S,I),Pt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){const Ie=E.opaque,Se=E.transmissive;if(w.setupLights(),I.isArrayCamera){const Ce=I.cameras;if(Se.length>0)for(let Be=0,Qe=Ce.length;Be<Qe;Be++){const ot=Ce[Be];Xe(Ie,Se,S,ot)}Jt&&C.render(S);for(let Be=0,Qe=Ce.length;Be<Qe;Be++){const ot=Ce[Be];Ze(E,S,ot,ot.viewport)}}else Se.length>0&&Xe(Ie,Se,S,I),Jt&&C.render(S),Ze(E,S,I)}se!==null&&z===0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se)),V&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,I),xe.resetDefaultState(),H=-1,Z=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),Pt===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,U!==null&&U.renderEnd()};function Te(S,I,Y,V){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const Ie=I.isArrayCamera?Ut:Pe;if(!S.frustumCulled||S.intersectsFrustum(Ie)){V&&It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(rt);const Se=re.update(S),Ce=S.material;Ce.visible&&E.push(S,Se,Ce,Y,It.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const Ie=I.isArrayCamera?Ut:Pe;if(!S.frustumCulled||S.intersectsFrustum(Ie)){const Se=re.update(S),Ce=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),It.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),It.copy(Se.boundingSphere.center)),It.applyMatrix4(S.matrixWorld).applyMatrix4(rt)),Array.isArray(Ce)){const Be=Se.groups;for(let Qe=0,ot=Be.length;Qe<ot;Qe++){const Ue=Be[Qe],lt=Ce[Ue.materialIndex];lt&&lt.visible&&E.push(S,Se,lt,Y,It.z,Ue,I)}}else Ce.visible&&E.push(S,Se,Ce,Y,It.z,null,I)}}}const ye=S.children;for(let Ie=0,Se=ye.length;Ie<Se;Ie++)Te(ye[Ie],I,Y,V)}function Ze(S,I,Y,V){const{opaque:W,transmissive:ye,transparent:Ie}=S;w.setupLightsView(Y),Pt===!0&&J.setGlobalState(R.clippingPlanes,Y),V&&ve.viewport(ee.copy(V)),W.length>0&&ae(W,I,Y),ye.length>0&&ae(ye,I,Y),Ie.length>0&&ae(Ie,I,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Xe(S,I,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const Ue=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Kt(1,1,{generateMipmaps:!0,type:Ue?Vt:En,minFilter:fi,samples:Math.max(4,St.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const ye=w.state.transmissionRenderTarget[V.id],Ie=V.viewport||ee;ye.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);const Se=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(X),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),Jt&&C.render(Y);const Qe=R.toneMapping;R.toneMapping=mi;const ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Pt===!0&&J.setGlobalState(R.clippingPlanes,V),ae(S,Y,V),Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let lt=0,kt=I.length;lt<kt;lt++){const Ct=I[lt],{object:Tt,geometry:ln,material:Oe,group:mn}=Ct;if(Oe.side===yn&&Tt.layers.test(V.layers)){const xt=Oe.side;Oe.side=fn,Oe.needsUpdate=!0,ce(Tt,Y,V,ln,Oe,mn),Oe.side=xt,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye))}R.setRenderTarget(Se,Ce,Be),R.setClearColor(X,Me),ot!==void 0&&(V.viewport=ot),R.toneMapping=Qe}function ae(S,I,Y){const V=I.isScene===!0?I.overrideMaterial:null;for(let W=0,ye=S.length;W<ye;W++){const Ie=S[W],{object:Se,geometry:Ce,group:Be}=Ie;let Qe=Ie.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),Se.layers.test(Y.layers)&&ce(Se,I,Y,Ce,Qe,Be)}}function ce(S,I,Y,V,W,ye){U!==null&&W.isNodeMaterial&&U.setObject(S,W),S.onBeforeRender(R,I,Y,V,W,ye),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(R,I,Y,V,S,ye),W.transparent===!0&&W.side===yn&&W.forceSinglePass===!1?(W.side=fn,W.needsUpdate=!0,R.renderBufferDirect(Y,I,V,W,S,ye),W.side=Gi,W.needsUpdate=!0,R.renderBufferDirect(Y,I,V,W,S,ye),W.side=yn):R.renderBufferDirect(Y,I,V,W,S,ye),S.onAfterRender(R,I,Y,V,W,ye)}function ge(S){let I=0;for(const Y of S)Y.texture!==null&&I++;return I}function ke(S,I,Y){I.isScene!==!0&&(I=Wt);const V=ze.get(S),W=w.state.lights,ye=w.state.shadowsArray,Ie=W.state.version,Se=ne.getParameters(S,W.state,ye,I,Y,w.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(Se);let Be=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;const Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=T.get(S.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",gt),Be=new Map,V.programs=Be,V.programVariants=new Map);let ot=Be.get(Ce);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Ie)return dt(S,Se),ot}else Se.uniforms=ne.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,Y,Se),S.onBeforeCompile(Se,R),ot=ne.acquireProgram(Se,Ce),Be.set(Ce,ot),V.uniforms=Se.uniforms;const Ue=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=J.uniform),dt(S,Se),V.needsLights=Ln(S),V.lightsStateVersion=Ie,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=ge(w.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function ft(S,I,Y,V,W){const ye=ze.get(S),Ie=ye.currentProgram.id+","+V+","+W;let Se=ye.programVariants.get(Ie);return Se===void 0?(Se=ke(S,I,Y),ye.programVariants.set(Ie,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=W),Se}function qe(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Wa.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function dt(S,I){const Y=ze.get(S);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function $e(S,I,Y,V,W){I.isScene!==!0&&(I=Wt),Ve.resetTextureUnits();const ye=I.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,Se=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ct.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=T.get(V.envMap||Ie,Ce),Qe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,kt=!!Y.morphAttributes.color;let Ct=mi;V.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ct=R.toneMapping);const Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=Tt!==void 0?Tt.length:0,Oe=ze.get(V),mn=w.state.lights;if(Pt===!0&&(Rt===!0||S!==Z)){const Ot=S===Z&&V.id===H;J.setState(V,S,Ot)}let xt=!1,Di=!1;V.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==mn.state.version||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==Be||V.fog===!0&&Oe.fog!==ye||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==J.numPlanes||Oe.numIntersection!==J.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==ot||Oe.morphTargets!==Ue||Oe.morphNormals!==lt||Oe.morphColors!==kt||Oe.morphTargetsCount!==ln||Oe.numLightProbeGrids!==ge(w.state.lightProbeGridArray)?xt=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==Ct)&&(Di=!0):(xt=!0,Oe.__version=V.version);let cn=Oe.currentProgram;(xt===!0||Di===!0)&&(cn=Di===!0?ft(V,I,W,Se,Ct):ke(V,I,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,cn,Oe));let ea=!1,vi=!1,Ni=!1;const mt=cn.getUniforms(),an=Oe.uniforms;if(ve.useProgram(cn.program)&&(ea=!0,vi=!0,Ni=!0),V.id!==H&&(H=V.id,vi=!0),ea||Z!==S){ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",S.projectionMatrix),mt.setValue(O,"viewMatrix",S.matrixWorldInverse);const en=mt.map.cameraPosition;en!==void 0&&en.setValue(O,on.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,vi=!0,Ni=!0)}if(Oe.needsLights&&(mn.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",mn.state.sunShadowMap,Ve),mn.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,Ve),mn.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",mn.state.spotShadowMap,Ve),mn.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",mn.state.pointShadowMap,Ve)),W.isSkinnedMesh){mt.setOptional(O,W,"bindMatrix"),mt.setOptional(O,W,"bindMatrixInverse");const Ot=W.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),mt.setValue(O,"boneTexture",Ot.boneTexture,Ve))}W.isBatchedMesh&&(mt.setOptional(O,W,"batchingTexture"),mt.setValue(O,"batchingTexture",W._matricesTexture,Ve),mt.setOptional(O,W,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",W._indirectTexture,Ve),mt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",W._colorsTexture,Ve));const Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&te.update(W,Y,cn),(vi||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,mt.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(an.envMapIntensity.value=I.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Og()),vi){if(mt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Mn(an,Ni),ye&&V.fog===!0&&ue.refreshFogUniforms(an,ye),ue.refreshMaterialUniforms(an,V,oe,De,w.state.transmissionRenderTarget[S.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Ot=y;let en=0;for(const ni of w.state.lightProbeGridArray)ni.texture!==null&&(Ot.textures[en]=ni.texture,Ot.min[en]=ni.boundingBox.min,Ot.max[en]=ni.boundingBox.max,Ot.resolution[en]=ni.resolution,en++);for(const ni in Ot)Ot[ni].length=en;an.probesSH.value=Ot.textures,an.probesMin.value=Ot.min,an.probesMax.value=Ot.max,an.probesResolution.value=Ot.resolution}Wa.upload(O,qe(Oe),an,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Wa.upload(O,qe(Oe),an,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(O,"center",W.center),mt.setValue(O,"modelViewMatrix",W.modelViewMatrix),mt.setValue(O,"normalMatrix",W.normalMatrix),mt.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Ot=V.uniformsGroups;for(let en=0,ni=Ot.length;en<ni;en++){const Ul=Ot[en];Fe.update(Ul,cn),Fe.bind(Ul,cn)}}return cn}function Mn(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Ln(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,I,Y){const V=ze.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ze.get(S.texture).__webglTexture=I,ze.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const Y=ze.get(S);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,Y=0){se=S,q=I,z=Y;let V=null,W=!1,ye=!1;if(S){const Se=ze.get(S);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),ee.copy(S.viewport),we.copy(S.scissor),Re=S.scissorTest,ve.viewport(ee),ve.scissor(we),ve.setScissorTest(Re),H=-1;return}else if(Se.__webglFramebuffer===void 0)Ve.setupRenderTarget(S);else if(Se.__hasExternalTextures)Ve.rebindTextures(S,ze.get(S.texture).__webglTexture,ze.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Qe=S.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&ze.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(S)}}const Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);const Be=ze.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?V=Be[I][Y]:V=Be[I],W=!0):S.samples>0&&Ve.useMultisampledRTT(S)===!1?V=ze.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[Y]:V=Be,ee.copy(S.viewport),we.copy(S.scissor),Re=S.scissorTest}else ee.copy(Ge).multiplyScalar(oe).floor(),we.copy(ut).multiplyScalar(oe).floor(),Re=pt;if(Y!==0&&(V=G),ve.bindFramebuffer(O.FRAMEBUFFER,V)&&ve.drawBuffers(S,V),ve.viewport(ee),ve.scissor(we),ve.setScissorTest(Re),W){const Se=ze.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,Y)}else if(ye){const Se=I;for(let Ce=0;Ce<S.textures.length;Ce++){const Be=ze.get(S.textures[Ce]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,Y,Se)}}else if(S!==null&&Y!==0){const Se=ze.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,Y)}H=-1};function Sn(S){const I=ze.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=St.textureFormatReadable(S.format),I.__typeReadable=St.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,Y,V,W,ye,Ie,Se=0){if(!(S&&S.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ve.bindFramebuffer(O.FRAMEBUFFER,Ce);try{const Be=S.textures[Se],Qe=Be.format,ot=Be.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const Ue=Sn(Be);if(Ue.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-V&&Y>=0&&Y<=S.height-W&&O.readPixels(I,Y,V,W,fe.convert(Qe),fe.convert(ot),ye)}finally{const Be=se!==null?ze.get(se).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,I,Y,V,W,ye,Ie,Se=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(I>=0&&I<=S.width-V&&Y>=0&&Y<=S.height-W){ve.bindFramebuffer(O.FRAMEBUFFER,Ce);const Be=S.textures[Se],Qe=Be.format,ot=Be.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const Ue=Sn(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(I,Y,V,W,fe.convert(Qe),fe.convert(ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const kt=se!==null?ze.get(se).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,kt);const Ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await kd(O,Ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(lt),O.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,Y=0){const V=Math.pow(2,-Y),W=Math.floor(S.image.width*V),ye=Math.floor(S.image.height*V),Ie=I!==null?I.x:0,Se=I!==null?I.y:0;Ve.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ie,Se,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(S,I,Y=null,V=null,W=0,ye=0){let Ie,Se,Ce,Be,Qe,ot,Ue,lt,kt;const Ct=S.isCompressedTexture?S.mipmaps[ye]:S.image;if(Y!==null)Ie=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Qe=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{const mt=Math.pow(2,-W);Ie=Math.floor(Ct.width*mt),Se=Math.floor(Ct.height*mt),S.isDataArrayTexture?Ce=Ct.depth:S.isData3DTexture?Ce=Math.floor(Ct.depth*mt):Ce=1,Be=0,Qe=0,ot=0}V!==null?(Ue=V.x,lt=V.y,kt=V.z):(Ue=0,lt=0,kt=0);const Tt=fe.convert(I.format),ln=fe.convert(I.type);let Oe;I.isData3DTexture?(Ve.setTexture3D(I,0),Oe=O.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ve.setTexture2DArray(I,0),Oe=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(I,0),Oe=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,I.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,I.unpackAlignment);const mn=ve.getParameter(O.UNPACK_ROW_LENGTH),xt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Di=ve.getParameter(O.UNPACK_SKIP_PIXELS),cn=ve.getParameter(O.UNPACK_SKIP_ROWS),ea=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);const vi=S.isDataArrayTexture||S.isData3DTexture,Ni=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const mt=ze.get(S),an=ze.get(I),Fn=ze.get(mt.__renderTarget),Ot=ze.get(an.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let en=0;en<Ce;en++)vi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(S).__webglTexture,W,ot+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,ye,kt+en)),O.blitFramebuffer(Be,Qe,Be+Ie,Qe+Se,Ue,lt,Ue+Ie,lt+Se,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||ze.has(S)){const mt=ze.get(S),an=ze.get(I);ve.bindFramebuffer(O.READ_FRAMEBUFFER,L),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Fn=0;Fn<Ce;Fn++)vi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,W,ot+Fn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,W),Ni?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,ye,kt+Fn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,ye),W!==0?O.blitFramebuffer(Be,Qe,Be+Ie,Qe+Se,Ue,lt,Ue+Ie,lt+Se,O.COLOR_BUFFER_BIT,O.NEAREST):Ni?O.copyTexSubImage3D(Oe,ye,Ue,lt,kt+Fn,Be,Qe,Ie,Se):O.copyTexSubImage2D(Oe,ye,Ue,lt,Be,Qe,Ie,Se);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ni?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Oe,ye,Ue,lt,kt,Ie,Se,Ce,Tt,ln,Ct.data):I.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,ye,Ue,lt,kt,Ie,Se,Ce,Tt,Ct.data):O.texSubImage3D(Oe,ye,Ue,lt,kt,Ie,Se,Ce,Tt,ln,Ct):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Ue,lt,Ie,Se,Tt,ln,Ct.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Ue,lt,Ct.width,Ct.height,Tt,Ct.data):O.texSubImage2D(O.TEXTURE_2D,ye,Ue,lt,Ie,Se,Tt,ln,Ct);ve.pixelStorei(O.UNPACK_ROW_LENGTH,mn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Di),ve.pixelStorei(O.UNPACK_SKIP_ROWS,cn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,ea),ye===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&O.generateMipmap(Oe),ve.unbindTexture()},this.initRenderTarget=function(S){ze.get(S).__webglFramebuffer===void 0&&Ve.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ve.setTextureCube(S,0):S.isData3DTexture?Ve.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ve.setTexture2DArray(S,0):Ve.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){q=0,z=0,se=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Fc={type:"change"},wl={type:"start"},Xu={type:"end"},Aa=new ir,Bc=new ci,Bg=Math.cos(70*hn.DEG2RAD),Xt=new D,bn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hr=1e-6;class zg extends Gh{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ti,this._lastTargetPosition=new D,this._quat=new ti().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pc,this._sphericalDelta=new pc,this._scale=1,this._panOffset=new D,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new D,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=Gg.bind(this),this._onContextMenu=Zg.bind(this),this._onMouseWheel=Xg.bind(this),this._onKeyDown=qg.bind(this),this._onTouchStart=Yg.bind(this),this._onTouchMove=Kg.bind(this),this._onMouseDown=Vg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=jg.bind(this),this._interceptControlUp=Jg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fc),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=bn:n>Math.PI&&(n-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Xt.length();r=this._clampDistance(o*this._scale);const u=o-r;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),a=!!u}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=u!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<Bg?this.object.lookAt(this.target):(Bc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(Bc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Hr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hr||this._lastTargetPosition.distanceToSquared(this.target)>Hr?(this.dispatchEvent(Fc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?bn/60*this.autoRotateSpeed*e:bn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Xt.copy(s).sub(this.target);let a=Xt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,r=n.width,o=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Hg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xu),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Vg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(wl)}function Wg(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Xg(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Xu))}function qg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case cs.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case cs.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(wl)}function Kg(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function Zg(i){this.enabled!==!1&&i.preventDefault()}function jg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gr({count:i=12e3,radius:e=5e3,rand:t=Math.random,real:n=[],follow:s=1,sizeScale:a=1}={}){i+=n.length;const r=new Float32Array(i*3),o=new Float32Array(i*3),u=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),p=new tt;for(let m=0;m<i;m++){c[m]=t()*100,l[m]=.25+t()*.2;const f=n[m-(i-n.length)];if(f){r.set([f.dir[0]*e,f.dir[1]*e,f.dir[2]*e],m*3),o.set(f.col,m*3),u[m]=2.2+Math.max(0,2.5-f.mag)*1.2,l[m]=.5;continue}const M=t()*2-1,A=t()*Math.PI*2,y=Math.sqrt(1-M*M);r.set([y*Math.cos(A)*e,M*e,y*Math.sin(A)*e],m*3);const E=t();E<.15?p.setHSL(.6,.6,.85):E<.8?p.setHSL(.12,.15,.95):p.setHSL(.04,.6,.75),o.set([p.r,p.g,p.b],m*3),u[m]=(.6+Math.pow(t(),6)*3.4)*a}const d=new Ft;d.setAttribute("position",new Yt(r,3)),d.setAttribute("color",new Yt(o,3)),d.setAttribute("size",new Yt(u,1)),d.setAttribute("phase",new Yt(c,1)),d.setAttribute("amp",new Yt(l,1));const h=new it({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{pixelRatio:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0}},vertexShader:`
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
    `}),v=new Zs(d,h);v.frustumCulled=!1,v.renderOrder=-1;const x=new D;return{object:v,update(m,f=0){if(h.uniforms.uTime.value=f,v.position.copy(m.position),s<1){x.copy(m.position).multiplyScalar(1-s);const M=e*.1,A=x.length();A>M&&x.multiplyScalar(M/A),v.position.sub(x)}}}}const ur=(i,e)=>{const t=i*15*Math.PI/180,n=e*Math.PI/180;return[Math.cos(n)*Math.cos(t),Math.sin(n),Math.cos(n)*Math.sin(t)]},Qg=ur(12.857,27.128),$g=ur(17.761,-28.936),Xo=[["sirius",6.752,-16.716,-1.46,0],["canopus",6.399,-52.696,-.74,.15],["rigil kentaurus",14.66,-60.834,-.27,.71],["arcturus",14.261,19.182,-.05,1.23],["vega",18.616,38.784,.03,0],["capella",5.278,45.998,.08,.8],["rigel",5.242,-8.202,.13,-.03],["procyon",7.655,5.225,.34,.42],["achernar",1.629,-57.237,.46,-.16],["betelgeuse",5.919,7.407,.5,1.85],["hadar",14.064,-60.373,.61,-.23],["altair",19.846,8.868,.76,.22],["acrux",12.443,-63.099,.76,-.24],["aldebaran",4.599,16.509,.85,1.54],["antares",16.49,-26.432,.96,1.83],["spica",13.42,-11.161,.97,-.23],["pollux",7.755,28.026,1.14,1],["fomalhaut",22.961,-29.622,1.16,.09],["deneb",20.69,45.28,1.25,.09],["mimosa",12.795,-59.689,1.25,-.23],["regulus",10.14,11.967,1.35,-.11],["adhara",6.977,-28.972,1.5,-.21],["castor",7.577,31.888,1.58,.03],["gacrux",12.519,-57.113,1.59,1.6],["shaula",17.56,-37.104,1.62,-.22],["bellatrix",5.419,6.35,1.64,-.22],["elnath",5.438,28.608,1.65,-.13],["miaplacidus",9.22,-69.717,1.67,0],["alnilam",5.604,-1.202,1.69,-.18],["alnair",22.137,-46.961,1.74,-.13],["alnitak",5.679,-1.943,1.77,-.2],["alioth",12.9,55.96,1.77,-.02],["dubhe",11.062,61.751,1.79,1.06],["mirfak",3.405,49.861,1.79,.48],["wezen",7.14,-26.393,1.84,.67],["kaus australis",18.403,-34.385,1.85,-.03],["avior",8.375,-59.51,1.86,1.2],["alkaid",13.792,49.313,1.86,-.19],["sargas",17.622,-42.998,1.87,.4],["menkalinan",5.992,44.948,1.9,.08],["atria",16.811,-69.028,1.92,1.4],["alhena",6.629,16.399,1.93,0],["peacock",20.427,-56.735,1.94,-.2],["alsephina",8.745,-54.709,1.96,.04],["mirzam",6.378,-17.956,1.98,-.24],["alphard",9.46,-8.659,1.98,1.44],["polaris",2.53,89.264,1.98,.6],["hamal",2.12,23.462,2,1.15],["algieba",10.333,19.842,2.01,1.15],["diphda",.726,-17.987,2.04,1.02],["nunki",18.921,-26.297,2.05,-.2],["menkent",14.111,-36.37,2.06,1],["mirach",1.162,35.621,2.06,1.58],["alpheratz",.139,29.091,2.06,-.11],["saiph",5.796,-9.67,2.06,-.17],["rasalhague",17.582,12.56,2.07,.15],["kochab",14.845,74.156,2.08,1.47],["algol",3.136,40.956,2.12,-.05],["denebola",11.818,14.572,2.14,.09],["tiaki",22.711,-46.885,2.1,1.6],["suhail",9.133,-43.433,2.21,1.66],["mintaka",5.533,-.299,2.23,-.22],["mizar",13.399,54.925,2.23,.02],["schedar",.675,56.537,2.23,1.17],["eltanin",17.943,51.489,2.23,1.52],["sadr",20.37,40.257,2.23,.67],["alphecca",15.578,26.715,2.23,.03],["naos",8.06,-40.003,2.25,-.27],["dschubba",16.005,-22.622,2.29,-.12],["almach",2.065,42.33,2.26,1.37],["caph",.153,59.15,2.27,.38],["merak",11.031,56.382,2.37,0],["enif",21.736,9.875,2.39,1.52],["scheat",23.063,28.083,2.42,1.67],["markab",23.079,15.205,2.49,-.04],["phecda",11.897,53.695,2.44,0],["navi",.945,60.717,2.47,-.15],["kaus media",18.35,-29.828,2.7,1.38],["alcyone",3.791,24.105,2.87,-.09],["megrez",12.257,57.033,3.31,.08],["alcor",13.42,54.988,3.99,.17],["albireo",19.512,27.96,3.18,1.13],["ruchbah",1.43,60.235,2.68,.13],["pherkad",15.346,71.834,3.05,.05]].map(([i,e,t,n,s])=>({name:i,dir:ur(e,t),mag:n,bv:s})),zc=[["large magellanic cloud",5.39,-69.75,4.5,[.85,.9,1],.5],["small magellanic cloud",.877,-72.8,2,[.85,.9,1],.4],["andromeda galaxy",.712,41.27,1.6,[1,.92,.8],.3]].map(([i,e,t,n,s,a])=>({name:i,dir:ur(e,t),radius:n*Math.PI/180,rgb:s,k:a}));function ev(i){const e=Math.max(-.3,Math.min(1.9,i)),t=(s,a,r)=>s.map((o,u)=>o+(a[u]-o)*r),n=[[-.3,[.6,.72,1]],[0,[.78,.86,1]],[.4,[1,.97,.92]],[.8,[1,.88,.66]],[1.3,[1,.72,.44]],[1.9,[1,.52,.3]]];for(let s=1;s<n.length;s++)if(e<=n[s][0])return t(n[s-1][1],n[s][1],(e-n[s-1][0])/(n[s][0]-n[s-1][0]));return n[n.length-1][1]}Xo.length;function qu(){const i=[],e=[];for(const s of Xo)i.push(...s.dir,s.mag),e.push(...ev(s.bv));const t=[],n=[];for(const s of zc)t.push(...s.dir,s.radius),n.push(...s.rgb.map(a=>a*s.k));return{starDir:i,starCol:e,blobDir:t,blobCol:n,nStars:Xo.length,nBlobs:zc.length}}const tv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nv=`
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
`,iv={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:[.25,.9,.35],bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55]};function sv(i,{size:e=2048,sky:t=iv}={}){const n=t.seed,s=t.real?qu():null,a=(d,h,v)=>Array.from({length:h},(x,m)=>v(d,m)),r=(d,h)=>new At(d[h*4]??0,d[h*4+1]??0,d[h*4+2]??0,d[h*4+3]??9),o=(d,h)=>new D(d[h*3]??0,d[h*3+1]??0,d[h*3+2]??0),u=d=>new D(...d),c=new or(e,{type:Vt,generateMipmaps:!0,minFilter:fi}),l=new it({side:fn,depthWrite:!1,uniforms:{uSeed:{value:new D(n*13.37,n*7.13,n*3.91)},uSize:{value:e},uC0:{value:u(t.palette[0])},uC1:{value:u(t.palette[1])},uC2:{value:u(t.palette[2])},uC3:{value:u(t.palette[3])},uAxis:{value:u(t.axis)},uHaze:{value:u(t.haze)},uCore:{value:u(t.core)},uReal:{value:s?1:0},uCoreDir:{value:u($g)},uStarDir:{value:a(s?.starDir??[],88,r)},uStarCol:{value:a(s?.starCol??[],88,o)},uBlobDir:{value:a(s?.blobDir??[],4,r)},uBlobCol:{value:a(s?.blobCol??[],4,o)},uNStars:{value:s?.nStars??0},uNBlobs:{value:s?.nBlobs??0},uStrength:{value:t.strength},uCover:{value:t.cover},uStarDens:{value:t.starDensity},uBandW:{value:t.bandWidth}},vertexShader:tv,fragmentShader:nv}),p=new bu;return p.add(new Nt(new qn(1,64,32),l)),new $a(.1,10,c).update(i,p),l.dispose(),p.children[0].geometry.dispose(),c.texture.userData.target=c,c.texture}const Yu=[{name:"sun",d:0,ra:0,dec:0,cls:"G",spec:"G2V"},{name:"proxima centauri",d:4.24,ra:14.495,dec:-62.68,cls:"M",spec:"M5.5V"},{name:"alpha centauri",d:4.37,ra:14.66,dec:-60.83,cls:"G",comp:"K",spec:"G2V + K1V"},{name:"barnard's star",d:5.96,ra:17.96,dec:4.69,cls:"M",spec:"M4V"},{name:"wolf 359",d:7.9,ra:10.94,dec:7.01,cls:"M",spec:"M6V"},{name:"lalande 21185",d:8.3,ra:11.05,dec:35.97,cls:"M",spec:"M2V"},{name:"sirius",d:8.6,ra:6.75,dec:-16.72,cls:"A",comp:"WD",spec:"A1V + white dwarf"},{name:"luyten 726-8",d:8.7,ra:1.65,dec:-17.95,cls:"M",comp:"M",spec:"M5.5V + M6V"},{name:"ross 154",d:9.7,ra:18.83,dec:-23.84,cls:"M",spec:"M3.5V"},{name:"ross 248",d:10.3,ra:23.71,dec:44.18,cls:"M",spec:"M5.5V"},{name:"epsilon eridani",d:10.5,ra:3.55,dec:-9.46,cls:"K",spec:"K2V"},{name:"lacaille 9352",d:10.7,ra:23.09,dec:-35.85,cls:"M",spec:"M0.5V"},{name:"ross 128",d:11,ra:11.79,dec:.8,cls:"M",spec:"M4V"},{name:"61 cygni",d:11.4,ra:21.11,dec:38.75,cls:"K",comp:"K",spec:"K5V + K7V"},{name:"procyon",d:11.5,ra:7.655,dec:5.22,cls:"F",comp:"WD",spec:"F5IV + white dwarf"},{name:"groombridge 34",d:11.6,ra:.29,dec:44.02,cls:"M",comp:"M",spec:"M1V + M3V"},{name:"epsilon indi",d:11.9,ra:22.05,dec:-56.79,cls:"K",spec:"K5V"},{name:"tau ceti",d:11.9,ra:1.735,dec:-15.94,cls:"G",spec:"G8V"},{name:"van maanen's star",d:14.1,ra:.82,dec:5.39,cls:"WD",spec:"white dwarf"},{name:"teegarden's star",d:12.5,ra:2.88,dec:16.88,cls:"M",spec:"M7V"},{name:"kapteyn's star",d:12.8,ra:5.19,dec:-45.02,cls:"M",spec:"M1V"},{name:"wolf 1061",d:14,ra:16.5,dec:-12.66,cls:"M",spec:"M3V"},{name:"altair",d:16.7,ra:19.846,dec:8.87,cls:"A",squash:.8,spec:"A7V, rapid rotator"},{name:"vega",d:25,ra:18.615,dec:38.78,cls:"A",squash:.84,spec:"A0V, rapid rotator"},{name:"fomalhaut",d:25,ra:22.96,dec:-29.62,cls:"A",spec:"A3V"},{name:"trappist-1",d:40,ra:23.1,dec:-5.04,cls:"M",spec:"M8V"},{name:"pollux",d:34,ra:7.755,dec:28.03,cls:"RG",spec:"K0 giant"},{name:"arcturus",d:36.7,ra:14.26,dec:19.18,cls:"RG",spec:"K1.5 giant"},{name:"capella",d:42.9,ra:5.278,dec:46,cls:"RG",comp:"G",spec:"G giants"},{name:"aldebaran",d:65,ra:4.6,dec:16.51,cls:"RG",spec:"K5 giant"},{name:"regulus",d:79,ra:10.14,dec:11.97,cls:"B",comp:"K",squash:.8,spec:"B8IV, rapid rotator"},{name:"spica",d:250,ra:13.42,dec:-11.16,cls:"B",comp:"B",spec:"B1 + B2"},{name:"antares",d:550,ra:16.49,dec:-26.43,cls:"RSG",comp:"B",spec:"M1 supergiant + B2.5V"},{name:"betelgeuse",d:548,ra:5.92,dec:7.41,cls:"RSG",spec:"M1 supergiant"},{name:"rigel",d:860,ra:5.24,dec:-8.2,cls:"BSG",comp:"B",spec:"B8 supergiant"},{name:"hind's crimson star",d:1500,ra:4.99,dec:-14.8,cls:"C",spec:"carbon star"},{name:"deneb",d:2600,ra:20.69,dec:45.28,cls:"BSG",spec:"A2 supergiant"},{name:"luyten's star",d:12.4,ra:7.45,dec:5.23,cls:"M",spec:"M3.5V"},{name:"yz ceti",d:12.1,ra:1.2,dec:-16.99,cls:"M",spec:"M4.5V"},{name:"gliese 1061",d:12,ra:3.59,dec:-44.5,cls:"M",spec:"M5.5V"},{name:"struve 2398",d:11.5,ra:18.7,dec:59.6,cls:"M",comp:"M",spec:"M3V + M3.5V"},{name:"ax microscopii",d:12.9,ra:21.28,dec:-38.9,cls:"M",spec:"M0V"},{name:"kruger 60",d:13.1,ra:22.46,dec:57.7,cls:"M",comp:"M",spec:"M3V + M4V"},{name:"ross 614",d:13.4,ra:6.62,dec:-2.8,cls:"M",comp:"M",spec:"M4.5V + M5.5V"},{name:"gliese 1",d:14.2,ra:.08,dec:-37.4,cls:"M",spec:"M1.5V"},{name:"wolf 424",d:14.3,ra:12.55,dec:9,cls:"M",comp:"M",spec:"M5.5V + M7V"},{name:"gliese 687",d:14.8,ra:17.58,dec:68.34,cls:"M",spec:"M3V"},{name:"gliese 674",d:14.8,ra:17.5,dec:-46.9,cls:"M",spec:"M3V"},{name:"gliese 876",d:15.3,ra:22.8,dec:-14.26,cls:"M",spec:"M4V, multi-planet system"},{name:"groombridge 1618",d:15.9,ra:10.18,dec:49.45,cls:"K",spec:"K7V"},{name:"gliese 832",d:16.1,ra:21.55,dec:-49,cls:"M",spec:"M1.5V"},{name:"40 eridani",d:16.3,ra:4.25,dec:-7.65,cls:"K",comp:"WD",spec:"K1V + white dwarf + M"},{name:"70 ophiuchi",d:16.6,ra:18.08,dec:2.5,cls:"K",comp:"K",spec:"K0V + K5V"},{name:"eta cassiopeiae",d:19.4,ra:.82,dec:57.8,cls:"G",comp:"M",spec:"G0V + K7V"},{name:"delta pavonis",d:19.9,ra:20.13,dec:-66.18,cls:"G",spec:"G8IV"},{name:"gliese 581",d:20.4,ra:15.32,dec:-7.72,cls:"M",spec:"M3V, super-earth system"},{name:"gliese 667",d:23.6,ra:17.31,dec:-34.99,cls:"K",comp:"K",spec:"K3V + K5V + M"},{name:"beta hydri",d:24.3,ra:.43,dec:-77.25,cls:"G",spec:"G2IV"},{name:"gliese 436",d:31,ra:11.7,dec:26.7,cls:"M",spec:"M2.5V"},{name:"55 cancri",d:41,ra:8.87,dec:28.33,cls:"G",spec:"G8V, five planets"},{name:"hd 40307",d:42,ra:5.89,dec:-60,cls:"K",spec:"K2.5V"},{name:"upsilon andromedae",d:44,ra:1.62,dec:41.4,cls:"F",comp:"M",spec:"F8V + M4.5V"},{name:"lhs 1140",d:49,ra:.75,dec:-15.27,cls:"M",spec:"M4.5V"},{name:"51 pegasi",d:50.5,ra:22.95,dec:20.77,cls:"G",spec:"G2IV, first exoplanet host"},{name:"castor",d:51,ra:7.58,dec:31.89,cls:"A",comp:"A",spec:"A1V + A2V (+ more)"},{name:"gacrux",d:88,ra:12.52,dec:-57.11,cls:"RG",spec:"M3.5 giant"},{name:"algol",d:90,ra:3.14,dec:40.96,cls:"B",comp:"K",spec:"B8V + K0IV eclipsing pair"},{name:"achernar",d:139,ra:1.63,dec:-57.24,cls:"B",squash:.72,spec:"B6V, flattest star known"},{name:"hd 209458",d:150,ra:22.05,dec:18.88,cls:"G",spec:"G0V, transiting hot jupiter"},{name:"bellatrix",d:250,ra:5.42,dec:6.35,cls:"B",spec:"B2III"},{name:"mira",d:300,ra:2.32,dec:-2.98,cls:"RG",comp:"WD",spec:"M7 variable giant + companion"},{name:"acrux",d:320,ra:12.44,dec:-63.1,cls:"B",comp:"B",spec:"B0.5 + B1 pair"},{name:"alcyone",d:440,ra:3.79,dec:24.1,cls:"B",spec:"B7III, brightest Pleiad"},{name:"kepler-186",d:580,ra:19.83,dec:43.95,cls:"M",spec:"M1V, five planets"},{name:"kepler-452",d:1400,ra:19.74,dec:44.28,cls:"G",spec:"G2V, earth cousin"},{name:"tabby's star",d:1470,ra:20.1,dec:44.46,cls:"F",spec:"F3V, the dimming star"},{name:"alnilam",d:2e3,ra:5.6,dec:-1.2,cls:"BSG",spec:"B0 supergiant"},{name:"mu cephei",d:2e3,ra:21.73,dec:58.78,cls:"RSG",spec:"M2 supergiant, the garnet star"},{name:"vy canis majoris",d:3e3,ra:7.38,dec:-25.77,cls:"RSG",spec:"M3 hypergiant"},{name:"eta carinae",d:7500,ra:10.75,dec:-59.68,cls:"BSG",comp:"B",spec:"luminous blue variable pair"},{name:"gliese 1002",d:15.8,ra:.1,dec:-7.54,cls:"M",spec:"M5.5V"},{name:"sigma draconis",d:18.8,ra:19.54,dec:69.66,cls:"K",spec:"K0V"},{name:"zeta tucanae",d:28,ra:.34,dec:-64.87,cls:"F",spec:"F9.5V"},{name:"beta canum venaticorum",d:27.5,ra:12.56,dec:41.36,cls:"G",spec:"G0V"},{name:"delta eridani",d:29.5,ra:3.72,dec:-9.76,cls:"K",spec:"K0IV"},{name:"beta comae berenices",d:29.8,ra:13.2,dec:27.88,cls:"F",spec:"F9.5V"},{name:"mu herculis",d:27,ra:17.77,dec:27.72,cls:"G",comp:"M",spec:"G5IV + M3.5V"},{name:"61 virginis",d:28,ra:13.31,dec:-18.31,cls:"G",spec:"G5V, three planets"},{name:"wolf 1069",d:31,ra:20.45,dec:58.55,cls:"M",spec:"M5V, temperate planet"},{name:"gliese 357",d:31,ra:9.6,dec:-21.66,cls:"M",spec:"M2.5V"},{name:"alpha mensae",d:33,ra:6.17,dec:-74.75,cls:"G",spec:"G7V"},{name:"l 98-59",d:35,ra:8.31,dec:-68.31,cls:"M",spec:"M3V, small worlds"},{name:"denebola",d:36,ra:11.82,dec:14.57,cls:"A",spec:"A3V"},{name:"zeta reticuli",d:39,ra:3.3,dec:-62.5,cls:"G",comp:"G",spec:"G2V + G1V wide pair"},{name:"gliese 12",d:40,ra:.25,dec:13.2,cls:"M",spec:"M4V, earth-sized planet"},{name:"hd 69830",d:41,ra:8.18,dec:-12.63,cls:"K",spec:"K0V, three neptunes"},{name:"gamma cephei",d:45,ra:23.66,dec:77.63,cls:"K",comp:"M",spec:"K1 subgiant + M4"},{name:"47 ursae majoris",d:46,ra:10.99,dec:40.43,cls:"G",spec:"G1V, long-period giants"},{name:"gj 1214",d:48,ra:17.25,dec:4.96,cls:"M",spec:"M4.5V, water world candidate"},{name:"mu arae",d:50,ra:17.74,dec:-51.83,cls:"G",spec:"G3IV, four planets"},{name:"tau bootis",d:51,ra:13.79,dec:17.46,cls:"F",comp:"M",spec:"F7V + M2V"},{name:"rho coronae borealis",d:57,ra:16.03,dec:33.3,cls:"G",spec:"G0V"},{name:"14 herculis",d:59,ra:16.17,dec:43.82,cls:"K",spec:"K0V, cold giants"},{name:"beta pictoris",d:63,ra:5.79,dec:-51.07,cls:"A",spec:"A6V, debris disk and giant planets"},{name:"hd 189733",d:64,ra:20,dec:22.71,cls:"K",spec:"K1.5V, blue hot jupiter"},{name:"mizar",d:83,ra:13.4,dec:54.93,cls:"A",comp:"A",spec:"A2V + A2V (+ more)"},{name:"toi-700",d:101,ra:6.47,dec:-65.58,cls:"M",spec:"M2V, habitable-zone earth"},{name:"hat-p-11",d:123,ra:19.84,dec:48.08,cls:"K",spec:"K4V, hot neptune"},{name:"k2-18",d:124,ra:11.52,dec:7.59,cls:"M",spec:"M2.5V, sub-neptune with water"},{name:"hd 10180",d:127,ra:1.64,dec:-60.5,cls:"G",spec:"G1V, many planets"},{name:"hr 8799",d:129,ra:23.12,dec:21.13,cls:"A",spec:"A5V, four imaged giants"},{name:"algieba",d:130,ra:10.33,dec:19.84,cls:"RG",comp:"RG",spec:"K giant pair"},{name:"alphard",d:177,ra:9.46,dec:-8.66,cls:"RG",spec:"K3 giant, the solitary one"},{name:"kepler-16",d:245,ra:19.28,dec:51.76,cls:"K",comp:"M",spec:"K + M, circumbinary planet"},{name:"canopus",d:310,ra:6.4,dec:-52.7,cls:"F",squash:.9,spec:"F0 bright giant"},{name:"hadar",d:390,ra:14.06,dec:-60.37,cls:"B",comp:"B",spec:"B1 giant pair"},{name:"albireo",d:430,ra:19.51,dec:27.96,cls:"RG",comp:"B",spec:"orange K giant + blue B pair"},{name:"polaris",d:433,ra:2.53,dec:89.26,cls:"F",comp:"F",spec:"F7 supergiant, the pole star"},{name:"saiph",d:650,ra:5.8,dec:-9.67,cls:"BSG",spec:"B0.5 supergiant"},{name:"shaula",d:570,ra:17.56,dec:-37.1,cls:"B",comp:"B",spec:"B2 + B, the scorpion sting"},{name:"mintaka",d:1200,ra:5.53,dec:-.3,cls:"BSG",comp:"B",spec:"O9 giant pair, orion belt"},{name:"alnitak",d:1260,ra:5.68,dec:-1.94,cls:"BSG",comp:"B",spec:"O9.5 supergiant, orion belt"},{name:"kepler-62",d:1200,ra:18.85,dec:45.35,cls:"K",spec:"K2V, five planets"},{name:"kepler-442",d:1200,ra:19,dec:39.28,cls:"K",spec:"K, rocky habitable-zone world"},{name:"wasp-12",d:1400,ra:6.51,dec:29.67,cls:"G",spec:"G0V, tidally doomed hot jupiter"},{name:"sadr",d:1800,ra:20.37,dec:40.26,cls:"BSG",spec:"F8 supergiant, the swan's heart"},{name:"kepler-22",d:640,ra:19.28,dec:47.88,cls:"G",spec:"G5V, first habitable-zone find"}],av=i=>Yu[i]||null;function rv(i){const e=i.ra*15*Math.PI/180,t=i.dec*Math.PI/180;return[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e)]}const ov=i=>rv(i).map(e=>e*i.d),qt=i=>600*Math.pow(i,.8),lv=333e3,qo=153e3;function Gt(i,e,t,n,s={}){let a=7;for(const o of i)a=(a*31+o.charCodeAt(0))%997;const r=s.g??.3+a%17/100;return{name:i,kind:"rocky",radius:e,dist:t,period:n,tint:[1,1,1],...s,uniforms:{uOff:[a%29,(a>>2)%23,(a>>1)%19],uHiA:[r*.7,r*.66,r*.62],uHiB:[r*1.4,r*1.32,r*1.25],uMare:2,uCrat:1.4}}}const Vr=[{name:"mercury",kind:"rocky",radius:2.9,mass:.055,orbit:qt(.387),tilt:.03,spin:.15,incl:.12,uniforms:{uOff:[11,3,27],uHiA:[.27,.255,.245],uHiB:[.56,.53,.5],uLoA:[.2,.19,.185],uMare:.64,uCrat:1.35}},{name:"venus",kind:"venus",radius:7.1,mass:.815,orbit:qt(.723),tilt:3.09,spin:-.05,incl:.06},{name:"earth",kind:"earth",radius:7.5,mass:1,orbit:qt(1),tilt:.41,spin:.6,incl:0,maps:{tMap:"earth_2k.jpg",tAux:"earth_water_2k.jpg",tLights:"earth_lights_2k.png"},moons:[{name:"moon",kind:"rocky",radius:2,dist:22,period:12,incl:.09,plane:"ecl",tint:[1,1,1],maps:{tMap:"moon_1k.jpg"},uniforms:{uOff:[4,19,8],uHiA:[.36,.35,.34],uHiB:[.72,.7,.67],uLoA:[.15,.15,.155],uMare:.47,uCrat:1.1}}]},{name:"mars",kind:"desert",radius:4,mass:.107,orbit:qt(1.524),tilt:.44,spin:.58,incl:.03,maps:{tMap:"mars_2k.jpg"},uniforms:{uA:[.72,.38,.2],uB:[.45,.2,.1],uC:[.88,.72,.6],uAtmo:[.8,.5,.3],uCap:1,uDunes:.8},moons:[{name:"phobos",kind:"rocky",radius:.7,dist:9,period:3,tint:[1,1,1],uniforms:{uOff:[2,5,9],uHiA:[.2,.17,.15],uHiB:[.36,.3,.26],uMare:2,uCrat:1.8}},{name:"deimos",kind:"rocky",radius:.5,dist:14,period:8,tint:[1,1,1],uniforms:{uOff:[8,1,3],uHiA:[.24,.2,.17],uHiB:[.42,.35,.3],uMare:2,uCrat:.7}}]},{name:"ceres",kind:"rocky",radius:1.3,mass:16e-5,orbit:qt(2.77),tilt:.07,spin:.5,incl:.18,uniforms:{uOff:[6,14,2],uHiA:[.17,.165,.16],uHiB:[.33,.32,.31],uMare:2,uCrat:1.3}},{name:"jupiter",kind:"giant",radius:24,mass:317.8,orbit:qt(5.203),tilt:.05,spin:1.1,incl:.023,uniforms:{uA:[.88,.8,.66],uB:[.58,.36,.22],uC:[.96,.92,.85],uFreq:10,uSpot:1,uWarp:.9,uAtmo:[.6,.45,.3]},moons:[Gt("amalthea",.7,32,3.5),{name:"io",kind:"rocky",radius:2.1,dist:42,period:6,tint:[1,1,1],uniforms:{uOff:[13,7,21],uHiA:[.8,.68,.22],uHiB:[.98,.92,.55],uMare:2,uCrat:0,uVolc:1}},{name:"europa",kind:"rocky",radius:1.8,dist:54,period:12,tint:[1,1,1],uniforms:{uOff:[17,2,6],uHiA:[.74,.7,.64],uHiB:[.95,.93,.9],uMare:2,uCrat:.08,uCrack:1,uCrackC:[.5,.3,.2]}},{name:"ganymede",kind:"rocky",radius:3,dist:70,period:24,tint:[1,1,1],uniforms:{uOff:[5,25,12],uHiA:[.42,.4,.37],uHiB:[.7,.67,.62],uLoA:[.2,.17,.15],uMare:.55,uCrat:.9,uCrack:.4,uCrackC:[.75,.72,.68]}},{name:"callisto",kind:"rocky",radius:2.8,dist:92,period:56,tint:[1,1,1],uniforms:{uOff:[22,9,15],uHiA:[.17,.15,.135],uHiB:[.34,.31,.28],uMare:2,uCrat:1.9}},Gt("himalia",.9,118,100,{incl:.47,plane:"ecl"}),Gt("elara",.6,128,112,{incl:.5,plane:"ecl"}),Gt("ananke",.5,150,-150,{incl:.52,plane:"ecl",g:.25}),Gt("pasiphae",.6,162,-170,{incl:.58,plane:"ecl",g:.27})]},{name:"saturn",kind:"giant",radius:20,mass:95.2,orbit:qt(9.537),tilt:.47,spin:.9,incl:.04,rings:[1.35,2.35],uniforms:{uA:[.9,.82,.62],uB:[.74,.64,.45],uC:[.96,.92,.8],uFreq:7,uWarp:.35,uSpot:0,uAtmo:[.8,.7,.45]},moons:[Gt("mimas",.9,51,6,{g:.5}),{name:"enceladus",kind:"rocky",radius:1.1,dist:58,period:8,tint:[1,1,1],uniforms:{uOff:[3,11,30],uHiA:[.88,.9,.93],uHiB:[1,1,1],uMare:2,uCrat:.2,uCrack:.7,uCrackC:[.45,.6,.75]}},Gt("tethys",1.4,65,11,{g:.55}),Gt("dione",1.4,71,14,{g:.5}),{name:"rhea",kind:"rocky",radius:1.8,dist:78,period:18,tint:[1,1,1],uniforms:{uOff:[9,16,4],uHiA:[.46,.46,.46],uHiB:[.76,.76,.75],uMare:2,uCrat:1.25}},{name:"titan",kind:"venus",radius:3.4,dist:100,period:34,tint:[.95,.6,.28]},Gt("hyperion",.8,112,42,{g:.35}),Gt("iapetus",1.8,135,70,{g:.3,incl:.28,plane:"ecl"}),Gt("phoebe",.8,165,-110,{g:.18,incl:.3,plane:"ecl"})]},{name:"uranus",kind:"giant",radius:14,mass:14.5,orbit:qt(19.19),tilt:1.71,spin:-.7,incl:.013,rings:[1.55,1.95],uniforms:{uA:[.66,.88,.91],uB:[.52,.8,.86],uC:[.8,.94,.96],uFreq:2,uSpot:0,uWarp:.15,uAtmo:[.4,.8,.9]},moons:[{name:"miranda",kind:"rocky",radius:1,dist:30,period:7,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.52,.52,.54],uHiB:[.82,.82,.84],uMare:2,uCrat:1}},{name:"ariel",kind:"rocky",radius:1.4,dist:38,period:11,tint:[1,1,1],uniforms:{uOff:[15,7,3],uHiA:[.55,.55,.56],uHiB:[.86,.86,.86],uMare:2,uCrat:1}},{name:"umbriel",kind:"rocky",radius:1.4,dist:47,period:16,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.2,.2,.21],uHiB:[.38,.38,.4],uMare:2,uCrat:1}},{name:"titania",kind:"rocky",radius:1.8,dist:58,period:24,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.4,.37,.35],uHiB:[.68,.63,.6],uMare:2,uCrat:1}},Gt("caliban",.5,84,-48,{incl:.5,plane:"ecl",g:.25}),Gt("sycorax",.7,96,-60,{incl:.55,plane:"ecl",g:.3}),{name:"oberon",kind:"rocky",radius:1.7,dist:70,period:32,tint:[1,1,1],uniforms:{uOff:[18,7,3],uHiA:[.34,.3,.28],uHiB:[.6,.53,.5],uMare:2,uCrat:1}}]},{name:"neptune",kind:"giant",radius:13.5,mass:17.1,orbit:qt(30.07),tilt:.49,spin:.8,incl:.03,uniforms:{uA:[.2,.34,.8],uB:[.08,.14,.5],uC:[.55,.7,1],uFreq:5,uSpot:0,uWarp:.9,uAtmo:[.25,.45,1]},moons:[Gt("larissa",.5,24,3),Gt("proteus",1.1,32,5),{name:"triton",kind:"rocky",radius:2.2,dist:44,period:-14,incl:.5,tint:[1,1,1],uniforms:{uOff:[19,13,7],uHiA:[.72,.67,.64],uHiB:[.95,.88,.85],uLoA:[.3,.24,.22],uMare:.6,uCrat:.15,uCrack:.4,uCrackC:[.35,.28,.25]}},Gt("nereid",.7,82,90,{incl:.5,plane:"ecl"})]},{name:"pluto",kind:"ice",radius:1.9,mass:.0022,orbit:qt(39.5),tilt:2.1,spin:-.1,incl:.3,uniforms:{uA:[.82,.7,.58],uB:[.4,.24,.17],uC:[.94,.88,.8],uAtmo:[.55,.65,.9],uHeart:1},moons:[Gt("styx",.3,9.5,6.5),{name:"charon",kind:"rocky",radius:1,dist:7,period:5,tint:[1,1,1],uniforms:{uOff:[14,4,20],uHiA:[.36,.34,.33],uHiB:[.6,.57,.55],uMare:2,uCrat:.6}},Gt("nix",.35,11,8),Gt("kerberos",.3,12.6,10),Gt("hydra",.4,14.5,12)]}],cv={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:Qg,bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55],real:!0},uv={name:"sun",class:"G",radius:36,extent:36,temperature:5772,lum:1,ramp:[[.32,.07,.01],[.8,.34,.05],[1,.7,.24],[1.15,.93,.6]],corona:[[1,.45,.1],[1,.85,.55]],prom:[[1.6,.25,.05],[2.2,.9,.4]],arc:[[1.7,.45,.08],[2.6,1.5,.7]],light:16767400,spotCut:.55};function Os(i){let e=i*2654435761+2654435769>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const tr=i=>Math.min(1,Math.max(0,i)),st=(i,e,t)=>i+(e-i)*t,As=(i,e,t)=>{i=(i%1+1)%1;const n=Math.floor(i*6),s=i*6-n,a=t*(1-e),r=t*(1-s*e),o=t*(1-(1-s)*e);return[[t,o,a],[r,t,a],[a,t,o],[a,r,t],[o,a,t],[t,a,r]][n%6]};function dv(i){const e=i/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307,a=[t,n,s].map(c=>tr(c/255)),r=.3*a[0]+.59*a[1]+.11*a[2],o=a.map(c=>tr(r+(c-r)*1.5)),u=Math.max(...o);return o.map(c=>c/u)}const li=(i,e,t=1)=>i.map(n=>Math.pow(n,e)*t),kc=["ka","ve","ly","ra","to","mi","zan","dor","el","si","ar","un","qua","thi","nor","vex","ul","ae","ro","sha","ne","ox","ia","bel","tri","gar","on","ys"];function hv(i){const e=new Set;return()=>{for(;;){const t=2+(i()<.4?1:0);let n="";for(let s=0;s<t;s++)n+=kc[Math.floor(i()*kc.length)];if(!e.has(n)&&n.length>=4)return e.add(n),n}}}function fv(i){const e=i(),t=i()<.5?1:-1,n=st(.6,.95,i()),s=[As(e,n,.55),As(e+t*st(.1,.22,i()),n,.72),As(e+t*st(.35,.55,i()),n,.92),As(e+t*st(.55,.8,i())+.5,.9,1)],a=[i()*2-1,i()*1.6-.2,i()*2-1],r=i()<.6;return{seed:Math.floor(i()*1e3)+2,palette:s,strength:st(.4,.8,i()),cover:st(.34,.52,i()),starDensity:st(.5,1.8,i()),axis:a,bandWidth:st(4,10,i()),haze:As(e+.05,.35,.85),core:r?[1,.78,.55]:[.65,.8,1]}}const Fs=[{c:"M",type:"red dwarf",w:20,T:[2800,3800],R:[22,28],L:[.08,.35],spot:.5},{c:"K",type:"orange dwarf",w:18,T:[4200,5e3],R:[30,35],L:[.3,.7],spot:.52},{c:"G",type:"yellow dwarf",w:18,T:[5500,6e3],R:[35,40],L:[.8,1.3],spot:.55},{c:"F",type:"yellow-white star",w:10,T:[6300,7200],R:[40,46],L:[2,4],spot:.6},{c:"A",type:"white star",w:6,T:[7800,9800],R:[44,52],L:[6,14],spot:.9,squash:.35,con:.8},{c:"B",type:"blue star",w:6,T:[11e3,18e3],R:[50,62],L:[15,40],spot:.9,squash:.4,con:.8},{c:"RG",type:"red giant",w:7,T:[3600,4700],R:[95,150],L:[8,25],spot:.7,gran:.3,con:1.15,arcs:4},{c:"RSG",type:"red supergiant",w:2,T:[3300,3900],R:[230,320],L:[30,70],spot:.8,gran:.16,con:1.2,arcs:3},{c:"BSG",type:"blue supergiant",w:2,T:[14e3,26e3],R:[120,180],L:[40,80],spot:1.2,gran:.5,con:.7,arcs:3},{c:"C",type:"carbon star",w:3,T:[2700,3300],R:[85,125],L:[6,14],spot:.65,gran:.35,con:1.3,arcs:4,tint:[1,.45,.5]},{c:"WD",type:"white dwarf",w:5,T:[9e3,3e4],R:[9,13],L:[.03,.08],spot:1.2,gran:2.2,con:.5,arcs:0}],pv=()=>Fs.filter(i=>["M","K","G","F","WD"].includes(i.c)),Hc=i=>Fs.find(e=>e.c===i);function Yo(i,e,t,n={}){if(!t){let d=i()*Fs.reduce((h,v)=>h+v.w,0);t=Fs[0];for(const h of Fs)if((d-=h.w)<0){t=h;break}}const s=st(t.T[0],t.T[1],i()),a=dv(s).map((d,h)=>d*(t.tint?t.tint[h]:1)),r=tr((s-6500)/3e3),o=st(1,.8,tr((s-5900)/2600)),u=a.map((d,h)=>st(d,[.42,.62,1][h],r*.55)),c=[li(u,4,.34*o),li(u,2.4,.78*o),li(u,1,1*o),u.map(d=>st(d,1,.45)*1.22*o)],l=Math.sqrt(o),p=st(t.R[0],t.R[1],i());return{name:e,class:t.c,type:t.type,radius:p,extent:p,temperature:s,lum:st(t.L[0],t.L[1],i()),ramp:c,corona:[li(a,3,l),li(a,1,l)],prom:[li(a,5,1.6*l),li(a,2,2.2*l)],arc:[li(a,4,1.7*l),li(a,1.5,2.6*l)],light:16777215,spotCut:t.spot,gran:t.gran??1,con:t.con??1,arcs:t.arcs??7,squash:n.squash??(t.squash&&i()<t.squash?st(.78,.9,i()):1)}}function mv(i,e,t,n){const s=n||zi(i,pv().map(u=>[u.w,u])),a=Yo(i,t(),s);a.radius=Math.min(a.radius,e.radius*.95);const r=(e.radius+a.radius)*st(3.6,5.6,i()),o=st(.25,.5,i());e.companion=a,e.binary={sep:r,offP:r*o,offC:r*(1-o),omega:3*Math.sqrt(qo/(r*r*r)),phase:i()*Math.PI*2},e.extent=Math.max(e.binary.offP+e.radius,e.binary.offC+a.radius),e.lum+=a.lum}const gv=[[1,1,1],[1.35,.8,.6],[1.2,1.1,.8],[.7,.68,.7],[1.1,.95,.9],[.8,.9,1.1],[.45,.45,.5],[1.5,.7,.5],[.8,1.15,.85],[1.1,.85,1.3],[1.6,1.4,.8],[.6,.75,1.3]],vv=[[1,1,1],[.85,1,.9],[1.1,.8,.7],[.9,.9,1.15],[1.15,1,.6],[.7,1.25,.6],[1.35,.55,.5],[.65,.9,1.35],[1.2,.7,1.2],[.8,.75,.7]],Gc=[[[.86,.74,.58],[.52,.32,.2],[.96,.92,.84],[.6,.45,.3]],[[.88,.8,.58],[.7,.6,.4],[.96,.92,.78],[.8,.7,.45]],[[.6,.8,.92],[.25,.45,.75],[.85,.95,1],[.35,.6,1]],[[.4,.75,.7],[.12,.4,.45],[.75,.95,.88],[.3,.9,.8]],[[.82,.45,.3],[.42,.16,.12],[.95,.75,.55],[.9,.4,.2]],[[.7,.55,.85],[.3,.2,.5],[.92,.85,.98],[.6,.4,.9]],[[.8,.18,.2],[.35,.05,.1],[.95,.55,.45],[1,.25,.25]],[[.95,.7,.75],[.65,.35,.45],[1,.92,.92],[1,.6,.7]],[[.45,.45,.48],[.12,.12,.15],[.75,.75,.78],[.5,.5,.6]],[[.92,.85,.35],[.6,.48,.12],[1,.97,.7],[1,.9,.35]],[[.2,.32,.75],[.05,.1,.35],[.55,.7,1],[.2,.4,1]],[[.45,.7,.3],[.18,.35,.12],[.8,.92,.55],[.5,.9,.3]],[[.95,.55,.15],[.55,.22,.05],[1,.85,.5],[1,.5,.1]]],xv=[[[.72,.38,.2],[.45,.2,.1],[.85,.6,.4],[.8,.5,.3]],[[.85,.7,.4],[.6,.45,.25],[.95,.85,.6],[.9,.75,.5]],[[.55,.35,.5],[.3,.18,.3],[.75,.55,.7],[.7,.45,.7]],[[.9,.88,.82],[.6,.55,.5],[1,.97,.9],[.9,.9,.8]],[[.5,.55,.3],[.3,.35,.2],[.7,.72,.45],[.7,.8,.4]],[[.4,.18,.12],[.18,.07,.05],[.6,.3,.2],[.6,.25,.15]],[[.35,.5,.6],[.18,.28,.38],[.6,.75,.85],[.4,.6,.8]],[[.95,.6,.3],[.7,.3,.1],[1,.85,.55],[1,.6,.3]]],_v=[[[.85,.92,1],[.45,.3,.25],[.95,.97,1],[.6,.8,1]],[[.6,.85,.9],[.2,.35,.45],[.85,.97,1],[.4,.9,1]],[[.95,.8,.85],[.55,.3,.35],[1,.92,.95],[1,.7,.8]],[[.95,.92,.75],[.5,.4,.2],[1,.98,.88],[1,.9,.5]],[[.7,.72,.78],[.3,.3,.35],[.92,.93,.97],[.6,.65,.8]],[[.7,.6,.85],[.28,.2,.45],[.9,.85,1],[.6,.5,1]]],Mv=[[[.12,.09,.08],[1,.25,.05],[1,.8,.3],[1,.3,.1]],[[.08,.08,.12],[.1,.4,1],[.6,.9,1],[.3,.5,1]],[[.14,.12,.06],[.8,.9,.1],[1,1,.6],[.9,1,.3]],[[.12,.06,.1],[.9,.1,.5],[1,.6,.85],[1,.3,.7]],[[.1,.12,.1],[.15,.9,.35],[.7,1,.75],[.3,1,.5]]],Ko={temperate:{w:40,oa:[.01,.05,.2],ob:[.04,.2,.45],ga:[.1,.28,.07],gb:[.45,.38,.2],mt:[.45,.42,.4],at:[.25,.5,1],sea:[.45,.56],ice:[.78,.86],lights:1},ocean:{w:15,oa:[0,.06,.25],ob:[.05,.3,.55],ga:[.12,.35,.12],gb:[.55,.5,.3],mt:[.5,.48,.45],at:[.3,.55,1],sea:[.64,.7],ice:[.82,.9],lights:0},jungle:{w:15,oa:[.02,.1,.18],ob:[.05,.35,.38],ga:[.35,.08,.4],gb:[.65,.2,.35],mt:[.4,.3,.42],at:[.5,.35,.9],sea:[.44,.54],ice:[.8,.9],lights:0},arid:{w:10,oa:[.04,.1,.18],ob:[.1,.3,.4],ga:[.5,.38,.18],gb:[.78,.58,.32],mt:[.55,.4,.3],at:[.55,.6,.9],sea:[.34,.4],ice:[.9,.97],lights:1},tundra:{w:10,oa:[.02,.08,.2],ob:[.08,.25,.42],ga:[.25,.3,.22],gb:[.55,.55,.5],mt:[.55,.55,.58],at:[.45,.6,1],sea:[.46,.54],ice:[.38,.52],lights:1},rustsea:{w:10,oa:[.22,.05,.03],ob:[.5,.14,.07],ga:[.2,.26,.08],gb:[.5,.42,.15],mt:[.42,.3,.25],at:[.9,.5,.3],sea:[.46,.56],ice:[.85,.93],lights:0}};function zi(i,e){let t=i()*e.reduce((n,s)=>n+s[0],0);for(const[n,s]of e)if((t-=n)<0)return s;return e[e.length-1][1]}const Ku=i=>[i()*60,i()*60,i()*60],Qn=(i,e,t=.08)=>i.map(n=>Math.max(0,n*(1+(e()*2-1)*t))),Zu=(i,e,t=.1)=>i.map(n=>Qn(n,e,t)),Xa=(i,e)=>e[Math.floor(i()*e.length)];function Vc(i,e){const t=Ko[e];return{uOff:Ku(i),uSea:st(t.sea[0],t.sea[1],i()),uCloudCut:st(.44,e==="arid"?.68:.58,i()),uOceanA:Qn(t.oa,i),uOceanB:Qn(t.ob,i),uGrassA:Qn(t.ga,i),uGrassB:Qn(t.gb,i),uMount:Qn(t.mt,i),uAtmo:t.at,uIceLat:st(t.ice[0],t.ice[1],i()),uLights:t.lights}}function ju(i,e){const t={uOff:Ku(i)};if(e==="rocky")t.uTint=Qn(Xa(i,gv),i);else if(e==="venus")t.uTint=Qn(Xa(i,vv),i);else{const n=Zu(Xa(i,e==="desert"?xv:e==="ice"?_v:Mv),i);Object.assign(t,{uA:n[0],uB:n[1],uC:n[2],uAtmo:n[3]}),e==="desert"&&(t.uCap=i()<.7?1:0,t.uDunes=st(.3,1.4,i()))}return t}function Wr(i,e,t,n,s){const a=[];let r=t.radius*(s?2.7:1.9);for(let o=0;o<n;o++){r*=st(1.12,1.3,i());const u=n>=4&&o>=n-2;u&&(r*=1.35);const c=a[a.length-1],l=x=>c?c.dist+c.radius+x+4:0,p=Math.min(st(.5,3.6,Math.pow(i(),1.8)),t.radius*.4)*(u?.6:1),d=t.kind==="giant",h=o===n-1&&d&&i()<.3?"venus":zi(i,[[d?4:6,"rocky"],[d?3:1,"ice"],[d&&o===0?2:.4,"lava"],[1,"desert"]]),v=ju(i,h);r=Math.max(r,l(h==="venus"?Math.max(p,3):p)),a.push({name:e(),kind:h,radius:h==="venus"?Math.max(p,3):p,dist:r,period:(u&&i()<.55?-1:1)*6*Math.pow(r/42,1.5)*st(.85,1.15,i()),incl:u?.25+i()*.4:(i()-.5)*.12,plane:u||i()<.2?"ecl":"eq",tint:h==="venus"?Qn([.95,.6,.28],i,.3):h==="rocky"?Qn(Xa(i,Sv),i):[1,1,1],uniforms:v})}return a}const Sv=[[1.3,1.3,1.3],[.7,.65,.6],[2.2,1.9,.7],[1.1,1,.95],[1.4,.8,.6],[2.2,2.2,2.4],[.85,.9,1.1],[.5,.5,.55],[1.5,1,.7]];function bv(i,e){return e<.6?zi(i,[[34,"lava"],[30,"rocky"],[18,"venus"],[18,"desert"]]):e<1.7?zi(i,[[22,"desert"],[20,"rocky"],[16,"venus"],[10,"garden"],[3,"lava"]]):zi(i,[[38,"ice"],[26,"rocky"],[14,"desert"],[4,"venus"]])}function yv(i,e,t){const n=Math.sqrt(e.lum),s=2.7*n,a=qt(n),r=4+Math.floor(i()*5),o=[];let u=st(.2,.5,i())*Math.max(n,.35),c=0;for(let h=0;h<r;h++){h>0&&(u*=e.extent>80?st(1.35,1.6,i()):st(1.5,1.9,i()));const v=Math.max(qt(u),c*1.4,e.extent*6);v>qt(u)&&(u=Math.pow(v/600,1/.8)),c=v;const m=u>s&&i()<.75,f={orbit:v,tilt:i()<.08?3+i()*.3:i()*.5,spin:(i()<.12?-1:1)*st(.08,1.2,i()),incl:i()*.08};if(f.name=t(),m){const M=i()<.4;f.kind="giant",f.mass=M?st(10,40,i()):Math.exp(st(Math.log(40),Math.log(700),i())),f.radius=M?st(12,16,i()):Math.min(34,Math.max(15,24*Math.pow(f.mass/318,.15)));const A=Zu(Gc[M?2+Math.floor(i()*2):Math.floor(i()*Gc.length)],i);f.uniforms={uA:A[0],uB:A[1],uC:A[2],uFreq:st(4,14,i()),uSpot:i()<.4?1:0,uWarp:st(.5,2.2,i()),uAtmo:A[3]},i()<.35&&(f.rings=[1.3+i()*.1,st(1.9,2.6,i())]),f.moons=Wr(i,t,f,2+Math.floor(i()*(f.mass>100?8:5)),!!f.rings)}else{let M=bv(i,v/a);if(M==="garden"&&(M="earth"),f.kind=M,f.mass=Math.exp(st(Math.log(.05),Math.log(2.5),i())),f.radius=7.5*Math.pow(f.mass,.28),M==="earth"){const A=zi(i,Object.entries(Ko).map(([y,E])=>[E.w,y]));f.mass=st(.5,1.8,i()),f.radius=7.5*Math.pow(f.mass,.28),f.uniforms=Vc(i,A)}else f.uniforms=ju(i,M);f.mass>.5&&i()<.5&&(f.moons=Wr(i,t,f,i()<.3?2:1,!1))}o.push(f)}let l=-1,p=1/0;o.forEach((h,v)=>{if(h.kind==="giant")return;const x=Math.abs(Math.log(h.orbit/a));x<p&&(p=x,l=v)}),l<0&&(l=0,Object.assign(o[0],{kind:"rocky",mass:1,radius:7.5,rings:void 0,moons:void 0}));const d=o[l];d.kind="earth",d.mass=st(.6,1.8,i()),d.radius=7.5*Math.pow(d.mass,.28),d.tilt=i()*.5,d.spin=st(.3,.9,i()),d.uniforms=Vc(i,zi(i,Object.entries(Ko).map(([h,v])=>[v.w,h]))),!d.moons&&i()<.7&&(d.moons=Wr(i,t,d,i()<.25?2:1,!1));for(const h of o){if(!h.moons)continue;const v=Math.min(...o.filter(x=>x!==h).map(x=>Math.abs(x.orbit-h.orbit)),1/0);h.moons=h.moons.filter(x=>x.dist*3<v),h.moons.length||delete h.moons}return{specs:o,home:l,hz:a}}function dr(i=0){const e=Math.abs(Math.floor(Number(i)||0));if(e===0)return{seed:e,name:"sun",sky:cv,star:uv,sunMass:qo,planets:Vr,home:2,outer:Vr[Vr.length-1].orbit};const t=Os(e),n=hv(t),s=av(e),a=s?Yo(t,s.name,Hc(s.cls),{squash:s.squash}):Yo(t,n());(s?s.comp:t()<.32)&&mv(t,a,n,s&&Hc(s.comp));const r=fv(t),{specs:o,home:u}=yv(t,a,n);return{seed:e,name:a.name,sky:r,star:a,sunMass:qo,planets:o,home:u,outer:o[o.length-1].orbit}}const Pi=`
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
`,Ev=`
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
`,wv=`
  precision highp float;
  uniform float uTime;
  uniform vec3 uHeat0, uHeat1, uHeat2, uHeat3;   // cool -> white-hot, set per star
  uniform float uSpotCut;                         // higher = fewer sunspots
  uniform float uGran, uCon;                      // granulation scale, surface contrast
  varying vec3 vObj;
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  ${Pi}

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
    heat -= penumbra * 0.22 + spot * 0.6;

    // Bright faculae / active regions that pulse.
    float act = smoothstep(0.62, 0.8, fbm(p * 3.0 + vec3(t * 0.03, 7.0, 1.0)));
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
`,Tv=`
  uniform float uScale;
  varying vec2 vP;
  void main() {
    vP = position.xy;                       // -1..1 across the quad
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uScale;
    gl_Position = projectionMatrix * mv;
  }
`,Av=`
  precision highp float;
  uniform float uTime;
  uniform float uExtent;                    // quad half-size in sun radii
  uniform vec2 uAxis;                       // projected spin axis (unit), view space
  uniform float uB;                         // projected polar semi-axis (oblate limb)
  uniform vec3 uCorO, uCorI, uPromO, uPromI;  // corona / prominence colours, set per star
  varying vec2 vP;
  ${Pi}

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
`,Rv=`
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
`,Cv=`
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
`;function Pv(i=80,e=8){const t=[],n=[];for(let a=0;a<=i;a++)for(let r=0;r<=e;r++)t.push(a/i,r/e*Math.PI*2,0);for(let a=0;a<i;a++)for(let r=0;r<e;r++){const o=a*(e+1)+r,u=o+e+1;n.push(o,u,o+1,u,u+1,o+1)}const s=new Ft;return s.setAttribute("position",new Dt(t,3)),s.setIndex(n),s}function Lv(i,e,t=7){const n=new nn,s=Pv(),a=[];for(let c=0;c<t;c++){const l=[1,.82].map((p,d)=>{const h=new it({uniforms:{uN:{value:new D(0,1,0)},uE:{value:new D(1,0,0)},uR:{value:i},uW:{value:.15},uH:{value:.3},uRise:{value:0},uLift:{value:0},uHScale:{value:p},uTime:{value:0},uLife:{value:0},uSeed:{value:c*1.7+d},uArcA:{value:new D(...e.arc[0])},uArcB:{value:new D(...e.arc[1])}},vertexShader:Rv,fragmentShader:Cv,transparent:!0,depthWrite:!1,blending:Pn,side:yn}),v=new Nt(s,h);return v.frustumCulled=!1,v.renderOrder=2,n.add(v),h});a.push({strands:l,period:9+c*1.7,phase:c*.37,cyc:-1})}const r=new D;function o(c){const l=new D().randomDirection();r.randomDirection();const p=r.sub(l.clone().multiplyScalar(r.dot(l))).normalize();c.n=l,c.e=p,c.w=.12+.12*Math.random(),c.H=.2+.3*Math.random()}function u(c){for(const l of a){const p=c/l.period+l.phase,d=Math.floor(p),h=p-d;d!==l.cyc&&(l.cyc=d,o(l));const v=Math.min(h/.75,1),x=1-Math.pow(1-v,3),m=(A,y,E)=>{const w=Math.min(Math.max((E-A)/(y-A),0),1);return w*w*(3-2*w)},f=m(0,.04,h)*(1-m(.78,1,h)),M=Math.max(0,h-.6)*.5;for(const A of l.strands){const y=A.uniforms;y.uN.value.copy(l.n),y.uE.value.copy(l.e),y.uW.value=l.w,y.uH.value=l.H,y.uRise.value=x,y.uLift.value=M,y.uLife.value=f,y.uTime.value=c}}}return{object:n,update:u}}function Wc({radius:i=36,star:e=dr(0).star}={}){const t=new nn,n=p=>new D(...p),s={uTime:{value:0},uHeat0:{value:n(e.ramp[0])},uHeat1:{value:n(e.ramp[1])},uHeat2:{value:n(e.ramp[2])},uHeat3:{value:n(e.ramp[3])},uSpotCut:{value:e.spotCut},uGran:{value:e.gran??1},uCon:{value:e.con??1}},a=new Nt(new qn(i,96,64),new it({uniforms:s,vertexShader:Ev,fragmentShader:wv})),r=new nn;r.add(a),r.scale.y=e.squash??1;const o=Lv(i,e,e.arcs??7);r.add(o.object),t.add(r);const u=9,c=new Nt(new _s(2,2),new it({uniforms:{uTime:s.uTime,uScale:{value:i*u},uExtent:{value:u},uAxis:{value:new Le(0,1)},uB:{value:1},uCorO:{value:n(e.corona[0])},uCorI:{value:n(e.corona[1])},uPromO:{value:n(e.prom[0])},uPromI:{value:n(e.prom[1])}},vertexShader:Tv,fragmentShader:Av,transparent:!0,depthWrite:!1,blending:Pn}));c.frustumCulled=!1,c.renderOrder=1,t.add(c);const l=new zh(e.light,4e5,0,2);return t.add(l),{object:t,radius:i,update(p,d){if(s.uTime.value=p,d){const h=e.squash??1,v=new D(0,1,0).transformDirection(d.matrixWorldInverse),x=Math.hypot(v.x,v.y),m=c.material.uniforms;x>1e-4&&m.uAxis.value.set(v.x/x,v.y/x),m.uB.value=Math.sqrt(Math.max(1-(1-h*h)*x*x,.001))}r.rotation.y=p*.04,o.update(p)}}}class Dv{constructor({sunMass:e=4e4,softening:t=1}={}){this.sunMass=e,this.eps2=t*t,this.bodies=[]}add(e,t,n){const s={mass:e,pos:t.clone(),vel:n.clone(),acc:new D};return this.bodies.push(s),this._accel(s),s}circularSpeed(e){return Math.sqrt(this.sunMass/e)}_accelAll(){for(const e of this.bodies)this._accel(e)}_accel(e){const t=e.acc.set(0,0,0),n=new D;n.copy(e.pos).negate();let s=n.lengthSq()+this.eps2;t.addScaledVector(n,this.sunMass/(s*Math.sqrt(s)));for(const a of this.bodies)a!==e&&(n.subVectors(a.pos,e.pos),s=n.lengthSq()+this.eps2,t.addScaledVector(n,a.mass/(s*Math.sqrt(s))))}step(e,t=8){const n=e/t;for(let s=0;s<t;s++){for(const a of this.bodies)a.pos.addScaledVector(a.vel,n).addScaledVector(a.acc,.5*n*n),a.prevAcc=(a.prevAcc||new D).copy(a.acc);this._accelAll();for(const a of this.bodies)a.vel.addScaledVector(a.prevAcc.add(a.acc),.5*n)}}}const Zo=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main() {
    vObj = normalize(position);
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,yi=`
  precision highp float;
  uniform float uTime; uniform float uR; uniform vec3 uSunObj; uniform vec3 uOff;
  uniform vec4 uOcc[10]; uniform float uSunR;   // other bodies of this planet system (world xyz, radius) that may shadow this one
  // Soft eclipse shadows: how much of the sun's disc reaches P past the occluder spheres (1 = fully lit).
  float occlusion(vec3 P) {
    float lit = 1.0;
    vec3 L = normalize(-P);
    float dS = length(P);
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
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  ${Pi}
  // Real surface maps (Earth, Moon, Mars). uUseMap flips on once the images have loaded.
  uniform sampler2D tMap; uniform sampler2D tAux; uniform sampler2D tLights; uniform float uUseMap;
  vec4 mapTex(sampler2D t, vec3 p) {
    float u = atan(p.z, -p.x) * 0.15915494;                // longitude, matching three.js sphere UVs
    float v = 0.5 + asin(clamp(p.y, -1.0, 1.0)) * 0.31830989;
    vec2 a = vec2(fract(u), v), b = vec2(fract(u + 0.5), v);
    bool useA = fwidth(a.x) <= fwidth(b.x);                // pick the seam-free derivative so mips don't glitch
    vec2 dx = useA ? dFdx(a) : dFdx(b), dy = useA ? dFdy(a) : dFdy(b);
    return textureGrad(t, a, dx, dy);
  }
  vec3 gBump = vec3(0.0);
  // Bump mapping from a procedural height field (surface-gradient method, screen-space derivatives).
  // amp is relief relative to the planet radius; it fades out when features shrink below a pixel.
  vec3 bumpN(float h, float amp) {
    vec3 N = normalize(vN);
    vec3 dpx = dFdx(vW), dpy = dFdy(vW);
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
    vec3 L = normalize(-vW);
    vec3 V = normalize(cameraPosition - vW);
    float ndl = dot(Ng, L);
    ndlOut = ndl;
    float sh = occlusion(vW);
    float diff = max(dot(N, L), 0.0) * sh;
    float fres = pow(1.0 - max(dot(Ng, V), 0.0), 2.5);
    vec3 c = albedo * (diff * 1.15 + 0.02);
    c += atmo * fres * atmoStr * 1.6 * smoothstep(-0.25, 0.45, ndl) * (0.35 + 0.65 * sh);
    // sunset band: light scattered red-orange along the terminator, strongest toward the limb
    c += vec3(1.0, 0.5, 0.22) * step(0.001, atmoStr) * atmoStr * 0.3 * exp(-(ndl / 0.18) * (ndl / 0.18)) * (0.2 + 2.0 * fres);
    return c;
  }
`,Nv={venus:{c:[1,.8,.45],t:.16,s:1.3},earth:{c:[.25,.5,1],t:.13,s:1.4},giant:{t:.08,s:1},desert:{c:[.8,.5,.3],t:.05,s:.6},ice:{c:[.6,.8,1],t:.04,s:.35},lava:{c:[1,.35,.1],t:.07,s:.9}};function Xc(i,e,t,n,s){return new Nt(new qn(i*(1+t),64,48),new it({uniforms:{uColor:{value:new D(...e)},uStr:{value:n},uR:{value:i},uT:{value:t},uTime:s},transparent:!0,depthWrite:!1,blending:Pn,side:fn,vertexShader:`varying vec3 vN; varying vec3 vW; varying vec3 vL;
        void main(){ vL = normalize(position); vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${Pi}
        uniform vec3 uColor; uniform float uStr; uniform float uTime;
        varying vec3 vN; varying vec3 vW; varying vec3 vL;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW), L = normalize(-vW);
          float k = clamp(-dot(N, V), 0.0, 1.0);           // 0 at the shell edge, up toward the planet limb
          float glow = pow(k, 2.2);
          float NL = dot(N, L);
          float back = pow(max(dot(-V, L), 0.0), 4.0);     // looking toward the sun through the limb
          float lit = smoothstep(-0.35, 0.5, NL) + back * 1.6 * smoothstep(-0.6, 0.2, NL);
          vec3 col = mix(uColor, vec3(1.0, 0.45, 0.2), (1.0 - smoothstep(0.0, 0.4, NL)) * 0.8); // reddens toward the terminator
          float haze = 0.8 + 0.4 * fbm(vL * 3.0 + vec3(uTime * 0.01, 0.0, 0.0));   // thin and thick patches of air
          gl_FragColor = vec4(col * glow * lit * uStr * haze, 1.0);
        }`}))}const Rs=`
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
`,jo={rocky:`
    ${yi}
    uniform vec3 uTint, uHiA, uHiB, uLoA, uCrackC;
    uniform float uMare, uCrat, uCrack, uVolc;     // maria threshold (<0: per-world), crater density, cracks, volcanism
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
      vec3 p = normalize(vObj) + uOff;
      if (uUseMap > 0.5) {                                          // real lunar albedo map + a little extra close-up crater detail
        vec3 pn0 = normalize(vObj);
        float g = mapTex(tMap, pn0).r;
        float hh = 0.0, aa = 0.0;
        craterLayer(p, 26.0, 0.45, hh, aa);
        craterLayer(p, 60.0, 0.45, hh, aa);
        float fn = fbm(p * 70.0);
        vec3 col = vec3(g) * vec3(1.12, 1.07, 1.0) * (1.0 + aa * 0.5) * (0.9 + 0.2 * fn) * uTint;
        gBump = bumpN(g * 0.012 + hh * 0.6 + fn * 0.0008, 0.9);
        float nd0;
        gl_FragColor = vec4(shade(max(col, 0.0), vec3(0.0), 0.0, 0.0, nd0), 1.0);
        return;
      }
      float n = fbm(p * 4.0);
      // maria: smooth dark basins; amount differs per world (Mercury/Moon-like vs. highland-only)
      float mareAmt = uMare >= 0.0 ? uMare : 0.5 + 0.18 * sin(uOff.x * 13.0 + uOff.y * 5.0);
      float mareN = fbm(p * 1.3 + 11.0) + 0.12 * fbm(p * 5.0);
      float mare = smoothstep(mareAmt, mareAmt + 0.05, mareN);

      float h = 0.0, alb = 0.0;
      craterLayer(p, 3.5, 0.35 * uCrat, h, alb);
      float hBig = h;
      craterLayer(p, 8.0, 0.5 * uCrat, h, alb);
      craterLayer(p, 18.0, 0.55 * uCrat, h, alb);
      craterLayer(p, 40.0, 0.5 * uCrat, h, alb);
      h = mix(h, hBig * 0.6, mare * 0.8);          // plains bury the smaller craters
      alb *= 1.0 - 0.6 * mare;

      vec3 highland = mix(uHiA, uHiB, n);
      vec3 mareCol = mix(uLoA, uLoA * 1.65, fbm(p * 9.0));
      vec3 col = mix(highland, mareCol, mare);
      // lineae (Europa, Enceladus, Triton): thin brownish cracks in the ice
      float r1 = 1.0 - abs(2.0 * fbm(p * 3.0 + 1.7) - 1.0), r2 = 1.0 - abs(2.0 * fbm(p * 7.0 + 4.2) - 1.0);
      float crack = max(smoothstep(0.94, 0.985, r1), smoothstep(0.96, 0.99, r2) * 0.7) * uCrack;
      col = mix(col, uCrackC, crack * 0.85);
      h -= crack * 0.0015;
      // volcanism (Io): dark calderas with hot rims, sulphur and red mottling
      float vf = fbm(p * 9.0 + 5.0);
      float vcore = smoothstep(0.66, 0.72, vf), vring = smoothstep(0.6, 0.66, vf) * (1.0 - vcore);
      col = mix(col, vec3(0.07, 0.05, 0.045), vcore * uVolc);
      col += vec3(0.5, 0.17, 0.04) * vring * uVolc * 0.5;
      col = mix(col, vec3(0.85, 0.42, 0.2), smoothstep(0.55, 0.78, fbm(p * 4.0 + 8.0)) * uVolc * 0.45);
      col *= 1.0 + uVolc * (fbm(p * 3.0 + 2.0) - 0.5) * 0.5;
      float fine = fbm(p * 24.0);
      col *= clamp(1.0 + alb, 0.7, 1.9) * (0.88 + 0.24 * fine) * uTint;
      gBump = bumpN(h + n * 0.01 + fine * 0.002, 0.7);
      float nd;
      gl_FragColor = vec4(shade(max(col, 0.0), vec3(0.0), 0.0, 0.0, nd), 1.0);
    }
  `,venus:`
    ${yi}
    ${Rs}
    uniform vec3 uTint;
    void main() {
      vec3 p = normalize(vObj) + uOff;
      vec3 w = vec3(fbm(p * 2.5 + vec3(uTime * 0.01, 0.0, 0.0)),
                    fbm(p * 2.5 + vec3(3.0, uTime * 0.01, 1.0)), 0.0) - 0.5;
      vec3 q = p + vec3(w.xy, 0.0) * 0.6;
      float n = fbm(q * vec3(2.0, 5.0, 2.0) + vec3(uTime * 0.02, 0.0, 0.0));
      float streak = fbm(q * vec3(1.5, 9.0, 1.5) + 4.0);
      vec3 col = mix(vec3(0.82, 0.58, 0.28), vec3(0.98, 0.88, 0.62), n);
      col *= (0.85 + 0.25 * streak) * uTint;
      col *= 1.0 - 0.3 * uShadow * cloudShadow(normalize(vObj));      // haze shadows on the deck below
      gBump = bumpN(n + streak * 0.3, 0.006);
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0), 0.5);  // limb darkening
      float nd;
      gl_FragColor = vec4(shade(col, vec3(1.0, 0.8, 0.45), 0.9, 0.0, nd), 1.0);
    }
  `,earth:`
    ${yi}
    ${Rs}
    uniform float uSea, uIceLat, uLights;
    uniform vec3 uOceanA, uOceanB, uGrassA, uGrassB, uMount, uAtmo;
    void main() {
      vec3 pn = normalize(vObj);
      vec3 p = pn + uOff;                 // per-planet terrain offset: same shader, different world
      float h = fbm(p * 2.6 + 7.0);
      float land = smoothstep(uSea, uSea + 0.03, h);
      float elev = fbm(p * 9.0);
      vec3 ocean = mix(uOceanA, uOceanB, smoothstep(0.2, 0.5, h));
      vec3 grass = mix(uGrassA, uGrassB, smoothstep(0.35, 0.7, elev));
      vec3 mount = uMount;
      vec3 ground = mix(grass, mount, smoothstep(0.62, 0.8, h + elev * 0.2));
      float lat = abs(pn.y);
      float ice = smoothstep(uIceLat, uIceLat + 0.06, lat + (fbm(p * 8.0) - 0.5) * 0.12);
      vec3 col = mix(ocean, ground, land);
      col = mix(col, vec3(0.92, 0.95, 1.0), ice);
      float cityMask = smoothstep(0.60, 0.68, fbm(p * 38.0)) * smoothstep(0.54, 0.6, h);
      if (uUseMap > 0.5) {                                          // the real Earth
        vec3 tc = mapTex(tMap, pn).rgb;
        float wat = mapTex(tAux, pn).r;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        land = 1.0 - smoothstep(0.35, 0.65, wat);
        ice = smoothstep(0.58, 0.78, lum) * smoothstep(0.55, 0.85, abs(pn.y)) * (1.0 - 0.0);
        col = tc * 1.18 * (0.95 + 0.1 * fbm(p * 60.0));
        h = lum * 1.2; elev = lum * 0.8;
        cityMask = mapTex(tLights, pn).r * 1.7;
      }

      // clouds live on their own shell; here we only need their mask and their shadow on the ground
      float cloud = cloudMask(cloudH(rotY(pn, -uCloudRotY)));
      vec3 Ls = uSunObj - pn * dot(uSunObj, pn);                    // sun direction projected onto the surface
      float shadow = cloudMask(cloudH(rotY(normalize(pn + Ls * 0.035), -uCloudRotY)));
      col *= 1.0 - 0.45 * shadow;
      // relief: continents and mountain ranges (ocean stays flat)
      // brightness is not height (bright Sahara sand is not a mountain range): keep the relief low and broad
      float elevH = land * (0.3 + 0.5 * smoothstep(0.1, 0.7, h) + 0.25 * elev);
      gBump = bumpN(elevH, 0.0045);

      float nd;
      vec3 c = shade(col, uAtmo, 1.1, 0.0, nd);
      // sun glint on open water
      vec3 N = normalize(vN), L = normalize(-vW), V = normalize(cameraPosition - vW);
      float spec = pow(max(dot(reflect(-L, N), V), 0.0), 60.0) * (1.0 - land) * (1.0 - cloud) * (1.0 - ice);
      c += vec3(1.0, 0.9, 0.7) * spec * 0.8;
      // city lights on the night side
      float lights = (1.0 - smoothstep(-0.08, 0.06, nd)) * land * (1.0 - cloud) * (1.0 - ice)
                   * cityMask;
      c += vec3(1.0, 0.75, 0.35) * lights * 0.7 * uLights;
      gl_FragColor = vec4(c, 1.0);
    }
  `,desert:`
    ${yi}
    ${Rs}
    uniform vec3 uA, uB, uC, uAtmo;
    uniform float uCap, uDunes;
    void main() {
      vec3 pn = normalize(vObj);
      vec3 p = pn + uOff;
      if (uUseMap > 0.5) {                                          // Viking colour mosaic
        vec3 tc = mapTex(tMap, pn).rgb;
        float lum = dot(tc, vec3(0.3, 0.59, 0.11));
        float fn = fbm(p * 50.0);
        vec3 col = tc * 1.35 * (0.92 + 0.16 * fn);
        col *= 1.0 - 0.45 * uShadow * cloudShadow(pn);
        gBump = bumpN(lum * 0.014 + fn * 0.0015, 0.9);
        float nd0;
        gl_FragColor = vec4(shade(col, uAtmo, 0.5, 0.0, nd0), 1.0);
        return;
      }
      float n = fbm(p * 3.0);
      float m = fbm(p * 9.0 + n * 2.0);
      vec3 col = mix(uA, uB, smoothstep(0.3, 0.7, n));
      col = mix(col, uC, smoothstep(0.45, 0.8, m) * 0.5);
      float dunes = sin(pn.y * 60.0 + fbm(p * 5.0) * 14.0) * 0.5 + 0.5;      // wind-blown ripples
      col *= 0.88 + 0.24 * dunes * uDunes;
      float rid = 1.0 - abs(2.0 * fbm(p * 4.0 + 3.0) - 1.0);
      float canyon = smoothstep(0.90, 0.985, rid);
      col = mix(col, uB * 0.4, canyon * 0.7);
      float cap = smoothstep(0.82, 0.9, abs(pn.y) + (fbm(p * 8.0) - 0.5) * 0.1) * uCap;
      col = mix(col, vec3(0.93, 0.95, 1.0), cap);
      col *= 1.0 - 0.45 * uShadow * cloudShadow(pn);
      gBump = bumpN(n * 3.0 + m * 1.2 + dunes * uDunes * 0.12 - canyon * 1.0, 0.0045);
      float nd;
      gl_FragColor = vec4(shade(col, uAtmo, 0.5, 0.0, nd), 1.0);
    }
  `,ice:`
    ${yi}
    uniform vec3 uA, uB, uC, uAtmo;
    uniform float uHeart;
    void main() {
      vec3 pn = normalize(vObj);
      vec3 p = pn + uOff;
      float n = fbm(p * 4.0);
      vec3 col = mix(uA, uC, smoothstep(0.35, 0.7, n));
      float r1 = 1.0 - abs(2.0 * fbm(p * 3.0 + 1.7) - 1.0);
      float r2 = 1.0 - abs(2.0 * fbm(p * 7.0 + 4.2) - 1.0);
      float crack = max(smoothstep(0.955, 0.99, r1), smoothstep(0.97, 0.995, r2) * 0.7);
      float blot = smoothstep(0.55, 0.75, fbm(p * 6.0 + 9.0));
      col = mix(col, uB, crack * 0.55);
      col = mix(col, uB * 1.4, blot * 0.3);
      // Pluto: a big bright nitrogen-ice 'heart' with a dark reddish equatorial belt opposite it
      vec3 hc = normalize(vec3(-0.93, 0.34, 0.08));
      float hd = length(pn - hc) + (fbm(p * 7.0) - 0.5) * 0.12;
      float heart = (1.0 - smoothstep(0.42, 0.52, hd)) * uHeart;
      float belt = (1.0 - smoothstep(0.1, 0.3, abs(pn.y + 0.05))) * smoothstep(0.2, 0.6, pn.x) * smoothstep(0.4, 0.7, fbm(p * 3.0 + 2.0)) * uHeart;
      col = mix(col, vec3(0.34, 0.17, 0.11), belt * 0.8);
      col = mix(col, vec3(0.98, 0.95, 0.9), heart);
      crack *= 1.0 - heart;
      gBump = bumpN(n * 1.2 - crack * 0.7 + blot * 0.3 - heart * 0.3, 0.0028);
      float nd;
      vec3 c = shade(col, uAtmo, 0.35, 0.0, nd);
      vec3 N = normalize(vN), L = normalize(-vW), V = normalize(cameraPosition - vW);
      c += vec3(0.8, 0.9, 1.0) * pow(max(dot(reflect(-L, N), V), 0.0), 30.0) * 0.25;   // icy sheen
      gl_FragColor = vec4(c, 1.0);
    }
  `,lava:`
    ${yi}
    uniform vec3 uA, uB, uC, uAtmo;
    void main() {
      vec3 pn = normalize(vObj);
      vec3 p = pn + uOff;
      float n = fbm(p * 4.0);
      float m = fbm(p * 12.0);
      vec3 crust = mix(uA * 0.6, uA * 1.5, n) * (0.7 + 0.5 * m);
      float r1 = 1.0 - abs(2.0 * fbm(p * 3.5 + 2.1) - 1.0);
      float r2 = 1.0 - abs(2.0 * fbm(p * 9.0 + 5.3) - 1.0);
      float crack = max(smoothstep(0.90, 0.985, r1), smoothstep(0.93, 0.99, r2) * 0.8);
      float lakes = 1.0 - smoothstep(0.29, 0.34, fbm(p * 2.2 + 7.0));
      float glow = clamp(max(crack, lakes), 0.0, 1.0);
      float flow = fbm(p * 14.0 + vec3(0.0, uTime * 0.05, 0.0));
      vec3 emit = mix(uB, uC, smoothstep(0.3, 0.9, flow)) * glow * (0.8 + 0.3 * sin(uTime * 1.3 + m * 20.0)) * 1.6;
      gBump = bumpN(n * 4.0 + m - glow * 2.0, 0.006);
      float nd;
      vec3 c = shade(crust * (1.0 - glow * 0.8), uAtmo, 0.6, 0.0, nd);
      gl_FragColor = vec4(c + emit, 1.0);
    }
  `,clouds:`
    ${yi}
    ${Rs}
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
    ${yi}
    ${Rs}
    uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
    uniform float uFreq; uniform float uSpot; uniform float uWarp; uniform vec3 uAtmo;
    void main() {
      vec3 p = normalize(vObj);
      float lat = p.y;
      float t = uTime;
      float warp = (fbm(vec3(p.x * 3.0, lat * 7.0, p.z * 3.0) + vec3(t * 0.02, 0.0, 0.0)) - 0.5) * uWarp;
      float shear = vnoise(vec3(lat * uFreq * 0.5, 1.0, 0.0));
      float b = vnoise(vec3((lat + warp * 0.13) * uFreq, 3.0, 0.0));
      float b2 = fbm(vec3(p.x * 5.0 + t * 0.03 * (0.5 + shear), lat * uFreq * 2.0, p.z * 5.0));
      vec3 col = mix(uA, uB, smoothstep(0.25, 0.75, b));
      col = mix(col, uC, smoothstep(0.55, 0.8, b2) * 0.6);
      col *= 0.88 + 0.24 * b2;
      col *= 1.0 - 0.3 * uShadow * cloudShadow(p);                  // high haze shadows on the bands

      // Great storm
      vec3 s = normalize(vec3(0.8, -0.28, 0.5));
      vec3 dp = (p - s) * vec3(1.0, 2.2, 1.0);
      float d = length(dp);
      float spot = (1.0 - smoothstep(0.10, 0.22, d)) * uSpot;
      float swirl = fbm(p * 24.0 + vec3(0.0, d * 10.0 - t * 0.1, 0.0));
      col = mix(col, mix(vec3(0.62, 0.20, 0.10), vec3(0.85, 0.45, 0.25), swirl), spot);
      gBump = bumpN(b2 + b * 0.5 + spot * 0.6, 0.004);
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0), 0.5);  // limb darkening

      float nd;
      gl_FragColor = vec4(shade(col, uAtmo, 0.5, 0.0, nd), 1.0);
    }
  `},Iv=`
  precision highp float;
  ${Pi}
  uniform float uInner; uniform float uOuter; uniform vec3 uNormal;
  varying vec3 vL; varying vec3 vW;
  void main() {
    float r = length(vL.xy);
    float t = (r - uInner) / (uOuter - uInner);
    float fine = vnoise(vec3(r * 1.6, 0.0, 0.0)) * 0.6 + vnoise(vec3(r * 5.5, 2.0, 0.0)) * 0.4;
    float gap = 1.0 - 0.9 * exp(-((t - 0.64) / 0.025) * ((t - 0.64) / 0.025));
    float inner = smoothstep(0.0, 0.25, t) * 0.7 + 0.3;
    float a = smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.96, 1.0, t));
    a *= (0.25 + 0.75 * fine) * gap * inner;
    vec3 L = normalize(-vW);
    float lit = 0.35 + 0.65 * abs(dot(normalize(uNormal), L));
    vec3 col = mix(vec3(0.55, 0.47, 0.36), vec3(0.85, 0.77, 0.62), fine) * lit;
    gl_FragColor = vec4(col, a * 0.9);
  }
`,Uv=`
  varying vec3 vL; varying vec3 vW;
  void main() {
    vL = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;function qc(i,e,t){const n=(...a)=>({value:new D(...a)}),s={uTime:e};for(const[a,r]of Object.entries(i.uniforms||{}))s[a]={value:Array.isArray(r)?new D(...r):r};s.uTint??=n(...t||[1,1,1]),s.uHiA??=n(.3,.28,.265),s.uHiB??=n(.62,.575,.52),s.uLoA??=n(.17,.165,.165),s.uCrackC??=n(.45,.28,.18),s.uCloudRotY??={value:0},s.uShape??=n(1,1,1),s.uShadow??={value:0},s.uStorm??={value:0},s.uStormSeed??=n(0,0,0),s.uUseMap??={value:0};for(const a of["tMap","tAux","tLights"])s[a]??={value:Ju};return s.uMare??={value:-1},s.uCrat??={value:1},s.uCrack??={value:0},s.uVolc??={value:0},s.uHeart??={value:0},s.uOff??=n(0,0,0),s.uSea??={value:.5},s.uCloudCut??={value:.5},s.uOceanA??=n(.01,.05,.2),s.uOceanB??=n(.04,.2,.45),s.uGrassA??=n(.1,.28,.07),s.uGrassB??=n(.45,.38,.2),s.uMount??=n(.45,.42,.4),s.uIceLat??={value:.8},s.uLights??={value:1},s.uAtmo??=n(.25,.5,1),s.uWarp??={value:1},s.uCap??={value:1},s.uDunes??={value:1},s.uA??=n(.5,.5,.5),s.uB??=n(.3,.3,.3),s.uC??=n(.8,.8,.8),s.uR={value:i.radius},s.uOcc={value:Array.from({length:10},()=>new At)},s.uSunR={value:1},s.uSunObj=n(0,0,1),s}const Ra=new yt,os=new D,Ov={earth:{t:.012,storm:1,col:[1,1,1],alpha:.92,shape:[1,1,1],rel:i=>i*.2},desert:{t:.014,cut:.64,shadow:1,col:[1,.95,.88],alpha:.5,shape:[1,1.4,1],rel:i=>i*.15},venus:{t:.02,cut:.38,shadow:1,col:[1,.93,.72],alpha:.55,shape:[1,3.5,1],rel:()=>-.2},giant:{t:.01,cut:.52,shadow:1,col:[.95,.95,1],alpha:.2,shape:[1,5,1],rel:i=>-.12*i}};function Yc(i,e,t,n,s,a,r){const o=Ov[t];if(!o)return null;const u=r||o.col;t!=="earth"&&(n.uCloudCut.value=o.cut),n.uShape.value.set(...o.shape),n.uShadow.value=o.shadow??0,n.uStorm.value=o.storm??0,n.uStormSeed.value.copy(n.uOff.value).multiplyScalar(.37).addScalar(1.7);const c={uTime:s,uR:{value:e},uSunObj:n.uSunObj,uCloudCut:n.uCloudCut,uCloudCol:{value:new D(...u)},uCloudAlpha:{value:o.alpha},uShape:n.uShape,uStorm:n.uStorm,uStormSeed:n.uStormSeed,uOcc:n.uOcc,uSunR:n.uSunR},l=new Nt(new qn(e*(1+o.t),96,64),new it({uniforms:c,vertexShader:Zo,fragmentShader:jo.clouds,transparent:!0,depthWrite:!1}));return i.add(l),{shell:l,rate:o.rel(a),surfaceU:n,isEarth:t==="earth"}}const Ju=new ar(new Uint8Array([128,128,128,255]),1,1);Ju.needsUpdate=!0;const Fv=new Uh;let Qu=8;const Ds=new Map;function $u(i,e){return Ds.has(i)||Ds.set(i,Fv.loadAsync(`./textures/${i}`).then(t=>(t.colorSpace=e==="tAux"?ui:Rn,t.wrapS=Ti,t.anisotropy=Qu,Ds.get(i).tex=t,t),()=>null)),Ds.get(i)}function Bv(i){Qu=i;for(const e of Ds.values())e.tex&&e.tex.anisotropy!==i&&(e.tex.anisotropy=i,e.tex.needsUpdate=!0)}function zv(i,e,t){const n=[];for(const a of i.planets.flatMap(r=>[r,...r.moons||[]]))for(const[r,o]of Object.entries(a.maps||{}))n.push([o,r]);let s=0;return Promise.all(n.map(([a,r])=>$u(a,r).then(o=>{o&&e&&e.initTexture(o),t?.(++s,n.length)})))}function Kc(i,e){if(!e)return;const t=Object.entries(e);Promise.all(t.map(([n,s])=>$u(s,n).then(a=>(a&&(i[n].value=a),a)))).then(n=>{n.every(Boolean)&&(i.uUseMap.value=1)})}function kv({system:i=dr(0)}={}){const e=i.sunMass,t=e/lv,n=[],s=[],a=[],r=new nn,o=new Dv({sunMass:e}),u={value:0},c=[],l=[],p=[];return i.planets.forEach((d,h)=>{const v=h/i.planets.length*Math.PI*2+.7,x=new D(Math.cos(h*2.1),0,Math.sin(h*2.1)),m=new ti().setFromAxisAngle(x,d.incl),f=new D(Math.cos(v),0,Math.sin(v)).multiplyScalar(d.orbit),M=new D(-Math.sin(v),0,Math.cos(v)).multiplyScalar(o.circularSpeed(d.orbit));f.applyQuaternion(m),M.applyQuaternion(m);const A=o.add(d.mass*t,f,M),y=qc(d,u);y.uSunR.value=i.star.radius;const E=Array.from({length:1+(d.moons||[]).length},()=>new At),w=F=>{const q=Array.from({length:10},()=>new At);return E.filter((z,se)=>se!==F).slice(0,10).forEach((z,se)=>{q[se]=z}),q};y.uOcc.value=w(0),Kc(y,d.maps);const g=new Nt(new qn(d.radius,96,64),new it({uniforms:y,vertexShader:Zo,fragmentShader:jo[d.kind]})),b=new nn;b.rotation.z=d.tilt,b.add(g);const P=Yc(g,d.radius,d.kind,y,u,d.spin);P&&s.push(P);const R=Nv[d.kind];if(R){const F=Xc(d.radius,d.uniforms?.uAtmo||R.c,R.t,R.s,u);b.add(F),a.push({mesh:F,rate:d.spin*.35})}if(d.rings){const F=d.radius*d.rings[0],q=d.radius*d.rings[1],z=new D(0,1,0),se=new Nt(new rr(F,q,160,1),new it({uniforms:{uInner:{value:F},uOuter:{value:q},uNormal:{value:z}},vertexShader:Uv,fragmentShader:Iv,transparent:!0,depthWrite:!1,side:yn}));se.rotation.x=-Math.PI/2,b.add(se),b.userData.ringNormal=z,b.userData.ringMat=se.material}const N=[];let U=null;for(const F of d.moons||[]){const q=qc({radius:F.radius,uniforms:F.uniforms},u,F.tint);Kc(q,F.maps),q.uSunR.value=i.star.radius,q.uOcc.value=w(d.moons.indexOf(F)+1);const z=new Nt(new qn(F.radius,48,32),new it({uniforms:q,vertexShader:Zo,fragmentShader:jo[F.kind]}));if(F.kind==="venus"){const H=Yc(z,F.radius,"venus",q,u,0,[1,.68,.32]);H&&(H.rate=.06,s.push(H));const Z=Xc(F.radius,[1,.6,.2],.3,1.2,u);z.add(Z),a.push({mesh:Z,rate:.03})}let se=b;F.plane==="ecl"&&(U||(U=new nn,U.rotation.z=-d.tilt,b.add(U)),se=U),se.add(z);{const H=F.incl||0,Z=[];for(let we=0;we<128;we++){const Re=we/128*Math.PI*2;Z.push(new D(Math.cos(Re)*F.dist,Math.sin(Re)*F.dist*Math.sin(H),Math.sin(Re)*F.dist*Math.cos(H)))}const ee=new Go(new Ft().setFromPoints(Z),new Pu({color:12110064,transparent:!0,opacity:.3,dashSize:Math.min(F.dist*.008,d.radius*.05),gapSize:Math.min(F.dist*.03,d.radius*.2),depthWrite:!1}));ee.computeLineDistances(),se.add(ee),N.push(ee)}n.push({m:F,mesh:z,angle:Math.random()*Math.PI*2}),p.push({v:E[d.moons.indexOf(F)+1],mesh:z,r:F.radius})}r.add(b);const G=[];for(let F=0;F<256;F++){const q=F/256*Math.PI*2;G.push(new D(Math.cos(q),0,Math.sin(q)).multiplyScalar(d.orbit).applyQuaternion(m))}const L=new Go(new Ft().setFromPoints(G),new Ml({color:9414880,transparent:!0,opacity:.5}));r.add(L),l.push({planet:E[0],body:A,r:d.radius}),c.push({spec:d,body:A,holder:b,mesh:g,orbitLine:L,moonLines:N})}),{object:r,planets:c,gravity:o,update(d,h,v=1){u.value=h,d=Math.min(d,.1)*v,o.step(d,Math.min(400,Math.max(8,Math.ceil(d*160))));for(const x of n){const{m,mesh:f}=x;x.angle+=Math.PI*2/m.period*d;const M=m.incl||0;f.position.set(Math.cos(x.angle)*m.dist,Math.sin(x.angle)*m.dist*Math.sin(M),Math.sin(x.angle)*m.dist*Math.cos(M)),f.rotation.y=-x.angle}for(const x of s)x.shell.rotation.y+=x.rate*d,x.surfaceU.uCloudRotY.value=x.shell.rotation.y;for(const x of a)x.mesh.rotation.y+=x.rate*d;for(const x of c){x.holder.position.copy(x.body.pos),x.mesh.rotation.y+=x.spec.spin*d,x.holder.updateMatrixWorld(!0),Ra.copy(x.mesh.matrixWorld).invert(),x.mesh.material.uniforms.uSunObj.value.copy(x.body.pos).negate().transformDirection(Ra);const m=x.holder.userData.ringMat;m&&m.uniforms.uNormal.value.set(0,1,0).applyQuaternion(x.holder.quaternion)}for(const x of l)x.planet.set(x.body.pos.x,x.body.pos.y,x.body.pos.z,x.r);for(const x of p)x.mesh.updateMatrixWorld(!0),os.setFromMatrixPosition(x.mesh.matrixWorld),x.v.set(os.x,os.y,os.z,x.r);for(const x of n)x.mesh.updateMatrixWorld(!0),Ra.copy(x.mesh.matrixWorld).invert(),os.setFromMatrixPosition(x.mesh.matrixWorld).negate().transformDirection(Ra),x.mesh.material.uniforms.uSunObj.value.copy(os)}}}const Ca=[0,1/32,1/16,1/8,.25,.5,1,2,4],Hv=i=>i===0?"paused":i>=.25?i/.25+"×":"1/"+.25/i+"×",Gv=`
#ui .names,#ui .speed{position:fixed;z-index:5}
#ui{
  font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;color:#fff;user-select:none;-webkit-user-select:none;z-index:5}
#ui .names,#ui .speed{background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:12px 16px;border-radius:6px}
#ui .names{left:16px;top:16px;display:flex;flex-direction:column;gap:12px}
#ui .names span{opacity:.78;cursor:pointer;transition:opacity .2s}
#ui .names span:hover{opacity:1}
#ui .names span.on{opacity:1}
#ui .speed{left:50%;top:16px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;opacity:.8;transition:opacity .2s}
#ui .speed:hover{opacity:1}
#ui .speed output{width:44px;text-align:left}
#ui input{-webkit-appearance:none;appearance:none;width:160px;height:1px;background:rgba(255,255,255,.5);outline:none;margin:0}
#ui input::-webkit-slider-thumb{-webkit-appearance:none;width:7px;height:7px;border-radius:50%;background:#fff;cursor:pointer}
@media (max-width:720px){#ui .speed{top:auto;bottom:calc(16px + env(safe-area-inset-bottom,0px))}#ui .names{max-height:calc(100dvh - 120px);overflow-y:auto}}
@media (pointer:coarse){
  #ui .names{gap:17px;font-size:12px}
  #ui .speed{padding:16px 18px}
  #ui input::-webkit-slider-thumb{width:18px;height:18px}
  #ui input::-moz-range-thumb{width:18px;height:18px}
}
#ui input::-moz-range-thumb{width:7px;height:7px;border:0;border-radius:50%;background:#fff;cursor:pointer}
`;function Vv({names:i,onSelect:e,onSpeed:t,speedIndex:n=4}){if(!document.getElementById("ui-style")){const d=document.createElement("style");d.id="ui-style",d.textContent=Gv,document.head.appendChild(d)}const s=document.createElement("div");s.id="ui",s.innerHTML=`<div class="names">${i.map((d,h)=>`<span data-i="${h}">${d}</span>`).join("")}</div>
    <div class="speed"><input type="range" min="0" max="${Ca.length-1}" step="1"><output></output></div>`,document.body.appendChild(s);const a=[...s.querySelectorAll(".names span")],r=s.querySelector("input"),o=s.querySelector("output");let u=-1,c=n;const l=(d,h=!0)=>{u=d,a.forEach((v,x)=>v.classList.toggle("on",x===d)),h&&e(d)},p=(d,h=!0)=>{c=Math.max(0,Math.min(Ca.length-1,d)),r.value=c,o.textContent=Hv(Ca[c]),h&&t(Ca[c],c)};return a.forEach(d=>d.addEventListener("click",()=>l(Number(d.dataset.i)))),r.addEventListener("input",()=>p(Number(r.value))),p(c,!1),{select:l,setSpeed:p,selected:()=>u,speedIndex:()=>c,destroy:()=>s.remove()}}function Wv({count:i=2500}={}){const e=new Ft,t=new Float32Array(i*3),n=new Float32Array(i);for(let r=0;r<i;r++)t[r*3]=Math.random(),t[r*3+1]=Math.random(),t[r*3+2]=Math.random(),n[r]=Math.random();e.setAttribute("position",new Yt(t,3)),e.setAttribute("aSize",new Yt(n,1));const s=new it({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uCam:{value:new D},uS:{value:100},uPx:{value:1}},vertexShader:`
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
      }`}),a=new Zs(e,s);return a.frustumCulled=!1,{object:a,update(r,o,u){s.uniforms.uCam.value.copy(r.position),s.uniforms.uS.value=hn.clamp(o*1.6,60,6e3),s.uniforms.uPx.value=u*1.5}}}const Bi=Math.PI*2,wi=(i,e,t)=>i+(e-i)*t;function Tl(i){const e=new Ft;e.setAttribute("position",new Yt(new Float32Array(3),3));const t=new it({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uColor:{value:new D(...i)},uSize:{value:32},uI:{value:1}},vertexShader:`uniform float uSize;
      void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); gl_PointSize = uSize; }`,fragmentShader:`uniform vec3 uColor; uniform float uI;
      void main(){ float r = length(gl_PointCoord-0.5)*2.0;
        float g = exp(-r*r*6.0) + 0.3*exp(-r*3.5);
        gl_FragColor = vec4(uColor*uI*g*(1.0-smoothstep(0.8,1.0,r)), 1.0); }`}),n=new Zs(e,t);return n.frustumCulled=!1,n}const Xv=`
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
  }`,qv=`
  uniform vec3 uColor; varying float vA;
  void main(){ float r = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(uColor, vA * 0.1 * (1.0 - smoothstep(0.1, 1.0, r))); }`;function Zc(i,e,t,n,s,a){const r=new Ft,o=new Float32Array(i*4);for(let l=0;l<o.length;l++)o[l]=n();r.setAttribute("position",new Yt(new Float32Array(i*3),3)),r.setAttribute("aS",new Yt(o,4));const u=new it({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uHead:{value:new D},uSun:{value:new D(1,0,0)},uVel:{value:new D(0,0,1)},uL:{value:s},uAct:{value:0},uTime:{value:0},uPx:{value:1},uDust:{value:t},uSpread:{value:a},uColor:{value:new D(...e)}},vertexShader:Xv,fragmentShader:qv}),c=new Zs(r,u);return c.frustumCulled=!1,c}const Yv=`${Pi}
  uniform float uSeed; varying vec3 vP; varying vec3 vW;
  vec3 shape(vec3 p) {
    float lump = fbm(p * 1.4 + uSeed) - 0.5;
    float fine = fbm(p * 4.0 + uSeed * 2.0) - 0.5;
    float lobe = smoothstep(-0.4, 0.4, p.x) * 0.0 + 0.35 * (vnoise(p * 0.9 + uSeed * 3.0) - 0.5);
    return p * (1.0 + 0.55 * lump + 0.12 * fine + lobe) * vec3(1.25, 0.8, 0.9);
  }
  void main() {
    vec3 p = normalize(position);
    vP = p;
    vec4 w = modelMatrix * vec4(shape(p) * 0.9, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,Kv=`precision highp float; ${Pi}
  uniform float uSeed; varying vec3 vP; varying vec3 vW;
  float height(vec3 p) {
    float h = fbm(p * 6.0 + uSeed) * 0.5 + fbm(p * 16.0 + uSeed) * 0.25 + fbm(p * 40.0) * 0.1;
    vec3 c = p * 5.0, i = floor(c), f = fract(c);                       // a few pits
    vec3 ctr = 0.3 + 0.4 * vec3(hash13(i + 1.1), hash13(i + 2.2), hash13(i + 3.3));
    float rad = 0.18 + 0.12 * hash13(i + 5.5), d = length(f - ctr);
    float pit = step(0.5, hash13(i + 9.7)) * (smoothstep(rad, rad * 0.3, d) * -0.5 + 0.2 * exp(-(d - rad) * (d - rad) / 0.0025));
    return h + pit;
  }
  void main() {
    vec3 dpx = dFdx(vW), dpy = dFdy(vW);
    vec3 N = normalize(cross(dpx, dpy));
    vec3 V = normalize(cameraPosition - vW);
    if (dot(N, V) < 0.0) N = -N;
    float h = height(vP);
    // surface-gradient bump mapping
    vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float pix = length(dpx) + length(dpy);
    N = normalize(abs(det) * N - 2.0 * grad * (1.0 - smoothstep(0.15, 0.6, pix)));
    vec3 L = normalize(-vW);
    float diff = max(dot(N, L), 0.0);
    float alb = fbm(vP * 3.0 + uSeed * 5.0);
    vec3 col = mix(vec3(0.07, 0.06, 0.055), vec3(0.2, 0.17, 0.15), alb) * (0.7 + 0.6 * h);
    float ice = smoothstep(0.68, 0.8, fbm(vP * 7.0 + 3.0)) * smoothstep(0.35, 0.55, h);   // fresh bright patches
    col = mix(col, vec3(0.75, 0.82, 0.9), ice * 0.8);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    gl_FragColor = vec4(col * (0.05 + 1.5 * diff) + vec3(0.04, 0.05, 0.07) * rim * diff, 1.0);
  }`;function Zv(i,e,t,n,s){const a=Math.min(...e.planets.map(w=>w.orbit)),r=s?s.q:Math.max(e.star.extent*3,a*wi(.35,1,i())),o=s?s.Q:e.outer*wi(1,1.7,i()),u=(r+o)/2,c=(o-r)/(o+r),l=u*Math.sqrt(1-c*c),p=Math.sqrt(e.sunMass/(u*u*u)),d=new ti().setFromEuler(new Ri(s?s.tilt:(i()<.25?Math.PI:0)+(i()-.5)*1.1,i()*Bi,(i()-.5)*.9,"YXZ")),h=n?(i()-.5)*.6:i()*Bi,v=new nn,x=i()*50,m=new Nt(new qn(1,128,96),new it({vertexShader:Yv,fragmentShader:Kv,uniforms:{uSeed:{value:x}}}));v.add(m);const f=Tl([.55,.85,1]);v.add(f);const M=Math.min(e.outer*wi(.016,.03,i()),260),A=Zc(2600,[.45,.75,1],0,i,M,.035),y=Zc(3600,[1,.9,.72],1,i,M*.85,.11),E={name:t,pos:new D,group:v,nucleus:m,coma:f,ion:A,dust:y,L:M,spin:new D(i(),i(),i()).normalize(),M:h,vel:new D,sun:new D(1,0,0),act:0,step(w){this.M+=p*w;const g=(this.M%Bi+Bi)%Bi;let b=c>.8?Math.PI:g;for(let R=0;R<12;R++)b-=(b-c*Math.sin(b)-g)/(1-c*Math.cos(b));this.pos.set(u*(Math.cos(b)-c),0,l*Math.sin(b)).applyQuaternion(d),this.vel.set(-u*Math.sin(b),0,l*Math.cos(b)).normalize().applyQuaternion(d),this.sun.copy(this.pos).normalize();const P=this.pos.length();this.act=Math.pow(hn.clamp(1-(P-r)/(e.outer*.9-r),0,1),1.4)}};return E.step(0),E}function Xr({inner:i,outer:e,thick:t,count:n,color:s,sunMass:a,rand:r,size:o=1}){const u=new Ft,c=new Float32Array(n*4);for(let d=0;d<c.length;d++)c[d]=r();u.setAttribute("position",new Yt(new Float32Array(n*3),3)),u.setAttribute("aS",new Yt(c,4));const l=new it({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uM:{value:a},uIn:{value:i},uOut:{value:e},uThick:{value:t},uPx:{value:1},uCol:{value:new D(...s)},uSize:{value:o}},vertexShader:`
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
        gl_FragColor = vec4(uCol * (0.6 + 0.8 * vV), vA * (1.0 - smoothstep(0.5, 1.0, r))); }`}),p=new Zs(u,l);return p.frustumCulled=!1,p}function jv(i,e,t){const n=new nn,s=Tl([.65,.8,1]);n.add(s);const a=new Nt(new qn(i*.35,24,16),new sr({color:14674687}));n.add(a);const r=new it({transparent:!0,depthWrite:!1,blending:Pn,side:yn,uniforms:{uL:{value:e}},vertexShader:`varying float vH; varying vec3 vN; varying vec3 vW; uniform float uL;
      void main(){ vH = position.y / uL; vN = normalize(mat3(modelMatrix)*normal);
        vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying float vH; varying vec3 vN; varying vec3 vW;
      void main(){ vec3 V = normalize(cameraPosition - vW);
        float edge = pow(abs(dot(normalize(vN), V)), 1.6);          // soft sides, bright axis
        float a = edge * pow(clamp(1.0 - vH, 0.0, 1.0), 2.2) * 0.55;
        gl_FragColor = vec4(mix(vec3(0.45,0.7,1.0), vec3(0.9,0.95,1.0), clamp(1.0 - vH, 0.0, 1.0)) * a, 1.0); }`}),o=new yl(e*.07,e,32,1,!0).translate(0,-e/2,0).rotateX(Math.PI),u=new nn,c=new nn;c.rotation.z=wi(.9,1.35,t());const l=new Nt(o,r),p=new Nt(o,r);return p.rotation.x=Math.PI,c.add(l,p),u.add(c),n.add(u),n.rotation.set((t()-.5)*1.2,t()*Bi,(t()-.5)*1.2),{group:n,spin:u,core:s,speed:wi(5,9,t())}}function Jv(i,e){const t=new nn;t.add(new Nt(new qn(i,48,32),new sr({color:0})));const n=Tl([1,.55,.2]);t.add(n);const s=i*1.7,a=i*7.5,r=new Nt(new rr(s,a,192,1),new it({transparent:!0,depthWrite:!1,blending:Pn,side:yn,uniforms:{uT:{value:0},uIn:{value:s},uOut:{value:a}},vertexShader:`varying vec2 vL; varying vec3 vW; varying vec3 vTan;
        void main(){ vL = position.xy; vTan = normalize(mat3(modelMatrix) * vec3(-position.y, position.x, 0.0));
          vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${Pi}
        uniform float uT, uIn, uOut; varying vec2 vL; varying vec3 vW; varying vec3 vTan;
        void main(){
          float r = length(vL), t = (r - uIn) / (uOut - uIn);
          float ang = atan(vL.y, vL.x) - uT * 1.6 / pow(0.4 + t * 2.5, 1.5);   // inner gas orbits faster
          vec2 c = vec2(cos(ang), sin(ang)) * (1.0 + t * 3.0);
          float n = fbm(vec3(c * 2.2, t * 9.0)) * 0.7 + fbm(vec3(c * 6.0, t * 22.0 + 4.0)) * 0.3;
          float body = pow(max(1.0 - t, 0.0), 2.4) * (0.25 + 1.5 * n);
          vec3 V = normalize(cameraPosition - vW);
          float beam = pow(clamp(1.0 + 0.65 * dot(vTan, V), 0.05, 2.0), 3.0);   // approaching side is brighter
          vec3 hot = mix(vec3(1.0, 0.35, 0.08), vec3(1.0, 0.92, 0.75), pow(max(1.0 - t, 0.0), 3.0));
          float edge = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.7, 1.0, t));
          vec3 o = hot * body * beam * edge * 1.6;
          gl_FragColor = vec4(max(o, vec3(0.0)), 1.0);
        }`}));r.rotation.x=-Math.PI/2;const o=new nn;o.rotation.set(wi(.2,.5,e()),0,(e()-.5)*.6),o.add(r),t.add(o);const u=new Nt(new _s(i*9,i*9),new it({transparent:!0,depthWrite:!1,blending:Pn,vertexShader:"varying vec2 vU; void main(){ vU = (uv - 0.5) * 9.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU;
        void main(){ float r = length(vU);                         // in units of R
          float q1 = (r - 1.45) / 0.07, q2 = (r - 1.5) / 0.55, q3 = (r - 2.3) / 0.35;
          float ring = exp(-q1 * q1);
          float soft = exp(-q2 * q2) * 0.22;
          float arc = exp(-q3 * q3) * 0.12 * smoothstep(0.1, 0.9, abs(vU.y) / max(r, 0.01));
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.4) * (ring * 1.5 + soft + arc) * step(1.0, r), 1.0); }`}));return t.add(u),{group:t,halo:u,glow:n,disk:r}}function Qv({system:i,seed:e}){const t=Os(e*7919+13),n=new nn,s=[],a=[],r=[],o=i.sunMass,u=i.planets.map(f=>f.orbit).sort((f,M)=>f-M);let c=-1,l=1.75;for(let f=0;f+1<u.length;f++)u[f+1]/u[f]>l&&(l=u[f+1]/u[f],c=f);if(e===0)r.push(Xr({inner:qt(2.1),outer:qt(3.4),thick:qt(2.7)*.06,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}));else if(c>=0&&t()<.8){const f=u[c];r.push(Xr({inner:f*Math.pow(l,.32),outer:f*Math.pow(l,.66),thick:f*.05,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}))}(e===0||t()<.6)&&r.push(Xr({inner:i.outer*(e===0?1.05:1.28),outer:i.outer*(e===0?1.6:1.75),thick:i.outer*.16,count:9e3,color:[.55,.68,.85],sunMass:o,rand:t,size:.9})),r.forEach(f=>n.add(f));const p=e===0?[{name:"halley",q:qt(.586),Q:qt(35),tilt:Math.PI-.28},{name:"hale-bopp",q:qt(.914),Q:i.outer*1.5,tilt:1.5}]:[],d=e===0?p.length:1+Math.floor(t()*3);for(let f=0;f<d;f++){const M=p[f]?.name||`c/${1e3+Math.floor(t()*9e3)}`,A=Zv(t,i,M,f===0,p[f]);a.push(A),n.add(A.group,A.ion,A.dust)}let h=null;const v=t(),x=e===0?null:v<.2?"pulsar":v<.23?"blackhole":null;if(x){const f=t()*Bi,M=i.outer*wi(1.7,2.1,t()),A=new D(Math.cos(f)*M,(t()<.5?-1:1)*i.outer*wi(.08,.2,t()),Math.sin(f)*M);if(x==="pulsar"){const E=i.outer*.5;h={kind:x,name:"pulsar",R:14,...jv(14,E,t)}}else{const y=Math.max(24,i.outer*.012);h={kind:x,name:"singularity",R:y,...Jv(y,t)}}h.group.position.copy(A),n.add(h.group),s.push({name:h.name,pos:A,dist:h.R*(x==="blackhole"?11:12)})}let m=0;return{object:n,targets:s,update(f,M,A,y,E,w){f=Math.min(f,.1)*A,m+=f;const g=E/(2*Math.tan(hn.degToRad(y.fov)/2)),b=(P,R,N,U)=>hn.clamp(P*g/Math.max(y.position.distanceTo(R),1),N*w,U*w);for(const P of r)P.material.uniforms.uT.value=m,P.material.uniforms.uPx.value=w;for(const P of a){P.step(f),P.group.position.copy(P.pos),P.nucleus.rotation.x+=f*.05*P.spin.x,P.nucleus.rotation.y+=f*.07*P.spin.y;const R=P.act;P.coma.material.uniforms.uSize.value=b(1.5+4*R,P.pos,2,14),P.coma.material.uniforms.uI.value=.12+.3*R;for(const N of[P.ion,P.dust]){const U=N.material.uniforms;U.uHead.value.copy(P.pos),U.uSun.value.copy(P.sun),U.uVel.value.copy(P.vel),U.uAct.value=R,U.uTime.value=M,U.uPx.value=w,U.uL.value=P.L*(N===P.dust?.85:1)*(.25+.75*R)}}if(h){const P=h.group.position;if(h.kind==="pulsar"){h.spin.rotation.y=M*h.speed*.25;const R=.75+.25*Math.sin(M*h.speed*.5*2);h.core.material.uniforms.uSize.value=b(h.R*6,P,40,160),h.core.material.uniforms.uI.value=1.2*R}else h.disk.material.uniforms.uT.value=M*.5,h.halo.quaternion.copy(y.quaternion),h.glow.material.uniforms.uSize.value=b(h.R*10,P,40,160),h.glow.material.uniforms.uI.value=.35}}}}const $v=`
#smBar{position:fixed;top:16px;right:108px;display:flex;gap:8px;z-index:6}
#smBtn,#smHome{height:38px;padding:0 14px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;
  opacity:.9;cursor:pointer;z-index:6;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;transition:opacity .2s}
#smBtn:hover,#smBtn.open,#smHome:hover{opacity:1}
#smHome{width:38px;padding:0;font-size:17px;opacity:.9;line-height:1}
@media (max-width:900px){#smBar button span{display:none}#smBar button{width:38px;padding:0;font-size:15px}}
#sm{position:fixed;inset:0;z-index:20;display:none;background:radial-gradient(ellipse at center,rgba(8,12,28,.93),rgba(0,0,6,.97));
  font:11px/1.4 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;color:#fff;user-select:none;-webkit-user-select:none}
#sm{opacity:0;transition:opacity .7s ease}
#sm.open{display:block}
#sm.show{opacity:1}
#sm canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#sm canvas.drag{cursor:grabbing}
#sm .hint{position:absolute;left:20px;bottom:18px;opacity:.6}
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
@media (max-width:720px){
  #sm .search{left:16px;right:66px;top:14px;transform:none;width:auto}
  #sm .close{right:16px}
  #sm .title{left:16px;top:64px;right:16px}
  #sm .back{left:16px;top:90px}
  #sm .legend{display:none}
  #sm .hint{left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom,0px));font-size:10px;text-align:center}
}
`,ls={M:"#ff8a5c",K:"#ffb870",G:"#ffe49a",F:"#fff2cf",A:"#dfe9ff",B:"#9fbfff",RG:"#ff9a55",RSG:"#ff6a45",BSG:"#8fb0ff",C:"#e0405a",WD:"#e8f0ff"},Pa={M:3,K:3.5,G:4,F:4.5,A:5,B:6,RG:7,RSG:10,BSG:9,C:7,WD:3},qr=i=>Math.log2(1+i),Yr=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;function ex({getCurrentSeed:i,onGo:e,onHome:t}){const n=()=>i(),s=document.createElement("style");s.textContent=$v,document.head.appendChild(s);const a=document.createElement("button");a.id="smBtn",a.innerHTML="🌌<span> star map</span>",a.title="star map (M)";const r=document.createElement("div");r.id="sm",r.innerHTML=`<canvas></canvas><div class="title">🌌 nearby stars · real positions</div>
    <button class="back">← local group</button>
    <div class="search"><input type="text" placeholder="search stars & systems  ( / )" spellcheck="false" autocomplete="off"><div class="results"></div></div>
    <button class="close" title="close">✕</button><div class="tip"></div>
    <div class="hint">${Yr?"drag to rotate · pinch to zoom · tap a cluster to enter it · tap a star, then tap again to travel":"drag to rotate · scroll to zoom · click a glowing cluster to enter it · click a star to dive in · / search · m close"}</div>
    <div class="legend">${[["M","red dwarf"],["K","orange"],["G","sun-like"],["A","white"],["B","blue"],["RG","giant"]].map(([B,ie])=>`<span><i style="background:${ls[B]};box-shadow:0 0 6px ${ls[B]}"></i>${ie}</span>`).join("")}</div>`,document.body.append(r);const o=document.createElement("button");o.id="smHome",o.textContent="🌍",o.title="Earth: travel home, or fly to Earth if already in the Solar System",o.addEventListener("click",()=>{ee||(t?t():e(0))});const u=document.createElement("div");u.id="smBar",u.append(o,a),document.body.appendChild(u);const c=r.querySelector("canvas"),l=c.getContext("2d"),p=r.querySelector(".tip"),d=Yu.map((B,ie)=>{const $=ov(B),pe=B.d||1,_e=B.d?qr(B.d)/pe:0;return{e:B,seed:ie,x:$[0]*_e,y:$[1]*_e,z:$[2]*_e,real:$}}),h=(B,ie)=>Math.hypot(B.real[0]-ie.real[0],B.real[1]-ie.real[1],B.real[2]-ie.real[2]),v=20,x=9,m=[];{const B=[],ie=[];d.forEach((Q,Te)=>(Q.e.d<=v?B:ie).push(Te));let $=ie.map(Q=>({m:[Q],x:d[Q].x,y:d[Q].y,z:d[Q].z}));const pe=(Q,Te)=>{const Ze=Q.m.length+Te.m.length;return{m:[...Q.m,...Te.m],x:(Q.x*Q.m.length+Te.x*Te.m.length)/Ze,y:(Q.y*Q.m.length+Te.y*Te.m.length)/Ze,z:(Q.z*Q.m.length+Te.z*Te.m.length)/Ze}},_e=(Q,Te)=>{let Ze=null;for(let Xe=0;Xe<Q.length;Xe++)for(let ae=Te==null?Xe+1:0;ae<Q.length;ae++){if(Te!=null&&ae===Te)continue;const ce=Te==null?Q[Xe]:Q[Te],ge=Q[ae];if(ce===ge)continue;const ke=Math.hypot(ce.x-ge.x,ce.y-ge.y,ce.z-ge.z);(!Ze||ke<Ze.d)&&(Ze={d:ke,i:Te??Xe,j:ae})}return Ze};for(;$.length>x;){const{i:Q,j:Te}=_e($),Ze=pe($[Q],$[Te]);$=$.filter((Xe,ae)=>ae!==Q&&ae!==Te),$.push(Ze)}for(let Q;(Q=$.findIndex(Te=>Te.m.length<3))>=0&&$.length>1;){const{j:Te}=_e($,Q),Ze=pe($[Q],$[Te]);$=$.filter((Xe,ae)=>ae!==Q&&ae!==Te),$.push(Ze)}m.push({members:B,local:!0},...$.map(Q=>({members:Q.m}))),m.forEach((Q,Te)=>{Q.x=Q.y=Q.z=0;for(const ce of Q.members)Q.x+=d[ce].x,Q.y+=d[ce].y,Q.z+=d[ce].z,d[ce].g=Te;const Ze=Q.members.length;Q.x/=Ze,Q.y/=Ze,Q.z/=Ze,Q.r=Math.max(1.5,...Q.members.map(ce=>Math.hypot(d[ce].x-Q.x,d[ce].y-Q.y,d[ce].z-Q.z)));const Xe=Q.members.reduce((ce,ge)=>d[ge].e.d<d[ce].e.d?ge:ce,Q.members[0]);Q.name=Q.local?"local group":`${d[Xe].e.name} region`,Q.dist=Math.round(Q.members.reduce((ce,ge)=>ce+d[ge].e.d,0)/Ze);const ae={};Q.members.forEach(ce=>{ae[d[ce].e.cls]=(ae[d[ce].e.cls]||0)+1}),Q.col=ls[Object.keys(ae).sort((ce,ge)=>ae[ge]-ae[ce])[0]]||"#9fbfff",Q.notable=[...Q.members].sort((ce,ge)=>(Pa[d[ge].e.cls]||4)-(Pa[d[ce].e.cls]||4)).slice(0,4).map(ce=>d[ce].e.name)})}const f=new Set;for(const B of m){const ie=B.members,$=new Set([ie[0]]);for(;$.size<ie.length;){let pe=null;for(const _e of $)for(const Q of ie){if($.has(Q))continue;const Te=h(d[_e],d[Q]);(!pe||Te<pe.d)&&(pe={i:_e,j:Q,d:Te})}$.add(pe.j),f.add(`${Math.min(pe.i,pe.j)}-${Math.max(pe.i,pe.j)}`)}for(const pe of ie)for(const _e of ie)pe<_e&&h(d[pe],d[_e])<7&&f.add(`${pe}-${_e}`)}const M=[...f].map(B=>B.split("-").map(Number)),A=d.map(()=>new Set);for(const[B,ie]of M)A[B].add(ie),A[ie].add(B);const y=r.querySelector(".title");let E=0,w=1,g=-1,b=-1;const P=[];let R=0,N=0,U=0,G=null,L=!1,F=null,q=0,z=.6,se=.5,H=1,Z=-1,ee=!1,we=0,Re=0,X=0,Me=1,Ee=null,De=0;const oe=[],He=[];let ht=performance.now();const Ge=B=>Math.max(.45,Math.min(1,1-(B+13)/26*.55));function ut(){const B=Math.cos(z),ie=Math.sin(z),$=Math.cos(se),pe=Math.sin(se),_e=Math.min(Re,X)*.075*H,Q=(ae,ce,ge)=>{const ke=ae-R,ft=ce-N,qe=ge-U,dt=ke*B-qe*ie,$e=ke*ie+qe*B,Mn=ft*$-$e*pe,Ln=ft*pe+$e*$,Sn=1/(1+Ln*.035);return{x:Re/2+dt*_e*Sn,y:X/2-Mn*_e*Sn,z:Ln,f:Sn}};d.forEach((ae,ce)=>{oe[ce]=Q(ae.x,ae.y,ae.z),He[ce]=Q(ae.x,0,ae.z)});const Te=m[E],Ze=Te.r*1.25+1.2,Xe=m.map((ae,ce)=>{if(ce===E)return[ae.x,ae.y,ae.z];const ge=ae.x-Te.x,ke=ae.y-Te.y,ft=ae.z-Te.z,qe=Math.hypot(ge,ke,ft)||1,dt=Math.max(qe,Ze);return[Te.x+ge/qe*dt,Te.y+ke/qe*dt,Te.z+ft/qe*dt]});for(let ae=0;ae<8;ae++)for(let ce=0;ce<Xe.length;ce++)for(let ge=ce+1;ge<Xe.length;ge++){if(ce===E||ge===E)continue;const ke=Xe[ge][0]-Xe[ce][0],ft=Xe[ge][1]-Xe[ce][1],qe=Xe[ge][2]-Xe[ce][2],dt=Math.hypot(ke,ft,qe)||.01;if(dt>=2.6)continue;const $e=(2.6-dt)/2/dt;Xe[ce][0]-=ke*$e,Xe[ce][1]-=ft*$e,Xe[ce][2]-=qe*$e,Xe[ge][0]+=ke*$e,Xe[ge][1]+=ft*$e,Xe[ge][2]+=qe*$e}m.forEach((ae,ce)=>{P[ce]=Q(Xe[ce][0],Xe[ce][1],Xe[ce][2])})}function pt(){l.setTransform(Me,0,0,Me,0,0),l.clearRect(0,0,Re,X),ut();const B=w;l.globalAlpha=B,l.strokeStyle="rgba(120,150,255,.10)",l.fillStyle="rgba(160,185,255,.28)",l.lineWidth=1,l.font="10px ui-sans-serif,system-ui,sans-serif";const ie=Math.min(Re,X)*.075*H;for(const ae of E===0?[10,30,100,300,1e3]:[]){const ce=qr(ae)*ie,ge=oe[0];l.beginPath(),l.ellipse(ge.x,ge.y,ce,ce*Math.abs(Math.sin(se)*.9+.1),0,0,Math.PI*2),l.stroke(),l.fillText(`${ae} ly`,ge.x+ce+4,ge.y+3)}{const ae=oe[0],ce=qr(1e3)*ie,ge=ce*Math.abs(Math.sin(se)*.9+.1),ke=l.createRadialGradient(ae.x,ae.y,0,ae.x,ae.y,ce);ke.addColorStop(0,"rgba(90,120,220,.10)"),ke.addColorStop(1,"rgba(90,120,220,0)"),l.save(),l.translate(ae.x,ae.y),l.scale(1,ge/ce),l.translate(-ae.x,-ae.y),l.fillStyle=ke,l.beginPath(),l.arc(ae.x,ae.y,ce,0,Math.PI*2),l.fill(),l.restore(),l.lineWidth=1;for(let ft=1;ft<d.length;ft++){if(d[ft].g!==E)continue;const qe=oe[ft],dt=He[ft],$e=dt.x-qe.x,Mn=dt.y-qe.y,Ln=Math.hypot($e,Mn);if(Ln<3)continue;const Sn=Math.min(1,70/Ln);l.strokeStyle=`rgba(130,160,240,${.16*Ge(qe.z)*(.4+.6*Sn)})`,l.beginPath(),l.moveTo(qe.x,qe.y),l.lineTo(qe.x+$e*Sn,qe.y+Mn*Sn),l.stroke(),Sn===1&&(l.fillStyle="rgba(150,175,255,.22)",l.beginPath(),l.arc(dt.x,dt.y,1.4,0,Math.PI*2),l.fill())}}const $=Z>=0?Z:g>=0?g:d[n()]&&d[n()].g===E?n():-1,pe=$>=0?A[$]:new Set;for(const[ae,ce]of M){if(d[ae].g!==E||ae===$||ce===$)continue;const ge=oe[ae],ke=oe[ce];l.strokeStyle=$>=0?"rgba(110,140,230,.07)":"rgba(110,140,230,.16)",l.lineWidth=1,l.beginPath(),l.moveTo(ge.x,ge.y),l.lineTo(ke.x,ke.y),l.stroke()}l.font="11px ui-sans-serif,system-ui,sans-serif";for(const[ae,ce]of M){if(d[ae].g!==E||ae!==$&&ce!==$)continue;const ge=oe[ae],ke=oe[ce];l.lineCap="round",l.strokeStyle="rgba(120,190,255,.22)",l.lineWidth=6,l.beginPath(),l.moveTo(ge.x,ge.y),l.lineTo(ke.x,ke.y),l.stroke(),l.strokeStyle="rgba(190,228,255,.95)",l.lineWidth=2,l.beginPath(),l.moveTo(ge.x,ge.y),l.lineTo(ke.x,ke.y),l.stroke();const ft=(ge.x+ke.x)/2,qe=(ge.y+ke.y)/2,dt=h(d[ae],d[ce]).toFixed(1)+" ly",$e=l.measureText(dt).width;l.fillStyle="rgba(4,6,14,.8)",l.fillRect(ft-$e/2-4,qe-8,$e+8,15),l.fillStyle="#bfe3ff",l.fillText(dt,ft-$e/2,qe+3)}const _e=m[E],Q=$>=0&&Z+g>-2?`🌌 ${d[$].e.name} · ${pe.size} direct link${pe.size===1?"":"s"}`:`🌌 ${_e.name} · ${_e.members.length} stars${E?" · ~"+_e.dist+" ly away":""}`;y.textContent!==Q&&(y.textContent=Q);const Te=[],Ze=d.map((ae,ce)=>ce).filter(ae=>d[ae].g===E).sort((ae,ce)=>oe[ce].z-oe[ae].z);for(const ae of Ze){const ce=d[ae],ge=oe[ae],ke=ae===$,ft=pe.has(ae),qe=$>=0&&!ke&&!ft,dt=ls[ce.e.cls]||"#fff",$e=(Pa[ce.e.cls]||4)*(.65+.35*ge.f)*(.7+.3*H)*(qe?.8:ft||ke?1.15:1),Mn=Ge(ge.z);l.globalAlpha=(qe?.38:1)*Mn*B;const Ln=l.createRadialGradient(ge.x,ge.y,0,ge.x,ge.y,$e*4);Ln.addColorStop(0,dt),Ln.addColorStop(.25,dt+"66"),Ln.addColorStop(1,dt+"00"),l.fillStyle=Ln,l.beginPath(),l.arc(ge.x,ge.y,$e*4,0,Math.PI*2),l.fill(),l.fillStyle="#fff",l.beginPath(),l.arc(ge.x,ge.y,$e*.55,0,Math.PI*2),l.fill(),ce.e.comp&&(l.fillStyle=dt,l.beginPath(),l.arc(ge.x+$e*.9,ge.y-$e*.5,$e*.35,0,Math.PI*2),l.fill()),ft&&(l.strokeStyle="rgba(190,228,255,.9)",l.lineWidth=1.4,l.beginPath(),l.arc(ge.x,ge.y,$e+6,0,Math.PI*2),l.stroke()),ce.seed===n()&&(l.strokeStyle="#7fe0ff",l.lineWidth=1.5,l.beginPath(),l.arc(ge.x,ge.y,$e+9,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(ge.x,ge.y,$e+14,0,Math.PI*2),l.setLineDash([3,4]),l.stroke(),l.setLineDash([]));const Sn=ke||ft||ce.seed===n();Te.push({i:ae,r:$e,bold:Sn,dim:qe,da:Mn,prio:ke?1002:ce.seed===n()?1001:Sn?1e3:(Pa[ce.e.cls]||4)*10-ge.z}),l.globalAlpha=B}Te.sort((ae,ce)=>ce.prio-ae.prio);const Xe=[];for(const ae of Te){const ce=d[ae.i],ge=oe[ae.i];l.font=`${ae.bold?12.5:10.5}px ui-sans-serif,system-ui,sans-serif`;const ke=ce.e.name+(ce.seed===n()?"  · you are here":""),ft=l.measureText(ke).width,qe=ge.x+ae.r+8,dt=ge.y,$e=[qe-4,dt-9,qe+ft+4,dt+8];ae.prio<1001&&Xe.some(Mn=>$e[0]<Mn[2]&&$e[2]>Mn[0]&&$e[1]<Mn[3]&&$e[3]>Mn[1])||(Xe.push($e),ae.bold&&(l.fillStyle="rgba(4,6,14,.8)",l.fillRect($e[0],$e[1],ft+8,17)),l.globalAlpha=(ae.bold?1:(ae.dim?.5:.85)*ae.da)*B,l.fillStyle="#fff",l.fillText(ke,qe,dt+4),l.globalAlpha=B)}if(St(B),l.globalAlpha=1,G&&G.a>0){const ae=l.createRadialGradient(G.x,G.y,0,G.x,G.y,Math.hypot(Re,X)*(.15+.85*G.a));ae.addColorStop(0,G.col),ae.addColorStop(.35,G.col),ae.addColorStop(1,G.col+"00"),l.globalAlpha=Math.min(1,G.a*1.6)*(.5+.5*G.a**3),l.fillStyle=ae,l.fillRect(0,0,Re,X),l.globalAlpha=1}$t()}const Pe={k:0,dir:1,x:0,y:0,col:"#ffffff",ph:0,t:performance.now(),fade:!1},Ut=Array.from({length:280},()=>({a:Math.random()*6.2832,u:Math.random(),s:.6+Math.random()*.8,w:.6+Math.random()*1.4})),Pt=Array.from({length:80},()=>({a:Math.random()*6.2832,r:Math.random(),w:8+Math.random()*26})),Rt=document.createElement("canvas"),rt=Rt.getContext("2d");function on(B){const ie=Math.ceil(c.width/4),$=Math.ceil(c.height/4);(Rt.width!==ie||Rt.height!==$)&&(Rt.width=ie,Rt.height=$);const pe=performance.now()/1e3,_e=Math.sin(pe*9.1)*1.6*B,Q=Math.sin(pe*7.3+1)*1*B;rt.globalCompositeOperation="source-over",rt.clearRect(0,0,ie,$),rt.filter=`blur(${1+2.2*B}px) saturate(${1-.7*B}) contrast(${1+.4*B})`,rt.drawImage(c,0,0,c.width,c.height,_e,Q,ie,$),rt.filter="none",rt.globalCompositeOperation="destination-out";const Te=rt.createRadialGradient(ie/2,$/2,Math.min(ie,$)*.18,ie/2,$/2,Math.hypot(ie,$)*.52);Te.addColorStop(0,"rgba(0,0,0,1)"),Te.addColorStop(1,"rgba(0,0,0,0)"),rt.fillStyle=Te,rt.fillRect(0,0,ie,$),l.save(),l.setTransform(1,0,0,1,0,0);const Ze=c.width,Xe=c.height;l.globalAlpha=Math.min(1,B*1.3),l.drawImage(Rt,0,0,Ze,Xe);const ae=1+.04*B*(.8+.2*Math.sin(pe*5));l.globalAlpha=.4*B,l.drawImage(Rt,Ze/2*(1-ae),Xe/2*(1-ae),Ze*ae,Xe*ae),l.restore()}const It=(()=>{const B=document.createElement("canvas");B.width=B.height=128;const ie=B.getContext("2d");for(let $=0;$<9;$++){const pe=64+(Math.random()-.5)*50,_e=64+(Math.random()-.5)*50,Q=24+Math.random()*34,Te=ie.createRadialGradient(pe,_e,0,pe,_e,Q);Te.addColorStop(0,"rgba(255,255,255,0.34)"),Te.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=Te,ie.fillRect(0,0,128,128)}return B})(),Wt=[document.createElement("canvas"),document.createElement("canvas"),document.createElement("canvas")],Jt=["#5a78c8","#a0507a","#4aa0a8"];Wt.forEach((B,ie)=>{B.width=B.height=128;const $=B.getContext("2d");$.drawImage(It,0,0),$.globalCompositeOperation="source-in",$.fillStyle=Jt[ie],$.fillRect(0,0,128,128)});const Qt=Array.from({length:16},(B,ie)=>({a:Math.random()*6.2832,u:Math.random(),s:.5+Math.random()*.6,sz:.5+Math.random()*.7,c:ie%3}));function O(B,ie,$,pe){l.save(),l.globalCompositeOperation="lighter";for(const _e of Qt){const Q=((_e.u+Pe.ph*.5*_e.s)%1+1)%1,Te=(.3+.9*Q*Q)*pe,Ze=(.25+1.5*Q)*pe*.5*_e.sz,Xe=Math.sin(Math.PI*Q)*.22*B;Xe<.004||(l.globalAlpha=Xe,l.drawImage(Wt[_e.c],ie+Math.cos(_e.a)*Te-Ze/2,$+Math.sin(_e.a)*Te-Ze/2,Ze,Ze))}l.restore()}function $t(){const B=performance.now(),ie=Math.min(.05,(B-Pe.t)/1e3);Pe.t=B,Pe.fade&&(Pe.k=Math.max(0,Pe.k-ie*1.3));const $=Pe.k;if($<.004)return;Pe.ph+=Pe.dir*ie*(.08+1.9*$*$);const pe=Math.hypot(Re,X)*.62,_e=Pe.x,Q=Pe.y;on($),O($,_e,Q,pe),l.save(),l.lineCap="round";const Te=l.createRadialGradient(Re/2,X/2,Math.min(Re,X)*.3,Re/2,X/2,Math.hypot(Re,X)*.6);Te.addColorStop(0,"rgba(0,0,0,0)"),Te.addColorStop(1,`rgba(40,0,0,${.6*$})`),l.fillStyle=Te,l.fillRect(0,0,Re,X),l.globalCompositeOperation="lighter",l.strokeStyle=Pe.col;for(const ae of Pt){const ce=ae.a,ge=pe*(.35+.3*ae.r),ke=pe*(.9+.15*ae.r);l.globalAlpha=.015*$,l.lineWidth=ae.w,l.beginPath(),l.moveTo(_e+Math.cos(ce)*ge,Q+Math.sin(ce)*ge),l.lineTo(_e+Math.cos(ce)*ke,Q+Math.sin(ce)*ke),l.stroke()}Ut.forEach((ae,ce)=>{const ge=((ae.u+Pe.ph*ae.s)%1+1)%1,ke=Math.max(0,ge-(.03+.12*$)*(.25+ge)),ft=ge*ge*pe,qe=ke*ke*pe,dt=Math.cos(ae.a),$e=Math.sin(ae.a);l.globalAlpha=Math.min(1,$*1.2)*Math.min(1,ge*3)*.38,l.strokeStyle=ce%3?"#ffffff":Pe.col,l.lineWidth=ae.w*(.25+.6*ge),l.beginPath(),l.moveTo(_e+dt*qe,Q+$e*qe),l.lineTo(_e+dt*ft,Q+$e*ft),l.stroke()});const Ze=pe*(.05+.3*$*$),Xe=l.createRadialGradient(_e,Q,0,_e,Q,Ze);Xe.addColorStop(0,"#fff"),Xe.addColorStop(.3,Pe.col),Xe.addColorStop(1,Pe.col+"00"),l.globalAlpha=.05+$*.25,l.fillStyle=Xe,l.fillRect(_e-Ze,Q-Ze,Ze*2,Ze*2),l.restore()}const vt=B=>11+3.2*Math.log2(B.members.length+1);function St(B){const ie=performance.now()/1e3,$=[];m.forEach((pe,_e)=>{if(_e===E)return;const Q=P[_e],Te=vt(pe)*(.75+.25*Q.f)*(_e===b?1.18:1);l.globalAlpha=B*(_e===b?1:.9);const Ze=l.createRadialGradient(Q.x,Q.y,0,Q.x,Q.y,Te*3.4);Ze.addColorStop(0,pe.col+"cc"),Ze.addColorStop(.3,pe.col+"44"),Ze.addColorStop(1,pe.col+"00"),l.fillStyle=Ze,l.beginPath(),l.arc(Q.x,Q.y,Te*3.4,0,Math.PI*2),l.fill();const Xe=Math.min(14,pe.members.length+3);for(let qe=0;qe<Xe;qe++){const dt=qe*2.399+_e*1.7+ie*.12,$e=Te*.95*Math.sqrt((qe+.5)/Xe);l.fillStyle=qe%3?"#fff":pe.col,l.beginPath(),l.arc(Q.x+Math.cos(dt)*$e,Q.y+Math.sin(dt)*$e*.8,qe%4?1.1:1.8,0,Math.PI*2),l.fill()}l.strokeStyle=pe.col+(_e===b?"ff":"99"),l.lineWidth=1.2,l.setLineDash([2,5]),l.beginPath(),l.arc(Q.x,Q.y,Te*1.35+Math.sin(ie*1.4+_e)*1.5,0,Math.PI*2),l.stroke(),l.setLineDash([]),l.font="12px ui-sans-serif,system-ui,sans-serif";const ae=pe.name,ce=`${pe.members.length} stars · ~${pe.dist} ly`,ge=l.measureText(ae).width;let ke=Q.y+Te*1.35+18;const ft=()=>$.some(qe=>Q.x-ge/2-6<qe[2]&&Q.x+ge/2+6>qe[0]&&ke-12<qe[3]&&ke+20>qe[1]);ft()&&(ke=Q.y-Te*1.35-26,ft()&&(ke=Q.y+Te*1.35+54)),$.push([Q.x-ge/2-6,ke-12,Q.x+ge/2+6,ke+20]),l.fillStyle="rgba(4,6,14,.8)",l.fillRect(Q.x-ge/2-6,ke-12,ge+12,32),l.fillStyle="#fff",l.fillText(ae,Q.x-ge/2,ke),l.font="10px ui-sans-serif,system-ui,sans-serif",l.fillStyle="rgba(255,255,255,.6)",l.fillText(ce,Q.x-l.measureText(ce).width/2,ke+14)}),l.globalAlpha=1}function ve(B,ie){let $=-1,pe=Yr?30:22;for(let _e=0;_e<d.length;_e++){if(d[_e].g!==E)continue;const Q=Math.hypot(oe[_e].x-B,oe[_e].y-ie);Q<pe&&(pe=Q,$=_e)}return $}function wt(B,ie){let $=-1,pe=1/0;return m.forEach((_e,Q)=>{if(Q===E)return;const Te=Math.hypot(P[Q].x-B,P[Q].y-ie);Te<Math.max(30,vt(_e)*1.6)&&Te<pe&&(pe=Te,$=Q)}),$}function ze(B,ie,$){const pe=m[B];p.innerHTML=`<b>${pe.name}</b><br>${pe.members.length} stars · ~${pe.dist} light years away<br><i>${pe.notable.join(" · ")}</i><br><i>click to enter</i>`,p.style.display="block",p.style.left=Math.min(ie+16,Re-300)+"px",p.style.top=Math.min($+14,X-110)+"px"}function Ve(B,ie,$){if(B<0){p.style.display="none";return}const pe=d[B],_e=pe.e,Q=pe.seed===n();p.innerHTML=`<b>${_e.name}</b><br>${_e.spec}<br><i>${_e.d?_e.d+" light years from the sun":"home"}</i>`+(Q?"<br><i>current system</i>":`<br><i>${Yr?"tap again":"click"} to travel</i>`),p.style.display="block",p.style.left=Math.min(ie+16,Re-260)+"px",p.style.top=Math.min($+14,X-90)+"px"}function T(){Me=Math.min(window.devicePixelRatio||1,2),Re=window.innerWidth,X=window.innerHeight,c.width=Re*Me,c.height=X*Me}const _=B=>B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2;function k(B,ie,$=_,pe){const _e={cx:R,cy:N,cz:U,zoom:H},Q=performance.now();return new Promise(Te=>{F=Ze=>{const Xe=Math.min(1,(Ze-Q)/ie),ae=$(Xe);R=_e.cx+(B.cx-_e.cx)*ae,N=_e.cy+(B.cy-_e.cy)*ae,U=_e.cz+(B.cz-_e.cz)*ae,H=Math.exp(Math.log(_e.zoom)+(Math.log(B.zoom)-Math.log(_e.zoom))*ae),pe?.(Xe),Xe>=1&&(F=null,Te())}})}const re=B=>{const ie=m[B];return{cx:ie.x,cy:ie.y,cz:ie.z,zoom:Math.max(.5,Math.min(9,3.4/ie.r))}},ne=r.querySelector(".back"),ue=()=>{ne.style.display=E===0?"none":"block"};function de(B){return B===E||L?Promise.resolve():(E=B,w=0,g=-1,Z=-1,b=-1,p.style.display="none",ue(),k(re(B),1100))}const j=B=>{ee&&(F?.(B),w=Math.min(1,w+.045),!Ee&&!L&&Z<0&&B-ht>2500&&(z+=7e-4),pt(),we=requestAnimationFrame(j))};let J=0,he=!1;const C=B=>{if(a.classList.toggle("open",B),clearTimeout(q),he=!B,B){J=performance.now(),ee=!0,L=!1,G=null,Z=-1,p.style.display="none",r.classList.add("open"),T(),cancelAnimationFrame(we);const ie=d[n()];E=ie?ie.g:0,g=-1,b=-1,w=1,We.value="",be(),ue(),R=ie?ie.x:0,N=ie?ie.y:0,U=ie?ie.z:0,H=ie?9:2.5,we=requestAnimationFrame(j),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add("show")));const $=ie&&oe[ie.i??n()];Pe.x=$?$.x:Re/2,Pe.y=$?$.y:X/2,Pe.dir=-1,Pe.fade=!1,Pe.col="#9fd0ff",Pe.k=.9,k(re(E),1500,_,pe=>{Pe.k=.9*Math.pow(1-pe,1.5)})}else r.classList.remove("show"),q=setTimeout(()=>{ee=!1,r.classList.remove("open"),cancelAnimationFrame(we),G=null},750)};async function te(B){L=!0,p.style.display="none";const ie=d[B],$=ls[ie.e.cls]||"#ffffff";Pe.dir=1,Pe.fade=!1,Pe.col=$,await k({cx:ie.x,cy:ie.y,cz:ie.z,zoom:14},1300,pe=>pe*pe*(3-2*pe),pe=>{const _e=oe[B];Pe.x=_e?_e.x:Re/2,Pe.y=_e?_e.y:X/2,Pe.k=Math.min(1,Math.max(0,(pe-.1)/.75)),G={x:_e?_e.x:Re/2,y:_e?_e.y:X/2,col:ls[ie.e.cls]||"#ffffff",a:Math.max(0,(pe-.55)/.45)}}),await e(ie.seed),G.a=1,Pe.k=1,Pe.fade=!0,C(!1)}const K=new Map;let me=0,fe=-1;const xe=()=>{const[B,ie]=[...K.values()];return Math.hypot(B[0]-ie[0],B[1]-ie[1])};c.addEventListener("pointerdown",B=>{if(ht=performance.now(),!L){if(K.set(B.pointerId,[B.clientX,B.clientY]),c.setPointerCapture(B.pointerId),K.size===2){me=xe(),Ee=null,De=99;return}Ee=[B.clientX,B.clientY],De=0,c.classList.add("drag")}}),c.addEventListener("pointermove",B=>{if(ht=performance.now(),K.has(B.pointerId)&&K.set(B.pointerId,[B.clientX,B.clientY]),K.size===2&&me>0&&!L){const $=xe();H=Math.max(.4,Math.min(14,H*$/me)),me=$;return}if(Ee){const $=B.clientX-Ee[0],pe=B.clientY-Ee[1];De+=Math.abs($)+Math.abs(pe),z+=$*.006,se=Math.max(-1.45,Math.min(1.45,se+pe*.006)),Ee=[B.clientX,B.clientY]}if(L||B.pointerType==="touch")return;Z=ve(B.clientX,B.clientY),b=Z<0?wt(B.clientX,B.clientY):-1;const ie=Z>=0&&d[Z].seed!==n()||b>=0;c.style.cursor=ie?"pointer":Ee?"grabbing":"grab",b>=0?ze(b,B.clientX,B.clientY):Ve(Z,B.clientX,B.clientY)});const Fe=B=>{const ie=K.size;return K.delete(B.pointerId),ie>=2?(me=0,Ee=null,!0):(c.classList.remove("drag"),Ee=null,!1)};c.addEventListener("pointercancel",Fe),c.addEventListener("pointerup",B=>{if(Fe(B)||De>(B.pointerType==="touch"?12:6)||L)return;const ie=ve(B.clientX,B.clientY);if(ie>=0){if(B.pointerType==="touch"&&fe!==ie){fe=ie,Z=ie,g=ie,Ve(ie,B.clientX,B.clientY);return}d[ie].seed!==n()&&te(ie);return}fe=-1,Z=-1,p.style.display="none";const $=wt(B.clientX,B.clientY);$>=0?de($):g=-1}),c.addEventListener("wheel",B=>{B.preventDefault(),ht=performance.now(),!L&&(H=Math.max(.4,Math.min(14,H*Math.exp(-B.deltaY*.001))))},{passive:!1});const We=r.querySelector(".search input"),le=r.querySelector(".results");let Ne=[],Ke=0;function be(){le.style.display="none",Ne=[]}function gt(){le.innerHTML=Ne.map((B,ie)=>{const $=d[B].e;return`<div data-i="${B}" class="${ie===Ke?"on":""}"><b>${$.name}</b><i>${$.spec}${$.d?" · "+$.d+" ly":""} · ${m[d[B].g].name}</i></div>`}).join(""),le.style.display=Ne.length?"block":"none"}function Bt(){const B=We.value.trim().toLowerCase();if(!B){be();return}const ie=$=>{const pe=$.e.name,_e=$.e.spec.toLowerCase();return pe.startsWith(B)?0:pe.split(/[\s-]/).some(Q=>Q.startsWith(B))?1:pe.includes(B)?2:_e.includes(B)?3:9};Ne=d.map(($,pe)=>[ie($),$.e.d,pe]).filter($=>$[0]<9).sort(($,pe)=>$[0]-pe[0]||$[1]-pe[1]).slice(0,8).map($=>$[2]),Ke=0,gt()}async function On(B){be(),We.blur();const ie=d[B];L||(g=B,Z=-1,p.style.display="none",ie.g!==E&&(E=ie.g,w=0,ue()),await k({cx:ie.x,cy:ie.y,cz:ie.z,zoom:Math.max(3,Math.min(9,4.4/m[ie.g].r*2.2))},1100))}return We.addEventListener("input",Bt),We.addEventListener("focus",Bt),We.addEventListener("keydown",B=>{B.stopPropagation(),B.key==="ArrowDown"||B.key==="ArrowUp"?(B.preventDefault(),Ne.length&&(Ke=(Ke+(B.key==="ArrowDown"?1:Ne.length-1))%Ne.length,gt())):B.key==="Enter"?Ne.length&&On(Ne[Ke]):B.key==="Escape"&&(We.value?(We.value="",be()):We.blur())}),le.addEventListener("pointerdown",B=>{const ie=B.target.closest("[data-i]");ie&&(B.preventDefault(),On(Number(ie.dataset.i)))}),We.addEventListener("blur",()=>setTimeout(be,120)),ne.addEventListener("click",()=>de(0)),r.querySelector(".close").addEventListener("click",()=>C(!1)),a.addEventListener("click",()=>C(!ee)),window.addEventListener("keydown",B=>{B.target&&/input|textarea/i.test(B.target.tagName)||L||document.body.classList.contains("intro")||(B.key==="/"?(B.preventDefault(),ee||C(!0),We.focus()):B.key==="m"||B.key==="M"?C(!ee):B.key==="Escape"&&ee?E!==0?de(0):C(!1):B.key==="Backspace"&&ee&&E!==0&&de(0))}),window.addEventListener("resize",()=>{ee&&T()}),{setOpen:C,isOpen:()=>ee,isCovering:()=>ee&&!he&&performance.now()-J>900}}class Li{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tx=new Du(-1,1,1,-1,0,1);class nx extends Ft{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}}const ix=new nx;class Qs{constructor(e){this._mesh=new Nt(ix,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ed extends Li{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof it?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cn.clone(e.uniforms),this.material=new it({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function sx(i){const e=new ed({uniforms:{tDiffuse:{value:null},uSun:{value:new Le(.5,.5)},uVis:{value:0},uAspect:{value:1},uFlare:{value:1},uGrade:{value:1},uTime:{value:0},uRes:{value:new Le(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`}),t=new D,n=new D,s=new D;let a=0;return{pass:e,update(r,o,u,c,l=1){t.copy(i).project(r);const p=t.z<1,d=Math.max(Math.abs(t.x),Math.abs(t.y));let h=p?1-hn.smoothstep(d,.9,1.7):0;const v=1-hn.smoothstep(Math.hypot(t.x,t.y),.05,1.1);h*=(.06+.94*v*v)*l,n.copy(i).sub(r.position);const x=n.length();n.divideScalar(x);for(const f of c){s.copy(f.pos).sub(r.position);const M=s.dot(n);if(!(M<0||M>x)&&s.addScaledVector(n,-M).length()<f.radius){h=0;break}}a+=(h-a)*(1-Math.exp(-u*8));const m=e.uniforms;m.uSun.value.set(t.x*.5+.5,t.y*.5+.5),m.uVis.value=a,m.uTime.value=o,m.uAspect.value=r.aspect},setSize(r,o){e.uniforms.uRes.value.set(r,o)}}}const jc="starling.settings",ax=`
#gear{position:fixed;top:16px;right:62px;width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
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
`,rx='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function ox(i){let e=null;const t=document.createElement("style");t.textContent=ax,document.head.appendChild(t);let n={};try{n=JSON.parse(localStorage.getItem(jc))||{}}catch{}const s={},a={},r=()=>{try{localStorage.setItem(jc,JSON.stringify(s))}catch{}},o=document.createElement("button");o.id="gear",o.title="visual settings",o.innerHTML=rx;const u=document.createElement("div");u.id="panel";const c=document.createElement("div");c.id="fps",document.body.append(o,u,c),o.addEventListener("click",()=>{u.classList.toggle("open"),o.classList.toggle("open")});for(const h of i){if(h.type==="seed"){const f=document.createElement("div");f.className="seed",f.innerHTML=`<span class="nm">${h.name}</span><button title="previous">‹</button><input type="number" min="0" value="${h.seed}"><button title="next">›</button><button title="random">↻</button>`;const[M,A,y]=f.querySelectorAll("button"),E=f.querySelector("input");M.addEventListener("click",()=>h.go(Math.max(0,h.seed-1))),A.addEventListener("click",()=>h.go(h.seed+1)),y.addEventListener("click",()=>h.go(1+Math.floor(Math.random()*99999))),E.addEventListener("change",()=>h.go(Math.max(0,Math.floor(Number(E.value))||0))),e={it:h,nm:f.querySelector(".nm"),inp:E},u.append(f);continue}if(h.type==="sep"){u.insertAdjacentHTML("beforeend",'<div class="sep"></div>');continue}const v=n[h.key]??h.value;s[h.key]=v;const x=document.createElement("div");x.className="row",x.innerHTML=`<span>${h.label}</span>`;const m=(f,M)=>{s[h.key]=f,h.apply(f),h.key!=="preset"&&!M&&a.preset&&s.preset!=="custom"&&(s.preset="custom",a.preset.setUI("custom")),r()};if(h.type==="toggle"){const f=document.createElement("div");f.className="sw"+(v?" on":""),f.addEventListener("click",()=>{f.classList.toggle("on"),m(f.classList.contains("on"))}),x.append(f),a[h.key]={item:h,set:m,setUI:M=>f.classList.toggle("on",!!M)}}else if(h.type==="select"){const f=document.createElement("select");f.innerHTML=h.options.map(([M,A])=>`<option value="${M}">${A}</option>`).join(""),f.value=String(v),f.addEventListener("change",()=>m(isNaN(Number(f.value))?f.value:Number(f.value))),x.append(f),h.key==="preset"&&x.classList.add("q"),a[h.key]={item:h,set:m,setUI:M=>{f.value=String(M)}}}else{const f=document.createElement("input");f.type="range",f.min=h.min,f.max=h.max,f.step=h.step,f.value=v,f.addEventListener("input",()=>m(Number(f.value))),x.append(f),a[h.key]={item:h,set:m,setUI:M=>{f.value=M}}}u.append(x),h.apply(v,!0)}let l=0,p=performance.now(),d=!1;return{set(h,v){const x=a[h];x&&(x.setUI(v),x.set(v,!0))},setSystem(h,v){e&&(e.it.seed=h,e.inp.value=h,e.nm.textContent=v)},showFps(h){d=h,c.style.display=h?"block":"none"},tick(){l++;const h=performance.now();h-p>=500&&(d&&(c.textContent=`${Math.round(l*1e3/(h-p))} fps  ${((h-p)/l).toFixed(1)} ms`),l=0,p=h)}}}const lx=`
#fsBtn{position:fixed;top:16px;right:16px;width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#fsBtn:hover{opacity:1}
#fsBtn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#fsBtn .exit{display:none}
#fsBtn.on .enter{display:none}
#fsBtn.on .exit{display:block}
`;function cx(){const i=document.documentElement,e=i.requestFullscreen||i.webkitRequestFullscreen;if(!e)return null;const t=()=>document.fullscreenElement||document.webkitFullscreenElement,n=document.createElement("style");n.textContent=lx,document.head.appendChild(n);const s=document.createElement("button");s.id="fsBtn",s.type="button",s.title="fullscreen (f)",s.setAttribute("aria-label","toggle fullscreen"),s.innerHTML=`
    <svg class="enter" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
    <svg class="exit" viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,document.body.appendChild(s);const a=()=>{t()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):e.call(i)},r=()=>s.classList.toggle("on",!!t());return s.addEventListener("click",a),document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),window.addEventListener("keydown",o=>{o.key!=="f"||document.body.classList.contains("intro")||o.ctrlKey||o.metaKey||o.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(o.target.tagName)||a()}),{toggle:a}}function ux(){const i=document.getElementById("boot"),e=i?.querySelector(".bar i"),t=i?.querySelector(".step");let n=!1;const s=r=>{n||!i||(i.classList.add("fail"),t&&(t.textContent=r))},a=()=>s("Something went wrong while loading. Reload to try again.");return window.addEventListener("error",a),window.addEventListener("unhandledrejection",a),{set(r,o){e&&(e.style.transform=`scaleX(${Math.max(.03,Math.min(1,r))})`),o&&t&&!i.classList.contains("fail")&&(t.textContent=o)},paint:()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),fail:s,ready(){return n=!0,window.removeEventListener("error",a),window.removeEventListener("unhandledrejection",a),i?new Promise(r=>{setTimeout(()=>{i.classList.add("swap"),setTimeout(()=>{i.classList.add("title"),i.classList.remove("swap");const o=i.querySelector(".enter"),u=()=>{window.removeEventListener("keydown",c),r()},c=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),u())};o?.addEventListener("click",u,{once:!0}),window.addEventListener("keydown",c),o?.focus({preventScroll:!0}),o||r()},520)},Math.max(0,1300-performance.now()))}):Promise.resolve()},done(){i&&(i.classList.add("done"),setTimeout(()=>i.remove(),1800))}}}const dx=`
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
`;function hx(){const i=document.getElementById("smBar");if(!i)return null;const e=document.createElement("style");e.textContent=dx,document.head.appendChild(e);const t=window.matchMedia?.("(pointer: coarse)").matches,n=document.createElement("button");n.id="aboutBtn",n.type="button",n.textContent="?",n.title="about and controls",n.setAttribute("aria-label","About and controls"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","about"),i.prepend(n);const s=document.createElement("div");s.id="about",s.hidden=!0,s.innerHTML='<b class="t">Starling</b><div class="by">made by <a href="https://github.com/madhuravius" target="_blank" rel="noopener">madhuravius</a> + Claude</div><p>A real-time model of the Solar System and 80 nearby stars to look around in. It is an engine demo, not a game.</p><h2>Getting around</h2><ul>'+(t?"<li><b>Look</b> Drag to orbit, pinch to zoom.</li><li><b>Go</b> Tap a world or its name to fly there.</li><li><b>Buttons</b> 🌍 home · ☉ whole system · 🌌 star map · ⚙ quality and effects.</li><li><b>Star map</b> Tap a cluster to open it. Tap a star, then tap it again to travel.</li><li><b>Time</b> The slider at the bottom runs it from paused to 16×.</li>":"<li><b>Look</b> Drag to orbit, scroll to zoom.</li><li><b>Go</b> Click a world or its name to fly there. <kbd>0</kbd>-<kbd>9</kbd> also pick one.</li><li><b>Whole system</b> <kbd>S</kbd>, or the ☉ button.</li><li><b>Star map</b> <kbd>M</kbd>, or keep zooming out. Click a star to travel; <kbd>/</kbd> searches.</li><li><b>Time</b> <kbd>[</kbd> <kbd>]</kbd> or the slider, from paused to 16×.</li><li><b>Also</b> 🌍 goes home, <kbd>F</kbd> is fullscreen, ⚙ has quality and effects.</li>")+`</ul><h2>What is real</h2><p class="small">The Solar System's planets and 33 of its moons, with real mass ratios and compressed distances. The night sky seen from the Sun. The nearby stars, at their real positions and types. Planets around other stars, and the nebula skies there, are invented.</p><h2>Credits</h2><p class="small">Earth, Moon and Mars surface maps: NASA and USGS imagery, public domain. Rendering: three.js (MIT). Everything else is generated in your browser; nothing is fetched from anywhere else.</p>`,document.body.appendChild(s);const a=r=>{r!==!s.hidden&&(s.hidden=!r,n.setAttribute("aria-expanded",String(r)),r&&(document.getElementById("panel")?.classList.remove("open"),document.getElementById("gear")?.classList.remove("open")))};return n.addEventListener("click",r=>{r.stopPropagation(),n.blur(),a(s.hidden)}),document.addEventListener("pointerdown",r=>{!s.hidden&&!r.target.closest?.("#about, #aboutBtn")&&a(!1)},!0),window.addEventListener("keydown",r=>{r.key==="Escape"&&!s.hidden?a(!1):r.key==="?"&&!document.body.classList.contains("intro")&&!document.querySelector("#sm.open")&&!/^(INPUT|TEXTAREA|SELECT)$/.test(r.target?.tagName)&&a(s.hidden)}),{set:a,isOpen:()=>!s.hidden}}const ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Jc extends Li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class fx extends Li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class px{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ed(ki),this.copyPass.material.blending=xn,this.timer=new Nu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,a=this.passes.length;s<a;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jc!==void 0&&(r instanceof Jc?n=!0:r instanceof fx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class mx extends Li{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new tt}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const gx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ms extends Li{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(a,r,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const p=new Kt(a,r,{type:Vt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+l,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const d=new Kt(a,r,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+l,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=gx;this.highPassUniforms=Cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const u=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Le(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cn.clone(ki.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new tt,this._oldClearAlpha=1,this._basic=new sr,this._fsQuad=new Qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new Le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[u].uniforms.direction.value=ms.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=ms.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],a=[];for(let r=1;r<e;r+=2){const o=t[r],u=r+1<e?t[r+1]:0,c=o+u;s.push((r*o+(r+1)*u)/c),a.push(c)}return new it({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new it({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ms.BlurDirectionX=new Le(1,0);ms.BlurDirectionY=new Le(0,1);const La={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new yt},cameraProjectionMatrixInverse:{value:new yt},cameraWorldMatrix:{value:new yt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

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
		}`},Da={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Kr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function vx(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=xx(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const o=t[r],u=2*Math.PI*o/n,c=new D(Math.cos(u),Math.sin(u),0).normalize();s[r*4]=(c.x*.5+.5)*255,s[r*4+1]=(c.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const a=new ar(s,e,e);return a.wrapS=Ti,a.wrapT=Ti,a.needsUpdate=!0,a}function xx(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),a=e-1;for(let r=1;r<=t;){if(s===-1&&a===e?(a=e-2,s=0):(a===e&&(a=0),s<0&&(s=e-1)),n[s*e+a]!==0){a-=2,s++;continue}else n[s*e+a]=r++;a++,s--}return n}const Na={defines:{SAMPLES:16,SAMPLE_VECTORS:td(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraProjectionMatrixInverse:{value:new yt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function td(i,e,t){const n=_x(i,e,t);let s="vec3[SAMPLES](";for(let a=0;a<i;a++){const r=n[a];s+=`vec3(${r.x}, ${r.y}, ${r.z})${a<i-1?",":")"}`}return s}function _x(i,e,t){const n=[];for(let s=0;s<i;s++){const a=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new D(Math.cos(a),Math.sin(a),r))}return n}class Mx{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,a;const r=.5*(Math.sqrt(3)-1),o=(e+t)*r,u=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,p=(u+c)*l,d=u-p,h=c-p,v=e-d,x=t-h;let m,f;v>x?(m=1,f=0):(m=0,f=1);const M=v-m+l,A=x-f+l,y=v-1+2*l,E=x-1+2*l,w=u&255,g=c&255,b=this.perm[w+this.perm[g]]%12,P=this.perm[w+m+this.perm[g+f]]%12,R=this.perm[w+1+this.perm[g+1]]%12;let N=.5-v*v-x*x;N<0?n=0:(N*=N,n=N*N*this._dot(this.grad3[b],v,x));let U=.5-M*M-A*A;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[P],M,A));let G=.5-y*y-E*E;return G<0?a=0:(G*=G,a=G*G*this._dot(this.grad3[R],y,E)),70*(n+s+a)}noise3d(e,t,n){let s,a,r,o;const c=(e+t+n)*.3333333333333333,l=Math.floor(e+c),p=Math.floor(t+c),d=Math.floor(n+c),h=1/6,v=(l+p+d)*h,x=l-v,m=p-v,f=d-v,M=e-x,A=t-m,y=n-f;let E,w,g,b,P,R;M>=A?A>=y?(E=1,w=0,g=0,b=1,P=1,R=0):M>=y?(E=1,w=0,g=0,b=1,P=0,R=1):(E=0,w=0,g=1,b=1,P=0,R=1):A<y?(E=0,w=0,g=1,b=0,P=1,R=1):M<y?(E=0,w=1,g=0,b=0,P=1,R=1):(E=0,w=1,g=0,b=1,P=1,R=0);const N=M-E+h,U=A-w+h,G=y-g+h,L=M-b+2*h,F=A-P+2*h,q=y-R+2*h,z=M-1+3*h,se=A-1+3*h,H=y-1+3*h,Z=l&255,ee=p&255,we=d&255,Re=this.perm[Z+this.perm[ee+this.perm[we]]]%12,X=this.perm[Z+E+this.perm[ee+w+this.perm[we+g]]]%12,Me=this.perm[Z+b+this.perm[ee+P+this.perm[we+R]]]%12,Ee=this.perm[Z+1+this.perm[ee+1+this.perm[we+1]]]%12;let De=.6-M*M-A*A-y*y;De<0?s=0:(De*=De,s=De*De*this._dot3(this.grad3[Re],M,A,y));let oe=.6-N*N-U*U-G*G;oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[X],N,U,G));let He=.6-L*L-F*F-q*q;He<0?r=0:(He*=He,r=He*He*this._dot3(this.grad3[Me],L,F,q));let ht=.6-z*z-se*se-H*H;return ht<0?o=0:(ht*=ht,o=ht*ht*this._dot3(this.grad3[Ee],z,se,H)),32*(s+a+r+o)}noise4d(e,t,n,s){const a=this.grad4,r=this.simplex,o=this.perm,u=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,p,d,h,v;const x=(e+t+n+s)*u,m=Math.floor(e+x),f=Math.floor(t+x),M=Math.floor(n+x),A=Math.floor(s+x),y=(m+f+M+A)*c,E=m-y,w=f-y,g=M-y,b=A-y,P=e-E,R=t-w,N=n-g,U=s-b,G=P>R?32:0,L=P>N?16:0,F=R>N?8:0,q=P>U?4:0,z=R>U?2:0,se=N>U?1:0,H=G+L+F+q+z+se,Z=r[H][0]>=3?1:0,ee=r[H][1]>=3?1:0,we=r[H][2]>=3?1:0,Re=r[H][3]>=3?1:0,X=r[H][0]>=2?1:0,Me=r[H][1]>=2?1:0,Ee=r[H][2]>=2?1:0,De=r[H][3]>=2?1:0,oe=r[H][0]>=1?1:0,He=r[H][1]>=1?1:0,ht=r[H][2]>=1?1:0,Ge=r[H][3]>=1?1:0,ut=P-Z+c,pt=R-ee+c,Pe=N-we+c,Ut=U-Re+c,Pt=P-X+2*c,Rt=R-Me+2*c,rt=N-Ee+2*c,on=U-De+2*c,It=P-oe+3*c,Wt=R-He+3*c,Jt=N-ht+3*c,Qt=U-Ge+3*c,O=P-1+4*c,$t=R-1+4*c,vt=N-1+4*c,St=U-1+4*c,ve=m&255,wt=f&255,ze=M&255,Ve=A&255,T=o[ve+o[wt+o[ze+o[Ve]]]]%32,_=o[ve+Z+o[wt+ee+o[ze+we+o[Ve+Re]]]]%32,k=o[ve+X+o[wt+Me+o[ze+Ee+o[Ve+De]]]]%32,re=o[ve+oe+o[wt+He+o[ze+ht+o[Ve+Ge]]]]%32,ne=o[ve+1+o[wt+1+o[ze+1+o[Ve+1]]]]%32;let ue=.6-P*P-R*R-N*N-U*U;ue<0?l=0:(ue*=ue,l=ue*ue*this._dot4(a[T],P,R,N,U));let de=.6-ut*ut-pt*pt-Pe*Pe-Ut*Ut;de<0?p=0:(de*=de,p=de*de*this._dot4(a[_],ut,pt,Pe,Ut));let j=.6-Pt*Pt-Rt*Rt-rt*rt-on*on;j<0?d=0:(j*=j,d=j*j*this._dot4(a[k],Pt,Rt,rt,on));let J=.6-It*It-Wt*Wt-Jt*Jt-Qt*Qt;J<0?h=0:(J*=J,h=J*J*this._dot4(a[re],It,Wt,Jt,Qt));let he=.6-O*O-$t*$t-vt*vt-St*St;return he<0?v=0:(he*=he,v=he*he*this._dot4(a[ne],O,$t,vt,St)),27*(l+p+d+h+v)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,a){return e[0]*t+e[1]*n+e[2]*s+e[3]*a}}class Zn extends Li{constructor(e,t,n=512,s=512,a,r,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=vx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Kt(this.width,this.height,{type:Vt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new it({defines:Object.assign({},La.defines),uniforms:Cn.clone(La.uniforms),vertexShader:La.vertexShader,fragmentShader:La.fragmentShader,blending:xn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ch,this.normalMaterial.blending=xn,this.pdMaterial=new it({defines:Object.assign({},Na.defines),uniforms:Cn.clone(Na.uniforms),vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new it({defines:Object.assign({},Da.defines),uniforms:Cn.clone(Da.uniforms),vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader,blending:xn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new it({uniforms:Cn.clone(ki.uniforms),vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:to,blendDst:Ps,blendEquation:Jn,blendSrcAlpha:eo,blendDstAlpha:Ps,blendEquationAlpha:Jn}),this.blendMaterial=new it({uniforms:Cn.clone(Kr.uniforms),vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:eu,blendSrc:to,blendDst:Ps,blendEquation:Jn,blendSrcAlpha:eo,blendDstAlpha:Ps,blendEquationAlpha:Jn}),this._fsQuad=new Qs(null),this._originalClearColor=new tt,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Xi;s.format=pi,s.type=Vi,this.normalRenderTarget=new Kt(this.width,this.height,{minFilter:zt,magFilter:zt,type:Vt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=td(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Zn.OUTPUT.Off:break;case Zn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=xn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=xn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=xn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=xn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=xn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,a){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(a||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,n,s,a){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,a=t.clearAlpha||a,s!=null&&(e.setClearColor(s),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Mx,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let o=0;o<e;o++){const u=r,c=o;s[(r*e+o)*4]=(t.noise(u,c)*.5+.5)*255,s[(r*e+o)*4+1]=(t.noise(u+e,c)*.5+.5)*255,s[(r*e+o)*4+2]=(t.noise(u,c+e)*.5+.5)*255,s[(r*e+o)*4+3]=(t.noise(u+e,c+e)*.5+.5)*255}const a=new ar(s,e,e,Gn,En);return a.wrapS=Ti,a.wrapT=Ti,a.needsUpdate=!0,a}}Zn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ia={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},Ua={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},Zr={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`};class Sx extends Li{constructor(){super(),this._edgesRT=new Kt(1,1,{depthBuffer:!1,type:Vt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Kt(1,1,{depthBuffer:!1,type:Vt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new sn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=_n,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new sn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=zt,this._searchTexture.minFilter=zt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Cn.clone(Ia.uniforms),this._materialEdges=new it({defines:Object.assign({},Ia.defines),uniforms:this._uniformsEdges,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._uniformsWeights=Cn.clone(Ua.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new it({defines:Object.assign({},Ua.defines),uniforms:this._uniformsWeights,vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader}),this._uniformsBlend=Cn.clone(Zr.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new it({uniforms:this._uniformsBlend,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new Qs(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bx extends Li{constructor(){super(),this.isOutputPass=!0,this.uniforms=Cn.clone(Oa.uniforms),this.material=new Cu({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const vn=ux();vn.set(.1,"starting up");let Lt;try{Lt=new Fg({antialias:!1,powerPreference:"high-performance"})}catch(i){throw vn.fail("Starling needs WebGL 2, which this browser or device did not provide."),i}const Al=Math.min(window.devicePixelRatio,1.5);Lt.setPixelRatio(Al);Lt.setSize(window.innerWidth,window.innerHeight);document.body.appendChild(Lt.domElement);const Un=new bu;Un.background=new tt(5);const Rl=new URLSearchParams(location.search),nd=Math.abs(Math.floor(Number(Rl.get("seed"))||0)),id=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820,yx=Number(Rl.get("size"))||(id?1024:2048),et=new In(60,window.innerWidth/window.innerHeight,1,4e4),Et=new zg(et,Lt.domElement);Et.enableDamping=!0;Et.minDistance=5;const Qc=Lt.getPixelRatio(),wn=new px(Lt,new Kt(window.innerWidth*Qc,window.innerHeight*Qc,{type:Vt,samples:4}));wn.addPass(new mx(Un,et));const Jo=new ms(new Le(window.innerWidth,window.innerHeight),.5,.6,.95);wn.addPass(Jo);const Qo=new D,gs=sx(Qo);gs.setSize(window.innerWidth,window.innerHeight);wn.addPass(gs.pass);wn.addPass(new bx);const sd=new Sx;wn.addPass(sd);const Cl=Wv();Un.add(Cl.object);const Wn=new Zn(Un,et,window.innerWidth,window.innerHeight);Wn.updateGtaoMaterial({radius:10,distanceExponent:1,thickness:4,scale:1.2,samples:16,distanceFallOff:1});Wn.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});Wn.blendIntensity=1;wn.insertPass(Wn,1);const $o=new Set;{const i=Wn.render.bind(Wn);Wn.render=(...e)=>{const t=[];Un.traverse(n=>{n.isMesh&&n.visible&&!$o.has(n)&&(n.visible=!1,t.push(n))}),i(...e),t.forEach(n=>{n.visible=!0})}}window.addEventListener("resize",()=>{et.aspect=window.innerWidth/window.innerHeight,et.updateProjectionMatrix(),Lt.setSize(window.innerWidth,window.innerHeight),wn.setSize(window.innerWidth,window.innerHeight),gs.setSize(window.innerWidth,window.innerHeight)});let je=null,qa=.25,$c=4,di=null;const rn={on:!1,amt:0,fly:null};let ad=.6;const Ex=new tt(14083327);let qi=0;const Hi={plane:!0,orbits:!0,labels:!0};let Xn=null,Nn=null;const Ei=new D,el=new D(0,1,0);function Bs(){if(!je)return;const i=Hi.orbits&&!Xn;je.ecliptic.visible=Hi.plane&&!Xn,je.binLines.forEach(e=>{e.visible=i}),je.planets.planets.forEach(e=>{e.orbitLine.visible=i,e.moonLines.forEach(t=>{t.visible=i})}),Hi.labels||je.labelEls.forEach(e=>{e.style.display="none"})}function wx(i){i.ui.destroy(),i.labelEls.forEach(e=>e.remove()),Un.remove(i.group),i.group.traverse(e=>{e.geometry?.dispose?.();const t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(n=>n.dispose?.())}),(i.background?.userData.target??i.background)?.dispose?.()}function Tx(i){const e=dr(i),t=e.outer,n=new nn;Un.add(n);const s=sv(Lt,{size:yx,sky:e.sky});Un.background=s;let a=[];if(i===0){const E=qu();for(let w=0;w<E.nStars;w++)E.starDir[w*4+3]<3.2&&a.push({dir:E.starDir.slice(w*4,w*4+3),mag:E.starDir[w*4+3],col:E.starCol.slice(w*3,w*3+3).map(g=>Math.min(1,g*.6))})}const r=Gr({count:i===0?0:1500,rand:Os(i+101),real:a});n.add(r.object);const o=Gr({count:i===0?700:900,radius:3500,follow:.96,rand:Os(i+202),sizeScale:.85}),u=Gr({count:i===0?250:350,radius:1800,follow:.88,rand:Os(i+303),sizeScale:.8});n.add(o.object,u.object);const c=Wc({radius:e.star.radius,star:e.star});n.add(c.object);const l=e.star.binary,p=l?Wc({radius:e.star.companion.radius,star:{...e.star.companion,light:0}}):null;p&&(p.object.children.forEach(E=>{E.isLight&&(E.intensity=0)}),n.add(p.object));const d=[];if(l)for(const E of[l.offP,l.offC]){const w=[];for(let b=0;b<160;b++){const P=b/160*Math.PI*2;w.push(new D(Math.cos(P)*E,0,Math.sin(P)*E))}const g=new Go(new Ft().setFromPoints(w),new Pu({color:14212336,transparent:!0,opacity:.35,dashSize:E*.02,gapSize:E*.06,depthWrite:!1}));g.computeLineDistances(),n.add(g),d.push(g)}const h=kv({system:e});n.add(h.object);const v=Qv({system:e,seed:i});n.add(v.object);const x=t*1.15,m=new Nt(new Sl(x,128).rotateX(-Math.PI/2),new it({transparent:!0,depthWrite:!1,side:yn,uniforms:{uR:{value:x},uFade:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform float uR, uFade;
        void main(){ float r = length(vP.xz)/uR;
          float a = 0.07*uFade*(1.-smoothstep(0.,1.,r)) * smoothstep(0.02,0.08,r);
          gl_FragColor = vec4(0.45,0.6,1.0,a); }`}));n.add(m),$o.clear(),h.object.traverse(E=>{const w=E.material;E.isMesh&&w&&!w.transparent&&w.blending===ds&&$o.add(E)}),et.far=Math.max(4e4,t*8),et.updateProjectionMatrix(),Et.maxDistance=t*3.3;const f=e.star,M=[f.type?`${f.name} · ${f.companion?"binary ":""}${f.type}`:f.name,...h.planets.map(E=>E.spec.name),...v.targets.map(E=>E.name)],A=[{pos:new D,dist:f.extent*(f.companion?2.6:4),r:f.radius},...h.planets.map(E=>({pos:E.body.pos,dist:E.spec.radius*(E.spec.moons?9:6),r:E.spec.radius})),...v.targets],y={seed:i,system:e,outer:t,binLines:d,group:n,background:s,starfield:r,midField:o,nearField:u,sun:c,companion:p,bin:l,planets:h,exotics:v,ecliptic:m,names:M,targets:A,binAngle:0};return y.labelEls=M.map((E,w)=>{const g=document.createElement("div");return g.className="lbl",g.textContent=E,g.style.cssText="position:fixed;left:0;top:0;pointer-events:auto;cursor:pointer;color:#fff;opacity:.9;background:rgba(4,6,14,.7);padding:3px 7px;border-radius:4px;font:11px ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-shadow:0 0 4px #000,0 0 8px #000;white-space:nowrap;z-index:4;display:none",document.body.appendChild(g),g.addEventListener("click",()=>y.ui.select(w)),g}),y.ui=Vv({names:M,speedIndex:$c,onSelect:E=>{di=A[E],qi=2.5,rn.on=!1,rn.fly=null,h.planets.forEach((w,g)=>{const b=g===E-1;w.orbitLine.userData.base={c:b?13951231:9414880,o:b?.9:E===0?.5:.28}})},onSpeed:(E,w)=>{qa=E,$c=w}}),y}function Pl(i,e){je&&wx(je),je=Tx(i);const t=je.system.home+1,n=je.targets[t];if(e)Et.target.set(0,0,0),et.position.set(je.outer*.5,je.outer*1.3,je.outer*2.9),je.ui.select(t),qi=4;else{je.ui.select(t),qi=0;const s=n.pos.clone().negate().setY(0).normalize(),a=et.aspect<1,r=s.clone().negate().applyAxisAngle(el,a?-.3:-.5).setY(.3).normalize(),o=n.dist*(a?.95:.62),u=s.clone().addScaledVector(r,-s.dot(r)).normalize();Xn={body:n,off:u.multiplyScalar(o*(a?.09:.2))},di={pos:n.pos.clone().add(Xn.off),dist:n.dist},Et.enabled=!1,Et.target.copy(di.pos),et.position.copy(n.pos).addScaledVector(r,o)}Bs(),$s?.setSystem(i,je.system.name),Rl.has("debug")&&(window.__app={scene:Un,world:je,camera:et,controls:Et,composer:wn,renderer:Lt,starmap:vs})}let jr=!1;async function tl(i){if(jr||je&&i===je.seed)return;jr=!0;const e=new URL(location.href);e.searchParams.set("seed",i),history.pushState({seed:i},"",e),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),Pl(i,!0),await new Promise(t=>{Ns={n:2,r:t}}),jr=!1}let Ns=null;window.addEventListener("popstate",()=>{const i=Math.abs(Math.floor(Number(new URL(location.href).searchParams.get("seed"))||0));je&&i!==je.seed&&Pl(i,!0)});{const i=Lt.domElement;let e=null;const t=(n,s)=>{let a=-1,r=34;return je?.targets.forEach((o,u)=>{if(Ei.copy(o.pos).project(et),Ei.z>1)return;const c=(Ei.x*.5+.5)*window.innerWidth-n,l=(-Ei.y*.5+.5)*window.innerHeight-s,p=Math.hypot(c,l);p<r&&(r=p,a=u)}),a};i.addEventListener("pointerdown",n=>{e=[n.clientX,n.clientY]}),i.addEventListener("pointerup",n=>{if(!e||Math.hypot(n.clientX-e[0],n.clientY-e[1])>5)return;const s=t(n.clientX,n.clientY);s>=0&&je.ui.selected()!==s&&je.ui.select(s)}),i.addEventListener("pointermove",n=>{i.style.cursor=t(n.clientX,n.clientY)>=0?"pointer":""})}const vs=ex({getCurrentSeed:()=>je?.seed,onGo:async i=>{await tl(i)},onHome:async()=>{je.seed!==0?await tl(0):je.ui.select(je.system.home+1)}});{let i=0,e=0;Lt.domElement.addEventListener("wheel",t=>{const n=et.position.distanceTo(Et.target)>=Et.maxDistance*.97,s=performance.now();s-e>700&&(i=0),e=s,n&&t.deltaY>0?(i+=t.deltaY,i>400&&!vs.isOpen()&&(i=0,vs.setOpen(!0))):i=0},{passive:!0})}function rd(){if(!je||vs.isOpen())return;const i=je.outer*1.15,e=Math.min(et.fov,2*Math.atan(Math.tan(hn.degToRad(et.fov)/2)*et.aspect)*180/Math.PI)/2,t=Math.min(i/Math.sin(hn.degToRad(e))*1.05,Et.maxDistance*.95),n=new D(1,1,1).normalize();di=null,qi=0,je.ui.select(-1,!1),rn.on=!0,rn.fly={t:0,dur:2.2,fromT:Et.target.clone(),toT:new D,fromD:et.position.clone().sub(Et.target).normalize(),toD:n,fromL:et.position.distanceTo(Et.target),toL:t}}["pointerdown","wheel"].forEach(i=>Lt.domElement.addEventListener(i,()=>{rn.fly=null},{passive:!0}));{const i=document.createElement("button");i.id="sysBtn",i.innerHTML="☉<span> system</span>",i.title="whole system (S)";const e=document.getElementById("smBtn"),t=document.createElement("style");t.textContent="#sysBtn{position:fixed;top:16px;height:38px;padding:0 14px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;opacity:.9;cursor:pointer;z-index:6;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;transition:opacity .2s}#sysBtn:hover,#sysBtn.on{opacity:1}",document.head.appendChild(t),i.style.position="static",e&&e.parentElement?.id==="smBar"?e.parentElement.insertBefore(i,e):document.body.appendChild(i),i.addEventListener("click",rd),setInterval(()=>i.classList.toggle("on",rn.on),200)}window.addEventListener("keydown",i=>{!je||Xn||vs.isOpen()||/^(INPUT|TEXTAREA|SELECT)$/.test(i.target?.tagName)||((i.key==="s"||i.key==="S")&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&rd(),i.key==="["?je.ui.setSpeed(je.ui.speedIndex()-1):i.key==="]"?je.ui.setSpeed(je.ui.speedIndex()+1):/^[0-9]$/.test(i.key)&&Number(i.key)<je.names.length&&je.ui.select(Number(i.key)))});let od=!1,ld=null;cx();hx();const Fa={low:{scale:1,msaa:0,aa:!1,aniso:2,ao:!1,aoQ:8,bloomOn:!0,bloomAmt:.4,dust:!1,grade:!1},medium:{scale:Math.min(window.devicePixelRatio,1.25),msaa:2,aa:!0,aniso:4,ao:!0,aoQ:8,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0},high:{scale:Al,msaa:4,aa:!0,aniso:8,ao:!0,aoQ:16,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0},ultra:{scale:2,msaa:8,aa:!0,aniso:16,ao:!0,aoQ:32,bloomOn:!0,bloomAmt:.55,dust:!0,grade:!0}},Jr=id?"medium":"high",$s=ox([{key:"preset",label:"quality",type:"select",value:Jr,options:[["low","low"],["medium","medium"],["high","high"],["ultra","ultra"],["custom","custom"]],apply:(i,e)=>{if(!(e||!Fa[i]))for(const[t,n]of Object.entries(Fa[i]))$s.set(t,n)}},{key:"bg",label:"background",type:"slider",min:.1,max:1,step:.05,value:.6,apply:i=>{ad=i}},{key:"bloomOn",label:"bloom",type:"toggle",value:!0,apply:i=>{Jo.enabled=i}},{key:"bloomAmt",label:"bloom amount",type:"slider",min:.1,max:1.2,step:.05,value:.5,apply:i=>{Jo.strength=i}},{type:"seed",seed:nd,name:"",go:i=>tl(i)},{type:"sep"},{key:"scale",label:"render scale",type:"slider",min:.5,max:2,step:.25,value:Al,apply:i=>{Lt.setPixelRatio(i),wn.setPixelRatio(i),wn.setSize(window.innerWidth,window.innerHeight)}},{key:"ao",label:"ambient occlusion",type:"toggle",value:!0,apply:i=>{Wn.enabled=i}},{key:"aoAmt",label:"occlusion amount",type:"slider",min:.2,max:1,step:.05,value:1,apply:i=>{Wn.blendIntensity=i}},{key:"msaa",label:"antialiasing (msaa)",type:"select",value:4,options:[[0,"off"],[2,"2×"],[4,"4×"],[8,"8×"]],apply:i=>{const e=Math.min(i,Lt.capabilities.maxSamples);for(const t of[wn.renderTarget1,wn.renderTarget2])t.samples=e,t.dispose()}},{key:"aa",label:"smooth edges (smaa)",type:"toggle",value:!0,apply:i=>{sd.enabled=i}},{key:"aniso",label:"anisotropic filter",type:"select",value:8,options:[[1,"off"],[2,"2×"],[4,"4×"],[8,"8×"],[16,"16×"]],apply:i=>Bv(Math.min(i,Lt.capabilities.getMaxAnisotropy()))},{key:"aoQ",label:"occlusion quality",type:"select",value:16,options:[[8,"low"],[16,"medium"],[24,"high"],[32,"ultra"]],apply:i=>{Wn.updateGtaoMaterial({samples:i}),Wn.updatePdMaterial({samples:i})}},{key:"flare",label:"lens flare",type:"toggle",value:!0,apply:i=>{gs.pass.uniforms.uFlare.value=i?1:0}},{key:"grade",label:"lens grade",type:"toggle",value:!0,apply:i=>{gs.pass.uniforms.uGrade.value=i?1:0}},{key:"dust",label:"space dust",type:"toggle",value:!0,apply:i=>{Cl.object.visible=i}},{type:"sep"},{key:"plane",label:"ecliptic plane",type:"toggle",value:!0,apply:i=>{Hi.plane=i,Bs()}},{key:"orbits",label:"orbit lines",type:"toggle",value:!0,apply:i=>{Hi.orbits=i,Bs()}},{key:"labels",label:"labels",type:"toggle",value:!0,apply:i=>{Hi.labels=i,Bs()}},{type:"sep"},{key:"fps",label:"frame rate",type:"toggle",value:!1,apply:i=>{od=i,ld?.showFps(i)}}].map(i=>i.key in Fa[Jr]?{...i,value:Fa[Jr][i.key]}:i));ld=$s;$s.showFps(od);const zs=new Nu;zs.connect(document);const Qr=[];function $r(i){zs.update(i),Et.update();const e=Math.min(zs.getDelta(),.25);if(rn.fly){const a=rn.fly;a.t=Math.min(1,a.t+e/a.dur);const r=a.t<.5?4*a.t**3:1-(-2*a.t+2)**3/2;Et.target.lerpVectors(a.fromT,a.toT,r);const o=a.fromD.clone().lerp(a.toD,r).normalize();et.position.copy(Et.target).addScaledVector(o,hn.lerp(a.fromL,a.toL,r)),a.t>=1&&(rn.fly=null)}if(je?.ecliptic){const a=hn.smoothstep(et.position.distanceTo(Et.target),je.outer*.3,je.outer*.9);je.ecliptic.material.uniforms.uFade.value=Math.max(a,rn.amt)}rn.amt+=((rn.on?1:0)-rn.amt)*(1-Math.exp(-e*3)),Un.backgroundIntensity=ad*(1-.5*rn.amt),je?.planets.planets.forEach(a=>{const r=a.orbitLine.userData.base||{c:9414880,o:.5},o=a.orbitLine.material;o.color.set(r.c).lerp(Ex,rn.amt),o.opacity=hn.lerp(r.o,1,rn.amt)});const t=zs.getElapsed(),n=je;if(!n)return;if(n.starfield.update(et,t),n.midField.update(et,t),n.nearField.update(et,t),n.sun.update(t,et),n.companion){n.binAngle+=e*qa*n.bin.omega;const a=Math.cos(n.binAngle+n.bin.phase),r=Math.sin(n.binAngle+n.bin.phase);n.sun.object.position.set(-a*n.bin.offP,0,-r*n.bin.offP),n.companion.object.position.set(a*n.bin.offC,0,r*n.bin.offC),n.companion.update(t+17,et)}if(Qo.copy(n.sun.object.position),n.planets.update(e,t,qa),n.exotics.update(e,t,qa,et,Lt.domElement.height,Lt.getPixelRatio()),Xn&&(di.pos.copy(Xn.body.pos).add(Xn.off),et.position.sub(Et.target).applyAxisAngle(el,e*.012).add(Et.target)),Nn){const a=Nn.t/Nn.dur;Nn.t=Math.min(Nn.dur,Nn.t+e);const r=Nn.t/Nn.dur,o=u=>u*u*(3-2*u);et.position.sub(Et.target).applyAxisAngle(el,Nn.ang*(o(r)-o(a))).add(Et.target),r>=1&&(Nn=null)}if(di){const a=Et.target.clone();if(qi>0){qi-=e;const r=1-Math.exp(-e*4);Et.target.lerp(di.pos,r);const o=et.position.clone().sub(a);o.setLength(hn.lerp(o.length(),di.dist,r)),et.position.copy(Et.target).add(o)}else Et.target.copy(di.pos),et.position.add(Et.target.clone().sub(a))}if(Hi.labels){const a=window.innerHeight/(2*Math.tan(hn.degToRad(et.fov)/2));n.targets.forEach((r,o)=>{const u=n.labelEls[o];if(Ei.copy(r.pos).project(et),Ei.z>1){u.style.display="none";return}const c=(Ei.x*.5+.5)*window.innerWidth,l=(-Ei.y*.5+.5)*window.innerHeight;u.style.display="";const p=Math.min((r.r||0)*a/Math.max(et.position.distanceTo(r.pos),1),window.innerHeight*.4)+22;u.style.transform=`translate(${c.toFixed(1)}px,${(l-p).toFixed(1)}px) translateX(-50%)`})}Cl.update(et,et.position.distanceTo(Et.target),Lt.getPixelRatio()),n.planets.planets.forEach((a,r)=>{const o=Qr[r]??={};o.pos=a.body.pos,o.radius=a.spec.radius}),Qr.length=n.planets.planets.length;const s=n.system.star.radius/Math.max(et.position.distanceTo(Qo),1);gs.update(et,t,e,Qr,hn.lerp(.2,1,hn.smoothstep(s,.012,.09))*(1-.6*rn.amt)*(Xn?.25:1)),Ns?(wn.render(),--Ns.n<=0&&(Ns.r(),Ns=null)):vs.isCovering()||wn.render(),$s.tick()}(async()=>{if(vn.set(.2,"fetching surface maps"),await vn.paint(),await zv(dr(0),Lt,(e,t)=>vn.set(.2+.3*e/t)),vn.set(.55,"painting the sky"),await vn.paint(),Pl(nd,!1),vn.set(.75,"compiling shaders"),await vn.paint(),Lt.extensions.has("KHR_parallel_shader_compile"))try{await Lt.compileAsync(Un,et)}catch{}else Lt.compile(Un,et);vn.set(.9,"warming up"),await vn.paint(),$r(performance.now()),$r(performance.now()),vn.set(1,"ready"),await vn.paint(),zs.reset(),Lt.setAnimationLoop($r),await vn.ready();const i=Xn.body;Xn=null,document.body.classList.remove("intro"),Et.enabled=!0,Bs(),je.ui.select(je.system.home+1),qi=3.2;{const e=et.position.clone().sub(Et.target),t=Math.atan2(e.x,e.z),n=Math.atan2(-i.pos.x,-i.pos.z),s=o=>Math.atan2(Math.sin(o),Math.cos(o)),a=s(n+.75-t),r=s(n-.75-t);Nn={t:0,dur:3.2,ang:Math.abs(a)<Math.abs(r)?a:r}}["pointerdown","wheel"].forEach(e=>Lt.domElement.addEventListener(e,()=>{Nn=null},{once:!0,passive:!0})),vn.done()})();
