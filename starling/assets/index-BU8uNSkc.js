(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const Il="187",Ea={ROTATE:0,DOLLY:1,PAN:2},ya={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dh=0,_c=1,hh=2,rr=1,fh=2,Ka=3,ea=0,$t=1,_n=2,dn=0,Ta=1,Ln=2,Mc=3,Sc=4,Ol=5,Zn=100,ph=101,mh=102,gh=103,vh=104,ja=200,Po=201,xh=202,_h=203,ku=204,vr=205,Lo=206,Mh=207,Do=208,Sh=209,bh=210,yh=211,wh=212,Eh=213,Th=214,No=0,Uo=1,Io=2,ls=3,Oo=4,Fo=5,Bo=6,zo=7,Hu=0,Ah=1,Rh=2,vi=0,Fl=1,Bl=2,zl=3,kl=4,Hl=5,Gl=6,Vl=7,Gu=300,Ca=301,cs=302,Ur=303,Ir=304,Mi=1e3,Qn=1001,ko=1002,Dt=1003,Ch=1004,Es=1005,Qt=1006,Or=1007,mi=1008,hn=1009,Vu=1010,Wu=1011,us=1012,Wl=1013,ti=1014,$n=1015,Nt=1016,Xl=1017,ql=1018,ta=1020,Xu=35902,qu=35899,Yu=1021,Ku=1022,Bn=1023,Ui=1026,gi=1027,ju=1028,Yl=1029,Ii=1030,Kl=1031,jl=1033,or=33776,lr=33777,cr=33778,ur=33779,Ho=35840,Go=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Ko=37488,jo=37489,xr=37490,Zo=37491,Jo=37808,Qo=37809,$o=37810,el=37811,tl=37812,nl=37813,il=37814,al=37815,sl=37816,rl=37817,ol=37818,ll=37819,cl=37820,ul=37821,dl=36492,hl=36494,fl=36495,pl=36283,ml=36284,_r=36285,gl=36286,Ph=3200,vl=0,Lh=1,pi="",wn="srgb",Mr="srgb-linear",Sr="linear",pt="srgb",Fr=7680,Dh=519,Nh=512,Uh=513,Ih=514,Zu=515,Oh=516,Fh=517,Ju=518,Qu=519,Bh=35044,bc="300 es",zn=2e3,ds=2001;function zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kh(){const i=br("canvas");return i.style.display="block",i}const yc={};function wc(...i){const e="THREE."+i.shift();console.log(e,...i)}function $u(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=$u(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=$u(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){const e=i.join(" ");e in yc||(yc[e]=!0,We(...i))}function Hh(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Gh={[No]:No,[Io]:Bo,[Oo]:Oo,[ls]:Fo,[Uo]:Uo,[Bo]:Io,[zo]:zo,[Fo]:ls};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const es=Math.PI/180,hs=180/Math.PI;function Na(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Zl(i,e){return(i%e+e)%e}function Vh(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Wh(i,e,t){return i!==e?(t-i)/(e-i):0}function ts(i,e,t){return(1-t)*i+t*e}function Xh(i,e,t,n){return ts(i,e,1-Math.exp(-t*n))}function qh(i,e=1){return e-Math.abs(Zl(i,e*2)-e)}function Yh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zh(i,e){return i+Math.random()*(e-i)}function Jh(i){return i*(.5-Math.random())}function Qh(i){i!==void 0&&(Ec=i);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $h(i){return i*es}function ef(i){return i*hs}function tf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function af(i,e,t,n,a){const s=Math.cos,r=Math.sin,o=s(t/2),d=r(t/2),c=s((e+n)/2),l=r((e+n)/2),p=s((e-n)/2),u=r((e-n)/2),f=s((n-e)/2),g=r((n-e)/2);switch(a){case"XYX":i.set(o*l,d*p,d*u,o*c);break;case"YZY":i.set(d*u,o*l,d*p,o*c);break;case"ZXZ":i.set(d*p,d*u,o*l,o*c);break;case"XZX":i.set(o*l,d*g,d*f,o*c);break;case"YXY":i.set(d*f,o*l,d*g,o*c);break;case"ZYZ":i.set(d*g,d*f,o*l,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(i,e){if(e.constructor===Float32Array)return i;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nd(i,e){if(e.constructor===Float32Array)return i;const t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Pt={DEG2RAD:es,RAD2DEG:hs,generateUUID:Na,clamp:Qe,euclideanModulo:Zl,mapLinear:Vh,inverseLerp:Wh,lerp:ts,damp:Xh,pingpong:qh,smoothstep:Yh,smootherstep:Kh,randInt:jh,randFloat:Zh,randFloatSpread:Jh,seededRandom:Qh,degToRad:$h,radToDeg:ef,isPowerOfTwo:tf,ceilPowerOfTwo:nf,floorPowerOfTwo:ed,setQuaternionFromProperEuler:af,normalize:nd,denormalize:td},pc=class pc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pc.prototype.isVector2=!0;let Le=pc;class ni{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let d=n[a+0],c=n[a+1],l=n[a+2],p=n[a+3],u=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(p!==_||d!==u||c!==f||l!==g){let m=d*u+c*f+l*g+p*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let h=1-o;if(m<.9995){const M=Math.acos(m),E=Math.sin(M);h=Math.sin(h*M)/E,o=Math.sin(o*M)/E,d=d*h+u*o,c=c*h+f*o,l=l*h+g*o,p=p*h+_*o}else{d=d*h+u*o,c=c*h+f*o,l=l*h+g*o,p=p*h+_*o;const M=1/Math.sqrt(d*d+c*c+l*l+p*p);d*=M,c*=M,l*=M,p*=M}}e[t]=d,e[t+1]=c,e[t+2]=l,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],d=n[a+1],c=n[a+2],l=n[a+3],p=s[r],u=s[r+1],f=s[r+2],g=s[r+3];return e[t]=o*g+l*p+d*f-c*u,e[t+1]=d*g+l*u+c*p-o*f,e[t+2]=c*g+l*f+o*u-d*p,e[t+3]=l*g-o*p-d*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,d=Math.sin,c=o(n/2),l=o(a/2),p=o(s/2),u=d(n/2),f=d(a/2),g=d(s/2);switch(r){case"XYZ":this._x=u*l*p+c*f*g,this._y=c*f*p-u*l*g,this._z=c*l*g+u*f*p,this._w=c*l*p-u*f*g;break;case"YXZ":this._x=u*l*p+c*f*g,this._y=c*f*p-u*l*g,this._z=c*l*g-u*f*p,this._w=c*l*p+u*f*g;break;case"ZXY":this._x=u*l*p-c*f*g,this._y=c*f*p+u*l*g,this._z=c*l*g+u*f*p,this._w=c*l*p-u*f*g;break;case"ZYX":this._x=u*l*p-c*f*g,this._y=c*f*p+u*l*g,this._z=c*l*g-u*f*p,this._w=c*l*p+u*f*g;break;case"YZX":this._x=u*l*p+c*f*g,this._y=c*f*p+u*l*g,this._z=c*l*g-u*f*p,this._w=c*l*p-u*f*g;break;case"XZY":this._x=u*l*p-c*f*g,this._y=c*f*p-u*l*g,this._z=c*l*g+u*f*p,this._w=c*l*p+u*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],d=t[9],c=t[2],l=t[6],p=t[10],u=n+o+p;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-d)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(n>o&&n>p){const f=2*Math.sqrt(1+n-o-p);this._w=(l-d)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>p){const f=2*Math.sqrt(1+o-n-p);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(d+l)/f}else{const f=2*Math.sqrt(1+p-n-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(d+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,d=t._y,c=t._z,l=t._w;return this._x=n*l+r*o+a*c-s*d,this._y=a*l+r*d+s*o-n*c,this._z=s*l+r*c+n*d-a*o,this._w=r*l-n*o-a*d-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let d=1-t;if(o<.9995){const c=Math.acos(o),l=Math.sin(c);d=Math.sin(d*c)/l,t=Math.sin(t*c)/l,this._x=this._x*d+n*t,this._y=this._y*d+a*t,this._z=this._z*d+s*t,this._w=this._w*d+r*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+a*t,this._z=this._z*d+s*t,this._w=this._w*d+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const mc=class mc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,d=e.w,c=2*(r*a-o*n),l=2*(o*t-s*a),p=2*(s*n-r*t);return this.x=t+d*c+r*p-o*l,this.y=n+d*l+o*c-s*p,this.z=a+d*p+s*l-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,d=t.z;return this.x=a*d-s*o,this.y=s*r-n*d,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mc.prototype.isVector3=!0;let I=mc;const Br=new I,Tc=new ni,gc=class gc{constructor(e,t,n,a,s,r,o,d,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,d,c)}set(e,t,n,a,s,r,o,d,c){const l=this.elements;return l[0]=e,l[1]=a,l[2]=o,l[3]=t,l[4]=s,l[5]=d,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],d=n[6],c=n[1],l=n[4],p=n[7],u=n[2],f=n[5],g=n[8],_=a[0],m=a[3],h=a[6],M=a[1],E=a[4],b=a[7],w=a[2],A=a[5],v=a[8];return s[0]=r*_+o*M+d*w,s[3]=r*m+o*E+d*A,s[6]=r*h+o*b+d*v,s[1]=c*_+l*M+p*w,s[4]=c*m+l*E+p*A,s[7]=c*h+l*b+p*v,s[2]=u*_+f*M+g*w,s[5]=u*m+f*E+g*A,s[8]=u*h+f*b+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],d=e[6],c=e[7],l=e[8];return t*r*l-t*o*c-n*s*l+n*o*d+a*s*c-a*r*d}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],d=e[6],c=e[7],l=e[8],p=l*r-o*c,u=o*d-l*s,f=c*s-r*d,g=t*p+n*u+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=p*_,e[1]=(a*c-l*n)*_,e[2]=(o*n-a*r)*_,e[3]=u*_,e[4]=(l*t-a*d)*_,e[5]=(a*s-o*t)*_,e[6]=f*_,e[7]=(n*d-c*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const d=Math.cos(s),c=Math.sin(s);return this.set(n*d,n*c,-n*(d*r+c*o)+r+e,-a*c,a*d,-a*(-c*r+d*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zr.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gc.prototype.isMatrix3=!0;let Ge=gc;const zr=new Ge,Ac=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){const i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(a.r=xi(a.r),a.g=xi(a.g),a.b=xi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(a.r=Aa(a.r),a.g=Aa(a.g),a.b=Aa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===pi?Sr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:Sr,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}const tt=sf();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let oa;class rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oa===void 0&&(oa=br("canvas")),oa.width=e.width,oa.height=e.height;const a=oa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let of=0;class Ql{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(kr(a[r].image)):s.push(kr(a[r]))}else s=kr(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let lf=0;const Hr=new I;class jt extends Fi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=Qn,a=Qn,s=Qt,r=mi,o=Bn,d=hn,c=jt.DEFAULT_ANISOTROPY,l=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Na(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=d,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hr).x}get height(){return this.source.getSize(Hr).y}get depth(){return this.source.getSize(Hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Gu;jt.DEFAULT_ANISOTROPY=1;const vc=class vc{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const d=e.elements,c=d[0],l=d[4],p=d[8],u=d[1],f=d[5],g=d[9],_=d[2],m=d[6],h=d[10];if(Math.abs(l-u)<.01&&Math.abs(p-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(p+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(f+1)/2,w=(h+1)/2,A=(l+u)/4,v=(p+_)/4,y=(g+m)/4;return E>b&&E>w?E<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(E),a=A/n,s=v/n):b>w?b<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(b),n=A/a,s=y/a):w<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),n=v/s,a=y/s),this.set(n,a,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(p-_)*(p-_)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(p-_)/M,this.z=(u-l)/M,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vc.prototype.isVector4=!0;let rt=vc;class cf extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const a=n.count;for(let s=0;s<a;s++)this.textures[s]=new jt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ql(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ft extends cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class id extends jt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends jt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Tr=class Tr{constructor(e,t,n,a,s,r,o,d,c,l,p,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,d,c,l,p,u,f,g,_,m)}set(e,t,n,a,s,r,o,d,c,l,p,u,f,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=a,h[1]=s,h[5]=r,h[9]=o,h[13]=d,h[2]=c,h[6]=l,h[10]=p,h[14]=u,h[3]=f,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/la.setFromMatrixColumn(e,0).length(),s=1/la.setFromMatrixColumn(e,1).length(),r=1/la.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),d=Math.cos(a),c=Math.sin(a),l=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=r*l,f=r*p,g=o*l,_=o*p;t[0]=d*l,t[4]=-d*p,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-o*d,t[2]=_-u*c,t[6]=g+f*c,t[10]=r*d}else if(e.order==="YXZ"){const u=d*l,f=d*p,g=c*l,_=c*p;t[0]=u+_*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*p,t[5]=r*l,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=r*d}else if(e.order==="ZXY"){const u=d*l,f=d*p,g=c*l,_=c*p;t[0]=u-_*o,t[4]=-r*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*l,t[9]=_-u*o,t[2]=-r*c,t[6]=o,t[10]=r*d}else if(e.order==="ZYX"){const u=r*l,f=r*p,g=o*l,_=o*p;t[0]=d*l,t[4]=g*c-f,t[8]=u*c+_,t[1]=d*p,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*d,t[10]=r*d}else if(e.order==="YZX"){const u=r*d,f=r*c,g=o*d,_=o*c;t[0]=d*l,t[4]=_-u*p,t[8]=g*p+f,t[1]=p,t[5]=r*l,t[9]=-o*l,t[2]=-c*l,t[6]=f*p+g,t[10]=u-_*p}else if(e.order==="XZY"){const u=r*d,f=r*c,g=o*d,_=o*c;t[0]=d*l,t[4]=-p,t[8]=c*l,t[1]=u*p+_,t[5]=r*l,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*l,t[10]=_*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,df)}lookAt(e,t,n){const a=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ti.crossVectors(n,Mn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ti.crossVectors(n,Mn)),Ti.normalize(),Ts.crossVectors(Mn,Ti),a[0]=Ti.x,a[4]=Ts.x,a[8]=Mn.x,a[1]=Ti.y,a[5]=Ts.y,a[9]=Mn.y,a[2]=Ti.z,a[6]=Ts.z,a[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],d=n[8],c=n[12],l=n[1],p=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],h=n[14],M=n[3],E=n[7],b=n[11],w=n[15],A=a[0],v=a[4],y=a[8],D=a[12],P=a[1],N=a[5],k=a[9],q=a[13],F=a[2],K=a[6],Y=a[10],G=a[14],re=a[3],V=a[7],$=a[11],ie=a[15];return s[0]=r*A+o*P+d*F+c*re,s[4]=r*v+o*N+d*K+c*V,s[8]=r*y+o*k+d*Y+c*$,s[12]=r*D+o*q+d*G+c*ie,s[1]=l*A+p*P+u*F+f*re,s[5]=l*v+p*N+u*K+f*V,s[9]=l*y+p*k+u*Y+f*$,s[13]=l*D+p*q+u*G+f*ie,s[2]=g*A+_*P+m*F+h*re,s[6]=g*v+_*N+m*K+h*V,s[10]=g*y+_*k+m*Y+h*$,s[14]=g*D+_*q+m*G+h*ie,s[3]=M*A+E*P+b*F+w*re,s[7]=M*v+E*N+b*K+w*V,s[11]=M*y+E*k+b*Y+w*$,s[15]=M*D+E*q+b*G+w*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],d=e[9],c=e[13],l=e[2],p=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],h=e[15],M=d*f-c*u,E=o*f-c*p,b=o*u-d*p,w=r*f-c*l,A=r*u-d*l,v=r*p-o*l;return t*(_*M-m*E+h*b)-n*(g*M-m*w+h*A)+a*(g*E-_*w+h*v)-s*(g*b-_*A+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],d=e[2],c=e[6],l=e[10];return t*(r*l-o*c)-n*(s*l-o*d)+a*(s*c-r*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],d=e[6],c=e[7],l=e[8],p=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],h=e[15],M=t*o-n*r,E=t*d-a*r,b=t*c-s*r,w=n*d-a*o,A=n*c-s*o,v=a*c-s*d,y=l*_-p*g,D=l*m-u*g,P=l*h-f*g,N=p*m-u*_,k=p*h-f*_,q=u*h-f*m,F=M*q-E*k+b*N+w*P-A*D+v*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/F;return e[0]=(o*q-d*k+c*N)*K,e[1]=(a*k-n*q-s*N)*K,e[2]=(_*v-m*A+h*w)*K,e[3]=(u*A-p*v-f*w)*K,e[4]=(d*P-r*q-c*D)*K,e[5]=(t*q-a*P+s*D)*K,e[6]=(m*b-g*v-h*E)*K,e[7]=(l*v-u*b+f*E)*K,e[8]=(r*k-o*P+c*y)*K,e[9]=(n*P-t*k-s*y)*K,e[10]=(g*A-_*b+h*M)*K,e[11]=(p*b-l*A-f*M)*K,e[12]=(o*D-r*N-d*y)*K,e[13]=(t*N-n*D+a*y)*K,e[14]=(_*E-g*w-m*M)*K,e[15]=(l*w-p*E+u*M)*K,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,d=e.z,c=s*r,l=s*o;return this.set(c*r+n,c*o-a*d,c*d+a*o,0,c*o+a*d,l*o+n,l*d-a*r,0,c*d-a*o,l*d+a*r,s*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,d=t._w,c=s+s,l=r+r,p=o+o,u=s*c,f=s*l,g=s*p,_=r*l,m=r*p,h=o*p,M=d*c,E=d*l,b=d*p,w=n.x,A=n.y,v=n.z;return a[0]=(1-(_+h))*w,a[1]=(f+b)*w,a[2]=(g-E)*w,a[3]=0,a[4]=(f-b)*A,a[5]=(1-(u+h))*A,a[6]=(m+M)*A,a[7]=0,a[8]=(g+E)*v,a[9]=(m-M)*v,a[10]=(1-(u+_))*v,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=la.set(a[0],a[1],a[2]).length();const o=la.set(a[4],a[5],a[6]).length(),d=la.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Nn.copy(this);const c=1/r,l=1/o,p=1/d;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=l,Nn.elements[5]*=l,Nn.elements[6]*=l,Nn.elements[8]*=p,Nn.elements[9]*=p,Nn.elements[10]*=p,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=d,this}makePerspective(e,t,n,a,s,r,o=zn,d=!1){const c=this.elements,l=2*s/(t-e),p=2*s/(n-a),u=(t+e)/(t-e),f=(n+a)/(n-a);let g,_;if(d)g=s/(r-s),_=r*s/(r-s);else if(o===zn)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===ds)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=zn,d=!1){const c=this.elements,l=2/(t-e),p=2/(n-a),u=-(t+e)/(t-e),f=-(n+a)/(n-a);let g,_;if(d)g=1/(r-s),_=r/(r-s);else if(o===zn)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===ds)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tr.prototype.isMatrix4=!0;let ht=Tr;const la=new I,Nn=new ht,uf=new I(0,0,0),df=new I(1,1,1),Ti=new I,Ts=new I,Mn=new I,Cc=new ht,Pc=new ni;class Oi{constructor(e=0,t=0,n=0,a=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],d=a[1],c=a[5],l=a[9],p=a[2],u=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class sd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hf=0;const Lc=new I,ca=new ni,ai=new ht,As=new I,Ba=new I,ff=new I,pf=new ni,Dc=new I(1,0,0),Nc=new I(0,1,0),Uc=new I(0,0,1),Ic={type:"added"},mf={type:"removed"},ua={type:"childadded",child:null},Gr={type:"childremoved",child:null};class mn extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new I,t=new Oi,n=new ni,a=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ge}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(Dc,e)}rotateY(e){return this.rotateOnAxis(Nc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Lc.copy(e).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dc,e)}translateY(e){return this.translateOnAxis(Nc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ba,As,this.up):ai.lookAt(As,Ba,this.up),this.quaternion.setFromRotationMatrix(ai),a&&(ai.extractRotation(a.matrixWorld),ca.setFromRotationMatrix(ai),this.quaternion.premultiply(ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ic),ua.child=e,this.dispatchEvent(ua),ua.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mf),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ic),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const d=o.shapes;if(Array.isArray(d))for(let c=0,l=d.length;c<l;c++){const p=d[c];s(e.shapes,p)}else s(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let d=0,c=this.material.length;d<c;d++)o.push(s(e.materials,this.material[d]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const d=this.animations[o];a.animations.push(s(e.animations,d))}}if(t){const o=r(e.geometries),d=r(e.materials),c=r(e.textures),l=r(e.images),p=r(e.shapes),u=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const d=[];for(const c in o){const l=o[c];delete l.metadata,d.push(l)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new I(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gf={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,d=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const l=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=l.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return o!==null&&(o.visible=a!==null),d!==null&&(d.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Wr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=tt.workingColorSpace){if(e=Zl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Wr(r,s,e+1/3),this.g=Wr(r,s,e),this.b=Wr(r,s,e-1/3)}return tt.colorSpaceToWorking(this,a),this}setStyle(e,t=wn){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return tt.workingToColorSpace(an.copy(this),e),Math.round(Qe(an.r*255,0,255))*65536+Math.round(Qe(an.g*255,0,255))*256+Math.round(Qe(an.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);const n=an.r,a=an.g,s=an.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let d,c;const l=(o+r)/2;if(o===r)d=0,c=0;else{const p=r-o;switch(c=l<=.5?p/(r+o):p/(2-r-o),r){case n:d=(a-s)/p+(a<s?6:0);break;case a:d=(s-n)/p+2;break;case s:d=(n-a)/p+4;break}d/=6}return e.h=d,e.s=c,e.l=l,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=wn){tt.workingToColorSpace(an.copy(this),e);const t=an.r,n=an.g,a=an.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Rs);const n=ts(Ai.h,Rs.h,t),a=ts(Ai.s,Rs.s,t),s=ts(Ai.l,Rs.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Ze;Ze.NAMES=rd;class $l extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Un=new I,si=new I,Xr=new I,ri=new I,da=new I,ha=new I,Oc=new I,qr=new I,Yr=new I,Kr=new I,jr=new rt,Zr=new rt,Jr=new rt;class Fn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Un.subVectors(e,t),a.cross(Un);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){Un.subVectors(a,t),si.subVectors(n,t),Xr.subVectors(e,t);const r=Un.dot(Un),o=Un.dot(si),d=Un.dot(Xr),c=si.dot(si),l=si.dot(Xr),p=r*c-o*o;if(p===0)return s.set(0,0,0),null;const u=1/p,f=(c*d-o*l)*u,g=(r*l-o*d)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,a,s,r,o,d){return this.getBarycoord(e,t,n,a,ri)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,ri.x),d.addScaledVector(r,ri.y),d.addScaledVector(o,ri.z),d)}static getInterpolatedAttribute(e,t,n,a,s,r){return jr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),jr.fromBufferAttribute(e,t),Zr.fromBufferAttribute(e,n),Jr.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(jr,s.x),r.addScaledVector(Zr,s.y),r.addScaledVector(Jr,s.z),r}static isFrontFacing(e,t,n,a){return Un.subVectors(n,t),si.subVectors(e,t),Un.cross(si).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return Fn.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;da.subVectors(a,n),ha.subVectors(s,n),qr.subVectors(e,n);const d=da.dot(qr),c=ha.dot(qr);if(d<=0&&c<=0)return t.copy(n);Yr.subVectors(e,a);const l=da.dot(Yr),p=ha.dot(Yr);if(l>=0&&p<=l)return t.copy(a);const u=d*p-l*c;if(u<=0&&d>=0&&l<=0&&d-l>0)return r=d/(d-l),t.copy(n).addScaledVector(da,r);Kr.subVectors(e,s);const f=da.dot(Kr),g=ha.dot(Kr);if(g>=0&&f<=g)return t.copy(s);const _=f*c-d*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ha,o);const m=l*g-f*p;if(m<=0&&p-l>=0&&f-g>=0)return Oc.subVectors(s,a),o=(p-l)/(p-l+(f-g)),t.copy(a).addScaledVector(Oc,o);const h=1/(m+_+u);return r=_*h,o=u*h,t.copy(n).addScaledVector(da,r).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vs{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,In):In.fromBufferAttribute(s,r),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Ps.subVectors(this.max,za),fa.subVectors(e.a,za),pa.subVectors(e.b,za),ma.subVectors(e.c,za),Ri.subVectors(pa,fa),Ci.subVectors(ma,pa),Xi.subVectors(fa,ma);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!Qr(t,fa,pa,ma,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,fa,pa,ma,Ps))?!1:(Ls.crossVectors(Ri,Ci),t=[Ls.x,Ls.y,Ls.z],Qr(t,fa,pa,ma,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,Cs=new vs,fa=new I,pa=new I,ma=new I,Ri=new I,Ci=new I,Xi=new I,za=new I,Ps=new I,Ls=new I,qi=new I;function Qr(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){qi.fromArray(i,s);const o=a.x*Math.abs(qi.x)+a.y*Math.abs(qi.y)+a.z*Math.abs(qi.z),d=e.dot(qi),c=t.dot(qi),l=n.dot(qi);if(Math.max(-Math.max(d,c,l),Math.min(d,c,l))>o)return!1}return!0}const It=new I,Ds=new Le;let vf=0;class kt extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}}class od extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ld extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const xf=new vs,ka=new I,$r=new I;class Ar{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xf.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);const t=ka.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(ka,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($r.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add($r)),this.expandByPoint(ka.copy(e.center).sub($r))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _f=0;const Rn=new ht,eo=new mn,ga=new I,Sn=new vs,Ha=new vs,Yt=new I;class Vt extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?ld:od)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Sn.min,Ha.min),Sn.expandByPoint(Yt),Yt.addVectors(Sn.max,Ha.max),Sn.expandByPoint(Yt)):(Sn.expandByPoint(Ha.min),Sn.expandByPoint(Ha.max))}Sn.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)Yt.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(Yt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],d=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Yt.fromBufferAttribute(o,c),d&&(ga.fromBufferAttribute(e,c),Yt.add(ga)),a=Math.max(a,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],d=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new I,d[D]=new I;const l=new I,p=new I,u=new I,f=new Le,g=new Le,_=new Le,m=new I,h=new I;function M(D,P,N){c[D]=c[P]=c[N]=1,l.fromBufferAttribute(n,D),p.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),f.fromBufferAttribute(s,D),g.fromBufferAttribute(s,P),_.fromBufferAttribute(s,N),p.sub(l),u.sub(l),g.sub(f),_.sub(f);const k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(k),h.copy(u).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(k),o[D].add(m),o[P].add(m),o[N].add(m),d[D].add(h),d[P].add(h),d[N].add(h))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,P=E.length;D<P;++D){const N=E[D],k=N.start,q=N.count;for(let F=k,K=k+q;F<K;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new I,w=new I,A=new I,v=new I;function y(D){A.fromBufferAttribute(a,D),v.copy(A);const P=o[D];b.copy(P),b.sub(A.multiplyScalar(A.dot(P))).normalize(),w.crossVectors(v,P);const k=w.dot(d[D])<0?-1:1;r.setXYZW(D,b.x,b.y,b.z,k)}for(let D=0,P=n.count;D<P;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const a=new I,s=new I,r=new I,o=new I,d=new I,c=new I,l=new I,p=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),l.subVectors(r,s),p.subVectors(a,s),l.cross(p),o.fromBufferAttribute(n,g),d.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(l),d.add(l),c.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,d.x,d.y,d.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),l.subVectors(r,s),p.subVectors(a,s),l.cross(p),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,d){const c=o.array,l=o.itemSize,p=o.normalized,u=new c.constructor(d.length*l);let f=0,g=0;for(let _=0,m=d.length;_<m;_++){o.isInterleavedBufferAttribute?f=d[_]*o.data.stride+o.offset:f=d[_]*l;for(let h=0;h<l;h++)u[g++]=c[f++]}return new kt(u,l,p)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,a=this.attributes;for(const o in a){const d=a[o],c=e(d,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const d=[],c=s[o];for(let l=0,p=c.length;l<p;l++){const u=c[l],f=e(u,n);d.push(f)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,d=r.length;o<d;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const c=n[d];e.data.attributes[d]=c.toJSON(e.data)}const a={};let s=!1;for(const d in this.morphAttributes){const c=this.morphAttributes[d],l=[];for(let p=0,u=c.length;p<u;p++){const f=c[p];l.push(f.toJSON(e.data))}l.length>0&&(a[d]=l,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const c in a){const l=a[c];this.setAttribute(c,l.clone(t))}const s=e.morphAttributes;for(const c in s){const l=[],p=s[c];for(let u=0,f=p.length;u<f;u++)l.push(p[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,l=r.length;c<l;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const to=new I,Mf=new I,Sf=new Ge;class fi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=to.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(to),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sf.getNormalMatrix(e),a=this.coplanarPoint(to).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bf=0;class Ua extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Ta,this.side=ea,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=vr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const d=s[o];delete d.metadata,r.push(d)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const li=new I,no=new I,Ns=new I,Us=new I;class ec{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){no.copy(e).add(t).multiplyScalar(.5),Ns.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(no);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Ns),o=Us.dot(this.direction),d=-Us.dot(Ns),c=Us.lengthSq(),l=Math.abs(1-r*r);let p,u,f,g;if(l>0)if(p=r*d-o,u=r*o-d,g=s*l,p>=0)if(u>=-g)if(u<=g){const _=1/l;p*=_,u*=_,f=p*(p+r*u+2*o)+u*(r*p+u+2*d)+c}else u=s,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*d)+c;else u=-s,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*d)+c;else u<=-g?(p=Math.max(0,-(-r*s+o)),u=p>0?-s:Math.min(Math.max(-s,-d),s),f=-p*p+u*(u+2*d)+c):u<=g?(p=0,u=Math.min(Math.max(-s,-d),s),f=u*(u+2*d)+c):(p=Math.max(0,-(r*s+o)),u=p>0?s:Math.min(Math.max(-s,-d),s),f=-p*p+u*(u+2*d)+c);else u=r>0?-s:s,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*d)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(no).addScaledVector(Ns,u),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);const n=li.dot(this.direction),a=li.dot(li)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,d=n+r;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,d;const c=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,r=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,r=(e.min.y-u.y)*l),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(e.min.z-u.z)*p,d=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,d=(e.min.z-u.z)*p),n>d||o>a)||((o>n||n!==n)&&(n=o),(d<a||a!==a)&&(a=d),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,a,s){const r=this.origin,o=this.direction,d=o.x,c=o.y,l=o.z,p=e.x-r.x,u=e.y-r.y,f=e.z-r.z,g=t.x-r.x,_=t.y-r.y,m=t.z-r.z,h=n.x-r.x,M=n.y-r.y,E=n.z-r.z,b=Math.abs(d),w=Math.abs(c),A=Math.abs(l);let v,y,D,P,N,k,q,F,K,Y,G,re;if(b>=w&&b>=A?(D=d,k=p,K=g,re=h,d>=0?(v=c,y=l,P=u,N=f,q=_,F=m,Y=M,G=E):(v=l,y=c,P=f,N=u,q=m,F=_,Y=E,G=M)):w>=A?(D=c,k=u,K=_,re=M,c>=0?(v=l,y=d,P=f,N=p,q=m,F=g,Y=E,G=h):(v=d,y=l,P=p,N=f,q=g,F=m,Y=h,G=E)):(D=l,k=f,K=m,re=E,l>=0?(v=d,y=c,P=p,N=u,q=g,F=_,Y=h,G=M):(v=c,y=d,P=u,N=p,q=_,F=g,Y=M,G=h)),D===0)return null;const V=v/D,$=y/D,ie=1/D,Re=P-V*k,be=N-$*k,Z=q-V*K,Se=F-$*K,ye=Y-V*re,De=G-$*re,ue=ye*Se-De*Z,Fe=Re*De-be*ye,et=Z*be-Se*Re;if(a){if(ue<0||Fe<0||et<0)return null}else if((ue<0||Fe<0||et<0)&&(ue>0||Fe>0||et>0))return null;const Be=ue+Fe+et;if(Be===0)return null;const $e=ie*(ue*k+Fe*K+et*re);return(Be>0?$e<0:$e>0)?null:this.at($e/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tc extends Ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fc=new ht,Yi=new ec,Is=new Ar,Bc=new I,Os=new I,Fs=new I,Bs=new I,io=new I,zs=new I,zc=new I,ks=new I;class yt extends mn{constructor(e=new Vt,t=new tc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){zs.set(0,0,0);for(let d=0,c=s.length;d<c;d++){const l=o[d],p=s[d];l!==0&&(io.fromBufferAttribute(p,e),r?zs.addScaledVector(io,l):zs.addScaledVector(io.sub(t),l))}t.add(zs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(Is.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Is,Bc)===null||Yi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Fc.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,d=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,p=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],h=r[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,w=E;b<w;b+=3){const A=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);a=Hs(this,h,e,n,c,l,p,A,v,y),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const M=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);a=Hs(this,r,e,n,c,l,p,M,E,b),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],h=r[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(d.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,w=E;b<w;b+=3){const A=b,v=b+1,y=b+2;a=Hs(this,h,e,n,c,l,p,A,v,y),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const g=Math.max(0,f.start),_=Math.min(d.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){const M=m,E=m+1,b=m+2;a=Hs(this,r,e,n,c,l,p,M,E,b),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function yf(i,e,t,n,a,s,r,o){let d;if(e.side===$t?d=n.intersectTriangle(r,s,a,!0,o):d=n.intersectTriangle(a,s,r,e.side===ea,o),d===null)return null;ks.copy(o),ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:i}}function Hs(i,e,t,n,a,s,r,o,d,c){i.getVertexPosition(o,Os),i.getVertexPosition(d,Fs),i.getVertexPosition(c,Bs);const l=yf(i,e,t,n,Os,Fs,Bs,zc);if(l){const p=new I;Fn.getBarycoord(zc,Os,Fs,Bs,p),a&&(l.uv=Fn.getInterpolatedAttribute(a,o,d,c,p,new Le)),s&&(l.uv1=Fn.getInterpolatedAttribute(s,o,d,c,p,new Le)),r&&(l.normal=Fn.getInterpolatedAttribute(r,o,d,c,p,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const u={a:o,b:d,c,normal:new I,materialIndex:0};Fn.getNormal(Os,Fs,Bs,u.normal),l.face=u,l.barycoord=p}return l}class xs extends jt{constructor(e=null,t=1,n=1,a,s,r,o,d,c=Dt,l=Dt,p,u){super(null,r,o,d,c,l,a,s,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Ar,wf=new Le(.5,.5),Gs=new I;class fs{constructor(e=new fi,t=new fi,n=new fi,a=new fi,s=new fi,r=new fi){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],d=s[2],c=s[3],l=s[4],p=s[5],u=s[6],f=s[7],g=s[8],_=s[9],m=s[10],h=s[11],M=s[12],E=s[13],b=s[14],w=s[15];if(a[0].setComponents(c-r,f-l,h-g,w-M).normalize(),a[1].setComponents(c+r,f+l,h+g,w+M).normalize(),a[2].setComponents(c+o,f+p,h+_,w+E).normalize(),a[3].setComponents(c-o,f-p,h-_,w-E).normalize(),n)a[4].setComponents(d,u,m,b).normalize(),a[5].setComponents(c-d,f-u,h-m,w-b).normalize();else if(a[4].setComponents(c-d,f-u,h-m,w-b).normalize(),t===zn)a[5].setComponents(c+d,f+u,h+m,w+b).normalize();else if(t===ds)a[5].setComponents(d,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=wf.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Gs.x=a.normal.x>0?e.max.x:e.min.x,Gs.y=a.normal.y>0?e.max.y:e.min.y,Gs.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kc=new ht;class nc{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];kc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new fs),n[a].setFromProjectionMatrix(kc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new fs),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new nc().copy(this)}}class Ef extends Ua{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hc=new ht,xl=new ec,Vs=new Ar,Ws=new I;class _s extends mn{constructor(e=new Vt,t=new Ef){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(a),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;Hc.copy(a).invert(),xl.copy(e.ray).applyMatrix4(Hc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),d=o*o,c=n.index,p=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);Ws.fromBufferAttribute(p,m),Gc(Ws,m,d,a,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(p.count,r.start+r.count);for(let g=u,_=f;g<_;g++)Ws.fromBufferAttribute(p,g),Gc(Ws,g,d,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gc(i,e,t,n,a,s,r){const o=xl.distanceSqToPoint(i);if(o<t){const d=new I;xl.closestPointToPoint(i,d),d.applyMatrix4(n);const c=a.ray.origin.distanceTo(d);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class cd extends jt{constructor(e=[],t=Ca,n,a,s,r,o,d,c,l){super(e,t,n,a,s,r,o,d,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class na extends jt{constructor(e,t,n=ti,a,s,r,o=Dt,d=Dt,c,l=Ui,p=1){if(l!==Ui&&l!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:p};super(u,a,s,r,o,d,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ud extends na{constructor(e,t=ti,n=Ca,a,s,r=Dt,o=Dt,d,c=Ui){const l={width:e,height:e,depth:1},p=[l,l,l,l,l,l];super(e,e,t,n,a,s,r,o,d,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dd extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends Vt{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const d=[],c=[],l=[],p=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,a,r,2),g("x","z","y",1,-1,e,n,-t,a,r,3),g("x","y","z",1,-1,e,t,n,a,s,4),g("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(d),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(p,2));function g(_,m,h,M,E,b,w,A,v,y,D){const P=b/v,N=w/y,k=b/2,q=w/2,F=A/2,K=v+1,Y=y+1;let G=0,re=0;const V=new I;for(let $=0;$<Y;$++){const ie=$*N-q;for(let Re=0;Re<K;Re++){const be=Re*P-k;V[_]=be*M,V[m]=ie*E,V[h]=F,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[h]=A>0?1:-1,l.push(V.x,V.y,V.z),p.push(Re/v),p.push(1-$/y),G+=1}}for(let $=0;$<y;$++)for(let ie=0;ie<v;ie++){const Re=u+ie+K*$,be=u+ie+K*($+1),Z=u+(ie+1)+K*($+1),Se=u+(ie+1)+K*$;d.push(Re,be,Se),d.push(be,Z,Se),re+=6}o.addGroup(f,re,D),f+=re,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ic extends Vt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);const s=[],r=[],o=[],d=[],c=new I,l=new Le;r.push(0,0,0),o.push(0,0,1),d.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){const f=n+p/t*a;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(r[u]/e+1)/2,l.y=(r[u+1]/e+1)/2,d.push(l.x,l.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class aa extends Vt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),d=Math.floor(a),c=o+1,l=d+1,p=e/o,u=t/d,f=[],g=[],_=[],m=[];for(let h=0;h<l;h++){const M=h*u-r;for(let E=0;E<c;E++){const b=E*p-s;g.push(b,-M,0),_.push(0,0,1),m.push(E/o),m.push(1-h/d)}}for(let h=0;h<d;h++)for(let M=0;M<o;M++){const E=M+c*h,b=M+c*(h+1),w=M+1+c*(h+1),A=M+1+c*h;f.push(E,b,A),f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rr extends Vt{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);const o=[],d=[],c=[],l=[];let p=e;const u=(t-e)/a,f=new I,g=new Le;for(let _=0;_<=a;_++){for(let m=0;m<=n;m++){const h=s+m/n*r;f.x=p*Math.cos(h),f.y=p*Math.sin(h),d.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,l.push(g.x,g.y)}p+=u}for(let _=0;_<a;_++){const m=_*(n+1);for(let h=0;h<n;h++){const M=h+m,E=M,b=M+n+1,w=M+n+2,A=M+1;o.push(E,b,A),o.push(b,w,A)}}this.setIndex(o),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gn extends Vt{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(r+o,Math.PI);let c=0;const l=[],p=new I,u=new I,f=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const M=[],E=h/n,b=r+E*o,w=e*Math.cos(b),A=Math.sqrt(e*e-w*w);let v=0;h===0&&r===0?v=.5/t:h===n&&d===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const D=y/t,P=a+D*s;p.x=-A*Math.cos(P),p.y=w,p.z=A*Math.sin(P),g.push(p.x,p.y,p.z),u.copy(p).normalize(),_.push(u.x,u.y,u.z),m.push(D+v,1-E),M.push(c++)}l.push(M)}for(let h=0;h<n;h++)for(let M=0;M<t;M++){const E=l[h][M+1],b=l[h][M],w=l[h+1][M],A=l[h+1][M+1];(h!==0||r>0)&&f.push(E,b,A),(h!==n-1||d<Math.PI)&&f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Pa(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(Vc(a))a.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Vc(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Pa(i[t]);for(const a in n)e[a]=n[a]}return e}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Tn={clone:Pa,merge:ln};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class je extends Ua{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(a.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(a.value);break;case"v3":this.uniforms[n].value=new I().fromArray(a.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fd extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cf extends Ua{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Pf extends Ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends Ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Df extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const ao=new ht,Wc=new I,Xc=new I;class Nf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ao,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,d=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*r,0,0,.5*r+d,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+d,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xs=new I,qs=new ni,Xn=new I;class pd extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xs,qs,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,qs,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xs,qs,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,qs,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new I,qc=new Le,Yc=new Le;class Pn extends pd{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const d=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/d,t-=r.offsetY*n/c,a*=r.width/d,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Uf extends Nf{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class If extends Df{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class md extends pd{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,d=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const va=-90,xa=1;class yr extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Pn(va,xa,e,t);a.layers=this.layers,this.add(a);const s=new Pn(va,xa,e,t);s.layers=this.layers,this.add(s);const r=new Pn(va,xa,e,t);r.layers=this.layers,this.add(r);const o=new Pn(va,xa,e,t);o.layers=this.layers,this.add(o);const d=new Pn(va,xa,e,t);d.layers=this.layers,this.add(d);const c=new Pn(va,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,d]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,d,c,l]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,a),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(p,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Of extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ff.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Ff(){this._document.hidden===!1&&this.reset()}class Kc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Bf extends Fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function jc(i,e,t,n){const a=zf(n);switch(t){case Yu:return i*e;case ju:return i*e/a.components*a.byteLength;case Yl:return i*e/a.components*a.byteLength;case Ii:return i*e*2/a.components*a.byteLength;case Kl:return i*e*2/a.components*a.byteLength;case Ku:return i*e*3/a.components*a.byteLength;case Bn:return i*e*4/a.components*a.byteLength;case jl:return i*e*4/a.components*a.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case qo:case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case xr:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case hl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _r:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(i){switch(i){case hn:case Vu:return{byteLength:1,components:1};case us:case Wu:case Nt:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case ti:case Wl:case $n:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function vd(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function kf(i){const e=new WeakMap;function t(o,d){const c=o.array,l=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(d,u),i.bufferData(d,c,l),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,d,c){const l=d.array,p=d.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,l);else{p.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<p.length;f++){const g=p[u],_=p[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,p[u]=_)}p.length=u+1;for(let f=0,g=p.length;f<g;f++){const _=p[f];i.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const d=e.get(o);d&&(i.deleteBuffer(d.buffer),e.delete(o))}function r(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,d));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,d),c.version=o.version}}return{get:a,remove:s,update:r}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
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
#endif`,Bp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform float backgroundBlurriness;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,om=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Hf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Kf,batching_pars_vertex:jf,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:Qf,bsdfs:$f,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:ap,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:hp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:vp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:yp,fog_pars_vertex:wp,fog_fragment:Ep,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Rp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Ip,lights_phong_pars_fragment:Op,lights_physical_fragment:Fp,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Hp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Kp,map_particle_fragment:jp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:$p,morphcolor_vertex:e0,morphnormal_vertex:t0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:a0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:y0,shadowmap_vertex:w0,shadowmask_pars_fragment:E0,skinbase_vertex:T0,skinning_pars_vertex:A0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:I0,uv_pars_fragment:O0,uv_pars_vertex:F0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:H0,backgroundCube_vert:G0,backgroundCube_frag:V0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distance_vert:K0,distance_frag:j0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:Q0,linedashed_frag:$0,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:am,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:hm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:vm,sprite_vert:xm,sprite_frag:_m},Pe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},jn={basic:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ln([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ln([Pe.lights,Pe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};jn.physical={uniforms:ln([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Ys={r:0,b:0,g:0},Mm=new ht,xd=new Ge;xd.set(-1,0,0,0,1,0,0,0,1);function Sm(i,e,t,n,a,s){const r=new Ze(0);let o=a===!0?0:1,d,c,l=null,p=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){const b=M.backgroundBlurriness>0;E=e.get(E,b)}return E}function g(M){let E=!1;const b=f(M);b===null?m(r,o):b&&b.isColor&&(m(b,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,E){const b=f(E);b&&b.isCubeTexture?(c===void 0&&(c=new yt(new Ms(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Pa(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=tt.getTransfer(b.colorSpace)!==pt,(l!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(d===void 0&&(d=new yt(new aa(2,2),new je({name:"BackgroundMaterial",uniforms:Pa(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ea,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=b,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=tt.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),d.material.uniforms.uvTransform.value.copy(b.matrix),(l!==b||p!==b.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,l=b,p=b.version,u=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function m(M,E){M.getRGB(Ys,hd(i)),t.buffers.color.setClear(Ys.r,Ys.g,Ys.b,E,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,E=1){r.set(M),o=E,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:g,addToRenderList:_,dispose:h}}function bm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let s=a,r=!1;function o(N,k,q,F,K){let Y=!1;const G=p(N,F,q,k);s!==G&&(s=G,c(s.object)),Y=f(N,F,q,K),Y&&g(N,F,q,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,b(N,k,q,F),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function d(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function l(N){return i.deleteVertexArray(N)}function p(N,k,q,F){const K=F.wireframe===!0;let Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);const G=N.isInstancedMesh===!0?N.id:0;let re=Y[G];re===void 0&&(re={},Y[G]=re);let V=re[q.id];V===void 0&&(V={},re[q.id]=V);let $=V[K];return $===void 0&&($=u(d()),V[K]=$),$}function u(N){const k=[],q=[],F=[];for(let K=0;K<t;K++)k[K]=0,q[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,k,q,F){const K=s.attributes,Y=k.attributes;let G=0;const re=q.getAttributes();for(const V in re)if(re[V].location>=0){const ie=K[V];let Re=Y[V];if(Re===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Re=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Re=N.instanceColor)),ie===void 0||ie.attribute!==Re||Re&&ie.data!==Re.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(N,k,q,F){const K={},Y=k.attributes;let G=0;const re=q.getAttributes();for(const V in re)if(re[V].location>=0){let ie=Y[V];ie===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const Re={};Re.attribute=ie,ie&&ie.data&&(Re.data=ie.data),K[V]=Re,G++}s.attributes=K,s.attributesNum=G,s.index=F}function _(){const N=s.newAttributes;for(let k=0,q=N.length;k<q;k++)N[k]=0}function m(N){h(N,0)}function h(N,k){const q=s.newAttributes,F=s.enabledAttributes,K=s.attributeDivisors;q[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),K[N]!==k&&(i.vertexAttribDivisor(N,k),K[N]=k)}function M(){const N=s.newAttributes,k=s.enabledAttributes;for(let q=0,F=k.length;q<F;q++)k[q]!==N[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function E(N,k,q,F,K,Y,G){G===!0?i.vertexAttribIPointer(N,k,q,K,Y):i.vertexAttribPointer(N,k,q,F,K,Y)}function b(N,k,q,F){_();const K=F.attributes,Y=q.getAttributes(),G=k.defaultAttributeValues;for(const re in Y){const V=Y[re];if(V.location>=0){let $=K[re];if($===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const ie=$.normalized,Re=$.itemSize,be=e.get($);if(be===void 0)continue;const Z=be.buffer,Se=be.type,ye=be.bytesPerElement,De=Se===i.INT||Se===i.UNSIGNED_INT||$.gpuType===Wl;if($.isInterleavedBufferAttribute){const ue=$.data,Fe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,et=$.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Be=0;Be<V.locationSize;Be++)h(V.location+Be,ue.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Be=0;Be<V.locationSize;Be++)m(V.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Be=0;Be<V.locationSize;Be++)E(V.location+Be,Re/V.locationSize,Se,ie,Fe*ye,(et+Re/V.locationSize*Be)*ye,De)}else{if($.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)h(V.location+ue,$.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ue=0;ue<V.locationSize;ue++)E(V.location+ue,Re/V.locationSize,Se,ie,Re*ye,Re/V.locationSize*ue*ye,De)}}else if(G!==void 0){const ie=G[re];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(V.location,ie);break;case 3:i.vertexAttrib3fv(V.location,ie);break;case 4:i.vertexAttrib4fv(V.location,ie);break;default:i.vertexAttrib1fv(V.location,ie)}}}}M()}function w(){D();for(const N in n){const k=n[N];for(const q in k){const F=k[q];for(const K in F){const Y=F[K];for(const G in Y)l(Y[G].object),delete Y[G];delete F[K]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;const k=n[N.id];for(const q in k){const F=k[q];for(const K in F){const Y=F[K];for(const G in Y)l(Y[G].object),delete Y[G];delete F[K]}}delete n[N.id]}function v(N){for(const k in n){const q=n[k];for(const F in q){const K=q[F];if(K[N.id]===void 0)continue;const Y=K[N.id];for(const G in Y)l(Y[G].object),delete Y[G];delete K[N.id]}}}function y(N){for(const k in n){const q=n[k],F=N.isInstancedMesh===!0?N.id:0,K=q[F];if(K!==void 0){for(const Y in K){const G=K[Y];for(const re in G)l(G[re].object),delete G[re];delete K[Y]}delete q[F],Object.keys(q).length===0&&delete n[k]}}}function D(){P(),r=!0,s!==a&&(s=a,c(s.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ym(i,e,t){let n;function a(d){n=d}function s(d,c){i.drawArrays(n,d,c),t.update(c,n,1)}function r(d,c,l){l!==0&&(i.drawArraysInstanced(n,d,c,l),t.update(c,n,l))}function o(d,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,l);let u=0;for(let f=0;f<l;f++)u+=c[f];t.update(u,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function wm(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==Bn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hn&&v!==$n&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=d(c);l!==c&&(We("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:b,maxSamples:w,samples:A}}function Em(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new fi,o=new Ge,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const f=p.length!==0||u||n!==0||a;return a=u,n=p.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){t=l(p,u,0)},this.setState=function(p,u,f){const g=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,h=i.get(p);if(!a||g===null||g.length===0||s&&!m)s?l(null):c();else{const M=s?0:n,E=M*4;let b=h.clippingState||null;d.value=b,b=l(g,u,E,f);for(let w=0;w!==E;++w)b[w]=t[w];h.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(p,u,f,g){const _=p!==null?p.length:0;let m=null;if(_!==0){if(m=d.value,g!==!0||m===null){const h=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,b=f;E!==_;++E,b+=4)r.copy(p[E]).applyMatrix4(M,o),r.normal.toArray(m,b),m[b+3]=r.constant}d.value=m,d.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Cr extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new cd(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ms(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:dn});s.uniforms.tEquirect.value=t;const r=new yt(a,s),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Qt),new yr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}const Zc=256,Tm=3,Am=20,_d=256,Md=16,Rm=3,Cm=new I,Pm=new Ze;class wr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new yt(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){const{size:r=256,position:o=Cm}=s,d=this._renderer;this._setSize(r);const c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);const p=d.autoClear,u=d.autoClearColor,f=d.autoClearDepth,g=d.autoClearStencil,_=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,_===null&&(e.background=d.getClearColor(Pm));const m=new yr(n,a,l);return m.position.copy(o),m.update(d,e),d.autoClear=p,d.autoClearColor=u,d.autoClearDepth=f,d.autoClearStencil=g,e.background=_,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,ed(e))}_fromTexture(e,t){e.mapping===Ca||e.mapping===cs?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Jc(e,!1,!1),n=Math.log2(e)-Tm;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ca||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Dm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Md);for(let r=0;r<=n;r++){const o=wr.lodToRoughness(r,n);if(r>n-Rm)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const d=o>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=d,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nm());const n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,n),a.envMap.value=e.texture,this._renderCube(s,0,n)}}function Jc(i,e,t){return new Cr(i,{minFilter:mi,generateMipmaps:e,type:Nt,colorSpace:Mr,depthBuffer:t})}function Ss(i,e,t){return new je({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:$t,blending:dn,depthTest:!1,depthWrite:!1})}function Lm(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function Dm(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function Nm(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Am}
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
	`)}function Qc(){return Ss("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $c(){return Ss("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(i){let e=new WeakMap,t=new WeakMap,n=null;function a(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ur||f===Ir)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Cr(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===Ur||f===Ir,_=f===Ca||f===cs;if(g||_){let m=t.get(u);const h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new wr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return g&&M&&M.height>0||_&&M&&d(M)?(n===null&&(n=new wr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",l),m.texture):null}}}return u}function o(u,f){return f===Ur?u.mapping=Ca:f===Ir&&(u.mapping=cs),u}function d(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:p}}function Im(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&dr("WebGLRenderer: "+n+" extension not supported."),a}}}function Om(i,e,t,n){const a={},s=new WeakMap,r=new FinalizationRegistry(g=>delete a[g]);function o(g){d(g.target)}function d(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete a[g.id],r.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function l(g){const _=g.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function p(g){const _=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const M=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?ld:od,b=new E(Math.ceil(M/3)*6,1),w=b.array;if(_!==null){const v=_.array;h=_.version;for(let y=0,D=0;y<M;y+=3){const P=v[y+0],N=v[y+1],k=v[y+2];w[D++]=P,w[D++]=N,w[D++]=N,w[D++]=k,w[D++]=k,w[D++]=P}}else{h=m.version;for(let v=0,y=0;v<M;v+=3){const D=v+0,P=v+1,N=v+2;w[y++]=D,w[y++]=P,w[y++]=P,w[y++]=N,w[y++]=N,w[y++]=D}}b.version=h;const A=s.get(g);A&&e.remove(A),s.set(g,b)}function u(g){const _=s.get(g);if(_){const m=g.index;m!==null&&_.version<m.version&&p(g)}else p(g);return s.get(g)}function f(){for(const g in a){const _=a[g].deref();_!==void 0&&d(_)}}return{get:c,update:l,getWireframeAttribute:u,dispose:f}}function Fm(i,e,t){let n;function a(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function d(p,u){i.drawElements(n,u,s,p*r),t.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,s,p*r,f),t.update(u,n,f))}function l(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,n,1)}this.setMode=a,this.setIndex=o,this.render=d,this.renderInstances=c,this.renderMultiDraw=l}function Bm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ut("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function zm(i,e,t){const n=new WeakMap,a=new rt;function s(r,o,d){const c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=l!==void 0?l.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var f=P;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let w=o.attributes.position.count*b,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*A*4*p),y=new id(v,w,A,p);y.type=$n,y.needsUpdate=!0;const D=b*4;for(let N=0;N<p;N++){const k=h[N],q=M[N],F=E[N],K=w*A*4*N;for(let Y=0;Y<k.count;Y++){const G=Y*D;g===!0&&(a.fromBufferAttribute(k,Y),v[K+G+0]=a.x,v[K+G+1]=a.y,v[K+G+2]=a.z,v[K+G+3]=0),_===!0&&(a.fromBufferAttribute(q,Y),v[K+G+4]=a.x,v[K+G+5]=a.y,v[K+G+6]=a.z,v[K+G+7]=0),m===!0&&(a.fromBufferAttribute(F,Y),v[K+G+8]=a.x,v[K+G+9]=a.y,v[K+G+10]=a.z,v[K+G+11]=F.itemSize===4?a.w:1)}}u={count:p,texture:y,size:new Le(w,A)},n.set(o,u),o.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",_),d.getUniforms().setValue(i,"morphTargetInfluences",c)}d.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function km(i,e,t,n,a){let s=new WeakMap;function r(c){const l=a.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",d)===!1&&c.addEventListener("dispose",d),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function d(c){const l=c.target;l.removeEventListener("dispose",d),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Hm={[Fl]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function Gm(i,e,t,n,a,s){const r=new Ft(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,d=null,c=null;const l=new Vt;l.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new _t([0,2,0,0,2,0],2));const p=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(l,p),f=new md(-1,1,1,-1,0,1);let g=null,_=null,m=!1,h,M=null,E=[],b=!1;this.setSize=function(w,A){r.setSize(w,A),o!==null&&o.setSize(w,A),d!==null&&d.setSize(w,A);for(let v=0;v<E.length;v++){const y=E[v];y.setSize&&y.setSize(w,A)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;const A=r.width,v=r.height;E.length>0&&o===null&&(o=new Ft(A,v,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),d=new Ft(A,v,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));const y=a===!0&&E.some(D=>D.needsDepthTexture===!0);y!==(r.depthTexture!==null)&&(y===!0&&c===null&&(c=new na(A,v),s===!0&&(c.format=gi,c.type=ta)),r.dispose(),r.depthTexture=y?c:null,r.resolveDepthBuffer=y,r.storeMultisampledDepthBuffer=y);for(let D=0;D<E.length;D++){const P=E[D];P.setSize&&P.setSize(A,v),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,A){if(m||w.toneMapping===vi&&E.length===0)return!1;if(M=A,A!==null){const v=A.width,y=A.height;(r.width!==v||r.height!==y)&&this.setSize(v,y)}return b===!1&&w.setRenderTarget(r),h=w.toneMapping,w.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(w,A){w.toneMapping=h,m=!0;let v=r,y=o;for(let D=0;D<E.length;D++){const P=E[D];P.enabled!==!1&&(P.render(w,y,v,A),P.needsSwap!==!1&&(v=y,y=y===o?d:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,p.defines={},tt.getTransfer(g)===pt&&(p.defines.SRGB_TRANSFER="");const D=Hm[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(M),w.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),l.dispose(),p.dispose()}}const Sd=new jt,bd=new na(1,1),yd=new ud(1),wd=new id,Ed=new ad,Td=new cd,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),au=new Float32Array(4);function Ia(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=eu[a];if(s===void 0&&(s=new Float32Array(a),eu[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pr(i,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),Gt(t,n)}}function Km(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Gt(t,n)}}function jm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Gt(t,n)}}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Lr(i){return i.version===0&&(i.compareFunction=Qu,i.needsUpdate=!0),i}function ag(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Lr(bd):s=Sd,t.setTexture2D(e||s,a)}function sg(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Ed,a)}function rg(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Lr(yd):s=Td,t.setTextureCube(e||s,a)}function og(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||wd,a)}function lg(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return Qm;case 35669:case 35673:return $m;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,e){i.uniform1fv(this.addr,e)}function ug(i,e){const t=Ia(e,this.size,2);i.uniform2fv(this.addr,t)}function dg(i,e){const t=Ia(e,this.size,3);i.uniform3fv(this.addr,t)}function hg(i,e){const t=Ia(e,this.size,4);i.uniform4fv(this.addr,t)}function fg(i,e){const t=Ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pg(i,e){const t=Ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mg(i,e){const t=Ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gg(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function xg(i,e){i.uniform3iv(this.addr,e)}function _g(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function yg(i,e){i.uniform4uiv(this.addr,e)}function wg(i,e,t){const n=this.cache,a=e.length,s=Pr(t,a);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Lr(bd):r=Sd;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Eg(i,e,t){const n=this.cache,a=e.length,s=Pr(t,a);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Ed,s[r])}function Tg(i,e,t){const n=this.cache,a=e.length,s=Pr(t,a);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lr(yd):r=Td;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function Ag(i,e,t){const n=this.cache,a=e.length,s=Pr(t,a);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||wd,s[r])}function Rg(i){switch(i){case 5126:return cg;case 35664:return ug;case 35665:return dg;case 35666:return hg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Cg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}}class Pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rg(t.type)}}class Lg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function su(i,e){i.seq.push(e),i.map[e.id]=e}function Dg(i,e,t){const n=i.name,a=n.length;for(so.lastIndex=0;;){const s=so.exec(n),r=so.lastIndex;let o=s[1];const d=s[2]==="]",c=s[3];if(d&&(o=o|0),c===void 0||c==="["&&r+2===a){su(t,c===void 0?new Cg(o,i,e):new Pg(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Lg(o),su(t,p)),t=p}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),d=e.getUniformLocation(t,o.name);Dg(o,d,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],d=n[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function ru(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ng=37297;let Ug=0;function Ig(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const ou=new Ge;function Og(i){tt._getMatrix(ou,tt.workingColorSpace,i);const e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ig(i.getShaderSource(e),o)}else return s}function Fg(i,e){const t=Og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bg={[Fl]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[Hl]:"Custom"};function zg(i,e){const t=Bg[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ks=new I;function kg(){tt.getLuminanceCoefficients(Ks);const i=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Gg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Za(i){return i!==""}function cu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(i){return i.replace(Wg,Xg)}function Xg(i,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _l(t)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(qg,Yg)}function Yg(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function hu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Kg={[rr]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function jg(i){return Kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zg={[cs]:"ENVMAP_MODE_REFRACTION"};function Jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qg={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[Ah]:"ENVMAP_BLENDING_MIX",[Rh]:"ENVMAP_BLENDING_ADD"};function $g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const d=jg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Jg(t),p=$g(t),u=Hg(t),f=Gg(s),g=a.createProgram();let _,m,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Za).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Za).join(`
`),m.length>0&&(m+=`
`)):(_=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),m=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==vi?zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),r=_l(r),r=cu(r,t),r=uu(r,t),o=_l(o),o=cu(o,t),o=uu(o,t),r=du(r),o=du(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=h+_+r,E=h+m+o,b=ru(a,a.VERTEX_SHADER,M),w=ru(a,a.FRAGMENT_SHADER,E);a.attachShader(g,b),a.attachShader(g,w),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){const N=a.getProgramInfoLog(g)||"",k=a.getShaderInfoLog(b)||"",q=a.getShaderInfoLog(w)||"",F=N.trim(),K=k.trim(),Y=q.trim();let G=!0,re=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,g,b,w);else{const V=lu(a,b,"vertex"),$=lu(a,w,"fragment");ut("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+V+`
`+$)}else F!==""?We("WebGLProgram: Program Info Log:",F):(K===""||Y==="")&&(re=!1);re&&(P.diagnostics={runnable:G,programLog:F,vertexShader:{log:K,prefix:_},fragmentShader:{log:Y,prefix:m}})}a.deleteShader(b),a.deleteShader(w),v=new hr(a,g),y=Vg(a,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,Ng)),D},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ug++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}let tv=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iv(e),t.set(e,n)),n}}class iv{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}}function av(i){return i===Ii||i===xr||i===_r}function sv(i,e,t,n,a,s){const r=new sd,o=new nv,d=new Set,c=[],l=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return d.add(v),v===0?"uv":`uv${v}`}function g(v,y,D,P,N,k){const q=P.fog,F=N.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||K,Y),re=u[v.type];let V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=$!==void 0?$.length:0;let Re=0;F.morphAttributes.position!==void 0&&(Re=1),F.morphAttributes.normal!==void 0&&(Re=2),F.morphAttributes.color!==void 0&&(Re=3);let be,Z,Se,ye;if(re){const Ee=jn[re];be=Ee.vertexShader,Z=Ee.fragmentShader}else{be=v.vertexShader,Z=v.fragmentShader;const Ee=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,Ee,at),Se=Ee.id,ye=at.id}const De=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,et=N.isBatchedMesh===!0,Be=!!v.map,$e=!!v.matcap,nt=!!G,Ke=nt&&G.isPMREMTexture===!0,wt=!!v.aoMap,bt=!!v.lightMap,Ut=!!v.bumpMap&&v.wireframe===!1,mt=!!v.normalMap,Xe=!!v.displacementMap,Et=!!v.emissiveMap,Wt=!!v.metalnessMap,Tt=!!v.roughnessMap,Mt=v.anisotropy>0,H=v.clearcoat>0,Xt=v.diffuseRoughness>0,lt=v.dispersion>0,ft=v.retroreflectivity>0,Me=v.iridescence>0,gt=v.sheen>0,Ue=v.transmission>0,ze=Mt&&!!v.anisotropyMap,C=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,X=H&&!!v.clearcoatRoughnessMap,de=Xt&&!!v.diffuseRoughnessMap,se=Me&&!!v.iridescenceMap,pe=Me&&!!v.iridescenceThicknessMap,ve=gt&&!!v.sheenColorMap,te=gt&&!!v.sheenRoughnessMap,ne=!!v.specularMap,me=!!v.specularColorMap,U=!!v.specularIntensityMap,ae=Ue&&!!v.transmissionMap,ee=Ue&&!!v.thicknessMap,xe=!!v.gradientMap,ge=!!v.alphaMap,_e=v.alphaTest>0,Ie=!!v.alphaHash,qe=!!v.extensions;let fe=vi;v.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Oe=Ke?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:Z,defines:v.defines,customVertexShaderID:Se,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:et,batchingColor:et&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:$e,envMap:nt,envMapMode:nt&&G.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Oe.length-1:null,envMapSize:Ke?Oe[0].width:null,aoMap:wt,lightMap:bt,bumpMap:Ut,normalMap:mt,displacementMap:Xe,emissiveMap:Et,normalMapObjectSpace:mt&&v.normalMapType===Lh,normalMapTangentSpace:mt&&v.normalMapType===vl,packedNormalMap:mt&&v.normalMapType===vl&&av(v.normalMap.format),metalnessMap:Wt,roughnessMap:Tt,anisotropy:Mt,anisotropyMap:ze,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Xt,diffuseRoughnessMap:de,dispersion:lt,retroreflection:ft,iridescence:Me,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:gt,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:U,transmission:Ue,transmissionMap:ae,thicknessMap:ee,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Ta&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:_e,alphaHash:Ie,combine:v.combine,mapUv:Be&&f(v.map.channel),aoMapUv:wt&&f(v.aoMap.channel),lightMapUv:bt&&f(v.lightMap.channel),bumpMapUv:Ut&&f(v.bumpMap.channel),normalMapUv:mt&&f(v.normalMap.channel),displacementMapUv:Xe&&f(v.displacementMap.channel),emissiveMapUv:Et&&f(v.emissiveMap.channel),metalnessMapUv:Wt&&f(v.metalnessMap.channel),roughnessMapUv:Tt&&f(v.roughnessMap.channel),anisotropyMapUv:ze&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(v.sheenRoughnessMap.channel),specularMapUv:ne&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:ae&&f(v.transmissionMap.channel),thicknessMapUv:ee&&f(v.thicknessMap.channel),alphaMapUv:ge&&f(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(mt||Mt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Be||ge),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:k.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=d.has(1),Ye.vertexUv2s=d.has(2),Ye.vertexUv3s=d.has(3),d.clear(),Ye}function _(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)y.push(D),y.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(y,v),h(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function h(v,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function M(v){const y=u[v.type];let D;if(y){const P=jn[y];D=Tn.clone(P.uniforms)}else D=v.uniforms;return D}function E(v,y){let D=l.get(y);return D!==void 0?++D.usedTimes:(D=new ev(i,y,v,a),c.push(D),l.set(y,D)),D}function b(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),l.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:A}}function rv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,d){i.get(r)[o]=d}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pu(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,h){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:h},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=r(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=h),e++,M}function d(u,f,g,_,m,h,M){M.reversedDepth===!0&&(m=-m);const E=o(u,f,g,_,m,h);g.transmission>0?n.push(E):g.transparent===!0?a.push(E):t.push(E)}function c(u,f,g,_,m,h){const M=o(u,f,g,_,m,h);g.transmission>0?n.unshift(M):g.transparent===!0?a.unshift(M):t.unshift(M)}function l(u,f){t.length>1&&t.sort(u||ov),n.length>1&&n.sort(f||fu),a.length>1&&a.sort(f||fu)}function p(){for(let u=e,f=i.length;u<f;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:d,unshift:c,finish:p,sort:l}}function lv(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new pu,i.set(n,[r])):a>=s.length?(r=new pu,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ze};break;case"SpotLight":t={position:new I,direction:new I,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function uv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let dv=0;function hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fv(i){const e=new cv,t=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const a=new I,s=new ht,r=new ht;function o(c){let l=0,p=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,_=0,m=0,h=0,M=0,E=0,b=0,w=0,A=0,v=0,y=0,D=0,P=0;c.sort(hv);for(let k=0,q=c.length;k<q;k++){const F=c[k],K=F.color,Y=F.intensity,G=F.distance;let re=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ii?re=F.shadow.map.texture:re=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=K.r*Y,p+=K.g*Y,u+=K.b*Y;else if(F.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(F.sh.coefficients[V],Y);P++}else if(F.isSunLight){const V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,ie=t.get(F);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=re;const Re=$.getViewportCount();for(let be=0;be<Re;be++)n.sunShadowMatrix[_+be]=$.getMatrix(be),n.sunShadowCascade[_+be]=$._cascadeData[be];_+=Re,g++}n.sun[f]=V,f++}else if(F.isDirectionalLight){const V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const $=F.shadow,ie=t.get(F);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=F.shadow.matrix,w++}n.directional[m]=V,m++}else if(F.isSpotLight){const V=e.get(F);V.position.setFromMatrixPosition(F.matrixWorld),V.color.copy(K).multiplyScalar(Y),V.distance=G,V.coneCos=Math.cos(F.angle),V.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),V.decay=F.decay,n.spot[M]=V;const $=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,$.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[M]=$.matrix,F.castShadow){const ie=t.get(F);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=re,v++}M++}else if(F.isRectAreaLight){const V=e.get(F);V.color.copy(K).multiplyScalar(Y),V.halfWidth.set(F.width*.5,0,0),V.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=V,E++}else if(F.isPointLight){const V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),V.distance=F.distance,V.decay=F.decay,F.castShadow){const $=F.shadow,ie=t.get(F);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[h]=ie,n.pointShadowMap[h]=re,n.pointShadowMatrix[h]=F.shadow.matrix,A++}n.point[h]=V,h++}else if(F.isHemisphereLight){const V=e.get(F);V.skyColor.copy(F.color).multiplyScalar(Y),V.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[b]=V,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=u;const N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==h||N.spotLength!==M||N.rectAreaLength!==E||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==A||N.numSpotShadows!==v||N.numSpotMaps!==y||N.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=h,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,N.sunLength=f,N.directionalLength=m,N.pointLength=h,N.spotLength=M,N.rectAreaLength=E,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=A,N.numSpotShadows=v,N.numSpotMaps=y,N.numLightProbes=P,n.version=dv++)}function d(c,l){let p=0,u=0,f=0,g=0,_=0,m=0;const h=l.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){const b=c[M];if(b.isSunLight){const w=n.sun[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(h),p++}else if(b.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(h),u++}else if(b.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(h),g++}else if(b.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(h),r.identity(),s.copy(b.matrixWorld),s.premultiply(h),r.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(h),f++}else if(b.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(h),m++}}}return{setup:o,setupView:d,state:n}}function mu(i){const e=new fv(i),t=[],n=[],a=[];function s(p){l.camera=p,t.length=0,n.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):t.push(p)}function o(p){n.push(p)}function d(){e.setup(t),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}const l={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:d,setupLightsView:c,pushLight:r,pushShadow:o}}function pv(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new mu(i),e.set(a,[o])):s>=r.length?(o=new mu(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,vv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],xv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],gu=new ht,Ga=new I,ro=new I;function _v(i,e,t){let n=new fs;const a=new Le,s=new Le,r=new rt,o=new Pf,d=new Lf,c={},l=t.maxTextureSize,p={[ea]:$t,[$t]:ea,[_n]:_n},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let h=this.type;this.render=function(A,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===fh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(dn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=h!==this.type;q&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=A.length;F<K;F++){const Y=A[F],G=Y.shadow;if(G===void 0){We("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const re=G.getFrameExtents();a.multiply(re),s.copy(G.mapSize),(a.x>l||a.y>l)&&(a.x>l&&(s.x=Math.floor(l/re.x),a.x=s.x*re.x,G.mapSize.x=s.x),a.y>l&&(s.y=Math.floor(l/re.y),a.y=s.y*re.y,G.mapSize.y=s.y));const V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ka){if(Y.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ft(a.x,a.y,{format:Ii,type:Nt,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new na(a.x,a.y,$n),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt}else Y.isPointLight?(G.map=new Cr(a.x),G.map.depthTexture=new ud(a.x,ti)):(G.map=new Ft(a.x,a.y),G.map.depthTexture=new na(a.x,a.y,ti)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Ui,this.type===rr?(G.map.depthTexture.compareFunction=V?Ju:Zu,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);const $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,y);const ie=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let Re=0;Re<$;Re++){const be=G.getCamera(Re);if(Y.isPointLight){const Z=G.camera,Se=G.matrix,ye=Y.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Ga.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(Ga),ro.copy(Z.position),ro.add(vv[Re]),Z.up.copy(xv[Re]),Z.lookAt(ro),Z.updateMatrixWorld(),Se.makeTranslation(-Ga.x,-Ga.y,-Ga.z),gu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(gu,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(G.map),i.clear());const Z=G.getViewport(Re);r.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),k.viewport(r)}n=G.getFrustum(Re),b(v,y,be,Y,ie,this.type)}G.isPointLightShadow!==!0&&this.type===Ka&&M(G,y),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,N)};function M(A,v){const y=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ft(a.x,a.y,{format:Ii,type:Nt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,y,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,y,f,_,null)}function E(A,v,y,D){let P=null;const N=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)P=N;else if(P=y.isPointLight===!0?d:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=P.uuid,q=v.uuid;let F=c[k];F===void 0&&(F={},c[k]=F);let K=F[q];K===void 0&&(K=P.clone(),F[q]=K,v.addEventListener("dispose",w)),P=K}if(P.visible=v.visible,P.wireframe=v.wireframe,D===Ka?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:p[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const k=i.properties.get(P);k.light=y}return P}function b(A,v,y,D,P,N){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Ka)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);const F=e.update(A),K=A.material;if(Array.isArray(K)){const Y=F.groups;for(let G=0,re=Y.length;G<re;G++){const V=Y[G],$=K[V.materialIndex];if($&&$.visible){const ie=E(A,$,D,N);A.onBeforeShadow(i,A,v,y,F,ie,V),i.renderBufferDirect(y,null,F,ie,A,V),A.onAfterShadow(i,A,v,y,F,ie,V)}}}else if(K.visible){const Y=E(A,K,D,N);A.onBeforeShadow(i,A,v,y,F,Y,null),i.renderBufferDirect(y,null,F,Y,A,null),A.onAfterShadow(i,A,v,y,F,Y,null)}}const q=A.children;for(let F=0,K=q.length;F<K;F++)b(q[F],v,y,D,P,N)}function w(A){A.target.removeEventListener("dispose",w);for(const y in c){const D=c[y],P=A.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Mv(i,e){function t(){let U=!1;const ae=new rt;let ee=null;const xe=new rt(0,0,0,0);return{setMask:function(ge){ee!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){U=ge},setClear:function(ge,_e,Ie,qe,fe){fe===!0&&(ge*=qe,_e*=qe,Ie*=qe),ae.set(ge,_e,Ie,qe),xe.equals(ae)===!1&&(i.clearColor(ge,_e,Ie,qe),xe.copy(ae))},reset:function(){U=!1,ee=null,xe.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,ee=null,xe=null,ge=null;return{setReversed:function(_e){if(ae!==_e){const Ie=e.get("EXT_clip_control");_e?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ae=_e;const qe=ge;ge=null,this.setClear(qe)}},getReversed:function(){return ae},setTest:function(_e){_e?ue(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(_e){ee!==_e&&!U&&(i.depthMask(_e),ee=_e)},setFunc:function(_e){if(ae&&(_e=Gh[_e]),xe!==_e){switch(_e){case No:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=_e}},setLocked:function(_e){U=_e},setClear:function(_e){ge!==_e&&(ge=_e,ae&&(_e=1-_e),i.clearDepth(_e))},reset:function(){U=!1,ee=null,xe=null,ge=null,ae=!1}}}function a(){let U=!1,ae=null,ee=null,xe=null,ge=null,_e=null,Ie=null,qe=null,fe=null;return{setTest:function(Oe){U||(Oe?ue(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Oe){ae!==Oe&&!U&&(i.stencilMask(Oe),ae=Oe)},setFunc:function(Oe,Ye,Ee){(ee!==Oe||xe!==Ye||ge!==Ee)&&(i.stencilFunc(Oe,Ye,Ee),ee=Oe,xe=Ye,ge=Ee)},setOp:function(Oe,Ye,Ee){(_e!==Oe||Ie!==Ye||qe!==Ee)&&(i.stencilOp(Oe,Ye,Ee),_e=Oe,Ie=Ye,qe=Ee)},setLocked:function(Oe){U=Oe},setClear:function(Oe){fe!==Oe&&(i.clearStencil(Oe),fe=Oe)},reset:function(){U=!1,ae=null,ee=null,xe=null,ge=null,_e=null,Ie=null,qe=null,fe=null}}}const s=new t,r=new n,o=new a;let d={};const c=new WeakMap;let l={},p={},u={},f=new WeakMap,g=[],_=null,m=!1,h=null,M=null,E=null,b=null,w=null,A=null,v=null,y=new Ze(0,0,0),D=0,P=!1,N=null,k=null,q=null,F=null,K=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,re=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=re>=1):V.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=re>=2);let $=null,ie={};const Re=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Z=new rt().fromArray(Re),Se=new rt().fromArray(be);function ye(U,ae,ee,xe){const ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ee;Ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ae+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}const De={};De[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),r.setFunc(ls),Ut(!1),mt(_c),ue(i.CULL_FACE),wt(dn);function ue(U){l[U]!==!0&&(i.enable(U),l[U]=!0)}function Fe(U){l[U]!==!1&&(i.disable(U),l[U]=!1)}function et(U,ae){return u[U]!==ae?(i.bindFramebuffer(U,ae),u[U]=ae,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Be(U,ae){let ee=g,xe=!1;if(U){ee=f.get(ae),ee===void 0&&(ee=[],f.set(ae,ee));const ge=U.textures;if(ee.length!==ge.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ie=ge.length;_e<Ie;_e++)ee[_e]=i.COLOR_ATTACHMENT0+_e;ee.length=ge.length,xe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ee)}function $e(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const nt={[Zn]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};nt[gh]=i.MIN,nt[vh]=i.MAX;const Ke={[ja]:i.ZERO,[Po]:i.ONE,[xh]:i.SRC_COLOR,[ku]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[Do]:i.DST_COLOR,[Lo]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Eh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(U,ae,ee,xe,ge,_e,Ie,qe,fe,Oe){if(U===dn){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),U!==Ol){if(U!==h||Oe!==P){if((M!==Zn||w!==Zn)&&(i.blendEquation(i.FUNC_ADD),M=Zn,w=Zn),Oe)switch(U){case Ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",U);break}else switch(U){case Ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",U);break}E=null,b=null,A=null,v=null,y.set(0,0,0),D=0,h=U,P=Oe}return}ge=ge||ae,_e=_e||ee,Ie=Ie||xe,(ae!==M||ge!==w)&&(i.blendEquationSeparate(nt[ae],nt[ge]),M=ae,w=ge),(ee!==E||xe!==b||_e!==A||Ie!==v)&&(i.blendFuncSeparate(Ke[ee],Ke[xe],Ke[_e],Ke[Ie]),E=ee,b=xe,A=_e,v=Ie),(qe.equals(y)===!1||fe!==D)&&(i.blendColor(qe.r,qe.g,qe.b,fe),y.copy(qe),D=fe),h=U,P=!1}function bt(U,ae){U.side===_n?Fe(i.CULL_FACE):ue(i.CULL_FACE);let ee=U.side===$t;ae&&(ee=!ee),Ut(ee),U.blending===Ta&&U.transparent===!1?wt(dn):wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const xe=U.stencilWrite;o.setTest(xe),xe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function mt(U){U!==dh?(ue(i.CULL_FACE),U!==k&&(U===_c?i.cullFace(i.BACK):U===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),k=U}function Xe(U){U!==q&&(G&&i.lineWidth(U),q=U)}function Et(U,ae,ee){U?(ue(i.POLYGON_OFFSET_FILL),(F!==ae||K!==ee)&&(F=ae,K=ee,r.getReversed()&&(ae=-ae,ee=-ee),i.polygonOffset(ae,ee))):Fe(i.POLYGON_OFFSET_FILL)}function Wt(U){U?ue(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Tt(U){U===void 0&&(U=i.TEXTURE0+Y-1),$!==U&&(i.activeTexture(U),$=U)}function Mt(U,ae,ee){ee===void 0&&($===null?ee=i.TEXTURE0+Y-1:ee=$);let xe=ie[ee];xe===void 0&&(xe={type:void 0,texture:void 0},ie[ee]=xe),(xe.type!==U||xe.texture!==ae)&&($!==ee&&(i.activeTexture(ee),$=ee),i.bindTexture(U,ae||De[U]),xe.type=U,xe.texture=ae)}function H(){const U=ie[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function ft(){try{i.texSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Me(){try{i.texSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function ze(){try{i.texStorage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function de(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function se(U,ae){p[U]!==ae&&(i.pixelStorei(U,ae),p[U]=ae)}function pe(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function ve(U){Se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function te(U,ae){let ee=c.get(ae);ee===void 0&&(ee=new WeakMap,c.set(ae,ee));let xe=ee.get(U);xe===void 0&&(xe=i.getUniformBlockIndex(ae,U.name),i.uniformBlockBinding(ae,xe,xe),ee.set(U,xe))}function ne(U,ae,ee){const ge=c.get(ae).get(U);d[ge]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ee),d[ge]=ee)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},p={},$=null,ie={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,h=null,M=null,E=null,b=null,w=null,A=null,v=null,y=new Ze(0,0,0),D=0,P=!1,N=null,k=null,q=null,F=null,K=null,Z.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ue,disable:Fe,bindFramebuffer:et,drawBuffers:Be,useProgram:$e,setBlending:wt,setMaterial:bt,setFlipSided:Ut,setCullFace:mt,setLineWidth:Xe,setPolygonOffset:Et,setScissorTest:Wt,activeTexture:Tt,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:Xt,compressedTexImage3D:lt,texImage2D:S,texImage3D:X,pixelStorei:se,getParameter:de,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:ze,texStorage3D:C,texSubImage2D:ft,texSubImage3D:Me,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ue,scissor:pe,viewport:ve,reset:me}}function Sv(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,l=new WeakMap,p=new Set;let u;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(C,S){return m?new OffscreenCanvas(C,S):br("canvas")}function M(C,S,X){let de=1;const se=ze(C);if((se.width>X||se.height>X)&&(de=X/Math.max(se.width,se.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(de*se.width),ve=Math.floor(de*se.height);u===void 0&&(u=h(pe,ve));const te=S?h(pe,ve):u;return te.width=pe,te.height=ve,te.getContext("2d").drawImage(C,0,0,pe,ve),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+ve+")."),te}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function E(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,S,X,de,se,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;de&&(ve=e.get("EXT_texture_norm16"),ve||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===i.RED&&(X===i.FLOAT&&(te=i.R32F),X===i.HALF_FLOAT&&(te=i.R16F),X===i.UNSIGNED_BYTE&&(te=i.R8),X===i.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),X===i.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.R8UI),X===i.UNSIGNED_SHORT&&(te=i.R16UI),X===i.UNSIGNED_INT&&(te=i.R32UI),X===i.BYTE&&(te=i.R8I),X===i.SHORT&&(te=i.R16I),X===i.INT&&(te=i.R32I)),S===i.RG&&(X===i.FLOAT&&(te=i.RG32F),X===i.HALF_FLOAT&&(te=i.RG16F),X===i.UNSIGNED_BYTE&&(te=i.RG8),X===i.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),X===i.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RG8UI),X===i.UNSIGNED_SHORT&&(te=i.RG16UI),X===i.UNSIGNED_INT&&(te=i.RG32UI),X===i.BYTE&&(te=i.RG8I),X===i.SHORT&&(te=i.RG16I),X===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGB8UI),X===i.UNSIGNED_SHORT&&(te=i.RGB16UI),X===i.UNSIGNED_INT&&(te=i.RGB32UI),X===i.BYTE&&(te=i.RGB8I),X===i.SHORT&&(te=i.RGB16I),X===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),X===i.UNSIGNED_INT&&(te=i.RGBA32UI),X===i.BYTE&&(te=i.RGBA8I),X===i.SHORT&&(te=i.RGBA16I),X===i.INT&&(te=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),X===i.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),S===i.RGBA){const ne=pe?Sr:tt.getTransfer(se);X===i.FLOAT&&(te=i.RGBA32F),X===i.HALF_FLOAT&&(te=i.RGBA16F),X===i.UNSIGNED_BYTE&&(te=ne===pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),X===i.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(C,S){let X;return C?S===null||S===ti||S===ta?X=i.DEPTH24_STENCIL8:S===$n?X=i.DEPTH32F_STENCIL8:S===us&&(X=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ti||S===ta?X=i.DEPTH_COMPONENT24:S===$n?X=i.DEPTH_COMPONENT32F:S===us&&(X=i.DEPTH_COMPONENT16),X}function y(C,S){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dt&&C.minFilter!==Qt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function D(C){const S=new WeakRef(C);n.get(C).__ref=S,g.add(S),_.register(C,S,S)}function P(C){const S=n.get(C).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function N(C){q(C.target)}function k(C){F(C.target)}function q(C){C.removeEventListener("dispose",N),P(C),Y(C),C.isVideoTexture&&l.delete(C),C.isHTMLTexture&&p.delete(C)}function F(C){C.removeEventListener("dispose",k),P(C),re(C)}function K(){for(const C of g){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):q(S))}g.clear(),p.clear()}function Y(C){const S=n.get(C);if(S.__webglInit===void 0)return;const X=C.source,de=f.get(X);if(de){const se=de[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(C),Object.keys(de).length===0&&f.delete(X)}n.remove(C)}function G(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const X=C.source,de=f.get(X);delete de[S.__cacheKey],r.memory.textures--}function re(C){const S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&q(X),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let pe=0;pe<S.__webglFramebuffer[se].length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[se][pe]);else i.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)i.deleteFramebuffer(S.__webglFramebuffer[se]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const de=C.textures;for(let se=0,pe=de.length;se<pe;se++){const ve=n.get(de[se]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(de[se])}n.remove(C)}let V=0;function $(){V=0}function ie(){return V}function Re(C){V=C}function be(){const C=V;return C>=a.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),V+=1,C}function Z(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Se(C,S){const X=n.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const de=C.image;if(de===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(X,C,S);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function ye(C,S){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){bt(X,C,S);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function De(C,S){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){bt(X,C,S);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function ue(C,S){const X=n.get(C);if(C.version>0&&X.__version!==C.version){Ut(X,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const Fe={[Mi]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},et={[Dt]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Be={[Nh]:i.NEVER,[Qu]:i.ALWAYS,[Uh]:i.LESS,[Zu]:i.LEQUAL,[Ih]:i.EQUAL,[Ju]:i.GEQUAL,[Oh]:i.GREATER,[Fh]:i.NOTEQUAL};function $e(C,S){if(S.type===$n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qt||S.magFilter===Or||S.magFilter===Es||S.magFilter===mi||S.minFilter===Qt||S.minFilter===Or||S.minFilter===Es||S.minFilter===mi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Fe[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Fe[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Fe[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,et[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dt||S.minFilter!==Es&&S.minFilter!==mi||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",N),D(S));const de=S.source;let se=f.get(de);se===void 0&&(se={},f.set(de,se));const pe=Z(S);if(pe!==C.__cacheKey){se[pe]===void 0&&(se[pe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,X=!0),se[pe].usedTimes++;const ve=se[C.__cacheKey];ve!==void 0&&(se[C.__cacheKey].usedTimes--,ve.usedTimes===0&&G(S)),C.__cacheKey=pe,C.__webglTexture=se[pe].texture}return X}function Ke(C,S,X){return Math.floor(Math.floor(C/X)/S)}function wt(C,S,X,de){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,de,S.data);else{pe.sort((U,ae)=>U.start-ae.start);let ve=0;for(let U=1;U<pe.length;U++){const ae=pe[ve],ee=pe[U],xe=ae.start+ae.count,ge=Ke(ee.start,S.width,4),_e=Ke(ae.start,S.width,4);ee.start<=xe+1&&ge===_e&&Ke(ee.start+ee.count-1,S.width,4)===ge?ae.count=Math.max(ae.count,ee.start+ee.count-ae.start):(++ve,pe[ve]=ee)}pe.length=ve+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,ae=pe.length;U<ae;U++){const ee=pe[U],xe=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),_e=xe%S.width,Ie=Math.floor(xe/S.width),qe=ge,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ie,qe,fe,X,de,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function bt(C,S,X){let de=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=i.TEXTURE_3D);const se=nt(C,S),pe=S.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+X);const ve=n.get(pe);if(pe.version!==ve.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const fe=tt.getPrimaries(tt.workingColorSpace),Oe=S.colorSpace===pi?null:tt.getPrimaries(S.colorSpace),Ye=S.colorSpace===pi||fe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=M(S.image,!1,a.maxTextureSize);ne=Ue(S,ne);const me=s.convert(S.format,S.colorSpace),U=s.convert(S.type);let ae=A(S.internalFormat,me,U,S.normalized,S.colorSpace,S.isVideoTexture);$e(de,S);let ee;const xe=S.mipmaps,ge=S.isVideoTexture!==!0,_e=ve.__version===void 0||se===!0,Ie=pe.dataReady,qe=y(S,ne);if(S.isDepthTexture)ae=v(S.format===gi,S.type),_e&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ae,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ae,ne.width,ne.height,0,me,U,null));else if(S.isDataTexture)if(xe.length>0){ge&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,ae,xe[0].width,xe[0].height);for(let fe=0,Oe=xe.length;fe<Oe;fe++)ee=xe[fe],ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,U,ee.data):t.texImage2D(i.TEXTURE_2D,fe,ae,ee.width,ee.height,0,me,U,ee.data);S.generateMipmaps=!1}else ge?(_e&&t.texStorage2D(i.TEXTURE_2D,qe,ae,ne.width,ne.height),Ie&&wt(S,ne,me,U)):t.texImage2D(i.TEXTURE_2D,0,ae,ne.width,ne.height,0,me,U,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ge&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,ae,xe[0].width,xe[0].height,ne.depth);for(let fe=0,Oe=xe.length;fe<Oe;fe++)if(ee=xe[fe],S.format!==Bn)if(me!==null)if(ge){if(Ie)if(S.layerUpdates.size>0){const Ye=jc(ee.width,ee.height,S.format,S.type);for(const Ee of S.layerUpdates){const at=ee.data.subarray(Ee*Ye/ee.data.BYTES_PER_ELEMENT,(Ee+1)*Ye/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ee,ee.width,ee.height,1,me,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ne.depth,me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ae,ee.width,ee.height,ne.depth,0,ee.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,ne.depth,me,U,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ae,ee.width,ee.height,ne.depth,0,me,U,ee.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ge&&_e&&t.texStorage2D(i.TEXTURE_2D,qe,ae,xe[0].width,xe[0].height);for(let fe=0,Oe=xe.length;fe<Oe;fe++)ee=xe[fe],S.format!==Bn?me!==null?ge?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ae,ee.width,ee.height,0,ee.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,U,ee.data):t.texImage2D(i.TEXTURE_2D,fe,ae,ee.width,ee.height,0,me,U,ee.data)}else if(S.isDataArrayTexture)if(ge){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,ae,ne.width,ne.height,ne.depth),Ie)if(S.layerUpdates.size>0){const fe=jc(ne.width,ne.height,S.format,S.type);for(const Oe of S.layerUpdates){const Ye=ne.data.subarray(Oe*fe/ne.data.BYTES_PER_ELEMENT,(Oe+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,ne.width,ne.height,1,me,U,Ye)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,U,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,ne.width,ne.height,ne.depth,0,me,U,ne.data);else if(S.isData3DTexture)ge?(_e&&t.texStorage3D(i.TEXTURE_3D,qe,ae,ne.width,ne.height,ne.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,U,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ae,ne.width,ne.height,ne.depth,0,me,U,ne.data);else if(S.isFramebufferTexture){if(_e)if(ge)t.texStorage2D(i.TEXTURE_2D,qe,ae,ne.width,ne.height);else{let fe=ne.width,Oe=ne.height;for(let Ye=0;Ye<qe;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,ae,fe,Oe,0,me,U,null),fe>>=1,Oe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ne.parentNode!==fe){fe.appendChild(ne),p.add(S),fe.onpaint=Oe=>{const Ye=Oe.changedElements;for(const Ee of p)Ye.includes(Ee.image)&&(Ee.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{const Ye=i.RGBA,Ee=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,Ee,at,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ge&&_e){const fe=ze(xe[0]);t.texStorage2D(i.TEXTURE_2D,qe,ae,fe.width,fe.height)}for(let fe=0,Oe=xe.length;fe<Oe;fe++)ee=xe[fe],ge?Ie&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,me,U,ee):t.texImage2D(i.TEXTURE_2D,fe,ae,me,U,ee);S.generateMipmaps=!1}else if(ge){if(_e){const fe=ze(ne);t.texStorage2D(i.TEXTURE_2D,qe,ae,fe.width,fe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,U,ne)}else t.texImage2D(i.TEXTURE_2D,0,ae,me,U,ne);E(S)&&S.mipmapsAutoUpdate===!0&&b(de),ve.__version=pe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ut(C,S,X){if(S.image.length!==6)return;const de=nt(C,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);const pe=n.get(se);if(se.version!==pe.__version||de===!0){t.activeTexture(i.TEXTURE0+X);const ve=tt.getPrimaries(tt.workingColorSpace),te=S.colorSpace===pi?null:tt.getPrimaries(S.colorSpace),ne=S.colorSpace===pi||ve===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Ee=0;Ee<6;Ee++)!me&&!U?ae[Ee]=M(S.image[Ee],!0,a.maxCubemapSize):ae[Ee]=U?S.image[Ee].image:S.image[Ee],ae[Ee]=Ue(S,ae[Ee]);const ee=ae[0],xe=s.convert(S.format,S.colorSpace),ge=s.convert(S.type);let _e=A(S.internalFormat,xe,ge,S.normalized,S.colorSpace);const Ie=S.isVideoTexture!==!0,qe=pe.__version===void 0||de===!0,fe=se.dataReady;let Oe=y(S,ee);$e(i.TEXTURE_CUBE_MAP,S);let Ye;if(S.isDepthTexture){if(_e=v(S.format===gi,S.type),qe)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,_e,ee.width,ee.height,0,xe,ge,null)}else if(me){Ie&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,_e,ee.width,ee.height);for(let Ee=0;Ee<6;Ee++){Ye=ae[Ee].mipmaps;for(let at=0;at<Ye.length;at++){const Rt=Ye[at];S.format!==Bn?xe!==null?Ie?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,Rt.width,Rt.height,xe,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,_e,Rt.width,Rt.height,0,Rt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,Rt.width,Rt.height,xe,ge,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,_e,Rt.width,Rt.height,0,xe,ge,Rt.data)}}}else{if(Ye=S.mipmaps,Ie&&qe){Ye.length>0&&Oe++;const Ee=ze(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,_e,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(U){Ie?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae[Ee].width,ae[Ee].height,xe,ge,ae[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,_e,ae[Ee].width,ae[Ee].height,0,xe,ge,ae[Ee].data);for(let at=0;at<Ye.length;at++){const Zt=Ye[at].image[Ee].image;Ie?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,Zt.width,Zt.height,xe,ge,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,_e,Zt.width,Zt.height,0,xe,ge,Zt.data)}}else{Ie?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,ge,ae[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,_e,xe,ge,ae[Ee]);for(let at=0;at<Ye.length;at++){const Rt=Ye[at];Ie?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,xe,ge,Rt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,_e,xe,ge,Rt.image[Ee])}}}E(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),pe.__version=se.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function mt(C,S,X,de,se,pe){const ve=s.convert(X.format,X.colorSpace),te=s.convert(X.type),ne=A(X.internalFormat,ve,te,X.normalized,X.colorSpace),me=n.get(S),U=n.get(X);if(U.__renderTarget=S,!me.__hasExternalTextures){const ae=Math.max(1,S.width>>pe),ee=Math.max(1,S.height>>pe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,ne,ae,ee,S.depth,0,ve,te,null):t.texImage2D(se,pe,ne,ae,ee,0,ve,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,se,U.__webglTexture,0,ft(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,se,U.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(C,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const de=S.depthTexture,se=de&&de.isDepthTexture?de.type:null,pe=v(S.stencilBuffer,se),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(S),pe,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(S),pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{const de=S.textures;for(let se=0;se<de.length;se++){const pe=de[se],ve=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),ne=A(pe.internalFormat,ve,te,pe.normalized,pe.colorSpace);Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(S),ne,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(S),ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(C,S,X){const de=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(S.depthTexture);se.__renderTarget=S;const pe=de?S.depthTexture.image[0]:S.depthTexture.image;(!se.__webglTexture||pe.width!==S.width||pe.height!==S.height)&&(pe.width=S.width,pe.height=S.height,S.depthTexture.needsUpdate=!0),de?ue(S.depthTexture,0):Se(S.depthTexture,0);const ve=se.__webglTexture,te=ft(S),ne=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,me=S.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ui)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,ve,0);else if(S.depthTexture.format===gi)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(C){const S=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),de){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,de.removeEventListener("dispose",se)};de.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=de}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)Et(S.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?Et(S.__webglFramebuffer[0],C,0):Et(S.__webglFramebuffer,C,0);else if(X){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]===void 0)S.__webglDepthbuffer[de]=i.createRenderbuffer(),Xe(S.__webglDepthbuffer[de],C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xe(S.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,S,X){const de=n.get(C);S!==void 0&&mt(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Wt(C)}function Mt(C){const S=C.texture,X=n.get(C),de=n.get(S);C.addEventListener("dispose",k),D(C);const se=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=S.version,r.memory.textures++),pe){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<S.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=i.createFramebuffer()}else X.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)X.__webglFramebuffer[te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ve)for(let te=0,ne=se.length;te<ne;te++){const me=n.get(se[te]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&Me(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){const ne=se[te];X.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[te]);const me=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),ae=A(ne.internalFormat,me,U,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),ee=ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,X.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)mt(X.__webglFramebuffer[te][ne],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else mt(X.__webglFramebuffer[te],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);E(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ne=se.length;te<ne;te++){const me=se[te],U=n.get(me);let ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,U.__webglTexture),$e(ae,me),mt(X.__webglFramebuffer,C,me,i.COLOR_ATTACHMENT0+te,ae,0),E(me)&&b(ae)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),$e(te,S),S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)mt(X.__webglFramebuffer[ne],C,S,i.COLOR_ATTACHMENT0,te,ne);else mt(X.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,te,0);E(S)?b(te):S.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Wt(C)}function H(C){const S=C.textures;for(let X=0,de=S.length;X<de;X++){const se=S[X];if(E(se)&&se.mipmapsAutoUpdate===!0){const pe=w(C),ve=n.get(se).__webglTexture;t.bindTexture(pe,ve),b(pe),t.unbindTexture()}}}const Xt=[];function lt(C){if(C.samples>0){if(Me(C)===!1){const S=C.textures,X=C.width,de=C.height;let se=i.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),te=S.length>1;if(te)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<S.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const U=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,de,0,0,X,de,se,i.NEAREST),d===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const U=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&d){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ft(C){return Math.min(a.maxSamples,C.samples)}function Me(C){const S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function gt(C){const S=r.render.frame;l.get(C)!==S&&(l.set(C,S),C.update())}function Ue(C,S){const X=C.colorSpace,de=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Mr&&X!==pi&&(tt.getTransfer(X)===pt?(de!==Bn||se!==hn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",X)),S}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=$,this.getTextureUnits=ie,this.setTextureUnits=Re,this.setTexture2D=Se,this.setTexture2DArray=ye,this.setTexture3D=De,this.setTextureCube=ue,this.rebindTextures=Tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Me,this.dispose=K}function bv(i,e){function t(n,a=pi){let s;const r=tt.getTransfer(a);if(n===hn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Nt)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Bn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===ur)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===Vo||n===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Ko||n===jo||n===xr||n===Zo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xo||n===qo)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yo)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return s.COMPRESSED_R11_EAC;if(n===jo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return s.COMPRESSED_RG11_EAC;if(n===Zo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Qo||n===$o||n===el||n===tl||n===nl||n===il||n===al||n===sl||n===rl||n===ol||n===ll||n===cl||n===ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jo)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===hl||n===fl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dl)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===_r||n===gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new dd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new je({vertexShader:yv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new aa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tv extends Fi{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",d=1,c=null,l=null,p=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Ev,h={},M=t.getContextAttributes();let E=null,b=null;const w=[],A=[],v=new Le;let y=null,D=null;const P=new Pn;P.viewport=new rt;const N=new Pn;N.viewport=new rt;const k=[P,N],q=new Of;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Vr,w[Z]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Vr,w[Z]=Se),Se.getGripSpace()},this.getHand=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Vr,w[Z]=Se),Se.getHandSpace()};function Y(Z){const Se=A.indexOf(Z.inputSource);if(Se===-1)return;const ye=w[Se];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||r),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){a.removeEventListener("select",Y),a.removeEventListener("selectstart",Y),a.removeEventListener("selectend",Y),a.removeEventListener("squeeze",Y),a.removeEventListener("squeezestart",Y),a.removeEventListener("squeezeend",Y),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",re);for(let Z=0;Z<w.length;Z++){const Se=A[Z];Se!==null&&(A[Z]=null,w[Z].disconnect(Se))}F=null,K=null,m.reset();for(const Z in h)delete h[Z];if(e.setRenderTarget(E),f=null,u=null,p=null,a=null,b=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),D!==null){const Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(E=e.getRenderTarget(),a.addEventListener("select",Y),a.addEventListener("selectstart",Y),a.addEventListener("selectend",Y),a.addEventListener("squeeze",Y),a.addEventListener("squeezestart",Y),a.addEventListener("squeezeend",Y),a.addEventListener("end",G),a.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,De=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?gi:Ui,De=M.stencil?ta:ti);const Fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(Fe),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ft(u.textureWidth,u.textureHeight,{format:Bn,type:hn,depthTexture:new na(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,ye),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ft(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(d),c=null,r=await a.requestReferenceSpace(o),be.setContext(a),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Z){for(let Se=0;Se<Z.removed.length;Se++){const ye=Z.removed[Se],De=A.indexOf(ye);De>=0&&(A[De]=null,w[De].disconnect(ye))}for(let Se=0;Se<Z.added.length;Se++){const ye=Z.added[Se];let De=A.indexOf(ye);if(De===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=A.length){A.push(ye),De=Fe;break}else if(A[Fe]===null){A[Fe]=ye,De=Fe;break}if(De===-1)break}const ue=w[De];ue&&ue.connect(ye)}}function V(Z,Se){Se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let Se=Z.near,ye=Z.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),q.near=N.near=P.near=Se,q.far=N.far=P.far=ye,(F!==q.near||K!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,K=q.far),q.layers.mask=Z.layers.mask|6,P.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;const De=Z.parent,ue=q.cameras;V(q,De);for(let Fe=0;Fe<ue.length;Fe++)V(ue[Fe],De);q.projectionMatrix.copy(P.projectionMatrix),q.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,q,De)};function $(Z,Se,ye){ye===null?Z.matrix.copy(Se.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Se.projectionMatrix),Z.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return d},this.setFoveation=function(Z){d=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(Z){return h[Z]};let ie=null;function Re(Z,Se){if(l=Se.getViewerPose(c||r),g=Se,l!==null){const ye=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let De=!1;ye.length!==q.cameras.length&&(q.cameras.length=0,De=!0);for(let Be=0;Be<ye.length;Be++){const $e=ye[Be];let nt=null;if(f!==null)nt=f.getViewport($e);else{const wt=p.getViewSubImage(u,$e);nt=wt.viewport,Be===0&&(e.setRenderTargetTextures(b,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(b))}let Ke=k[Be];Ke===void 0&&(Ke=new Pn,Ke.layers.enable(Be),Ke.viewport=new rt,k[Be]=Ke),Ke.matrix.fromArray($e.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray($e.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(nt.x,nt.y,nt.width,nt.height),Be===0&&(q.matrix.copy(Ke.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),De===!0&&q.cameras.push(Ke)}const ue=a.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){p=n.getBinding();const Be=p.getDepthInformation(ye[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,a.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let Be=0;Be<ye.length;Be++){const $e=ye[Be].camera;if($e){let nt=h[$e];nt||(nt=new dd,h[$e]=nt);const Ke=p.getCameraImage($e);nt.sourceTexture=Ke}}}}for(let ye=0;ye<w.length;ye++){const De=A[ye],ue=w[ye];De!==null&&ue!==void 0&&ue.update(De,Se,c||r)}ie&&ie(Z,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}const be=new vd;be.setAnimationLoop(Re),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}}const Av=new ht,Ad=new Ge;Ad.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,hd(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function a(m,h,M,E,b){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(m,h):h.isMeshLambertMaterial?(s(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(m,h),p(m,h)):h.isMeshPhongMaterial?(s(m,h),l(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(m,h),u(m,h),h.isMeshPhysicalMaterial&&f(m,h,b)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?d(m,h,M,E):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===$t&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===$t&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const M=e.get(h),E=M.envMap,b=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ad),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function d(m,h,M,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*M,m.scale.value=E*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function p(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,M){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const M=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Cv(i,e,t,n){let a={},s={};function r(M,E){const b=E.program;n.uniformBlockBinding(M,b,a[M.id])}function o(M,E){let b=a[M.id];b===void 0&&(g(M),b=d(M),a[M.id]=b,M.addEventListener("dispose",m));const w=E.program;n.updateUBOMapping(M,w);const A=e.render.frame;s[M.id]!==A&&(c(M),s[M.id]=A)}function d(M){const E=i.createBuffer(),b=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){const E=a[M.id],b=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,v=b.length;A<v;A++){const y=b[A];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)l(y[D],A,D,w);else l(y,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,E,b,w){if(u(M,E,b,w)===!0){const A=M.__offset,v=M.value;if(Array.isArray(v)){let y=0;for(let D=0;D<v.length;D++){const P=v[D],N=_(P,!0);p(P,M.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function p(M,E,b){typeof M=="number"||typeof M=="boolean"?E[b]=M:M.isMatrix3?(E[b]=M.elements[0],E[b+1]=M.elements[1],E[b+2]=M.elements[2],E[b+3]=0,E[b+4]=M.elements[3],E[b+5]=M.elements[4],E[b+6]=M.elements[5],E[b+7]=0,E[b+8]=M.elements[6],E[b+9]=M.elements[7],E[b+10]=M.elements[8],E[b+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-b),b):M.toArray(E,b)}function u(M,E,b,w){const A=M.value,v=E+"_"+b;if(Array.isArray(A)){w[v]===void 0&&(w[v]=[]);const y=w[v];let D=!1;for(let P=0;P<A.length;P++)f(A[P],y,P)===!0&&(D=!0);return D}return f(A,w,v)}function f(M,E,b){if(E[b]===void 0)return typeof M=="number"||typeof M=="boolean"?E[b]=M:ArrayBuffer.isView(M)?E[b]=M.slice():E[b]=M.clone(),!0;{const w=E[b];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){const E=M.uniforms;let b=0;const w=16;for(let v=0,y=E.length;v<y;v++){const D=Array.isArray(E[v])?E[v]:[E[v]];for(let P=0,N=D.length;P<N;P++){const k=D[P],q=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(E[v])||Array.isArray(k.value);let K=b;for(let G=0,re=q.length;G<re;G++){const V=q[G],$=_(V,F),ie=b%w,Re=ie%$.boundary,be=ie+Re;b+=Re,be!==0&&w-be<$.storage&&(b+=w-be),G===0&&(K=b),b+=$.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((b-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}const A=b%w;return A>0&&(b+=w-A),M.__size=b,M.__cache={},this}function _(M,E){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):We("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){const E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(a[E.id]),delete a[E.id],delete s[E.id]}function h(){for(const M in a)i.deleteBuffer(a[M]);a={},s={}}return{bind:r,update:o,dispose:h}}const Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qn=null;function Lv(){return qn===null&&(qn=new xs(Pv,16,16,Ii,Nt),qn.name="DFG_LUT",qn.minFilter=Qt,qn.magFilter=Qt,qn.wrapS=Qn,qn.wrapT=Qn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}class Dv{constructor(e={}){const{canvas:t=kh(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const _=f,m=new Set([jl,Kl,Yl]),h=new Set([hn,ti,us,ta,Xl,ql]),M=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const v=[],y=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let N=!1,k=null,q=null,F=null,K=null;this._outputColorSpace=wn;let Y=0,G=0,re=null,V=-1,$=null;const ie=new rt,Re=new rt;let be=null;const Z=new Ze(0);let Se=0,ye=t.width,De=t.height,ue=1,Fe=null,et=null;const Be=new rt(0,0,ye,De),$e=new rt(0,0,ye,De);let nt=!1;const Ke=new fs,wt=new nc;let bt=!1,Ut=!1;const mt=new ht,Xe=new I,Et=new rt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Mt(){return re===null?ue:1}let H=n;function Xt(x,T){return t.getContext(x,T)}let lt,ft,Me,gt,Ue,ze,C,S,X,de,se,pe,ve,te,ne,me,U,ae,ee,xe,ge,_e,Ie;try{const x={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),H===null){const T="webgl2";if(H=Xt(T,x),H===null)throw Xt(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(x){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ut("WebGLRenderer: "+x.message),x}function qe(){lt=new Im(H),lt.init(),ge=new bv(H,lt),ft=new wm(H,lt,e,ge),Me=new Mv(H,lt),ft.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),q=H.createFramebuffer(),F=H.createFramebuffer(),K=H.createFramebuffer(),gt=new Bm(H),Ue=new rv,ze=new Sv(H,lt,Me,Ue,ft,ge,gt),C=new Um(P),S=new kf(H),_e=new bm(H,S),X=new Om(H,S,gt,_e),de=new km(H,X,S,_e,gt),ae=new zm(H,ft,ze),ne=new Em(Ue),se=new sv(P,C,lt,ft,_e,ne),pe=new Rv(P,Ue),ve=new lv,te=new pv(lt),U=new Sm(P,C,Me,de,g,d),me=new _v(P,de,ft),Ie=new Cv(H,gt,ft,Me),ee=new ym(H,lt,gt),xe=new Fm(H,lt,gt),gt.programs=se.programs,P.capabilities=ft,P.extensions=lt,P.properties=Ue,P.renderLists=ve,P.shadowMap=me,P.state=Me,P.info=gt}_!==hn&&(D=new Gm(_,t.width,t.height,o,a,s));const fe=new Tv(P,H);this.xr=fe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const x=lt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=lt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(x){x!==void 0&&(ue=x,this.setSize(ye,De,!1))},this.getSize=function(x){return x.set(ye,De)},this.setSize=function(x,T,O=!0){if(fe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=x,De=T,t.width=Math.floor(x*ue),t.height=Math.floor(T*ue),O===!0&&(t.style.width=x+"px",t.style.height=T+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,x,T)},this.getDrawingBufferSize=function(x){return x.set(ye*ue,De*ue).floor()},this.setDrawingBufferSize=function(x,T,O){ye=x,De=T,ue=O,t.width=Math.floor(x*O),t.height=Math.floor(T*O),this.setViewport(0,0,x,T)},this.setEffects=function(x){if(_===hn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let T=0;T<x.length;T++)if(x[T].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ie)},this.getViewport=function(x){return x.copy(Be)},this.setViewport=function(x,T,O,L){x.isVector4?Be.set(x.x,x.y,x.z,x.w):Be.set(x,T,O,L),Me.viewport(ie.copy(Be).multiplyScalar(Mt()).round())},this.getScissor=function(x){return x.copy($e)},this.setScissor=function(x,T,O,L){x.isVector4?$e.set(x.x,x.y,x.z,x.w):$e.set(x,T,O,L),Me.scissor(Re.copy($e).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(x){Me.setScissorTest(nt=x)},this.setOpaqueSort=function(x){Fe=x},this.setTransparentSort=function(x){et=x},this.getClearColor=function(x){return x.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(x=!0,T=!0,O=!0){let L=0;if(x){let R=!1;if(re!==null){const z=re.texture.format;R=m.has(z)}if(R){const z=re.texture.type,W=h.has(z),Q=U.getClearColor(),oe=U.getClearAlpha(),le=Q.r,Ae=Q.g,Te=Q.b;W?(M[0]=le,M[1]=Ae,M[2]=Te,M[3]=oe,H.clearBufferuiv(H.COLOR,0,M)):(E[0]=le,E[1]=Ae,E[2]=Te,E[3]=oe,H.clearBufferiv(H.COLOR,0,E))}else L|=H.COLOR_BUFFER_BIT}T&&(L|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(L|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&H.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),U.dispose(),ve.dispose(),te.dispose(),ze.dispose(),Ue.dispose(),C.dispose(),de.dispose(),X.dispose(),_e.dispose(),Ie.dispose(),se.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Si),fe.removeEventListener("sessionend",Hi),Wn.stop()};function Oe(x){x.preventDefault(),wc("WebGLRenderer: Context Lost."),N=!0}function Ye(){wc("WebGLRenderer: Context Restored."),N=!1;const x=gt.autoReset,T=me.enabled,O=me.autoUpdate,L=me.needsUpdate,R=me.type;qe(),gt.autoReset=x,me.enabled=T,me.autoUpdate=O,me.needsUpdate=L,me.type=R}function Ee(x){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function at(x){const T=x.target;T.removeEventListener("dispose",at),Rt(T)}function Rt(x){Zt(x),Ue.remove(x)}function Zt(x){const T=Ue.get(x).programs;T!==void 0&&(T.forEach(function(O){se.releaseProgram(O)}),x.isShaderMaterial&&se.releaseShaderCache(x))}this.renderBufferDirect=function(x,T,O,L,R,z){T===null&&(T=Wt);const W=R.isMesh&&R.matrixWorld.determinantAffine()<0,Q=j(x,T,O,L,R);Me.setMaterial(L,W);let oe=O.index,le=1;if(L.wireframe===!0){if(oe=X.getWireframeAttribute(O),oe===void 0)return;le=2}const Ae=O.drawRange,Te=O.attributes.position;let Ce=Ae.start*le,Ve=(Ae.start+Ae.count)*le;z!==null&&(Ce=Math.max(Ce,z.start*le),Ve=Math.min(Ve,(z.start+z.count)*le)),oe!==null?(Ce=Math.max(Ce,0),Ve=Math.min(Ve,oe.count)):Te!=null&&(Ce=Math.max(Ce,0),Ve=Math.min(Ve,Te.count));const st=Ve-Ce;if(st<0||st===1/0)return;_e.setup(R,L,Q,O,oe);let St,vt=ee;if(oe!==null&&(St=S.get(oe),vt=xe,vt.setIndex(St)),R.isMesh)L.wireframe===!0?(Me.setLineWidth(L.wireframeLinewidth*Mt()),vt.setMode(H.LINES)):vt.setMode(H.TRIANGLES);else if(R.isLine){let en=L.linewidth;en===void 0&&(en=1),Me.setLineWidth(en*Mt()),R.isLineSegments?vt.setMode(H.LINES):R.isLineLoop?vt.setMode(H.LINE_LOOP):vt.setMode(H.LINE_STRIP)}else R.isPoints?vt.setMode(H.POINTS):R.isSprite&&vt.setMode(H.TRIANGLES);if(R.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))vt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const en=R._multiDrawStarts,Ne=R._multiDrawCounts,rn=R._multiDrawCount,ct=oe?S.get(oe).bytesPerElement:1,Vi=Ue.get(L).currentProgram.getUniforms();for(let tn=0;tn<rn;tn++)Vi.setValue(H,"_gl_DrawID",tn),vt.render(en[tn]/ct,Ne[tn])}else if(R.isInstancedMesh)vt.renderInstances(Ce,st,R.count);else if(O.isInstancedBufferGeometry){const en=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ne=Math.min(O.instanceCount,en);vt.renderInstances(Ce,st,Ne)}else vt.render(Ce,st)};function ki(x,T,O,L){k!==null&&x.isNodeMaterial&&k.setObject(L,x),bt===!0&&ne.setState(x,O,!1),x.transparent===!0&&x.side===_n&&x.forceSinglePass===!1?(x.side=$t,x.needsUpdate=!0,wi(x,T,L),x.side=ea,x.needsUpdate=!0,wi(x,T,L),x.side=_n):wi(x,T,L)}this.compile=function(x,T,O=null){O===null&&(O=x),k!==null&&k.renderStart(x,T,O),A=te.get(O),A.init(T),y.push(A),O.traverseVisible(function(R){R.isLight&&R.layers.test(T.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),x!==O&&x.traverseVisible(function(R){R.isLight&&R.layers.test(T.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Ut=this.localClippingEnabled,bt=ne.init(this.clippingPlanes,Ut),bt===!0&&ne.setGlobalState(this.clippingPlanes,T),k!==null&&me.render(A.state.shadowsArray,O,T);const L=new Set;return x.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const z=R.material;if(z)if(Array.isArray(z))for(let W=0;W<z.length;W++){const Q=z[W];ki(Q,O,T,R),L.add(Q)}else ki(z,O,T,R),L.add(z)}),A=y.pop(),k!==null&&k.renderEnd(),L},this.compileAsync=function(x,T,O=null){const L=this.compile(x,T,O);return new Promise(R=>{function z(){if(L.forEach(function(W){const oe=Ue.get(W).currentProgram;(oe===void 0||oe.isReady())&&L.delete(W)}),L.size===0){R(x);return}setTimeout(z,10)}lt.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Fa=null;function Vn(x){Fa&&Fa(x)}function Si(){Wn.stop()}function Hi(){Wn.start()}const Wn=new vd;Wn.setAnimationLoop(Vn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(x){Fa=x,fe.setAnimationLoop(x),x===null?Wn.stop():Wn.start()},fe.addEventListener("sessionstart",Si),fe.addEventListener("sessionend",Hi),this.render=function(x,T){if(T!==void 0&&T.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(x,T);const O=fe.enabled===!0&&fe.isPresenting===!0,L=D!==null&&(re===null||O)&&D.begin(P,re);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(T),T=fe.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,T,re),A=te.get(x,y.length),A.init(T),A.state.textureUnits=ze.getTextureUnits(),y.push(A),mt.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?wt.setFromArrayCamera(T):Ke.setFromProjectionMatrix(mt,zn,T.reversedDepth),Ut=this.localClippingEnabled,bt=ne.init(this.clippingPlanes,Ut),w=ve.get(x,v.length),w.init(),v.push(w),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const W=P.xr.getDepthSensingMesh();W!==null&&sa(W,T,-1/0,P.sortObjects)}sa(x,T,0,P.sortObjects),w.finish(),k!==null&&k.updateLights(A.state.lightsArray),P.sortObjects===!0&&w.sort(Fe,et),Tt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Tt&&U.addToRenderList(w,x),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ne.beginShadows();const R=A.state.shadowsArray;if(me.render(R,x,T),bt===!0&&ne.endShadows(),(L&&D.hasRenderPass())===!1){const W=w.opaque,Q=w.transmissive;if(A.setupLights(),T.isArrayCamera){const oe=T.cameras;if(Q.length>0)for(let le=0,Ae=oe.length;le<Ae;le++){const Te=oe[le];Gi(W,Q,x,Te)}Tt&&U.render(x);for(let le=0,Ae=oe.length;le<Ae;le++){const Te=oe[le];gn(w,x,Te,Te.viewport)}}else Q.length>0&&Gi(W,Q,x,T),Tt&&U.render(x),gn(w,x,T)}re!==null&&G===0&&(ze.updateMultisampleRenderTarget(re),ze.updateRenderTargetMipmap(re)),L&&D.end(P),x.isScene===!0&&x.onAfterRender(P,x,T),_e.resetDefaultState(),V=-1,$=null,y.pop(),y.length>0?(A=y[y.length-1],ze.setTextureUnits(A.state.textureUnits),bt===!0&&ne.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,k!==null&&k.renderEnd()};function sa(x,T,O,L){if(x.visible===!1)return;if(x.layers.test(T.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(T);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){const W=T.isArrayCamera?wt:Ke;if(!x.frustumCulled||x.intersectsFrustum(W)){L&&Et.setFromMatrixPosition(x.matrixWorld).applyMatrix4(mt);const Q=de.update(x),oe=x.material;oe.visible&&w.push(x,Q,oe,O,Et.z,null,T)}}else if(x.isMesh||x.isLine||x.isPoints){const W=T.isArrayCamera?wt:Ke;if(!x.frustumCulled||x.intersectsFrustum(W)){const Q=de.update(x),oe=x.material;if(L&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Et.copy(x.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),Et.copy(Q.boundingSphere.center)),Et.applyMatrix4(x.matrixWorld).applyMatrix4(mt)),Array.isArray(oe)){const le=Q.groups;for(let Ae=0,Te=le.length;Ae<Te;Ae++){const Ce=le[Ae],Ve=oe[Ce.materialIndex];Ve&&Ve.visible&&w.push(x,Q,Ve,O,Et.z,Ce,T)}}else oe.visible&&w.push(x,Q,oe,O,Et.z,null,T)}}}const z=x.children;for(let W=0,Q=z.length;W<Q;W++)sa(z[W],T,O,L)}function gn(x,T,O,L){const{opaque:R,transmissive:z,transparent:W}=x;A.setupLightsView(O),bt===!0&&ne.setGlobalState(P.clippingPlanes,O),L&&Me.viewport(ie.copy(L)),R.length>0&&vn(R,T,O),z.length>0&&vn(z,T,O),W.length>0&&vn(W,T,O),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Gi(x,T,O,L){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[L.id]===void 0){const Ce=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[L.id]=new Ft(1,1,{generateMipmaps:!0,type:Ce?Nt:hn,minFilter:mi,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const z=A.state.transmissionRenderTarget[L.id],W=L.viewport||ie;z.setSize(W.z*P.transmissionResolutionScale,W.w*P.transmissionResolutionScale);const Q=P.getRenderTarget(),oe=P.getActiveCubeFace(),le=P.getActiveMipmapLevel();P.setRenderTarget(z),P.getClearColor(Z),Se=P.getClearAlpha(),Se<1&&P.setClearColor(16777215,.5),P.clear(),Tt&&U.render(O);const Ae=P.toneMapping;P.toneMapping=vi;const Te=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),A.setupLightsView(L),bt===!0&&ne.setGlobalState(P.clippingPlanes,L),vn(x,O,L),ze.updateMultisampleRenderTarget(z),ze.updateRenderTargetMipmap(z),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ve=0,st=T.length;Ve<st;Ve++){const St=T[Ve],{object:vt,geometry:en,material:Ne,group:rn}=St;if(Ne.side===_n&&vt.layers.test(L.layers)){const ct=Ne.side;Ne.side=$t,Ne.needsUpdate=!0,bi(vt,O,L,en,Ne,rn),Ne.side=ct,Ne.needsUpdate=!0,Ce=!0}}Ce===!0&&(ze.updateMultisampleRenderTarget(z),ze.updateRenderTargetMipmap(z))}P.setRenderTarget(Q,oe,le),P.setClearColor(Z,Se),Te!==void 0&&(L.viewport=Te),P.toneMapping=Ae}function vn(x,T,O){const L=T.isScene===!0?T.overrideMaterial:null;for(let R=0,z=x.length;R<z;R++){const W=x[R],{object:Q,geometry:oe,group:le}=W;let Ae=W.material;Ae.allowOverride===!0&&L!==null&&(Ae=L),Q.layers.test(O.layers)&&bi(Q,T,O,oe,Ae,le)}}function bi(x,T,O,L,R,z){k!==null&&R.isNodeMaterial&&k.setObject(x,R),x.onBeforeRender(P,T,O,L,R,z),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),R.onBeforeRender(P,T,O,L,x,z),R.transparent===!0&&R.side===_n&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,P.renderBufferDirect(O,T,L,R,x,z),R.side=ea,R.needsUpdate=!0,P.renderBufferDirect(O,T,L,R,x,z),R.side=_n):P.renderBufferDirect(O,T,L,R,x,z),x.onAfterRender(P,T,O,L,R,z)}function yi(x){let T=0;for(const O of x)O.texture!==null&&T++;return T}function wi(x,T,O){T.isScene!==!0&&(T=Wt);const L=Ue.get(x),R=A.state.lights,z=A.state.shadowsArray,W=R.state.version,Q=se.getParameters(x,R.state,z,T,O,A.state.lightProbeGridArray),oe=se.getProgramCacheKey(Q);let le=L.programs;L.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,L.fog=T.fog;const Ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;L.envMap=C.get(x.envMap||L.environment,Ae),L.envMapRotation=L.environment!==null&&x.envMap===null?T.environmentRotation:x.envMapRotation,le===void 0&&(x.addEventListener("dispose",at),le=new Map,L.programs=le,L.programVariants=new Map);let Te=le.get(oe);if(Te!==void 0){if(L.currentProgram===Te&&L.lightsStateVersion===W)return B(x,Q),Te}else Q.uniforms=se.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,O,Q),x.onBeforeCompile(Q,P),Te=se.acquireProgram(Q,oe),le.set(oe,Te),L.uniforms=Q.uniforms;const Ce=L.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ce.clippingPlanes=ne.uniform),B(x,Q),L.needsLights=ce(x),L.lightsStateVersion=W,L.needsLights&&(Ce.ambientLightColor.value=R.state.ambient,Ce.lightProbe.value=R.state.probe,Ce.sunLights.value=R.state.sun,Ce.sunLightShadows.value=R.state.sunShadow,Ce.directionalLights.value=R.state.directional,Ce.directionalLightShadows.value=R.state.directionalShadow,Ce.spotLights.value=R.state.spot,Ce.spotLightShadows.value=R.state.spotShadow,Ce.rectAreaLights.value=R.state.rectArea,Ce.ltc_1.value=R.state.rectAreaLTC1,Ce.ltc_2.value=R.state.rectAreaLTC2,Ce.pointLights.value=R.state.point,Ce.pointLightShadows.value=R.state.pointShadow,Ce.hemisphereLights.value=R.state.hemi,Ce.sunShadowMatrix.value=R.state.sunShadowMatrix,Ce.sunShadowCascade.value=R.state.sunShadowCascade,Ce.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Ce.spotLightMatrix.value=R.state.spotLightMatrix,Ce.spotLightMap.value=R.state.spotLightMap,Ce.pointShadowMatrix.value=R.state.pointShadowMatrix),L.numLightProbeGrids=yi(A.state.lightProbeGridArray),L.currentProgram=Te,L.uniformsList=null,Te}function ys(x,T,O,L,R){const z=Ue.get(x),W=z.currentProgram.id+","+L+","+R;let Q=z.programVariants.get(W);return Q===void 0?(Q=wi(x,T,O),z.programVariants.set(W,Q)):(z.currentProgram=Q,z.uniformsList=null,z.outputColorSpace=L,z.toneMapping=R),Q}function ra(x){if(x.uniformsList===null){const T=x.currentProgram.getUniforms();x.uniformsList=hr.seqWithValue(T.seq,x.uniforms)}return x.uniformsList}function B(x,T){const O=Ue.get(x);O.outputColorSpace=T.outputColorSpace,O.batching=T.batching,O.batchingColor=T.batchingColor,O.instancing=T.instancing,O.instancingColor=T.instancingColor,O.instancingMorph=T.instancingMorph,O.skinning=T.skinning,O.morphTargets=T.morphTargets,O.morphNormals=T.morphNormals,O.morphColors=T.morphColors,O.morphTargetsCount=T.morphTargetsCount,O.numClippingPlanes=T.numClippingPlanes,O.numIntersection=T.numClipIntersection,O.vertexAlphas=T.vertexAlphas,O.vertexTangents=T.vertexTangents,O.toneMapping=T.toneMapping}function j(x,T,O,L,R){T.isScene!==!0&&(T=Wt),ze.resetTextureUnits();const z=T.fog,W=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?T.environment:null,Q=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:tt.workingColorSpace,oe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,le=C.get(L.envMap||W,oe),Ae=L.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Te=!!O.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Ce=!!O.morphAttributes.position,Ve=!!O.morphAttributes.normal,st=!!O.morphAttributes.color;let St=vi;L.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=P.toneMapping);const vt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,en=vt!==void 0?vt.length:0,Ne=Ue.get(L),rn=A.state.lights;if(bt===!0&&(Ut===!0||x!==$)){const Ct=x===$&&L.id===V;ne.setState(L,x,Ct)}let ct=!1,Vi=!1;L.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==rn.state.version||R.isBatchedMesh&&Ne.batching===!1||!R.isBatchedMesh&&Ne.batching===!0||R.isBatchedMesh&&Ne.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&Ne.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&Ne.instancing===!1||!R.isInstancedMesh&&Ne.instancing===!0||R.isSkinnedMesh&&Ne.skinning===!1||!R.isSkinnedMesh&&Ne.skinning===!0||R.isInstancedMesh&&Ne.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Ne.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Ne.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Ne.instancingMorph===!1&&R.morphTexture!==null||Ne.envMap!==le||L.fog===!0&&Ne.fog!==z||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Ae||Ne.vertexTangents!==Te||Ne.morphTargets!==Ce||Ne.morphNormals!==Ve||Ne.morphColors!==st||Ne.morphTargetsCount!==en||Ne.numLightProbeGrids!==yi(A.state.lightProbeGridArray)?ct=!0:(Ne.outputColorSpace!==Q||Ne.toneMapping!==St)&&(Vi=!0):(ct=!0,Ne.__version=L.version);let tn=Ne.currentProgram;(ct===!0||Vi===!0)&&(tn=Vi===!0?ys(L,T,R,Q,St):wi(L,T,R),k&&L.isNodeMaterial&&k.onUpdateProgram(L,tn,Ne));let ws=!1,Ei=!1,Wi=!1;const it=tn.getUniforms(),Jt=Ne.uniforms;if(Me.useProgram(tn.program)&&(ws=!0,Ei=!0,Wi=!0),L.id!==V&&(V=L.id,Ei=!0),ws||$!==x){Me.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(H,"projectionMatrix",x.projectionMatrix),it.setValue(H,"viewMatrix",x.matrixWorldInverse);const qt=it.map.cameraPosition;qt!==void 0&&qt.setValue(H,Xe.setFromMatrixPosition(x.matrixWorld)),ft.logarithmicDepthBuffer&&it.setValue(H,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&it.setValue(H,"isOrthographic",x.isOrthographicCamera===!0),$!==x&&($=x,Ei=!0,Wi=!0)}if(Ne.needsLights&&(rn.state.sunShadowMap.length>0&&it.setValue(H,"sunShadowMap",rn.state.sunShadowMap,ze),rn.state.directionalShadowMap.length>0&&it.setValue(H,"directionalShadowMap",rn.state.directionalShadowMap,ze),rn.state.spotShadowMap.length>0&&it.setValue(H,"spotShadowMap",rn.state.spotShadowMap,ze),rn.state.pointShadowMap.length>0&&it.setValue(H,"pointShadowMap",rn.state.pointShadowMap,ze)),R.isSkinnedMesh){it.setOptional(H,R,"bindMatrix"),it.setOptional(H,R,"bindMatrixInverse");const Ct=R.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),it.setValue(H,"boneTexture",Ct.boneTexture,ze))}R.isBatchedMesh&&(it.setOptional(H,R,"batchingTexture"),it.setValue(H,"batchingTexture",R._matricesTexture,ze),it.setOptional(H,R,"batchingIdTexture"),it.setValue(H,"batchingIdTexture",R._indirectTexture,ze),it.setOptional(H,R,"batchingColorTexture"),R._colorsTexture!==null&&it.setValue(H,"batchingColorTexture",R._colorsTexture,ze));const Dn=O.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ae.update(R,O,tn),(Ei||Ne.receiveShadow!==R.receiveShadow)&&(Ne.receiveShadow=R.receiveShadow,it.setValue(H,"receiveShadow",R.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&T.environment!==null&&(Jt.envMapIntensity.value=T.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Lv()),Ei){if(it.setValue(H,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&J(Jt,Wi),z&&L.fog===!0&&pe.refreshFogUniforms(Jt,z),pe.refreshMaterialUniforms(Jt,L,ue,De,A.state.transmissionRenderTarget[x.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Ct=b;let qt=0;for(const ii of A.state.lightProbeGridArray)ii.texture!==null&&(Ct.textures[qt]=ii.texture,Ct.min[qt]=ii.boundingBox.min,Ct.max[qt]=ii.boundingBox.max,Ct.resolution[qt]=ii.resolution,qt++);for(const ii in Ct)Ct[ii].length=qt;Jt.probesSH.value=Ct.textures,Jt.probesMin.value=Ct.min,Jt.probesMax.value=Ct.max,Jt.probesResolution.value=Ct.resolution}hr.upload(H,ra(Ne),Jt,ze)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(hr.upload(H,ra(Ne),Jt,ze),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&it.setValue(H,"center",R.center),it.setValue(H,"modelViewMatrix",R.modelViewMatrix),it.setValue(H,"normalMatrix",R.normalMatrix),it.setValue(H,"modelMatrix",R.matrixWorld),L.uniformsGroups!==void 0){const Ct=L.uniformsGroups;for(let qt=0,ii=Ct.length;qt<ii;qt++){const xc=Ct[qt];Ie.update(xc,tn),Ie.bind(xc,tn)}}return tn}function J(x,T){x.ambientLightColor.needsUpdate=T,x.lightProbe.needsUpdate=T,x.sunLights.needsUpdate=T,x.sunLightShadows.needsUpdate=T,x.directionalLights.needsUpdate=T,x.directionalLightShadows.needsUpdate=T,x.pointLights.needsUpdate=T,x.pointLightShadows.needsUpdate=T,x.spotLights.needsUpdate=T,x.spotLightShadows.needsUpdate=T,x.rectAreaLights.needsUpdate=T,x.hemisphereLights.needsUpdate=T}function ce(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(x,T,O){const L=Ue.get(x);L.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),Ue.get(x.texture).__webglTexture=T,Ue.get(x.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:O,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,T){const O=Ue.get(x);O.__webglFramebuffer=T,O.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(x,T=0,O=0){re=x,Y=T,G=O;let L=null,R=!1,z=!1;if(x){const Q=Ue.get(x);if(Q.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,Q.__webglFramebuffer),ie.copy(x.viewport),Re.copy(x.scissor),be=x.scissorTest,Me.viewport(ie),Me.scissor(Re),Me.setScissorTest(be),V=-1;return}else if(Q.__webglFramebuffer===void 0)ze.setupRenderTarget(x);else if(Q.__hasExternalTextures)ze.rebindTextures(x,Ue.get(x.texture).__webglTexture,Ue.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ae=x.depthTexture;if(Q.__boundDepthTexture!==Ae){if(Ae!==null&&Ue.has(Ae)&&(x.width!==Ae.image.width||x.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(x)}}const oe=x.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(z=!0);const le=Ue.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(le[T])?L=le[T][O]:L=le[T],R=!0):x.samples>0&&ze.useMultisampledRTT(x)===!1?L=Ue.get(x).__webglMultisampledFramebuffer:Array.isArray(le)?L=le[O]:L=le,ie.copy(x.viewport),Re.copy(x.scissor),be=x.scissorTest}else ie.copy(Be).multiplyScalar(ue).floor(),Re.copy($e).multiplyScalar(ue).floor(),be=nt;if(O!==0&&(L=q),Me.bindFramebuffer(H.FRAMEBUFFER,L)&&Me.drawBuffers(x,L),Me.viewport(ie),Me.scissor(Re),Me.setScissorTest(be),R){const Q=Ue.get(x.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+T,Q.__webglTexture,O)}else if(z){const Q=T;for(let oe=0;oe<x.textures.length;oe++){const le=Ue.get(x.textures[oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+oe,le.__webglTexture,O,Q)}}else if(x!==null&&O!==0){const Q=Ue.get(x.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Q.__webglTexture,O)}V=-1};function he(x){const T=Ue.get(x);return(T.__readFormat!==x.format||T.__readType!==x.type)&&(T.__readFormat=x.format,T.__readType=x.type,T.__formatReadable=ft.textureFormatReadable(x.format),T.__typeReadable=ft.textureTypeReadable(x.type)),T}this.readRenderTargetPixels=function(x,T,O,L,R,z,W,Q=0){if(!(x&&x.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&W!==void 0&&(oe=oe[W],Array.isArray(oe)&&(oe=oe[0])),oe){Me.bindFramebuffer(H.FRAMEBUFFER,oe);try{const le=x.textures[Q],Ae=le.format,Te=le.type;x.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Q);const Ce=he(le);if(Ce.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=x.width-L&&O>=0&&O<=x.height-R&&H.readPixels(T,O,L,R,ge.convert(Ae),ge.convert(Te),z)}finally{const le=re!==null?Ue.get(re).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(x,T,O,L,R,z,W,Q=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&W!==void 0&&(oe=oe[W],Array.isArray(oe)&&(oe=oe[0])),oe)if(T>=0&&T<=x.width-L&&O>=0&&O<=x.height-R){Me.bindFramebuffer(H.FRAMEBUFFER,oe);const le=x.textures[Q],Ae=le.format,Te=le.type;x.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Q);const Ce=he(le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ve),H.bufferData(H.PIXEL_PACK_BUFFER,z.byteLength,H.STREAM_READ),H.readPixels(T,O,L,R,ge.convert(Ae),ge.convert(Te),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const st=re!==null?Ue.get(re).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,st);const St=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Hh(H,St,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,z),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ve),H.deleteSync(St),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,T=null,O=0){const L=Math.pow(2,-O),R=Math.floor(x.image.width*L),z=Math.floor(x.image.height*L),W=T!==null?T.x:0,Q=T!==null?T.y:0;ze.setTexture2D(x,0),H.copyTexSubImage2D(H.TEXTURE_2D,O,0,0,W,Q,R,z),Me.unbindTexture()},this.copyTextureToTexture=function(x,T,O=null,L=null,R=0,z=0){let W,Q,oe,le,Ae,Te,Ce,Ve,st;const St=x.isCompressedTexture?x.mipmaps[z]:x.image;if(O!==null)W=O.max.x-O.min.x,Q=O.max.y-O.min.y,oe=O.isBox3?O.max.z-O.min.z:1,le=O.min.x,Ae=O.min.y,Te=O.isBox3?O.min.z:0;else{const it=Math.pow(2,-R);W=Math.floor(St.width*it),Q=Math.floor(St.height*it),x.isDataArrayTexture?oe=St.depth:x.isData3DTexture?oe=Math.floor(St.depth*it):oe=1,le=0,Ae=0,Te=0}L!==null?(Ce=L.x,Ve=L.y,st=L.z):(Ce=0,Ve=0,st=0);const vt=ge.convert(T.format),en=ge.convert(T.type);let Ne;T.isData3DTexture?(ze.setTexture3D(T,0),Ne=H.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(ze.setTexture2DArray(T,0),Ne=H.TEXTURE_2D_ARRAY):(ze.setTexture2D(T,0),Ne=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,T.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,T.unpackAlignment);const rn=Me.getParameter(H.UNPACK_ROW_LENGTH),ct=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),Vi=Me.getParameter(H.UNPACK_SKIP_PIXELS),tn=Me.getParameter(H.UNPACK_SKIP_ROWS),ws=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,St.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,le),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Ae),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Te);const Ei=x.isDataArrayTexture||x.isData3DTexture,Wi=T.isDataArrayTexture||T.isData3DTexture;if(x.isDepthTexture){const it=Ue.get(x),Jt=Ue.get(T),Dn=Ue.get(it.__renderTarget),Ct=Ue.get(Jt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let qt=0;qt<oe;qt++)Ei&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(x).__webglTexture,R,Te+qt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,z,st+qt)),H.blitFramebuffer(le,Ae,le+W,Ae+Q,Ce,Ve,Ce+W,Ve+Q,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(R!==0||x.isRenderTargetTexture||Ue.has(x)){const it=Ue.get(x),Jt=Ue.get(T);Me.bindFramebuffer(H.READ_FRAMEBUFFER,F),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,K);for(let Dn=0;Dn<oe;Dn++)Ei?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.__webglTexture,R,Te+Dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,it.__webglTexture,R),Wi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.__webglTexture,z,st+Dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Jt.__webglTexture,z),R!==0?H.blitFramebuffer(le,Ae,le+W,Ae+Q,Ce,Ve,Ce+W,Ve+Q,H.COLOR_BUFFER_BIT,H.NEAREST):Wi?H.copyTexSubImage3D(Ne,z,Ce,Ve,st+Dn,le,Ae,W,Q):H.copyTexSubImage2D(Ne,z,Ce,Ve,le,Ae,W,Q);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Wi?x.isDataTexture||x.isData3DTexture?H.texSubImage3D(Ne,z,Ce,Ve,st,W,Q,oe,vt,en,St.data):T.isCompressedArrayTexture?H.compressedTexSubImage3D(Ne,z,Ce,Ve,st,W,Q,oe,vt,St.data):H.texSubImage3D(Ne,z,Ce,Ve,st,W,Q,oe,vt,en,St):x.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,z,Ce,Ve,W,Q,vt,en,St.data):x.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,z,Ce,Ve,St.width,St.height,vt,St.data):H.texSubImage2D(H.TEXTURE_2D,z,Ce,Ve,W,Q,vt,en,St);Me.pixelStorei(H.UNPACK_ROW_LENGTH,rn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ct),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Vi),Me.pixelStorei(H.UNPACK_SKIP_ROWS,tn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ws),z===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&H.generateMipmap(Ne),Me.unbindTexture()},this.initRenderTarget=function(x){Ue.get(x).__webglFramebuffer===void 0&&ze.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ze.setTextureCube(x,0):x.isData3DTexture?ze.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ze.setTexture2DArray(x,0):ze.setTexture2D(x,0),Me.unbindTexture()},this.resetState=function(){Y=0,G=0,re=null,Me.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const vu={type:"change"},ac={type:"start"},Rd={type:"end"},js=new ec,xu=new fi,Nv=Math.cos(70*Pt.DEG2RAD),Bt=new I,xn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oo=1e-6;class Uv extends Bf{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ea.ROTATE,MIDDLE:Ea.DOLLY,RIGHT:Ea.PAN},this.touches={ONE:ya.ROTATE,TWO:ya.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new ni,this._lastTargetPosition=new I,this._quat=new ni().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kc,this._sphericalDelta=new Kc,this._scale=1,this._panOffset=new I,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new I,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Iv.bind(this),this._onPointerUp=Fv.bind(this),this._onContextMenu=Wv.bind(this),this._onMouseWheel=kv.bind(this),this._onKeyDown=Hv.bind(this),this._onTouchStart=Gv.bind(this),this._onTouchMove=Vv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=zv.bind(this),this._interceptControlDown=Xv.bind(this),this._interceptControlUp=qv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vu),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),a<-Math.PI?a+=xn:a>Math.PI&&(a-=xn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Bt.length();r=this._clampDistance(o*this._scale);const d=o-r;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),s=!!d}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=d!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(js.origin.copy(this.object.position),js.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(js.direction))<Nv?this.object.lookAt(this.target):(xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),js.intersectPlane(xu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oo||this._lastTargetPosition.distanceToSquared(this.target)>oo?(this.dispatchEvent(vu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Bt.copy(a).sub(this.target);let s=Bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=e-n.left,s=t-n.top,r=n.width,o=n.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(n,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Iv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rd),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ea.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case Ea.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case Ea.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(ac)}function zv(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rd))}function Hv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ya.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case ya.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case ya.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case ya.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(ac)}function Vv(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function Wv(i){this.enabled!==!1&&i.preventDefault()}function Xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lo({count:i=12e3,radius:e=5e3,rand:t=Math.random,real:n=[],follow:a=1,sizeScale:s=1}={}){i+=n.length;const r=new Float32Array(i*3),o=new Float32Array(i*3),d=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),p=new Ze;for(let m=0;m<i;m++){c[m]=t()*100,l[m]=.25+t()*.2;const h=n[m-(i-n.length)];if(h){r.set([h.dir[0]*e,h.dir[1]*e,h.dir[2]*e],m*3),o.set(h.col,m*3),d[m]=2.2+Math.max(0,2.5-h.mag)*1.2,l[m]=.5;continue}const M=t()*2-1,E=t()*Math.PI*2,b=Math.sqrt(1-M*M);r.set([b*Math.cos(E)*e,M*e,b*Math.sin(E)*e],m*3);const w=t();w<.15?p.setHSL(.6,.6,.85):w<.8?p.setHSL(.12,.15,.95):p.setHSL(.04,.6,.75),o.set([p.r,p.g,p.b],m*3),d[m]=(.6+Math.pow(t(),6)*3.4)*s}const u=new Vt;u.setAttribute("position",new kt(r,3)),u.setAttribute("color",new kt(o,3)),u.setAttribute("size",new kt(d,1)),u.setAttribute("phase",new kt(c,1)),u.setAttribute("amp",new kt(l,1));const f=new je({transparent:!0,depthWrite:!1,blending:Ln,uniforms:{pixelRatio:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0}},vertexShader:`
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
    `}),g=new _s(u,f);g.frustumCulled=!1,g.renderOrder=-1;const _=new I;return{object:g,update(m,h=0){if(f.uniforms.uTime.value=h,g.position.copy(m.position),a<1){_.copy(m.position).multiplyScalar(1-a);const M=e*.1,E=_.length();E>M&&_.multiplyScalar(M/E),g.position.sub(_)}}}}const Dr=(i,e)=>{const t=i*15*Math.PI/180,n=e*Math.PI/180;return[Math.cos(n)*Math.cos(t),Math.sin(n),Math.cos(n)*Math.sin(t)]},Yv=Dr(12.857,27.128),Kv=Dr(17.761,-28.936),Ml=[["sirius",6.752,-16.716,-1.46,0],["canopus",6.399,-52.696,-.74,.15],["rigil kentaurus",14.66,-60.834,-.27,.71],["arcturus",14.261,19.182,-.05,1.23],["vega",18.616,38.784,.03,0],["capella",5.278,45.998,.08,.8],["rigel",5.242,-8.202,.13,-.03],["procyon",7.655,5.225,.34,.42],["achernar",1.629,-57.237,.46,-.16],["betelgeuse",5.919,7.407,.5,1.85],["hadar",14.064,-60.373,.61,-.23],["altair",19.846,8.868,.76,.22],["acrux",12.443,-63.099,.76,-.24],["aldebaran",4.599,16.509,.85,1.54],["antares",16.49,-26.432,.96,1.83],["spica",13.42,-11.161,.97,-.23],["pollux",7.755,28.026,1.14,1],["fomalhaut",22.961,-29.622,1.16,.09],["deneb",20.69,45.28,1.25,.09],["mimosa",12.795,-59.689,1.25,-.23],["regulus",10.14,11.967,1.35,-.11],["adhara",6.977,-28.972,1.5,-.21],["castor",7.577,31.888,1.58,.03],["gacrux",12.519,-57.113,1.59,1.6],["shaula",17.56,-37.104,1.62,-.22],["bellatrix",5.419,6.35,1.64,-.22],["elnath",5.438,28.608,1.65,-.13],["miaplacidus",9.22,-69.717,1.67,0],["alnilam",5.604,-1.202,1.69,-.18],["alnair",22.137,-46.961,1.74,-.13],["alnitak",5.679,-1.943,1.77,-.2],["alioth",12.9,55.96,1.77,-.02],["dubhe",11.062,61.751,1.79,1.06],["mirfak",3.405,49.861,1.79,.48],["wezen",7.14,-26.393,1.84,.67],["kaus australis",18.403,-34.385,1.85,-.03],["avior",8.375,-59.51,1.86,1.2],["alkaid",13.792,49.313,1.86,-.19],["sargas",17.622,-42.998,1.87,.4],["menkalinan",5.992,44.948,1.9,.08],["atria",16.811,-69.028,1.92,1.4],["alhena",6.629,16.399,1.93,0],["peacock",20.427,-56.735,1.94,-.2],["alsephina",8.745,-54.709,1.96,.04],["mirzam",6.378,-17.956,1.98,-.24],["alphard",9.46,-8.659,1.98,1.44],["polaris",2.53,89.264,1.98,.6],["hamal",2.12,23.462,2,1.15],["algieba",10.333,19.842,2.01,1.15],["diphda",.726,-17.987,2.04,1.02],["nunki",18.921,-26.297,2.05,-.2],["menkent",14.111,-36.37,2.06,1],["mirach",1.162,35.621,2.06,1.58],["alpheratz",.139,29.091,2.06,-.11],["saiph",5.796,-9.67,2.06,-.17],["rasalhague",17.582,12.56,2.07,.15],["kochab",14.845,74.156,2.08,1.47],["algol",3.136,40.956,2.12,-.05],["denebola",11.818,14.572,2.14,.09],["tiaki",22.711,-46.885,2.1,1.6],["suhail",9.133,-43.433,2.21,1.66],["mintaka",5.533,-.299,2.23,-.22],["mizar",13.399,54.925,2.23,.02],["schedar",.675,56.537,2.23,1.17],["eltanin",17.943,51.489,2.23,1.52],["sadr",20.37,40.257,2.23,.67],["alphecca",15.578,26.715,2.23,.03],["naos",8.06,-40.003,2.25,-.27],["dschubba",16.005,-22.622,2.29,-.12],["almach",2.065,42.33,2.26,1.37],["caph",.153,59.15,2.27,.38],["merak",11.031,56.382,2.37,0],["enif",21.736,9.875,2.39,1.52],["scheat",23.063,28.083,2.42,1.67],["markab",23.079,15.205,2.49,-.04],["phecda",11.897,53.695,2.44,0],["navi",.945,60.717,2.47,-.15],["kaus media",18.35,-29.828,2.7,1.38],["alcyone",3.791,24.105,2.87,-.09],["megrez",12.257,57.033,3.31,.08],["alcor",13.42,54.988,3.99,.17],["albireo",19.512,27.96,3.18,1.13],["ruchbah",1.43,60.235,2.68,.13],["pherkad",15.346,71.834,3.05,.05]].map(([i,e,t,n,a])=>({name:i,dir:Dr(e,t),mag:n,bv:a})),_u=[["large magellanic cloud",5.39,-69.75,4.5,[.85,.9,1],.5],["small magellanic cloud",.877,-72.8,2,[.85,.9,1],.4],["andromeda galaxy",.712,41.27,1.6,[1,.92,.8],.3]].map(([i,e,t,n,a,s])=>({name:i,dir:Dr(e,t),radius:n*Math.PI/180,rgb:a,k:s}));function jv(i){const e=Math.max(-.3,Math.min(1.9,i)),t=(a,s,r)=>a.map((o,d)=>o+(s[d]-o)*r),n=[[-.3,[.6,.72,1]],[0,[.78,.86,1]],[.4,[1,.97,.92]],[.8,[1,.88,.66]],[1.3,[1,.72,.44]],[1.9,[1,.52,.3]]];for(let a=1;a<n.length;a++)if(e<=n[a][0])return t(n[a-1][1],n[a][1],(e-n[a-1][0])/(n[a][0]-n[a-1][0]));return n[n.length-1][1]}Ml.length;function Cd(){const i=[],e=[];for(const a of Ml)i.push(...a.dir,a.mag),e.push(...jv(a.bv));const t=[],n=[];for(const a of _u)t.push(...a.dir,a.radius),n.push(...a.rgb.map(s=>s*a.k));return{starDir:i,starCol:e,blobDir:t,blobCol:n,nStars:Ml.length,nBlobs:_u.length}}const Zv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Jv=`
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
`,Qv={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:[.25,.9,.35],bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55]};function $v(i,{size:e=2048,sky:t=Qv}={}){const n=t.seed,a=t.real?Cd():null,s=(u,f,g)=>Array.from({length:f},(_,m)=>g(u,m)),r=(u,f)=>new rt(u[f*4]??0,u[f*4+1]??0,u[f*4+2]??0,u[f*4+3]??9),o=(u,f)=>new I(u[f*3]??0,u[f*3+1]??0,u[f*3+2]??0),d=u=>new I(...u),c=new Cr(e,{type:Nt,generateMipmaps:!0,minFilter:mi}),l=new je({side:$t,depthWrite:!1,uniforms:{uSeed:{value:new I(n*13.37,n*7.13,n*3.91)},uSize:{value:e},uC0:{value:d(t.palette[0])},uC1:{value:d(t.palette[1])},uC2:{value:d(t.palette[2])},uC3:{value:d(t.palette[3])},uAxis:{value:d(t.axis)},uHaze:{value:d(t.haze)},uCore:{value:d(t.core)},uReal:{value:a?1:0},uCoreDir:{value:d(Kv)},uStarDir:{value:s(a?.starDir??[],88,r)},uStarCol:{value:s(a?.starCol??[],88,o)},uBlobDir:{value:s(a?.blobDir??[],4,r)},uBlobCol:{value:s(a?.blobCol??[],4,o)},uNStars:{value:a?.nStars??0},uNBlobs:{value:a?.nBlobs??0},uStrength:{value:t.strength},uCover:{value:t.cover},uStarDens:{value:t.starDensity},uBandW:{value:t.bandWidth}},vertexShader:Zv,fragmentShader:Jv}),p=new $l;return p.add(new yt(new Gn(1,64,32),l)),new yr(.1,10,c).update(i,p),l.dispose(),p.children[0].geometry.dispose(),c.texture.userData.target=c,c.texture}const Pd=[{name:"sun",d:0,ra:0,dec:0,cls:"G",spec:"G2V"},{name:"proxima centauri",d:4.24,ra:14.495,dec:-62.68,cls:"M",spec:"M5.5V"},{name:"alpha centauri",d:4.37,ra:14.66,dec:-60.83,cls:"G",comp:"K",spec:"G2V + K1V"},{name:"barnard's star",d:5.96,ra:17.96,dec:4.69,cls:"M",spec:"M4V"},{name:"wolf 359",d:7.9,ra:10.94,dec:7.01,cls:"M",spec:"M6V"},{name:"lalande 21185",d:8.3,ra:11.05,dec:35.97,cls:"M",spec:"M2V"},{name:"sirius",d:8.6,ra:6.75,dec:-16.72,cls:"A",comp:"WD",spec:"A1V + white dwarf"},{name:"luyten 726-8",d:8.7,ra:1.65,dec:-17.95,cls:"M",comp:"M",spec:"M5.5V + M6V"},{name:"ross 154",d:9.7,ra:18.83,dec:-23.84,cls:"M",spec:"M3.5V"},{name:"ross 248",d:10.3,ra:23.71,dec:44.18,cls:"M",spec:"M5.5V"},{name:"epsilon eridani",d:10.5,ra:3.55,dec:-9.46,cls:"K",spec:"K2V"},{name:"lacaille 9352",d:10.7,ra:23.09,dec:-35.85,cls:"M",spec:"M0.5V"},{name:"ross 128",d:11,ra:11.79,dec:.8,cls:"M",spec:"M4V"},{name:"61 cygni",d:11.4,ra:21.11,dec:38.75,cls:"K",comp:"K",spec:"K5V + K7V"},{name:"procyon",d:11.5,ra:7.655,dec:5.22,cls:"F",comp:"WD",spec:"F5IV + white dwarf"},{name:"groombridge 34",d:11.6,ra:.29,dec:44.02,cls:"M",comp:"M",spec:"M1V + M3V"},{name:"epsilon indi",d:11.9,ra:22.05,dec:-56.79,cls:"K",spec:"K5V"},{name:"tau ceti",d:11.9,ra:1.735,dec:-15.94,cls:"G",spec:"G8V"},{name:"van maanen's star",d:14.1,ra:.82,dec:5.39,cls:"WD",spec:"white dwarf"},{name:"teegarden's star",d:12.5,ra:2.88,dec:16.88,cls:"M",spec:"M7V"},{name:"kapteyn's star",d:12.8,ra:5.19,dec:-45.02,cls:"M",spec:"M1V"},{name:"wolf 1061",d:14,ra:16.5,dec:-12.66,cls:"M",spec:"M3V"},{name:"altair",d:16.7,ra:19.846,dec:8.87,cls:"A",squash:.8,spec:"A7V, rapid rotator"},{name:"vega",d:25,ra:18.615,dec:38.78,cls:"A",squash:.84,spec:"A0V, rapid rotator"},{name:"fomalhaut",d:25,ra:22.96,dec:-29.62,cls:"A",spec:"A3V"},{name:"trappist-1",d:40,ra:23.1,dec:-5.04,cls:"M",spec:"M8V"},{name:"pollux",d:34,ra:7.755,dec:28.03,cls:"RG",spec:"K0 giant"},{name:"arcturus",d:36.7,ra:14.26,dec:19.18,cls:"RG",spec:"K1.5 giant"},{name:"capella",d:42.9,ra:5.278,dec:46,cls:"RG",comp:"G",spec:"G giants"},{name:"aldebaran",d:65,ra:4.6,dec:16.51,cls:"RG",spec:"K5 giant"},{name:"regulus",d:79,ra:10.14,dec:11.97,cls:"B",comp:"K",squash:.8,spec:"B8IV, rapid rotator"},{name:"spica",d:250,ra:13.42,dec:-11.16,cls:"B",comp:"B",spec:"B1 + B2"},{name:"antares",d:550,ra:16.49,dec:-26.43,cls:"RSG",comp:"B",spec:"M1 supergiant + B2.5V"},{name:"betelgeuse",d:548,ra:5.92,dec:7.41,cls:"RSG",spec:"M1 supergiant"},{name:"rigel",d:860,ra:5.24,dec:-8.2,cls:"BSG",comp:"B",spec:"B8 supergiant"},{name:"hind's crimson star",d:1500,ra:4.99,dec:-14.8,cls:"C",spec:"carbon star"},{name:"deneb",d:2600,ra:20.69,dec:45.28,cls:"BSG",spec:"A2 supergiant"},{name:"luyten's star",d:12.4,ra:7.45,dec:5.23,cls:"M",spec:"M3.5V"},{name:"yz ceti",d:12.1,ra:1.2,dec:-16.99,cls:"M",spec:"M4.5V"},{name:"gliese 1061",d:12,ra:3.59,dec:-44.5,cls:"M",spec:"M5.5V"},{name:"struve 2398",d:11.5,ra:18.7,dec:59.6,cls:"M",comp:"M",spec:"M3V + M3.5V"},{name:"ax microscopii",d:12.9,ra:21.28,dec:-38.9,cls:"M",spec:"M0V"},{name:"kruger 60",d:13.1,ra:22.46,dec:57.7,cls:"M",comp:"M",spec:"M3V + M4V"},{name:"ross 614",d:13.4,ra:6.62,dec:-2.8,cls:"M",comp:"M",spec:"M4.5V + M5.5V"},{name:"gliese 1",d:14.2,ra:.08,dec:-37.4,cls:"M",spec:"M1.5V"},{name:"wolf 424",d:14.3,ra:12.55,dec:9,cls:"M",comp:"M",spec:"M5.5V + M7V"},{name:"gliese 687",d:14.8,ra:17.58,dec:68.34,cls:"M",spec:"M3V"},{name:"gliese 674",d:14.8,ra:17.5,dec:-46.9,cls:"M",spec:"M3V"},{name:"gliese 876",d:15.3,ra:22.8,dec:-14.26,cls:"M",spec:"M4V, multi-planet system"},{name:"groombridge 1618",d:15.9,ra:10.18,dec:49.45,cls:"K",spec:"K7V"},{name:"gliese 832",d:16.1,ra:21.55,dec:-49,cls:"M",spec:"M1.5V"},{name:"40 eridani",d:16.3,ra:4.25,dec:-7.65,cls:"K",comp:"WD",spec:"K1V + white dwarf + M"},{name:"70 ophiuchi",d:16.6,ra:18.08,dec:2.5,cls:"K",comp:"K",spec:"K0V + K5V"},{name:"eta cassiopeiae",d:19.4,ra:.82,dec:57.8,cls:"G",comp:"M",spec:"G0V + K7V"},{name:"delta pavonis",d:19.9,ra:20.13,dec:-66.18,cls:"G",spec:"G8IV"},{name:"gliese 581",d:20.4,ra:15.32,dec:-7.72,cls:"M",spec:"M3V, super-earth system"},{name:"gliese 667",d:23.6,ra:17.31,dec:-34.99,cls:"K",comp:"K",spec:"K3V + K5V + M"},{name:"beta hydri",d:24.3,ra:.43,dec:-77.25,cls:"G",spec:"G2IV"},{name:"gliese 436",d:31,ra:11.7,dec:26.7,cls:"M",spec:"M2.5V"},{name:"55 cancri",d:41,ra:8.87,dec:28.33,cls:"G",spec:"G8V, five planets"},{name:"hd 40307",d:42,ra:5.89,dec:-60,cls:"K",spec:"K2.5V"},{name:"upsilon andromedae",d:44,ra:1.62,dec:41.4,cls:"F",comp:"M",spec:"F8V + M4.5V"},{name:"lhs 1140",d:49,ra:.75,dec:-15.27,cls:"M",spec:"M4.5V"},{name:"51 pegasi",d:50.5,ra:22.95,dec:20.77,cls:"G",spec:"G2IV, first exoplanet host"},{name:"castor",d:51,ra:7.58,dec:31.89,cls:"A",comp:"A",spec:"A1V + A2V (+ more)"},{name:"gacrux",d:88,ra:12.52,dec:-57.11,cls:"RG",spec:"M3.5 giant"},{name:"algol",d:90,ra:3.14,dec:40.96,cls:"B",comp:"K",spec:"B8V + K0IV eclipsing pair"},{name:"achernar",d:139,ra:1.63,dec:-57.24,cls:"B",squash:.72,spec:"B6V, flattest star known"},{name:"hd 209458",d:150,ra:22.05,dec:18.88,cls:"G",spec:"G0V, transiting hot jupiter"},{name:"bellatrix",d:250,ra:5.42,dec:6.35,cls:"B",spec:"B2III"},{name:"mira",d:300,ra:2.32,dec:-2.98,cls:"RG",comp:"WD",spec:"M7 variable giant + companion"},{name:"acrux",d:320,ra:12.44,dec:-63.1,cls:"B",comp:"B",spec:"B0.5 + B1 pair"},{name:"alcyone",d:440,ra:3.79,dec:24.1,cls:"B",spec:"B7III, brightest Pleiad"},{name:"kepler-186",d:580,ra:19.83,dec:43.95,cls:"M",spec:"M1V, five planets"},{name:"kepler-452",d:1400,ra:19.74,dec:44.28,cls:"G",spec:"G2V, earth cousin"},{name:"tabby's star",d:1470,ra:20.1,dec:44.46,cls:"F",spec:"F3V, the dimming star"},{name:"alnilam",d:2e3,ra:5.6,dec:-1.2,cls:"BSG",spec:"B0 supergiant"},{name:"mu cephei",d:2e3,ra:21.73,dec:58.78,cls:"RSG",spec:"M2 supergiant, the garnet star"},{name:"vy canis majoris",d:3e3,ra:7.38,dec:-25.77,cls:"RSG",spec:"M3 hypergiant"},{name:"eta carinae",d:7500,ra:10.75,dec:-59.68,cls:"BSG",comp:"B",spec:"luminous blue variable pair"},{name:"gliese 1002",d:15.8,ra:.1,dec:-7.54,cls:"M",spec:"M5.5V"},{name:"sigma draconis",d:18.8,ra:19.54,dec:69.66,cls:"K",spec:"K0V"},{name:"zeta tucanae",d:28,ra:.34,dec:-64.87,cls:"F",spec:"F9.5V"},{name:"beta canum venaticorum",d:27.5,ra:12.56,dec:41.36,cls:"G",spec:"G0V"},{name:"delta eridani",d:29.5,ra:3.72,dec:-9.76,cls:"K",spec:"K0IV"},{name:"beta comae berenices",d:29.8,ra:13.2,dec:27.88,cls:"F",spec:"F9.5V"},{name:"mu herculis",d:27,ra:17.77,dec:27.72,cls:"G",comp:"M",spec:"G5IV + M3.5V"},{name:"61 virginis",d:28,ra:13.31,dec:-18.31,cls:"G",spec:"G5V, three planets"},{name:"wolf 1069",d:31,ra:20.45,dec:58.55,cls:"M",spec:"M5V, temperate planet"},{name:"gliese 357",d:31,ra:9.6,dec:-21.66,cls:"M",spec:"M2.5V"},{name:"alpha mensae",d:33,ra:6.17,dec:-74.75,cls:"G",spec:"G7V"},{name:"l 98-59",d:35,ra:8.31,dec:-68.31,cls:"M",spec:"M3V, small worlds"},{name:"denebola",d:36,ra:11.82,dec:14.57,cls:"A",spec:"A3V"},{name:"zeta reticuli",d:39,ra:3.3,dec:-62.5,cls:"G",comp:"G",spec:"G2V + G1V wide pair"},{name:"gliese 12",d:40,ra:.25,dec:13.2,cls:"M",spec:"M4V, earth-sized planet"},{name:"hd 69830",d:41,ra:8.18,dec:-12.63,cls:"K",spec:"K0V, three neptunes"},{name:"gamma cephei",d:45,ra:23.66,dec:77.63,cls:"K",comp:"M",spec:"K1 subgiant + M4"},{name:"47 ursae majoris",d:46,ra:10.99,dec:40.43,cls:"G",spec:"G1V, long-period giants"},{name:"gj 1214",d:48,ra:17.25,dec:4.96,cls:"M",spec:"M4.5V, water world candidate"},{name:"mu arae",d:50,ra:17.74,dec:-51.83,cls:"G",spec:"G3IV, four planets"},{name:"tau bootis",d:51,ra:13.79,dec:17.46,cls:"F",comp:"M",spec:"F7V + M2V"},{name:"rho coronae borealis",d:57,ra:16.03,dec:33.3,cls:"G",spec:"G0V"},{name:"14 herculis",d:59,ra:16.17,dec:43.82,cls:"K",spec:"K0V, cold giants"},{name:"beta pictoris",d:63,ra:5.79,dec:-51.07,cls:"A",spec:"A6V, debris disk and giant planets"},{name:"hd 189733",d:64,ra:20,dec:22.71,cls:"K",spec:"K1.5V, blue hot jupiter"},{name:"mizar",d:83,ra:13.4,dec:54.93,cls:"A",comp:"A",spec:"A2V + A2V (+ more)"},{name:"toi-700",d:101,ra:6.47,dec:-65.58,cls:"M",spec:"M2V, habitable-zone earth"},{name:"hat-p-11",d:123,ra:19.84,dec:48.08,cls:"K",spec:"K4V, hot neptune"},{name:"k2-18",d:124,ra:11.52,dec:7.59,cls:"M",spec:"M2.5V, sub-neptune with water"},{name:"hd 10180",d:127,ra:1.64,dec:-60.5,cls:"G",spec:"G1V, many planets"},{name:"hr 8799",d:129,ra:23.12,dec:21.13,cls:"A",spec:"A5V, four imaged giants"},{name:"algieba",d:130,ra:10.33,dec:19.84,cls:"RG",comp:"RG",spec:"K giant pair"},{name:"alphard",d:177,ra:9.46,dec:-8.66,cls:"RG",spec:"K3 giant, the solitary one"},{name:"kepler-16",d:245,ra:19.28,dec:51.76,cls:"K",comp:"M",spec:"K + M, circumbinary planet"},{name:"canopus",d:310,ra:6.4,dec:-52.7,cls:"F",squash:.9,spec:"F0 bright giant"},{name:"hadar",d:390,ra:14.06,dec:-60.37,cls:"B",comp:"B",spec:"B1 giant pair"},{name:"albireo",d:430,ra:19.51,dec:27.96,cls:"RG",comp:"B",spec:"orange K giant + blue B pair"},{name:"polaris",d:433,ra:2.53,dec:89.26,cls:"F",comp:"F",spec:"F7 supergiant, the pole star"},{name:"saiph",d:650,ra:5.8,dec:-9.67,cls:"BSG",spec:"B0.5 supergiant"},{name:"shaula",d:570,ra:17.56,dec:-37.1,cls:"B",comp:"B",spec:"B2 + B, the scorpion sting"},{name:"mintaka",d:1200,ra:5.53,dec:-.3,cls:"BSG",comp:"B",spec:"O9 giant pair, orion belt"},{name:"alnitak",d:1260,ra:5.68,dec:-1.94,cls:"BSG",comp:"B",spec:"O9.5 supergiant, orion belt"},{name:"kepler-62",d:1200,ra:18.85,dec:45.35,cls:"K",spec:"K2V, five planets"},{name:"kepler-442",d:1200,ra:19,dec:39.28,cls:"K",spec:"K, rocky habitable-zone world"},{name:"wasp-12",d:1400,ra:6.51,dec:29.67,cls:"G",spec:"G0V, tidally doomed hot jupiter"},{name:"sadr",d:1800,ra:20.37,dec:40.26,cls:"BSG",spec:"F8 supergiant, the swan's heart"},{name:"kepler-22",d:640,ra:19.28,dec:47.88,cls:"G",spec:"G5V, first habitable-zone find"}],ex=i=>Pd[i]||null;function tx(i){const e=i.ra*15*Math.PI/180,t=i.dec*Math.PI/180;return[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e)]}const nx=i=>tx(i).map(e=>e*i.d),on=(i,e,t)=>({file:`lib/terrain_${i}.jpg`,kinds:e,gen:{type:"terrain",...t}}),Ld=[on("continents_a",["earth"],{style:"continents",seed:11}),on("continents_b",["earth"],{style:"continents",seed:29,scale:1.25}),on("archipelago",["earth"],{style:"continents",seed:47,scale:2.3,rough:.6}),on("pangaea",["earth"],{style:"continents",seed:63,scale:.75,super:1}),on("highlands",["desert","rocky"],{style:"highlands",seed:5}),on("canyons",["desert"],{style:"highlands",seed:83,canyons:1.6,scale:.8}),on("dunes",["desert"],{style:"dunes",seed:17}),on("basins",["rocky","desert"],{style:"craters",seed:23}),on("cratered",["rocky","ice"],{style:"craters",seed:71,density:1.5,basins:.4}),on("lineae",["ice","rocky"],{style:"cracked",seed:31}),on("floes",["ice"],{style:"cracked",seed:97,scale:.6,chaos:1.4}),on("glacial",["ice"],{style:"glacial",seed:41}),on("volcanic",["lava"],{style:"volcanic",seed:13}),on("plates",["lava","desert"],{style:"plates",seed:59}),on("rifts",["lava"],{style:"volcanic",seed:79,scale:.7,rivers:1.5})],ci=(i,e,t=[])=>({file:`lib/giant_${i}.jpg`,tags:t,gen:{type:"giant",...e}}),Dd=[ci("jovian",{seed:3,bands:9,turb:1,vortices:9,great:1},["gas"]),ci("zoned",{seed:19,bands:14,turb:.7,vortices:14,great:0},["gas"]),ci("stormy",{seed:37,bands:6,turb:1.8,vortices:22,great:1},["gas"]),ci("saturnian",{seed:53,bands:8,turb:.35,vortices:4,great:0,soft:1},["gas","ice"]),ci("calm",{seed:67,bands:4,turb:.3,vortices:3,great:0,soft:1.6},["ice"]),ci("squalls",{seed:89,bands:5,turb:.9,vortices:7,great:1,soft:1.2},["ice","gas"]),ci("pinstripe",{seed:101,bands:20,turb:.45,vortices:10,great:0},["gas"]),ci("tempest",{seed:113,bands:7,turb:1.4,vortices:12,great:1,soft:.5},["gas"]),ci("mild",{seed:127,bands:6,turb:.5,vortices:5,great:0,soft:1.9},["ice"])],co=(i,e)=>({file:`lib/deck_${i}.jpg`,gen:{type:"deck",...e}}),Nd=[co("chevron",{seed:7,sweep:1}),co("veiled",{seed:43,sweep:.4,soft:1.5}),co("swirled",{seed:61,sweep:1.6,cells:1})],Va=(i,e,t)=>({file:`lib/star_${i}.jpg`,classes:e,gen:{type:"star",...t}}),Sl=[Va("quiet",["G","F","K"],{seed:2,cells:64,spots:5,spotSize:.035,belt:[.08,.45]}),Va("active",["G","K","M"],{seed:14,cells:58,spots:16,spotSize:.05,belt:[.1,.55]}),Va("spotted",["M","K"],{seed:26,cells:46,spots:9,spotSize:.13,belt:[.2,1.3]}),Va("giant",["RG","RSG","C"],{seed:38,cells:7,spots:4,spotSize:.3,belt:[0,1.4],soft:1}),Va("smooth",["A","B","BSG","WD"],{seed:50,cells:80,spots:0,spotSize:0,belt:[0,1],soft:.6})],ji=(i,e,t=[])=>({file:`lib/rings_${i}.png`,tags:t,gen:{type:"rings",...e}}),Ud=[ji("saturn",{style:"saturn"},["sol"]),ji("uranus",{style:"uranus"},["sol"]),ji("broad",{style:"random",seed:4,gaps:3,dense:1}),ji("gapped",{style:"random",seed:16,gaps:9,dense:.8}),ji("dusty",{style:"random",seed:28,gaps:2,dense:.35}),ji("ringlets",{style:"random",seed:40,gaps:16,dense:.6,narrow:1}),ji("twin",{style:"random",seed:52,gaps:1,dense:.9,split:1})],ix=[...Ld,...Dd,...Nd,...Sl,...Ud],Id=10275,Od=.9,zt=i=>Id*Math.pow(i,Od),ax=i=>Math.pow(i/Id,1/Od),sx=333e3,sc=307e5,rc=4.78,Fd=1.9,Bd=1.47,zd=1.8;function Ot(i,e,t,n,a={}){let s=7;for(const o of i)s=(s*31+o.charCodeAt(0))%997;const r=a.g??.3+s%17/100;return{name:i,kind:"rocky",radius:e,dist:t,period:n,tint:[1,1,1],...a,uniforms:{uOff:[s%29,(s>>2)%23,(s>>1)%19],uHiA:[r*.7,r*.66,r*.62],uHiB:[r*1.4,r*1.32,r*1.25],uMare:2,uCrat:1.4}}}const fr=[{name:"mercury",kind:"rocky",radius:2.9,mass:.055,orbit:zt(.387),tilt:.03,spin:.15,incl:.12,maps:{tMap:"sol/mercury_color_2k.jpg"},uniforms:{uOff:[11,3,27],uTint:[1,.95,.88],uGain:1.25,uHiA:[.27,.255,.245],uHiB:[.56,.53,.5],uLoA:[.2,.19,.185],uMare:.64,uCrat:1.35}},{name:"venus",kind:"venus",radius:7.1,mass:.815,orbit:zt(.723),tilt:3.09,spin:-.05,incl:.06},{name:"earth",kind:"earth",radius:7.5,mass:1,orbit:zt(1),tilt:.41,spin:.6,incl:0,maps:{tMap:"sol/earth_color_2k.jpg",tAux:"sol/earth_water_2k.jpg",tLights:"sol/earth_lights_2k.png",tHgt:"sol/earth_height_2k.jpg"},uniforms:{uHgtAmp:2.2},moons:[{name:"moon",kind:"rocky",radius:2,dist:22,distR:13,period:12,incl:.09,plane:"ecl",tint:[1.06,1.03,1],maps:{tMap:"sol/moon_color_2k.jpg",tHgt:"sol/moon_height_1k.jpg"},uniforms:{uOff:[4,19,8],uHiA:[.36,.35,.34],uHiB:[.72,.7,.67],uLoA:[.15,.15,.155],uMare:.47,uCrat:1.1}}]},{name:"mars",kind:"desert",radius:4,mass:.107,orbit:zt(1.524),tilt:.44,spin:.58,incl:.03,maps:{tMap:"sol/mars_color_2k.jpg",tHgt:"sol/mars_height_2k.jpg"},uniforms:{uGain:1.35,uHgtAmp:.05,uA:[.72,.38,.2],uB:[.45,.2,.1],uC:[.88,.72,.6],uAtmo:[.8,.5,.3],uCap:1,uDunes:.8},moons:[{name:"phobos",kind:"rocky",radius:.7,dist:9,period:3,tint:[1,1,1],uniforms:{uOff:[2,5,9],uHiA:[.2,.17,.15],uHiB:[.36,.3,.26],uMare:2,uCrat:1.8}},{name:"deimos",kind:"rocky",radius:.5,dist:14,period:8,tint:[1,1,1],uniforms:{uOff:[8,1,3],uHiA:[.24,.2,.17],uHiB:[.42,.35,.3],uMare:2,uCrat:.7}}]},{name:"ceres",kind:"rocky",radius:1.3,mass:16e-5,orbit:zt(2.77),tilt:.07,spin:.5,incl:.18,maps:{tMap:"sol/ceres_color_1k.jpg"},uniforms:{uGain:.75,uOff:[6,14,2],uHiA:[.17,.165,.16],uHiB:[.33,.32,.31],uMare:2,uCrat:1.3}},{name:"jupiter",kind:"giant",radius:45,mass:317.8,orbit:zt(5.203),tilt:.05,spin:1.1,incl:.023,maps:{tMap:"sol/jupiter_color_2k.jpg"},uniforms:{uGain:1.1,uA:[.88,.8,.66],uB:[.58,.36,.22],uC:[.96,.92,.85],uFreq:10,uSpot:1,uWarp:.9,uAtmo:[.6,.45,.3]},moons:[Ot("amalthea",.7,32,3.5),{name:"io",kind:"rocky",radius:2.1,dist:42,period:6,tint:[1,1,1],maps:{tMap:"sol/io_color_1k.jpg"},uniforms:{uGain:1.15,uOff:[13,7,21],uHiA:[.8,.68,.22],uHiB:[.98,.92,.55],uMare:2,uCrat:0,uVolc:1}},{name:"europa",kind:"rocky",radius:1.8,dist:54,period:12,tint:[1,1,1],maps:{tMap:"sol/europa_color_1k.jpg"},uniforms:{uTint:[1,.96,.88],uGain:1.1,uOff:[17,2,6],uHiA:[.74,.7,.64],uHiB:[.95,.93,.9],uMare:2,uCrat:.08,uCrack:1,uCrackC:[.5,.3,.2]}},{name:"ganymede",kind:"rocky",radius:3,dist:70,period:24,tint:[1,1,1],maps:{tMap:"sol/ganymede_color_1k.jpg"},uniforms:{uGain:1.25,uOff:[5,25,12],uHiA:[.42,.4,.37],uHiB:[.7,.67,.62],uLoA:[.2,.17,.15],uMare:.55,uCrat:.9,uCrack:.4,uCrackC:[.75,.72,.68]}},{name:"callisto",kind:"rocky",radius:2.8,dist:92,period:56,tint:[1,1,1],maps:{tMap:"sol/callisto_color_1k.jpg"},uniforms:{uTint:[1,.93,.84],uGain:2.4,uOff:[22,9,15],uHiA:[.17,.15,.135],uHiB:[.34,.31,.28],uMare:2,uCrat:1.9}},Ot("himalia",.9,118,100,{incl:.47,plane:"ecl"}),Ot("elara",.6,128,112,{incl:.5,plane:"ecl"}),Ot("ananke",.5,150,-150,{incl:.52,plane:"ecl",g:.25}),Ot("pasiphae",.6,162,-170,{incl:.58,plane:"ecl",g:.27})]},{name:"saturn",kind:"giant",radius:38,mass:95.2,orbit:zt(9.537),tilt:.47,spin:.9,incl:.04,rings:[1.236,2.27],ringTex:"lib/rings_saturn.png",maps:{tMap:"sol/saturn_color_2k.jpg"},uniforms:{uA:[.9,.82,.62],uB:[.74,.64,.45],uC:[.96,.92,.8],uFreq:7,uWarp:.35,uSpot:0,uAtmo:[.8,.7,.45]},moons:[Ot("mimas",.9,51,6,{g:.5,maps:{tMap:"sol/mimas_color_1k.jpg"}}),{name:"enceladus",kind:"rocky",radius:1.1,dist:58,period:8,tint:[1,1,1],maps:{tMap:"sol/enceladus_color_1k.jpg"},uniforms:{uGain:1.15,uOff:[3,11,30],uHiA:[.88,.9,.93],uHiB:[1,1,1],uMare:2,uCrat:.2,uCrack:.7,uCrackC:[.45,.6,.75]}},Ot("tethys",1.4,65,11,{g:.55,maps:{tMap:"sol/tethys_color_1k.jpg"}}),Ot("dione",1.4,71,14,{g:.5,maps:{tMap:"sol/dione_color_1k.jpg"}}),{name:"rhea",kind:"rocky",radius:1.8,dist:78,period:18,tint:[1,1,1],maps:{tMap:"sol/rhea_color_1k.jpg"},uniforms:{uOff:[9,16,4],uHiA:[.46,.46,.46],uHiB:[.76,.76,.75],uMare:2,uCrat:1.25}},{name:"titan",kind:"venus",radius:3.4,dist:100,period:34,tint:[.95,.6,.28]},Ot("hyperion",.8,112,42,{g:.35}),Ot("iapetus",1.8,135,70,{g:.3,incl:.28,plane:"ecl",maps:{tMap:"sol/iapetus_color_1k.jpg"}}),Ot("phoebe",.8,165,-110,{g:.18,incl:.3,plane:"ecl"})]},{name:"uranus",kind:"giant",radius:20.5,mass:14.5,orbit:zt(19.19),ice:!0,tilt:1.71,spin:-.7,incl:.013,rings:[1.604,2.034],ringTex:"lib/rings_uranus.png",ringCol:[[.62,.64,.68],[.42,.42,.44]],uniforms:{uA:[.66,.88,.91],uB:[.52,.8,.86],uC:[.8,.94,.96],uFreq:2,uSpot:0,uWarp:.15,uAtmo:[.4,.8,.9]},moons:[{name:"miranda",kind:"rocky",radius:1,dist:30,period:7,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.52,.52,.54],uHiB:[.82,.82,.84],uMare:2,uCrat:1}},{name:"ariel",kind:"rocky",radius:1.4,dist:38,period:11,tint:[1,1,1],uniforms:{uOff:[15,7,3],uHiA:[.55,.55,.56],uHiB:[.86,.86,.86],uMare:2,uCrat:1}},{name:"umbriel",kind:"rocky",radius:1.4,dist:47,period:16,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.2,.2,.21],uHiB:[.38,.38,.4],uMare:2,uCrat:1}},{name:"titania",kind:"rocky",radius:1.8,dist:58,period:24,tint:[1,1,1],uniforms:{uOff:[21,7,3],uHiA:[.4,.37,.35],uHiB:[.68,.63,.6],uMare:2,uCrat:1}},Ot("caliban",.5,84,-48,{incl:.5,plane:"ecl",g:.25}),Ot("sycorax",.7,96,-60,{incl:.55,plane:"ecl",g:.3}),{name:"oberon",kind:"rocky",radius:1.7,dist:70,period:32,tint:[1,1,1],uniforms:{uOff:[18,7,3],uHiA:[.34,.3,.28],uHiB:[.6,.53,.5],uMare:2,uCrat:1}}]},{name:"neptune",kind:"giant",radius:20,mass:17.1,orbit:zt(30.07),tilt:.49,spin:.8,incl:.03,maps:{tMap:"sol/neptune_color_1k.jpg"},uniforms:{uA:[.2,.34,.8],uB:[.08,.14,.5],uC:[.55,.7,1],uFreq:5,uSpot:0,uWarp:.9,uAtmo:[.25,.45,1]},moons:[Ot("larissa",.5,24,3),Ot("proteus",1.1,32,5),{name:"triton",kind:"rocky",radius:2.2,dist:44,period:-14,incl:.5,tint:[1,1,1],maps:{tMap:"sol/triton_color_1k.jpg"},uniforms:{uGain:1.1,uTint:[1,.93,.9],uOff:[19,13,7],uHiA:[.72,.67,.64],uHiB:[.95,.88,.85],uLoA:[.3,.24,.22],uMare:.6,uCrat:.15,uCrack:.4,uCrackC:[.35,.28,.25]}},Ot("nereid",.7,82,90,{incl:.5,plane:"ecl"})]},{name:"pluto",kind:"ice",radius:1.9,mass:.0022,orbit:zt(39.5),tilt:2.1,spin:-.1,incl:.3,maps:{tMap:"sol/pluto_color_2k.jpg"},uniforms:{uGain:1.15,uA:[.82,.7,.58],uB:[.4,.24,.17],uC:[.94,.88,.8],uAtmo:[.55,.65,.9],uHeart:1},moons:[Ot("styx",.3,9.5,6.5),{name:"charon",kind:"rocky",radius:1,dist:7,period:5,tint:[1,1,1],maps:{tMap:"sol/charon_color_1k.jpg"},uniforms:{uOff:[14,4,20],uHiA:[.36,.34,.33],uHiB:[.6,.57,.55],uMare:2,uCrat:.6}},Ot("nix",.35,11,8),Ot("kerberos",.3,12.6,10),Ot("hydra",.4,14.5,12)]}];{const i={jupiter:24,saturn:20,uranus:14,neptune:13.5};for(const e of fr)for(const t of e.moons||[])t.dist=e.radius*(t.distR??Math.pow(t.dist/(i[e.name]??e.radius),zd))}const rx={seed:1,palette:[[.12,.1,.55],[0,.6,.7],[.9,.12,.55],[1,.55,.12]],strength:.55,cover:.42,starDensity:1,axis:Yv,bandWidth:7,haze:[.45,.5,.85],core:[1,.78,.55],real:!0},ox={name:"sun",class:"G",radius:172,extent:172,temperature:5772,lum:1,ramp:[[.32,.07,.01],[.8,.34,.05],[1,.7,.24],[1.15,.93,.6]],corona:[[1,.45,.1],[1,.85,.55]],prom:[[1.6,.25,.05],[2.2,.9,.4]],arc:[[1.7,.45,.08],[2.6,1.5,.7]],light:16767400,spotCut:.55};function Di(i){let e=i*2654435761+2654435769>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Er=i=>Math.min(1,Math.max(0,i)),we=(i,e,t)=>i+(e-i)*t,Wa=(i,e,t)=>{i=(i%1+1)%1;const n=Math.floor(i*6),a=i*6-n,s=t*(1-e),r=t*(1-a*e),o=t*(1-(1-a)*e);return[[t,o,s],[r,t,s],[s,t,o],[s,r,t],[o,s,t],[t,s,r]][n%6]};function lx(i){const e=i/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),a=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307,s=[t,n,a].map(c=>Er(c/255)),r=.3*s[0]+.59*s[1]+.11*s[2],o=s.map(c=>Er(r+(c-r)*1.5)),d=Math.max(...o);return o.map(c=>c/d)}const ui=(i,e,t=1)=>i.map(n=>Math.pow(n,e)*t),Mu=["ka","ve","ly","ra","to","mi","zan","dor","el","si","ar","un","qua","thi","nor","vex","ul","ae","ro","sha","ne","ox","ia","bel","tri","gar","on","ys"];function cx(i){const e=new Set;return()=>{for(;;){const t=2+(i()<.4?1:0);let n="";for(let a=0;a<t;a++)n+=Mu[Math.floor(i()*Mu.length)];if(!e.has(n)&&n.length>=4)return e.add(n),n}}}function ux(i){const e=i(),t=i()<.5?1:-1,n=we(.6,.95,i()),a=[Wa(e,n,.55),Wa(e+t*we(.1,.22,i()),n,.72),Wa(e+t*we(.35,.55,i()),n,.92),Wa(e+t*we(.55,.8,i())+.5,.9,1)],s=[i()*2-1,i()*1.6-.2,i()*2-1],r=i()<.6;return{seed:Math.floor(i()*1e3)+2,palette:a,strength:we(.4,.8,i()),cover:we(.34,.52,i()),starDensity:we(.5,1.8,i()),axis:s,bandWidth:we(4,10,i()),haze:Wa(e+.05,.35,.85),core:r?[1,.78,.55]:[.65,.8,1]}}const ns=[{c:"M",type:"red dwarf",w:20,T:[2800,3800],R:[22,28],L:[.08,.35],spot:.5},{c:"K",type:"orange dwarf",w:18,T:[4200,5e3],R:[30,35],L:[.3,.7],spot:.52},{c:"G",type:"yellow dwarf",w:18,T:[5500,6e3],R:[35,40],L:[.8,1.3],spot:.55},{c:"F",type:"yellow-white star",w:10,T:[6300,7200],R:[40,46],L:[2,4],spot:.6},{c:"A",type:"white star",w:6,T:[7800,9800],R:[44,52],L:[6,14],spot:.9,squash:.35,con:.8},{c:"B",type:"blue star",w:6,T:[11e3,18e3],R:[50,62],L:[15,40],spot:.9,squash:.4,con:.8},{c:"RG",type:"red giant",w:7,T:[3600,4700],R:[95,150],L:[8,25],spot:.7,gran:.3,con:1.15,arcs:4},{c:"RSG",type:"red supergiant",w:2,T:[3300,3900],R:[230,320],L:[30,70],spot:.8,gran:.16,con:1.2,arcs:3},{c:"BSG",type:"blue supergiant",w:2,T:[14e3,26e3],R:[120,180],L:[40,80],spot:1.2,gran:.5,con:.7,arcs:3},{c:"C",type:"carbon star",w:3,T:[2700,3300],R:[85,125],L:[6,14],spot:.65,gran:.35,con:1.3,arcs:4,tint:[1,.45,.5]},{c:"WD",type:"white dwarf",w:5,T:[9e3,3e4],R:[9,13],L:[.03,.08],spot:1.2,gran:2.2,con:.5,arcs:0}],dx=()=>ns.filter(i=>["M","K","G","F","WD"].includes(i.c)),Su=i=>ns.find(e=>e.c===i);function bl(i,e,t,n={}){if(!t){let u=i()*ns.reduce((f,g)=>f+g.w,0);t=ns[0];for(const f of ns)if((u-=f.w)<0){t=f;break}}const a=we(t.T[0],t.T[1],i()),s=lx(a).map((u,f)=>u*(t.tint?t.tint[f]:1)),r=Er((a-6500)/3e3),o=we(1,.8,Er((a-5900)/2600)),d=s.map((u,f)=>we(u,[.42,.62,1][f],r*.55)),c=[ui(d,4,.34*o),ui(d,2.4,.78*o),ui(d,1,1*o),d.map(u=>we(u,1,.45)*1.22*o)],l=Math.sqrt(o),p=we(t.R[0],t.R[1],i())*(t.c==="WD"?1:rc);return{name:e,class:t.c,type:t.type,radius:p,extent:p,temperature:a,lum:we(t.L[0],t.L[1],i()),ramp:c,corona:[ui(s,3,l),ui(s,1,l)],prom:[ui(s,5,1.6*l),ui(s,2,2.2*l)],arc:[ui(s,4,1.7*l),ui(s,1.5,2.6*l)],light:16777215,spotCut:t.spot,gran:t.gran??1,con:t.con??1,arcs:t.arcs??7,squash:n.squash??(t.squash&&i()<t.squash?we(.78,.9,i()):1)}}function hx(i,e,t,n){const a=n||kn(i,dx().map(d=>[d.w,d])),s=bl(i,t(),a);s.radius=Math.min(s.radius,e.radius*.95);const r=(e.radius+s.radius)*we(3.6,5.6,i()),o=we(.25,.5,i());e.companion=s,e.binary={sep:r,offP:r*o,offC:r*(1-o),omega:1.2*Math.sqrt(153e3/Math.pow(r/rc,3)),phase:i()*Math.PI*2},e.extent=Math.max(e.binary.offP+e.radius,e.binary.offC+s.radius),e.lum+=s.lum}const fx=[[1,1,1],[1.35,.8,.6],[1.2,1.1,.8],[.7,.68,.7],[1.1,.95,.9],[.8,.9,1.1],[.45,.45,.5],[1.5,.7,.5],[.8,1.15,.85],[1.1,.85,1.3],[1.6,1.4,.8],[.6,.75,1.3]],px=[[1,1,1],[.85,1,.9],[1.1,.8,.7],[.9,.9,1.15],[1.15,1,.6],[.7,1.25,.6],[1.35,.55,.5],[.65,.9,1.35],[1.2,.7,1.2],[.8,.75,.7]],bu=[[[.86,.74,.58],[.52,.32,.2],[.96,.92,.84],[.6,.45,.3]],[[.88,.8,.58],[.7,.6,.4],[.96,.92,.78],[.8,.7,.45]],[[.6,.8,.92],[.25,.45,.75],[.85,.95,1],[.35,.6,1]],[[.4,.75,.7],[.12,.4,.45],[.75,.95,.88],[.3,.9,.8]],[[.82,.45,.3],[.42,.16,.12],[.95,.75,.55],[.9,.4,.2]],[[.7,.55,.85],[.3,.2,.5],[.92,.85,.98],[.6,.4,.9]],[[.8,.18,.2],[.35,.05,.1],[.95,.55,.45],[1,.25,.25]],[[.95,.7,.75],[.65,.35,.45],[1,.92,.92],[1,.6,.7]],[[.45,.45,.48],[.12,.12,.15],[.75,.75,.78],[.5,.5,.6]],[[.92,.85,.35],[.6,.48,.12],[1,.97,.7],[1,.9,.35]],[[.2,.32,.75],[.05,.1,.35],[.55,.7,1],[.2,.4,1]],[[.45,.7,.3],[.18,.35,.12],[.8,.92,.55],[.5,.9,.3]],[[.95,.55,.15],[.55,.22,.05],[1,.85,.5],[1,.5,.1]]],mx=[[[.72,.38,.2],[.45,.2,.1],[.85,.6,.4],[.8,.5,.3]],[[.85,.7,.4],[.6,.45,.25],[.95,.85,.6],[.9,.75,.5]],[[.55,.35,.5],[.3,.18,.3],[.75,.55,.7],[.7,.45,.7]],[[.9,.88,.82],[.6,.55,.5],[1,.97,.9],[.9,.9,.8]],[[.5,.55,.3],[.3,.35,.2],[.7,.72,.45],[.7,.8,.4]],[[.4,.18,.12],[.18,.07,.05],[.6,.3,.2],[.6,.25,.15]],[[.35,.5,.6],[.18,.28,.38],[.6,.75,.85],[.4,.6,.8]],[[.95,.6,.3],[.7,.3,.1],[1,.85,.55],[1,.6,.3]]],gx=[[[.85,.92,1],[.45,.3,.25],[.95,.97,1],[.6,.8,1]],[[.6,.85,.9],[.2,.35,.45],[.85,.97,1],[.4,.9,1]],[[.95,.8,.85],[.55,.3,.35],[1,.92,.95],[1,.7,.8]],[[.95,.92,.75],[.5,.4,.2],[1,.98,.88],[1,.9,.5]],[[.7,.72,.78],[.3,.3,.35],[.92,.93,.97],[.6,.65,.8]],[[.7,.6,.85],[.28,.2,.45],[.9,.85,1],[.6,.5,1]]],vx=[[[.12,.09,.08],[1,.25,.05],[1,.8,.3],[1,.3,.1]],[[.08,.08,.12],[.1,.4,1],[.6,.9,1],[.3,.5,1]],[[.14,.12,.06],[.8,.9,.1],[1,1,.6],[.9,1,.3]],[[.12,.06,.1],[.9,.1,.5],[1,.6,.85],[1,.3,.7]],[[.1,.12,.1],[.15,.9,.35],[.7,1,.75],[.3,1,.5]]],yl={temperate:{w:40,oa:[.01,.05,.2],ob:[.04,.2,.45],ga:[.1,.28,.07],gb:[.45,.38,.2],mt:[.45,.42,.4],at:[.25,.5,1],sea:[.45,.56],ice:[.78,.86],lights:1},ocean:{w:15,oa:[0,.06,.25],ob:[.05,.3,.55],ga:[.12,.35,.12],gb:[.55,.5,.3],mt:[.5,.48,.45],at:[.3,.55,1],sea:[.64,.7],ice:[.82,.9],lights:0},jungle:{w:15,oa:[.02,.1,.18],ob:[.05,.35,.38],ga:[.35,.08,.4],gb:[.65,.2,.35],mt:[.4,.3,.42],at:[.5,.35,.9],sea:[.44,.54],ice:[.8,.9],lights:0},arid:{w:10,oa:[.04,.1,.18],ob:[.1,.3,.4],ga:[.5,.38,.18],gb:[.78,.58,.32],mt:[.55,.4,.3],at:[.55,.6,.9],sea:[.34,.4],ice:[.9,.97],lights:1},tundra:{w:10,oa:[.02,.08,.2],ob:[.08,.25,.42],ga:[.25,.3,.22],gb:[.55,.55,.5],mt:[.55,.55,.58],at:[.45,.6,1],sea:[.46,.54],ice:[.38,.52],lights:1},rustsea:{w:10,oa:[.22,.05,.03],ob:[.5,.14,.07],ga:[.2,.26,.08],gb:[.5,.42,.15],mt:[.42,.3,.25],at:[.9,.5,.3],sea:[.46,.56],ice:[.85,.93],lights:0}};function kn(i,e){let t=i()*e.reduce((n,a)=>n+a[0],0);for(const[n,a]of e)if((t-=n)<0)return a;return e[e.length-1][1]}const kd=i=>[i()*60,i()*60,i()*60],Jn=(i,e,t=.08)=>i.map(n=>Math.max(0,n*(1+(e()*2-1)*t))),Nr=(i,e,t=.1)=>i.map(n=>Jn(n,e,t)),On=(i,e)=>e[Math.floor(i()*e.length)];function yu(i,e){const t=yl[e];return{uOff:kd(i),uSea:we(t.sea[0],t.sea[1],i()),uCloudCut:we(.44,e==="arid"?.68:.58,i()),uOceanA:Jn(t.oa,i),uOceanB:Jn(t.ob,i),uGrassA:Jn(t.ga,i),uGrassB:Jn(t.gb,i),uMount:Jn(t.mt,i),uAtmo:t.at,uIceLat:we(t.ice[0],t.ice[1],i()),uLights:t.lights}}function Hd(i,e){const t={uOff:kd(i)};if(e==="rocky")t.uTint=Jn(On(i,fx),i);else if(e==="venus")t.uTint=Jn(On(i,px),i);else{const n=Nr(On(i,e==="desert"?mx:e==="ice"?gx:vx),i);Object.assign(t,{uA:n[0],uB:n[1],uC:n[2],uAtmo:n[3]}),e==="desert"&&(t.uCap=i()<.7?1:0,t.uDunes=we(.3,1.4,i()))}return t}function uo(i,e,t,n,a){const s=[],r=t.kind==="giant"?t.ice?Bd:Fd:1;let o=t.radius*(a?2.7:1.9);for(let d=0;d<n;d++){o*=we(1.12,1.3,i());const c=n>=4&&d>=n-2;c&&(o*=1.35);const l=s[s.length-1],p=m=>l?l.dist+l.radius+m+4:0,u=Math.min(we(.5,3.6,Math.pow(i(),1.8)),t.radius*.4)*(c?.6:1),f=t.kind==="giant",g=d===n-1&&f&&i()<.3?"venus":kn(i,[[f?4:6,"rocky"],[f?3:1,"ice"],[f&&d===0?2:.4,"lava"],[1,"desert"]]),_=Hd(i,g);o=Math.max(o,p(g==="venus"?Math.max(u,3):u)),s.push({name:e(),kind:g,radius:g==="venus"?Math.max(u,3):u,dist:o,period:(c&&i()<.55?-1:1)*6*Math.pow(o/(42*r),1.5)*we(.85,1.15,i()),incl:c?.25+i()*.4:(i()-.5)*.12,plane:c||i()<.2?"ecl":"eq",tint:g==="venus"?Jn([.95,.6,.28],i,.3):g==="rocky"?Jn(On(i,xx),i):[1,1,1],uniforms:_})}for(const d of s)d.dist=t.radius*Math.pow(d.dist/t.radius,zd);return s}const xx=[[1.3,1.3,1.3],[.7,.65,.6],[2.2,1.9,.7],[1.1,1,.95],[1.4,.8,.6],[2.2,2.2,2.4],[.85,.9,1.1],[.5,.5,.55],[1.5,1,.7]];function _x(i,e){return e<.6?kn(i,[[34,"lava"],[30,"rocky"],[18,"venus"],[18,"desert"]]):e<1.7?kn(i,[[22,"desert"],[20,"rocky"],[16,"venus"],[10,"garden"],[3,"lava"]]):kn(i,[[38,"ice"],[26,"rocky"],[14,"desert"],[4,"venus"]])}function Mx(i,e,t){const n=Math.sqrt(e.lum),a=2.7*n,s=zt(n),r=4+Math.floor(i()*5),o=[];let d=we(.2,.5,i())*Math.max(n,.35),c=0;for(let f=0;f<r;f++){f>0&&(d*=e.extent>80*rc?we(1.35,1.6,i()):we(1.5,1.9,i()));const g=Math.max(zt(d),c*1.4,e.extent*6);g>zt(d)&&(d=ax(g)),c=g;const m=d>a&&i()<.75,h={orbit:g,tilt:i()<.08?3+i()*.3:i()*.5,spin:(i()<.12?-1:1)*we(.08,1.2,i()),incl:i()*.08};if(h.name=t(),m){const M=i()<.4;h.kind="giant",h.ice=M,h.mass=M?we(10,40,i()):Math.exp(we(Math.log(40),Math.log(700),i())),h.radius=M?Bd*we(12,16,i()):Fd*Math.min(34,Math.max(15,24*Math.pow(h.mass/318,.15)));const E=Nr(bu[M?2+Math.floor(i()*2):Math.floor(i()*bu.length)],i);h.uniforms={uA:E[0],uB:E[1],uC:E[2],uFreq:we(4,14,i()),uSpot:i()<.4?1:0,uWarp:we(.5,2.2,i()),uAtmo:E[3]},i()<.35&&(h.rings=[1.3+i()*.1,we(1.9,2.6,i())]),h.moons=uo(i,t,h,2+Math.floor(i()*(h.mass>100?8:5)),!!h.rings)}else{let M=_x(i,g/s);if(M==="garden"&&(M="earth"),h.kind=M,h.mass=Math.exp(we(Math.log(.05),Math.log(2.5),i())),h.radius=7.5*Math.pow(h.mass,.28),M==="earth"){const E=kn(i,Object.entries(yl).map(([b,w])=>[w.w,b]));h.mass=we(.5,1.8,i()),h.radius=7.5*Math.pow(h.mass,.28),h.uniforms=yu(i,E)}else h.uniforms=Hd(i,M);h.mass>.5&&i()<.5&&(h.moons=uo(i,t,h,i()<.3?2:1,!1))}o.push(h)}let l=-1,p=1/0;o.forEach((f,g)=>{if(f.kind==="giant")return;const _=Math.abs(Math.log(f.orbit/s));_<p&&(p=_,l=g)}),l<0&&(l=0,Object.assign(o[0],{kind:"rocky",mass:1,radius:7.5,rings:void 0,moons:void 0}));const u=o[l];u.kind="earth",u.mass=we(.6,1.8,i()),u.radius=7.5*Math.pow(u.mass,.28),u.tilt=i()*.5,u.spin=we(.3,.9,i()),u.uniforms=yu(i,kn(i,Object.entries(yl).map(([f,g])=>[g.w,f]))),!u.moons&&i()<.7&&(u.moons=uo(i,t,u,i()<.25?2:1,!1));for(const f of o){if(!f.moons)continue;const g=Math.min(...o.filter(_=>_!==f).map(_=>Math.abs(_.orbit-f.orbit)),1/0);f.moons=f.moons.filter(_=>_.dist*3<g),f.moons.length||delete f.moons}return{specs:o,home:l,hz:s}}const Sx=[[[.93,.89,.82],[.72,.6,.45]],[[.9,.93,1],[.6,.66,.78]],[[.8,.62,.5],[.5,.3,.22]],[[.62,.62,.66],[.3,.29,.3]],[[1,.9,.7],[.85,.55,.3]]];function ho(i){const e=i()*Math.PI*2,t=Math.cos(e),n=Math.sin(e),a=i()<.5?-1:1,s=i()<.5?-1:1;return[t*a,0,-n*a,0,s,0,n,0,t]}function bx(i){const e=i(),t=i()*Math.PI*2,n=i()*Math.PI*2,a=Math.sqrt(1-e),s=Math.sqrt(e),r=a*Math.sin(t),o=a*Math.cos(t),d=s*Math.sin(n),c=s*Math.cos(n),l=i()<.5?-1:1;return[l*(1-2*(o*o+d*d)),l*2*(r*o+d*c),l*2*(r*d-o*c),2*(r*o-d*c),1-2*(r*r+d*d),2*(o*d+r*c),2*(r*d+o*c),2*(o*d-r*c),1-2*(r*r+o*o)]}function Gd(i){const e=Di(i.seed*7919+4242),t=s=>{if(!s.maps?.tMap)if(s.kind==="giant"){const r=On(e,Dd.filter(c=>c.tags.includes(s.ice?"ice":"gas")));s.lib={tex:r.file,rot:ho(e)};const o=s.uniforms,d=e();o.uStormC??=d<.45?o.uB.map((c,l)=>c*[1.25,.8,.65][l]):d<.75?o.uC.map(c=>Math.min(1,c*1.1)):o.uB.map(c=>c*.55)}else if(s.kind==="venus")s.lib={tex:On(e,Nd).file,rot:ho(e)};else{const r=On(e,Ld.filter(o=>o.kinds.includes(s.kind)));s.lib={tex:r.file,rot:bx(e),feat:r.gen?.style==="craters"?1:-1}}};for(const s of i.planets){t(s),s.rings&&!s.ringTex&&(s.ringTex=On(e,Ud.filter(r=>!r.tags.includes("sol"))).file,s.ringCol=Nr(On(e,Sx),e,.06));for(const r of s.moons||[])t(r)}for(const s of i.planets)s.water=s.kind==="earth";const n=i.star,a=Sl.filter(s=>s.classes.includes(n.class));for(const s of[n,n.companion])s&&!s.lib&&(s.lib={tex:On(e,s===n?a:Sl.filter(r=>r.classes.includes(s.class))).file,rot:ho(e)});return i}function wl(i){const e={tMap:"color",tLights:"color"},t=new Set,n=[],a=[],s=(l,p,u)=>{p&&!t.has(p)&&(t.add(p),l.push([p,u]))},r=(l,p)=>{for(const[u,f]of Object.entries(p.maps||{}))s(l,f,e[u]||"data");s(l,p.lib?.tex,"data"),s(l,p.ringTex,"strip")},o=l=>{const p=[];return l&&(t.clear(),r(p,l),(l.moons||[]).forEach(u=>r(p,u))),p.map(([u])=>u)},d=[[i.star.lib?.tex,i.star.companion?.lib?.tex].filter(Boolean),...i.planets.map(o)];t.clear();const c=i.planets[i.home];r(n,c),(c.moons||[]).forEach(l=>r(n,l)),s(n,i.star.lib?.tex,"data"),s(n,i.star.companion?.lib?.tex,"data");for(const l of i.planets)r(a,l),(l.moons||[]).forEach(p=>r(a,p));return{critical:n,rest:a,all:[...n,...a],per:d}}const yx=[[[1,.78,.55],[.85,.62,.45],[.55,.5,.55]],[[1,.9,.75],[.75,.8,.9],[.45,.6,.95]],[[.95,.6,.4],[.7,.4,.35],[.4,.3,.4]],[[.85,.9,.8],[.5,.75,.7],[.3,.5,.65]],[[1,.85,.6],[.9,.55,.6],[.55,.4,.75]]],wx=["disc","torus","arcs","shell","glow"];function Ex(i,e,t,n,a){const s=Di(i*104729+1337),r=e.class,o=["RG","RSG","C"].includes(r),d=["A","B","BSG"].includes(r);let c=o?kn(s,[[70,"shell"],[8,"disc"],[22,null]]):r==="WD"?kn(s,[[55,"shell"],[15,"disc"],[30,null]]):d?kn(s,[[35,"glow"],[15,"disc"],[8,"arcs"],[42,null]]):kn(s,[[17,"disc"],[11,"torus"],[11,"arcs"],[61,null]]);if(n&&(c=wx.includes(n)?n:null),!c)return null;const l=t[t.length-1].orbit,p=e.extent,u={type:c,seed:Math.floor(s()*1e3),round:0,flare:.15,fall:.6,edgeIn:.12,edgeOut:.3,banding:.5,bands:we(5,14,s()),clump:.45,cut:.5,spiral:we(1.2,3.2,s())*(s()<.5?-1:1),freq:we(1.4,2.4,s()),arms:2+Math.floor(s()*3),tau:.7,hk:.06,light:1.7,lightFall:.55,forward:we(.35,.5,s()),emis:[0,0,0],emisK:0,gaps:[],colors:Nr(On(s,yx),s,.08)};if(c==="disc")u.rin=p*we(2.2,3.5,s()),u.rout=Math.max(u.rin*4,l*we(.35,.9,s())),u.hk=we(.045,.085,s()),u.flare=we(.1,.25,s()),u.tau=we(.35,.8,s()),u.clump=we(.25,.5,s()),u.cut=.46;else if(c==="torus"||c==="arcs"){const m=Math.floor(s()*t.length),h=m===t.length-1?l*we(1.18,1.4,s()):Math.sqrt(t[m].orbit*t[m+1].orbit),M=c==="arcs"?we(.22,.32,s()):we(.12,.22,s());u.rin=Math.max(h*(1-M),p*2.5),u.rout=h*(1+M),u.edgeIn=.4,u.edgeOut=.4,u.banding=.25,u.flare=0,u.hk=we(.07,.13,s()),u.fall=0,u.tau=we(.3,.6,s()),u.light=1.1,u.lightFall=.3,u.freq=we(3,5,s()),u.arms=4+Math.floor(s()*4),c==="arcs"?(u.clump=.97,u.cut=we(.52,.58,s()),u.hk*=1.4,u.tau*=2.2,u.spiral*=2):(u.clump=we(.6,.85,s()),u.cut=.47)}else c==="shell"?(u.round=1,u.hk=we(1.3,3.5,s()),u.flare=0,u.spiral*=.25,u.rin=p*we(1.5,2.2,s()),u.rout=Math.max(u.rin*5,l*we(.45,1.1,s())),u.shells=Array.from({length:2+Math.floor(s()*3)},()=>[we(.1,.9,s()),we(.04,.12,s()),we(.5,1,s())]),u.banding=.2,u.fall=.3,u.edgeIn=.05,u.clump=we(.55,.85,s()),u.cut=.47,u.freq=we(2.5,5,s()),u.tau=we(.8,1.6,s()),u.light=1.5,u.lightFall=.5,r==="WD"?(u.colors=[[.35,.95,.85],[.5,.6,1],[1,.3,.4]],u.emis=[.55,.75,.9],u.emisK=.5,u.light=.5,u.tau*=.6):r==="C"?u.colors=[[1,.45,.3],[.6,.2,.18],[.3,.12,.14]]:u.colors=[[1,.75,.5],[.9,.5,.35],[.5,.3,.3]]):(u.rin=p*we(1.25,1.5,s()),u.rout=u.rin*we(5,9,s()),u.hk=we(.05,.09,s()),u.flare=.3,u.tau=we(.6,1,s()),u.clump=.25,u.fall=1.2,u.banding=.3,u.edgeIn=.04,u.edgeOut=.5,u.colors=[[1,.75,.8],[1,.4,.55],[.7,.25,.6]],u.emis=[1,.3,.42],u.emisK=.9,u.light=.8);const f=Di(i*15485863+77),g=(m,h)=>a?a.includes(m):f()<h;Object.assign(u,{tilt:0,node:f()*Math.PI*2,warp:0,twist:0,span:.5,shear:0,faint:0}),c==="shell"?(u.tilt=we(-1.2,1.2,f()),g("partial",.4)&&(u.span=we(.14,.3,f()),u.faint=we(0,.12,f()),u.tau*=1.3)):(g("tilt",c==="glow"?.2:.38)&&(u.tilt=(c!=="disc"&&c!=="glow"&&f()<.25?we(.9,1.5,f()):we(.12,.6,f()))*(f()<.5?-1:1)),c==="disc"&&g("warp",.3)&&(u.warp=we(.1,.3,f()),u.twist=we(-2.5,2.5,f())),c!=="glow"&&g("partial",.3)&&(u.span=we(.13,.4,f()),u.shear=we(.05,.3,f())*Math.sign(u.spiral),u.faint=f()<.5?0:we(.03,.15,f()),u.tau*=1.25));for(const m of t){if(Math.abs(u.tilt)>.05)break;u.round||m.orbit<u.rin||m.orbit>u.rout||u.gaps.push([m.orbit,Math.max(m.radius*5,m.orbit*(m.kind==="giant"?.1:.06)),m.kind==="giant"?.95:.75])}const _=Math.sqrt(u.rin*u.rout);return u.omega=.5*Math.sqrt(sc/(_*_*_)),u}const Tx=Gd({seed:0,name:"sun",sky:rx,star:ox,sunMass:sc,planets:fr,home:2,outer:fr[fr.length-1].orbit});function ps(i=0,e={}){const t=Math.abs(Math.floor(Number(i)||0));if(t===0)return Tx;const n=Di(t),a=cx(n),s=ex(t),r=s?bl(n,s.name,Su(s.cls),{squash:s.squash}):bl(n,a());(s?s.comp:n()<.32)&&hx(n,r,a,s&&Su(s.comp));const o=ux(n),{specs:d,home:c}=Mx(n,r,a),l=Ex(t,r,d,e.gas,e.gasMod?e.gasMod.split(","):null);return Gd({seed:t,name:r.name,sky:o,star:r,sunMass:sc,planets:d,home:c,outer:d[d.length-1].orbit,gas:l})}const Vd="./textures/",wa=new Map,yn=new Map,Zs=[];let Wd=null,Xd=8,El=!1,Xa=null,Js=!0,Yn="",wu=Promise.resolve();const fo=new WeakMap,hi=new Map,Ax=32e7,Rx=i=>i.image.width*i.image.height*4*1.34;function Eu(i){const e=hi.get(i),t=yn.get(i)?.tex;hi.delete(i);for(const{u:a,slot:s}of e.users)t&&(a[s].value=t);const n=yn.get(Yn+i);yn.delete(Yn+i),n?.tex&&(n.tex.dispose(),n.tex.image?.close?.())}const En={LATER:0,DETAIL:1,SYSTEM:2,NOW:3},Tu=4,Qi=new Map;let po=0,mo=0,qd=0,Ma=0,Ja=0,Yd=null;const Kd=()=>{Yd?.(Ma-Ja,Ma?Ja/Ma:1),Ma===Ja&&(Ma=Ja=0)};function oc(){for(;po<Tu&&Qi.size;){let i=null,e=null;for(const[n,a]of Qi)(!e||a.pri>e.pri||a.pri===e.pri&&(a.pri===En.NOW?a.seq>e.seq:a.seq<e.seq))&&(i=n,e=a);const t=e.pri<En.SYSTEM;if(t&&mo>=Tu-2)return;Qi.delete(i),po++,t&&mo++,e.go().then(()=>{po--,t&&mo--,Ja++,Kd(),oc()})}}function pr(i,e){const t=Qi.get(i);t&&(e>t.pri||e===En.NOW)&&(t.pri=e,t.seq=++qd)}function jd(i,e=En.SYSTEM){if(wa.has(i))return pr(i,e),wa.get(i);const t=new Promise(n=>{Qi.set(i,{pri:e,seq:++qd,go:()=>fetch(Vd+i).then(a=>a.ok?a.blob():null).catch(()=>null).then(a=>{a||wa.delete(i),n(a)})})});return wa.set(i,t),Ma++,Kd(),oc(),t}async function Cx(i){let e;if(typeof createImageBitmap=="function")e=await createImageBitmap(i);else{e=new Image;const t=URL.createObjectURL(i);try{e.src=t,await e.decode()}finally{URL.revokeObjectURL(t)}}if(El&&e.width>1024){const t=document.createElement("canvas");t.width=e.width>>1,t.height=Math.max(1,e.height>>1),t.getContext("2d").drawImage(e,0,0,t.width,t.height),e.close?.(),e=t}return e}function Px(i,e,t){const n={tex:null,promise:null};return n.promise=jd(i,t).then(a=>a?Cx(a):null).then(a=>{if(!a)return null;if(yn.get(i)!==n)return a.close?.(),null;const s=new jt(a);return s.flipY=!1,s.premultiplyAlpha=!1,s.colorSpace=e==="color"?wn:pi,s.wrapS=e==="strip"?Qn:Mi,s.anisotropy=e==="strip"?1:Xd,s.needsUpdate=!0,Wd?.initTexture(s),n.tex=s,s}).catch(()=>null),n}const At={init(i,e={}){Wd=i,El=!!e.half,!El&&(wu=fetch(`${Vd}x2/index.json`).then(t=>t.ok?t.json():null).then(t=>{if(!t?.files?.length)return;const n=i.capabilities.maxTextureSize;Yn=`x${t.scale||2}/`,Xa=new Set(n>=4096?t.files:[])}).catch(()=>{}))},ready:()=>wu,detail:i=>Xa&&Js?i.filter(e=>Xa.has(e)).map(e=>Yn+e):[],onProgress(i){Yd=i},hurry(i){for(const e of[...i].reverse())pr(e,En.NOW),Yn&&pr(Yn+e,En.NOW);oc()},setFine(i){if(Js=!!i,!Js)for(const e of[...hi.keys()])Eu(e)},refine(i,e,t=performance.now()){const n=Xa&&Js&&fo.get(i);if(n)for(const a of n){if(!Xa.has(a.file))continue;const s=yn.get(a.file)?.tex;if(!s||e<.8*s.image.width/Math.PI)continue;let r=hi.get(a.file);if(r||hi.set(a.file,r={t,users:new Set,bytes:0}),r.t=t,a.asked)continue;a.asked=!0;const o={u:i,slot:a.slot};At.load(Yn+a.file,a.role,En.NOW).then(d=>{a.asked=!1;const c=hi.get(a.file);if(!d||c!==r||i[a.slot].value!==yn.get(a.file)?.tex)return;i[a.slot].value=d,r.users.add(o),r.bytes=Rx(d);let l=0;for(const p of hi.values())l+=p.bytes;for(const[p,u]of[...hi].sort((f,g)=>f[1].t-g[1].t)){if(l<=Ax||performance.now()-u.t<4e3)break;l-=u.bytes,Eu(p)}})}},load(i,e="color",t=En.SYSTEM){return yn.has(i)?pr(i,t):yn.set(i,Px(i,e,t)),yn.get(i).promise},peek:i=>yn.get(i)?.tex??null,need(i,e,t=0){let n=0;const a=Promise.all(i.map(([s,r])=>At.load(s,r,En.NOW).then(()=>e?.(++n,i.length))));return t?Promise.race([a,new Promise(s=>setTimeout(s,t))]):a},prefetch:(i,e=En.LATER)=>Promise.all(i.map(t=>jd(t,e))),keepOnly(i){hi.clear();for(const[e,t]of Qi)i.has(e)||(t.pri=En.LATER);if(Yn)for(const e of[...wa.keys()])e.startsWith(Yn)&&!i.has(e.slice(Yn.length))&&!Qi.has(e)&&wa.delete(e);for(const[e,t]of yn)i.has(e)||(yn.delete(e),t.tex&&(t.tex.dispose(),t.tex.image?.close?.()))},setAnisotropy(i){Xd=i;for(const e of yn.values())e.tex&&e.tex.anisotropy>1&&e.tex.anisotropy!==i&&(e.tex.anisotropy=i,e.tex.needsUpdate=!0)},use(i,e,t){const n=Object.entries(e).filter(([,s])=>s&&s[0]);if(!n.length)return;fo.set(i,[...fo.get(i)||[],...n.filter(([,[,s]])=>s!=="strip").map(([s,[r,o]])=>({slot:s,file:r,role:o}))]);const a=n.map(([,[s]])=>At.peek(s));if(a.every(Boolean)){n.forEach(([s],r)=>{i[s].value=a[r]}),t.value=1;return}Promise.all(n.map(([,[s,r]])=>At.load(s,r))).then(s=>{s.every(Boolean)&&(n.forEach(([r],o)=>{i[r].value=s[o]}),Zs.push(t))})},tick(i){for(let e=Zs.length-1;e>=0;e--){const t=Zs[e];t.value=Math.min(1,t.value+i/1.5),t.value>=1&&Zs.splice(e,1)}}},lc=new xs(new Uint8Array([128,128,128,255]),1,1);lc.needsUpdate=!0;const Bi=`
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
`,Zd=`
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
`,Lx=`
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
`,Dx=`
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
  ${Bi}
  ${Zd}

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
`,Nx=`
  uniform float uScale;
  varying vec2 vP;
  void main() {
    vP = position.xy;                       // -1..1 across the quad
    vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * uScale;
    gl_Position = projectionMatrix * mv;
  }
`,Ux=`
  precision highp float;
  uniform float uTime;
  uniform float uExtent;                    // quad half-size in sun radii
  uniform vec2 uAxis;                       // projected spin axis (unit), view space
  uniform float uB;                         // projected polar semi-axis (oblate limb)
  uniform vec3 uCorO, uCorI, uPromO, uPromI;  // corona / prominence colours, set per star
  varying vec2 vP;
  ${Bi}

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
`,Ix=`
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
`,Ox=`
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
`;function Fx(i=80,e=8){const t=[],n=[];for(let s=0;s<=i;s++)for(let r=0;r<=e;r++)t.push(s/i,r/e*Math.PI*2,0);for(let s=0;s<i;s++)for(let r=0;r<e;r++){const o=s*(e+1)+r,d=o+e+1;n.push(o,d,o+1,d,d+1,o+1)}const a=new Vt;return a.setAttribute("position",new _t(t,3)),a.setIndex(n),a}function Bx(i,e,t=7){const n=new fn,a=Fx(),s=[];for(let c=0;c<t;c++){const l=[1,.82].map((p,u)=>{const f=new je({uniforms:{uN:{value:new I(0,1,0)},uE:{value:new I(1,0,0)},uR:{value:i},uW:{value:.15},uH:{value:.3},uRise:{value:0},uLift:{value:0},uHScale:{value:p},uTime:{value:0},uLife:{value:0},uSeed:{value:c*1.7+u},uArcA:{value:new I(...e.arc[0])},uArcB:{value:new I(...e.arc[1])}},vertexShader:Ix,fragmentShader:Ox,transparent:!0,depthWrite:!1,blending:Ln,side:_n}),g=new yt(a,f);return g.frustumCulled=!1,g.renderOrder=2,n.add(g),f});s.push({strands:l,period:9+c*1.7,phase:c*.37,cyc:-1})}const r=new I;function o(c){const l=new I().randomDirection();r.randomDirection();const p=r.sub(l.clone().multiplyScalar(r.dot(l))).normalize();c.n=l,c.e=p,c.w=.12+.12*Math.random(),c.H=.2+.3*Math.random()}function d(c){for(const l of s){const p=c/l.period+l.phase,u=Math.floor(p),f=p-u;u!==l.cyc&&(l.cyc=u,o(l));const g=Math.min(f/.75,1),_=1-Math.pow(1-g,3),m=(E,b,w)=>{const A=Math.min(Math.max((w-E)/(b-E),0),1);return A*A*(3-2*A)},h=m(0,.04,f)*(1-m(.78,1,f)),M=Math.max(0,f-.6)*.5;for(const E of l.strands){const b=E.uniforms;b.uN.value.copy(l.n),b.uE.value.copy(l.e),b.uW.value=l.w,b.uH.value=l.H,b.uRise.value=_,b.uLift.value=M,b.uLife.value=h,b.uTime.value=c}}}return{object:n,update:d}}function Au({radius:i=36,star:e=ps(0).star}={}){const t=new fn,n=p=>new I(...p),a={uTime:{value:0},uHeat0:{value:n(e.ramp[0])},uHeat1:{value:n(e.ramp[1])},uHeat2:{value:n(e.ramp[2])},uHeat3:{value:n(e.ramp[3])},uSpotCut:{value:e.spotCut},uGran:{value:e.gran??1},uCon:{value:e.con??1},tStar:{value:lc},uUseStar:{value:0},uStarRot:{value:new Ge}};e.lib&&(a.uStarRot.value.fromArray(e.lib.rot),At.use(a,{tStar:[e.lib.tex,"data"]},a.uUseStar));const s=new yt(new Gn(i,96,64),new je({uniforms:a,vertexShader:Lx,fragmentShader:Dx})),r=new fn;r.add(s),r.scale.y=e.squash??1;const o=Bx(i,e,e.arcs??7);r.add(o.object),t.add(r);const d=9,c=new yt(new aa(2,2),new je({uniforms:{uTime:a.uTime,uScale:{value:i*d},uExtent:{value:d},uAxis:{value:new Le(0,1)},uB:{value:1},uCorO:{value:n(e.corona[0])},uCorI:{value:n(e.corona[1])},uPromO:{value:n(e.prom[0])},uPromI:{value:n(e.prom[1])}},vertexShader:Nx,fragmentShader:Ux,transparent:!0,depthWrite:!1,blending:Ln}));c.frustumCulled=!1,c.renderOrder=1,t.add(c);const l=new If(e.light,4e5,0,2);return t.add(l),{object:t,radius:i,uniforms:a,update(p,u){if(a.uTime.value=p,u){const f=e.squash??1,g=new I(0,1,0).transformDirection(u.matrixWorldInverse),_=Math.hypot(g.x,g.y),m=c.material.uniforms;_>1e-4&&m.uAxis.value.set(g.x/_,g.y/_),m.uB.value=Math.sqrt(Math.max(1-(1-f*f)*_*_,.001))}r.rotation.y=p*.04,o.update(p)}}}class zx{constructor({sunMass:e=4e4,softening:t=1}={}){this.sunMass=e,this.eps2=t*t,this.bodies=[]}add(e,t,n){const a={mass:e,pos:t.clone(),vel:n.clone(),acc:new I};return this.bodies.push(a),this._accel(a),a}circularSpeed(e){return Math.sqrt(this.sunMass/e)}_accelAll(){for(const e of this.bodies)this._accel(e)}_accel(e){const t=e.acc.set(0,0,0),n=new I;n.copy(e.pos).negate();let a=n.lengthSq()+this.eps2;t.addScaledVector(n,this.sunMass/(a*Math.sqrt(a)));for(const s of this.bodies)s!==e&&(n.subVectors(s.pos,e.pos),a=n.lengthSq()+this.eps2,t.addScaledVector(n,s.mass/(a*Math.sqrt(a))))}step(e,t=8){const n=e/t;for(let a=0;a<t;a++){for(const s of this.bodies)s.pos.addScaledVector(s.vel,n).addScaledVector(s.acc,.5*n*n),s.prevAcc=(s.prevAcc||new I).copy(s.acc);this._accelAll();for(const s of this.bodies)s.vel.addScaledVector(s.prevAcc.add(s.acc),.5*n)}}}const Tl=`
  varying vec3 vObj; varying vec3 vN; varying vec3 vW;
  void main() {
    vObj = normalize(position);
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Li=`
  precision highp float;
  uniform float uTime; uniform float uR; uniform vec3 uSunObj; uniform vec3 uOff;
  uniform vec4 uOcc[10]; uniform float uSunR, uLum;   // other bodies of this planet system (world xyz, radius) that may shadow this one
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
  ${Bi}
  // Real surface maps (the Solar System). uUseMap eases 0 -> 1 once the images have loaded: the procedural
  // surface cross-fades into the mapped one. tHgt is an optional elevation map (uHgt = 1 when there is one).
  uniform sampler2D tMap; uniform sampler2D tAux; uniform sampler2D tLights; uniform sampler2D tHgt; uniform float uUseMap, uHgt, uGain;
  // Library maps (generated worlds; see texlib.js): structure in the channels, coloured by this world's
  // palette, turned to this world's own orientation. uFeat: +1 the feature channel brightens (crater rays),
  // -1 it darkens and cuts in (canyons, cracks).
  uniform sampler2D tTerr; uniform float uUseTerr, uFeat; uniform mat3 uTerrRot;
  ${Zd}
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
    float sh = occlusion(vW) * gShadow;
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
`,kx={venus:{c:[1,.8,.45],t:.16,s:1.3},earth:{c:[.25,.5,1],t:.13,s:1.4},giant:{t:.1,s:2.6},desert:{c:[.8,.5,.3],t:.05,s:.6},ice:{c:[.6,.8,1],t:.04,s:.35},lava:{c:[1,.35,.1],t:.07,s:.9}},go=1.7;function Ru(i,e,t,n,a){return new yt(new Gn(i*(1+t*go),64,48),new je({uniforms:{uColor:{value:new I(...e)},uStr:{value:n},uR:{value:i},uT:{value:t},uTime:a,uPeak:{value:Math.pow(Math.sqrt(1-1/((1+t)*(1+t))),2.2)},uK:{value:Math.sqrt(1-1/((1+t*go)*(1+t*go)))}},transparent:!0,depthWrite:!1,blending:Ln,side:$t,vertexShader:`varying vec3 vN; varying vec3 vW; varying vec3 vL;
        void main(){ vL = normalize(position); vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz;
          gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${Bi}
        uniform vec3 uColor; uniform float uStr; uniform float uTime; uniform float uPeak, uK;
        varying vec3 vN; varying vec3 vW; varying vec3 vL;
        void main(){
          vec3 N = normalize(vN), V = normalize(cameraPosition - vW), L = normalize(-vW);
          float k = clamp(-dot(N, V), 0.0, 1.0);           // 0 at the shell edge, up toward the planet limb
          float glow = uPeak * pow(min(k / uK, 1.0), 6.0);   // brightest at the limb, thinning out to nothing with no edge
          float NL = dot(N, L);
          float back = pow(max(dot(-V, L), 0.0), 4.0);     // looking toward the sun through the limb
          float lit = smoothstep(-0.35, 0.5, NL) + back * 1.6 * smoothstep(-0.6, 0.2, NL);
          vec3 col = mix(uColor, vec3(1.0, 0.45, 0.2), (1.0 - smoothstep(0.0, 0.4, NL)) * 0.8); // reddens toward the terminator
          float haze = 0.8 + 0.4 * fbm(vL * 3.0 + vec3(uTime * 0.01, 0.0, 0.0));   // thin and thick patches of air
          gl_FragColor = vec4(col * glow * lit * uStr * haze, 1.0);
        }`}))}const qa=`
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
`,Al={rocky:`
    ${Li}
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
    ${Li}
    ${qa}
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
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0), 0.5);  // limb darkening
      float nd;
      gl_FragColor = vec4(shade(col, vec3(1.0, 0.8, 0.45), 0.9, 0.0, nd), 1.0);
    }
  `,earth:`
    ${Li}
    ${qa}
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
    ${Li}
    ${qa}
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
    ${Li}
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
      vec3 N = normalize(vN), L = normalize(-vW), V = normalize(cameraPosition - vW);
      c += vec3(0.8, 0.9, 1.0) * pow(max(dot(reflect(-L, N), V), 0.0), 30.0) * 0.25;   // icy sheen
      gl_FragColor = vec4(c, 1.0);
    }
  `,lava:`
    ${Li}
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
    ${Li}
    ${qa}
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
    ${Li}
    ${qa}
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
      col *= 0.5 + 0.5 * pow(max(dot(normalize(vN), normalize(cameraPosition - vW)), 0.0), 0.5);  // limb darkening
      gShadow = ringShadow(p);

      float nd;
      gl_FragColor = vec4(shade(col, uAtmo, 0.9, 0.0, nd), 1.0);
    }
  `},Hx=`
  precision highp float;
  ${Bi}
  uniform float uInner; uniform float uOuter; uniform vec3 uNormal;
  uniform sampler2D tRing; uniform float uUseRing; uniform vec3 uRingCold, uRingWarm;
  uniform vec4 uPlanet;                       // world xyz, radius: the planet throws its shadow across the rings
  varying vec3 vL; varying vec3 vW;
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
    vec3 L = normalize(-vW);
    vec3 V = normalize(cameraPosition - vW);
    vec3 N = normalize(uNormal);
    float lit = 0.35 + 0.65 * abs(dot(N, L));
    // seen from the unlit side the rings are lit through: thin parts glow, dense parts go dark
    float through = step(dot(N, L) * dot(N, V), 0.0);
    lit *= mix(1.0, 0.25 + 0.9 * (1.0 - a) * smoothstep(0.0, 0.2, a), through);
    // the planet's shadow
    vec3 pc = uPlanet.xyz - vW;
    float tt = dot(pc, L);
    float d = length(pc - L * tt);
    lit *= tt > 0.0 ? 0.04 + 0.96 * smoothstep(uPlanet.w * 0.985, uPlanet.w * 1.03, d) : 1.0;
    gl_FragColor = vec4(col * lit, a);
  }
`,Gx=`
  varying vec3 vL; varying vec3 vW;
  void main() {
    vL = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;function Cu(i,e,t){const n=(...s)=>({value:new I(...s)}),a={uTime:e};for(const[s,r]of Object.entries(i.uniforms||{}))a[s]={value:Array.isArray(r)?new I(...r):r};a.uTint??=n(...t||[1,1,1]),a.uHiA??=n(.3,.28,.265),a.uHiB??=n(.62,.575,.52),a.uLoA??=n(.17,.165,.165),a.uCrackC??=n(.45,.28,.18),a.uCloudRotY??={value:0},a.uShape??=n(1,1,1),a.uShadow??={value:0},a.uStorm??={value:0},a.uStormSeed??=n(0,0,0),a.uUseMap={value:0},a.uUseTerr={value:0},a.uUseRing={value:0};for(const s of["tMap","tAux","tLights","tHgt","tTerr","tRing"])a[s]={value:lc};return a.uHgt={value:i.maps?.tHgt?1:0},a.uHgtAmp??={value:.03},a.uGain??={value:1},a.uTerrRot={value:new Ge},a.uFeat={value:i.lib?.feat??-1},i.lib?.rot&&a.uTerrRot.value.fromArray(i.lib.rot),a.uRingIn={value:i.rings?i.rings[0]:0},a.uRingOut={value:i.rings?i.rings[1]:0},a.uStormC??=n(.72,.3,.16),a.uMare??={value:-1},a.uCrat??={value:1},a.uCrack??={value:0},a.uVolc??={value:0},a.uHeart??={value:0},a.uOff??=n(0,0,0),a.uSea??={value:.5},a.uCloudCut??={value:.5},a.uOceanA??=n(.01,.05,.2),a.uOceanB??=n(.04,.2,.45),a.uGrassA??=n(.1,.28,.07),a.uGrassB??=n(.45,.38,.2),a.uMount??=n(.45,.42,.4),a.uIceLat??={value:.8},a.uLights??={value:1},a.uAtmo??=n(.25,.5,1),a.uWarp??={value:1},a.uCap??={value:1},a.uDunes??={value:1},a.uA??=n(.5,.5,.5),a.uB??=n(.3,.3,.3),a.uC??=n(.8,.8,.8),a.uR={value:i.radius},a.uOcc={value:Array.from({length:10},()=>new rt)},a.uSunR={value:1},a.uLum={value:0},a.uSunObj=n(0,0,1),a}const Ya=new ht,Vx=.4,vo=new I,xo=new I,Pu=new I,Jd=1,ms=32,mr={uOcc:{value:Array.from({length:ms},()=>new rt)},uOccN:{value:0}};function Rl(i,{color:e=9414880,opacity:t=.5,width:n=1.2,dash:a=0,gap:s=0,angles:r=null}={}){const o=i.length,d=[],c=[],l=[],p=[],u=[],f=[],g=[];let _=0;for(let w=0;w<=o;w++){const A=i[w%o],v=i[(w-1+o)%o],y=i[(w+1)%o];w>0&&(_+=A.distanceTo(i[w-1]));for(const D of[-1,1])d.push(A.x,A.y,A.z),c.push(v.x,v.y,v.z),l.push(y.x,y.y,y.z),p.push(D),u.push(_),f.push(r?Math.abs(r[w%o]):0);w<o&&g.push(w*2,w*2+1,w*2+2,w*2+1,w*2+3,w*2+2)}const m=new Vt;m.setAttribute("position",new _t(d,3)),m.setAttribute("aPrev",new _t(c,3)),m.setAttribute("aNext",new _t(l,3)),m.setAttribute("aSide",new _t(p,1)),m.setAttribute("aDist",new _t(u,1)),m.setAttribute("aT",new _t(f,1)),m.setIndex(g);const h=a+s,M=new je({uniforms:{uColor:{value:new Ze(e)},uOpacity:{value:t},uWidth:{value:n},uRes:{value:new Le(1,1)},...mr,uDash:{value:a},uPeriod:{value:h>0?_/Math.max(1,Math.round(_/h)):0},uSpan:{value:100}},vertexShader:`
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
      uniform vec4 uOcc[${ms}]; uniform int uOccN;
      varying float vSide, vDist, vT; varying vec3 vV;
      void main(){
        float L = length(vV); vec3 dir = vV / L;
        for (int i = 0; i < ${ms}; i++){                         // behind a planet, a moon or the star: not drawn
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
      }`,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:_n}),E=new yt(m,M);E.frustumCulled=!1,E.layers.set(Jd);const b=new rt;return E.onBeforeRender=w=>{w.getViewport(b),M.uniforms.uRes.value.set(b.z,b.w)},E}function _o(i,e){return Array.from({length:i},(t,n)=>Math.PI*Math.sinh(e*((n+.5)/i*2-1))/Math.sinh(e))}const _a=new I,Wx={earth:{t:.012,storm:1,col:[1,1,1],alpha:.92,shape:[1,1,1],rel:i=>i*.2},desert:{t:.014,cut:.64,shadow:1,col:[1,.95,.88],alpha:.5,shape:[1,1.4,1],rel:i=>i*.15},venus:{t:.02,cut:.38,shadow:1,col:[1,.93,.72],alpha:.55,shape:[1,3.5,1],rel:()=>-.2},giant:{t:.01,cut:.52,shadow:1,col:[.95,.95,1],alpha:.2,shape:[1,5,1],rel:i=>-.12*i}};function Xx(i){if(i.water)return[1,1,1];const e=i.uniforms||{};let t;if(i.kind==="venus"){const s=e.uTint||i.tint||[1,1,1];return[.95*s[0],.74*s[1],.4*s[2]].map(r=>Math.min(1,r))}else if(e.uC&&e.uA)t=e.uC.map((s,r)=>s*.7+e.uA[r]*.3);else return null;const n=Math.max(...t,.001),a=Math.min(1.25,.97/n);return t.map(s=>Math.min(1,s*a*.9+.08))}function Lu(i,e,t,n,a,s,r){const o=Wx[t];if(!o)return null;const d=r||o.col;t!=="earth"&&(n.uCloudCut.value=o.cut),n.uShape.value.set(...o.shape),n.uShadow.value=o.shadow??0,n.uStorm.value=o.storm??0,n.uStormSeed.value.copy(n.uOff.value).multiplyScalar(.37).addScalar(1.7);const c={uTime:a,uR:{value:e},uSunObj:n.uSunObj,uCloudCut:n.uCloudCut,uCloudCol:{value:new I(...d)},uCloudAlpha:{value:o.alpha},uShape:n.uShape,uStorm:n.uStorm,uStormSeed:n.uStormSeed,uOcc:n.uOcc,uSunR:n.uSunR},l=new yt(new Gn(e*(1+o.t),96,64),new je({uniforms:c,vertexShader:Tl,fragmentShader:Al.clouds,transparent:!0,depthWrite:!1}));return i.add(l),{shell:l,rate:o.rel(s),surfaceU:n,isEarth:t==="earth"}}const qx={tMap:"color",tLights:"color",tAux:"data",tHgt:"data"};function Du(i,e){e.maps&&At.use(i,Object.fromEntries(Object.entries(e.maps).map(([t,n])=>[t,[n,qx[t]]])),i.uUseMap),e.lib&&At.use(i,{tTerr:[e.lib.tex,"data"]},i.uUseTerr),e.ringTex&&At.use(i,{tRing:[e.ringTex,"strip"]},i.uUseRing)}function Yx({system:i=ps(0)}={}){const e=i.sunMass,t=e/sx,n=[],a=[],s=[],r=new fn,o=new zx({sunMass:e}),d={value:0},c=[],l=[],p=[];return i.planets.forEach((u,f)=>{const g=f/i.planets.length*Math.PI*2+.7,_=new I(Math.cos(f*2.1),0,Math.sin(f*2.1)),m=new ni().setFromAxisAngle(_,u.incl),h=new I(Math.cos(g),0,Math.sin(g)).multiplyScalar(u.orbit),M=new I(-Math.sin(g),0,Math.cos(g)).multiplyScalar(o.circularSpeed(u.orbit));h.applyQuaternion(m),M.applyQuaternion(m);const E=o.add(u.mass*t,h,M),b=Cu(u,d);b.uSunR.value=i.star.radius;const w=Array.from({length:1+(u.moons||[]).length},()=>new rt),A=Y=>{const G=Array.from({length:10},()=>new rt);return w.filter((re,V)=>V!==Y).slice(0,10).forEach((re,V)=>{G[V]=re}),G};b.uOcc.value=A(0),Du(b,u);const v=new yt(new Gn(u.radius,96,64),new je({uniforms:b,vertexShader:Tl,fragmentShader:Al[u.kind]})),y=new fn;y.rotation.z=u.tilt,y.add(v);const D=Lu(v,u.radius,u.kind,b,d,u.spin,Xx(u));D&&a.push(D);const P=kx[u.kind];if(P){const Y=Ru(u.radius,u.uniforms?.uAtmo||P.c,P.t,P.s,d);y.add(Y),s.push({mesh:Y,rate:u.spin*.35})}if(u.rings){const Y=u.radius*u.rings[0],G=u.radius*u.rings[1],re=new I(0,1,0),V=new yt(new Rr(Y,G,160,1),new je({uniforms:{uInner:{value:Y},uOuter:{value:G},uNormal:{value:re},tRing:b.tRing,uUseRing:b.uUseRing,uPlanet:{value:w[0]},uRingCold:{value:new I(...u.ringCol?.[0]||[.93,.89,.82])},uRingWarm:{value:new I(...u.ringCol?.[1]||[.72,.6,.45])}},vertexShader:Gx,fragmentShader:Hx,transparent:!0,depthWrite:!1,side:_n}));V.rotation.x=-Math.PI/2,y.add(V),y.userData.ringNormal=re,y.userData.ringMat=V.material}const N=[],k=[];let q=null;for(const Y of u.moons||[]){const G=Cu({radius:Y.radius,uniforms:Y.uniforms,maps:Y.maps,lib:Y.lib},d,Y.tint);Du(G,Y),G.uSunR.value=i.star.radius,G.uLum.value=.3,G.uOcc.value=A(u.moons.indexOf(Y)+1);const re=new yt(new Gn(Y.radius,48,32),new je({uniforms:G,vertexShader:Tl,fragmentShader:Al[Y.kind]}));if(Y.kind==="venus"){const $=Lu(re,Y.radius,"venus",G,d,0,[1,.68,.32]);$&&($.rate=.06,a.push($));const ie=Ru(Y.radius,[1,.6,.2],.3,1.2,d);re.add(ie),s.push({mesh:ie,rate:.03})}let V=y;Y.plane==="ecl"&&(q||(q=new fn,q.rotation.z=-u.tilt,y.add(q)),V=q),V.add(re);{const $=Y.incl||0,ie=[];for(const be of _o(1536,6))ie.push(new I(Math.cos(be)*Y.dist,Math.sin(be)*Y.dist*Math.sin($),Math.sin(be)*Y.dist*Math.cos($)));const Re=Rl(ie,{color:12110064,opacity:.3,width:1.4,dash:Math.min(Y.dist*.008,u.radius*.05),gap:Math.min(Y.dist*.03,u.radius*.2)});V.add(Re),N.push(Re)}n.push({m:Y,mesh:re,angle:Math.random()*Math.PI*2,line:N[N.length-1],axis:new I(0,-Math.cos(Y.incl||0),Math.sin(Y.incl||0))}),k.push({spec:Y,mesh:re}),p.push({v:w[u.moons.indexOf(Y)+1],mesh:re,r:Y.radius})}r.add(y);const F=_o(4096,10).map(Y=>new I((Math.cos(Y)-1)*u.orbit,0,Math.sin(Y)*u.orbit)),K=Rl(F,{angles:_o(4096,10)});r.add(K),l.push({planet:w[0],body:E,r:u.radius}),c.push({spec:u,body:E,holder:y,mesh:v,orbitLine:K,moonLines:N,moons:k})}),{object:r,planets:c,gravity:o,update(u,f,g=1){d.value=f,u=Math.min(u,.1)*g,o.step(u,Math.min(400,Math.max(8,Math.ceil(u*160))));for(const _ of n){const{m,mesh:h}=_;_.angle+=Math.PI*2/m.period*u*Vx;const M=m.incl||0;h.position.set(Math.cos(_.angle)*m.dist,Math.sin(_.angle)*m.dist*Math.sin(M),Math.sin(_.angle)*m.dist*Math.cos(M)),h.rotation.y=-_.angle,_.line.quaternion.setFromAxisAngle(_.axis,_.angle)}for(const _ of a)_.shell.rotation.y+=_.rate*u,_.surfaceU.uCloudRotY.value=_.shell.rotation.y;for(const _ of s)_.mesh.rotation.y+=_.rate*u;for(const _ of c){_.holder.position.copy(_.body.pos),vo.copy(_.body.pos).normalize(),xo.crossVectors(_.body.pos,_.body.vel).normalize().negate(),Pu.crossVectors(vo,xo),_.orbitLine.position.copy(_.body.pos),_.orbitLine.quaternion.setFromRotationMatrix(Ya.makeBasis(vo,xo,Pu)),_.orbitLine.scale.setScalar(_.body.pos.length()/_.spec.orbit),_.mesh.rotation.y+=_.spec.spin*u,_.holder.updateMatrixWorld(!0),Ya.copy(_.mesh.matrixWorld).invert(),_.mesh.material.uniforms.uSunObj.value.copy(_.body.pos).negate().transformDirection(Ya);const m=_.holder.userData.ringMat;m&&m.uniforms.uNormal.value.set(0,1,0).applyQuaternion(_.holder.quaternion)}for(const _ of l)_.planet.set(_.body.pos.x,_.body.pos.y,_.body.pos.z,_.r);for(const _ of p)_.mesh.updateMatrixWorld(!0),_a.setFromMatrixPosition(_.mesh.matrixWorld),_.v.set(_a.x,_a.y,_a.z,_.r);for(const _ of n)_.mesh.updateMatrixWorld(!0),Ya.copy(_.mesh.matrixWorld).invert(),_a.setFromMatrixPosition(_.mesh.matrixWorld).negate().transformDirection(Ya),_.mesh.material.uniforms.uSunObj.value.copy(_a)}}}const gr=1/16,Qa=[0,1/8,1/4,1/2,1,2,4,8,16].map(i=>i*gr),Kx=i=>i===0?"paused":i>=gr?i/gr+"×":"1/"+gr/i+"×",jx=`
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
@media (pointer:coarse){
  #ui .names{gap:17px;font-size:12px}
  #ui .speed{padding:16px 18px}
  #ui input::-webkit-slider-thumb{width:18px;height:18px}
  #ui input::-moz-range-thumb{width:18px;height:18px}
}
#ui input::-moz-range-thumb{width:7px;height:7px;border:0;border-radius:50%;background:#fff;cursor:pointer}
`;function Zx({names:i,onSelect:e,onSpeed:t,speedIndex:n=4}){if(!document.getElementById("ui-style")){const g=document.createElement("style");g.id="ui-style",g.textContent=jx,document.head.appendChild(g)}const a=document.createElement("div");a.id="ui",a.innerHTML=`<div class="side"><div class="speed"><input type="range" min="0" max="${Qa.length-1}" step="1"><output></output></div><div class="names main">${i.map((g,_)=>`<span data-i="${_}">${g}</span>`).join("")}</div><div class="names sub" hidden></div></div>`,document.body.appendChild(a);const s=[...a.querySelectorAll(".main span")],r=a.querySelector(".sub"),o=a.querySelector("input"),d=a.querySelector("output");let c=-1,l=n;const p=(g,_=!0)=>{c=g,s.forEach((m,h)=>m.classList.toggle("on",h===g)),_&&e(g)},u=(g,_=!0)=>{l=Math.max(0,Math.min(Qa.length-1,g)),o.value=l,d.textContent=Kx(Qa[l]),_&&t(Qa[l],l)},f=(g,_)=>{r.hidden=!g.length,r.replaceChildren(...g.map((m,h)=>{const M=document.createElement("span");return M.textContent=m,M.classList.toggle("on",h===0),M.addEventListener("click",()=>{[...r.children].forEach(E=>E.classList.toggle("on",E===M)),_(h)}),M}))};return s.forEach(g=>g.addEventListener("click",()=>p(Number(g.dataset.i)))),o.addEventListener("input",()=>u(Number(o.value))),u(l,!1),{select:p,setSub:f,setSpeed:u,selected:()=>c,speedIndex:()=>l,destroy:()=>a.remove()}}function Jx({count:i=2500}={}){const e=new Vt,t=new Float32Array(i*3),n=new Float32Array(i);for(let r=0;r<i;r++)t[r*3]=Math.random(),t[r*3+1]=Math.random(),t[r*3+2]=Math.random(),n[r]=Math.random();e.setAttribute("position",new kt(t,3)),e.setAttribute("aSize",new kt(n,1));const a=new je({transparent:!0,depthWrite:!1,blending:Ln,uniforms:{uCam:{value:new I},uS:{value:100},uPx:{value:1}},vertexShader:`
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
      }`}),s=new _s(e,a);return s.frustumCulled=!1,{object:s,update(r,o,d){a.uniforms.uCam.value.copy(r.position),a.uniforms.uS.value=Pt.clamp(o*1.6,60,6e3),a.uniforms.uPx.value=d*1.5}}}const Sa=Math.PI*2,Ra=(i,e,t)=>i+(e-i)*t;function Qd(i){const e=new Vt;e.setAttribute("position",new kt(new Float32Array(3),3));const t=new je({transparent:!0,depthWrite:!1,blending:Ln,uniforms:{uColor:{value:new I(...i)},uSize:{value:32},uI:{value:1}},vertexShader:`uniform float uSize;
      void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); gl_PointSize = uSize; }`,fragmentShader:`uniform vec3 uColor; uniform float uI;
      void main(){ float r = length(gl_PointCoord-0.5)*2.0;
        float g = exp(-r*r*6.0) + 0.3*exp(-r*3.5);
        gl_FragColor = vec4(uColor*uI*g*(1.0-smoothstep(0.8,1.0,r)), 1.0); }`}),n=new _s(e,t);return n.frustumCulled=!1,n}const Qx=`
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
  }`,$x=`
  uniform vec3 uColor; varying float vA;
  void main(){ float r = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(uColor, vA * 0.1 * (1.0 - smoothstep(0.1, 1.0, r))); }`;function Nu(i,e,t,n,a,s){const r=new Vt,o=new Float32Array(i*4);for(let l=0;l<o.length;l++)o[l]=n();r.setAttribute("position",new kt(new Float32Array(i*3),3)),r.setAttribute("aS",new kt(o,4));const d=new je({transparent:!0,depthWrite:!1,blending:Ln,uniforms:{uHead:{value:new I},uSun:{value:new I(1,0,0)},uVel:{value:new I(0,0,1)},uL:{value:a},uAct:{value:0},uTime:{value:0},uPx:{value:1},uDust:{value:t},uSpread:{value:s},uColor:{value:new I(...e)}},vertexShader:Qx,fragmentShader:$x}),c=new _s(r,d);return c.frustumCulled=!1,c}const e1=`${Bi}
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
  }`,t1=`precision highp float; ${Bi}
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
  }`;function n1(i,e,t,n,a){const s=Math.min(...e.planets.map(A=>A.orbit)),r=a?a.q:Math.max(e.star.extent*3,s*Ra(.35,1,i())),o=a?a.Q:e.outer*Ra(1,1.7,i()),d=(r+o)/2,c=(o-r)/(o+r),l=d*Math.sqrt(1-c*c),p=Math.sqrt(e.sunMass/(d*d*d)),u=new ni().setFromEuler(new Oi(a?a.tilt:(i()<.25?Math.PI:0)+(i()-.5)*1.1,i()*Sa,(i()-.5)*.9,"YXZ")),f=n?(i()-.5)*.6:i()*Sa,g=new fn,_=i()*50,m=new yt(new Gn(1,128,96),new je({vertexShader:e1,fragmentShader:t1,uniforms:{uSeed:{value:_}}}));g.add(m);const h=Qd([.55,.85,1]);g.add(h);const M=Math.min(e.outer*Ra(.016,.03,i()),1200),E=Nu(2600,[.45,.75,1],0,i,M,.035),b=Nu(3600,[1,.9,.72],1,i,M*.85,.11),w={name:t,pos:new I,group:g,nucleus:m,coma:h,ion:E,dust:b,L:M,spin:new I(i(),i(),i()).normalize(),M:f,vel:new I,sun:new I(1,0,0),act:0,step(A){this.M+=p*A;const v=(this.M%Sa+Sa)%Sa;let y=c>.8?Math.PI:v;for(let P=0;P<12;P++)y-=(y-c*Math.sin(y)-v)/(1-c*Math.cos(y));this.pos.set(d*(Math.cos(y)-c),0,l*Math.sin(y)).applyQuaternion(u),this.vel.set(-d*Math.sin(y),0,l*Math.cos(y)).normalize().applyQuaternion(u),this.sun.copy(this.pos).normalize();const D=this.pos.length();this.act=Math.pow(Pt.clamp(1-(D-r)/(e.outer*.9-r),0,1),1.4)}};return w.step(0),w}function Mo({inner:i,outer:e,thick:t,count:n,color:a,sunMass:s,rand:r,size:o=1}){const d=new Vt,c=new Float32Array(n*4);for(let u=0;u<c.length;u++)c[u]=r();d.setAttribute("position",new kt(new Float32Array(n*3),3)),d.setAttribute("aS",new kt(c,4));const l=new je({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uM:{value:s},uIn:{value:i},uOut:{value:e},uThick:{value:t},uPx:{value:1},uCol:{value:new I(...a)},uSize:{value:o}},vertexShader:`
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
        gl_FragColor = vec4(uCol * (0.6 + 0.8 * vV), vA * (1.0 - smoothstep(0.5, 1.0, r))); }`}),p=new _s(d,l);return p.frustumCulled=!1,p}function i1(i,e){const t=new fn;t.add(new yt(new Gn(i,48,32),new tc({color:0})));const n=Qd([1,.55,.2]);t.add(n);const a=i*1.7,s=i*7.5,r=new yt(new Rr(a,s,192,1),new je({transparent:!0,depthWrite:!1,blending:Ln,side:_n,uniforms:{uT:{value:0},uIn:{value:a},uOut:{value:s}},vertexShader:`varying vec2 vL; varying vec3 vW; varying vec3 vTan;
        void main(){ vL = position.xy; vTan = normalize(mat3(modelMatrix) * vec3(-position.y, position.x, 0.0));
          vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; ${Bi}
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
        }`}));r.rotation.x=-Math.PI/2;const o=new fn;o.rotation.set(Ra(.2,.5,e()),0,(e()-.5)*.6),o.add(r),t.add(o);const d=new yt(new aa(i*9,i*9),new je({transparent:!0,depthWrite:!1,blending:Ln,vertexShader:"varying vec2 vU; void main(){ vU = (uv - 0.5) * 9.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU;
        void main(){ float r = length(vU);                         // in units of R
          float q1 = (r - 1.45) / 0.07, q2 = (r - 1.5) / 0.55, q3 = (r - 2.3) / 0.35;
          float ring = exp(-q1 * q1);
          float soft = exp(-q2 * q2) * 0.22;
          float arc = exp(-q3 * q3) * 0.12 * smoothstep(0.1, 0.9, abs(vU.y) / max(r, 0.01));
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.4) * (ring * 1.5 + soft + arc) * step(1.0, r), 1.0); }`}));return t.add(d),{group:t,halo:d,glow:n,disk:r}}function a1({system:i,seed:e}){const t=Di(e*7919+13),n=new fn,a=[],s=[],r=[],o=i.sunMass,d=i.planets.map(h=>h.orbit).sort((h,M)=>h-M);let c=-1,l=1.75;for(let h=0;h+1<d.length;h++)d[h+1]/d[h]>l&&(l=d[h+1]/d[h],c=h);if(e===0)r.push(Mo({inner:zt(2.1),outer:zt(3.4),thick:zt(2.7)*.06,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}));else if(c>=0&&t()<.8){const h=d[c];r.push(Mo({inner:h*Math.pow(l,.32),outer:h*Math.pow(l,.66),thick:h*.05,count:16e3,color:[.62,.55,.48],sunMass:o,rand:t}))}(e===0||t()<.6)&&r.push(Mo({inner:i.outer*(e===0?1.05:1.28),outer:i.outer*(e===0?1.6:1.75),thick:i.outer*.16,count:9e3,color:[.55,.68,.85],sunMass:o,rand:t,size:.9})),r.forEach(h=>n.add(h));const p=e===0?[{name:"halley",q:zt(.586),Q:zt(35),tilt:Math.PI-.28},{name:"hale-bopp",q:zt(.914),Q:i.outer*1.5,tilt:1.5}]:[],u=e===0?p.length:1+Math.floor(t()*3);for(let h=0;h<u;h++){const M=p[h]?.name||`c/${1e3+Math.floor(t()*9e3)}`,E=n1(t,i,M,h===0,p[h]);s.push(E),n.add(E.group,E.ion,E.dust)}let f=null;const g=t(),_=e!==0&&g>=.2&&g<.23?"blackhole":null;if(_){const h=t()*Sa,M=i.outer*Ra(1.7,2.1,t()),E=new I(Math.cos(h)*M,(t()<.5?-1:1)*i.outer*Ra(.08,.2,t()),Math.sin(h)*M),b=Math.max(24,i.outer*6e-4);f={kind:_,name:"singularity",R:b,...i1(b,t)},f.group.position.copy(E),n.add(f.group),a.push({name:f.name,pos:E,dist:f.R*11})}let m=0;return{object:n,targets:a,update(h,M,E,b,w,A){h=Math.min(h,.1)*E,m+=h;const v=w/(2*Math.tan(Pt.degToRad(b.fov)/2)),y=(D,P,N,k)=>Pt.clamp(D*v/Math.max(b.position.distanceTo(P),1),N*A,k*A);for(const D of r)D.material.uniforms.uT.value=m,D.material.uniforms.uPx.value=A;for(const D of s){D.step(h),D.group.position.copy(D.pos),D.nucleus.rotation.x+=h*.05*D.spin.x,D.nucleus.rotation.y+=h*.07*D.spin.y;const P=D.act;D.coma.material.uniforms.uSize.value=y(1.5+4*P,D.pos,2,14),D.coma.material.uniforms.uI.value=.12+.3*P;for(const N of[D.ion,D.dust]){const k=N.material.uniforms;k.uHead.value.copy(D.pos),k.uSun.value.copy(D.sun),k.uVel.value.copy(D.vel),k.uAct.value=P,k.uTime.value=M,k.uPx.value=A,k.uL.value=D.L*(N===D.dust?.85:1)*(.25+.75*P)}}if(f){const D=f.group.position;f.disk.material.uniforms.uT.value=M*.5,f.halo.quaternion.copy(b.quaternion),f.glow.material.uniforms.uSize.value=y(f.R*10,D,40,160),f.glow.material.uniforms.uI.value=.35}}}}let bn=null;function s1(){if(bn)return bn;const i=64,e=new Uint8Array(i*i*i*2),t=(r,o,d,c)=>{let l=r*374761393+o*668265263+d*2147483647+c*974711|0;return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},n=r=>r*r*(3-2*r),a=(r,o,d,c,l)=>{const p=Math.floor(r),u=Math.floor(o),f=Math.floor(d),g=n(r-p),_=n(o-u),m=n(d-f),h=(E,b,w)=>t((p+E)%c,(u+b)%c,(f+w)%c,l),M=(E,b,w)=>E+(b-E)*w;return M(M(M(h(0,0,0),h(1,0,0),g),M(h(0,1,0),h(1,1,0),g),_),M(M(h(0,0,1),h(1,0,1),g),M(h(0,1,1),h(1,1,1),g),_),m)};let s=0;for(let r=0;r<i;r++)for(let o=0;o<i;o++)for(let d=0;d<i;d++){let c=0,l=0,p=.5,u=0;for(let f=0,g=4;f<4;f++,g*=2){const _=g/i;c+=p*a(d*_,o*_,r*_,g,1+f),l+=p*(1-Math.abs(2*a(d*_,o*_,r*_,g,11+f)-1)),u+=p,p*=.5}e[s++]=Math.min(255,Math.max(0,((c/u-.5)*1.9+.5)*255)),e[s++]=Math.min(255,Math.max(0,((l/u-.62)*2.2+.5)*255))}return bn=new ad(e,i,i,i),bn.format=Ii,bn.type=hn,bn.minFilter=bn.magFilter=Qt,bn.wrapS=bn.wrapT=bn.wrapR=Mi,bn.unpackAlignment=1,bn.needsUpdate=!0,bn}const Uu=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function r1(i){const t=new Uint8Array(2048),n=new Float32Array(512),a=new Float32Array(512),s=l=>{const p=Math.sin(l*127.1+i.seed*311.7)*43758.5453;return p-Math.floor(p)},r=l=>{const p=Math.floor(l),u=l-p,f=u*u*(3-2*u);return s(p)+(s(p+1)-s(p))*f};let o=0;for(let l=0;l<512;l++){const p=(l+.5)/512,u=i.rin+p*(i.rout-i.rin);let f=Uu(0,i.edgeIn,p)*(1-Uu(1-i.edgeOut,1,p))*Math.pow(i.rin/u,i.fall);if(f*=1-i.banding+i.banding*(.6*r(p*i.bands)+.4*r(p*i.bands*3.3+9)),i.shells){let _=0;for(const[m,h,M]of i.shells)_=Math.max(_,M*Math.exp(-(((p-m)/h)**2)));f*=.12+_}for(const[_,m,h]of i.gaps)f*=1-h*Math.exp(-(((u-_)/m)**2));n[l]=f;const g=i.hk*u*Math.pow(u/i.rin,i.flare);o+=f*i.tau/(g*1.7725)*((i.rout-i.rin)/512),a[l]=o}const d=Math.max(...n,1e-6);for(let l=0;l<512;l++)t[l*4]=Math.round(n[l]/d*255),t[l*4+1]=Math.round(a[l]/Math.max(o,1e-6)*255),t[l*4+3]=255;const c=new xs(t,512,1);return c.minFilter=c.magFilter=Qt,c.needsUpdate=!0,{tex:c,tauR:o/d}}const is=24,as=8,o1=`
  precision highp float; precision highp sampler3D;
  uniform sampler3D tNoise; uniform sampler2D tProf;
  uniform float uRin, uRout, uHk, uFlare, uRound, uTau, uTauR, uClump, uCut, uSpiral, uRot, uEvo, uFreq, uArms, uFall, uG, uLight, uEmisK, uSunR, uFrame, uAmt, uWarp, uTwist, uSpan, uShear, uFaint;
  uniform mat3 uInv;                         // world to the cloud's own frame: its plane need not be the planets'
  uniform int uSteps;
  uniform vec3 uC0, uC1, uC2, uStar, uEmis;
  uniform vec4 uClip[${is}];              // spheres that end a ray: stars, planets, moons (xyz in the cloud's frame, radius)
  uniform vec4 uShad[${as}];              // spheres that shadow the gas: planets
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
    for (int i = 0; i < ${as}; i++) {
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
    for (int i = 0; i < ${is}; i++) {                              // stop at the first body the ray meets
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
`;function l1({system:i}){const e=i.gas,{tex:t,tauR:n}=r1(e),a=h=>new I(...h),s=i.star.ramp[3],r=Math.max(...s),o={tNoise:{value:s1()},tProf:{value:t},uRin:{value:e.rin},uRout:{value:e.rout},uHk:{value:e.hk},uFlare:{value:e.flare},uRound:{value:e.round},uTau:{value:e.tau},uTauR:{value:n},uClump:{value:e.clump},uCut:{value:e.cut},uSpiral:{value:e.spiral},uRot:{value:0},uEvo:{value:0},uFreq:{value:e.freq},uArms:{value:e.arms},uFall:{value:e.lightFall},uG:{value:e.forward},uLight:{value:e.light},uEmisK:{value:e.emisK},uSunR:{value:i.star.radius},uFrame:{value:0},uAmt:{value:1},uSteps:{value:32},uC0:{value:a(e.colors[0])},uC1:{value:a(e.colors[1])},uC2:{value:a(e.colors[2])},uEmis:{value:a(e.emis)},uStar:{value:a(s.map(h=>.35+.65*h/r))},uWarp:{value:e.warp},uTwist:{value:e.twist},uSpan:{value:e.span},uShear:{value:e.shear},uFaint:{value:e.faint},uInv:{value:new Ge},uClip:{value:Array.from({length:is},()=>new rt)},uShad:{value:Array.from({length:as},()=>new rt)}},d=new yt(new Gn(e.rout*1.04,48,32),new je({uniforms:o,fragmentShader:o1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",side:$t,depthTest:!1,depthWrite:!1}));d.frustumCulled=!1;const c=new $l;c.add(d);const l=new Ft(4,4,{type:Nt,depthBuffer:!1}),p=new yt(new aa(2,2),new je({uniforms:{tGas:{value:l.texture},uPx:{value:new Le}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tGas; uniform vec2 uPx; varying vec2 vUv;
        void main(){ vec4 c = vec4(0.0);
          for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture2D(tGas, vUv + vec2(float(i), float(j)) * uPx);
          gl_FragColor = c / 9.0; }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ol,blendSrc:Po,blendDst:vr,blendSrcAlpha:Po,blendDstAlpha:vr}));p.frustumCulled=!1,p.renderOrder=50;const u=new Le,f=new I,g=new ht().makeRotationY(e.node).multiply(new ht().makeRotationX(e.tilt)).invert();o.uInv.value.setFromMatrix4(g);let _=0,m=0;return{object:p,update(h,M,E,b,w,A,v){const y=b.steps;if(p.visible=y>0,!p.visible)return;_+=h*E,o.uSteps.value=y,o.uRot.value=-_*e.omega,o.uEvo.value=M*.0025,o.uFrame.value=m=(m+1)%64;let D=0,P=0;for(const K of w)f.copy(K.pos).applyMatrix4(g),D<is&&o.uClip.value[D++].set(f.x,f.y,f.z,K.r),K.shadow&&P<as&&o.uShad.value[P++].set(f.x,f.y,f.z,K.r);for(;D<is;D++)o.uClip.value[D].w=0;for(;P<as;P++)o.uShad.value[P].w=0;A.getDrawingBufferSize(u);const N=Math.max(4,Math.round(u.x*b.scale)),k=Math.max(4,Math.round(u.y*b.scale));(l.width!==N||l.height!==k)&&(l.setSize(N,k),p.material.uniforms.uPx.value.set(1/N,1/k)),v.updateMatrixWorld();const q=A.getRenderTarget(),F=A.getClearAlpha();A.setRenderTarget(l),A.setClearAlpha(0),A.clear(),A.render(c,v),A.setRenderTarget(q),A.setClearAlpha(F)},dispose(){t.dispose(),l.dispose()}}}const c1=`
#smBar{position:fixed;top:16px;right:16px;display:flex;gap:8px;z-index:6}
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
`,Zi={M:"#ff8a5c",K:"#ffb870",G:"#ffe49a",F:"#fff2cf",A:"#dfe9ff",B:"#9fbfff",RG:"#ff9a55",RSG:"#ff6a45",BSG:"#8fb0ff",C:"#e0405a",WD:"#e8f0ff"},Qs={M:3,K:3.5,G:4,F:4.5,A:5,B:6,RG:7,RSG:10,BSG:9,C:7,WD:3},So=i=>Math.log2(1+i),bo=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;function u1({getCurrentSeed:i,onGo:e,onHome:t}){const n=()=>i(),a=document.createElement("style");a.textContent=c1,document.head.appendChild(a);const s=document.createElement("button");s.id="smBtn",s.innerHTML="🌌<span> star map</span>",s.title="star map (M)";const r=document.createElement("div");r.id="sm",r.innerHTML=`<canvas></canvas><div class="title">🌌 nearby stars · real positions</div>
    <button class="back">← local group</button>
    <div class="list"><button class="lhead"></button><div class="items"></div></div>
    <div class="search"><input type="text" placeholder="search stars & systems  ( / )" spellcheck="false" autocomplete="off"><div class="results"></div></div>
    <button class="close" title="close">✕</button><div class="tip"></div>
    <div class="hint">${bo?"drag to rotate · pinch to zoom · tap a cluster to enter it · tap a star, then tap again to travel":"drag to rotate · scroll to zoom · click a glowing cluster to enter it · click a star to dive in · / search · m close"}</div>
    <div class="legend">${[["M","red dwarf"],["K","orange"],["G","sun-like"],["A","white"],["B","blue"],["RG","giant"]].map(([B,j])=>`<span><i style="background:${Zi[B]};box-shadow:0 0 6px ${Zi[B]}"></i>${j}</span>`).join("")}</div>`,document.body.append(r);const o=document.createElement("button");o.id="smHome",o.textContent="🌍",o.title="Earth: travel home, or fly to Earth if already in the Solar System",o.addEventListener("click",()=>{ie||Rt||(n()!==0&&u[0]?Fa():t?t():e(0))});const d=document.createElement("div");d.id="smBar",d.append(o,s),document.body.appendChild(d);const c=r.querySelector("canvas"),l=c.getContext("2d"),p=r.querySelector(".tip"),u=Pd.map((B,j)=>{const J=nx(B),ce=B.d||1,he=B.d?So(B.d)/ce:0;return{e:B,seed:j,x:J[0]*he,y:J[1]*he,z:J[2]*he,real:J}}),f=(B,j)=>Math.hypot(B.real[0]-j.real[0],B.real[1]-j.real[1],B.real[2]-j.real[2]),g=20,_=9,m=[];{const B=[],j=[];u.forEach((x,T)=>(x.e.d<=g?B:j).push(T));let J=j.map(x=>({m:[x],x:u[x].x,y:u[x].y,z:u[x].z}));const ce=(x,T)=>{const O=x.m.length+T.m.length;return{m:[...x.m,...T.m],x:(x.x*x.m.length+T.x*T.m.length)/O,y:(x.y*x.m.length+T.y*T.m.length)/O,z:(x.z*x.m.length+T.z*T.m.length)/O}},he=(x,T)=>{let O=null;for(let L=0;L<x.length;L++)for(let R=T==null?L+1:0;R<x.length;R++){if(T!=null&&R===T)continue;const z=T==null?x[L]:x[T],W=x[R];if(z===W)continue;const Q=Math.hypot(z.x-W.x,z.y-W.y,z.z-W.z);(!O||Q<O.d)&&(O={d:Q,i:T??L,j:R})}return O};for(;J.length>_;){const{i:x,j:T}=he(J),O=ce(J[x],J[T]);J=J.filter((L,R)=>R!==x&&R!==T),J.push(O)}for(let x;(x=J.findIndex(T=>T.m.length<3))>=0&&J.length>1;){const{j:T}=he(J,x),O=ce(J[x],J[T]);J=J.filter((L,R)=>R!==x&&R!==T),J.push(O)}m.push({members:B,local:!0},...J.map(x=>({members:x.m}))),m.forEach((x,T)=>{x.x=x.y=x.z=0;for(const z of x.members)x.x+=u[z].x,x.y+=u[z].y,x.z+=u[z].z,u[z].g=T;const O=x.members.length;x.x/=O,x.y/=O,x.z/=O,x.r=Math.max(1.5,...x.members.map(z=>Math.hypot(u[z].x-x.x,u[z].y-x.y,u[z].z-x.z)));const L=x.members.reduce((z,W)=>u[W].e.d<u[z].e.d?W:z,x.members[0]);x.name=x.local?"local group":`${u[L].e.name} region`,x.dist=Math.round(x.members.reduce((z,W)=>z+u[W].e.d,0)/O);const R={};x.members.forEach(z=>{R[u[z].e.cls]=(R[u[z].e.cls]||0)+1}),x.col=Zi[Object.keys(R).sort((z,W)=>R[W]-R[z])[0]]||"#9fbfff",x.notable=[...x.members].sort((z,W)=>(Qs[u[W].e.cls]||4)-(Qs[u[z].e.cls]||4)).slice(0,4).map(z=>u[z].e.name)})}const h=new Set;for(const B of m){const j=B.members,J=new Set([j[0]]);for(;J.size<j.length;){let ce=null;for(const he of J)for(const x of j){if(J.has(x))continue;const T=f(u[he],u[x]);(!ce||T<ce.d)&&(ce={i:he,j:x,d:T})}J.add(ce.j),h.add(`${Math.min(ce.i,ce.j)}-${Math.max(ce.i,ce.j)}`)}for(const ce of j)for(const he of j)ce<he&&f(u[ce],u[he])<7&&h.add(`${ce}-${he}`)}const M=[...h].map(B=>B.split("-").map(Number)),E=u.map(()=>new Set);for(const[B,j]of M)E[B].add(j),E[j].add(B);const b=r.querySelector(".title");let w=0,A=1,v=-1,y=-1;const D=[];let P=0,N=0,k=0,q=null,F=!1,K=null,Y=0,G=.6,re=.5,V=1,$=-1,ie=!1,Re=0,be=0,Z=0,Se=1,ye=null,De=0;const ue=[],Fe=[];let et=performance.now();const Be=B=>Math.max(.45,Math.min(1,1-(B+13)/26*.55)),$e=[],nt=[];{let B=12345;const j=()=>(B=B*1664525+1013904223>>>0,B/4294967296),J=["90,120,230","170,90,200","70,170,190","210,110,120","120,110,230"];for(let ce=0;ce<9;ce++){const he=j()*6.2832,x=2+j()*9,T=(j()-.5)*7,O=J[ce%J.length];for(let L=0;L<3;L++)$e.push({x:Math.cos(he)*x+(j()-.5)*3,y:T+(j()-.5)*2,z:Math.sin(he)*x+(j()-.5)*3,r:2.2+j()*2.6,tint:O,a:.045+j()*.04})}}const Ke=[],wt=[];{let B=777;const j=()=>(B=B*1664525+1013904223>>>0,B/4294967296),J=1,ce=Math.cos(J),he=Math.sin(J),x=(T,O)=>{const L=O,R=Math.cos(T)*Math.sqrt(1-L*L),z=Math.sin(T)*Math.sqrt(1-L*L);return[R,L*ce-z*he,L*he+z*ce]};for(let T=0;T<2e3;T++){const O=T<900;let L;if(O)L=x(j()*6.2832,(j()+j()+j()-1.5)*.22);else{const z=j()*2-1,W=j()*6.2832,Q=Math.sqrt(1-z*z);L=[Q*Math.cos(W),z,Q*Math.sin(W)]}const R=Math.pow(j(),3);Ke.push({d:L,s:.8+R*1.2,a:.2+R*.4,c:j()<.2?"255,215,180":j()<.3?"180,205,255":"230,235,255"})}for(let T=0;T<16;T++)wt.push({d:x(T/16*6.2832+j()*.2,(j()-.5)*.1),r:.3+j()*.2,a:.05+j()*.03})}function bt(){const B=Math.cos(G),j=Math.sin(G),J=Math.cos(re),ce=Math.sin(re),he=Math.max(be,Z)*.8,x=T=>{const O=T[0]*B-T[2]*j,L=T[0]*j+T[2]*B,R=T[1]*J-L*ce,z=T[1]*ce+L*J;return z>.12?[be/2+O/z*he,Z/2-R/z*he,z]:null};for(const T of wt){const O=x(T.d);if(!O)continue;const L=T.r*he/O[2];if(O[0]<-L||O[0]>be+L||O[1]<-L||O[1]>Z+L)continue;const R=l.createRadialGradient(O[0],O[1],0,O[0],O[1],L);R.addColorStop(0,`rgba(150,165,225,${T.a})`),R.addColorStop(1,"rgba(150,165,225,0)"),l.fillStyle=R,l.fillRect(O[0]-L,O[1]-L,L*2,L*2)}for(const T of Ke){const O=x(T.d);!O||O[0]<0||O[0]>be||O[1]<0||O[1]>Z||(l.fillStyle=`rgba(${T.c},${T.a})`,l.fillRect(O[0]-T.s/2,O[1]-T.s/2,T.s,T.s))}}function Ut(){const B=Math.cos(G),j=Math.sin(G),J=Math.cos(re),ce=Math.sin(re),he=Math.min(be,Z)*.075*V,x=(R,z,W)=>{const Q=R-P,oe=z-N,le=W-k,Ae=Q*B-le*j,Te=Q*j+le*B,Ce=oe*J-Te*ce,Ve=oe*ce+Te*J,st=1/(1+Ve*.035);return{x:be/2+Ae*he*st,y:Z/2-Ce*he*st,z:Ve,f:st}};u.forEach((R,z)=>{ue[z]=x(R.x,R.y,R.z),Fe[z]=x(R.x,0,R.z)}),$e.forEach((R,z)=>{nt[z]=x(R.x,R.y,R.z)});const T=m[w],O=T.r*1.25+1.2,L=m.map((R,z)=>{if(z===w)return[R.x,R.y,R.z];const W=R.x-T.x,Q=R.y-T.y,oe=R.z-T.z,le=Math.hypot(W,Q,oe)||1,Ae=Math.max(le,O);return[T.x+W/le*Ae,T.y+Q/le*Ae,T.z+oe/le*Ae]});for(let R=0;R<8;R++)for(let z=0;z<L.length;z++)for(let W=z+1;W<L.length;W++){if(z===w||W===w)continue;const Q=L[W][0]-L[z][0],oe=L[W][1]-L[z][1],le=L[W][2]-L[z][2],Ae=Math.hypot(Q,oe,le)||.01;if(Ae>=2.6)continue;const Te=(2.6-Ae)/2/Ae;L[z][0]-=Q*Te,L[z][1]-=oe*Te,L[z][2]-=le*Te,L[W][0]+=Q*Te,L[W][1]+=oe*Te,L[W][2]+=le*Te}m.forEach((R,z)=>{D[z]=x(L[z][0],L[z][1],L[z][2])})}function mt(){l.setTransform(Se,0,0,Se,0,0),l.clearRect(0,0,be,Z),Ut();const B=A;bt(),$e.forEach((R,z)=>{const W=nt[z],Q=R.r*Math.min(be,Z)*.075*V*W.f;if(W.f<=0||Q<4||Q>2.5*Math.max(be,Z)||W.x<-Q||W.x>be+Q||W.y<-Q||W.y>Z+Q)return;const oe=l.createRadialGradient(W.x,W.y,0,W.x,W.y,Q);oe.addColorStop(0,`rgba(${R.tint},${R.a})`),oe.addColorStop(.5,`rgba(${R.tint},${R.a*.45})`),oe.addColorStop(1,`rgba(${R.tint},0)`),l.fillStyle=oe,l.fillRect(W.x-Q,W.y-Q,Q*2,Q*2)}),l.globalAlpha=B,l.strokeStyle="rgba(120,150,255,.10)",l.fillStyle="rgba(160,185,255,.28)",l.lineWidth=1,l.font="10px ui-sans-serif,system-ui,sans-serif";const j=Math.min(be,Z)*.075*V;for(const R of w===0?[10,30,100,300,1e3]:[]){const z=So(R)*j,W=ue[0];l.beginPath(),l.ellipse(W.x,W.y,z,z*Math.abs(Math.sin(re)*.9+.1),0,0,Math.PI*2),l.stroke(),l.fillText(`${R} ly`,W.x+z+4,W.y+3)}{const R=ue[0],z=So(1e3)*j,W=z*Math.abs(Math.sin(re)*.9+.1),Q=l.createRadialGradient(R.x,R.y,0,R.x,R.y,z);Q.addColorStop(0,"rgba(90,120,220,.10)"),Q.addColorStop(1,"rgba(90,120,220,0)"),l.save(),l.translate(R.x,R.y),l.scale(1,W/z),l.translate(-R.x,-R.y),l.fillStyle=Q,l.beginPath(),l.arc(R.x,R.y,z,0,Math.PI*2),l.fill(),l.restore(),l.lineWidth=1;for(let oe=1;oe<u.length;oe++){if(u[oe].g!==w)continue;const le=ue[oe],Ae=Fe[oe],Te=Ae.x-le.x,Ce=Ae.y-le.y,Ve=Math.hypot(Te,Ce);if(Ve<3)continue;const st=Math.min(1,70/Ve);l.strokeStyle=`rgba(130,160,240,${.16*Be(le.z)*(.4+.6*st)})`,l.beginPath(),l.moveTo(le.x,le.y),l.lineTo(le.x+Te*st,le.y+Ce*st),l.stroke(),st===1&&(l.fillStyle="rgba(150,175,255,.22)",l.beginPath(),l.arc(Ae.x,Ae.y,1.4,0,Math.PI*2),l.fill())}}const J=$>=0?$:v>=0?v:u[n()]&&u[n()].g===w?n():-1,ce=J>=0?E[J]:new Set;for(const[R,z]of M){if(u[R].g!==w||R===J||z===J)continue;const W=ue[R],Q=ue[z];l.strokeStyle=J>=0?"rgba(110,140,230,.07)":"rgba(110,140,230,.16)",l.lineWidth=1,l.beginPath(),l.moveTo(W.x,W.y),l.lineTo(Q.x,Q.y),l.stroke()}l.font="11px ui-sans-serif,system-ui,sans-serif";for(const[R,z]of M){if(u[R].g!==w||R!==J&&z!==J)continue;const W=ue[R],Q=ue[z];l.lineCap="round",l.strokeStyle="rgba(120,190,255,.22)",l.lineWidth=6,l.beginPath(),l.moveTo(W.x,W.y),l.lineTo(Q.x,Q.y),l.stroke(),l.strokeStyle="rgba(190,228,255,.95)",l.lineWidth=2,l.beginPath(),l.moveTo(W.x,W.y),l.lineTo(Q.x,Q.y),l.stroke();const oe=(W.x+Q.x)/2,le=(W.y+Q.y)/2,Ae=f(u[R],u[z]).toFixed(1)+" ly",Te=l.measureText(Ae).width;l.fillStyle="rgba(4,6,14,.8)",l.fillRect(oe-Te/2-4,le-8,Te+8,15),l.fillStyle="#bfe3ff",l.fillText(Ae,oe-Te/2,le+3)}const he=m[w],x=J>=0&&$+v>-2?`🌌 ${u[J].e.name} · ${ce.size} direct link${ce.size===1?"":"s"}`:`🌌 ${he.name} · ${he.members.length} stars${w?" · ~"+he.dist+" ly away":""}`;if(b.textContent!==x&&(b.textContent=x),J*1e3+v!==xe){xe=J*1e3+v;for(const R of ee.children){const z=Number(R.dataset.i);R.classList.toggle("on",z===J),R.classList.toggle("pin",z===v)}}const T=[],O=u.map((R,z)=>z).filter(R=>u[R].g===w).sort((R,z)=>ue[z].z-ue[R].z);for(const R of O){const z=u[R],W=ue[R],Q=R===J,oe=ce.has(R),le=J>=0&&!Q&&!oe,Ae=Zi[z.e.cls]||"#fff",Te=(Qs[z.e.cls]||4)*(.65+.35*W.f)*(.7+.3*V)*(le?.8:oe||Q?1.15:1),Ce=Be(W.z);l.globalAlpha=(le?.38:1)*Ce*B;const Ve=l.createRadialGradient(W.x,W.y,0,W.x,W.y,Te*4);Ve.addColorStop(0,Ae),Ve.addColorStop(.25,Ae+"66"),Ve.addColorStop(1,Ae+"00"),l.fillStyle=Ve,l.beginPath(),l.arc(W.x,W.y,Te*4,0,Math.PI*2),l.fill(),l.fillStyle="#fff",l.beginPath(),l.arc(W.x,W.y,Te*.55,0,Math.PI*2),l.fill(),z.e.comp&&(l.fillStyle=Ae,l.beginPath(),l.arc(W.x+Te*.9,W.y-Te*.5,Te*.35,0,Math.PI*2),l.fill()),oe&&(l.strokeStyle="rgba(190,228,255,.9)",l.lineWidth=1.4,l.beginPath(),l.arc(W.x,W.y,Te+6,0,Math.PI*2),l.stroke()),z.seed===n()&&(l.strokeStyle="#7fe0ff",l.lineWidth=1.5,l.beginPath(),l.arc(W.x,W.y,Te+9,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(W.x,W.y,Te+14,0,Math.PI*2),l.setLineDash([3,4]),l.stroke(),l.setLineDash([]));const st=Q||oe||z.seed===n();T.push({i:R,r:Te,bold:st,dim:le,da:Ce,prio:Q?1002:z.seed===n()?1001:st?1e3:(Qs[z.e.cls]||4)*10-W.z}),l.globalAlpha=B}T.sort((R,z)=>z.prio-R.prio);const L=[];for(const R of T){const z=u[R.i],W=ue[R.i];l.font=`${R.bold?12.5:10.5}px ui-sans-serif,system-ui,sans-serif`;const Q=z.e.name+(z.seed===n()?"  · you are here":""),oe=l.measureText(Q).width,le=W.x+R.r+8,Ae=W.y,Te=[le-4,Ae-9,le+oe+4,Ae+8];R.prio<1001&&L.some(Ce=>Te[0]<Ce[2]&&Te[2]>Ce[0]&&Te[1]<Ce[3]&&Te[3]>Ce[1])||(L.push(Te),R.bold&&(l.fillStyle="rgba(4,6,14,.8)",l.fillRect(Te[0],Te[1],oe+8,17)),l.globalAlpha=(R.bold?1:(R.dim?.5:.85)*R.da)*B,l.fillStyle="#fff",l.fillText(Q,le,Ae+4),l.globalAlpha=B)}if(C(B),l.globalAlpha=1,q&&q.a>0){const R=l.createRadialGradient(q.x,q.y,0,q.x,q.y,Math.hypot(be,Z)*(.15+.85*q.a));R.addColorStop(0,q.col),R.addColorStop(.35,q.col),R.addColorStop(1,q.col+"00"),l.globalAlpha=Math.min(1,q.a*1.6)*(.5+.5*q.a**3),l.fillStyle=R,l.fillRect(0,0,be,Z),l.globalAlpha=1}Ue()}const Xe={k:0,dir:1,x:0,y:0,col:"#ffffff",ph:0,t:performance.now(),fade:!1},Et=Array.from({length:280},()=>({a:Math.random()*6.2832,u:Math.random(),s:.6+Math.random()*.8,w:.6+Math.random()*1.4})),Wt=Array.from({length:80},()=>({a:Math.random()*6.2832,r:Math.random(),w:8+Math.random()*26})),Tt=document.createElement("canvas"),Mt=Tt.getContext("2d");function H(B){const j=Math.ceil(c.width/4),J=Math.ceil(c.height/4);(Tt.width!==j||Tt.height!==J)&&(Tt.width=j,Tt.height=J);const ce=performance.now()/1e3,he=Math.sin(ce*9.1)*1.6*B,x=Math.sin(ce*7.3+1)*1*B;Mt.globalCompositeOperation="source-over",Mt.clearRect(0,0,j,J),Mt.filter=`blur(${1+2.2*B}px) saturate(${1-.7*B}) contrast(${1+.4*B})`,Mt.drawImage(c,0,0,c.width,c.height,he,x,j,J),Mt.filter="none",Mt.globalCompositeOperation="destination-out";const T=Mt.createRadialGradient(j/2,J/2,Math.min(j,J)*.18,j/2,J/2,Math.hypot(j,J)*.52);T.addColorStop(0,"rgba(0,0,0,1)"),T.addColorStop(1,"rgba(0,0,0,0)"),Mt.fillStyle=T,Mt.fillRect(0,0,j,J),l.save(),l.setTransform(1,0,0,1,0,0);const O=c.width,L=c.height;l.globalAlpha=Math.min(1,B*1.3),l.drawImage(Tt,0,0,O,L);const R=1+.04*B*(.8+.2*Math.sin(ce*5));l.globalAlpha=.4*B,l.drawImage(Tt,O/2*(1-R),L/2*(1-R),O*R,L*R),l.restore()}const Xt=(()=>{const B=document.createElement("canvas");B.width=B.height=128;const j=B.getContext("2d");for(let J=0;J<9;J++){const ce=64+(Math.random()-.5)*50,he=64+(Math.random()-.5)*50,x=24+Math.random()*34,T=j.createRadialGradient(ce,he,0,ce,he,x);T.addColorStop(0,"rgba(255,255,255,0.34)"),T.addColorStop(1,"rgba(255,255,255,0)"),j.fillStyle=T,j.fillRect(0,0,128,128)}return B})(),lt=[document.createElement("canvas"),document.createElement("canvas"),document.createElement("canvas")],ft=["#5a78c8","#a0507a","#4aa0a8"];lt.forEach((B,j)=>{B.width=B.height=128;const J=B.getContext("2d");J.drawImage(Xt,0,0),J.globalCompositeOperation="source-in",J.fillStyle=ft[j],J.fillRect(0,0,128,128)});const Me=Array.from({length:16},(B,j)=>({a:Math.random()*6.2832,u:Math.random(),s:.5+Math.random()*.6,sz:.5+Math.random()*.7,c:j%3}));function gt(B,j,J,ce){l.save(),l.globalCompositeOperation="lighter";for(const he of Me){const x=((he.u+Xe.ph*.5*he.s)%1+1)%1,T=(.3+.9*x*x)*ce,O=(.25+1.5*x)*ce*.5*he.sz,L=Math.sin(Math.PI*x)*.22*B;L<.004||(l.globalAlpha=L,l.drawImage(lt[he.c],j+Math.cos(he.a)*T-O/2,J+Math.sin(he.a)*T-O/2,O,O))}l.restore()}function Ue(){const B=performance.now(),j=Math.min(.05,(B-Xe.t)/1e3);Xe.t=B,Xe.fade&&(Xe.k=Math.max(0,Xe.k-j*1.3));const J=Xe.k;if(J<.004)return;Xe.ph+=Xe.dir*j*(.08+1.9*J*J);const ce=Math.hypot(be,Z)*.62,he=Xe.x,x=Xe.y;H(J),gt(J,he,x,ce),l.save(),l.lineCap="round";const T=l.createRadialGradient(be/2,Z/2,Math.min(be,Z)*.3,be/2,Z/2,Math.hypot(be,Z)*.6);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(40,0,0,${.6*J})`),l.fillStyle=T,l.fillRect(0,0,be,Z),l.globalCompositeOperation="lighter",l.strokeStyle=Xe.col;for(const R of Wt){const z=R.a,W=ce*(.35+.3*R.r),Q=ce*(.9+.15*R.r);l.globalAlpha=.015*J,l.lineWidth=R.w,l.beginPath(),l.moveTo(he+Math.cos(z)*W,x+Math.sin(z)*W),l.lineTo(he+Math.cos(z)*Q,x+Math.sin(z)*Q),l.stroke()}Et.forEach((R,z)=>{const W=((R.u+Xe.ph*R.s)%1+1)%1,Q=Math.max(0,W-(.03+.12*J)*(.25+W)),oe=W*W*ce,le=Q*Q*ce,Ae=Math.cos(R.a),Te=Math.sin(R.a);l.globalAlpha=Math.min(1,J*1.2)*Math.min(1,W*3)*.38,l.strokeStyle=z%3?"#ffffff":Xe.col,l.lineWidth=R.w*(.25+.6*W),l.beginPath(),l.moveTo(he+Ae*le,x+Te*le),l.lineTo(he+Ae*oe,x+Te*oe),l.stroke()});const O=ce*(.05+.3*J*J),L=l.createRadialGradient(he,x,0,he,x,O);L.addColorStop(0,"#fff"),L.addColorStop(.3,Xe.col),L.addColorStop(1,Xe.col+"00"),l.globalAlpha=.05+J*.25,l.fillStyle=L,l.fillRect(he-O,x-O,O*2,O*2),l.restore()}const ze=B=>11+3.2*Math.log2(B.members.length+1);function C(B){const j=performance.now()/1e3,J=[];m.forEach((ce,he)=>{if(he===w)return;const x=D[he],T=ze(ce)*(.75+.25*x.f)*(he===y?1.18:1);l.globalAlpha=B*(he===y?1:.9);const O=l.createRadialGradient(x.x,x.y,0,x.x,x.y,T*3.4);O.addColorStop(0,ce.col+"cc"),O.addColorStop(.3,ce.col+"44"),O.addColorStop(1,ce.col+"00"),l.fillStyle=O,l.beginPath(),l.arc(x.x,x.y,T*3.4,0,Math.PI*2),l.fill();const L=Math.min(14,ce.members.length+3);for(let le=0;le<L;le++){const Ae=le*2.399+he*1.7+j*.12,Te=T*.95*Math.sqrt((le+.5)/L);l.fillStyle=le%3?"#fff":ce.col,l.beginPath(),l.arc(x.x+Math.cos(Ae)*Te,x.y+Math.sin(Ae)*Te*.8,le%4?1.1:1.8,0,Math.PI*2),l.fill()}l.strokeStyle=ce.col+(he===y?"ff":"99"),l.lineWidth=1.2,l.setLineDash([2,5]),l.beginPath(),l.arc(x.x,x.y,T*1.35+Math.sin(j*1.4+he)*1.5,0,Math.PI*2),l.stroke(),l.setLineDash([]),l.font="12px ui-sans-serif,system-ui,sans-serif";const R=ce.name,z=`${ce.members.length} stars · ~${ce.dist} ly`,W=l.measureText(R).width;let Q=x.y+T*1.35+18;const oe=()=>J.some(le=>x.x-W/2-6<le[2]&&x.x+W/2+6>le[0]&&Q-12<le[3]&&Q+20>le[1]);oe()&&(Q=x.y-T*1.35-26,oe()&&(Q=x.y+T*1.35+54)),J.push([x.x-W/2-6,Q-12,x.x+W/2+6,Q+20]),l.fillStyle="rgba(4,6,14,.8)",l.fillRect(x.x-W/2-6,Q-12,W+12,32),l.fillStyle="#fff",l.fillText(R,x.x-W/2,Q),l.font="10px ui-sans-serif,system-ui,sans-serif",l.fillStyle="rgba(255,255,255,.6)",l.fillText(z,x.x-l.measureText(z).width/2,Q+14)}),l.globalAlpha=1}function S(B,j){let J=-1,ce=bo?30:22;for(let he=0;he<u.length;he++){if(u[he].g!==w)continue;const x=Math.hypot(ue[he].x-B,ue[he].y-j);x<ce&&(ce=x,J=he)}return J}function X(B,j){let J=-1,ce=1/0;return m.forEach((he,x)=>{if(x===w)return;const T=Math.hypot(D[x].x-B,D[x].y-j);T<Math.max(30,ze(he)*1.6)&&T<ce&&(ce=T,J=x)}),J}function de(B,j,J){const ce=m[B];p.innerHTML=`<b>${ce.name}</b><br>${ce.members.length} stars · ~${ce.dist} light years away<br><i>${ce.notable.join(" · ")}</i><br><i>click to enter</i>`,p.style.display="block",p.style.left=Math.min(j+16,be-300)+"px",p.style.top=Math.min(J+14,Z-110)+"px"}function se(B,j,J){if(B<0){p.style.display="none";return}const ce=u[B],he=ce.e,x=ce.seed===n();p.innerHTML=`<b>${he.name}</b><br>${he.spec}<br><i>${he.d?he.d+" light years from the sun":"home"}</i>`+(x?"<br><i>current system</i>":`<br><i>${bo?"tap again":"click"} to travel</i>`),p.style.display="block",p.style.left=Math.min(j+16,be-260)+"px",p.style.top=Math.min(J+14,Z-90)+"px"}function pe(){Se=Math.min(window.devicePixelRatio||1,2),be=window.innerWidth,Z=window.innerHeight,c.width=be*Se,c.height=Z*Se}const ve=B=>B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2;function te(B,j,J=ve,ce){const he={cx:P,cy:N,cz:k,zoom:V},x=performance.now();return new Promise(T=>{K=O=>{const L=Math.min(1,(O-x)/j),R=J(L);P=he.cx+(B.cx-he.cx)*R,N=he.cy+(B.cy-he.cy)*R,k=he.cz+(B.cz-he.cz)*R,V=Math.exp(Math.log(he.zoom)+(Math.log(B.zoom)-Math.log(he.zoom))*R),ce?.(L),L>=1&&(K=null,T())}})}const ne=B=>{const j=m[B];return{cx:j.x,cy:j.y,cz:j.z,zoom:Math.max(.5,Math.min(9,3.4/j.r))}},me=r.querySelector(".back"),U=r.querySelector(".list"),ae=r.querySelector(".lhead"),ee=r.querySelector(".items");let xe=-2,ge=-1,_e=-1;U.classList.toggle("shut",window.innerWidth<=720),ae.addEventListener("click",()=>U.classList.toggle("shut"));function Ie(){const B=m[w];ae.textContent=`${B.name} · ${B.members.length} ☰`,!(ge===w&&_e===n())&&(ge=w,_e=n(),xe=-2,ee.innerHTML=[...B.members].sort((j,J)=>u[j].e.d-u[J].e.d).map(j=>{const J=u[j].e,ce=Zi[J.cls]||"#fff",he=u[j].seed===n();return`<div data-i="${j}"${he?' class="here"':""}><i style="background:${ce};box-shadow:0 0 5px ${ce}"></i><span>${J.name}</span><em>${he?"here":J.d?J.d+" ly":""}</em></div>`}).join(""),ee.scrollTop=0)}ee.addEventListener("pointermove",B=>{const j=B.target.closest("[data-i]");et=performance.now(),j&&!F&&B.pointerType!=="touch"&&($=Number(j.dataset.i),y=-1,p.style.display="none")}),ee.addEventListener("pointerleave",()=>{$=-1}),ee.addEventListener("click",B=>{const j=B.target.closest("[data-i]");if(!j||F)return;const J=Number(j.dataset.i);if(et=performance.now(),v===J&&u[J].seed!==n()){ki(J);return}$=-1,ra(J),window.innerWidth<=720&&(U.classList.add("shut"),Hi=J)});const qe=()=>{me.style.display=w===0?"none":"block",Ie()};function fe(B){return B===w||F?Promise.resolve():(w=B,A=0,v=-1,$=-1,y=-1,p.style.display="none",qe(),te(ne(B),1100))}const Oe=B=>{ie&&(K?.(B),A=Math.min(1,A+.045),!ye&&!F&&$<0&&B-et>2500&&(G+=7e-4),mt(),Re=requestAnimationFrame(Oe))};let Ye=0,Ee=!1,at=null,Rt=!1;const Zt=B=>{if(s.classList.toggle("open",B),clearTimeout(Y),Ee=!B,B){Ye=performance.now(),ie=!0,F=!1,q=null,$=-1,p.style.display="none",r.classList.add("open"),pe(),cancelAnimationFrame(Re);const j=u[n()];w=j?j.g:0,v=-1,y=-1,A=1,gn.value="",yi(),qe(),P=j?j.x:0,N=j?j.y:0,k=j?j.z:0,V=j?9:2.5,Re=requestAnimationFrame(Oe),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add("show")));const J=j&&ue[j.i??n()];Xe.x=J?J.x:be/2,Xe.y=J?J.y:Z/2,Xe.dir=-1,Xe.fade=!1,Xe.col="#9fd0ff",Xe.k=.9,at=te(ne(w),1500,ve,ce=>{Xe.k=.9*Math.pow(1-ce,1.5)})}else r.classList.remove("show"),Y=setTimeout(()=>{ie=!1,r.classList.remove("open"),cancelAnimationFrame(Re),q=null},750)};async function ki(B){F=!0,p.style.display="none";const j=u[B],J=Zi[j.e.cls]||"#ffffff";Xe.dir=1,Xe.fade=!1,Xe.col=J,await te({cx:j.x,cy:j.y,cz:j.z,zoom:14},1300,ce=>ce*ce*(3-2*ce),ce=>{const he=ue[B];Xe.x=he?he.x:be/2,Xe.y=he?he.y:Z/2,Xe.k=Math.min(1,Math.max(0,(ce-.1)/.75)),q={x:he?he.x:be/2,y:he?he.y:Z/2,col:Zi[j.e.cls]||"#ffffff",a:Math.max(0,(ce-.55)/.45)}}),await e(j.seed),q.a=1,Xe.k=1,Xe.fade=!0,Zt(!1)}async function Fa(){Rt=!0;try{Zt(!0),F=!0,await at;const B=u[0].g;B!==w&&(w=B,A=0,qe(),await te(ne(B),700)),await ki(0)}finally{Rt=!1}}const Vn=new Map;let Si=0,Hi=-1;const Wn=()=>{const[B,j]=[...Vn.values()];return Math.hypot(B[0]-j[0],B[1]-j[1])};c.addEventListener("pointerdown",B=>{if(et=performance.now(),!F){if(Vn.set(B.pointerId,[B.clientX,B.clientY]),c.setPointerCapture(B.pointerId),Vn.size===2){Si=Wn(),ye=null,De=99;return}ye=[B.clientX,B.clientY],De=0,c.classList.add("drag")}}),c.addEventListener("pointermove",B=>{if(et=performance.now(),Vn.has(B.pointerId)&&Vn.set(B.pointerId,[B.clientX,B.clientY]),Vn.size===2&&Si>0&&!F){const J=Wn();V=Math.max(.4,Math.min(14,V*J/Si)),Si=J;return}if(ye){const J=B.clientX-ye[0],ce=B.clientY-ye[1];De+=Math.abs(J)+Math.abs(ce),G+=J*.006,re=Math.max(-1.45,Math.min(1.45,re+ce*.006)),ye=[B.clientX,B.clientY]}if(F||B.pointerType==="touch")return;$=S(B.clientX,B.clientY),y=$<0?X(B.clientX,B.clientY):-1;const j=$>=0&&u[$].seed!==n()||y>=0;c.style.cursor=j?"pointer":ye?"grabbing":"grab",y>=0?de(y,B.clientX,B.clientY):se($,B.clientX,B.clientY)});const sa=B=>{const j=Vn.size;return Vn.delete(B.pointerId),j>=2?(Si=0,ye=null,!0):(c.classList.remove("drag"),ye=null,!1)};c.addEventListener("pointercancel",sa),c.addEventListener("pointerup",B=>{if(sa(B)||De>(B.pointerType==="touch"?12:6)||F)return;const j=S(B.clientX,B.clientY);if(j>=0){if(B.pointerType==="touch"&&Hi!==j){Hi=j,$=j,v=j,se(j,B.clientX,B.clientY);return}u[j].seed!==n()&&ki(j);return}Hi=-1,$=-1,p.style.display="none";const J=X(B.clientX,B.clientY);J>=0?fe(J):v=-1}),c.addEventListener("wheel",B=>{B.preventDefault(),et=performance.now(),!F&&(V=Math.max(.4,Math.min(14,V*Math.exp(-B.deltaY*.001))))},{passive:!1});const gn=r.querySelector(".search input"),Gi=r.querySelector(".results");let vn=[],bi=0;function yi(){Gi.style.display="none",vn=[]}function wi(){Gi.innerHTML=vn.map((B,j)=>{const J=u[B].e;return`<div data-i="${B}" class="${j===bi?"on":""}"><b>${J.name}</b><i>${J.spec}${J.d?" · "+J.d+" ly":""} · ${m[u[B].g].name}</i></div>`}).join(""),Gi.style.display=vn.length?"block":"none"}function ys(){const B=gn.value.trim().toLowerCase();if(!B){yi();return}const j=J=>{const ce=J.e.name,he=J.e.spec.toLowerCase();return ce.startsWith(B)?0:ce.split(/[\s-]/).some(x=>x.startsWith(B))?1:ce.includes(B)?2:he.includes(B)?3:9};vn=u.map((J,ce)=>[j(J),J.e.d,ce]).filter(J=>J[0]<9).sort((J,ce)=>J[0]-ce[0]||J[1]-ce[1]).slice(0,8).map(J=>J[2]),bi=0,wi()}async function ra(B){yi(),gn.blur();const j=u[B];F||(v=B,$=-1,p.style.display="none",j.g!==w&&(w=j.g,A=0,qe()),await te({cx:j.x,cy:j.y,cz:j.z,zoom:Math.max(3,Math.min(9,4.4/m[j.g].r*2.2))},1100))}return gn.addEventListener("input",ys),gn.addEventListener("focus",ys),gn.addEventListener("keydown",B=>{B.stopPropagation(),B.key==="ArrowDown"||B.key==="ArrowUp"?(B.preventDefault(),vn.length&&(bi=(bi+(B.key==="ArrowDown"?1:vn.length-1))%vn.length,wi())):B.key==="Enter"?vn.length&&ra(vn[bi]):B.key==="Escape"&&(gn.value?(gn.value="",yi()):gn.blur())}),Gi.addEventListener("pointerdown",B=>{const j=B.target.closest("[data-i]");j&&(B.preventDefault(),ra(Number(j.dataset.i)))}),gn.addEventListener("blur",()=>setTimeout(yi,120)),me.addEventListener("click",()=>fe(0)),r.querySelector(".close").addEventListener("click",()=>Zt(!1)),s.addEventListener("click",()=>{Rt||Zt(!ie)}),window.addEventListener("keydown",B=>{B.target&&/input|textarea/i.test(B.target.tagName)||F||document.body.classList.contains("intro")||(B.key==="/"?(B.preventDefault(),ie||Zt(!0),gn.focus()):B.key==="m"||B.key==="M"?Zt(!ie):B.key==="Escape"&&ie?w!==0?fe(0):Zt(!1):B.key==="Backspace"&&ie&&w!==0&&fe(0))}),window.addEventListener("resize",()=>{ie&&pe()}),{setOpen:Zt,dive:ki,isOpen:()=>ie,isCovering:()=>ie&&!Ee&&performance.now()-Ye>900}}class zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const d1=new md(-1,1,1,-1,0,1);class h1 extends Vt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const f1=new h1;class bs{constructor(e){this._mesh=new yt(f1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cc extends zi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tn.clone(e.uniforms),this.material=new je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function p1(i){const e=new cc({uniforms:{tDiffuse:{value:null},uSun:{value:new Le(.5,.5)},uVis:{value:0},uAspect:{value:1},uFlare:{value:1},uGrade:{value:1},uTime:{value:0},uRes:{value:new Le(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`}),t=new I,n=new I,a=new I;let s=0;return{pass:e,update(r,o,d,c,l=1){t.copy(i).project(r);const p=t.z<1,u=Math.max(Math.abs(t.x),Math.abs(t.y));let f=p?1-Pt.smoothstep(u,.9,1.7):0;const g=1-Pt.smoothstep(Math.hypot(t.x,t.y),.05,1.1);f*=(.06+.94*g*g)*l,n.copy(i).sub(r.position);const _=n.length();n.divideScalar(_);for(const h of c){a.copy(h.pos).sub(r.position);const M=a.dot(n);if(!(M<0||M>_)&&a.addScaledVector(n,-M).length()<h.radius){f=0;break}}s+=(f-s)*(1-Math.exp(-d*8));const m=e.uniforms;m.uSun.value.set(t.x*.5+.5,t.y*.5+.5),m.uVis.value=s,m.uTime.value=o,m.uAspect.value=r.aspect},setSize(r,o){e.uniforms.uRes.value.set(r,o)}}}const di=12;function m1(){const i=new cc({uniforms:{tDiffuse:{value:null},uAspect:{value:1},uCount:{value:0},uDisc:{value:Array.from({length:di},()=>new rt)},uZM:{value:Array.from({length:di},()=>new Le)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      #define N ${di}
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
      }`});i.enabled=!1;const e=new I,t=[];let n=0;return{pass:i,update(a,s,r,o,d){if(n+=((d&&o?1:0)-n)*(1-Math.exp(-s*4)),n<.02||!o){i.enabled=!1;return}const c=Math.tan(Pt.degToRad(a.fov)/2),l=a.position.distanceTo(o);e.copy(o).project(a);const p=e.x*.5+.5,u=e.y*.5+.5;let f=0,g=l*.15;for(const b of r)b.pos.distanceToSquared(o)<b.r*b.r&&l>b.r&&(g=b.r,f=.5*b.r/(Math.sqrt(l*l-b.r*b.r)*c));const _=Pt.smoothstep(f,.05,.3);if(_*n<.02){i.enabled=!1;return}let m=0,h=!1;for(const b of r){const w=a.position.distanceTo(b.pos);if(w<=b.r*1.02||(e.copy(b.pos).project(a),e.z>1))continue;const A=.5*b.r/(Math.sqrt(w*w-b.r*b.r)*c),v=A*b.reach+.01;if(A<7e-4||Math.abs(e.x)>1+2*v/a.aspect||Math.abs(e.y)>1+2*v)continue;const y=e.x*.5+.5,D=e.y*.5+.5,P=Math.hypot((y-p)*a.aspect,D-u);let N=Math.max(Pt.clamp(1-l/(w-b.r),0,1),Pt.clamp((w-l-g)/(4*g),0,1));if(N>0&&P+A<f)continue;N*=.006*n*_*(1-Pt.smoothstep(P-f-A,.02,.22)),N=Math.min(N,.0012+2.5*A);const k=t[m++]??={};k.x=y,k.y=D,k.d=w,k.coc=N,k.rad=A,k.reach=N>4e-4?b.reach:1,N>4e-4&&(h=!0)}if(!h){i.enabled=!1;return}if(t.length=m,t.sort((b,w)=>w.rad-b.rad),m>di){let b=1;for(let w=di;w<m&&b<di;w++)if(t[w].coc>4e-4){for(;b<di&&(t[b].coc>4e-4||t[b].rad>.02);)b++;b<di&&(t[b++]=t[w])}}const M=i.uniforms,E=Math.min(m,di);for(let b=0;b<E;b++){const w=t[b];M.uDisc.value[b].set(w.x,w.y,w.rad,w.coc),M.uZM.value[b].set(w.d,w.reach)}M.uCount.value=E,M.uAspect.value=a.aspect,i.enabled=!0}}}const Iu="starling.settings",g1=`
#gear,#musicBtn{width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#gear:hover,#gear.open,#musicBtn:hover{opacity:1}
#musicBtn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#musicBtn .off,#musicBtn.muted .on{display:none}
#musicBtn.muted .off{display:inline}
#musicBtn.muted{opacity:.5}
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
`,v1='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';function x1(i){let e=null;const t=document.createElement("style");t.textContent=g1,document.head.appendChild(t);let n={};try{n=JSON.parse(localStorage.getItem(Iu))||{}}catch{}const a={},s={},r=()=>{try{localStorage.setItem(Iu,JSON.stringify(a))}catch{}},o=document.createElement("button");o.id="gear",o.title="settings: sound, quality and effects",o.innerHTML=v1;const d=document.createElement("div");d.id="panel";const c=document.createElement("div");c.id="fps",(document.getElementById("smBar")??document.body).append(o),document.body.append(d,c),o.addEventListener("click",()=>{d.classList.toggle("open"),o.classList.toggle("open")});for(const f of i){if(f.type==="seed"){const h=document.createElement("div");h.className="seed",h.innerHTML=`<span class="nm">${f.name}</span><button title="previous">‹</button><input type="number" min="0" value="${f.seed}"><button title="next">›</button><button title="random">↻</button>`;const[M,E,b]=h.querySelectorAll("button"),w=h.querySelector("input");M.addEventListener("click",()=>f.go(Math.max(0,f.seed-1))),E.addEventListener("click",()=>f.go(f.seed+1)),b.addEventListener("click",()=>f.go(1+Math.floor(Math.random()*99999))),w.addEventListener("change",()=>f.go(Math.max(0,Math.floor(Number(w.value))||0))),e={it:f,nm:h.querySelector(".nm"),inp:w},d.append(h);continue}if(f.type==="sep"){d.insertAdjacentHTML("beforeend",'<div class="sep"></div>');continue}const g=n[f.key]??f.value;a[f.key]=g;const _=document.createElement("div");_.className="row",_.innerHTML=`<span>${f.label}</span>`;const m=(h,M)=>{a[f.key]=h,f.apply(h),f.key!=="preset"&&!f.aside&&!M&&s.preset&&a.preset!=="custom"&&(a.preset="custom",s.preset.setUI("custom")),r()};if(f.type==="toggle"){const h=document.createElement("div");h.className="sw"+(g?" on":""),h.addEventListener("click",()=>{h.classList.toggle("on"),m(h.classList.contains("on"))}),_.append(h),s[f.key]={item:f,set:m,setUI:M=>h.classList.toggle("on",!!M)}}else if(f.type==="select"){const h=document.createElement("select");h.innerHTML=f.options.map(([M,E])=>`<option value="${M}">${E}</option>`).join(""),h.value=String(g),h.addEventListener("change",()=>m(isNaN(Number(h.value))?h.value:Number(h.value))),_.append(h),f.key==="preset"&&_.classList.add("q"),s[f.key]={item:f,set:m,setUI:M=>{h.value=String(M)}}}else{const h=document.createElement("input");h.type="range",h.min=f.min,h.max=f.max,h.step=f.step,h.value=g,h.addEventListener("input",()=>m(Number(h.value))),_.append(h),s[f.key]={item:f,set:m,setUI:M=>{h.value=M}}}d.append(_),f.apply(g,!0)}let l=0,p=performance.now(),u=!1;return{set(f,g){const _=s[f];_&&(_.setUI(g),_.set(g,!0))},setSystem(f,g){e&&(e.it.seed=f,e.inp.value=f,e.nm.textContent=g)},showFps(f){u=f,c.style.display=f?"block":"none"},tick(){l++;const f=performance.now();f-p>=500&&(u&&(c.textContent=`${Math.round(l*1e3/(f-p))} fps  ${((f-p)/l).toFixed(1)} ms`),l=0,p=f)}}}const _1=`
#fsBtn{width:38px;height:38px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);padding:0;
  color:#fff;opacity:.7;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:6;transition:opacity .2s}
#fsBtn:hover{opacity:1}
#fsBtn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#fsBtn .exit{display:none}
#fsBtn.on .enter{display:none}
#fsBtn.on .exit{display:block}
`;function M1(){const i=document.documentElement,e=i.requestFullscreen||i.webkitRequestFullscreen;if(!e)return null;const t=()=>document.fullscreenElement||document.webkitFullscreenElement,n=document.createElement("style");n.textContent=_1,document.head.appendChild(n);const a=document.createElement("button");a.id="fsBtn",a.type="button",a.title="fullscreen (f)",a.setAttribute("aria-label","toggle fullscreen"),a.innerHTML=`
    <svg class="enter" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>
    <svg class="exit" viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,(document.getElementById("smBar")??document.body).appendChild(a);const s=()=>{t()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):e.call(i)},r=()=>a.classList.toggle("on",!!t());return a.addEventListener("click",s),document.addEventListener("fullscreenchange",r),document.addEventListener("webkitfullscreenchange",r),window.addEventListener("keydown",o=>{o.key!=="f"||o.ctrlKey||o.metaKey||o.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(o.target.tagName)||s()}),{toggle:s}}function S1(){const i=document.getElementById("boot"),e=i?.querySelector(".bar i"),t=i?.querySelector(".step");let n=!1;const a=r=>{n||!i||(i.classList.add("fail"),t&&(t.textContent=r))},s=()=>a("Something went wrong while loading. Reload to try again.");return window.addEventListener("error",s),window.addEventListener("unhandledrejection",s),{set(r,o){e&&(e.style.transform=`scaleX(${Math.max(.03,Math.min(1,r))})`),o&&t&&!i.classList.contains("fail")&&(t.textContent=o)},paint:()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),fail:a,ready(){return n=!0,window.removeEventListener("error",s),window.removeEventListener("unhandledrejection",s),i?new Promise(r=>{setTimeout(()=>{i.classList.add("swap"),setTimeout(()=>{i.classList.add("title"),i.classList.remove("swap");const o=i.querySelector(".enter"),d=()=>{window.removeEventListener("keydown",c),r()},c=l=>{(l.key==="Enter"||l.key===" ")&&!l.target.closest?.("#smBar, #panel, #about")&&(l.preventDefault(),d())};o?.addEventListener("click",d,{once:!0}),window.addEventListener("keydown",c),o?.focus({preventScroll:!0}),o||r()},520)},Math.max(0,1300-performance.now()))}):Promise.resolve()},done(){i&&(i.classList.add("done"),setTimeout(()=>i.remove(),1800))}}}const b1=`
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
`;function y1(){const i=document.getElementById("smBar");if(!i)return null;const e=document.createElement("style");e.textContent=b1,document.head.appendChild(e);const t=window.matchMedia?.("(pointer: coarse)").matches,n=document.createElement("button");n.id="aboutBtn",n.type="button",n.textContent="?",n.title="about and controls",n.setAttribute("aria-label","About and controls"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","about"),i.append(n);const a=document.createElement("div");a.id="about",a.hidden=!0,a.innerHTML='<b class="t">Starling</b><div class="by">made by <a href="https://github.com/madhuravius" target="_blank" rel="noopener">madhuravius</a> + Claude</div><p>A real-time model of the Solar System and 80 nearby stars to look around in. It is an engine demo, not a game.</p><h2>Getting around</h2><ul>'+(t?"<li><b>Look</b> Drag to orbit, pinch to zoom.</li><li><b>Go</b> Tap a world or its name to fly there.</li><li><b>Buttons</b> 🌍 home · ☉ whole system · 🌌 star map · ⚙ sound, quality and effects.</li><li><b>Star map</b> Tap a cluster to open it. Tap a star, then tap it again to travel.</li><li><b>Time</b> The slider at the bottom runs it from paused to 16×.</li>":"<li><b>Look</b> Drag to orbit, scroll to zoom.</li><li><b>Go</b> Click a world or its name to fly there. <kbd>0</kbd>-<kbd>9</kbd> also pick one.</li><li><b>Whole system</b> <kbd>S</kbd>, or the ☉ button.</li><li><b>Star map</b> <kbd>M</kbd>, or keep zooming out. Click a star to travel; <kbd>/</kbd> searches.</li><li><b>Time</b> <kbd>[</kbd> <kbd>]</kbd> or the slider, from paused to 16×.</li><li><b>Also</b> 🌍 goes home, <kbd>F</kbd> is fullscreen, ⚙ has sound, quality and effects.</li>")+`</ul><h2>What is real</h2><p class="small">The Solar System's planets and 33 of its moons, with real mass ratios and compressed distances. The night sky seen from the Sun. The nearby stars, at their real positions and types. Planets around other stars, and the nebula skies there, are invented.</p><h2>Credits</h2><p class="small">Earth, Moon and Mars surface maps: NASA and USGS imagery, public domain. Rendering: three.js (MIT). Everything else is generated in your browser; nothing is fetched from anywhere else.</p><p class="small">Music: “New Direction” by Kevin MacLeod (<a href="https://incompetech.com" target="_blank" rel="noopener">incompetech.com</a>), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Creative Commons Attribution 4.0</a>. Shortened here so it loops. Turn it off in ⚙.</p>`,document.body.appendChild(a);const s=r=>{r!==!a.hidden&&(a.hidden=!r,n.setAttribute("aria-expanded",String(r)),r&&(document.getElementById("panel")?.classList.remove("open"),document.getElementById("gear")?.classList.remove("open")))};return n.addEventListener("click",r=>{r.stopPropagation(),n.blur(),s(a.hidden)}),document.addEventListener("pointerdown",r=>{!a.hidden&&!r.target.closest?.("#about, #aboutBtn")&&s(!1)},!0),window.addEventListener("keydown",r=>{r.key==="Escape"&&!a.hidden?s(!1):r.key==="?"&&!document.querySelector("#sm.open")&&!/^(INPUT|TEXTAREA|SELECT)$/.test(r.target?.tagName)&&s(a.hidden)}),{set:s,isOpen:()=>!a.hidden}}const w1=8;function E1(i){let e=!0,t=.5,n=!1,a=null,s=null,r=0,o=0,d=!1;const c=[],l=new Set,p=()=>t*t,u=()=>n&&e&&!document.hidden;function f(){const h=window.AudioContext||window.webkitAudioContext;try{a=new h,s=a.createGain(),s.gain.value=0,s.connect(a.destination)}catch{a=null}for(let M=0;M<2;M++){const E=new Audio;E.preload="auto",E.src=i,a&&a.createMediaElementSource(E).connect(s),E.addEventListener("timeupdate",()=>{if(M!==r||!E.duration||E.duration-E.currentTime>w1)return;r=1-M;const b=c[r];b.currentTime=0,l.add(b),u()&&b.play().catch(()=>{})}),E.addEventListener("ended",()=>l.delete(E)),c.push(E)}l.add(c[0])}function g(h,M){if(s)s.gain.setTargetAtTime(h,a.currentTime,M?.05:.25);else for(const E of c)E.volume=h}function _(){if(d)return;d=!0;const h=()=>{d=!1,window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",h,!0),m()};window.addEventListener("pointerdown",h,!0),window.addEventListener("keydown",h,!0)}function m(){if(clearTimeout(o),u()){c.length||f(),a?.resume?.().catch(()=>{});for(const h of l)h.paused&&h.play().catch(_);g(p())}else c.length&&(g(0),o=setTimeout(()=>{if(!u())for(const h of c)h.pause()},900))}return document.addEventListener("visibilitychange",m),{start(){n=!0,m()},setOn(h){e=!!h,m()},setVolume(h){t=Math.max(0,Math.min(1,h)),u()&&c.length&&g(p(),!0)}}}const $i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ou extends zi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class T1 extends zi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class A1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Le);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cc($i),this.copyPass.material.blending=dn,this.timer=new gd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ou!==void 0&&(r instanceof Ou?n=!0:r instanceof T1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class R1 extends zi{constructor(e,t,n=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,n){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const C1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class La extends zi{constructor(e,t=1,n,a){super(),this.strength=t,this.radius=n,this.threshold=a,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(s,r,{type:Nt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const p=new Ft(s,r,{type:Nt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+l,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const u=new Ft(s,r,{type:Nt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+l,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}const o=C1;this.highPassUniforms=Tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const d=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(d[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Le(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tn.clone($i.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,premultipliedAlpha:!0,blending:Ln,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new tc,this._fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(n,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,a),this.renderTargetsVertical[s].setSize(n,a),this.separableBlurMaterials[s].uniforms.invSize.value=new Le(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(e,t,n,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this._fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[d].uniforms.direction.value=La.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[d]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=La.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[d]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[d];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const a=[],s=[];for(let r=1;r<e;r+=2){const o=t[r],d=r+1<e?t[r+1]:0,c=o+d;a.push((r*o+(r+1)*d)/c),s.push(c)}return new je({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}La.BlurDirectionX=new Le(1,0);La.BlurDirectionY=new Le(0,1);const $s={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ht},cameraProjectionMatrixInverse:{value:new ht},cameraWorldMatrix:{value:new ht},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},er={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function P1(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=L1(e),n=t.length,a=new Uint8Array(n*4);for(let r=0;r<n;++r){const o=t[r],d=2*Math.PI*o/n,c=new I(Math.cos(d),Math.sin(d),0).normalize();a[r*4]=(c.x*.5+.5)*255,a[r*4+1]=(c.y*.5+.5)*255,a[r*4+2]=127,a[r*4+3]=255}const s=new xs(a,e,e);return s.wrapS=Mi,s.wrapT=Mi,s.needsUpdate=!0,s}function L1(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let a=Math.floor(e/2),s=e-1;for(let r=1;r<=t;){if(a===-1&&s===e?(s=e-2,a=0):(s===e&&(s=0),a<0&&(a=e-1)),n[a*e+s]!==0){s-=2,a++;continue}else n[a*e+s]=r++;s++,a--}return n}const tr={defines:{SAMPLES:16,SAMPLE_VECTORS:$d(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Le},cameraProjectionMatrixInverse:{value:new ht},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function $d(i,e,t){const n=D1(i,e,t);let a="vec3[SAMPLES](";for(let s=0;s<i;s++){const r=n[s];a+=`vec3(${r.x}, ${r.y}, ${r.z})${s<i-1?",":")"}`}return a}function D1(i,e,t){const n=[];for(let a=0;a<i;a++){const s=2*Math.PI*e*a/i,r=Math.pow(a/(i-1),t);n.push(new I(Math.cos(s),Math.sin(s),r))}return n}class N1{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,a,s;const r=.5*(Math.sqrt(3)-1),o=(e+t)*r,d=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,p=(d+c)*l,u=d-p,f=c-p,g=e-u,_=t-f;let m,h;g>_?(m=1,h=0):(m=0,h=1);const M=g-m+l,E=_-h+l,b=g-1+2*l,w=_-1+2*l,A=d&255,v=c&255,y=this.perm[A+this.perm[v]]%12,D=this.perm[A+m+this.perm[v+h]]%12,P=this.perm[A+1+this.perm[v+1]]%12;let N=.5-g*g-_*_;N<0?n=0:(N*=N,n=N*N*this._dot(this.grad3[y],g,_));let k=.5-M*M-E*E;k<0?a=0:(k*=k,a=k*k*this._dot(this.grad3[D],M,E));let q=.5-b*b-w*w;return q<0?s=0:(q*=q,s=q*q*this._dot(this.grad3[P],b,w)),70*(n+a+s)}noise3d(e,t,n){let a,s,r,o;const c=(e+t+n)*.3333333333333333,l=Math.floor(e+c),p=Math.floor(t+c),u=Math.floor(n+c),f=1/6,g=(l+p+u)*f,_=l-g,m=p-g,h=u-g,M=e-_,E=t-m,b=n-h;let w,A,v,y,D,P;M>=E?E>=b?(w=1,A=0,v=0,y=1,D=1,P=0):M>=b?(w=1,A=0,v=0,y=1,D=0,P=1):(w=0,A=0,v=1,y=1,D=0,P=1):E<b?(w=0,A=0,v=1,y=0,D=1,P=1):M<b?(w=0,A=1,v=0,y=0,D=1,P=1):(w=0,A=1,v=0,y=1,D=1,P=0);const N=M-w+f,k=E-A+f,q=b-v+f,F=M-y+2*f,K=E-D+2*f,Y=b-P+2*f,G=M-1+3*f,re=E-1+3*f,V=b-1+3*f,$=l&255,ie=p&255,Re=u&255,be=this.perm[$+this.perm[ie+this.perm[Re]]]%12,Z=this.perm[$+w+this.perm[ie+A+this.perm[Re+v]]]%12,Se=this.perm[$+y+this.perm[ie+D+this.perm[Re+P]]]%12,ye=this.perm[$+1+this.perm[ie+1+this.perm[Re+1]]]%12;let De=.6-M*M-E*E-b*b;De<0?a=0:(De*=De,a=De*De*this._dot3(this.grad3[be],M,E,b));let ue=.6-N*N-k*k-q*q;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[Z],N,k,q));let Fe=.6-F*F-K*K-Y*Y;Fe<0?r=0:(Fe*=Fe,r=Fe*Fe*this._dot3(this.grad3[Se],F,K,Y));let et=.6-G*G-re*re-V*V;return et<0?o=0:(et*=et,o=et*et*this._dot3(this.grad3[ye],G,re,V)),32*(a+s+r+o)}noise4d(e,t,n,a){const s=this.grad4,r=this.simplex,o=this.perm,d=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let l,p,u,f,g;const _=(e+t+n+a)*d,m=Math.floor(e+_),h=Math.floor(t+_),M=Math.floor(n+_),E=Math.floor(a+_),b=(m+h+M+E)*c,w=m-b,A=h-b,v=M-b,y=E-b,D=e-w,P=t-A,N=n-v,k=a-y,q=D>P?32:0,F=D>N?16:0,K=P>N?8:0,Y=D>k?4:0,G=P>k?2:0,re=N>k?1:0,V=q+F+K+Y+G+re,$=r[V][0]>=3?1:0,ie=r[V][1]>=3?1:0,Re=r[V][2]>=3?1:0,be=r[V][3]>=3?1:0,Z=r[V][0]>=2?1:0,Se=r[V][1]>=2?1:0,ye=r[V][2]>=2?1:0,De=r[V][3]>=2?1:0,ue=r[V][0]>=1?1:0,Fe=r[V][1]>=1?1:0,et=r[V][2]>=1?1:0,Be=r[V][3]>=1?1:0,$e=D-$+c,nt=P-ie+c,Ke=N-Re+c,wt=k-be+c,bt=D-Z+2*c,Ut=P-Se+2*c,mt=N-ye+2*c,Xe=k-De+2*c,Et=D-ue+3*c,Wt=P-Fe+3*c,Tt=N-et+3*c,Mt=k-Be+3*c,H=D-1+4*c,Xt=P-1+4*c,lt=N-1+4*c,ft=k-1+4*c,Me=m&255,gt=h&255,Ue=M&255,ze=E&255,C=o[Me+o[gt+o[Ue+o[ze]]]]%32,S=o[Me+$+o[gt+ie+o[Ue+Re+o[ze+be]]]]%32,X=o[Me+Z+o[gt+Se+o[Ue+ye+o[ze+De]]]]%32,de=o[Me+ue+o[gt+Fe+o[Ue+et+o[ze+Be]]]]%32,se=o[Me+1+o[gt+1+o[Ue+1+o[ze+1]]]]%32;let pe=.6-D*D-P*P-N*N-k*k;pe<0?l=0:(pe*=pe,l=pe*pe*this._dot4(s[C],D,P,N,k));let ve=.6-$e*$e-nt*nt-Ke*Ke-wt*wt;ve<0?p=0:(ve*=ve,p=ve*ve*this._dot4(s[S],$e,nt,Ke,wt));let te=.6-bt*bt-Ut*Ut-mt*mt-Xe*Xe;te<0?u=0:(te*=te,u=te*te*this._dot4(s[X],bt,Ut,mt,Xe));let ne=.6-Et*Et-Wt*Wt-Tt*Tt-Mt*Mt;ne<0?f=0:(ne*=ne,f=ne*ne*this._dot4(s[de],Et,Wt,Tt,Mt));let me=.6-H*H-Xt*Xt-lt*lt-ft*ft;return me<0?g=0:(me*=me,g=me*me*this._dot4(s[se],H,Xt,lt,ft)),27*(l+p+u+f+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,a){return e[0]*t+e[1]*n+e[2]*a}_dot4(e,t,n,a,s){return e[0]*t+e[1]*n+e[2]*a+e[3]*s}}class Kn extends zi{constructor(e,t,n=512,a=512,s,r,o){super(),this.width=n,this.height=a,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=P1(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ft(this.width,this.height,{type:Nt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new je({defines:Object.assign({},$s.defines),uniforms:Tn.clone($s.uniforms),vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=dn,this.pdMaterial=new je({defines:Object.assign({},tr.defines),uniforms:Tn.clone(tr.uniforms),vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new je({defines:Object.assign({},er.defines),uniforms:Tn.clone(er.uniforms),vertexShader:er.vertexShader,fragmentShader:er.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new je({uniforms:Tn.clone($i.uniforms),vertexShader:$i.vertexShader,fragmentShader:$i.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Do,blendDst:ja,blendEquation:Zn,blendSrcAlpha:Lo,blendDstAlpha:ja,blendEquationAlpha:Zn}),this.blendMaterial=new je({uniforms:Tn.clone(yo.uniforms),vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ol,blendSrc:Do,blendDst:ja,blendEquation:Zn,blendSrcAlpha:Lo,blendDstAlpha:ja,blendEquationAlpha:Zn}),this._fsQuad=new bs(null),this._originalClearColor=new Ze,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const a=new na;a.format=gi,a.type=ta,this.normalRenderTarget=new Ft(this.width,this.height,{minFilter:Dt,magFilter:Dt,type:Nt,depthTexture:a})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$d(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Kn.OUTPUT.Off:break;case Kn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Kn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Kn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Kn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Kn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Kn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,a,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,n,a,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,a=t.clearColor||a,s=t.clearAlpha||s,a!=null&&(e.setClearColor(a),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new N1,n=e*e*4,a=new Uint8Array(n);for(let r=0;r<e;r++)for(let o=0;o<e;o++){const d=r,c=o;a[(r*e+o)*4]=(t.noise(d,c)*.5+.5)*255,a[(r*e+o)*4+1]=(t.noise(d+e,c)*.5+.5)*255,a[(r*e+o)*4+2]=(t.noise(d,c+e)*.5+.5)*255,a[(r*e+o)*4+3]=(t.noise(d+e,c+e)*.5+.5)*255}const s=new xs(a,e,e,Bn,hn);return s.wrapS=Mi,s.wrapT=Mi,s.needsUpdate=!0,s}}Kn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const nr={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},ir={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`},wo={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Le(1/1024,1/512)}},vertexShader:`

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

		}`};class U1 extends zi{constructor(){super(),this._edgesRT=new Ft(1,1,{depthBuffer:!1,type:Nt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ft(1,1,{depthBuffer:!1,type:Nt}),this._weightsRT.texture.name="SMAAPass.weights";const e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new jt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Qt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new jt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Dt,this._searchTexture.minFilter=Dt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Tn.clone(nr.uniforms),this._materialEdges=new je({defines:Object.assign({},nr.defines),uniforms:this._uniformsEdges,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader}),this._uniformsWeights=Tn.clone(ir.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new je({defines:Object.assign({},ir.defines),uniforms:this._uniformsWeights,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this._uniformsBlend=Tn.clone(wo.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new je({uniforms:this._uniformsBlend,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader}),this._fsQuad=new bs(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const ar={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class I1 extends zi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tn.clone(ar.uniforms),this.material=new fd({name:ar.name,uniforms:this.uniforms,vertexShader:ar.vertexShader,fragmentShader:ar.fragmentShader}),this._fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cn=S1();cn.set(.1,"starting up");let ot;try{ot=new Dv({antialias:!1,powerPreference:"high-performance"})}catch(i){throw cn.fail("Starling needs WebGL 2, which this browser or device did not provide."),i}const uc=Math.min(window.devicePixelRatio,1.5);ot.setPixelRatio(uc);ot.setSize(window.innerWidth,window.innerHeight);document.body.appendChild(ot.domElement);const sn=new $l;sn.background=new Ze(5);const gs=new URLSearchParams(location.search),Cl=Math.abs(Math.floor(Number(gs.get("seed"))||0)),dc=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<=820,O1=Number(gs.get("size"))||(dc?1024:2048);At.init(ot,{half:dc});const ke=new Pn(60,window.innerWidth/window.innerHeight,1,4e4),xt=new Uv(ke,ot.domElement);xt.enableDamping=!0;xt.minDistance=5;const Fu=ot.getPixelRatio(),pn=new A1(ot,new Ft(window.innerWidth*Fu,window.innerHeight*Fu,{type:Nt,samples:4}));pn.addPass(new R1(sn,ke));const Pl=new La(new Le(window.innerWidth,window.innerHeight),.5,.6,.95),eh=m1();pn.addPass(eh.pass);pn.addPass(Pl);const Ll=new I,Da=p1(Ll);Da.setSize(window.innerWidth,window.innerHeight);pn.addPass(Da.pass);pn.addPass(new I1);const th=new U1;pn.addPass(th);const hc=Jx();sn.add(hc.object);const Hn=new Kn(sn,ke,window.innerWidth,window.innerHeight);Hn.updateGtaoMaterial({radius:10,distanceExponent:1,thickness:4,scale:1.2,samples:16,distanceFallOff:1});Hn.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});Hn.blendIntensity=1;pn.insertPass(Hn,1);let nh=!0;const Ji=[],Dl=new Set;{const i=Hn.render.bind(Hn);Hn.render=(...e)=>{const t=[];sn.traverse(n=>{n.isMesh&&n.visible&&!Dl.has(n)&&(n.visible=!1,t.push(n))}),i(...e),t.forEach(n=>{n.visible=!0})}}const ih={draw(){const i=sn.background,e=ot.autoClear;sn.background=null,ot.autoClear=!1,ke.layers.set(Jd),ot.setRenderTarget(null),ot.render(sn,ke),ke.layers.set(0),sn.background=i,ot.autoClear=e}};window.addEventListener("resize",()=>{ke.aspect=window.innerWidth/window.innerHeight,ke.updateProjectionMatrix(),ot.setSize(window.innerWidth,window.innerHeight),pn.setSize(window.innerWidth,window.innerHeight),Da.setSize(window.innerWidth,window.innerHeight)});let He=null,$a=Qa[4],Bu=4,Kt=null;const Lt={on:!1,amt:0,fly:null};let ah=.6;const F1=new Ze(14083327);let _i=0;const Ni={plane:!0,orbits:!0,labels:!0};let An=null,Cn=null;const un=new I,B1=new Le,sh=new I(0,1,0);function ss(){if(!He)return;const i=Ni.orbits&&!An;He.ecliptic.visible=Ni.plane&&!An,He.binLines.forEach(e=>{e.visible=i}),Ni.labels||He.labelEls.forEach(e=>{e.style.display="none"})}function z1(i){i.ui.destroy(),i.gas?.dispose(),i.labelEls.forEach(e=>e.remove()),sn.remove(i.group),i.group.traverse(e=>{e.geometry?.dispose?.();const t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(n=>n.dispose?.())}),(i.background?.userData.target??i.background)?.dispose?.()}function k1(i){const e=ps(i,{gas:gs.get("gas"),gasMod:gs.get("gasmod")}),t=e.outer,n=wl(e);At.keepOnly(new Set(n.all.map(([v])=>v)));const a=new fn;sn.add(a);const s=$v(ot,{size:O1,sky:e.sky});sn.background=s;let r=[];if(i===0){const v=Cd();for(let y=0;y<v.nStars;y++)v.starDir[y*4+3]<3.2&&r.push({dir:v.starDir.slice(y*4,y*4+3),mag:v.starDir[y*4+3],col:v.starCol.slice(y*3,y*3+3).map(D=>Math.min(1,D*.6))})}const o=lo({count:i===0?0:1500,rand:Di(i+101),real:r});a.add(o.object);const d=lo({count:i===0?700:900,radius:3500,follow:.96,rand:Di(i+202),sizeScale:.85}),c=lo({count:i===0?250:350,radius:1800,follow:.88,rand:Di(i+303),sizeScale:.8});a.add(d.object,c.object);const l=Au({radius:e.star.radius,star:e.star});a.add(l.object);const p=e.star.binary,u=p?Au({radius:e.star.companion.radius,star:{...e.star.companion,light:0}}):null;u&&(u.object.children.forEach(v=>{v.isLight&&(v.intensity=0)}),a.add(u.object));const f=[];if(p)for(const v of[p.offP,p.offC]){const y=[];for(let P=0;P<720;P++){const N=P/720*Math.PI*2;y.push(new I(Math.cos(N)*v,0,Math.sin(N)*v))}const D=Rl(y,{color:14212336,opacity:.35,width:1.4,dash:v*.02,gap:v*.06});a.add(D),f.push(D)}const g=Yx({system:e});a.add(g.object);const _=a1({system:e,seed:i});a.add(_.object);const m=e.gas?l1({system:e}):null;m&&a.add(m.object);const h=t*1.15,M=new yt(new ic(h,128).rotateX(-Math.PI/2),new je({transparent:!0,depthWrite:!1,side:_n,uniforms:{uR:{value:h},uFade:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform float uR, uFade;
        void main(){ float r = length(vP.xz)/uR;
          float a = 0.07*uFade*(1.-smoothstep(0.,1.,r)) * smoothstep(0.02,0.08,r);
          gl_FragColor = vec4(0.45,0.6,1.0,a); }`}));a.add(M),Dl.clear(),g.object.traverse(v=>{const y=v.material;v.isMesh&&y&&!y.transparent&&y.blending===Ta&&Dl.add(v)}),ke.far=Math.max(4e4,t*8),ke.updateProjectionMatrix(),xt.maxDistance=t*3.3;const E=e.star,b=[E.type?`${E.name} · ${E.companion?"binary ":""}${E.type}`:E.name,...g.planets.map(v=>v.spec.name),..._.targets.map(v=>v.name)],w=[{pos:new I,dist:E.extent*(E.companion?2.6:4),r:E.radius},...g.planets.map(v=>({pos:v.body.pos,dist:v.spec.radius*(v.spec.moons?9:6),r:v.spec.radius})),..._.targets],A={seed:i,system:e,textures:n,outer:t,binLines:f,group:a,background:s,starfield:o,midField:d,nearField:c,sun:l,companion:u,bin:p,planets:g,exotics:_,gas:m,ecliptic:M,names:b,targets:w,binAngle:0};return A.labelEls=b.map((v,y)=>{const D=document.createElement("div");return D.className="lbl",D.textContent=v,D.style.cssText="position:fixed;left:0;top:0;pointer-events:auto;cursor:pointer;color:#fff;opacity:.9;background:rgba(4,6,14,.7);padding:3px 7px;border-radius:4px;font:11px ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-shadow:0 0 4px #000,0 0 8px #000;white-space:nowrap;z-index:4;display:none",document.body.appendChild(D),D.addEventListener("click",()=>A.ui.select(y)),D}),A.ui=Zx({names:b,speedIndex:Bu,onSelect:v=>{Kt=w[v],_i=2.5;const y=g.planets[v-1],D=y?.moons||[];A.ui.setSub(D.length?[y.spec.name,...D.map(P=>P.spec.name)]:[],P=>{const N=D[P-1];Kt=N?N.target??={pos:new I().setFromMatrixPosition(N.mesh.matrixWorld),dist:Math.max(N.spec.radius*6,7),r:N.spec.radius,mesh:N.mesh}:w[v],_i=2.5,Lt.on=!1,Lt.fly=null}),At.hurry(n.per[v]||[]),Lt.on=!1,Lt.fly=null},onSpeed:(v,y)=>{$a=v,Bu=y}}),navigator.connection?.saveData||At.prefetch(At.detail(n.all.map(([v])=>v)),En.DETAIL),A}function rh(){const i=An.body,t=He.sun.object.position.clone().sub(i.pos).setY(0).normalize(),n=ke.aspect<1,a=t.clone().negate().applyAxisAngle(sh,(n?-.3:-.5)+.1*Math.sin(An.t*.07)).setY(.3).normalize(),s=i.dist*(n?.95:.62),r=t.clone().addScaledVector(a,-t.dot(a)).normalize();Kt.pos.copy(i.pos).addScaledVector(r,s*(n?.09:.2)),xt.target.copy(Kt.pos),ke.position.copy(i.pos).addScaledVector(a,s)}function fc(i,e){He&&z1(He),He=k1(i);const t=He.system.home+1,n=He.targets[t];e?(xt.target.set(0,0,0),ke.position.set(He.outer*.5,He.outer*1.3,He.outer*2.9),He.ui.select(t),_i=4):(He.ui.select(t),_i=0,An={body:n,t:0},Kt={pos:new I,dist:n.dist},xt.enabled=!1,rh()),ss(),Oa?.setSystem(i,He.system.name),gs.has("debug")&&(window.__app={scene:sn,world:He,camera:ke,controls:xt,composer:pn,renderer:ot,starmap:ia,guides:ih})}let Eo=!1;async function Nl(i){if(Eo||He&&i===He.seed)return;Eo=!0;const e=new URL(location.href);e.searchParams.set("seed",i),history.pushState({seed:i},"",e),await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),fc(i,!0),await At.need(He.textures.critical,null,6e3),await new Promise(t=>{ba={n:2,r:t}}),Eo=!1}let ba=null;window.addEventListener("popstate",()=>{const i=Math.abs(Math.floor(Number(new URL(location.href).searchParams.get("seed"))||0));He&&i!==He.seed&&fc(i,!0)});{const i=ot.domElement;let e=null;const t=(n,a)=>{let s=-1,r=34;return He?.targets.forEach((o,d)=>{if(un.copy(o.pos).project(ke),un.z>1)return;const c=(un.x*.5+.5)*window.innerWidth-n,l=(-un.y*.5+.5)*window.innerHeight-a,p=Math.hypot(c,l);p<r&&(r=p,s=d)}),s};i.addEventListener("pointerdown",n=>{e=[n.clientX,n.clientY]}),i.addEventListener("pointerup",n=>{if(!e||Math.hypot(n.clientX-e[0],n.clientY-e[1])>5)return;const a=t(n.clientX,n.clientY);a>=0&&He.ui.selected()!==a&&He.ui.select(a)}),i.addEventListener("pointermove",n=>{i.style.cursor=t(n.clientX,n.clientY)>=0?"pointer":""})}const ia=u1({getCurrentSeed:()=>He?.seed,onGo:async i=>{await Nl(i)},onHome:async()=>{He.seed!==0?await Nl(0):He.ui.select(He.system.home+1)}});{let i=0,e=0;ot.domElement.addEventListener("wheel",t=>{const n=ke.position.distanceTo(xt.target)>=xt.maxDistance*.97,a=performance.now();a-e>700&&(i=0),e=a,n&&t.deltaY>0?(i+=t.deltaY,i>400&&!ia.isOpen()&&(i=0,ia.setOpen(!0))):i=0},{passive:!0})}function oh(){if(!He||ia.isOpen())return;const i=He.outer*1.15,e=Math.min(ke.fov,2*Math.atan(Math.tan(Pt.degToRad(ke.fov)/2)*ke.aspect)*180/Math.PI)/2,t=Math.min(i/Math.sin(Pt.degToRad(e))*1.05,xt.maxDistance*.95),n=new I(1,1,1).normalize();Kt=null,_i=0,He.ui.select(-1,!1),Lt.on=!0,Lt.fly={t:0,dur:2.2,fromT:xt.target.clone(),toT:new I,fromD:ke.position.clone().sub(xt.target).normalize(),toD:n,fromL:ke.position.distanceTo(xt.target),toL:t}}["pointerdown","wheel"].forEach(i=>ot.domElement.addEventListener(i,()=>{Lt.fly=null},{passive:!0}));{const i=document.createElement("button");i.id="sysBtn",i.innerHTML="☉<span> system</span>",i.title="whole system (S)";const e=document.getElementById("smBtn"),t=document.createElement("style");t.textContent="#sysBtn{position:fixed;top:16px;height:38px;padding:0 14px;border-radius:6px;background:rgba(4,6,14,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);color:#fff;opacity:.9;cursor:pointer;z-index:6;font:11px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;transition:opacity .2s}#sysBtn:hover,#sysBtn.on{opacity:1}",document.head.appendChild(t),i.style.position="static",e&&e.parentElement?.id==="smBar"?e.parentElement.insertBefore(i,e):document.body.appendChild(i),i.addEventListener("click",oh),setInterval(()=>i.classList.toggle("on",Lt.on),200)}window.addEventListener("keydown",i=>{!He||An||ia.isOpen()||/^(INPUT|TEXTAREA|SELECT)$/.test(i.target?.tagName)||((i.key==="s"||i.key==="S")&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&oh(),i.key==="["?He.ui.setSpeed(He.ui.speedIndex()-1):i.key==="]"?He.ui.setSpeed(He.ui.speedIndex()+1):/^[0-9]$/.test(i.key)&&Number(i.key)<He.names.length&&He.ui.select(Number(i.key)))});let lh=!1,ch=null;const zu=[{steps:0,scale:.5},{steps:16,scale:.34},{steps:24,scale:.5},{steps:32,scale:.5},{steps:48,scale:.75}];let uh=3;M1();const Ul=E1("audio/new-direction.mp3");let rs=!0;const ei=document.createElement("button");ei.id="musicBtn";ei.type="button";ei.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function H1(){ei.classList.toggle("muted",!rs),ei.title=rs?"music on: click to mute":"music off: click to play",ei.setAttribute("aria-label","Music"),ei.setAttribute("aria-pressed",String(rs))}(document.getElementById("smBar")??document.body).append(ei);const sr={low:{scale:1,msaa:0,aa:!1,aniso:2,ao:!1,aoQ:8,bloomOn:!0,bloomAmt:.4,dust:!1,grade:!1,gas:1,fine:!1,dof:!1},medium:{scale:Math.min(window.devicePixelRatio,1.25),msaa:2,aa:!0,aniso:4,ao:!0,aoQ:8,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0,gas:2,fine:!1,dof:!0},high:{scale:uc,msaa:4,aa:!0,aniso:8,ao:!0,aoQ:16,bloomOn:!0,bloomAmt:.5,dust:!0,grade:!0,gas:3,fine:!0,dof:!0},ultra:{scale:2,msaa:8,aa:!0,aniso:16,ao:!0,aoQ:32,bloomOn:!0,bloomAmt:.55,dust:!0,grade:!0,gas:4,fine:!0,dof:!0}},To=dc?"medium":"high",Oa=x1([{key:"music",label:"music",type:"toggle",value:!0,aside:!0,apply:i=>{rs=!!i,Ul.setOn(i),H1()}},{key:"volume",label:"volume",type:"slider",min:0,max:1,step:.05,value:.5,aside:!0,apply:i=>Ul.setVolume(i)},{type:"sep"},{key:"preset",label:"quality",type:"select",value:To,options:[["low","low"],["medium","medium"],["high","high"],["ultra","ultra"],["custom","custom"]],apply:(i,e)=>{if(!(e||!sr[i]))for(const[t,n]of Object.entries(sr[i]))Oa.set(t,n)}},{key:"bg",label:"background",type:"slider",min:.1,max:1,step:.05,value:.6,apply:i=>{ah=i}},{key:"bloomOn",label:"bloom",type:"toggle",value:!0,apply:i=>{Pl.enabled=i}},{key:"bloomAmt",label:"bloom amount",type:"slider",min:.1,max:1.2,step:.05,value:.5,apply:i=>{Pl.strength=i}},{type:"seed",seed:Cl,name:"",go:i=>Nl(i)},{type:"sep"},{key:"scale",label:"render scale",type:"slider",min:.5,max:2,step:.25,value:uc,apply:i=>{ot.setPixelRatio(i),pn.setPixelRatio(i),pn.setSize(window.innerWidth,window.innerHeight)}},{key:"ao",label:"ambient occlusion",type:"toggle",value:!0,apply:i=>{Hn.enabled=i}},{key:"aoAmt",label:"occlusion amount",type:"slider",min:.2,max:1,step:.05,value:1,apply:i=>{Hn.blendIntensity=i}},{key:"msaa",label:"antialiasing (msaa)",type:"select",value:4,options:[[0,"off"],[2,"2×"],[4,"4×"],[8,"8×"]],apply:i=>{const e=Math.min(i,ot.capabilities.maxSamples);for(const t of[pn.renderTarget1,pn.renderTarget2])t.samples=e,t.dispose()}},{key:"aa",label:"smooth edges (smaa)",type:"toggle",value:!0,apply:i=>{th.enabled=i}},{key:"aniso",label:"anisotropic filter",type:"select",value:8,options:[[1,"off"],[2,"2×"],[4,"4×"],[8,"8×"],[16,"16×"]],apply:i=>At.setAnisotropy(Math.min(i,ot.capabilities.getMaxAnisotropy()))},{key:"aoQ",label:"occlusion quality",type:"select",value:16,options:[[8,"low"],[16,"medium"],[24,"high"],[32,"ultra"]],apply:i=>{Hn.updateGtaoMaterial({samples:i}),Hn.updatePdMaterial({samples:i})}},{key:"flare",label:"lens flare",type:"toggle",value:!0,apply:i=>{Da.pass.uniforms.uFlare.value=i?1:0}},{key:"grade",label:"lens grade",type:"toggle",value:!0,apply:i=>{Da.pass.uniforms.uGrade.value=i?1:0}},{key:"dof",label:"depth of field",type:"toggle",value:!0,apply:i=>{nh=i}},{key:"fine",label:"close-up detail maps",type:"toggle",value:!0,apply:i=>At.setFine(i)},{key:"gas",label:"gas clouds",type:"select",value:3,options:[[0,"off"],[1,"low"],[2,"medium"],[3,"high"],[4,"ultra"]],apply:i=>{uh=Number(i)}},{key:"dust",label:"space dust",type:"toggle",value:!0,apply:i=>{hc.object.visible=i}},{type:"sep"},{key:"plane",label:"ecliptic plane",type:"toggle",value:!0,apply:i=>{Ni.plane=i,ss()}},{key:"orbits",label:"orbit lines",type:"toggle",value:!0,apply:i=>{Ni.orbits=i,ss()}},{key:"labels",label:"labels",type:"toggle",value:!0,apply:i=>{Ni.labels=i,ss()}},{type:"sep"},{key:"fps",label:"frame rate",type:"toggle",value:!1,apply:i=>{lh=i,ch?.showFps(i)}}].map(i=>i.key in sr[To]?{...i,value:sr[To][i.key]}:i));ch=Oa;ei.addEventListener("click",()=>{ei.blur(),Oa.set("music",!rs)});y1();Oa.showFps(lh);const os=new gd;os.connect(document);const Ao=[],Ro=[];function Co(i){os.update(i),xt.update();const e=Math.min(os.getDelta(),.25);if(At.tick(e),Lt.fly){const s=Lt.fly;s.t=Math.min(1,s.t+e/s.dur);const r=s.t<.5?4*s.t**3:1-(-2*s.t+2)**3/2;xt.target.lerpVectors(s.fromT,s.toT,r);const o=s.fromD.clone().lerp(s.toD,r).normalize();ke.position.copy(xt.target).addScaledVector(o,Pt.lerp(s.fromL,s.toL,r)),s.t>=1&&(Lt.fly=null)}if(He?.ecliptic){const s=Pt.smoothstep(ke.position.distanceTo(xt.target),He.outer*.3,He.outer*.9);He.ecliptic.material.uniforms.uFade.value=Math.max(s,Lt.amt)}if(Lt.amt+=((Lt.on?1:0)-Lt.amt)*(1-Math.exp(-e*3)),sn.backgroundIntensity=ah*(1-.5*Lt.amt),He){const s=He.ui.selected()-1,r=He.planets.planets,o=Ni.orbits&&!An,d=s<0||s>=r.length?1:Lt.amt,c=1-Math.exp(-e*5),l=(p,u)=>{const f=p.userData.o=(p.userData.o??0)+(u-(p.userData.o??0))*c;p.material.uniforms.uOpacity.value=f,p.visible=o&&f>.01};r.forEach((p,u)=>{const f=u===s?1:0,g=p.orbitLine.material.uniforms;g.uColor.value.set(9414880).lerp(F1,Lt.amt),l(p.orbitLine,Pt.lerp(Math.max(d*.4,f*.5),.8,Lt.amt));const _=14*ke.position.distanceTo(p.body.pos)/p.spec.orbit;g.uSpan.value=Pt.lerp(f&&_<2.5?_:100,100,d);for(const m of p.moonLines)l(m,.45*Math.max(d,f))})}const t=os.getElapsed(),n=He;if(!n)return;if(n.starfield.update(ke,t),n.midField.update(ke,t),n.nearField.update(ke,t),n.sun.update(t,ke),n.companion){n.binAngle+=e*$a*n.bin.omega;const s=Math.cos(n.binAngle+n.bin.phase),r=Math.sin(n.binAngle+n.bin.phase);n.sun.object.position.set(-s*n.bin.offP,0,-r*n.bin.offP),n.companion.object.position.set(s*n.bin.offC,0,r*n.bin.offC),n.companion.update(t+17,ke)}if(Ll.copy(n.sun.object.position),n.planets.update(e,t,$a),n.exotics.update(e,t,$a,ke,ot.domElement.height,ot.getPixelRatio()),Kt?.mesh&&Kt.pos.setFromMatrixPosition(Kt.mesh.matrixWorld),An&&(An.t+=e,rh()),Cn){const s=Cn.t/Cn.dur;Cn.t=Math.min(Cn.dur,Cn.t+e);const r=Cn.t/Cn.dur,o=d=>d*d*(3-2*d);ke.position.sub(xt.target).applyAxisAngle(sh,Cn.ang*(o(r)-o(s))).add(xt.target),r>=1&&(Cn=null)}if(Kt){const s=xt.target.clone();if(_i>0){_i-=e;const r=1-Math.exp(-e*4);xt.target.lerp(Kt.pos,r);const o=ke.position.clone().sub(s);o.setLength(Pt.lerp(o.length(),Kt.dist,r)),ke.position.copy(xt.target).add(o)}else xt.target.copy(Kt.pos),ke.position.add(xt.target.clone().sub(s))}if(ke.updateMatrixWorld(),Ni.labels){const s=window.innerHeight/(2*Math.tan(Pt.degToRad(ke.fov)/2));n.targets.forEach((r,o)=>{const d=n.labelEls[o];if(un.copy(r.pos).project(ke),un.z>1){d.style.display="none";return}const c=(un.x*.5+.5)*window.innerWidth,l=(-un.y*.5+.5)*window.innerHeight;d.style.display="";const p=Math.min((r.r||0)*s/Math.max(ke.position.distanceTo(r.pos),1),window.innerHeight*.4)+22;d.style.transform=`translate(${c.toFixed(1)}px,${(l-p).toFixed(1)}px) translateX(-50%)`})}hc.update(ke,ke.position.distanceTo(xt.target),ot.getPixelRatio()),n.planets.planets.forEach((s,r)=>{const o=Ao[r]??={};o.pos=s.body.pos,o.radius=s.spec.radius}),Ao.length=n.planets.planets.length;const a=n.system.star.radius/Math.max(ke.position.distanceTo(Ll),1);Da.update(ke,t,e,Ao,Pt.lerp(.2,1,Pt.smoothstep(a,.003,.025))*(1-.6*Lt.amt)*(An?.25:1));{const s=ot.getDrawingBufferSize(B1).y/Math.tan(Pt.degToRad(ke.fov)/2),r=performance.now(),o=(d,c,l)=>{const p=ke.position.distanceTo(c);l*s>200*p&&At.refine(d,l*s/Math.max(p,l),r)};o(n.sun.uniforms,n.sun.object.position,n.system.star.radius),n.companion&&o(n.companion.uniforms,n.companion.object.position,n.system.star.companion.radius);for(const d of n.planets.planets){o(d.mesh.material.uniforms,d.body.pos,d.spec.radius);for(const c of d.moons)o(c.mesh.material.uniforms,un.setFromMatrixPosition(c.mesh.matrixWorld),c.spec.radius)}}if(n.gas&&(ba||!ia.isCovering())){let s=0;const r=(o,d,c)=>{const l=Ro[s++]??={pos:new I};l.pos.copy(o),l.r=d,l.shadow=c};r(n.sun.object.position,n.system.star.radius*.97,!1),n.companion&&r(n.companion.object.position,n.system.star.companion.radius*.97,!1);for(const o of n.planets.planets)r(o.body.pos,o.spec.radius,!0);for(const o of n.planets.planets)for(const d of o.moons)r(un.setFromMatrixPosition(d.mesh.matrixWorld),d.spec.radius,!1);Ro.length=s,n.gas.update(e,t,$a,zu[uh]||zu[0],Ro,ot,ke)}{let s=0;const r=(c,l,p)=>{const u=Ji[s++]??={pos:new I};u.pos.copy(c),u.r=l,u.reach=p};r(n.sun.object.position,n.system.star.radius,1.7),n.companion&&r(n.companion.object.position,n.system.star.companion.radius,2.2);for(const c of n.planets.planets){r(c.body.pos,c.spec.radius,c.spec.rings?c.spec.rings[1]+.15:1.3);for(const l of c.moons)r(un.setFromMatrixPosition(l.mesh.matrixWorld),l.spec.radius,1.1)}Ji.length=s;for(const c of Ji)c.app=c.r/Math.max(ke.position.distanceTo(c.pos),c.r);const o=Ji.length>ms?Ji.slice().sort((c,l)=>l.app-c.app):Ji;mr.uOccN.value=Math.min(o.length,ms);for(let c=0;c<mr.uOccN.value;c++)un.copy(o[c].pos).applyMatrix4(ke.matrixWorldInverse),mr.uOcc.value[c].set(un.x,un.y,un.z,o[c].r);const d=nh&&Kt&&!An&&!Lt.on&&_i<=0&&ke.position.distanceTo(Kt.pos)<Kt.dist*3;eh.update(ke,e,Ji,Kt?Kt.pos:null,d)}ba?(pn.render(),--ba.n<=0&&(ba.r(),ba=null)):ia.isCovering()||(pn.render(),ih.draw()),Oa.tick()}{const i=document.createElement("style");i.textContent=`#net{position:fixed;left:16px;top:3px;z-index:101;display:flex;align-items:center;gap:5px;font:9px/1 ui-monospace,monospace;letter-spacing:.06em;color:#fff;opacity:0;transition:opacity .5s;pointer-events:none}
#net.on{opacity:.55}#net i{width:7px;height:7px;box-sizing:border-box;border:1px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:netspin .9s linear infinite}
@keyframes netspin{to{transform:rotate(360deg)}}`,document.head.appendChild(i);const e=document.createElement("div");e.id="net",e.setAttribute("aria-hidden","true"),e.innerHTML="<i></i><span></span>",document.body.appendChild(e);const t=e.lastChild;let n=0,a=0;At.onProgress((s,r)=>{if(clearTimeout(a),!s){t.textContent="100%",n=0,a=setTimeout(()=>e.classList.remove("on"),400);return}n=Math.max(n,Math.floor(r*100)),t.textContent=n+"%",e.classList.add("on")})}(async()=>{cn.set(.2,"fetching surface maps"),await cn.paint(),await At.ready();{const e=wl(ps(Cl)).critical,t=At.detail(e.map(([s])=>s));let n=0;const a=()=>cn.set(.2+.3*++n/(e.length+t.length));await Promise.all([At.need(e,a),...t.map(s=>At.prefetch([s],En.NOW).then(a))])}if(cn.set(.55,"painting the sky"),await cn.paint(),fc(Cl,!1),cn.set(.75,"compiling shaders"),await cn.paint(),ot.extensions.has("KHR_parallel_shader_compile"))try{await ot.compileAsync(sn,ke)}catch{}else ot.compile(sn,ke);if(cn.set(.9,"warming up"),await cn.paint(),Co(performance.now()),Co(performance.now()),cn.set(1,"ready"),await cn.paint(),os.reset(),ot.setAnimationLoop(Co),!navigator.connection?.saveData){const e=new Set(He.textures.all.map(([n])=>n)),t=[...wl(ps(0)).all.map(([n])=>n),...ix.map(n=>n.file)].filter(n=>!e.has(n));setTimeout(()=>At.prefetch(t),1500)}await cn.ready();const i=An.body;An=null,document.body.classList.remove("intro"),Ul.start(),xt.enabled=!0,ss(),He.ui.select(He.system.home+1),_i=3.2;{const e=ke.position.clone().sub(xt.target),t=Math.atan2(e.x,e.z),n=Math.atan2(-i.pos.x,-i.pos.z),a=o=>Math.atan2(Math.sin(o),Math.cos(o)),s=a(n+.75-t),r=a(n-.75-t);Cn={t:0,dur:3.2,ang:Math.abs(s)<Math.abs(r)?s:r}}["pointerdown","wheel"].forEach(e=>ot.domElement.addEventListener(e,()=>{Cn=null},{once:!0,passive:!0})),cn.done()})();
